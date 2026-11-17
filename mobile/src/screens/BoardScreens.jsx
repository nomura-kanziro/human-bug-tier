// 게시판 — 목록(검색·무한 스크롤)과 상세(티어표 보기·추천·댓글). 웹 커스텀 게시판과 같은 /api/tierlists 를 쓴다.
// 목록은 `view=list` 로 배치 데이터를 뺀 가벼운 응답을 20개씩 받는다(모바일 데이터·메모리 절약).
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Platform, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { apiRequest } from '../api';
import { useAuth } from '../auth';
import TierView from '../components/TierView';
import { formatDate, formatDateTime, idOf } from '../lib/format';
import { tierImageUrl } from '../lib/tiers';
import { useTheme } from '../theme';
import { Btn, Card, Empty, ErrorBox, Img, Loading, Tag, useFetch } from '../ui';

const PAGE = 20;

// 검색창의 "@닉네임" 은 작성자 필터로 나눈다(웹과 같은 규칙)
function parseSearch(input) {
  const text = (input || '').trim();
  const at = text.match(/@(\S+)/);
  if (!at) return { search: text, author: '' };
  return { search: text.replace(at[0], '').trim(), author: at[1] };
}

export function BoardScreen({ navigation }) {
  const t = useTheme();
  const [input, setInput] = useState('');
  const [query, setQuery] = useState({ search: '', author: '' });
  const [items, setItems] = useState([]);
  const [state, setState] = useState({ loading: true, more: true, error: '' });
  const busy = useRef(false);

  const load = useCallback(async (reset) => {
    if (busy.current) return;
    busy.current = true;
    if (reset) setState({ loading: true, more: true, error: '' });
    const skip = reset ? 0 : items.length;
    const params = new URLSearchParams({ view: 'list', limit: String(PAGE), skip: String(skip) });
    if (query.search) params.set('search', query.search);
    if (query.author) params.set('author', query.author);
    const res = await apiRequest(`/api/tierlists?${params}`);
    busy.current = false;
    if (!res.ok || !Array.isArray(res.data)) {
      setState((s) => ({ ...s, loading: false, error: res.data?.error || res.error || '게시글을 불러오지 못했어요.' }));
      return;
    }
    setItems((cur) => (reset ? res.data : [...cur, ...res.data]));
    setState({ loading: false, more: res.data.length === PAGE, error: '' });
  }, [items.length, query]);

  // 검색어가 바뀌면 처음부터 다시
  useEffect(() => { load(true); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [query]);

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <View style={[s.search, { borderBottomColor: t.border }]}>
        <TextInput
          value={input}
          onChangeText={setInput}
          onSubmitEditing={() => setQuery(parseSearch(input))}
          returnKeyType="search"
          placeholder="제목 또는 @작성자 검색"
          placeholderTextColor={t.muted}
          autoCapitalize="none"
          style={[s.input, { color: t.text, borderColor: t.border, backgroundColor: t.input }]}
        />
        <Btn label="검색" small onPress={() => setQuery(parseSearch(input))} />
      </View>
      {state.loading && items.length === 0 ? <Loading /> : state.error && items.length === 0 ? <ErrorBox message={state.error} onRetry={() => load(true)} /> : (
        <FlatList
          data={items}
          keyExtractor={idOf}
          contentContainerStyle={{ padding: 14, gap: 10 }}
          refreshControl={<RefreshControl refreshing={false} onRefresh={() => load(true)} tintColor={t.brand} />}
          onEndReachedThreshold={0.4}
          onEndReached={() => { if (state.more && !state.loading) load(false); }}
          ListEmptyComponent={<Empty text="게시글이 없어요." />}
          ListFooterComponent={state.more && items.length > 0 ? <Loading text="" /> : null}
          renderItem={({ item }) => (
            <Card style={s.post} onPress={() => navigation.navigate('PostDetail', { id: idOf(item), title: item.title })}>
              <Img uri={tierImageUrl(item.thumbnail)} style={s.thumb} />
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={{ color: t.text, fontSize: 15, fontWeight: '800' }} numberOfLines={2}>{item.title}</Text>
                {item.description ? <Text style={{ color: t.sub, fontSize: 12 }} numberOfLines={2}>{item.description}</Text> : null}
                <Text style={{ color: t.muted, fontSize: 12 }}>@{item.author} · {formatDate(item.createdAt)}</Text>
                <Text style={{ color: t.muted, fontSize: 12 }}>❤️ {item.likeCount || 0} · 👁 {item.viewCount || 0}</Text>
              </View>
            </Card>
          )}
        />
      )}
    </View>
  );
}

export function PostDetailScreen({ route, navigation }) {
  const t = useTheme();
  const { id } = route.params;
  const { user, isLoggedIn } = useAuth();
  const post = useFetch(() => apiRequest(`/api/tierlists/${encodeURIComponent(id)}`), [id]);
  const comments = useFetch(() => apiRequest(`/api/tierlists/${encodeURIComponent(id)}/comments`, { auth: false }), [id]);
  const [liked, setLiked] = useState(null);       // null 이면 서버가 준 값 그대로
  const [likeCount, setLikeCount] = useState(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);

  const p = post.data;
  useEffect(() => { if (p?.title) navigation.setOptions({ title: p.title }); }, [p?.title, navigation]);

  const needLogin = () => {
    Alert.alert('로그인이 필요해요', '로그인하면 추천과 댓글을 쓸 수 있어요.', [
      { text: '닫기', style: 'cancel' },
      { text: '로그인', onPress: () => navigation.navigate('Login') },
    ]);
  };

  const like = async () => {
    if (!isLoggedIn) { needLogin(); return; }
    const res = await apiRequest(`/api/tierlists/${encodeURIComponent(id)}/like`, { method: 'PATCH' });
    if (res.ok) { setLiked(Boolean(res.data.likedByMe)); setLikeCount(res.data.likeCount ?? (p?.likeCount || 0)); }
    else Alert.alert('추천하지 못했어요', res.data?.error || res.error || '');
  };

  const send = async () => {
    if (!isLoggedIn) { needLogin(); return; }
    const content = text.trim();
    if (!content) return;
    if (content.length > 1000) { Alert.alert('댓글은 1000자 이하로 써 주세요.'); return; }
    setBusy(true);
    const res = await apiRequest(`/api/tierlists/${encodeURIComponent(id)}/comments`, { method: 'POST', body: { content } });
    setBusy(false);
    if (res.ok && res.data?.success) { setText(''); comments.reload(true); return; }
    Alert.alert('댓글을 등록하지 못했어요', res.data?.blocked ? '관리자로 인해 차단당했습니다.' : (res.data?.error || res.error || ''));
  };

  const remove = (c) => {
    Alert.alert('댓글을 지울까요?', '', [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제', style: 'destructive',
        onPress: async () => {
          const res = await apiRequest(`/api/tierlists/${encodeURIComponent(id)}/comments/${encodeURIComponent(idOf(c))}`, { method: 'DELETE' });
          if (res.ok) comments.reload(true); else Alert.alert('삭제하지 못했어요', res.data?.error || '');
        },
      },
    ]);
  };

  if (post.loading && !p) return <Loading />;
  if (post.error && !p) return <ErrorBox message={post.error} onRetry={() => post.reload()} />;

  const isLiked = liked ?? Boolean(p.likedByMe);
  const count = likeCount ?? (p.likeCount || 0);
  const list = Array.isArray(comments.data) ? comments.data : (comments.data?.comments || []);

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: t.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} keyboardShouldPersistTaps="handled">
        <View style={{ padding: 14, gap: 4 }}>
          <Text style={{ color: t.text, fontSize: 20, fontWeight: '800' }}>{p.title}</Text>
          <Text style={{ color: t.muted, fontSize: 12 }}>@{p.author} · {formatDateTime(p.createdAt)} · 👁 {p.viewCount || 0}</Text>
          {p.description ? <Text style={{ color: t.sub, fontSize: 14, marginTop: 4 }}>{p.description}</Text> : null}
        </View>

        <TierView tierData={p.tierData} />

        <View style={{ padding: 14 }}>
          <Btn label={`${isLiked ? '❤️' : '🤍'} 추천 ${count}`} kind={isLiked ? 'primary' : 'ghost'} onPress={like} />
        </View>

        <View style={{ paddingHorizontal: 14, gap: 8 }}>
          <Text style={{ color: t.text, fontSize: 16, fontWeight: '800' }}>댓글 ({list.length})</Text>
          {list.length === 0 && <Text style={{ color: t.muted, fontSize: 13 }}>첫 댓글을 남겨 보세요.</Text>}
          {list.map((c) => {
            const mine = user && ((c.authorEmail && user.email && c.authorEmail.toLowerCase() === user.email.toLowerCase()) || (!c.authorEmail && c.author === user.nickname));
            return (
              <Card key={idOf(c)} style={{ gap: 4, marginLeft: c.parentCommentId ? 16 : 0 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ color: t.text, fontWeight: '700', fontSize: 13 }}>{c.author || '익명'}</Text>
                  <Text style={{ color: t.muted, fontSize: 11 }}>{formatDateTime(c.createdAt)}</Text>
                </View>
                {c.quotedMessage ? <Text style={{ color: t.muted, fontSize: 12, borderLeftWidth: 2, borderLeftColor: t.borderStrong, paddingLeft: 8 }} numberOfLines={3}>{c.quotedUser} &gt;&gt; {c.quotedMessage}</Text> : null}
                <Text style={{ color: t.text, fontSize: 14, lineHeight: 20 }}>{c.content}</Text>
                {mine && <Text style={{ color: t.bad, fontSize: 12, alignSelf: 'flex-end' }} onPress={() => remove(c)}>삭제</Text>}
              </Card>
            );
          })}
        </View>
      </ScrollView>

      <View style={[s.commentBar, { borderTopColor: t.border, backgroundColor: t.elevated }]}>
        <TextInput
          value={text}
          onChangeText={setText}
          editable={isLoggedIn}
          placeholder={isLoggedIn ? '댓글을 입력하세요' : '로그인하면 댓글을 쓸 수 있어요'}
          placeholderTextColor={t.muted}
          maxLength={1000}
          style={[s.input, { flex: 1, color: t.text, borderColor: t.border, backgroundColor: t.input }]}
        />
        <Btn label={isLoggedIn ? '등록' : '로그인'} small disabled={busy} onPress={isLoggedIn ? send : needLogin} />
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  search: { flexDirection: 'row', gap: 8, padding: 12, borderBottomWidth: 1, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 14 },
  post: { flexDirection: 'row', gap: 12, padding: 10 },
  thumb: { width: 84, height: 84, borderRadius: 10 },
  commentBar: { flexDirection: 'row', gap: 8, padding: 10, borderTopWidth: 1, alignItems: 'center' },
});
