// 행운 뽑기 — "오늘의 행운 티어". 웹과 같은 서버 규칙: 회원은 하루 20회·3분 쿨다운에 포인트가 쌓이고,
// 게스트는 24시간에 한 번 체크만 된다(기록 없음, 기기에만 기억). 포커·랜덤 뽑기는 배팅 화면이 복잡해 웹으로 안내한다.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import { SITE_URL } from '../config';
import { tierImageUrl } from '../lib/tiers';
import { getItem, setItem } from '../storage';
import { useTheme } from '../theme';
import { Btn, Card, Img, Tag } from '../ui';

const SUSPENSE_MS = 2200;
const GUEST_KEY = 'hbt.luckGuest';
const GUEST_MS = 24 * 60 * 60 * 1000;
// 남은 시간 표기 — 1시간 넘으면 시:분:초(게스트 24시간), 아니면 분:초
const fmtClock = (sec) => {
  const h = Math.floor(sec / 3600);
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const r = String(sec % 60).padStart(2, '0');
  return h > 0 ? `${h}:${m}:${r}` : `${m}:${r}`;
};
const delta = (n) => `${n > 0 ? '+' : ''}${n}P`;

export default function LuckDrawScreen({ navigation }) {
  const t = useTheme();
  const { isLoggedIn } = useAuth();
  const [config, setConfig] = useState(null);
  const [status, setStatus] = useState(null);        // 회원: 오늘 상태(remainingToday, dailyLimit, points …)
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState(null);        // { result, guest, pointsDelta }
  const [drawing, setDrawing] = useState(false);
  const [reel, setReel] = useState(1);
  const [message, setMessage] = useState('');
  const [cool, setCool] = useState(0);               // 다음 뽑기까지 남은 초
  const timer = useRef(null);

  const load = useCallback(async () => {
    const cfg = await apiRequest('/api/luck-draw/config', { auth: false });
    if (cfg.ok) setConfig(cfg.data);
    if (isLoggedIn) {
      const today = await apiRequest('/api/luck-draw/today');
      if (today.ok) {
        setStatus(today.data);
        setCool(today.data.cooldownRemainingSec || 0);
        if (today.data.lastResult) setResult((r) => r || { result: today.data.lastResult, guest: false });
      }
      const hist = await apiRequest('/api/luck-draw/history?page=1');
      if (hist.ok) setHistory(hist.data.items || []);
    } else {
      try {
        const g = JSON.parse((await getItem(GUEST_KEY)) || 'null');
        if (g && Date.now() - g.lastDrawAt < GUEST_MS) {
          setResult({ result: g.result, guest: true });
          setCool(Math.ceil((GUEST_MS - (Date.now() - g.lastDrawAt)) / 1000));
        }
      } catch { /* 저장 값이 깨졌으면 무시 */ }
    }
  }, [isLoggedIn]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => () => clearInterval(timer.current), []);

  // 쿨다운 카운트다운
  useEffect(() => {
    if (cool <= 0) return undefined;
    const id = setInterval(() => setCool((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(id);
  }, [cool > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  const limitReached = Boolean(isLoggedIn && status && status.remainingToday <= 0);
  const disabled = drawing || limitReached || cool > 0;

  const draw = async () => {
    if (disabled) return;
    setDrawing(true);
    setMessage('');
    setResult(null);
    let n = 1;
    timer.current = setInterval(() => { n = (n % 9) + 1; setReel(n); }, 90);   // 연출용 — 실제 결과와 무관
    const [res] = await Promise.all([
      apiRequest('/api/luck-draw/daily', { method: 'POST' }),
      new Promise((r) => setTimeout(r, SUSPENSE_MS)),
    ]);
    clearInterval(timer.current);
    setDrawing(false);
    if (!res.ok) {
      if (res.data?.cooldown) setCool(res.data.cooldownRemainingSec || 0);
      setMessage(res.data?.error || res.error || '뽑기에 실패했어요.');
      return;
    }
    const drawn = res.data.result || res.data;
    const guest = !isLoggedIn || res.data.saved === false;
    setResult({ result: drawn, guest, pointsDelta: res.data.pointsDelta });
    if (guest) {
      await setItem(GUEST_KEY, JSON.stringify({ lastDrawAt: Date.now(), result: drawn }));
      setCool(Math.ceil(GUEST_MS / 1000));
      setMessage('체크 결과예요. 로그인하면 기록과 포인트가 남아요.');
    } else {
      setCool(res.data.cooldownRemainingSec || 0);
      load();
    }
  };

  const label = drawing ? '뽑는 중…' : limitReached ? '오늘 횟수를 모두 썼어요' : cool > 0 ? `다음 뽑기까지 ${fmtClock(cool)}` : '오늘의 행운 뽑기';
  const r = result?.result;

  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={s.body} refreshControl={<RefreshControl refreshing={false} onRefresh={load} tintColor={t.brand} />}>
      <Card style={{ gap: 4 }}>
        <Text style={{ color: t.text, fontSize: 18, fontWeight: '800' }}>오늘의 행운 티어</Text>
        <Text style={{ color: t.sub, fontSize: 13 }}>
          {isLoggedIn
            ? (status ? `오늘 남은 횟수 ${status.remainingToday}/${status.dailyLimit} · 보유 ${status.points ?? 0}P` : '불러오는 중…')
            : '게스트는 24시간에 한 번 체크할 수 있어요. 로그인하면 하루 20번, 포인트도 쌓여요.'}
        </Text>
      </Card>

      <Btn label={label} onPress={draw} disabled={disabled} />
      {message ? <Text style={{ color: t.sub, fontSize: 13, textAlign: 'center' }}>{message}</Text> : null}
      {!isLoggedIn && <Btn label="로그인하고 포인트 모으기" kind="ghost" small onPress={() => navigation.navigate('Login')} />}

      <Card style={s.stage}>
        {drawing ? (
          <Text style={{ color: t.brand, fontSize: 64, fontWeight: '800' }}>{reel}</Text>
        ) : r ? (
          <>
            <Img uri={tierImageUrl(r.imagePath)} style={s.pic} />
            <Text style={{ color: t.brand, fontSize: 26, fontWeight: '800' }}>{r.tier}티어</Text>
            <Text style={{ color: t.text, fontSize: 17, fontWeight: '700' }}>{r.characterName}</Text>
            {typeof result.pointsDelta === 'number' && !result.guest && <Text style={{ color: result.pointsDelta >= 0 ? t.ok : t.bad, fontWeight: '800' }}>{delta(result.pointsDelta)}</Text>}
            {result.guest && <Tag text="체크 결과 · 저장되지 않음" />}
          </>
        ) : (
          <Text style={{ color: t.muted }}>버튼을 누르면 오늘의 티어가 나와요</Text>
        )}
      </Card>

      {config && (
        <Card style={{ gap: 6 }}>
          <Text style={{ color: t.text, fontWeight: '800' }}>티어별 확률 · 포인트</Text>
          <View style={s.table}>
            {Object.keys(config.pointsTable).map((k) => (
              <View key={k} style={[s.cell, { borderColor: t.border }]}>
                <Text style={{ color: t.muted, fontSize: 11 }}>{k}티어 {config.weights?.[k] != null ? `${config.weights[k]}%` : ''}</Text>
                <Text style={{ color: config.pointsTable[k] >= 0 ? t.ok : t.bad, fontWeight: '800', fontSize: 13 }}>{delta(config.pointsTable[k])}</Text>
              </View>
            ))}
          </View>
        </Card>
      )}

      {isLoggedIn && history.length > 0 && (
        <Card style={{ gap: 6 }}>
          <Text style={{ color: t.text, fontWeight: '800' }}>최근 기록</Text>
          {history.map((h, i) => (
            <View key={h.id || i} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: t.text, fontSize: 13 }}>{h.tier}티어 · {h.characterName}</Text>
              <Text style={{ color: t.muted, fontSize: 12 }}>{h.drawDate}</Text>
            </View>
          ))}
        </Card>
      )}

      <Card style={{ gap: 6 }}>
        <Text style={{ color: t.text, fontWeight: '800' }}>행운 티어 포커 · 랜덤 뽑기</Text>
        <Text style={{ color: t.sub, fontSize: 13 }}>포인트를 거는 게임은 화면이 복잡해 웹에서 즐겨 주세요.</Text>
        <Btn label="웹에서 열기" kind="ghost" small onPress={() => Linking.openURL(`${SITE_URL}/luck-draw#poker`)} />
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  body: { padding: 16, gap: 10 },
  stage: { alignItems: 'center', gap: 6, minHeight: 230, justifyContent: 'center' },
  pic: { width: 150, height: 150, borderRadius: 14 },
  table: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  cell: { width: '31.5%', borderWidth: 1, borderRadius: 8, padding: 6, alignItems: 'center' },
});
