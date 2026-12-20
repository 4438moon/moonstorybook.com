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

  /* 첫 화면 바닥에 누적 방문 수를 보여 줍니다. (GoatCounter 설정에서 공개를 켜야 숫자가 나옵니다) */
  function showTotal() {
    var box = document.getElementById('visit-total');
    if (!box || !window.fetch) return;
    fetch(BASE + '/counter/TOTAL.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.count) return;
        var num = box.querySelector('b');
        if (num) num.textContent = d.count;
        box.hidden = false;
      })
      .catch(function () {});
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
