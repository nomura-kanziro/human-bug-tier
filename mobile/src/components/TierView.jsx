// 커스텀 티어표 보기 — 게시글의 tierData(등급 정의·배치·꾸미기)를 한 등급씩 그린다. 읽기 전용.
// 칸 이름은 웹과 같은 규칙(`<0부터 시작하는 등급 번호>_<세부등급>`)으로 배치를 찾는다.
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { frameColors, normalizeStyleMap } from '../lib/tierStyle';
import { TIERS, tierImageUrl } from '../lib/tiers';
import { useTheme } from '../theme';
import { Chip, Img } from '../ui';

export const DEFAULT_DEFINITIONS = TIERS.map((t) => ({ id: t.tier, title: t.title, subTiers: t.subTiers }));

export const zoneKey = (tierIndex, sub) => `${tierIndex}_${sub}`;

const COLS = 3;
const GAP = 6;
const PLATE = 54;

export default function TierView({ tierData }) {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const defs = tierData?.tierDefinitions?.length ? tierData.tierDefinitions : DEFAULT_DEFINITIONS;
  const state = tierData?.tierState || {};
  const styleMap = useMemo(() => normalizeStyleMap(tierData?.style), [tierData]);
  const current = defs[index] || defs[0];
  const { border, bg } = frameColors(styleMap, index);

  // 프레임(바깥 여백 28 + 테두리·안쪽 여백 24) 안에서 이름판을 뺀 칸의 폭으로 카드 한 장의 크기를 정한다
  const zoneW = width - 28 - 24 - PLATE - 8 - 16;
  const cardW = Math.floor((zoneW - GAP * (COLS - 1)) / COLS);

  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 14, paddingVertical: 10 }}>
        {defs.map((d, i) => <Chip key={d.id ?? i} label={`${i + 1}`} active={i === index} onPress={() => setIndex(i)} />)}
      </ScrollView>
      <Text style={{ color: t.text, fontWeight: '800', fontSize: 15, paddingHorizontal: 14, marginBottom: 8 }}>{current.title}</Text>
      <View style={[s.frame, { backgroundColor: bg, borderColor: border }]}>
        {(current.subTiers || []).map((sub) => {
          const chars = state[zoneKey(index, sub)] || [];
          return (
            <View key={sub} style={[s.row, { borderColor: `${border}55` }]}>
              <View style={[s.plate, { width: PLATE, borderColor: border, backgroundColor: `${border}22` }]}>
                <Text style={{ color: border, fontWeight: '800', fontSize: 13, textAlign: 'center' }}>{sub}</Text>
              </View>
              <View style={s.zone}>
                {chars.length === 0 && <Text style={s.empty}>비어 있음</Text>}
                {chars.map((c, i) => (
                  <View key={`${c.id || c.name}-${i}`} style={{ width: cardW }}>
                    <Img uri={tierImageUrl(c.img)} style={{ width: cardW, height: cardW, borderRadius: 8 }} />
                    <Text style={s.name} numberOfLines={1}>{c.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  frame: { marginHorizontal: 14, borderWidth: 2, borderRadius: 14, padding: 10, gap: 8 },
  row: { flexDirection: 'row', gap: 8, borderWidth: 1, borderRadius: 10, padding: 6, alignItems: 'flex-start' },
  plate: { alignSelf: 'stretch', borderWidth: 1, borderLeftWidth: 3, borderRadius: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 },
  zone: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: GAP, minHeight: 60, alignContent: 'flex-start' },
  empty: { color: '#6b7280', fontSize: 12, alignSelf: 'center', paddingLeft: 4 },
  name: { color: '#ffffff', fontSize: 10, textAlign: 'center', marginTop: 2 },
});
