(() => {
'use strict';
const $=selector=>document.querySelector(selector);
const $$=selector=>Array.from(document.querySelectorAll(selector));
const root=document.documentElement;
const data=JSON.parse($('#m03-data').textContent);
$('#m03-data').remove();
const {stats,vowels,onset_groups:groups,presyllables:minor,codas,derivations:pairs,
       cheatsheet:rules,readings,quiz}=data;
const n=x=>x.toLocaleString('en-US');
const pad=x=>String(x).padStart(2,'0');
const get=k=>{try{return localStorage.getItem('ngraax.learn.'+k)}catch{return null}};
const set=(k,v)=>{try{localStorage.setItem('ngraax.learn.'+k,v)}catch{}};
let lang=root.dataset.lang || 'en';
let level=get('level')||'both';
if(!['beginner','both','scholar'].includes(level))level='both';
let vowel=0,family=0,prefix=-1,coda='all',cat='all',piece=0,letter=0;
let step=0,answers=[],flipped=pairs.map(()=>false);
const t=(en,zh)=>lang==='en'?en:zh;
const pick=(obj,key='')=>obj[key?key+'_'+lang:lang];
const paint=(id,html)=>{$('#'+id).innerHTML=html};
const rich=s=>s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const spell=s=>`<span class="pin">${s}</span>`;
const phon=s=>`<span class="ipa">[${s}]</span>`;
const han=s=>`<span class="han" lang="zh-Hant">${s}</span>`;
const tab=(key,id,label,selected,extra='')=>`<button data-${key}="${id}" aria-pressed="${selected}" ${extra}>${label}</button>`;
const mark=(selector,key,current)=>$$(selector).forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===String(current)));
const pct=(x,total)=>(x/total*100).toFixed(4)+'%';
const bars=(x,total)=>`<span class="track"><i style="width:${pct(x,total)}"></i></span>`;
const hook=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6M21 13A9 9 0 0 1 5 18l-2-3m0 6v-6h6"/></svg>`;
const layered=(beg,sch)=>`<div class="lessons">
  <div class="layer-beg lesson"><span class="label">${t('Speaking tip','發音口訣')}</span><p>${rich(beg)}</p></div>
  <div class="layer-sch lesson"><span class="label">${t('Phonology','專業音韻')}</span><p>${rich(sch)}</p></div>
</div>`;
const tile=o=>`<div class="tile">${han(o.ch)}<div>${spell(o.pin)} ${phon(o.ipa)}<small>${pick(o)}</small></div></div>`;
const menu=[
  ['vowels','Vowels','元音','Six pure vowels','六大純元音'],
  ['onsets','Onsets','聲母','Five onset families','五組聲母'],
  ['presyllables','Presyllables','次音節','The unstressed half-beat','前置次音節'],
  ['codas','Codas','韻尾','Codas without tones','無聲調的韻尾'],
  ['lab','-s Lab','派生','The -s laboratory','後綴 -s 與構詞'],
  ['course','Unit 1','課程'],
  ['readings','Readings','精讀','Reference & readings','拼寫速查與精讀'],
  ['quiz','Quiz','測驗','Pronunciation quiz','發音自測']
];
const sections=menu.map(([id])=>$('#'+id));
function headings(){
  $('.levels').setAttribute('aria-label',t('Reading depth','閱讀深度'));
  $('.chapters').setAttribute('aria-label',t('Chapters','章節'));
  $('.chapters').innerHTML=menu.map(([id,en,zh,h,z],i)=>{
    const isQuiz=id==='quiz',num=pad(i+1);
    if(id!=='course') sections[i].querySelector('.heading').innerHTML=`<span class="no">${isQuiz?'Q':num}</span>
      <h2>${t(h,z)}</h2><span class="alt-title" lang="${t('zh-Hant','en')}">${t(z,h)}</span>`;
    return `<a href="#${id}" aria-label="${isQuiz?'':num+' '}${t(en,zh)}">
      ${isQuiz?'':'<b>'+num+'</b>'}<span>${t(en,zh)}</span></a>`;
  }).join('');
  mark('[data-depth]','depth',level);
  updateChapter();
}

// The chart is keyed by the six data positions. Each node remains focusable after selection.
function drawMap(){
  const x=v=>v.x*4.23+12,y=v=>v.y*2.92+1;
  const [a,e,i,o,u,mid]=vowels;
  const pt=v=>x(v)+','+y(v);
  const edge=(a,b)=>`<path d="M${pt(a)} L${pt(b)}"/>`;
  const corner={x:o.x+(o.x-u.x)*(a.y-o.y)/(o.y-u.y),y:a.y};
  const label=(x,y,s,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
  $('#chart').setAttribute('aria-label',t('Vowel chart. Select a spelling.','元音舌位圖，點選拼寫。'));
  paint('chart',`<g class="gridlines">
     <path class="outline" d="M${pt(i)} L${pt(u)} L${pt(corner)} L${pt(a)} L${pt(e)} Z"/>
     <g stroke-dasharray="4 5">${edge(e,o)}${edge({x:mid.x-5,y:i.y},{x:(a.x+corner.x)/2,y:a.y})}
     ${[0,1].map(j=>{const [l,r,b,d]=j?[e,o,a,corner]:[i,u,e,o];
       return edge({x:(l.x+b.x)/2,y:(l.y+b.y)/2},{x:(r.x+d.x)/2,y:(r.y+d.y)/2})}).join('')}</g></g>
     <g class="axis">${[i,mid,u].map((v,j)=>label(x(v),13,t(['Front','Central','Back'],['前','央','後'])[j])).join('')}
     ${[i,e,a].map((v,j)=>label(9,y(v)+4,t(['High','Mid','Low'],['高','中','低'])[j],'start')).join('')}</g>
     ${vowels.map((v,k)=>`<g role="button" tabindex="0" data-vowel="${k}" aria-pressed="${vowel===k}" aria-label="${v.id} · ${pick(v,'title')}" transform="translate(${pt(v)})">
       <circle r="30" fill="transparent"/><circle class="ring" r="23"/><circle class="dot" r="19"/>
       ${label(0,7,v.id)}</g>`).join('')}`);
  paint('schwa',`<button data-action="schwa">${spell(mid.id)} ${phon(mid.b_ipa)} <span>${t('Relax your tongue as in <em>about</em>. Avoid i and ü.','舌頭放鬆，讀央元音，別讀成 i 或 ü。')}</span> ↗</button>`);
  const max=Math.max(...vowels.map(v=>v.a_rows+v.b_rows));
  paint('vowel-counts',`<div class="lineup caption">${t('Pure vowel readings','單元音讀項分佈')}<small class="key"><i></i>${t('B · Short','B 類短音')} <i></i>${t('A · Long','A 類長音')}</small></div>
    <div class="plots">${vowels.map(v=>`<div><span>${spell(v.b_sp)} ${n(v.b_rows)}</span><span>${spell(v.a_sp)} ${n(v.a_rows)}</span>
     <div class="track"><i style="width:${pct(v.b_rows,max)}"></i><i style="width:${pct(v.a_rows,max)}"></i></div></div>`).join('')}</div>`);
  showVowel();
}
function showVowel(){
  mark('[data-vowel]','vowel',vowel);
  const v=vowels[vowel];
  const column=(k,desc)=>`<div class="vcol"><span class="label">${desc}</span> ${spell(v[k+'_sp'])} ${phon(v[k+'_ipa'])}</div>`;
  paint('vowel-info',`<h3>${pick(v,'title')}</h3>
    <div class="vcontrast">${column('b',t('B · Short','B 類短音'))}${column('a',t('A · Long','A 類長音'))}</div>
    ${layered(pick(v,'beg'),pick(v,'sch'))}
    <div class="twins">${v.pairs.map(p=>tile(p.b)+tile(p.a)).join('')}</div>`);
}
function onsets(){
  paint('families',groups.map((g,i)=>tab('family',i,pick(g,'label'),i===family)).join(''));
  familyInfo();
}
function familyInfo(){
  mark('[data-family]','family',family);
  const g=groups[family];
  const stops=g.triplets?`<div class="triplets">
    <div class="trio labels"><span></span>${t(['Plain','Aspirated','Voiced'],['不送氣清音','送氣清音','全濁音']).map(l=>`<b>${l}</b>`).join('')}</div>
    ${g.triplets.map(r=>`<div class="trio"><div class="series">${r.series}</div>${r.items.map(tile).join('')}</div>`).join('')}</div>`:
    `<div class="tiles">${g.items.map(tile).join('')}</div>`;
  paint('onset-info',layered(pick(g,'beg'),pick(g,'sch'))+
    `<div class="caption">${pick(g,'count_note')}</div>`+stops);
}

function prefixes(){
  const total=stats.presyllable_rows;
  paint('minor-intro',layered(
    t("Give the part before the dot a light half-beat, like the start of a quick <em>t’morrow</em> or a Khmer minor syllable. Glide straight into the main syllable.",
      '點號前只給極輕的半拍，像英語快讀 <em>t’morrow</em> 的開頭，或高棉語的弱音節。順勢滑入主音節，點號處不停頓。'),
    t(`Revision 7 retains ${total} readings in this frozen, conservative layer. The dot marks the boundary. Select a segment to inspect its share and the attested examples below.`,
      `修訂版 7 固定保留 ${total} 行前置次音節，構成保守層次。點號標記與主音節的分界。點選比例條可查各類行數及核驗例字。`)));
  paint('proportions',minor.map((p,i)=>tab('prefix',i,'',i===prefix,`title="${p.sp} ${p.count}" aria-label="${p.sp} ${p.count}" style="width:${pct(p.count,total)};--i:${i}"`)).join(''));
  paint('overview',tab('prefix',-1,`${t('All','全部')} <b>${total}</b>`,prefix===-1));
  paint('prefixes',minor.map((p,i)=>tab('prefix',i,`${p.sp} <b>${p.count}</b>`,prefix===i)).join(''));
  showPrefix();
}
function showPrefix(){
  mark('[data-prefix]','prefix',prefix);
  $('#proportions').classList.toggle('filter',prefix!==-1);
  const list=prefix===-1?minor:[minor[prefix]];
  const total=list.reduce((a,p)=>a+p.count,0);
  const count=list.reduce((a,p)=>a+p.examples.length,0);
  paint('prefix-result',`<div class="caption" role="status">${t(`${total} readings · ${count} selected examples`,`共 ${total} 行 · 選列 ${count} 個例字`)}</div>
    <div class="minor-rows">${list.map(p=>`<div class="minor-row"><div>${spell(p.sp)} ${phon(p.ipa)} <small>${(p.count/stats.presyllable_rows*100).toFixed(1)+'%'}</small><p>${pick(p,'role')}</p></div>
      <div>${p.examples.map(tile).join('')}</div></div>`).join('')}</div>`);
}
const classes={all:['All','全部'],smooth:['Smooth','平聲韻尾'],rising:['Rising','上聲韻尾'],departing:['Departing','去聲 -s 組'],entering:['Entering','入聲塞尾']};
const findCodas=k=>codas.filter(c=>k==='all'||c.group===k);
const sum=items=>items.reduce((s,c)=>s+c.count,0);
function endings(){
  paint('coda-intro',layered(
    t('Keep the pitch steady and listen to the ending. Let the air flow, rub gently, or stop it with your lips or tongue. The four names below label families of endings.',
      '先把音高放平，留意最後怎麼收口。有的讓氣流延續，有的帶出輕擦，有的用唇舌截住。下面的平、上、去、入用來給韻尾分組。'),
    t(`Ngraax models Zhou speech without lexical tone. The ${codas.length} endings below partition all ${n(stats.total_rows)} readings. Bar lengths use the same scale across all four groups.`,
      `雅言以無詞彙聲調的模式擬讀周代通語。全表 ${n(stats.total_rows)} 個讀項依收尾方式分為 ${codas.length} 種，四組長條均按同一尺度繪製。`)));
  paint('coda-types',Object.keys(classes).map(k=>tab('coda',k,`${t(...classes[k])} <small>(${n(sum(findCodas(k)))})</small>`,k===coda)).join(''));
  showEndings();
  const fr=findCodas('rising');
  const subtotal=(list,total,title)=>`<div><span class="label">${title}</span><strong>${total}</strong>
    <p>${list.map(c=>`<span>-${c.ipa} <b>${n(c.count)}</b></span>`).join('')}</p></div>`;
  paint('rising',`<div class="caption">${t('Two ways to close a rising syllable','上聲的兩種收尾方式')}</div><div class="rising-counts">
    ${subtotal(fr.slice(0,2),stats.rising_fricative_rows,t('Open · fricatives','開尾 · 擦音'))}
    ${subtotal(fr.slice(2),stats.rising_poststop_rows,t('Post-stopped sonorants','鼻流尾 · 後塞響音'))}</div>
    <p class="layer-sch">${t('The two open endings share a spelling. After a sonorant the mouth closes at its place of articulation. A uniform *-ʔ would replace these distinct gestures with a glottal catch throughout connected speech.',
      '開尾的兩種擦音共用一種拼寫。鼻音、流音後則在原發音部位短暫閉塞。若統一擬讀為 *-ʔ，這些收口部位的差異就會消失，連讀時也會頻繁出現喉塞。')}
    <a href="${window.ngraaxPath('columns.html')}" class="under">${t('Column 01 · Rising tone','專欄 01 · 上聲韻尾')}</a></p>`);
  paint('ending-examples',data.coda_examples.map(tile).join(''));
}
function showEndings(){
  mark('[data-coda]','coda',coda);
  const max=Math.max(...codas.map(c=>c.count));
  paint('coda-list',Object.keys(classes).filter(k=>k!=='all'&&(coda==='all'||coda===k)).map(k=>`<div class="cgroup ${k}"><div class="caption">${t(...classes[k])} · ${n(sum(findCodas(k)))}</div>
    ${findCodas(k).map(c=>`<div class="crow">${spell(c.sp)}${phon(c.ipa)}<small>${pick(c)}</small>${bars(c.count,max)}<b>${n(c.count)}</b></div>`).join('')}</div>`).join(''));
}

function lab(){
  const face=(p,d)=>`<span class="face"><span class="lineup"><span class="label">${pick(p,'cat')}</span>${hook}</span>
    ${han(d.ch)} <span>${spell(d.pin)} ${phon(d.ipa)}</span><strong>${pick(d)}</strong>
    <span class="tip">${d===p.base?spell(p.base.pin)+' → '+spell(p.derived.pin):pick(p,'tip')}</span></span>`;
  paint('deck',pairs.map((p,i)=>`<button data-card="${i}" aria-pressed="${flipped[i]}">${face(p,p.base)}${face(p,p.derived)}</button>`).join(''));
  updateDeck();
}
function updateDeck(){
  $$('[data-card]').forEach((card,i)=>{
    card.setAttribute('aria-pressed',flipped[i]);
    [...card.children].forEach((face,j)=>face.setAttribute('aria-hidden',!!j!==flipped[i]));
  });
  paint('turn-all',hook+(flipped.every(Boolean)?t('Show all stems','全部翻回詞幹'):t('Flip all to -s','全部翻至派生詞')));
}
const categories={all:['All','全部'],vowel:['Vowels','元音'],onset:['Onsets','聲母'],presyl:['Presyllables','次音節'],coda:['Codas','韻尾']};
function reference(){
  const label=t('Search spelling, IPA or cue','搜尋拼寫、音標或提示');
  $('#lookup').placeholder=label;
  $('#lookup').setAttribute('aria-label',label);
  $('.scrolltable').setAttribute('aria-label',t('All spelling rules','完整拼寫規則'));
  paint('cats',Object.keys(categories).map(k=>tab('cat',k,t(...categories[k]),cat===k)).join(''));
  showRules();
}
function showRules(){
  mark('[data-cat]','cat',cat);
  const normal=s=>s.normalize('NFC').toLowerCase().replace(/[\s[\]]/g,'');
  const q=normal($('#lookup').value);
  const matches=rules.filter(r=>(cat==='all'||cat===r.cat)&&[r.sp,r.ipa,r.cue_en,r.cue_zh].some(v=>normal(v).includes(q)));
  paint('hits',t(`${matches.length} / ${rules.length} rules`,`${matches.length} / ${rules.length} 條`));
  paint('rules',`<thead><tr><th>${t('Spelling','拼寫')}</th><th>IPA</th><th>${t('Reading cue','發音要點')}</th></tr></thead><tbody>`+
   (matches.map(r=>`<tr><td>${spell(r.sp)}</td><td>${phon(r.ipa)}</td><td>${pick(r,'cue')}</td></tr>`).join('')||
    `<tr><td colspan="3">${t('No matching rules.','沒有符合的規則。')} <button class="under" data-action="clear">${t('Reset search','重設搜尋')}</button></td></tr>`)+'</tbody>');
  $('.scrolltable').scrollTop=0;
}
function reader(){
  paint('source-tabs',readings.map((r,i)=>tab('piece',i,han(r.title_zh),piece===i,`title="${pick(r,'title')}"`)).join(''));
  showPiece();
}
function showPiece(){
  mark('[data-piece]','piece',piece);
  $('#manual').hidden=true;
  const r=readings[piece];
  const lines=[[]];
  r.tokens.forEach((tok,i)=>{
    if(tok.punct) {
      lines[lines.length-1].push(`<span class="punct">${tok.punct}</span>`);
      lines.push([]);
    }else{
      lines[lines.length-1].push(tab('letter',i,han(tok.ch)+spell(tok.pin)+phon(tok.ipa),letter===i));
    }
  });
  paint('reading',`<div class="caption">${pick(r,'source')}</div>
    <div class="verse">${lines.map(line=>`<div class="clause">${line.join('')}</div>`).join('')}</div>
    <p>${pick(r,'trans')}</p><small>${t('Select a character for its reading in this line.','點選漢字，查看它在這一句的讀音和用法。')}</small>`);
  showLetter();
}
function showLetter(){
  mark('[data-letter]','letter',letter);
  const item=readings[piece].tokens[letter];
  // A token with no editorial note can still be linked to its matching rule.
  const rule=rules.find(r=>r.cat==='coda'&&r.sp==='-'+item.pin.slice(-1)&&r.ipa.split(' / ').includes(item.ipa.slice(-1)));
  const note=pick(item,'note')||(rule?pick(rule,'cue'):'');
  paint('gloss',tile(item)+`<p>${note}</p>`);
}
let hideToast;
function toast(message){
  clearTimeout(hideToast);
  $('#toast').textContent=message;
  hideToast=setTimeout(()=>$('#toast').textContent='',2600);
}
async function copyReading(){
  const {tokens}=readings[piece];
  const line=key=>tokens.map(o=>o.punct||o[key]).join(' ').replace(/ ，/g,'，');
  const text=[tokens.map(o=>o.punct||o.ch).join(''),line('pin'),'['+line('ipa')+']'].join('\n');
  const field=$('#manual'),prev=document.activeElement;
  field.hidden=true;
  try{
    await navigator.clipboard.writeText(text);
  }catch{
    field.value=text;field.hidden=false;
    field.classList.add('ghost');field.focus({preventScroll:true});field.select();field.setSelectionRange(0,text.length);
    let ok=false;
    try{ok=document.execCommand('copy')}catch{}
    field.classList.remove('ghost');
    if(!ok){
      field.setAttribute('aria-label',t('Select and copy','選取並複製'));
      field.scrollIntoView({block:'nearest'});
      field.select();toast(t('Select the text below and copy.','請選取下方整句文字複製。'));return;
    }
    field.hidden=true;prev.focus({preventScroll:true});
  }
  toast(t('Copied the line, spelling and IPA.','已複製原句、拼寫與國際音標。'));
}

function question(){
  const q=quiz[step],total=quiz.length;
  if(!q){
    const score=answers.filter((ans,i)=>ans===quiz[i].ans).length;
    const remark=score===total?t('Every answer correct. Try a full verse from memory.','全部答對了。試著不看標音，讀完一句詩。'):
      score>=total*.625?t('You have the main contrasts. Revisit the items below.','主要對立已經掌握了。再回看下面幾處。'):
      t('Practise one contrast at a time. Start with the first link below.','每次練一組對比，先從下方第一項開始。');
    const targets=['vowels','vowels','onsets','onsets','presyllables','codas','lab','reader'];
    const missed=answers.map((a,i)=>a===quiz[i].ans?'':`<a class="under" href="#${targets[i]}">${pad(i+1)} · ${pick(quiz[i],'q')}</a>`).join('');
    paint('question',`<div class="summary" tabindex="-1"><span class="label">${t('Your score','本次得分')}</span>
      <h3>${score} / ${total}</h3><p>${remark}</p><div>${missed||`<a class="under" href="#reader">${t('Read the classics','回到精讀')}</a>`}</div>
      <button class="action" data-action="restart">${hook}${t('Restart','再測一次')}</button></div>`);
    return;
  }
  const locked=answers.length>step;
  const correct=answers[step]===q.ans;
  paint('question',`<div class="lineup"><span class="label">${t('Question','題目')} ${step+1} / ${total}</span>${bars(step+1,total)}</div>
    <h3 tabindex="-1">${pick(q,'q')}</h3>
    <div class="options">${pick(q,'opts').map((opt,i)=>{
      const yes=locked&&q.ans===i,no=locked&&i===answers[step]&&!correct;
      return `<button data-opt="${i}" ${locked?'disabled':''} class="${yes?'yes':no?'no':''}"><b>${yes?'✓':no?'×':String.fromCharCode(65+i)}</b>${opt}</button>`;
    }).join('')}</div>
    <div id="feedback" role="status" tabindex="-1">${locked?`<strong>${correct?t('Correct','答對了'):t('Review the marked answer','請看打勾的正解')}</strong> ${pick(q,'exp')}`:''}</div>
    <button class="action" data-action="next" ${locked?'':'disabled'}>${step===total-1?t('See score','查看得分'):t('Next','下一題')} →</button>`);
}
$('#appendix').addEventListener('toggle',()=>{if($('#appendix').open) stages()});
function more(){
  const titles=[
    ['dictionary.html',t('Dictionary','字表辭典'),t(`Look up ${n(stats.unique_chars)} characters`,`查閱 ${n(stats.unique_chars)} 字的讀音`)],
    ['classics/index.html',t('Classics','古詩文'),t('Read 36 annotated texts','選讀 36 篇逐字注音經典')],
    ['ime.html',t('Input method','雅言輸入法'),t('Install the Rime keyboard','安裝 Rime 輸入方案')],
    ['columns.html',t('Columns','專欄'),t('Read the Ngraax column','閱讀雅言專欄文章')]
  ];
  paint('continue',titles.map(([url,title,desc])=>`<a href="${window.ngraaxPath(url)}"><span>${title}</span><small>${desc}</small></a>`).join(''));
  if ($('#appendix').open) stages();
}
function stages(){
  paint('stages',`<thead><tr><th>${t('Reference','例字')}</th><th>1 →</th><th>2 →</th><th>3</th></tr></thead>
    <tbody>${data.evolution_appendix.map(r=>`<tr><th>${han(r.base.ch)}<small>${pick(r,'rule')}</small></th>
    ${[r.s1,r.s2,r.s3].map(value=>`<td>${value.replace(' [','<br>[')}</td>`).join('')}</tr>`).join('')}</tbody>`);
}

let ticking=false;
function updateChapter(){
  const limit=$('#dock').offsetHeight+$('#ng-nav').offsetHeight+Math.min(innerHeight*.18,125);
  let visible=0;
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=limit) visible=i});
  const chapters=$('.chapters');
  const active=chapters.children[visible];
  if (active && !active.hasAttribute('aria-current')) {
    chapters.querySelector('[aria-current]')?.removeAttribute('aria-current');
    active.setAttribute('aria-current','location');
    if (active.offsetLeft < chapters.scrollLeft || active.offsetLeft+active.offsetWidth > chapters.scrollLeft+chapters.clientWidth)
      chapters.scrollLeft=active.offsetLeft-(chapters.clientWidth-active.offsetWidth)/2;
  }
  ticking=false;
}
function queueChapter(){
  if(!ticking){ticking=true;requestAnimationFrame(updateChapter)}
}
function render(){
  
  root.dataset.level=level;
  headings();drawMap();onsets();prefixes();endings();lab();reference();reader();question();more();
  queueChapter();
}
// Preserve the reading position when the preceding layers grow or collapse.
function holdPosition(fn){
  const nodes='main section, #reader, #vowel-counts, #onset-info, #prefix-result, #rising, #deck, .scrolltable, #gloss, aside, details, footer';
  const threshold=$('#dock').offsetHeight+$('#ng-nav').offsetHeight+35;
  const positions=$$(nodes).map(el=>el.offsetHeight?el.getBoundingClientRect().top:Infinity);
  const table=$('.scrolltable'),scroll=table.scrollTop;
  const before=root.style.scrollBehavior;
  root.style.scrollBehavior='auto';
  fn();
  table.scrollTop=scroll;
  const after=$$(nodes);
  for(let i=positions.length-1;i>=0;i--){
    if(positions[i]<threshold&&after[i]?.offsetHeight){
      window.scrollBy(0,after[i].getBoundingClientRect().top-positions[i]);
      break;
    }
  }
  root.style.scrollBehavior=before;
  queueChapter();
}
window.addEventListener('ngraax:lang',({detail})=>{
  if (lang===detail.lang) return;
  lang=detail.lang;
  holdPosition(render);
});
function focusQuestion(){
  const el=$('#question [tabindex="-1"]');
  el.focus({preventScroll:true});
  if(el.getBoundingClientRect().top<$('#dock').offsetHeight+$('#ng-nav').offsetHeight||el.getBoundingClientRect().top>innerHeight*.6)
    $('#question').scrollIntoView({block:'start'});
}
$('#lookup').addEventListener('input',showRules);
$('#chart').addEventListener('keydown',ev=>{
  if(ev.target.hasAttribute('data-vowel')&&['Enter',' '].includes(ev.key)){
    ev.preventDefault();vowel=Number(ev.target.dataset.vowel);showVowel();
  }
});
document.addEventListener('click',ev=>{
  const el=ev.target.closest('button,[data-vowel],#verse');
  if(!el||el.disabled)return;
  const d=el.dataset;
  if(el.id==='verse'){
    piece=readings.findIndex(r=>r.id==='guanju');letter=0;showPiece();return;
  }
  if(d.depth){
    holdPosition(()=>{level=d.depth;root.dataset.level=level;set('level',level);mark('[data-depth]','depth',level)});
  }else if(d.vowel!=null){vowel=+d.vowel;showVowel()}
  else if(d.family!=null){family=+d.family;familyInfo()}
  else if(d.prefix!=null){prefix=+d.prefix;showPrefix()}
  else if(d.coda){coda=d.coda;showEndings()}
  else if(d.card!=null){flipped[+d.card]=!flipped[+d.card];updateDeck()}
  else if(d.cat){cat=d.cat;showRules()}
  else if(d.piece!=null){piece=+d.piece;letter=0;showPiece()}
  else if(d.letter!=null){letter=+d.letter;showLetter()}
  else if(d.opt!=null&&answers.length===step&&step<quiz.length){
    answers.push(+d.opt);question();
    $('#feedback').focus({preventScroll:true});
    $('[data-action="next"]').scrollIntoView({block:'nearest'});
  }else switch(d.action){
    case 'schwa':vowel=vowels.findIndex(v=>v.id==='y');showVowel();break;
    case 'all':flipped.fill(!flipped.every(Boolean));updateDeck();break;
    case 'clear':$('#lookup').value='';cat='all';showRules();$('#lookup').focus();break;
    case 'copy':copyReading();break;
    case 'next':if(answers.length>step){step++;question();focusQuestion()}break;
    case 'restart':step=0;answers=[];question();focusQuestion();break;
  }
});
render();
if ('ResizeObserver' in window) {
  const observer=new ResizeObserver(entries=>{
    const height=Math.ceil(entries[0].target.getBoundingClientRect().height);
    root.style.setProperty('--dock-size',height+'px');
    queueChapter();
  });
  observer.observe($('#dock'));
}
window.addEventListener('scroll',queueChapter,{passive:true});
window.addEventListener('resize',queueChapter);
window.addEventListener('load',queueChapter);
})();
