(() => {
'use strict';
const FEATURED_CHARS = ['雅','言','龍','道','天','風','學','徹','治','女','聽','水','山','心','人','君','子','仁'];

function s2tStr(str) {
  const m = window.S2T_MAP || {};
  let out = '';
  for (const ch of str) out += (m[ch] || ch);
  return out;
}

function derive3Eras(earlyIpa, earlySp) {
  // Early: pure length (ː), no RTR (ˤ), separated lə.r/nə.r/hə.ŋr
  const eIpa = earlyIpa.replace(/ˤ/g, '');
  const eSp = earlySp;

  // Middle: keep length + RTR, fuse lə.r->ɭ, nə.r->ɳ, hə.ŋr->sr
  let mIpa = earlyIpa;
  let mSp = earlySp;
  if (mIpa.startsWith('lə.rˤ')) { mIpa = 'ɭˤ' + mIpa.slice(5); mSp = mSp.replace(/^ly\.r/, 'lr'); }
  else if (mIpa.startsWith('lə.r')) { mIpa = 'ɭ' + mIpa.slice(4); mSp = mSp.replace(/^ly\.r/, 'lr'); }
  else if (mIpa.startsWith('nə.rˤ')) { mIpa = 'ɳˤ' + mIpa.slice(5); mSp = mSp.replace(/^ny\.r/, 'nr'); }
  else if (mIpa.startsWith('nə.r')) { mIpa = 'ɳ' + mIpa.slice(4); mSp = mSp.replace(/^ny\.r/, 'nr'); }
  else if (mIpa.startsWith('hə.ŋr')) { mIpa = 'sr' + mIpa.slice(5); mSp = mSp.replace(/^hy\.ngr/, 'sr'); }
  else if (mIpa.startsWith('sə.ŋr')) { mIpa = 'sr' + mIpa.slice(5); mSp = mSp.replace(/^sy\.ngr/, 'sr'); }

  // Late: drop length (ː), keep RTR, fortition (ɭ->dr, ɬ->tʰ, tɬ->tʰr, hr->tʰr/tʰ), IPA rising coda -> ʔ (orthography retains oral rising codas)
  let lIpa = mIpa.replace(/ː/g, '');
  let lSp = mSp.replace(/([aeiouy])\1/g, '$1');
  if (lIpa.startsWith('ɭˤ')) { lIpa = 'dˤr' + lIpa.slice(2); lSp = lSp.replace(/^lr/, 'dr'); }
  else if (lIpa.startsWith('ɭ')) { lIpa = 'dr' + lIpa.slice(1); lSp = lSp.replace(/^lr/, 'dr'); }
  else if (lIpa.startsWith('tɬˤ')) { lIpa = 'tʰˤr' + lIpa.slice(3); lSp = lSp.replace(/^tl/, 'thr'); }
  else if (lIpa.startsWith('tɬ')) { lIpa = 'tʰr' + lIpa.slice(2); lSp = lSp.replace(/^tl/, 'thr'); }
  else if (lIpa.startsWith('ɬˤ')) { lIpa = 'tʰˤ' + lIpa.slice(2); lSp = lSp.replace(/^lh/, 'th'); }
  else if (lIpa.startsWith('ɬ')) { lIpa = 'tʰ' + lIpa.slice(1); lSp = lSp.replace(/^lh/, 'th'); }
  else if (lIpa.startsWith('hrˤ') || lIpa.startsWith('r̥ˤ')) { lIpa = 'tʰˤ' + lIpa.slice(3); lSp = lSp.replace(/^(?:hr|rh)/, 'th'); }
  else if (lIpa.startsWith('hr') || lIpa.startsWith('r̥')) { lIpa = 'tʰr' + lIpa.slice(2); lSp = lSp.replace(/^(?:hr|rh)/, 'thr'); }

  if (/[xç]$/.test(lIpa)) { lIpa = lIpa.replace(/[xç]$/, 'ʔ'); }
  else if (/mb$/.test(lIpa)) { lIpa = lIpa.replace(/mb$/, 'mʔ'); }
  else if (/nd$/.test(lIpa)) { lIpa = lIpa.replace(/nd$/, 'nʔ'); }
  else if (/ŋg$/.test(lIpa)) { lIpa = lIpa.replace(/ŋg$/, 'ŋʔ'); }
  else if (/rd$/.test(lIpa)) { lIpa = lIpa.replace(/rd$/, 'rʔ'); }
  else if (/h$/.test(lIpa)) { lIpa = lIpa.replace(/h$/, 's'); }

  return { eIpa, eSp, mIpa, mSp, lIpa, lSp };
}

function escHtml(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

const $ = q => document.querySelector(q);
const both = (en,zh) => '<span class="en">'+en+'</span><span class="zh">'+zh+'</span>';
const CHARS = window.NGRAAX_CHARS || [];
const VOCAB = window.NGRAAX_VOCAB || [];
const input = $('#dict-input'), grid = $('#dict-results'), status = $('#dict-status');
const tabs = [...document.querySelectorAll('.d-tab')];
const nav = $('#page-controls'), size = 12;
const classical = new Set(['實詞複詞','歷史專名','官職稱謂','凝固虛詞','聯綿重言']);
const byRank = (a,b) => b[0]-a[0];
let query = null, active = 'all', page = 0, timer, composing = false;
let hits;

// Exact whitespace-delimited word, without splitting every definition on every keypress.
function hasWord(text, word) {
  if (/\s/.test(word)) return false;
  for (let i=text.indexOf(word); i>=0; i=text.indexOf(word,i+1)) {
    const end = i+word.length;
    if ((!i || /\s/.test(text[i-1])) && (end===text.length || /\s/.test(text[end]))) return true;
  }
  return false;
}
function find(raw) {
  if (!raw) return {
    chars:CHARS.filter(c => FEATURED_CHARS.includes(c[0])).slice(0,18),
    vocab:VOCAB.slice(0,12), vocabFirst:false, trad:''
  };
  const qLow = raw.toLowerCase();
  const qTrad = s2tStr(raw);

  const isLatin = /^[a-z0-9.\-ʔˤː\s]+$/i.test(raw);

  // Score & filter characters
  const charHits = [];
  {
    for (let i = 0; i < CHARS.length; i++) {
      const c = CHARS[i];
      const [han, ipa, sp, mc, gl, en] = c;
      let score = 0;
      if (han === raw || han === qTrad) score = 100;
      else if (qTrad.includes(han) && qTrad.length <= 8) score = 85;
      else if (isLatin) {
        const spL = sp.toLowerCase();
        const enL = en.toLowerCase();
        if (spL === qLow) score = 95;
        else if (spL.startsWith(qLow)) score = 75;
        else if (hasWord(enL, qLow)) score = 80;
        else if (enL.includes(qLow) && qLow.length >= 3) score = 55;
        else if (spL.includes(qLow) && qLow.length >= 2) score = 45;
      } else {
        if (gl.includes(raw) || gl.includes(qTrad)) score = 60;
        else if (mc.includes(raw) || mc.includes(qTrad)) score = 50;
      }
      if (score > 0) charHits.push([score, c]);
    }
    charHits.sort(byRank);
  }

  // Score & filter vocabulary
  const vocabHits = [];
  {
    for (let i = 0; i < VOCAB.length; i++) {
      const v = VOCAB[i];
      const [cat, modern, pref, sp, alt, en] = v;
      let score = 0;
      if (modern === raw || modern === qTrad || pref === raw || pref === qTrad) score = 100;
      else if (modern.includes(raw) || modern.includes(qTrad) || pref.includes(raw) || pref.includes(qTrad)) score = 82;
      else if (alt.includes(raw) || alt.includes(qTrad)) score = 65;
      else if (isLatin) {
        const spL = sp.toLowerCase();
        const enL = en.toLowerCase();
        if (hasWord(enL, qLow)) score = 80;
        else if (spL.includes(qLow) && qLow.length >= 2) score = 70;
        else if (enL.includes(qLow) && qLow.length >= 3) score = 55;
      }
      if (score > 0) vocabHits.push([score, v]);
    }
    vocabHits.sort(byRank);
  }


  return {chars:charHits.map(x=>x[1]), vocab:vocabHits.map(x=>x[1]),
    vocabFirst:raw.length>=2 && !isLatin, trad:qTrad};
}
function era(label, cn, spelling, ipa) {
  return '<div class="d-era-col"><small>'+both(label,cn)+'</small><b class="mono">'+escHtml(spelling)+
    '</b><span class="ipa" lang="und-fonipa">['+escHtml(ipa)+']</span></div>';
}
function character([han,ipa,sp,mc,gl,en]) {
  const d = derive3Eras(ipa,sp);
  return '<article class="d-card"><div class="d-head"><h2 class="d-han">'+escHtml(han)+
    '</h2><small>'+escHtml(mc)+'</small></div><div class="d-eras">'+
    era('Early · 10–8c BCE','早期 · 前10–8世紀',d.eSp,d.eIpa)+
    era('Middle · 8–3c BCE','中期 · 前8–3世紀',d.mSp,d.mIpa)+
    era('Late · 2c BCE–2c CE','晚期 · 前2–後2世紀',d.lSp,d.lIpa)+'</div>'+
    (en ? '<p lang="en">'+escHtml(en)+'</p>' : '')+(gl ? '<p lang="zh-Hant">'+escHtml(gl)+'</p>' : '')+
    '<button class="d-ev-btn" aria-expanded="false" data-han="'+escHtml(han)+'" data-sp="'+escHtml(sp)+
    '" data-mc="'+escHtml(mc)+'">'+both('Evidence &amp; historical sources','考據與中古參照')+'</button></article>';
}
function vocabulary([cat,modern,pref,sp,alt,en]) {
  const old = classical.has(cat);
  const term = Array.from(pref, c => '<button class="d-char-link">'+escHtml(c)+'</button>').join('');
  return '<article class="d-card vocab-card"><div class="d-head"><small>'+
    (old ? both('Gloss','釋義') : both('Modern','現代詞'))+' · '+escHtml(modern)+'</small><small>'+escHtml(cat)+
    '</small></div><h2>'+term+'</h2>'+(sp ? '<p class="mono">'+escHtml(sp)+'</p>' : '')+
    (alt ? '<p>'+(old ? both('IPA &amp; citation','音標與出處') : both('Variants / notes','異形與附註'))+
      ' · '+escHtml(alt)+'</p>' : '')+(en ? '<p lang="en">'+escHtml(en)+'</p>' : '')+'</article>';
}

// Compute the offsets directly. Each mixed page splits its slots while both lists have results.
function offsets(offset) {
  if (active==='chars') return [offset,0];
  if (active==='vocab') return [0,offset];
  const a = Math.min(hits.chars.length, Math.max(offset/2, offset-hits.vocab.length));
  return [a,offset-a];
}
function render() {
  const counts = {chars:hits.chars.length, vocab:hits.vocab.length};
  counts.all = counts.chars+counts.vocab;
  tabs.forEach(el => {
    const name=el.id.slice(4);
    el.setAttribute('aria-pressed',String(name===active));
    el.classList.toggle('active',name===active);
    el.querySelector('.count').textContent = query ? ' ('+counts[name]+')' : '';
  });
  const total=counts[active], start=page*size, pages=Math.ceil(total/size);
  const range=total ? ' · '+(start+1)+'–'+Math.min(start+size,total)+' / '+total : '';
  const label=escHtml(query)+(hits.trad!==query ? ' → '+escHtml(hits.trad) : '');
  status.innerHTML = query ? both('Results for “'+label+'”','「'+label+'」查詢結果')+range :
    both('Featured entries','精選字詞')+range;
  nav.hidden=pages<2;
  $('#page-number').value=(page+1)+' / '+pages;
  $('#prev-page').disabled=page===0;
  $('#next-page').disabled=page+1>=pages;
  const [a,b]=offsets(start), [c,d]=offsets(start+size);
  const chars=hits.chars.slice(a,c).map(character).join('');
  const vocab=hits.vocab.slice(b,d).map(vocabulary).join('');
  grid.innerHTML = total ? (hits.vocabFirst ? vocab+chars : chars+vocab) :
    '<p class="d-empty">'+both('No matches here. Try All, a single character, a concept or an English keyword.',
      '這一類查無結果。可切回「全部」，或試查單字、現代詞義和英文關鍵字。')+'</p>';
}
function search(write, tab=active) {
  clearTimeout(timer);
  const raw = input.value.trim();
  if (write) {
    const url = new URL(location.href);
    if (raw) url.searchParams.set('q',raw); else url.searchParams.delete('q');
    try { history.replaceState(history.state,'',url); } catch {}
  }
  if (query===raw && tab===active) return;
  if (query!==raw) hits=find(raw);
  query=raw; active=tab; page=0;
  render();
}

// Limit retained, parsed evidence. Share concurrent requests and never cache failures.
const cache = new Map(), pending = new Map();
function shard(id) {
  if (cache.has(id)) {
    const data=cache.get(id);
    cache.delete(id); cache.set(id,data);
    return Promise.resolve(data);
  }
  if (!pending.has(id)) {
    const load=fetch('evidence/'+id+'.json')
      .then(r => { if (!r.ok) throw Error(String(r.status)); return r.json(); })
      .then(data => {
        cache.set(id,data);
        if (cache.size>3) cache.delete(cache.keys().next().value);
        return data;
      }).finally(() => pending.delete(id));
    pending.set(id,load);
  }
  return pending.get(id);
}
async function toggleEvidence(button) {
  const open = button.getAttribute('aria-expanded')==='true';
  button.setAttribute('aria-expanded',String(!open));
  if (open) { button.nextElementSibling.remove(); return; }
  const {han,sp}=button.dataset;
  const panel=document.createElement('div');
  panel.className='d-ev-panel';
  panel.setAttribute('role','status');
  panel.innerHTML=both('Loading…','載入中…');
  button.after(panel);
  try {
    const data=await shard((han.codePointAt(0)&15).toString(16));
    if (!panel.isConnected) return;
    const rec=data[han+'|'+sp];
    if (!rec) throw Error('Missing reading');
    const {mc,md,t:tier,n:note,g:glyph}=rec;
    let seen=false;
    const shared=CHARS.some(c => {
      if (c[0]!==han || c[2]!==sp) return false;
      if (seen) return true;
      seen=true;
      return false;
    });
    let tierBadge = '';
    if (tier === 'rich') {
      tierBadge = '<span class="d-ev-pill"><span class="en">Attested Notes</span><span class="zh">實據考訂</span></span>';
    } else if (tier === 'rule') {
      tierBadge = '<span class="d-ev-pill tier-rule"><span class="en">Rule-Derived</span><span class="zh">常規音變推導</span></span>';
    } else {
      tierBadge = '<span class="d-ev-pill tier-mc"><span class="en">MC Reference</span><span class="zh">中古地位對照</span></span>';
    }

    const rows = [];
    const mismatch = mc && mc !== button.dataset.mc;
    if (mismatch || shared) {
      rows.push('<div class="d-ev-row caution">'+
        both('This reading (MC) · ','本讀項中古地位 · ')+escHtml(button.dataset.mc)+
        '<br>'+both('The following shard notes use the character + spelling key.','下列分片註記依「字＋拼寫」查得。')+
        (shared ? both(' Multiple readings share this key.','多個讀項共用此鍵。') : '')+'</div>');
    }
    if (mc || md) {
      rows.push(
        `<div class="d-ev-row">${tierBadge}<span class="d-ev-lbl"><span class="en">Shard · Guangyun / MC:</span><span class="zh">分片 · 廣韻／中古地位：</span></span>` +
        `${escHtml(mc || '—')}${md ? ` · <span class="en">Regular reflex:</span><span class="zh">常規今音推導：</span> <code>${escHtml(md)}</code>` : ''}</div>`
      );
    }
    if (note) {
      rows.push(
        `<div class="d-ev-row"><span class="d-ev-lbl"><span class="en">Philological Evidence:</span><span class="zh">先秦語料與音韻考據：</span></span>${escHtml(note)}</div>`
      );
    } else if (tier === 'rule') {
      rows.push(
        `<div class="d-ev-row"><span class="en">Derived systematically from phonetic-series and Middle Chinese phonological correspondences under the frozen v1.6.1 rule set.</span><span class="zh">依凍結 v1.6.1 音韻規則、先秦諧聲系列與中古地位系統推導。</span></div>`
      );
    }
    if (glyph) {
      rows.push(
        `<div class="d-ev-row"><span class="d-ev-lbl"><span class="en">Early Glyph &amp; Paleography:</span><span class="zh">古文字形與初文：</span></span>${escHtml(glyph)}</div>`
      );
    }
    rows.push(
      `<div class="d-ev-foot"><span class="en">Evidence hierarchy: pre-Qin rhymes &amp; excavated texts &gt; early glosses &gt; Middle Chinese rhyme books. </span><span class="zh">取證層級：先秦押韻與出土簡帛 &gt; 漢魏音注 &gt; 中古韻書。</span><a href="${window.ngraaxPath('column-04.html')}"><span class="en">Read methodology →</span><span class="zh">檢視方法論專欄 →</span></a></div>`
    );

    panel.innerHTML = rows.join('');

  } catch {
    if (panel.isConnected) panel.innerHTML=both('Evidence unavailable. Close and reopen to retry.','未能載入考據，請收合再展開以重試。');
  }
}
if (!CHARS.length || !VOCAB.length) {
  status.innerHTML=both('Dictionary data unavailable. Reload to retry.','未能載入辭典資料，請重新整理。');
  return;
}
function schedule() {
  clearTimeout(timer);
  if (!composing) timer=setTimeout(()=>search(false),90);
}
input.addEventListener('compositionstart',()=>{ composing=true; clearTimeout(timer); });
input.addEventListener('compositionend',()=>{ composing=false; schedule(); });
input.addEventListener('input',e=>{ if (!e.isComposing) schedule(); });
input.form.addEventListener('submit',e=>{ e.preventDefault(); if (!composing) search(true); });
document.querySelector('.quick-chips').addEventListener('click',e=>{
  const btn=e.target.closest('[data-query]');
  if (btn) { input.value=btn.dataset.query; search(true,'all'); }
});
tabs.forEach(el=>el.addEventListener('click',()=>search(false,el.id.slice(4))));
function showStart() {
  grid.focus({preventScroll:true});
  $('.dict-tabs').scrollIntoView({block:'start'});
}
nav.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if (!btn || btn.disabled) return;
  page += btn.id==='prev-page' ? -1 : 1;
  render(); showStart();
});
grid.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if (!btn) return;
  if (btn.matches('.d-ev-btn')) toggleEvidence(btn);
  if (btn.matches('.d-char-link')) {
    input.value=btn.textContent;
    search(true,'chars'); showStart();
  }
});
input.value=new URLSearchParams(location.search).get('q') || '';
search(false);
})();
