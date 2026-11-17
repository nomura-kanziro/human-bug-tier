// 홈 — 로고, 바로가기 카드, 최근 공지. 웹 홈의 퀵 카드와 같은 구성을 모바일 크기로 줄였다.
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import { logoUrl } from '../lib/tiers';
import { formatDate, idOf } from '../lib/format';
import { useTheme } from '../theme';
import { Card, Img, Loading, Tag, useFetch } from '../ui';

const QUICK = [
  { icon: '🏆', title: '공식 티어표', desc: '1~9티어 캐릭터', go: ['Tabs', { screen: 'Tiers' }] },
  { icon: '🎨', title: '커스텀 메이커', desc: '나만의 티어표', go: ['CustomMaker'] },
  { icon: '💬', title: '게시판', desc: '티어표 공유', go: ['Tabs', { screen: 'Board' }] },
  { icon: '🍀', title: '행운 뽑기', desc: '오늘의 행운 티어', go: ['LuckDraw'] },
  { icon: '🤖', title: '에이전트 봇', desc: '말로 시키는 작업', go: ['Tabs', { screen: 'Agent' }] },
  { icon: '📢', title: '공지 · 소식', desc: '업데이트 안내', go: ['NoticeList'] },
];

export default function HomeScreen({ navigation }) {
  const t = useTheme();
  const { width } = useWindowDimensions();
  // 항상 가로 2칸: 화면 폭 − 좌우 여백(16×2) − 칸 사이 간격(10) 을 반으로 나눈 픽셀 폭(퍼센트는 반올림으로 줄이 바뀔 수 있다)
  const cardW = Math.floor((width - 32 - 10) / 2);
  const { user } = useAuth();
  const notices = useFetch(() => apiRequest('/api/notices?limit=3', { auth: false }), []);

  return (
    <ScrollView
      style={{ backgroundColor: t.bg }}
      contentContainerStyle={s.body}
      refreshControl={<RefreshControl refreshing={false} onRefresh={() => notices.reload(true)} tintColor={t.brand} />}
    >
      <View style={s.hero}>
        <Img uri={logoUrl()} fit="contain" position="center" style={s.logo} />
        <View style={{ flex: 1 }}>
          <Text style={[s.title, { color: t.text }]}>휴버대 티어표</Text>
          <Text style={{ color: t.sub, fontSize: 13 }}>{user ? `${user.nickname} 님, 반가워요` : '휴먼버그대학교 캐릭터 티어 사이트'}</Text>
        </View>
      </View>

      <View style={s.grid}>
        {QUICK.map((q) => (
          <Pressable
            key={q.title}
            onPress={() => navigation.navigate(...q.go)}
            style={({ pressed }) => [s.quick, { width: cardW, backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.85 : 1 }]}
          >
            <Text style={s.quickIcon}>{q.icon}</Text>
            <Text style={[s.quickTitle, { color: t.text }]}>{q.title}</Text>
            <Text style={{ color: t.muted, fontSize: 12 }}>{q.desc}</Text>
          </Pressable>
        ))}
      </View>

      <View style={s.sectionHead}>
        <Text style={[s.section, { color: t.text }]}>최근 공지</Text>
        <Text style={{ color: t.link, fontSize: 13 }} onPress={() => navigation.navigate('NoticeList')}>전체 보기 →</Text>
      </View>
      {notices.loading && !notices.data && <Loading />}
      {notices.error && !notices.data && <Text style={{ color: t.bad, fontSize: 13 }}>{notices.error}</Text>}
      {(notices.data || []).map((n) => (
        <Card key={idOf(n)} style={{ marginBottom: 8, gap: 4 }} onPress={() => navigation.navigate('NoticeDetail', { id: idOf(n), notice: n })}>
          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            {n.isPinned && <Tag text="📌 고정" color={t.brand} />}
            <Tag text={n.category === 'news' ? '새 소식' : '공지'} />
          </View>
          <Text style={{ color: t.text, fontSize: 15, fontWeight: '700' }} numberOfLines={2}>{n.title}</Text>
          <Text style={{ color: t.muted, fontSize: 12 }}>{formatDate(n.createdAt)}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  body: { padding: 16, gap: 12 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 52, height: 52, borderRadius: 26 },
  title: { fontSize: 24, fontWeight: '800' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  quick: { borderWidth: 1, borderRadius: 14, padding: 14, gap: 3 },
  quickIcon: { fontSize: 26 },
  quickTitle: { fontSize: 15, fontWeight: '800' },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 },
  section: { fontSize: 17, fontWeight: '800' },
});
