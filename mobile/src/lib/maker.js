// ========================================================
// lib/maker.js — 커스텀 메이커 배치(state)·꾸미기 저장과 순수 함수들
// ========================================================
// 저장 형식은 웹과 같다(게시판 DB 에 이미 이 모양으로 쌓여 있어 바꾸면 기존 글이 안 열린다):
//   state = { "<0부터 시작하는 등급 번호>_<세부등급>": [{ id, name, img }, ...] }
//   style = { byGrade: { "0": { borderColor, effect } } }
// 기기에는 AsyncStorage 에 둔다(앱을 껐다 켜도 작업 중이던 배치가 남는다). 에이전트 봇 초안도 같은 곳에 쓴다.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ALL_CHARACTERS, stableCharId, TIERS } from './tiers';
import { normalizeStyleMap } from './tierStyle';

const KEY_STATE = 'hbt.maker.state';
const KEY_STYLE = 'hbt.maker.style';

export const zoneKey = (tierIndex, sub) => `${tierIndex}_${sub}`;

// 저장된 배치를 현재 카탈로그(tiers.json)의 id·이미지로 다시 맞춘다. 카탈로그에 없는 이름은 버린다(이미지가 없어 깨지므로).
export function rematch(state) {
  const byName = new Map(ALL_CHARACTERS.map((c) => [c.name, c]));
  const next = {};
  Object.entries(state || {}).forEach(([key, chars]) => {
    if (!Array.isArray(chars)) return;
    const seen = new Set();
    const items = [];
    chars.forEach((c) => {
      const match = byName.get(String(c?.name ?? c));
      if (!match || seen.has(match.id)) return;
      seen.add(match.id);
      items.push({ id: match.id, name: match.name, img: match.img });
    });
    if (items.length) next[key] = items;
  });
  return next;
}

export async function loadMaker() {
  try {
    const [rawState, rawStyle] = await Promise.all([AsyncStorage.getItem(KEY_STATE), AsyncStorage.getItem(KEY_STYLE)]);
    return {
      state: rawState ? rematch(JSON.parse(rawState)) : {},
      style: rawStyle ? normalizeStyleMap(JSON.parse(rawStyle)) : {},
    };
  } catch {
    return { state: {}, style: {} };
  }
}

export async function saveMaker(state, style) {
  try {
    await Promise.all([AsyncStorage.setItem(KEY_STATE, JSON.stringify(state)), AsyncStorage.setItem(KEY_STYLE, JSON.stringify(style))]);
  } catch { /* 저장만 실패 — 편집은 계속 */ }
}

// 에이전트 봇이 준 초안({ "0_갑급": ["이름", ...] })을 저장 형식으로 바꿔 통째로 저장한다
export async function saveDraft(zones) {
  const state = rematch(Object.fromEntries(Object.entries(zones || {}).map(([k, names]) => [k, (names || []).map((name) => ({ name }))])));
  await saveMaker(state, {});
  return state;
}

// 지금 배치를 이름만 추려 낸다 — 에이전트 봇의 "내 티어표 분석"에 보낸다
export function toZones(state) {
  const zones = {};
  Object.entries(state || {}).forEach(([key, chars]) => {
    const names = (chars || []).map((c) => c?.name).filter(Boolean);
    if (names.length) zones[key] = names;
  });
  return zones;
}

export const countPlaced = (state) => Object.values(state || {}).reduce((a, arr) => a + (Array.isArray(arr) ? arr.length : 0), 0);

export function placedIds(state) {
  const ids = new Set();
  Object.values(state || {}).forEach((arr) => (arr || []).forEach((c) => ids.add(c.id)));
  return ids;
}

export function removeChar(state, charId) {
  const next = {};
  Object.entries(state).forEach(([key, arr]) => {
    const kept = (arr || []).filter((c) => c.id !== charId);
    if (kept.length) next[key] = kept;
  });
  return next;
}

// charId 를 targetKey 의 맨 뒤에 넣는다(다른 칸에 있었다면 먼저 뺀다 — 같은 캐릭터는 한 곳에만)
export function placeChar(state, char, targetKey) {
  const next = removeChar(state, char.id);
  next[targetKey] = [...(next[targetKey] || []), { id: char.id, name: char.name, img: char.img }];
  return next;
}

// 게시판에는 배포 깊이와 무관한 루트 절대경로(/tier-media/tier-image/…)로 저장한다
export function normalizeImgForBoard(img) {
  if (!img) return '/tier-media/tier-image/logo.webp';
  if (String(img).startsWith('data:image/')) return img;
  const stripped = String(img).replace(/^(\.\.\/|\.\/|\/)+/, '').replace(/^tier-media\/tier-image\/|^tier-image\/|^tier-media\//, '');
  return `/tier-media/tier-image/${stripped}`;
}

export function firstThumbnail(state) {
  for (const arr of Object.values(state || {})) {
    for (const c of arr || []) if (c?.img) return c.img;
  }
  return 'logo.webp';
}

// 게시판 업로드 payload — tierDefinitions(작성 당시 등급 정의)를 같이 저장해, 나중에 등급 구성이 바뀌어도 그 글은 그대로 재현된다
export function buildUploadPayload(state, style, { title, description, user }) {
  const tierState = {};
  Object.entries(state).forEach(([key, chars]) => {
    tierState[key] = (chars || []).map((c) => ({ ...c, img: normalizeImgForBoard(c.img) }));
  });
  return {
    title: title.trim(),
    description: (description || '').trim(),
    tierData: {
      tierState,
      tierDefinitions: TIERS.map((t) => ({ id: t.tier, title: t.title, subTiers: t.subTiers })),
      style: { byGrade: Object.fromEntries(Object.entries(style || {}).map(([k, v]) => [k, { borderColor: v.borderColor, effect: v.effect, effectColor: '' }])) },
    },
    author: user.nickname,
    authorEmail: user.email || '',
    thumbnail: normalizeImgForBoard(firstThumbnail(state)),
    isPublic: true,
  };
}

export { stableCharId };
