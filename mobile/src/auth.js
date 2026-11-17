// ========================================================
// auth.js — 로그인 상태(토큰·회원 정보)와 서버 주소를 앱 전체에 제공
// ========================================================
// 웹과 같은 JWT(/api/auth/login)를 쓴다. 토큰은 기기 보안 저장소에 두고, 서버가 거부하면(만료 7일 · 닉네임 변경)
// 자동으로 로그아웃한다. 관리자 계정은 앱에서 지원하지 않는다(관리는 웹에서).
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest, setBase, setToken, setUnauthorizedHandler } from './api';
import { DEFAULT_API_BASE, normalizeBase } from './config';
import { getItem, removeItem, setItem } from './storage';

const KEY_TOKEN = 'hbt.token';
const KEY_USER = 'hbt.user';
const KEY_BASE = 'hbt.base';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);       // { nickname, email } | null
  const [base, setBaseState] = useState(DEFAULT_API_BASE);

  const clear = useCallback(async () => {
    setToken('');
    setUser(null);
    await Promise.all([removeItem(KEY_TOKEN), removeItem(KEY_USER)]);
  }, []);

  // 처음 켤 때 저장된 값을 읽는다
  useEffect(() => {
    let alive = true;
    (async () => {
      const [token, rawUser, savedBase] = await Promise.all([getItem(KEY_TOKEN), getItem(KEY_USER), getItem(KEY_BASE)]);
      if (!alive) return;
      if (savedBase) { setBase(savedBase); setBaseState(savedBase); }
      if (token && rawUser) {
        try { setUser(JSON.parse(rawUser)); setToken(token); } catch { /* 깨진 값은 무시 */ }
      }
      setReady(true);
    })();
    return () => { alive = false; };
  }, []);

  useEffect(() => { setUnauthorizedHandler(() => { clear(); }); }, [clear]);

  const login = useCallback(async (nickname, password) => {
    const res = await apiRequest('/api/auth/login', { auth: false, method: 'POST', body: { userId: nickname.trim(), password } });
    if (!res.ok || !res.data?.token) {
      return { ok: false, error: res.data?.error || (res.error ? `${res.error} — 서버 주소를 확인해 주세요.` : '로그인하지 못했어요.') };
    }
    const next = { nickname: res.data.user?.nickname || nickname.trim(), email: res.data.user?.email || '' };
    setToken(res.data.token);
    setUser(next);
    await Promise.all([setItem(KEY_TOKEN, res.data.token), setItem(KEY_USER, JSON.stringify(next))]);
    return { ok: true, attendance: res.data.attendance || null };
  }, []);

  const changeBase = useCallback(async (input) => {
    const next = normalizeBase(input);
    setBase(next);
    setBaseState(next);
    if (next === DEFAULT_API_BASE) await removeItem(KEY_BASE);
    else await setItem(KEY_BASE, next);
    return next;
  }, []);

  const value = useMemo(() => ({ ready, user, isLoggedIn: Boolean(user), base, login, logout: clear, changeBase }), [ready, user, base, login, clear, changeBase]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
