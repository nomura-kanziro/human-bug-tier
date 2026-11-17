// 공지 — 목록(전체 · 공지 · 새 소식)과 상세. 상세는 마크다운 본문을 RichText 로 그린다.
import { useState } from 'react';
import { FlatList, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { apiRequest } from '../api';
import RichText from '../components/RichText';
import { formatDateTime, idOf } from '../lib/format';
import { useTheme } from '../theme';
import { Card, Chip, Empty, ErrorBox, Loading, Tag, useFetch } from '../ui';

const FILTERS = [{ key: '', label: '전체' }, { key: 'notice', label: '공지' }, { key: 'news', label: '새 소식' }];

export function NoticeListScreen({ navigation }) {
  const t = useTheme();
  const [category, setCategory] = useState('');
  const list = useFetch(() => apiRequest(`/api/notices${category ? `?category=${category}` : ''}`, { auth: false }), [category]);

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <View style={[s.chips, { borderBottomColor: t.border }]}>
        {FILTERS.map((f) => <Chip key={f.key} label={f.label} active={category === f.key} onPress={() => setCategory(f.key)} />)}
      </View>
      {list.loading && !list.data ? <Loading /> : list.error && !list.data ? <ErrorBox message={list.error} onRetry={() => list.reload()} /> : (
        <FlatList
          data={list.data || []}
          keyExtractor={idOf}
          contentContainerStyle={{ padding: 14, gap: 8 }}
          refreshControl={<RefreshControl refreshing={false} onRefresh={() => list.reload(true)} tintColor={t.brand} />}
          ListEmptyComponent={<Empty text="공지가 없어요." />}
          renderItem={({ item }) => (
            <Card style={{ gap: 5 }} onPress={() => navigation.navigate('NoticeDetail', { id: idOf(item), notice: item })}>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                {item.isPinned && <Tag text="📌 고정" color={t.brand} />}
                <Tag text={item.category === 'news' ? '새 소식' : '공지'} />
                {item.source === 'youtube' && <Tag text="YouTube" color="#ef4444" />}
              </View>
              <Text style={{ color: t.text, fontSize: 15, fontWeight: '700' }} numberOfLines={2}>{item.title}</Text>
              {item.summary ? <Text style={{ color: t.sub, fontSize: 13 }} numberOfLines={2}>{item.summary}</Text> : null}
              <Text style={{ color: t.muted, fontSize: 12 }}>{formatDateTime(item.createdAt)}</Text>
            </Card>
          )}
        />
      )}
    </View>
  );
}

export function NoticeDetailScreen({ route }) {
  const t = useTheme();
  const { id, notice: given } = route.params;
  // 목록에서 넘어왔으면 다시 받지 않는다
  const detail = useFetch(() => (given ? Promise.resolve({ ok: true, data: given }) : apiRequest(`/api/notices/${encodeURIComponent(id)}`, { auth: false })), [id]);
  const n = detail.data;
  if (detail.loading && !n) return <Loading />;
  if (detail.error && !n) return <ErrorBox message={detail.error} onRetry={() => detail.reload()} />;
  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={{ padding: 16, gap: 12 }}>
      <View style={{ flexDirection: 'row', gap: 6 }}>
        {n.isPinned && <Tag text="📌 고정" color={t.brand} />}
        <Tag text={n.category === 'news' ? '새 소식' : '공지'} />
      </View>
      <Text style={{ color: t.text, fontSize: 21, fontWeight: '800' }}>{n.title}</Text>
      <Text style={{ color: t.muted, fontSize: 12 }}>{n.author || '관리자'} · {formatDateTime(n.createdAt)}</Text>
      {n.summary ? <Text style={[s.summary, { backgroundColor: t.brandSoft, color: t.text }]}>{n.summary}</Text> : null}
      <RichText content={n.content} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  chips: { flexDirection: 'row', gap: 8, padding: 12, borderBottomWidth: 1 },
  summary: { padding: 12, borderRadius: 10, fontSize: 14, lineHeight: 21 },
});
