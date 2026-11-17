// ========================================================
// api.js — 웹 프론트(src/lib/api.js)와 같은 /api 를 부르는 fetch 래퍼
// ========================================================
// 가볍게 유지한다: 라이브러리 없이 fetch + AbortController 시간 제한.
//  - apiRequest : 일반 JSON 요청. 절대 예외를 던지지 않고 { ok, status, data, ms, error? } 를 돌려준다.
//  - apiStream  : NDJSON 스트림(에이전트 봇). Expo 의 스트리밍 fetch(expo/fetch)로 줄이 올 때마다 onEvent 를 부른다.
//  - getJson    : 주소를 직접 주는 상태 확인용(서버 연결 화면).
// 로그인 토큰·서버 주소는 이 모듈이 들고 있다(AuthProvider 가 시작할 때 채운다).
import { fetch as streamFetch } from 'expo/fetch';
import { DEFAULT_API_BASE, REQUEST_TIMEOUT_MS } from './config';

const state = { base: DEFAULT_API_BASE, token: '', onUnauthorized: null };

export const getBase = () => state.base;
export const setBase = (base) => { state.base = base || DEFAULT_API_BASE; };
export const setToken = (token) => { state.token = token || ''; };
// 토큰이 거부(만료·닉네임 변경)되면 부른다 — AuthProvider 가 로그아웃 처리를 건다
export const setUnauthorizedHandler = (fn) => { state.onUnauthorized = fn; };

async function timedFetch(url, options, ms) {
  const controller = new AbortController();
  const timer = ms > 0 ? setTimeout(() => controller.abort(), ms) : null;
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function apiRequest(path, { auth = true, method = 'GET', body, timeout = REQUEST_TIMEOUT_MS, base } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth && state.token) headers.Authorization = `Bearer ${state.token}`;
  const started = Date.now();
  try {
    const res = await timedFetch(`${base || state.base}${path}`, {
      method, headers, body: body === undefined ? undefined : JSON.stringify(body),
    }, timeout);
    const data = await res.json().catch(() => null);
    if (res.status === 401 && auth && state.token) state.onUnauthorized?.(data);
    return { ok: res.ok, status: res.status, data, ms: Date.now() - started };
  } catch (err) {
    return { ok: false, status: 0, data: null, ms: Date.now() - started, error: err?.name === 'AbortError' ? '시간 초과' : '연결 실패' };
  }
}

// 주소를 직접 주는 GET — 서버 연결 상태 확인용
export const getJson = (base, path) => apiRequest(path, { auth: false, base });

// UTF-8 바이트 → 문자열. 스트림 조각은 글자 중간에서 잘릴 수 있어 TextDecoder({stream:true}) 로 이어 붙인다.
function makeDecoder() {
  if (typeof TextDecoder !== 'undefined') return new TextDecoder('utf-8');
  // 아주 드문 환경(TextDecoder 없음)용 — 잘린 글자는 버리지 않고 다음 조각과 합친다
  let rest = [];
  return {
    decode(chunk) {
      const bytes = rest.concat(Array.from(chunk || []));
      let end = bytes.length;
      for (let i = Math.max(0, end - 3); i < end; i += 1) {
        const b = bytes[i];
        const need = b >= 0xf0 ? 4 : b >= 0xe0 ? 3 : b >= 0xc0 ? 2 : 1;
        if (need > 1 && i + need > end) { end = i; break; }
      }
      rest = bytes.slice(end);
      return decodeURIComponent(bytes.slice(0, end).map((b) => `%${b.toString(16).padStart(2, '0')}`).join(''));
    },
  };
}

// 스트림 요청 — 열리면 { ok: true }, 열리기 전에 막혔으면(400·401·402·429·503) { ok:false, status, data }
export async function apiStream(path, { body, signal, onEvent } = {}) {
  const headers = { 'Content-Type': 'application/json', Accept: 'application/x-ndjson' };
  if (state.token) headers.Authorization = `Bearer ${state.token}`;
  let res;
  try {
    res = await streamFetch(`${state.base}${path}`, { method: 'POST', headers, body: JSON.stringify(body || {}), signal });
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    return { ok: false, status: 0, data: { error: '서버와 연결할 수 없어요.' } };
  }
  const type = res.headers.get('content-type') || '';
  if (!res.ok || !type.includes('ndjson') || !res.body) {
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && state.token) state.onUnauthorized?.(data);
    return { ok: false, status: res.status, data };
  }
  const reader = res.body.getReader();
  const decoder = makeDecoder();
  let buffer = '';
  const emit = (line) => {
    if (!line.trim()) return;
    try { onEvent?.(JSON.parse(line)); } catch { /* 깨진 줄은 건너뛴다 */ }
  };
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += typeof value === 'string' ? value : decoder.decode(value, { stream: true });
    let idx = buffer.indexOf('\n');
    while (idx !== -1) {
      emit(buffer.slice(0, idx));
      buffer = buffer.slice(idx + 1);
      idx = buffer.indexOf('\n');
    }
  }
  emit(buffer);
  return { ok: true, status: res.status, data: {} };
}

// 확인할 항목 — 서버 연결 화면이 쓴다
export const CHECKS = [
  {
    key: 'api',
    label: '사이트 API',
    path: '/api/site/status',
    summarize: (r) => (r.ok && r.data?.api === 'ok' ? `정상 · DB ${r.data.db === 'connected' ? '연결됨' : r.data.db}` : null),
  },
  {
    key: 'notice',
    label: '공지 불러오기',
    path: '/api/notices?limit=1',
    summarize: (r) => (r.ok && Array.isArray(r.data) ? (r.data[0]?.title ? `최근 공지: ${r.data[0].title}` : '공지 없음') : null),
  },
  {
    key: 'ai',
    label: 'AI 도우미(휴버봇)',
    path: '/api/ai/status',
    summarize: (r) => {
      if (!r.ok || !r.data) return null;
      if (r.data.ai === 'on') return `AI 서버 ON${r.data.model ? ` · ${r.data.model}` : ''}`;
      if (r.data.ai === 'off') return 'AI 서버 OFF · 문서 답으로 동작';
      return 'AI 서비스 꺼짐';
    },
  },
  {
    key: 'agent',
    label: '에이전트 봇',
    path: '/api/ai/agent/info',
    summarize: (r) => {
      if (!r.ok || !r.data) return null;
      const p = r.data.pricing;
      const claude = r.data.claude ? 'Claude 엔진 사용 가능' : 'Claude 엔진 꺼짐';
      return `${r.data.tasks?.length || 0}가지 작업 · 무료 하루 ${p?.freeDailyLimit ?? '-'}회 · ${claude}`;
    },
  },
];

// 모든 항목을 동시에 확인한다(순서대로 기다리지 않는다 — 가장 느린 하나만큼만 걸린다)
export async function runChecks(base) {
  const results = await Promise.all(CHECKS.map(async (c) => {
    const r = await getJson(base, c.path);
    const text = c.summarize(r);
    return {
      key: c.key,
      label: c.label,
      ok: Boolean(text) && !(c.key === 'ai' && r.data?.ai === 'down'),
      text: text || r.error || `응답 오류(${r.status})`,
      ms: r.ms,
    };
  }));
  return { at: new Date(), results };
}
