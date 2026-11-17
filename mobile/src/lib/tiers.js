// ========================================================
// lib/tiers.js — 공식 티어표 데이터(src/data/tiers.json, scripts/sync-tiers.js 로 웹 정본을 복사)
// ========================================================
// 웹 src/data/tiers.js 와 같은 모양으로 파생한다(세부등급 줄바꿈은 공백 하나로 편다).
// 이미지는 앱에 넣지 않고 서버(/tier-media/tier-image/…)에서 받는다 — 앱을 가볍게 하려는 선택이다.
import raw from '../data/tiers.json';
import { getBase } from '../api';

const TIER_DESCRIPTIONS = {
  1: '신계 / 슈퍼 그랜드 마스터',
  2: '뒷세계 전설들 / 그랜드 마스터',
  3: '톱 클래스 무투파 / 마스터',
  4: '준 톱클래스 무투파 / 다이아몬드',
  5: '중견급 무투파 or 탈사제 / 플래티넘',
  6: '중하위권 무투파 or 정예 사제 / 골드',
  7: '하위권 무투파 or 우수한 사제 / 실버',
  8: '평범한 사제 수준의 전투력 / 브론즈',
  9: '비전투원 또는 전투력 측정 단서 없음 / 언랭크',
};

const flat = (label) => String(label || '').replace(/\s*\n\s*/g, ' ').trim();

export function stableCharId(name) {
  return `char-${String(name || 'unknown').trim().replace(/\s+/g, '_')}`;
}

export const TIERS = Object.keys(raw).map(Number).filter(Number.isFinite).sort((a, b) => a - b).map((n) => {
  const rows = raw[n].rows.map((row) => ({
    label: flat(row.label),
    items: row.items.filter((i) => !i.break && (i.name || i.alt)).map((i) => ({
      id: stableCharId(i.name || i.alt), name: (i.name || i.alt).trim(), img: i.img, tier: n,
    })),
  }));
  return { tier: n, title: raw[n].title, desc: TIER_DESCRIPTIONS[n] || '', rows, subTiers: rows.map((r) => r.label) };
});

export const TIER_BY_NUMBER = Object.fromEntries(TIERS.map((t) => [t.tier, t]));

// 캐릭터 풀 — 이름 기준 중복 제거
export const ALL_CHARACTERS = (() => {
  const seen = new Set();
  const list = [];
  TIERS.forEach((t) => t.rows.forEach((r) => r.items.forEach((c) => {
    if (seen.has(c.name)) return;
    seen.add(c.name);
    list.push(c);
  })));
  return list;
})();

// 서버가 내려주는 이미지 경로('tier-media/tier-image/…', 'tier-image/…', '1 tier/…')를 현재 서버 주소의 URL 로 바꾼다
export function tierImageUrl(rawPath) {
  if (!rawPath) return '';
  if (/^(https?:|data:)/i.test(rawPath)) return rawPath;
  const stripped = String(rawPath).replace(/^(\.\.\/|\.\/|\/)*/, '')
    .replace(/^tier-media\/tier-image\/|^tier-image\/|^tier-media\//, '');
  let decoded = stripped;
  try { decoded = decodeURI(stripped); } catch { /* 잘못된 % 는 원문 유지 */ }
  return `${getBase()}/tier-media/tier-image/${encodeURI(decoded)}`;
}

export const logoUrl = () => tierImageUrl('logo.webp');

export function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}
