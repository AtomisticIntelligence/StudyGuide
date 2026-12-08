
(function () {
  var root = document.documentElement;
  var TITLE = {
    zh: document.body.getAttribute('data-title-zh') || document.title,
    en: document.body.getAttribute('data-title-en') || document.title
  };

  document.getElementById('year').textContent = Math.max(2026, new Date().getFullYear());

  // Language
  var toggle = document.getElementById('lang-toggle');
  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLE[lang];
    var qs = location.search.replace(/[?&]lang=(en|zh)\b/, '');
    try { history.replaceState(null, '', location.pathname + qs + location.hash); } catch (e) {}
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      var lang = root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh';
      apply(lang);
      try { localStorage.setItem('ail-lang', lang); } catch (e) {}
    });
  }
  apply(root.getAttribute('data-lang') === 'en' ? 'en' : 'zh');

  // Mobile menu
  var burger = document.getElementById('nav-burger');
  var links = document.getElementById('nav-links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

})();
