// 에이전트 봇 — 가이드 챗봇(휴버봇)은 "설명"을, 이 봇은 "일"을 한다: 티어표 초안 · 내 티어표 분석 · 게시판/공지 요약 ·
// 내 활동 브리핑 · 통합 검색. 회원 전용. 엔진은 무료(서버 Ollama, 하루 횟수 제한) / Claude(모델·effort 선택, 휴버토큰).
// 결과물(카드)이 먼저 나오고 해설 글이 이어서 써진다. 작업 비용·남은 횟수는 계획 줄에 항상 보인다.
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AGENT_MAX_MESSAGE, engineCost, useAgent } from '../agent';
import { saveDraft } from '../lib/maker';
import { useTheme } from '../theme';
import { Btn, Card, Chip } from '../ui';

const FALLBACK_EXAMPLES = ['1~3티어 캐릭터로 티어표 만들어줘', '요즘 인기 있는 티어표 정리해줘', '내 포인트랑 출석 현황 브리핑해줘'];
const FAMILY = { haiku: 'Haiku · 빠르고 저렴', sonnet: 'Sonnet · 균형', opus: 'Opus · 깊이', fable: 'Fable · 최고 성능' };
const fmt = (n) => Number(n || 0).toLocaleString('ko-KR');

// ---------------------------------------------------------------- 결과 카드
function Row({ title, meta, onPress }) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} style={[s.item, { borderColor: t.border }]}>
      <Text style={{ color: t.text, fontSize: 14, fontWeight: '700' }} numberOfLines={2}>{title}</Text>
      {meta ? <Text style={{ color: t.muted, fontSize: 12 }}>{meta}</Text> : null}
    </Pressable>
  );
}

function Posts({ title, posts, nav }) {
  const t = useTheme();
  if (!posts?.length) return null;
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: t.sub, fontSize: 12, fontWeight: '800' }}>{title}</Text>
      {posts.map((p) => (
        <Row key={`${title}-${p.id}`} title={p.title} meta={`${p.author} · 추천 ${p.likes} · 조회 ${p.views}${p.date ? ` · ${p.date}` : ''}`} onPress={() => nav.navigate('PostDetail', { id: p.id, title: p.title })} />
      ))}
    </View>
  );
}

function Notices({ notices, nav }) {
  const t = useTheme();
  if (!notices?.length) return null;
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: t.sub, fontSize: 12, fontWeight: '800' }}>공지 · 새 소식</Text>
      {notices.map((n) => (
        <Row key={n.id} title={`${n.pinned ? '📌 ' : ''}${n.title}`} meta={`${n.category || ''}${n.date ? ` · ${n.date}` : ''}`} onPress={() => nav.navigate('NoticeDetail', { id: n.id })} />
      ))}
    </View>
  );
}

function TierListCard({ data, nav }) {
  const t = useTheme();
  const open = async () => {
    await saveDraft(data.zones);
    nav.navigate('CustomMaker');
  };
  return (
    <Card style={{ gap: 8 }}>
      <Text style={{ color: t.text, fontWeight: '800', fontSize: 15 }}>📋 {data.title}</Text>
      <Text style={{ color: t.muted, fontSize: 12 }}>총 {data.total}명 · {data.tier_count}개 티어</Text>
      {(data.changes || []).map((c) => <Text key={c} style={{ color: t.sub, fontSize: 12 }}>• {c}</Text>)}
      {(data.table || []).map((x) => (
        <View key={x.tier} style={{ gap: 2 }}>
          <Text style={{ color: t.text, fontWeight: '700', fontSize: 13 }}>{x.tier}티어 · {x.title} <Text style={{ color: t.muted }}>({x.count}명)</Text></Text>
          {x.rows.map((r) => <Text key={r.grade} style={{ color: t.sub, fontSize: 12 }}><Text style={{ fontWeight: '800', color: t.text }}>{r.grade} </Text>{r.names.join(', ')}</Text>)}
        </View>
      ))}
      {data.total > 0 ? (
        <>
          <Btn label="커스텀 메이커에서 열기 →" onPress={open} small />
          <Text style={{ color: t.muted, fontSize: 11 }}>열면 지금 작업 중이던 배치가 이 초안으로 바뀌어요. 거기서 고치고 게시판에 올릴 수 있어요.</Text>
        </>
      ) : <Text style={{ color: t.muted, fontSize: 12 }}>조건에 맞는 캐릭터가 없어요. 범위나 이름을 바꿔 다시 요청해 보세요.</Text>}
    </Card>
  );
}

function ReviewCard({ data }) {
  const t = useTheme();
  const shift = (p) => `${p.name}(공식 ${p.from}→${p.to}티어)`;
  return (
    <Card style={{ gap: 6 }}>
      <Text style={{ color: t.text, fontWeight: '800', fontSize: 15 }}>🔍 공식 티어표와 비교</Text>
      <Text style={{ color: t.muted, fontSize: 12 }}>배치 {data.total}명 · 미배치 {data.unplaced}명</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {[[`${data.match_rate}%`, '공식과 같은 티어'], [`${data.raised_count}명`, '공식보다 높게'], [`${data.lowered_count}명`, '공식보다 낮게']].map(([v, l]) => (
          <View key={l} style={[s.stat, { borderColor: t.border }]}>
            <Text style={{ color: t.brand, fontWeight: '800', fontSize: 16 }}>{v}</Text>
            <Text style={{ color: t.muted, fontSize: 11, textAlign: 'center' }}>{l}</Text>
          </View>
        ))}
      </View>
      {data.raised?.length > 0 && <Text style={{ color: t.sub, fontSize: 12 }}><Text style={{ fontWeight: '800', color: t.text }}>많이 올린 </Text>{data.raised.map(shift).join(' · ')}</Text>}
      {data.lowered?.length > 0 && <Text style={{ color: t.sub, fontSize: 12 }}><Text style={{ fontWeight: '800', color: t.text }}>많이 내린 </Text>{data.lowered.map(shift).join(' · ')}</Text>}
      {data.by_tier?.length > 0 && <Text style={{ color: t.sub, fontSize: 12 }}><Text style={{ fontWeight: '800', color: t.text }}>티어별 </Text>{data.by_tier.map((b) => `${b.tier}티어 ${b.count}명`).join(' · ')}</Text>}
    </Card>
  );
}

function DigestCard({ data, nav }) {
  const t = useTheme();
  return (
    <Card style={{ gap: 8 }}>
      <Text style={{ color: t.text, fontWeight: '800', fontSize: 15 }}>📰 게시판 · 공지 모아 보기</Text>
      <Posts title="추천 많은 티어표" posts={data.popular} nav={nav} />
      <Posts title="최근 올라온 티어표" posts={data.recent} nav={nav} />
      <Notices notices={data.notices} nav={nav} />
    </Card>
  );
}

// 브리핑 카드의 이동 주소는 웹 경로 — 앱의 같은 화면으로 바꿔 준다
function goByLink(nav, link) {
  const l = String(link || '');
  if (l.startsWith('/luck-draw')) nav.navigate('LuckDraw');
  else if (l.startsWith('/board') || l.startsWith('/post')) nav.navigate('Tabs', { screen: 'Board' });
  else if (l.startsWith('/notice')) nav.navigate('NoticeList');
  else if (l.startsWith('/custom')) nav.navigate('CustomMaker');
  else nav.navigate('Tabs', { screen: 'My' });
}

function BriefingCard({ data, nav }) {
  const t = useTheme();
  return (
    <Card style={{ gap: 8 }}>
      <Text style={{ color: t.text, fontWeight: '800', fontSize: 15 }}>🧾 {data.nickname ? `${data.nickname}님의 현황` : '내 현황'}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {data.cards.map((c) => (
          <Pressable key={c.label} onPress={() => goByLink(nav, c.link)} style={[s.brief, { borderColor: t.border }]}>
            <Text style={{ color: t.muted, fontSize: 11 }}>{c.label}</Text>
            <Text style={{ color: t.text, fontWeight: '800', fontSize: 15 }}>{c.value}</Text>
            {c.hint ? <Text style={{ color: t.sub, fontSize: 11 }}>{c.hint}</Text> : null}
          </Pressable>
        ))}
      </View>
      {(data.todo || []).map((x) => <Text key={x} style={{ color: t.sub, fontSize: 12 }}>• {x}</Text>)}
    </Card>
  );
}

function SearchCard({ data, nav }) {
  const t = useTheme();
  return (
    <Card style={{ gap: 8 }}>
      <Text style={{ color: t.text, fontWeight: '800', fontSize: 15 }}>🔎 검색 결과 <Text style={{ color: t.muted, fontSize: 12 }}>총 {data.total}건</Text></Text>
      {data.characters?.length > 0 && (
        <View style={{ gap: 6 }}>
          <Text style={{ color: t.sub, fontSize: 12, fontWeight: '800' }}>캐릭터 {data.character_total}명{data.character_total > data.characters.length ? ` (앞 ${data.characters.length}명)` : ''}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {data.characters.map((c) => (
              <Pressable key={c.name} onPress={() => nav.navigate('Tabs', { screen: 'Tiers' })} style={[s.char, { borderColor: t.border }]}>
                <Text style={{ color: t.text, fontSize: 12, fontWeight: '700' }}>{c.name}</Text>
                <Text style={{ color: t.muted, fontSize: 10 }}>{c.tier}티어 {c.grade}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}
      <Posts title="게시판" posts={data.posts} nav={nav} />
      <Notices notices={data.notices} nav={nav} />
    </Card>
  );
}

function ResultCard({ result, nav }) {
  if (!result?.data) return null;
  switch (result.kind) {
    case 'tier_list': return <TierListCard data={result.data} nav={nav} />;
    case 'review': return <ReviewCard data={result.data} />;
    case 'digest': return <DigestCard data={result.data} nav={nav} />;
    case 'briefing': return <BriefingCard data={result.data} nav={nav} />;
    case 'search': return <SearchCard data={result.data} nav={nav} />;
    default: return null;
  }
}

// ---------------------------------------------------------------- 메시지 한 개
// memo: 글자가 들어올 때 바뀌는 건 마지막 메시지 하나뿐 — 나머지는 다시 그리지 않는다.
const Message = memo(function Message({ m, nav }) {
  const t = useTheme();
  if (m.role === 'user') {
    return (
      <View style={[s.bubble, s.userBubble, { backgroundColor: t.brand }]}>
        <Text style={{ color: t.brandContrast, fontSize: 15 }}>{m.content}</Text>
      </View>
    );
  }
  const busy = m.status === 'running';
  const p = m.plan;
  const guide = p && (p.task === 'guide' || p.task === 'unknown');
  return (
    <View style={{ gap: 8, maxWidth: '96%' }}>
      {p && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <Text style={{ color: t.brand, fontSize: 11, fontWeight: '800' }}>{p.levelLabel || '작업'}</Text>
          <Text style={{ color: t.text, fontSize: 13, fontWeight: '800' }}>{p.label}</Text>
          <Text style={{ color: t.muted, fontSize: 12 }}>
            {p.unit === 'token' ? `−${p.cost} 휴버토큰 · ${p.modelLabel || 'Claude'}${p.effortLabel ? ` · ${p.effortLabel}` : ''}`
              : p.unit === 'free' ? `무료 ${p.engine === 'tool' ? '도구' : '엔진'} · 오늘 ${p.freeLeft ?? '-'}회 남음` : '무료'}
          </Text>
        </View>
      )}
      {m.steps?.length > 0 && (
        <View style={{ gap: 2 }}>
          {m.steps.map((x, i) => (
            <Text key={x.label} style={{ color: x.status === 'done' ? t.ok : busy ? t.sub : t.muted, fontSize: 12 }}>{x.status === 'done' ? '✓' : `${i + 1}.`} {x.label}</Text>
          ))}
        </View>
      )}
      <ResultCard result={m.result} nav={nav} />
      {(m.content || busy) && (
        <View style={[s.bubble, { backgroundColor: t.card, borderColor: m.status === 'error' ? t.bad : t.border, borderWidth: 1, gap: 6 }]}>
          <Text style={{ color: t.text, fontSize: 15, lineHeight: 22 }}>{m.content || '작업 중…'}{busy && m.content ? ' ▍' : ''}</Text>
          {m.status === 'done' && m.mode === 'fallback' && <Text style={s.note}>AI 해설 없이 정리한 결과예요</Text>}
          {m.status === 'done' && m.refunded > 0 && <Text style={s.note}>{m.refundReason || '휴버토큰을 돌려드렸어요.'} (+{m.refunded}토큰){m.engineUsed === 'ollama' ? ' 답은 무료 엔진이 이어서 썼어요.' : ''}</Text>}
          {m.status === 'error' && m.refunded > 0 && <Text style={s.note}>{m.refundUnit === 'token' ? `받았던 ${m.refunded} 휴버토큰은 돌려드렸어요` : '오늘 무료 횟수는 줄지 않았어요'}</Text>}
          {m.status === 'stopped' && <Text style={s.note}>중지됨{m.stoppedNote ? ' — 이미 시작한 작업의 토큰은 돌려받지 못해요' : ''}</Text>}
          {m.status === 'done' && guide && <Text style={s.note}>이용법 설명은 웹의 AI 도우미(휴버봇)가 더 잘 알려드려요.</Text>}
          {m.status === 'error' && m.code === 'NO_TOKENS' && <Btn label="휴버토큰 충전하기 →" kind="ghost" small onPress={() => nav.navigate('TokenShop')} />}
        </View>
      )}
    </View>
  );
});

// ---------------------------------------------------------------- 엔진 고르기(시트)
function EngineSheet({ visible, onClose, nav }) {
  const t = useTheme();
  const { info, engine, setEngine, tokens, free, running } = useAgent();
  const pricing = info?.pricing;
  if (!pricing) return null;
  const isClaude = engine.provider === 'claude';
  const model = pricing.models.find((m) => m.id === engine.model) || pricing.models.find((m) => m.id === pricing.defaultModel);
  const effort = engine.effort || pricing.defaultEffort;
  const { cost } = engineCost(pricing, engine);
  const families = [...new Set(pricing.models.map((m) => m.family))];
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={s.overlay} onPress={onClose}>
        <Pressable style={[s.sheet, { backgroundColor: t.elevated, borderColor: t.border }]} onPress={() => {}}>
          <Text style={{ color: t.text, fontSize: 17, fontWeight: '800' }}>엔진 고르기</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pressable disabled={running} onPress={() => setEngine({ ...engine, provider: 'ollama' })} style={[s.engine, { borderColor: !isClaude ? t.brand : t.border, backgroundColor: !isClaude ? `${t.brand}22` : 'transparent' }]}>
              <Text style={{ color: t.text, fontWeight: '800' }}>무료 엔진</Text>
              <Text style={{ color: t.muted, fontSize: 12 }}>오늘 {free?.left ?? pricing.freeDailyLimit}/{pricing.freeDailyLimit}회 남음</Text>
            </Pressable>
            <Pressable disabled={running} onPress={() => setEngine({ ...engine, provider: 'claude', model: engine.model || pricing.defaultModel, effort: engine.effort || pricing.defaultEffort })} style={[s.engine, { borderColor: isClaude ? t.brand : t.border, backgroundColor: isClaude ? `${t.brand}22` : 'transparent' }]}>
              <Text style={{ color: t.text, fontWeight: '800' }}>Claude 엔진</Text>
              <Text style={{ color: t.muted, fontSize: 12 }}>휴버토큰 {typeof tokens === 'number' ? fmt(tokens) : '-'}</Text>
            </Pressable>
          </View>
          {!isClaude ? (
            <Text style={{ color: t.sub, fontSize: 13 }}>서버의 무료 AI 모델로 실행해요. 토큰이 들지 않고 하루 {pricing.freeDailyLimit}번까지 쓸 수 있어요(자정에 초기화).</Text>
          ) : (
            <ScrollView style={{ maxHeight: 360 }} contentContainerStyle={{ gap: 8 }}>
              {info.claude !== true && <Text style={{ color: t.bad, fontSize: 12 }}>지금은 Claude 엔진을 쓸 수 없어요(서버에 API 키가 아직 없어요). 실행하면 무료 엔진으로 이어서 처리하고 휴버토큰은 받지 않아요.</Text>}
              <Text style={{ color: t.sub, fontSize: 12 }}>모델</Text>
              {families.map((f) => (
                <View key={f} style={{ gap: 6 }}>
                  <Text style={{ color: t.muted, fontSize: 11 }}>{FAMILY[f] || f}</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                    {pricing.models.filter((m) => m.family === f).map((m) => <Chip key={m.id} label={`${m.label} · ${m.base}`} active={model?.id === m.id} onPress={() => setEngine({ ...engine, model: m.id })} />)}
                  </View>
                </View>
              ))}
              <Text style={{ color: t.sub, fontSize: 12 }}>effort (생각의 깊이)</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, opacity: model?.effort ? 1 : 0.4 }}>
                {pricing.efforts.map((e) => <Chip key={e.id} label={e.label} active={Boolean(model?.effort) && effort === e.id} onPress={() => model?.effort && setEngine({ ...engine, effort: e.id })} />)}
              </View>
              {!model?.effort && <Text style={{ color: t.muted, fontSize: 11 }}>이 모델은 effort 를 고를 수 없어요.</Text>}
              <Text style={{ color: t.text, fontSize: 14 }}>한 번에 <Text style={{ fontWeight: '800', color: t.brand }}>{fmt(cost)} 휴버토큰</Text></Text>
              {model?.note ? <Text style={{ color: t.muted, fontSize: 11 }}>{model.note}</Text> : null}
              <Btn label="휴버토큰 충전 · 요금표 →" kind="ghost" small onPress={() => { onClose(); nav.navigate('TokenShop'); }} />
            </ScrollView>
          )}
          <Btn label="닫기" onPress={onClose} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

// ---------------------------------------------------------------- 화면
export default function AgentScreen({ navigation }) {
  const t = useTheme();
  const { messages, running, info, tokens, free, engine, refreshInfo, send, stop, clear, markSeen, isLoggedIn } = useAgent();
  const [input, setInput] = useState('');
  const [sheet, setSheet] = useState(false);
  const listRef = useRef(null);
  const stickRef = useRef(true);

  // 화면에 들어올 때(와 열려 있는 동안 30초마다) 요금표·AI 상태·토큰·무료 횟수를 다시 확인한다
  useEffect(() => {
    const focus = navigation.addListener('focus', () => { markSeen(); refreshInfo(); });
    const timer = setInterval(() => { if (navigation.isFocused()) refreshInfo(); }, 30000);
    refreshInfo();
    return () => { focus(); clearInterval(timer); };
  }, [navigation, markSeen, refreshInfo]);

  // 화면을 보고 있는 중에 끝난 작업은 "새 결과" 표시를 남기지 않는다
  const { unseen } = useAgent();
  useEffect(() => { if (unseen && navigation.isFocused()) markSeen(); }, [unseen, navigation, markSeen]);

  const last = messages[messages.length - 1];
  useEffect(() => {
    if (stickRef.current) requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: false }));
  }, [messages.length, last?.content, last?.result]);

  const examples = useMemo(() => {
    const list = (info?.tasks || []).map((x) => x.example).filter(Boolean);
    return list.length ? list.slice(0, 5) : FALLBACK_EXAMPLES;
  }, [info]);

  const submit = useCallback((text) => {
    const v = (text ?? input).trim();
    if (!v || running) return;
    setInput('');
    stickRef.current = true;
    send(v);
  }, [input, running, send]);

  const ai = info?.ai;
  const aiLabel = ai === 'on' ? '무료 엔진 ON' : ai === 'off' ? '무료 엔진 OFF — 해설 없이 결과만' : ai === 'down' ? '연결할 수 없음' : '확인 중…';
  const aiColor = ai === 'on' ? t.ok : ai === 'down' ? t.bad : t.muted;

  if (!isLoggedIn) {
    return (
      <View style={[s.gate, { backgroundColor: t.bg }]}>
        <Text style={{ fontSize: 44 }}>🤖</Text>
        <Text style={{ color: t.text, fontSize: 18, fontWeight: '800' }}>에이전트 봇은 회원 전용이에요</Text>
        <Text style={{ color: t.sub, fontSize: 14, textAlign: 'center' }}>티어표 초안 만들기 · 내 티어표 분석 · 게시판 요약 · 활동 브리핑 · 통합 검색을 대신 해 줘요.</Text>
        <Btn label="로그인" onPress={() => navigation.navigate('Login')} />
      </View>
    );
  }

  const isClaude = engine.provider === 'claude';
  const cost = engineCost(info?.pricing, engine);
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: t.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      <Pressable onPress={() => setSheet(true)} style={[s.bar, { borderBottomColor: t.border, backgroundColor: t.elevated }]}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: t.text, fontWeight: '800', fontSize: 14 }}>
            {isClaude ? `Claude 엔진 · ${cost.model?.label || ''}${cost.effort ? ` · ${cost.effort}` : ''}` : '무료 엔진'}
          </Text>
          <Text style={{ color: t.muted, fontSize: 12 }}>
            {isClaude ? `한 번에 −${fmt(cost.cost)} · 보유 ${typeof tokens === 'number' ? fmt(tokens) : '-'} 휴버토큰` : `오늘 ${free?.left ?? '-'}/${free?.limit ?? info?.pricing?.freeDailyLimit ?? 20}회 남음`}
            {'  '}<Text style={{ color: aiColor }}>● {aiLabel}</Text>
          </Text>
        </View>
        <Text style={{ color: t.link, fontSize: 13, fontWeight: '700' }}>엔진 ▾</Text>
      </Pressable>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: 14, gap: 14, flexGrow: 1 }}
        onScrollBeginDrag={() => { stickRef.current = false; }}
        onMomentumScrollEnd={(e) => {
          const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
          stickRef.current = contentOffset.y + layoutMeasurement.height >= contentSize.height - 60;
        }}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={(
          <View style={{ gap: 10, paddingTop: 12 }}>
            <Text style={{ color: t.text, fontSize: 17, fontWeight: '800' }}>무엇을 도와드릴까요?</Text>
            <Text style={{ color: t.sub, fontSize: 13 }}>설명이 필요하면 웹의 AI 도우미(휴버봇)에게, 일을 시키려면 여기에 말해 주세요.</Text>
            {examples.map((x) => (
              <Pressable key={x} onPress={() => submit(x)} style={[s.example, { borderColor: t.border, backgroundColor: t.card }]}>
                <Text style={{ color: t.text, fontSize: 14 }}>{x}</Text>
              </Pressable>
            ))}
          </View>
        )}
        renderItem={({ item }) => <Message m={item} nav={navigation} />}
      />

      <View style={[s.inputRow, { borderTopColor: t.border, backgroundColor: t.elevated }]}>
        {messages.length > 0 && !running && <Pressable onPress={clear} hitSlop={8}><Text style={{ color: t.muted, fontSize: 12 }}>비우기</Text></Pressable>}
        <TextInput
          value={input}
          onChangeText={setInput}
          maxLength={AGENT_MAX_MESSAGE}
          placeholder="예) 1~3티어로 티어표 만들어줘"
          placeholderTextColor={t.muted}
          editable={!running}
          onSubmitEditing={() => submit()}
          returnKeyType="send"
          style={[s.input, { color: t.text, borderColor: t.border, backgroundColor: t.input }]}
        />
        {running ? <Btn label="중지" kind="ghost" small onPress={stop} /> : <Btn label="보내기" small onPress={() => submit()} disabled={!input.trim()} />}
      </View>

      <EngineSheet visible={sheet} onClose={() => setSheet(false)} nav={navigation} />
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  gate: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, gap: 12 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  bubble: { borderRadius: 16, paddingHorizontal: 13, paddingVertical: 10 },
  userBubble: { alignSelf: 'flex-end', maxWidth: '86%' },
  note: { fontSize: 11, color: '#8a8a93' },
  item: { borderWidth: 1, borderRadius: 10, padding: 9, gap: 2 },
  stat: { flex: 1, borderWidth: 1, borderRadius: 10, padding: 8, alignItems: 'center', gap: 2 },
  brief: { width: '48%', borderWidth: 1, borderRadius: 10, padding: 9, gap: 2 },
  char: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  example: { borderWidth: 1, borderRadius: 12, padding: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, borderTopWidth: 1 },
  input: { flex: 1, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 9, fontSize: 15 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 20, borderTopRightRadius: 20, borderWidth: 1, padding: 16, gap: 10 },
  engine: { flex: 1, borderWidth: 1.5, borderRadius: 12, padding: 10, gap: 2 },
});
