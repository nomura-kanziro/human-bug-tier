// 내 정보 — 계정, 행운 포인트·출석, 휴버토큰, 메뉴. 로그인하지 않았으면 로그인 안내.
import { Alert, Linking, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import { SITE_URL } from '../config';
import { useTheme } from '../theme';
import { Btn, Card, Loading, useFetch } from '../ui';

function Stat({ label, value, hint }) {
  const t = useTheme();
  return (
    <View style={[s.stat, { backgroundColor: t.card, borderColor: t.border }]}>
      <Text style={{ color: t.muted, fontSize: 11 }}>{label}</Text>
      <Text style={{ color: t.text, fontSize: 17, fontWeight: '800' }}>{value}</Text>
      {hint ? <Text style={{ color: t.sub, fontSize: 11 }}>{hint}</Text> : null}
    </View>
  );
}

export default function MyScreen({ navigation }) {
  const t = useTheme();
  const { user, isLoggedIn, logout } = useAuth();
  const stats = useFetch(() => (isLoggedIn ? apiRequest('/api/luck-draw/stats') : Promise.resolve({ ok: true, data: null })), [isLoggedIn]);
  const att = useFetch(() => (isLoggedIn ? apiRequest('/api/luck-draw/attendance') : Promise.resolve({ ok: true, data: null })), [isLoggedIn]);
  const wallet = useFetch(() => (isLoggedIn ? apiRequest('/api/ai/tokens') : Promise.resolve({ ok: true, data: null })), [isLoggedIn]);
  const reload = () => { stats.reload(true); att.reload(true); wallet.reload(true); };
  const st = stats.data;
  const a = att.data;
  const w = wallet.data;

  const confirmLogout = () => Alert.alert('로그아웃할까요?', '', [
    { text: '취소', style: 'cancel' },
    { text: '로그아웃', style: 'destructive', onPress: logout },
  ]);

  const menu = [
    { icon: '🍀', title: '행운 뽑기', onPress: () => navigation.navigate('LuckDraw') },
    { icon: '🪙', title: '휴버토큰 충전 · 요금표', onPress: () => navigation.navigate('TokenShop') },
    { icon: '🎨', title: '커스텀 메이커', onPress: () => navigation.navigate('CustomMaker') },
    { icon: '📢', title: '공지 · 새 소식', onPress: () => navigation.navigate('NoticeList') },
    { icon: '📡', title: '서버 연결 상태', onPress: () => navigation.navigate('Status') },
    { icon: '🌐', title: '웹 사이트 열기', onPress: () => Linking.openURL(SITE_URL) },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: t.bg }}
      contentContainerStyle={s.body}
      refreshControl={isLoggedIn ? <RefreshControl refreshing={false} onRefresh={reload} tintColor={t.brand} /> : undefined}
    >
      {isLoggedIn ? (
        <>
          <Card style={{ gap: 4 }}>
            <Text style={{ color: t.text, fontSize: 20, fontWeight: '800' }}>{user.nickname}</Text>
            {user.email ? <Text style={{ color: t.muted, fontSize: 12 }}>{user.email}</Text> : null}
          </Card>
          {stats.loading && !st ? <Loading /> : (
            <View style={s.stats}>
              <Stat label="행운 포인트" value={`${(st?.points ?? 0).toLocaleString('ko-KR')}P`} />
              <Stat label="뽑은 횟수" value={`${st?.totalDraws ?? 0}회`} hint={st?.bestTier ? `최고 ${st.bestTier}티어` : ''} />
              <Stat label="출석" value={a ? (a.todayDone ? '오늘 완료' : '오늘 미완료') : '-'} hint={a ? `연속 ${a.checkedDays}일차` : ''} />
              <Stat label="휴버토큰" value={w ? `${w.tokens.toLocaleString('ko-KR')}` : '-'} hint={w ? `무료 ${w.free.left}/${w.free.limit}회` : ''} />
            </View>
          )}
        </>
      ) : (
        <Card style={{ gap: 8, alignItems: 'center' }}>
          <Text style={{ color: t.text, fontSize: 17, fontWeight: '800' }}>로그인하고 더 즐겨요</Text>
          <Text style={{ color: t.sub, fontSize: 13, textAlign: 'center' }}>추천·댓글, 행운 포인트, 에이전트 봇은 로그인이 필요해요.</Text>
          <Btn label="로그인" onPress={() => navigation.navigate('Login')} />
        </Card>
      )}

      {menu.map((m) => (
        <Card key={m.title} onPress={m.onPress} style={s.row}>
          <Text style={{ fontSize: 22 }}>{m.icon}</Text>
          <Text style={{ color: t.text, fontSize: 16, fontWeight: '700' }}>{m.title}</Text>
        </Card>
      ))}

      {isLoggedIn && <Btn label="로그아웃" kind="ghost" onPress={confirmLogout} />}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  body: { padding: 16, gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  stat: { width: '48.5%', borderWidth: 1, borderRadius: 12, padding: 12, gap: 1 },
});
