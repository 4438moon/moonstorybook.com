// apps.json 을 읽어 index.html 의 웹앱 카드 영역(APPS:START ~ APPS:END)을 다시 만듭니다.
// 사용: node tools/build-apps.mjs
// theme: yellow(햇살 노랑) | lime(연두) | lilac(연보라) | cream(크림) | board(청록) | purple(보라) 펠트 안내문
// kind: "game" 이면 웹앱 칸이 아니라 게임 칸(GAMES:START ~ GAMES:END)에 들어갑니다.
// tag: 카드 위 작은 분류 표시(예: 기록 앱, 수업 도구). links 가 없으면 '곧 열려요' 표시
// "en" 은 영어 소개 문장이며 HTML 이 들어 있으니 직접 쓴 내용만 넣으세요.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const apps = JSON.parse(readFileSync(join(root, 'apps.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const themes = ['yellow', 'lime', 'lilac', 'cream', 'board', 'purple', 'lavender'];
const I = '          ';

const card = (a) => {
  const theme = themes.includes(a.theme) ? a.theme : 'lavender';
  const feats = (a.feats || []).length
    ? `\n${I}  <ul class="feats">${a.feats.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : '';
  const links = (a.links || []).length ? a.links.map((l) =>
    `<a class="${l.primary ? 'fbtn' : 'gbtn'}" href="${esc(l.href)}">${esc(l.label)}</a>`).join(`\n${I}    `)
    : '<span class="gbtn soon">곧 열려요</span>';
  const tag = a.tag ? `\n${I}  <span class="app-tag">${esc(a.tag)}</span>` : '';
  return `${I}<article class="app-card t-${theme}${(a.links || []).length ? ' bloom' : ''}" id="app-${esc(a.id)}">${tag}
${I}  <h3 class="app-name">${esc(a.name)}</h3>
${I}  <p class="desc">${esc(a.desc)}</p>${feats}
${I}  <div class="actions">
${I}    ${links}
${I}  </div>
${(a.links || []).length
    ? `${I}  <p class="card-stats"><span class="seen">살펴본 사람 <b>–</b></span></p>\n`
    : `${I}  <p class="card-stats"><button type="button" class="wait-btn" data-app="${esc(a.id)}" aria-pressed="false" aria-label="${esc(a.name)} 기다려요"><span class="heart" aria-hidden="true">♡</span> 기다려요 <b>–</b></button></p>\n`}${I}</article>`;
};

const games = apps.filter((a) => a.kind === 'game');
const tools = apps.filter((a) => a.kind !== 'game');
const slot = (n) => (n % 3 === 1 ? ' wide' : n % 3 === 0 ? ' full' : '');
const en = apps.filter((a) => a.en).map((a) => `        <p class="en" lang="en">${a.en}</p>`).join('\n');

const html = `<!-- APPS:START 자동 생성: node tools/build-apps.mjs (직접 고치지 말고 apps.json 을 고치세요) -->
        <div class="apps-board style-block" id="app-list">
          <p class="board-title">우리 교실 웹앱</p>
          <div class="apps-grid">
${tools.map(card).join('\n')}
${I}<div class="app-card app-new${slot(tools.length)}">
${I}  <img class="new-garden" src="/assets/felt-garden.webp" alt="" width="1000" height="416" loading="lazy">
${I}  <p class="new-title">다음 웹앱이 자라는 중</p>
${I}  <p class="new-sub">새 웹앱을 만들면 이 자리에 안내문이 붙어요.</p>
${I}</div>
          </div>
          <img class="board-bunny" src="/assets/felt-bunny.webp" alt="" width="260" height="480" loading="lazy">
        </div>
${en}
        <!-- APPS:END -->`;

const gameHtml = `<!-- GAMES:START 자동 생성: node tools/build-apps.mjs (직접 고치지 말고 apps.json 에서 kind 가 game 인 항목을 고치세요) -->
        <div class="apps-board style-block games-board" id="game-list">
          <p class="board-title">우리 교실 게임</p>
          <div class="apps-grid">
${games.map(card).join('\n')}
${I}<div class="app-card app-new${slot(games.length)}">
${I}  <img class="new-garden" src="/assets/felt-garden.webp" alt="" width="1000" height="416" loading="lazy">
${I}  <p class="new-title">다음 게임이 자라는 중</p>
${I}  <p class="new-sub">새 게임을 만들면 이 자리에 안내문이 붙어요.</p>
${I}</div>
          </div>
        </div>
        <!-- GAMES:END -->`;

const file = join(root, 'index.html');
const src = readFileSync(file, 'utf8');
const re = /<!-- APPS:START[\s\S]*?<!-- APPS:END -->/;
if (!re.test(src)) { console.error('index.html 에 APPS:START / APPS:END 표시가 없습니다.'); process.exit(1); }
const gre = /<!-- GAMES:START[\s\S]*?<!-- GAMES:END -->/;
if (!gre.test(src)) { console.error('index.html 에 GAMES:START / GAMES:END 표시가 없습니다.'); process.exit(1); }
writeFileSync(file, src.replace(re, () => html).replace(gre, () => gameHtml));
console.log(`웹앱 ${tools.length}개, 게임 ${games.length}개로 index.html 을 갱신했습니다.`);
