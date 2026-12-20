/*
 * 방문 기록 (GoatCounter)
 * - 통계 화면 맨 아래 'Events' 칸에서 무엇을 많이 눌렀는지 볼 수 있습니다.
 * - 쿠키를 쓰지 않고 개인정보를 모으지 않는 GoatCounter로 페이지 조회와 링크 클릭을 셉니다.
 * - 통계 화면: https://moonstorybook.goatcounter.com
 * - 사이트 코드를 바꾸려면 아래 CODE 한 줄만 고치면 됩니다.
 * - 내 방문을 빼려면 각 기기·브라우저에서 한 번 https://moonstorybook.com/#toggle-goatcounter 를 엽니다.
 */
(function () {
  var CODE = 'moonstorybook';
  var BASE = 'https://' + CODE + '.goatcounter.com';

  /* 클릭마다 "어디에서 무엇을 눌렀는지" 이름을 붙입니다. 통계 화면에서 이 이름으로 묶여 보입니다.
     예) 웹앱/hanjullo/소개, 웹앱/board/열기, 앱실행/hanjullo, 웹앱/math/곧열려요, 메뉴/apps, 연락/메일, 바닥/onebox */
  function where(u) {
    if (u.host !== location.host) return u.host;
    return u.pathname.replace(/^\/|\/$/g, '') || '홈';
  }

  function eventName(el, href) {
    var card = el.closest('.app-card[id]');
    var cardId = card ? card.id.replace(/^app-/, '') : '';
    if (!href) return cardId ? '웹앱/' + cardId + '/곧열려요' : '';
    if (href.charAt(0) === '#') {
      return el.closest('nav') && href.length > 1 ? '메뉴/' + href.slice(1) : '';
    }
    if (href.indexOf('mailto:') === 0) return '연락/메일';
    var u;
    try { u = new URL(href, location.href); } catch (e) { return ''; }
    var w = where(u);
    /* 구글 앱스 스크립트 앱을 여는 버튼은 앱 이름으로 묶습니다 */
    if (u.host === 'script.google.com') return '앱실행/' + (location.pathname.split('/')[1] || '홈');
    if (cardId) {
      var kind = /privacy/.test(w) ? '개인정보' : (w === 'training' ? '연수안내' : (/소개/.test(el.textContent) ? '소개' : '열기'));
      return '웹앱/' + cardId + '/' + kind;
    }
    if (el.closest('footer')) return '바닥/' + w;
    return '이동/' + w;
  }

  function tagLinks() {
    var els = document.querySelectorAll('a[href], .app-card .soon');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.hasAttribute('data-goatcounter-click')) continue;
      var href = el.getAttribute('href') || '';
      if (href.indexOf('javascript:') === 0) continue;
      var name = eventName(el, href);
      if (!name) continue;
      el.setAttribute('data-goatcounter-click', name);
      el.setAttribute('data-goatcounter-title', (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60));
      el.setAttribute('data-goatcounter-referrer', location.pathname);
    }
  }

  /* 첫 화면 바닥에 오늘 방문 수와 누적 방문 수를 보여 줍니다.
     (GoatCounter 설정에서 공개를 켜야 숫자가 나옵니다. 숫자는 최대 4시간까지 늦게 바뀔 수 있습니다) */
  function getCount(query) {
    return fetch(BASE + '/counter/TOTAL.json' + query)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return d && d.count ? d.count : null; })
      .catch(function () { return null; });
  }

  function showTotal() {
    var box = document.getElementById('visit-total');
    if (!box || !window.fetch || !window.Promise) return;
    /* 오늘 날짜는 한국 시간 기준 */
    var today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
    Promise.all([getCount('?start=' + today), getCount('')]).then(function (c) {
      if (!c[1]) return;
      box.querySelector('[data-k="today"]').textContent = c[0] || '0';
      box.querySelector('[data-k="total"]').textContent = c[1];
      box.hidden = false;
    });
  }

  function start() {
    tagLinks();
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', BASE + '/count');
    document.body.appendChild(s);
    showTotal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
