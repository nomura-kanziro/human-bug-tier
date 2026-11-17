// 커스텀 티어표 "꾸미기"(테두리 색·배경 이펙트) 중 앱이 쓰는 부분 — 웹 src/lib/tierStyle.js 와 같은 저장 형식을 읽는다.
//   tierData.style = { byGrade: { "0": { borderColor, effect, effectColor }, ... } }
// 앱은 움직이는 이펙트(오로라·별빛 등)는 그리지 않고, 테두리 색과 이펙트별 배경색만 입힌다(가볍게). 색은 안전한 값만 통과시킨다.
export const DEFAULT_TIER_STYLE = { borderColor: '#ffcc00', effect: 'none' };

const EFFECT_BG = {
  none: '#111111', glow: '#111111', aurora: '#0b1220', stars: '#07070f', ember: '#140806',
  frost: '#071018', neon: '#050805', crimson: '#14060a', void: '#07040e', royal: '#120e1c', halloween: '#130a1c',
};

export function sanitizeHexColor(color) {
  const raw = String(color || '').trim();
  const short = raw.match(/^#([0-9a-fA-F]{3})$/);
  if (short) return `#${short[1].split('').map((c) => c + c).join('').toLowerCase()}`;
  const full = raw.match(/^#([0-9a-fA-F]{6})$/);
  return full ? `#${full[1].toLowerCase()}` : DEFAULT_TIER_STYLE.borderColor;
}

export function normalizeStyleMap(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  const source = raw.byGrade && typeof raw.byGrade === 'object' ? raw.byGrade : raw;
  Object.keys(source).forEach((key) => {
    const n = Number(key);
    if (!Number.isInteger(n) || n < 0 || n > 8) return;
    const item = source[key];
    if (!item || typeof item !== 'object') return;
    const effect = Object.prototype.hasOwnProperty.call(EFFECT_BG, item.effect) ? item.effect : 'none';
    out[n] = { borderColor: sanitizeHexColor(item.borderColor), effect };
  });
  return out;
}

// 한 등급(0부터)의 프레임 색 — { border, bg }
export function frameColors(styleMap, index) {
  const saved = styleMap?.[index];
  return {
    border: sanitizeHexColor(saved?.borderColor || DEFAULT_TIER_STYLE.borderColor),
    bg: EFFECT_BG[saved?.effect] || EFFECT_BG.none,
  };
}
