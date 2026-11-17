// ========================================================
// agent.js — 에이전트 봇 상태(대화 · 진행 중인 작업 · 엔진 · 휴버토큰). 웹의 AgentBotContext 와 같은 규칙.
// ========================================================
// Provider 가 앱 맨 위에 있어서 다른 탭으로 가도 작업(스트림)이 끝까지 간다.
// 해설 글자는 초당 수십 조각으로 오므로 ref 에 모아 두었다가 80ms 마다 한 번만 화면에 반영한다(렌더 부하 방지).
// 대화는 메모리에만 있고 서버·기기에 저장하지 않는다. 로그아웃하면 지운다.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { apiRequest, apiStream } from './api';
import { useAuth } from './auth';
import { loadMaker, toZones } from './lib/maker';
import { getItem, setItem } from './storage';

export const AGENT_MAX_MESSAGE = 500;
const ENGINE_KEY = 'hbt.agentEngine';
const FLUSH_MS = 80;
const MAX_KEEP = 24;
const DEFAULT_ENGINE = { provider: 'ollama', model: '', effort: '' };

// 요금표 · 작업 목록 · 내 휴버토큰 · 오늘 무료 횟수 · AI 상태
export const fetchAgentInfo = () => apiRequest('/api/ai/agent/info');
export const fetchMyTokens = () => apiRequest('/api/ai/tokens');
export const createTokenOrder = (payload) => apiRequest('/api/ai/tokens/orders', { method: 'POST', body: payload });

// 고른 엔진으로 한 번 실행할 때 드는 값
export function engineCost(pricing, engine) {
  if (!pricing || engine.provider !== 'claude') return { unit: 'free', cost: 0 };
  const model = pricing.models.find((m) => m.id === engine.model) || pricing.models.find((m) => m.id === pricing.defaultModel);
  if (!model) return { unit: 'token', cost: 0 };
  const effort = model.effort ? (engine.effort || pricing.defaultEffort) : pricing.defaultEffort;
  return { unit: 'token', cost: model.costs[effort], model, effort: model.effort ? effort : null };
}

const Ctx = createContext(null);
let seq = 0;
const newId = () => `${Date.now().toString(36)}-${(seq += 1)}`;

export function AgentProvider({ children }) {
  const { isLoggedIn } = useAuth();
  const [messages, setMessages] = useState([]);
  const [running, setRunning] = useState(false);
  const [info, setInfo] = useState(null);
  const [tokens, setTokens] = useState(null);
  const [free, setFree] = useState(null);
  const [engine, setEngineState] = useState(DEFAULT_ENGINE);
  const [unseen, setUnseen] = useState(false);

  const abortRef = useRef(null);
  const pendingRef = useRef({ id: null, text: '' });
  const timerRef = useRef(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;
  const engineRef = useRef(engine);
  engineRef.current = engine;

  // 마지막으로 고른 엔진 복원
  useEffect(() => {
    getItem(ENGINE_KEY).then((raw) => {
      try {
        const v = JSON.parse(raw);
        if (v && (v.provider === 'ollama' || v.provider === 'claude')) setEngineState({ provider: v.provider, model: String(v.model || ''), effort: String(v.effort || '') });
      } catch { /* 깨진 값은 기본값 */ }
    });
  }, []);

  const setEngine = useCallback((next) => {
    setEngineState(next);
    setItem(ENGINE_KEY, JSON.stringify(next));
  }, []);
  const applyFreeLeft = useCallback((left) => {
    setFree((cur) => (cur ? { ...cur, left, used: Math.max(0, cur.limit - left) } : cur));
  }, []);
  const patch = useCallback((id, fn) => setMessages((cur) => cur.map((m) => (m.id === id ? fn(m) : m))), []);

  const flush = useCallback(() => {
    timerRef.current = null;
    const { id, text } = pendingRef.current;
    if (!id || !text) return;
    pendingRef.current = { id, text: '' };
    patch(id, (m) => ({ ...m, content: m.content + text }));
  }, [patch]);
  const scheduleFlush = useCallback(() => {
    if (!timerRef.current) timerRef.current = setTimeout(flush, FLUSH_MS);
  }, [flush]);

  const refreshInfo = useCallback(async () => {
    const res = await fetchAgentInfo();
    if (res.ok && res.data) {
      setInfo(res.data);
      if (typeof res.data.tokens === 'number') setTokens(res.data.tokens);
      if (res.data.free) setFree(res.data.free);
    } else {
      setInfo((cur) => ({ ...(cur || {}), ai: 'down', tasks: cur?.tasks || [] }));
    }
  }, []);

  const stop = useCallback(() => abortRef.current?.abort(), []);

  // 로그아웃하면 작업을 끊고 대화를 지운다
  useEffect(() => {
    if (isLoggedIn) return;
    abortRef.current?.abort();
    setMessages([]);
    setTokens(null);
    setFree(null);
    setUnseen(false);
  }, [isLoggedIn]);

  const send = useCallback(async (text) => {
    const message = String(text || '').trim().slice(0, AGENT_MAX_MESSAGE);
    if (!message || abortRef.current) return;
    const history = messagesRef.current
      .filter((m) => m.content && m.status !== 'error')
      .map(({ role, content }) => ({ role, content: content.slice(0, 1200) }))
      .slice(-6);
    const botId = newId();
    setMessages((cur) => [
      ...cur.slice(-(MAX_KEEP - 2)),
      { id: newId(), role: 'user', content: message },
      { id: botId, role: 'assistant', content: '', status: 'running', plan: null, steps: [], result: null },
    ]);
    setRunning(true);
    setUnseen(false);
    pendingRef.current = { id: botId, text: '' };

    const controller = new AbortController();
    abortRef.current = controller;
    let ended = false;

    const finish = (changes) => {
      ended = true;
      clearTimeout(timerRef.current);
      timerRef.current = null;
      const rest = pendingRef.current.id === botId ? pendingRef.current.text : '';
      pendingRef.current = { id: null, text: '' };
      patch(botId, (m) => {
        const base = { ...m, content: m.content + rest };
        return { ...base, ...(typeof changes === 'function' ? changes(base) : changes) };
      });
    };

    const onEvent = (e) => {
      switch (e.type) {
        case 'plan':
          if (typeof e.tokens === 'number') setTokens(e.tokens);
          if (typeof e.freeLeft === 'number') applyFreeLeft(e.freeLeft);
          patch(botId, (m) => ({
            ...m,
            plan: {
              task: e.task, label: e.label, level: e.level, levelLabel: e.levelLabel,
              cost: e.cost || 0, unit: e.unit || 'none', engine: e.engine, modelLabel: e.modelLabel, effortLabel: e.effortLabel, freeLeft: e.freeLeft,
            },
            steps: (e.steps || []).map((label) => ({ label, status: 'wait' })),
          }));
          break;
        case 'step':
          patch(botId, (m) => ({ ...m, steps: m.steps.map((s, i) => (i === e.index ? { ...s, status: e.status } : s)) }));
          break;
        case 'result':
          patch(botId, (m) => ({ ...m, result: { kind: e.kind, data: e.data } }));
          break;
        case 'token':
          pendingRef.current.text += e.text || '';
          scheduleFlush();
          break;
        case 'reset':
          pendingRef.current.text = '';
          patch(botId, (m) => ({ ...m, content: '' }));
          break;
        case 'done':
          pendingRef.current.text = '';
          if (typeof e.tokens === 'number') setTokens(e.tokens);
          finish((m) => ({
            status: 'done', mode: e.mode, engineUsed: e.engine_used, content: e.answer || m.content,
            refunded: e.refunded || 0, refundUnit: e.unit, refundReason: e.refundReason,
            steps: m.steps.map((s) => ({ ...s, status: 'done' })),
          }));
          break;
        case 'error':
          if (typeof e.tokens === 'number') setTokens(e.tokens);
          if (typeof e.freeLeft === 'number') applyFreeLeft(e.freeLeft);
          pendingRef.current.text = '';
          finish({ status: 'error', content: e.message || '작업을 끝내지 못했어요.', refunded: e.refunded || 0, refundUnit: e.unit, code: e.code });
          break;
        default:
          break;
      }
    };

    try {
      const maker = toZones((await loadMaker()).state);
      const res = await apiStream('/api/ai/agent/run', {
        body: { message, history, maker, engine: engineRef.current },
        signal: controller.signal,
        onEvent,
      });
      if (!res.ok) {
        if (typeof res.data?.tokens === 'number') setTokens(res.data.tokens);
        if (typeof res.data?.freeLeft === 'number') applyFreeLeft(res.data.freeLeft);
        finish({
          status: 'error',
          content: res.data?.error || (res.status === 401 ? '로그인이 필요해요. 다시 로그인한 뒤 시도해 주세요.' : '요청을 보내지 못했어요.'),
          code: res.data?.code,
        });
      } else if (!ended) {
        finish({ status: 'error', content: '작업이 중간에 끊겼어요. 잠시 뒤에 다시 시도해 주세요.' });
      }
    } catch (err) {
      if (!ended) {
        if (err?.name === 'AbortError') finish((m) => ({ status: 'stopped', content: m.content || '작업을 중지했어요.', stoppedNote: Boolean(m.plan?.cost) }));
        else finish({ status: 'error', content: '서버와 연결할 수 없어요. 잠시 후 다시 시도해 주세요.' });
      }
    } finally {
      abortRef.current = null;
      setRunning(false);
      setUnseen(true);      // 화면을 보고 있지 않았다면 탭에 "작업 완료" 점이 뜬다(AgentScreen 이 열리면 지운다)
    }
  }, [patch, scheduleFlush, applyFreeLeft]);

  const clear = useCallback(() => { if (!abortRef.current) setMessages([]); }, []);
  const markSeen = useCallback(() => setUnseen(false), []);

  const value = useMemo(() => ({
    messages, running, unseen, info, tokens, free, engine, setEngine, setTokens, refreshInfo, send, stop, clear, markSeen, isLoggedIn,
  }), [messages, running, unseen, info, tokens, free, engine, setEngine, refreshInfo, send, stop, clear, markSeen, isLoggedIn]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAgent() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAgent must be used within AgentProvider');
  return ctx;
}
