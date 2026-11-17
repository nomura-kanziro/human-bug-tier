// 날짜 표기·공지 마크다운 파서(웹 src/lib/noticeFormat.js 와 같은 문법: # 제목, - / 1. 목록, > 인용, --- 구분선,
// **굵게**, *기울임*, `코드`, ~~취소~~, [글자](링크), ![설명](이미지)). 웹은 HTML 로, 앱은 블록 데이터로 바꾼다.

export function formatDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}

export function formatDateTime(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return `${formatDate(value)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function formatRelative(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const minutes = Math.floor((Date.now() - d.getTime()) / 60000);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}일 전`;
  return formatDate(value);
}

export const idOf = (item) => {
  const raw = item?._id ?? item?.id;
  if (!raw) return '';
  return typeof raw === 'object' && raw.$oid ? String(raw.$oid) : String(raw);
};

const IMAGE_LINE = /^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/;
const INLINE = /(\*\*(.+?)\*\*|`([^`]+?)`|~~(.+?)~~|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(?:^|[^*])\*(?!\*)([^*]+?)\*(?!\*))/g;

// 한 줄을 [{ text, kind: 'b'|'i'|'c'|'s'|'a', url }] 조각으로 나눈다(kind 없으면 보통 글자)
export function parseInline(line) {
  const out = [];
  let last = 0;
  const text = String(line || '');
  text.replace(INLINE, (m, _all, bold, code, del, label, url, em, offset) => {
    // 기울임 규칙은 앞 글자 한 개를 같이 잡으므로 그만큼 보정한다
    let start = offset;
    let matched = m;
    if (em !== undefined && m[0] !== '*') { start += 1; matched = m.slice(1); }
    if (start > last) out.push({ text: text.slice(last, start) });
    if (bold !== undefined) out.push({ text: bold, kind: 'b' });
    else if (code !== undefined) out.push({ text: code, kind: 'c' });
    else if (del !== undefined) out.push({ text: del, kind: 's' });
    else if (label !== undefined) out.push({ text: label, kind: 'a', url });
    else if (em !== undefined) out.push({ text: em, kind: 'i' });
    last = start + matched.length;
    return m;
  });
  if (last < text.length) out.push({ text: text.slice(last) });
  return out.length ? out : [{ text }];
}

// 본문을 블록 배열로: heading{level,text} · hr · quote{lines} · list{ordered,items} · images{items} · para{lines}
export function parseBlocks(content) {
  const blocks = [];
  let para = [];
  let quote = [];
  let list = null;
  let images = [];
  const flush = () => {
    if (para.length) blocks.push({ type: 'para', lines: para });
    if (quote.length) blocks.push({ type: 'quote', lines: quote });
    if (list) blocks.push({ type: 'list', ordered: list.ordered, items: list.items });
    if (images.length) blocks.push({ type: 'images', items: images });
    para = []; quote = []; list = null; images = [];
  };
  for (const raw of String(content || '').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const img = line.match(IMAGE_LINE);
    if (img) {
      if (para.length || quote.length || list) flush();
      images.push({ alt: img[1] || '이미지', url: img[2] });
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) { flush(); blocks.push({ type: 'hr' }); continue; }
    const heading = line.match(/^(#{1,3})\s+(.*)/);
    if (heading) { flush(); blocks.push({ type: 'heading', level: heading[1].length, text: heading[2] }); continue; }
    const q = line.match(/^>\s?(.*)/);
    if (q) { if (para.length || list || images.length) flush(); quote.push(q[1]); continue; }
    const bullet = line.match(/^[-*]\s+(.*)/);
    const ordered = line.match(/^\d+\.\s+(.*)/);
    if (bullet || ordered) {
      const isOrdered = Boolean(ordered && !bullet);
      if (para.length || quote.length || images.length || (list && list.ordered !== isOrdered)) flush();
      if (!list) list = { ordered: isOrdered, items: [] };
      list.items.push((bullet || ordered)[1]);
      continue;
    }
    if (quote.length || list || images.length) flush();
    para.push(line);
  }
  flush();
  return blocks;
}
