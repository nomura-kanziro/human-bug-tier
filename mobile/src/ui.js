// ========================================================
// ui.js — 화면들이 같이 쓰는 작은 부품과 데이터 불러오기 훅
// ========================================================
// 라이브러리를 늘리지 않으려고 직접 만든 최소 부품이다(버튼·카드·불러오는 중·오류·빈 목록).
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from './theme';

// api 호출 결과({ ok, data, error })를 { loading, error, data, reload } 로 바꾼다.
// 화면에서 나가면(언마운트) 늦게 도착한 응답은 버린다.
export function useFetch(fn, deps = []) {
  const [state, setState] = useState({ loading: true, error: '', data: null });
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(async (silent = false) => {
    if (!silent) setState((s) => ({ ...s, loading: true }));
    const res = await fn();
    if (!alive.current) return;
    if (res?.ok) setState({ loading: false, error: '', data: res.data });
    else setState((s) => ({ loading: false, error: res?.data?.error || res?.error || '불러오지 못했어요.', data: s.data }));
  }, deps);
  useEffect(() => { run(); }, [run]);
  return { ...state, reload: run };
}

export function Loading({ text = '불러오는 중…' }) {
  const t = useTheme();
  return (
    <View style={s.center}>
      <ActivityIndicator color={t.brand} />
      <Text style={[s.sub, { color: t.sub }]}>{text}</Text>
    </View>
  );
}

export function ErrorBox({ message, onRetry }) {
  const t = useTheme();
  return (
    <View style={s.center}>
      <Text style={[s.errText, { color: t.bad }]}>{message}</Text>
      {onRetry && <Btn label="다시 시도" onPress={onRetry} small />}
    </View>
  );
}

export function Empty({ text }) {
  const t = useTheme();
  return <View style={s.center}><Text style={[s.sub, { color: t.muted }]}>{text}</Text></View>;
}

export function Btn({ label, onPress, disabled, kind = 'primary', small, style }) {
  const t = useTheme();
  const bg = kind === 'primary' ? t.brand : 'transparent';
  const fg = kind === 'primary' ? t.brandContrast : t.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        s.btn, small && s.btnSmall,
        { backgroundColor: bg, borderColor: kind === 'primary' ? t.brand : t.borderStrong, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 },
        style,
      ]}
    >
      <Text style={[s.btnText, small && { fontSize: 13 }, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, style, onPress }) {
  const t = useTheme();
  const box = [s.card, { backgroundColor: t.card, borderColor: t.border }, style];
  if (!onPress) return <View style={box}>{children}</View>;
  return <Pressable onPress={onPress} style={({ pressed }) => [...box, { opacity: pressed ? 0.85 : 1 }]}>{children}</Pressable>;
}

export function Chip({ label, active, onPress }) {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[s.chip, { backgroundColor: active ? t.brand : t.card, borderColor: active ? t.brand : t.border }]}
    >
      <Text style={{ color: active ? t.brandContrast : t.text, fontWeight: active ? '800' : '600', fontSize: 14 }}>{label}</Text>
    </Pressable>
  );
}

// 서버에서 받는 이미지 — expo-image 가 디스크에 캐시하고, 화면에 보이는 크기만큼만 디코딩한다
export function Img({ uri, style, fit = 'cover', position = 'top' }) {
  const t = useTheme();
  if (!uri) return <View style={[style, { backgroundColor: t.hover }]} />;
  return <Image source={{ uri }} style={[style, { backgroundColor: t.hover }]} contentFit={fit} contentPosition={position} transition={120} recyclingKey={uri} />;
}

export function Tag({ text, color }) {
  const t = useTheme();
  return (
    <View style={[s.tag, { borderColor: color || t.border }]}>
      <Text style={{ color: color || t.sub, fontSize: 11, fontWeight: '700' }}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center', padding: 28, gap: 10 },
  sub: { fontSize: 13 },
  errText: { fontSize: 14, textAlign: 'center' },
  btn: { borderWidth: 1, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' },
  btnSmall: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10 },
  btnText: { fontSize: 15, fontWeight: '800' },
  card: { borderWidth: 1, borderRadius: 14, padding: 14 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  tag: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
});
