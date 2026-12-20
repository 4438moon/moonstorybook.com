// apps.json 을 읽어 index.html 의 웹앱 카드 영역(APPS:START ~ APPS:END)을 다시 만듭니다.
// 사용: node tools/build-apps.mjs
// theme: yellow(햇살 노랑) | lime(연두) | lilac(연보라) | cream(크림) | board(청록) | purple(보라) 펠트 안내문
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
${I}  <div class="card-stats" data-app="${esc(a.id)}">
${I}    ${(a.links || []).length ? '<span class="seen">살펴본 사람 <b>–</b></span>' : ''}
${I}    <button type="button" class="like-btn" aria-pressed="false" aria-label="${esc(a.name)} ${(a.links || []).length ? '좋아요' : '기다려요'}"><span class="heart" aria-hidden="true">♡</span> ${(a.links || []).length ? '좋아요' : '기다려요'} <b>–</b></button>
${I}  </div>
${I}</article>`;
};

const en = apps.filter((a) => a.en).map((a) => `        <p class="en" lang="en">${a.en}</p>`).join('\n');

const html = `<!-- APPS:START 자동 생성: node tools/build-apps.mjs (직접 고치지 말고 apps.json 을 고치세요) -->
        <div class="apps-board style-block" id="app-list">
          <p class="board-title">우리 교실 웹앱</p>
          <div class="apps-grid">
${apps.map(card).join('\n')}
${I}<div class="app-card app-new${apps.length % 3 === 1 ? ' wide' : apps.length % 3 === 0 ? ' full' : ''}">
${I}  <img class="new-garden" src="/assets/felt-garden.webp" alt="" width="1000" height="416" loading="lazy">
${I}  <p class="new-title">다음 웹앱이 자라는 중</p>
${I}  <p class="new-sub">새 웹앱을 만들면 이 자리에 안내문이 붙어요.</p>
${I}</div>
          </div>
          <img class="board-bunny" src="/assets/felt-bunny.webp" alt="" width="260" height="480" loading="lazy">
        </div>
${en}
        <!-- APPS:END -->`;

const file = join(root, 'index.html');
const src = readFileSync(file, 'utf8');
const re = /<!-- APPS:START[\s\S]*?<!-- APPS:END -->/;
if (!re.test(src)) { console.error('index.html 에 APPS:START / APPS:END 표시가 없습니다.'); process.exit(1); }
writeFileSync(file, src.replace(re, () => html));
console.log(`웹앱 ${apps.length}개로 index.html 을 갱신했습니다.`);
