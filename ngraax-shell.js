(function () {
  'use strict';

  var path = window.location.pathname || '/';
  var inClassics = /\/classics\//.test(path);
  var P = inClassics ? '../' : '';

  var NAV_ITEMS = [
    { id: 'home',       href: P + 'index.html',          en: 'Home',       zh: '首頁' },
    { id: 'learn',      href: P + 'learn.html',          en: 'Course',     zh: '入門' },
    { id: 'classics',   href: P + 'classics/index.html', en: 'Classics',   zh: '古詩文' },
    { id: 'dictionary', href: P + 'dictionary.html',     en: 'Dictionary', zh: '辭典' },
    { id: 'ime',        href: P + 'ime.html',            en: 'IME',        zh: '輸入法' },
    { id: 'columns',    href: P + 'columns.html',        en: 'Columns',    zh: '專欄' },
    { id: 'faq',        href: P + 'faq.html',            en: 'FAQ',        zh: '十二問' }
  ];

  function detectActive() {
    if (inClassics) return 'classics';
    var f = path.split('/').pop() || 'index.html';
    if (f === '' || f === 'index.html') return 'home';
    if (f === 'learn.html') return 'learn';
    if (f === 'dictionary.html') return 'dictionary';
    if (f === 'ime.html') return 'ime';
    if (f === 'columns.html' || /^column-/.test(f)) return 'columns';
    if (f === 'faq.html') return 'faq';
    return '';
  }

  function getSavedLang() {
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'zh' || q === 'zh-Hant') return 'zh';
      if (q === 'en') return 'en';
      var s = localStorage.getItem('ngraax_lang');
      if (s === 'zh' || s === 'zh-Hant') return 'zh';
      if (s === 'en') return 'en';
    } catch (e) {}
    return document.documentElement.lang === 'zh-Hant' ? 'zh' : 'en';
  }

  function applyLang(lang) {
    var isZh = (lang === 'zh' || lang === 'zh-Hant');
    document.documentElement.lang = isZh ? 'zh-Hant' : 'en';
    document.documentElement.dataset.lang = isZh ? 'zh' : 'en';
    try { localStorage.setItem('ngraax_lang', isZh ? 'zh' : 'en'); } catch (e) {}
    var btns = document.querySelectorAll('.ng-lang-btn');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].dataset.lang === (isZh ? 'zh' : 'en');
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
      btns[i].classList.toggle('active', active);
    }
    var search = document.querySelector('#dict-input, #home-search-input');
    if (search && search.dataset.phEn && search.dataset.phZh) {
      search.placeholder = isZh ? search.dataset.phZh : search.dataset.phEn;
    }
    try {
      window.dispatchEvent(new CustomEvent('ngraax:lang', { detail: { lang: isZh ? 'zh' : 'en' } }));
    } catch (e) {}
  }

  window.setNgraaxLang = applyLang;
  window.applyCurrentNgraaxLang = function () { applyLang(getSavedLang()); };

  function renderNav() {
    var host = document.getElementById('ng-nav');
    if (!host) return;
    var act = detectActive();
    var linksHtml = NAV_ITEMS.map(function (it) {
      var cls = 'ng-link' + (it.id === act ? ' active' : '');
      return '<li><a class="' + cls + '" href="' + it.href + '">' +
        '<span class="en">' + it.en + '</span><span class="zh">' + it.zh + '</span></a></li>';
    }).join('');

    host.innerHTML =
      '<nav class="ng-nav" aria-label="Primary Navigation">' +
        '<div class="ng-nav-inner">' +
          '<a class="ng-brand" href="' + P + 'index.html">' +
            '<span class="ng-seal" aria-hidden="true">雅</span>' +
            '<div>' +
              '<div class="ng-brand-title">Ngraax</div>' +
              '<div class="ng-brand-sub"><span class="en">Spoken Old Chinese</span><span class="zh">上古漢語口語復興</span></div>' +
            '</div>' +
          '</a>' +
          '<ul class="ng-menu" id="ng-menu">' + linksHtml + '</ul>' +
          '<div class="ng-actions">' +
            '<div class="ng-lang" role="group" aria-label="Language Switcher">' +
              '<button type="button" class="ng-lang-btn" data-lang="en" lang="en" aria-pressed="true" onclick="setNgraaxLang(\'en\')">EN</button>' +
              '<button type="button" class="ng-lang-btn" data-lang="zh" lang="zh-Hant" aria-pressed="false" onclick="setNgraaxLang(\'zh\')">中文</button>' +
            '</div>' +
            '<button type="button" class="ng-toggle" id="ng-toggle" aria-expanded="false" aria-controls="ng-menu">☰</button>' +
          '</div>' +
        '</div>' +
      '</nav>';

    var btn = document.getElementById('ng-toggle');
    var menu = document.getElementById('ng-menu');
    if (btn && menu) {
      btn.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  function renderFooter() {
    var host = document.getElementById('ng-footer');
    if (!host) return;
    host.innerHTML =
      '<footer class="ng-footer">' +
        '<div class="ng-foot-inner">' +
          '<div class="ng-foot-row">' +
            '<div>' +
              '<div class="ng-foot-brand"><span class="en">Ngraax (雅言) · Spoken Old Chinese</span><span class="zh">雅言（Ngraax）· 上古漢語口語復興</span></div>' +
              '<div class="ng-foot-sub"><span class="en">Zhou-period living Koiné (v1.6.1) · JykGuum</span><span class="zh">兩周活體通語基準（v1.6.1）· JykGuum</span></div>' +
            '</div>' +
            '<div>' +
              '<div class="ng-foot-stats"><span class="en">5,426 characters · 6,709 readings · 3,504 phonological forms</span><span class="zh">5,426 字 · 6,709 讀項 · 3,504 種音形</span></div>' +
              '<div class="ng-foot-links">' +
                '<a href="' + P + 'learn.html"><span class="en">Course</span><span class="zh">入門課程</span></a>' +
                '<a href="' + P + 'dictionary.html"><span class="en">Dictionary</span><span class="zh">線上辭典</span></a>' +
                '<a href="' + P + 'faq.html"><span class="en">FAQ</span><span class="zh">十二問</span></a>' +
                '<a href="https://discord.gg/pHgW9wxp6d" target="_blank" rel="noopener noreferrer">Discord</a>' +
                '<a href="https://github.com/JykGuum/Ngraax-Old-Chinese" target="_blank" rel="noopener noreferrer">GitHub</a>' +
                '<a href="https://huggingface.co/datasets/JykGuum/ngraax-old-chinese" target="_blank" rel="noopener noreferrer">Hugging Face</a>' +
                '<a href="https://bsky.app/profile/ngraax.org" target="_blank" rel="noopener noreferrer">Bluesky</a>' +
                '<a href="https://www.youtube.com/@JykGuum" target="_blank" rel="noopener noreferrer">YouTube</a>' +
                '<a href="https://ko-fi.com/ngraax" target="_blank" rel="noopener noreferrer">Ko-fi</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="ng-foot-bottom">' +
            '<span><a href="' + P + 'evolution.html"><span class="en">Five-stage evolution reference</span><span class="zh">五階段音變對照頁</span></a></span>' +
            '<span><a href="mailto:jykguum@proton.me">jykguum@proton.me</a></span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  function init() {
    renderNav();
    renderFooter();
    applyLang(getSavedLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
