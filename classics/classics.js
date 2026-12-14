(() => {
  'use strict';
  const one = (q) => document.querySelector(q);
  const all = (q) => [...document.querySelectorAll(q)];
  const search = one('#search');
  if (search) {
    let category = '全部';
    const simplify = s => s.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu, '');
    const filters = all('[data-filter]');
    const works = all('#works li').map(el => ({el, words:simplify(el.dataset.search)}));
    const render = () => {
      const query = simplify(search.value);
      let count = 0;
      works.forEach(({el,words}) => {
        el.hidden = !(category === '全部' || category === el.dataset.cat) || !words.includes(query);
        if (!el.hidden) count++;
      });
      filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === category)));
      one('#count').textContent = count + ' / ' + works.length + ' 篇';
      one('#empty').hidden = count !== 0;
    };
    filters.forEach(b => b.addEventListener('click', () => {category=b.dataset.filter; render();}));
    search.addEventListener('input', render);
    one('#reset').addEventListener('click', () => {
      category='全部'; search.value=''; render(); search.focus();
    });
    render();
    return;
  }
  const root = document.body;
  const lex = one('#lex');
  let selected = null;
  const hide = (restore=false) => {
    lex.hidden=true;
    root.classList.remove('open');
    if (selected) {
      selected.classList.remove('selected');
      if (restore) selected.focus({preventScroll:true});
    }
    selected=null;
  };
  const renderLex = () => {
    if (!selected) return;
    const d = selected.dataset, parts = [];
    if (!root.classList.contains('no-ipa')) parts.push(d.ipa);
    if (!root.classList.contains('no-pin')) parts.push(d.pin);
    parts.push('№ ' + d.seq);
    one('#glyph').textContent=d.display||d.char;
    one('#pron').textContent=parts.join('　');
    one('#meaning').textContent=d.gloss;
  };
  const show = el => {
    if (root.classList.contains('no-gloss')) return;
    if (selected === el) return hide();
    hide(); selected=el;
    el.classList.add('selected');
    root.classList.add('open');
    lex.hidden=false;
    renderLex();
    const p=el.getBoundingClientRect(), gap=lex.getBoundingClientRect().top-p.bottom;
    if (gap < 10) window.scrollBy(0, 12-gap);
  };
  all('[data-mode]').forEach(b => {
    b.addEventListener('click', () => {
      const mode=b.dataset.mode;
      const off=root.classList.toggle('no-'+mode);
      b.setAttribute('aria-pressed',String(!off));
      if (mode==='gloss') {
        hide();
        all('.oc-ch').forEach(el => {
          el.tabIndex=off?-1:0;
          el.setAttribute('aria-disabled',String(off));
        });
      }
      if (mode==='rhyme') one('.keymark').hidden=off;
      renderLex();
    });
  });
  document.addEventListener('click',e => {
    const c=e.target.closest('.oc-ch');
    if (c) show(c);
    else if (!e.target.closest('#lex,.switches')) hide();
  });
  document.addEventListener('keydown',e => {
    if (e.key==='Escape') hide(true);
    if ((e.key==='Enter'||e.key===' ') && e.target.matches('.oc-ch')) {
      e.preventDefault(); show(e.target);
    }
  });
  one('#close').addEventListener('click',() => hide(true));
})();
