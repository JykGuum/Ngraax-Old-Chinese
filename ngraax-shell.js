/* Shared state. Run in <head> so the first style calculation sees the right language. */
(() => {
  'use strict';
  const root = document.documentElement;
  const file = location.pathname.split('/').pop() || 'index.html';
  const prefix = document.currentScript.getAttribute('src').startsWith('../') ? '../' : '';
  const links = [
    ['index.html', 'Home', '首頁'], ['learn.html', 'Course', '入門'],
    ['classics/index.html', 'Classics', '古詩文'], ['dictionary.html', 'Dictionary', '辭典'],
    ['ime.html', 'IME', '輸入法'], ['columns.html', 'Columns', '專欄'], ['faq.html', 'FAQ', '十二問']
  ];
  const current = prefix ? 'classics/index.html' : /^column-\d+\.html$/.test(file) ? 'columns.html' : file;
  function normalize(value) {
    if (value === 'zh' || value === 'zh-Hant') return 'zh';
    return value === 'en' ? 'en' : null;
  }
  function preference() {
    const url = normalize(new URL(location.href).searchParams.get('lang'));
    if (url) return url;
    try {
      return normalize(localStorage.getItem('ngraax_lang')) ||
        normalize(localStorage.getItem('ngraax.learn.lang')) || 'en';
    } catch { return root.dataset.lang || 'en'; }
  }
  let lang = preference(), mounted = false, announced = false, persistent = true;
  function setRoot() {
    root.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    root.dataset.lang = lang;
    try { localStorage.setItem('ngraax_lang', lang); }
    catch { persistent = false; }
  }
  setRoot();
  const $ = selector => document.querySelector(selector);
  const t = (en, zh) => lang === 'zh' ? zh : en;
  const local = (href, en, zh) => '<a href="' + prefix + href + '" data-en="' + en + '" data-zh="' + zh + '"></a>';
  let nav, menu, toggle, shield, fields, labels, switches;
  const narrow = matchMedia('(max-width: 62em)');

  function closeMenu(restore) {
    if (!root.classList.contains('menu-open')) return;
    root.classList.remove('menu-open');
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    if (restore) toggle.focus({preventScroll:true});
  }
  function bindMenu() {
    toggle.addEventListener('click', () => {
      if (menu.classList.contains('open')) return closeMenu(true);
      if (!narrow.matches) return;
      root.classList.add('menu-open');
      menu.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      menu.querySelector('a').focus({preventScroll:true});
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        e.preventDefault();
        closeMenu(true);
      }
    });
    document.addEventListener('click', e => {
      if (e.target.closest('#ng-toggle')) return;
      if (!menu.contains(e.target) || e.target.closest('a')) closeMenu(e.target === shield);
    });
    document.addEventListener('focusin', e => { if (!nav.contains(e.target)) closeMenu(false); });
    narrow.addEventListener('change', () => closeMenu(false));
    addEventListener('pagehide', () => closeMenu(false));
    addEventListener('pageshow', e => {
      closeMenu(false);
      if (e.persisted) apply(preference());
    });
    addEventListener('hashchange', () => closeMenu(false));
  }

  // Links created by an interactive page after sync also carry the language when storage is disabled.
  window.ngraaxPath = path => {
    if (persistent) return path;
    const url = new URL(path,location.href);
    url.searchParams.set('lang',lang);
    return url.href;
  };
  function sync() {
    labels.forEach(el => {
      const value = el.dataset[lang];
      if (el.textContent !== value) el.textContent = value;
    });
    fields.forEach(el => {
      if (el.dataset.labelEn) el.setAttribute('aria-label', t(el.dataset.labelEn, el.dataset.labelZh));
      if (el.dataset.phEn) el.placeholder = t(el.dataset.phEn, el.dataset.phZh);
    });
    $('nav.jump')?.setAttribute('aria-label', t('Jump to section','跳至章節'));
    switches.forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (!persistent) {
      document.querySelectorAll('a[href]').forEach(a => {
        const path = a.getAttribute('href');
        if (a.dataset.localPath) a.href = window.ngraaxPath(a.dataset.localPath);
        else if (/^(?:\.\.\/)?(?:classics\/)?[\w-]+\.html(?:$|[?#])/.test(path)) {
          a.dataset.localPath = path;
          a.href = window.ngraaxPath(path);
        }
      });
      const field = $('#home-lang');
      if (field) { field.disabled = false; field.value = lang; }
    }
  }
  function emit() {
    window.dispatchEvent(new CustomEvent('ngraax:lang', {detail:{lang}}));
  }
  function apply(value) {
    const next = normalize(value);
    if (!next || next === lang) return;
    const question = document.querySelector('.faq-item:target');
    const y = question?.getBoundingClientRect().top;
    lang = next;
    setRoot();
    const url = new URL(location.href);
    if (url.searchParams.has('lang') || !persistent) {
      url.searchParams.set('lang', lang);
      try { history.replaceState(history.state, '', url); } catch {}
    }
    if (mounted) sync();
    if (announced) emit();
    if (question && y < innerHeight && y >= 0) scrollBy(0,question.getBoundingClientRect().top-y);
  }
  window.setNgraaxLang = apply;
  window.applyCurrentNgraaxLang = () => apply(preference());
  addEventListener('storage', e => {
    if (e.key === 'ngraax_lang' && !new URL(location.href).searchParams.has('lang')) apply(e.newValue);
  });

  function mount() {
    if (mounted) return;
    mounted = true;
    nav = $('#ng-nav');
    nav.innerHTML = `
      <div class="ng-nav-inner wrap">
        <a class="ng-brand" href="${prefix}index.html">
          <span class="ng-seal" aria-hidden="true">雅</span>
          <span>Ngraax<small data-en="Spoken Old Chinese" data-zh="上古漢語口語復興"></small></span>
        </a>
        <div class="ng-actions">
          <div class="ng-lang" role="group" data-label-en="Interface language" data-label-zh="介面語言">
            <button class="ng-lang-btn" data-lang="en" lang="en">EN</button>
            <button class="ng-lang-btn" data-lang="zh" lang="zh-Hant">中文</button>
          </div>
          <button class="ng-toggle" id="ng-toggle" aria-controls="ng-menu" aria-expanded="false"
            data-label-en="Menu" data-label-zh="選單"><span aria-hidden="true"></span></button>
        </div>
        <div class="ng-shade" aria-hidden="true"></div>
        <div id="ng-menu" class="ng-menu">
          ${links.map(([path,en,zh]) => `<a href="${prefix+path}" class="ng-link${current===path?' active':''}"${path===current?' aria-current="page"':''} data-en="${en}" data-zh="${zh}"></a>`).join('')}
        </div>
      </div>`;
    $('#ng-footer').innerHTML = `
      <div class="wrap">
        <div class="ng-foot-row">
          <div><strong data-en="Ngraax (雅言) · Spoken Old Chinese" data-zh="雅言（Ngraax）· 上古漢語口語復興"></strong>
          <p><span data-en="Zhou-period living Koiné" data-zh="兩周活體通語基準"></span> · v1.6.1 · JykGuum</p></div>
          <div><p data-en="5,426 characters · 6,709 readings · 3,504 phonological forms" data-zh="5,426 字 · 6,709 讀項 · 3,504 種音形"></p>
            <div class="ng-foot-links">${local('learn.html#course','Course','入門課程')}${local(...links[3])}${local(...links[6])}
              <a href="https://discord.gg/pHgW9wxp6d">Discord</a>
              <a href="https://github.com/JykGuum/Ngraax-Old-Chinese">GitHub</a>
              <a href="https://huggingface.co/datasets/JykGuum/ngraax-old-chinese">Hugging Face</a>
              <a href="https://bsky.app/profile/ngraax.org">Bluesky</a>
              <a href="https://www.youtube.com/@JykGuum">YouTube</a>
              <a href="https://ko-fi.com/ngraax">Ko-fi</a>
            </div>
          </div>
        </div>
        <div class="ng-foot-row">${local('evolution.html','Three-stage evolution reference','三階段音變對照頁')}
          <a href="mailto:jykguum@proton.me">jykguum@proton.me</a>
        </div>
      </div>`;
    $('#ng-footer').querySelectorAll('a[href^="https:"]').forEach(a => {
      a.target = '_blank'; a.rel = 'noopener noreferrer';
    });
    menu = $('#ng-menu');
    toggle = $('#ng-toggle');
    shield = $('.ng-shade');
    // Plain labels may use their original English text as the fallback.
    labels = document.querySelectorAll('[data-zh]');
    labels.forEach(el => { if (el.dataset.en === undefined) el.dataset.en = el.textContent; });
    fields = document.querySelectorAll('[data-label-en],[data-ph-en]');
    switches = nav.querySelectorAll('.ng-lang-btn');
    switches.forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));
    bindMenu();
    sync();
  }

  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    if (target.matches('details')) target.open = true;
    if (target.matches('details, #course, #reader, #notes, main section, .essay :is(h2,h3)'))
      requestAnimationFrame(() => target.scrollIntoView({block:'start', behavior:'instant'}));
  }
  // 'interactive' precedes deferred page scripts, so slow data files never hold up navigation.
  document.addEventListener('readystatechange', () => {
    if (document.readyState === 'interactive') mount();
  });
  document.addEventListener('DOMContentLoaded', () => {
    mount();
    announced = true;
    emit();
    reveal();
  }, {once:true});
  addEventListener('hashchange',reveal);
})();
