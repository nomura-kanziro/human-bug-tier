// 공식 티어표 정본(root-cloudflare/src/data/tiers.json)을 앱 번들용으로 복사한다.
// 티어표 데이터는 서버 API 가 아니라 웹 프론트에 들어 있는 정본이라(캐릭터 338명, 약 50KB) 앱에도 같이 넣는다.
// 티어표가 바뀌면(캐릭터 추가·이동) `npm run sync:tiers` 로 다시 복사하고 같이 커밋한다.
const fs = require('fs');
const path = require('path');

const from = path.resolve(__dirname, '../../root-cloudflare/src/data/tiers.json');
const to = path.resolve(__dirname, '../src/data/tiers.json');
fs.mkdirSync(path.dirname(to), { recursive: true });
fs.copyFileSync(from, to);
const data = JSON.parse(fs.readFileSync(to, 'utf8'));
const count = Object.values(data).reduce((a, t) => a + t.rows.reduce((b, r) => b + r.items.length, 0), 0);
console.log(`tiers.json 복사 완료 — ${Object.keys(data).length}개 티어 · 항목 ${count}개`);
