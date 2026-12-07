/* 手機選單 */
(function () {
  var top = document.querySelector('.top');
  var btn = document.querySelector('.menu-btn');
  if (!top || !btn) return;
  btn.addEventListener('click', function () {
    var open = top.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  top.querySelectorAll('.mnav a').forEach(function (a) {
    a.addEventListener('click', function () { top.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
  });
})();

/* 首頁「本期主打」：讀 games.json，顯示 featured 為 true 的遊戲 */
(function () {
  var box = document.getElementById('featured');
  if (!box) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); };
  fetch('games.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (games) {
    var list = games.filter(function (g) { return g.featured; });
    if (!list.length) list = games.slice(0, 1);
    box.innerHTML = list.map(function (g) {
      var base = esc(g.slug) + '/';
      return '<article class="feat card">' +
        '<div class="feat-img"><img src="' + esc(g.cover) + '" alt="《' + esc(g.name) + '》遊戲畫面" loading="lazy"></div>' +
        '<div class="feat-body">' +
          '<p class="kicker" style="letter-spacing:.1em">' + esc(g.scope) + '</p>' +
          '<h3>' + esc(g.name) + '</h3>' +
          '<p class="sub">' + esc(g.subtitle) + '</p>' +
          '<p class="desc">' + esc(g.description) + '</p>' +
          '<div class="tags">' + (g.tags || []).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<div class="btns">' +
            '<a class="btn" href="' + base + 'play/">免登入開玩</a>' +
            '<a class="btn ghost" href="' + base + 'class/">學生登入</a>' +
            '<a href="' + base + '" style="align-self:center;font-weight:700">看遊戲介紹 →</a>' +
          '</div>' +
        '</div></article>';
    }).join('');
  }).catch(function () {
    box.innerHTML = '<p class="lead">遊戲清單暫時讀不到，請重新整理頁面。</p>';
  });
})();
