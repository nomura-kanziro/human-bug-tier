// 휴버토큰 — AI 전용 포인트(행운 뽑기 포인트와 다른 지갑). 기본 500 지급, 더 필요하면 구매·후원 신청.
// 결제 대행이 없어서 신청은 "확인 대기"로 쌓이고 운영자가 확인·승인하면 적립된다. 카드·계좌 정보는 적지 않게 안내한다.
// 요금표는 서버(/api/ai/agent/info 의 pricing)에서 받은 그대로 보여 준다 — 숫자는 앱에 박아 두지 않는다.
import { useCallback, useEffect, useState } from 'react';
import { Linking, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { createTokenOrder, fetchMyTokens, useAgent } from '../agent';
import { useAuth } from '../auth';
import { useTheme } from '../theme';
import { Btn, Card, Chip, ErrorBox } from '../ui';

const SPONSOR_URL = 'https://buymeacoffee.com/limjinhengm';
const STATUS = { pending: ['확인 대기', '#f59e0b'], approved: ['적립 완료', '#16a34a'], rejected: ['거절됨', '#dc2626'] };
const fmt = (n) => Number(n || 0).toLocaleString('ko-KR');
const day = (v) => (v ? String(v).slice(0, 10) : '');

export default function TokenShopScreen({ navigation }) {
  const t = useTheme();
  const { isLoggedIn } = useAuth();
  const { info, refreshInfo, setTokens } = useAgent();
  const pricing = info?.pricing;
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [packId, setPackId] = useState('');
  const [memo, setMemo] = useState('');
  const [sMemo, setSMemo] = useState('');
  const [sAmount, setSAmount] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    if (!isLoggedIn) return;
    const res = await fetchMyTokens();
    if (res.ok && res.data) {
      setData(res.data);
      setError('');
      setTokens(res.data.tokens);
      setPackId((cur) => cur || res.data.packs?.[0]?.id || '');
    } else {
      setError(res.data?.error || '휴버토큰 정보를 불러오지 못했어요.');
    }
  }, [isLoggedIn, setTokens]);

  useEffect(() => { load(); if (!info) refreshInfo(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const order = async (payload, done) => {
    if (busy) return;
    setBusy(true);
    setNotice('');
    const res = await createTokenOrder(payload);
    setBusy(false);
    if (res.ok) {
      setNotice('신청을 받았어요. 운영자가 확인하면 휴버토큰이 적립돼요.');
      done();
      load();
    } else {
      setNotice(res.data?.error || res.error || '신청하지 못했어요.');
    }
  };

  if (!isLoggedIn) {
    return (
      <View style={[s.gate, { backgroundColor: t.bg }]}>
        <Text style={{ color: t.text, fontSize: 17, fontWeight: '800' }}>로그인이 필요해요</Text>
        <Btn label="로그인" onPress={() => navigation.navigate('Login')} />
      </View>
    );
  }

  const input = [s.input, { color: t.text, borderColor: t.border, backgroundColor: t.input }];
  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={s.body} keyboardShouldPersistTaps="handled" refreshControl={<RefreshControl refreshing={false} onRefresh={() => { load(); refreshInfo(); }} tintColor={t.brand} />}>
      {error ? <ErrorBox message={error} onRetry={load} /> : null}

      {data && (
        <Card style={{ gap: 4 }}>
          <Text style={{ color: t.muted, fontSize: 12 }}>보유 휴버토큰</Text>
          <Text style={{ color: t.brand, fontSize: 28, fontWeight: '800' }}>{fmt(data.tokens)}</Text>
          <Text style={{ color: t.sub, fontSize: 12 }}>처음에 {fmt(data.defaultTokens)}토큰을 드려요. Claude 엔진에서만 쓰이고, 행운 뽑기 포인트와는 다른 지갑이에요.</Text>
        </Card>
      )}

      {pricing && (
        <Card style={{ gap: 8 }}>
          <Text style={{ color: t.text, fontWeight: '800' }}>모델별 요금표 (한 번 실행할 때 평균)</Text>
          <View>
            <View style={s.tr}>
              <Text style={[s.th, s.model, { color: t.muted }]}>모델</Text>
              {pricing.efforts.map((e) => <Text key={e.id} style={[s.th, s.num, { color: t.muted }]}>{e.label}</Text>)}
            </View>
            {pricing.models.map((m) => (
              <View key={m.id} style={[s.tr, { borderTopWidth: 1, borderTopColor: t.border }]}>
                <Text style={[s.model, { color: t.text, fontWeight: '700', fontSize: 12 }]}>{m.label}</Text>
                {pricing.efforts.map((e) => <Text key={e.id} style={[s.num, { color: t.sub, fontSize: 12 }]}>{m.effort || e.id === pricing.defaultEffort ? m.costs[e.id] : '—'}</Text>)}
              </View>
            ))}
          </View>
          <Text style={{ color: t.muted, fontSize: 11 }}>
            단위는 휴버토큰이에요. 이용법 안내·통합 검색은 토큰이 들지 않고, Claude 가 답을 쓰지 못하면 받은 토큰을 돌려드려요. 무료 엔진은 하루 {pricing.freeDailyLimit}번까지 토큰 없이 쓸 수 있어요.
          </Text>
        </Card>
      )}

      {data && (
        <>
          <Card style={{ gap: 8 }}>
            <Text style={{ color: t.text, fontWeight: '800' }}>휴버토큰 구매 신청</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {data.packs.map((p) => <Chip key={p.id} label={`${fmt(p.tokens)}토큰 · ${fmt(p.price)}원`} active={packId === p.id} onPress={() => setPackId(p.id)} />)}
            </View>
            <TextInput value={memo} onChangeText={setMemo} maxLength={80} placeholder="확인용 메모 (입금자명 등)" placeholderTextColor={t.muted} style={input} />
            <Btn label="구매 신청" small disabled={busy || !packId || !memo.trim()} onPress={() => order({ kind: 'purchase', packId, memo }, () => setMemo(''))} />
          </Card>

          <Card style={{ gap: 8 }}>
            <Text style={{ color: t.text, fontWeight: '800' }}>후원하고 휴버토큰 받기</Text>
            <Text style={{ color: t.sub, fontSize: 12 }}>먼저 후원 페이지에서 후원한 뒤, 후원할 때 쓴 이름과 금액을 남겨 주세요. 운영자가 확인하고 적립해 드려요.</Text>
            <Btn label="후원 페이지 열기" kind="ghost" small onPress={() => Linking.openURL(SPONSOR_URL)} />
            <TextInput value={sMemo} onChangeText={setSMemo} maxLength={80} placeholder="후원할 때 쓴 이름" placeholderTextColor={t.muted} style={input} />
            <TextInput value={sAmount} onChangeText={(v) => setSAmount(v.replace(/[^0-9]/g, ''))} keyboardType="number-pad" placeholder="금액(원)" placeholderTextColor={t.muted} style={input} />
            <Btn label="후원 확인 신청" small disabled={busy || !sMemo.trim()} onPress={() => order({ kind: 'sponsor', memo: sMemo, amount: Number(sAmount) || 0 }, () => { setSMemo(''); setSAmount(''); })} />
          </Card>

          <Text style={{ color: t.muted, fontSize: 12 }}>ℹ️ {data.payGuide} 카드번호·계좌번호 같은 결제 정보는 적지 마세요.</Text>
          {notice ? <Text style={{ color: t.brand, fontSize: 13, fontWeight: '700' }}>{notice}</Text> : null}

          {data.orders.length > 0 && (
            <Card style={{ gap: 6 }}>
              <Text style={{ color: t.text, fontWeight: '800' }}>내 신청</Text>
              {data.orders.map((o) => (
                <View key={o.id} style={{ gap: 1 }}>
                  <Text style={{ color: t.text, fontSize: 13 }}>
                    <Text style={{ color: (STATUS[o.status] || [])[1] || t.muted, fontWeight: '800' }}>{(STATUS[o.status] || [o.status])[0]} </Text>
                    {o.kindLabel}{o.tokens ? ` · ${fmt(o.tokens)}토큰` : ''}{o.price ? ` · ${fmt(o.price)}원` : ''}
                  </Text>
                  <Text style={{ color: t.muted, fontSize: 11 }}>{day(o.createdAt)}{o.adminNote ? ` · ${o.adminNote}` : ''}</Text>
                </View>
              ))}
            </Card>
          )}

          {data.logs.length > 0 && (
            <Card style={{ gap: 6 }}>
              <Text style={{ color: t.text, fontWeight: '800' }}>최근 내역</Text>
              {data.logs.map((l) => (
                <View key={l.id} style={{ gap: 1 }}>
                  <Text style={{ color: t.text, fontSize: 13 }}>
                    <Text style={{ color: l.delta > 0 ? t.ok : t.bad, fontWeight: '800' }}>{l.delta > 0 ? '+' : ''}{fmt(l.delta)} </Text>{l.detail || l.sourceLabel}
                  </Text>
                  <Text style={{ color: t.muted, fontSize: 11 }}>{day(l.createdAt)} · 잔액 {fmt(l.balanceAfter)}</Text>
                </View>
              ))}
            </Card>
          )}
        </>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  gate: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 28 },
  body: { padding: 16, gap: 12 },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 14 },
  tr: { flexDirection: 'row', paddingVertical: 6, alignItems: 'center' },
  th: { fontSize: 11, fontWeight: '700' },
  model: { flex: 2.2 },
  num: { flex: 1, textAlign: 'center' },
});
