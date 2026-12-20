/*
 * 방문 기록 (GoatCounter)
 * - 쿠키를 쓰지 않고 개인정보를 모으지 않는 GoatCounter로 페이지 조회와 링크 클릭을 셉니다.
 * - 통계 화면: https://moonstorybook.goatcounter.com
 * - 사이트 코드를 바꾸려면 아래 CODE 한 줄만 고치면 됩니다.
 * - 내 방문을 빼려면 각 기기·브라우저에서 한 번 https://moonstorybook.com/#toggle-goatcounter 를 엽니다.
 */
(function () {
  var CODE = 'moonstorybook';
  var BASE = 'https://' + CODE + '.goatcounter.com';

  /* 링크마다 클릭 이름을 붙입니다. 예) 클릭/hanjullo/, 클릭/메일, 클릭/board.moonstorybook.com */
  function tagLinks() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.hasAttribute('data-goatcounter-click')) continue;
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) === '#' || href.indexOf('javascript:') === 0) continue;
      var name;
      if (href.indexOf('mailto:') === 0) {
        name = '클릭/메일';
      } else {
        try {
          var u = new URL(href, location.href);
          name = u.host === location.host ? '클릭' + u.pathname : '클릭/' + u.host + u.pathname.replace(/\/$/, '');
        } catch (e) { continue; }
      }
      a.setAttribute('data-goatcounter-click', name);
      a.setAttribute('data-goatcounter-title', (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60));
      a.setAttribute('data-goatcounter-referrer', location.pathname);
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
