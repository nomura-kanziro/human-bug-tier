// 커스텀 메이커 — 내 티어표 만들기. 모바일에서는 끌어다 놓기 대신 "탭해서 배치"(웹 모바일 화면과 같은 방식):
//   칸의 "＋" → 캐릭터 고르기(검색·여러 명 연속 선택) / 놓인 캐릭터 탭 → 다른 칸으로 옮기기·빼기.
// 배치는 웹과 같은 형식으로 기기에 자동 저장되고, 꾸미기(테두리 색·배경)와 게시판 업로드까지 된다.
// PNG/PDF 저장은 아직 없다(이미지 저장 모듈을 앱에 묶으면 무거워져 보류 — 웹에서 지원).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import {
  buildUploadPayload, countPlaced, loadMaker, placeChar, placedIds, removeChar, saveMaker, zoneKey,
} from '../lib/maker';
import { ALL_CHARACTERS, TIERS, tierImageUrl } from '../lib/tiers';
import { frameColors } from '../lib/tierStyle';
import { useTheme } from '../theme';
import { Btn, Chip, Img, Loading } from '../ui';

const SWATCHES = ['#ffcc00', '#ffe566', '#ffffff', '#ff3b5c', '#ff7a3d', '#39ff14', '#7cf0ff', '#9ad8ff', '#a78bfa', '#ff4dcd'];
const EFFECTS = [['none', '없음'], ['glow', '글로우'], ['aurora', '오로라'], ['stars', '별빛'], ['ember', '불씨'], ['frost', '서리'], ['neon', '네온'], ['crimson', '핏빛'], ['void', '심연'], ['royal', '로얄'], ['halloween', '할로윈']];
const COLS = 3;
const GAP = 6;
const PLATE = 50;

export default function CustomMakerScreen({ navigation }) {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const { user, isLoggedIn } = useAuth();
  const [ready, setReady] = useState(false);
  const [state, setState] = useState({});
  const [style, setStyle] = useState({});
  const [index, setIndex] = useState(0);
  const [pool, setPool] = useState(null);         // { key } — 캐릭터 고르기 대상 칸
  const [move, setMove] = useState(null);         // 놓인 캐릭터 { char, from }
  const [decor, setDecor] = useState(false);
  const [upload, setUpload] = useState(false);

  // 처음 열 때 저장된 배치를 읽고, 바뀔 때마다 저장한다(0.4초 모아서)
  useEffect(() => { loadMaker().then((m) => { setState(m.state); setStyle(m.style); setReady(true); }); }, []);
  const saveTimer = useRef(null);
  useEffect(() => {
    if (!ready) return undefined;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveMaker(state, style), 400);
    return () => clearTimeout(saveTimer.current);
  }, [state, style, ready]);

  // 에이전트 봇이 초안을 넣은 뒤 이 화면으로 다시 올 때 최신 저장값을 읽는다
  useEffect(() => navigation.addListener('focus', () => { loadMaker().then((m) => { setState(m.state); setStyle(m.style); }); }), [navigation]);

  const tier = TIERS[index];
  const { border, bg } = frameColors(style, index);
  const total = countPlaced(state);
  const zoneW = width - 28 - 20 - PLATE - 8 - 12;
  const cardW = Math.floor((zoneW - GAP * (COLS - 1)) / COLS);

  const clearAll = () => Alert.alert('배치를 모두 비울까요?', '꾸미기 설정은 그대로 둬요.', [
    { text: '취소', style: 'cancel' },
    { text: '비우기', style: 'destructive', onPress: () => setState({}) },
  ]);

  if (!ready) return <Loading />;

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <View style={[s.toolbar, { borderBottomColor: t.border }]}>
        <Text style={{ color: t.sub, fontSize: 13, flex: 1 }}>배치 {total}명 · 자동 저장</Text>
        <Btn label="꾸미기" kind="ghost" small onPress={() => setDecor(true)} />
        <Btn label="초기화" kind="ghost" small onPress={clearAll} disabled={total === 0} />
        <Btn label="게시판 업로드" small onPress={() => (isLoggedIn ? (total ? setUpload(true) : Alert.alert('배치한 캐릭터가 없어요.')) : navigation.navigate('Login'))} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 14, paddingVertical: 10 }}>
          {TIERS.map((x, i) => <Chip key={x.tier} label={`${x.tier}`} active={i === index} onPress={() => setIndex(i)} />)}
        </ScrollView>
        <Text style={{ color: t.text, fontWeight: '800', fontSize: 15, paddingHorizontal: 14, marginBottom: 8 }}>{tier.title}</Text>

        <View style={[s.frame, { backgroundColor: bg, borderColor: border }]}>
          {tier.subTiers.map((sub) => {
            const key = zoneKey(index, sub);
            const chars = state[key] || [];
            return (
              <View key={sub} style={[s.row, { borderColor: `${border}55` }]}>
                <View style={[s.plate, { width: PLATE, borderColor: border, backgroundColor: `${border}22` }]}>
                  <Text style={{ color: border, fontWeight: '800', fontSize: 12, textAlign: 'center' }}>{sub}</Text>
                </View>
                <View style={s.zone}>
                  {chars.map((c) => (
                    <Pressable key={c.id} style={{ width: cardW }} onPress={() => setMove({ char: c, from: key })}>
                      <Img uri={tierImageUrl(c.img)} style={{ width: cardW, height: cardW, borderRadius: 8 }} />
                      <Text style={s.name} numberOfLines={1}>{c.name}</Text>
                    </Pressable>
                  ))}
                  <Pressable onPress={() => setPool({ key })} style={[s.add, { width: cardW, height: cardW, borderColor: border }]}>
                    <Text style={{ color: border, fontSize: 24 }}>＋</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>
        <Text style={{ color: t.muted, fontSize: 12, padding: 14 }}>＋ 를 눌러 캐릭터를 고르고, 놓인 캐릭터를 누르면 다른 칸으로 옮기거나 뺄 수 있어요.</Text>
      </ScrollView>

      <PoolModal
        target={pool}
        state={state}
        onClose={() => setPool(null)}
        onPick={(c) => setState((cur) => (c.__remove ? removeChar(cur, c.id) : placeChar(cur, c, pool.key)))}
        label={pool ? `${tier.title.split(' - ')[0]} · ${pool.key.split('_').slice(1).join('_')}` : ''}
      />
      <MoveModal target={move} onClose={() => setMove(null)} onMove={(key) => { setState((cur) => placeChar(cur, move.char, key)); setMove(null); }} onRemove={() => { setState((cur) => removeChar(cur, move.char.id)); setMove(null); }} />
      <DecorModal visible={decor} tierIndex={index} style={style} onClose={() => setDecor(false)} onChange={setStyle} />
      <UploadModal visible={upload} onClose={() => setUpload(false)} state={state} style={style} user={user} onDone={(id) => { setUpload(false); navigation.navigate('PostDetail', { id }); }} />
    </View>
  );
}

// 캐릭터 고르기 — 검색해서 여러 명을 연속으로 담는다. 이미 다른 칸에 있는 캐릭터는 흐리게 보여 주고, 누르면 이 칸으로 옮겨 온다.
function PoolModal({ target, state, onClose, onPick, label }) {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const [q, setQ] = useState('');
  const placed = useMemo(() => placedIds(state), [state]);
  const inThis = useMemo(() => new Set((target ? state[target.key] || [] : []).map((c) => c.id)), [state, target]);
  const list = useMemo(() => {
    const key = q.trim().replace(/\s+/g, '');
    return key ? ALL_CHARACTERS.filter((c) => c.name.replace(/\s+/g, '').includes(key)) : ALL_CHARACTERS;
  }, [q]);
  const cols = 4;
  const w = Math.floor((width - 24 - GAP * (cols - 1)) / cols);
  const rows = useMemo(() => {
    const out = [];
    for (let i = 0; i < list.length; i += cols) out.push(list.slice(i, i + cols));
    return out;
  }, [list]);

  return (
    <Modal visible={Boolean(target)} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: t.bg, paddingTop: 36 }}>
        <View style={[s.poolHead, { borderBottomColor: t.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: t.text, fontWeight: '800', fontSize: 16 }}>캐릭터 고르기</Text>
            <Text style={{ color: t.sub, fontSize: 12 }}>{label} · 누르면 담고, 다시 누르면 빼요</Text>
          </View>
          <Btn label="완료" small onPress={onClose} />
        </View>
        <TextInput value={q} onChangeText={setQ} placeholder="이름 검색" placeholderTextColor={t.muted} style={[s.search, { color: t.text, borderColor: t.border, backgroundColor: t.input }]} />
        <FlatList
          data={rows}
          keyExtractor={(row, i) => `${row[0]?.id}-${i}`}
          initialNumToRender={8}
          windowSize={7}
          contentContainerStyle={{ padding: 12 }}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item: row }) => (
            <View style={{ flexDirection: 'row', gap: GAP, marginBottom: GAP }}>
              {row.map((c) => {
                const here = inThis.has(c.id);
                const elsewhere = placed.has(c.id) && !here;
                return (
                  <Pressable key={c.id} style={{ width: w, opacity: elsewhere ? 0.4 : 1 }} onPress={() => (here ? onPick({ ...c, __remove: true }) : onPick(c))}>
                    <Img uri={tierImageUrl(c.img)} style={{ width: w, height: w, borderRadius: 8, borderWidth: here ? 3 : 0, borderColor: t.brand }} />
                    <Text style={{ color: t.text, fontSize: 10, textAlign: 'center', marginTop: 2 }} numberOfLines={1}>{here ? '✓ ' : ''}{c.name}</Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        />
      </View>
    </Modal>
  );
}

// 놓인 캐릭터 — 다른 티어·세부 등급으로 옮기거나 빼기
function MoveModal({ target, onClose, onMove, onRemove }) {
  const t = useTheme();
  const [n, setN] = useState(0);
  useEffect(() => { if (target) setN(Number(target.from.split('_')[0])); }, [target]);
  if (!target) return null;
  const tier = TIERS[n];
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.overlay} onPress={onClose}>
        <Pressable style={[s.sheet, { backgroundColor: t.elevated, borderColor: t.border }]} onPress={() => {}}>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            <Img uri={tierImageUrl(target.char.img)} style={{ width: 56, height: 56, borderRadius: 10 }} />
            <Text style={{ color: t.text, fontSize: 17, fontWeight: '800', flex: 1 }}>{target.char.name}</Text>
          </View>
          <Text style={{ color: t.sub, fontSize: 12 }}>옮길 티어</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {TIERS.map((x, i) => <Chip key={x.tier} label={`${x.tier}`} active={i === n} onPress={() => setN(i)} />)}
          </ScrollView>
          <Text style={{ color: t.sub, fontSize: 12 }}>옮길 칸</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {tier.subTiers.map((sub) => {
              const key = zoneKey(n, sub);
              return <Btn key={sub} label={sub} kind="ghost" small disabled={key === target.from} onPress={() => onMove(key)} />;
            })}
          </View>
          <Btn label="이 캐릭터 빼기" kind="ghost" onPress={onRemove} style={{ borderColor: t.bad }} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

// 꾸미기 — 지금 보는 티어의 테두리 색·배경(이펙트별 배경색). 웹에서는 움직이는 이펙트로 보인다.
function DecorModal({ visible, tierIndex, style, onClose, onChange }) {
  const t = useTheme();
  const cur = style[tierIndex] || { borderColor: '#ffcc00', effect: 'none' };
  const set = (patch) => onChange((s0) => ({ ...s0, [tierIndex]: { ...(s0[tierIndex] || { borderColor: '#ffcc00', effect: 'none' }), ...patch } }));
  const all = () => onChange(() => Object.fromEntries(TIERS.map((_, i) => [i, { ...cur }])));
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.overlay} onPress={onClose}>
        <Pressable style={[s.sheet, { backgroundColor: t.elevated, borderColor: t.border }]} onPress={() => {}}>
          <Text style={{ color: t.text, fontSize: 17, fontWeight: '800' }}>{tierIndex + 1}티어 꾸미기</Text>
          <Text style={{ color: t.sub, fontSize: 12 }}>테두리 색</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {SWATCHES.map((c) => <Pressable key={c} onPress={() => set({ borderColor: c })} style={[s.swatch, { backgroundColor: c, borderColor: cur.borderColor === c ? t.text : t.border }]} />)}
          </View>
          <Text style={{ color: t.sub, fontSize: 12 }}>배경 이펙트</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {EFFECTS.map(([k, label]) => <Chip key={k} label={label} active={cur.effect === k} onPress={() => set({ effect: k })} />)}
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Btn label="모든 티어에 적용" kind="ghost" small onPress={all} />
            <Btn label="이 티어 되돌리기" kind="ghost" small onPress={() => onChange((s0) => { const n = { ...s0 }; delete n[tierIndex]; return n; })} />
          </View>
          <Btn label="닫기" onPress={onClose} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function UploadModal({ visible, onClose, state, style, user, onDone }) {
  const t = useTheme();
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = useCallback(async () => {
    if (!title.trim()) { setError('제목을 입력해 주세요.'); return; }
    setBusy(true);
    setError('');
    const res = await apiRequest('/api/tierlists', { method: 'POST', body: buildUploadPayload(state, style, { title, description: desc, user }), timeout: 20000 });
    setBusy(false);
    if (res.ok && (res.data?._id || res.data?.id || res.data?.tierList?._id)) {
      setTitle(''); setDesc('');
      onDone(res.data._id || res.data.id || res.data.tierList._id);
      return;
    }
    setError(res.data?.blocked ? '관리자로 인해 차단당했습니다.' : (res.data?.error || res.error || '업로드하지 못했어요.'));
  }, [title, desc, state, style, user, onDone]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={s.overlay} onPress={onClose}>
        <Pressable style={[s.sheet, { backgroundColor: t.elevated, borderColor: t.border }]} onPress={() => {}}>
          <Text style={{ color: t.text, fontSize: 17, fontWeight: '800' }}>게시판에 올리기</Text>
          <TextInput value={title} onChangeText={setTitle} placeholder="제목" maxLength={60} placeholderTextColor={t.muted} style={[s.search, { color: t.text, borderColor: t.border, backgroundColor: t.input, margin: 0 }]} />
          <TextInput value={desc} onChangeText={setDesc} placeholder="설명(선택)" maxLength={300} multiline placeholderTextColor={t.muted} style={[s.search, { color: t.text, borderColor: t.border, backgroundColor: t.input, margin: 0, minHeight: 70, textAlignVertical: 'top' }]} />
          {error ? <Text style={{ color: t.bad, fontSize: 13 }}>{error}</Text> : null}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Btn label="취소" kind="ghost" onPress={onClose} style={{ flex: 1 }} />
            <Btn label={busy ? '올리는 중…' : '올리기'} onPress={submit} disabled={busy} style={{ flex: 1 }} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 6, padding: 10, borderBottomWidth: 1 },
  frame: { marginHorizontal: 14, borderWidth: 2, borderRadius: 14, padding: 10, gap: 8 },
  row: { flexDirection: 'row', gap: 8, borderWidth: 1, borderRadius: 10, padding: 6, alignItems: 'flex-start' },
  plate: { alignSelf: 'stretch', borderWidth: 1, borderLeftWidth: 3, borderRadius: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 },
  zone: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: GAP, alignContent: 'flex-start' },
  name: { color: '#ffffff', fontSize: 10, textAlign: 'center', marginTop: 2 },
  add: { borderWidth: 1.5, borderStyle: 'dashed', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  poolHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingBottom: 10, borderBottomWidth: 1 },
  search: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 14, margin: 12 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  sheet: { width: '100%', maxWidth: 380, borderWidth: 1, borderRadius: 18, padding: 16, gap: 10 },
  swatch: { width: 32, height: 32, borderRadius: 16, borderWidth: 2 },
});
