(() => {
  'use strict';
  const one = (q) => document.querySelector(q);
  const all = (q) => [...document.querySelectorAll(q)];
  const zh = () => document.documentElement.dataset.lang === 'zh';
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
        const hide = (category !== '全部' && category !== el.dataset.cat) || !words.includes(query);
        if (el.hidden !== hide) el.hidden = hide;
        if (!el.hidden) count++;
      });
      filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === category)));
      one('#count').textContent = count + ' / ' + works.length + (zh() ? ' 篇' : ' texts');
      one('#empty').hidden = count !== 0;
    };
    filters.forEach(b => b.addEventListener('click', () => {category=b.dataset.filter; render();}));
    search.addEventListener('input', render);
    one('#reset').addEventListener('click', () => {
      category='全部'; search.value=''; render(); search.focus();
    });
    addEventListener('ngraax:lang', render);
    render();
    return;
  }
  const root = document.body;
  const lex = one('#lex');
  const verses = one('.verses');
  const mark = one('.keymark');
  const pause = mark.dataset.kind === 'pause';
  const labels = [
    ['.trail a','‹ All texts'], ['[data-mode=ipa]','IPA'], ['[data-mode=pin]','Spelling'],
    ['[data-mode=rhyme]', pause ? 'Pauses' : 'Rhymes'], ['[data-mode=gloss]','Gloss'],
    ['.toolbar a, .quick','Notes ↓'], ['.keymark',pause ? ' · pauses in red' : ' · rhymes in red'],
    ['#notes h2',pause ? 'Phrasing' : 'Rhyme notes'], ['.info h2','Text and readings'],
    ['.caption','Red marks selected '+(pause ? 'phrase endings.' : 'rhymes.')+' Readings follow the Ngraax tables.'],
    ['.info p:last-child','The text follows the sources above, with adapted punctuation and sections. IPA and spelling follow the frozen lexicon. Chinese glosses reflect the local context. Alternative readings remain possible.'],
    ['.pager a:first-child small','← Previous'], ['.pager a:last-child small','Next →'], ['.back','Index']
  ].flatMap(([q,en]) => all(q).map(el => [el,en,el.textContent]));
  const aria = [['.switches','Reading options'], ['.pager','Browse texts'], ['#lex','Character gloss'], ['#close','Close gloss']]
    .map(([q,en]) => [one(q),en,one(q).getAttribute('aria-label')]);
  function translate() {
    labels.forEach(([el,en,cn]) => { el.textContent = zh() ? cn : en; });
    aria.forEach(([el,en,cn]) => el.setAttribute('aria-label',zh() ? cn : en));
    one('#notes .over').textContent = zh() ? '閱讀札記' : 'READING NOTES';
  }
  addEventListener('ngraax:lang', translate);
  let selected = null;
  const hide = (restore=false) => {
    lex.hidden=true;
    root.classList.remove('lex-open');
    if (selected) {
      selected.classList.remove('selected');
      if (restore) selected.focus({preventScroll:true});
    }
    selected=null;
  };
  const renderLex = () => {
    if (!selected) return;
    const d = selected.dataset, parts = [];
    if (!root.classList.contains('no-ipa')) parts.push(selected.querySelector('.ipa').textContent);
    if (!root.classList.contains('no-pin')) parts.push(selected.querySelector('.pin').textContent);
    parts.push('№ ' + d.seq);
    one('#glyph').textContent=selected.firstChild.nodeValue;
    one('#pron').textContent=parts.join('　');
    one('#meaning').textContent=d.gloss;
  };
  const show = el => {
    if (root.classList.contains('no-gloss')) return;
    if (selected === el) return hide();
    hide(); selected=el;
    el.classList.add('selected');
    root.classList.add('lex-open');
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
        verses.disabled = off;
      }
      if (mode==='rhyme') mark.hidden=off;
      renderLex();
    });
  });
  document.addEventListener('click',e => {
    const c=e.target.closest('.oc-ch');
    if (c) show(c);
    else if (!e.target.closest('#lex,.switches,#ng-nav')) hide();
  });
  document.addEventListener('keydown',e => {
    if (!e.defaultPrevented && e.key==='Escape') hide(true);
  });
  one('#close').addEventListener('click',() => hide(true));
})();
