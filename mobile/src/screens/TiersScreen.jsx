// 공식 티어표 — 위에서 1~9티어를 고르고, 세부 등급(갑·을·병·정…)별로 캐릭터를 3열로 보여 준다.
// SectionList 는 화면에 보이는 줄만 그려서(가상화) 9티어처럼 50명짜리 티어도 가볍다. 이미지는 서버에서 받아 디스크에 캐시한다.
import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, SectionList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { chunk, TIER_BY_NUMBER, TIERS, tierImageUrl } from '../lib/tiers';
import { useTheme } from '../theme';
import { Chip, Img } from '../ui';

const COLS = 3;
const GAP = 8;
const PAD = 14;

export default function TiersScreen() {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const [n, setN] = useState(1);
  const [picked, setPicked] = useState(null);
  const tier = TIER_BY_NUMBER[n];
  const cardW = Math.floor((width - PAD * 2 - GAP * (COLS - 1)) / COLS);

  const sections = useMemo(() => tier.rows.map((row) => ({
    title: row.label,
    count: row.items.length,
    data: chunk(row.items, COLS),
  })), [tier]);

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <View style={[s.chips, { borderBottomColor: t.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: PAD }}>
          {TIERS.map((x) => <Chip key={x.tier} label={`${x.tier}티어`} active={x.tier === n} onPress={() => setN(x.tier)} />)}
        </ScrollView>
      </View>
      <SectionList
        sections={sections}
        keyExtractor={(row, i) => `${n}-${row[0]?.id}-${i}`}
        stickySectionHeadersEnabled={false}
        initialNumToRender={6}
        windowSize={7}
        contentContainerStyle={{ padding: PAD, paddingBottom: 40 }}
        ListHeaderComponent={(
          <View style={{ marginBottom: 6 }}>
            <Text style={[s.title, { color: t.text }]}>{tier.title}</Text>
            <Text style={{ color: t.sub, fontSize: 13 }}>{tier.desc} · 총 {tier.rows.reduce((a, r) => a + r.items.length, 0)}명</Text>
          </View>
        )}
        renderSectionHeader={({ section }) => (
          <View style={[s.grade, { backgroundColor: t.brandSoft, borderLeftColor: t.brand }]}>
            <Text style={{ color: t.dark ? t.brandStrong : t.brandContrast, fontWeight: '800', fontSize: 15 }}>{section.title}</Text>
            <Text style={{ color: t.sub, fontSize: 12 }}>{section.count}명</Text>
          </View>
        )}
        renderItem={({ item: row }) => (
          <View style={{ flexDirection: 'row', gap: GAP, marginBottom: GAP }}>
            {row.map((c) => (
              <Pressable key={c.id} onPress={() => setPicked(c)} style={{ width: cardW }}>
                <Img uri={tierImageUrl(c.img)} style={{ width: cardW, height: cardW, borderRadius: 10 }} />
                <Text style={[s.name, { color: t.text }]} numberOfLines={1}>{c.name}</Text>
              </Pressable>
            ))}
          </View>
        )}
      />

      <Modal visible={Boolean(picked)} transparent animationType="fade" onRequestClose={() => setPicked(null)}>
        <Pressable style={s.overlay} onPress={() => setPicked(null)}>
          {picked && (
            <View style={[s.sheet, { backgroundColor: t.elevated, borderColor: t.border }]}>
              <Img uri={tierImageUrl(picked.img)} style={s.big} fit="contain" position="center" />
              <Text style={{ color: t.text, fontSize: 18, fontWeight: '800' }}>{picked.name}</Text>
              <Text style={{ color: t.sub, fontSize: 13 }}>{picked.tier}티어 · {TIER_BY_NUMBER[picked.tier].rows.find((r) => r.items.some((i) => i.id === picked.id))?.label}</Text>
            </View>
          )}
        </Pressable>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  chips: { paddingVertical: 10, borderBottomWidth: 1 },
  title: { fontSize: 18, fontWeight: '800' },
  grade: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderLeftWidth: 4, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, marginTop: 14, marginBottom: 8 },
  name: { fontSize: 12, fontWeight: '600', marginTop: 4, textAlign: 'center' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  sheet: { width: '100%', maxWidth: 360, borderWidth: 1, borderRadius: 18, padding: 16, alignItems: 'center', gap: 6 },
  big: { width: '100%', height: 300, borderRadius: 12 },
});
