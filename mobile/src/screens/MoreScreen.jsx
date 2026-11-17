// 더보기 — 메뉴 목록. (계정·행운 뽑기는 해당 화면을 만들 때 이 목록 위에 붙인다)
import { Linking, ScrollView, StyleSheet, Text } from 'react-native';
import { SITE_URL } from '../config';
import { useTheme } from '../theme';
import { Card } from '../ui';

export default function MoreScreen({ navigation }) {
  const t = useTheme();
  const items = [
    { icon: '📢', title: '공지 · 새 소식', onPress: () => navigation.navigate('NoticeList') },
    { icon: '📡', title: '서버 연결 상태', onPress: () => navigation.navigate('Status') },
    { icon: '🌐', title: '웹 사이트 열기', onPress: () => Linking.openURL(SITE_URL) },
  ];
  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={s.body}>
      {items.map((i) => (
        <Card key={i.title} onPress={i.onPress} style={s.row}>
          <Text style={{ fontSize: 22 }}>{i.icon}</Text>
          <Text style={{ color: t.text, fontSize: 16, fontWeight: '700' }}>{i.title}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  body: { padding: 16, gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
