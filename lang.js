(function() {
  const ZH_TEXT = {"Living Old Chinese": "活態上古漢語復興", "Home": "首頁", "Dictionary": "辭典", "Evolution": "演變", "Papers": "專論", "Learn": "入門", "IME": "輸入法", "’Phags-pa": "八思巴文", "Spoken Pre-Qin & Han Chinese · Diachronic Revival": "先秦兩漢口語 · 歷時復興系統", "Quick Dictionary Lookup · 6,000+ Readings & 1,800+ Words": "快速辭典查詢 · 6,000+ 讀音與 1,800+ 古今詞彙", "Search →": "查詢 →", "Try:": "試查：", "Explore the Sound Engine": "體驗三軌演變引擎", "View Evolution Matrix →": "查看歷時演變矩陣 →", "OLD CHINESE → TODAY": "上古音 → 現代", "Early · c. 10th–8th c. BCE": "早期 · 約前10–8世紀", "Middle · c. 8th–3rd c. BCE": "中期 · 約前8–3世紀", "Late · c. 2nd c. BCE–2nd c. CE": "晚期 · 約前2–後2世紀", "601 CE · Qieyun Middle Chinese": "601年 · 《切韻》中古音", "Today · Modern Mandarin": "現代 · 普通話／國語", "Audited Readings (5,000+ Characters)": "實證稽核讀音（5,000+ 獨立字）", "Empirical Derivation Accuracy to Qieyun": "推導至《切韻》實證準確率", "Pure Clusters, Minor Syllables & Codas": "零聲調 · 純複輔音、次音節與韻尾", "c. 10th c. BCE → c. 2nd c. CE Continuous": "約前10世紀 → 後2世紀連續演變", "Interactive 3-Stage Sound Engine": "互動三階段音變引擎", "An Evolution Engine — Never Skipping the Middle Step": "連續演變引擎——絕不跳過中間過渡階段", "Early": "早期", "Middle": "中期", "Late": "晚期", "c. 10th–8th c. BCE": "約前10–8世紀", "c. 8th–3rd c. BCE": "約前8–3世紀", "c. 2nd c. BCE–2nd c. CE": "約前2–後2世紀", "Custom Mix": "自訂組合", "Reset to Era Default": "恢復時期預設", "01 · Full Database": "01 · 全庫檢索", "Interactive Dictionary": "互動全庫辭典", "Open Dictionary →": "開啟辭典 →", "03 · Monographs": "03 · 音系專論", "Working Papers (20)": "第一性原理專論（20 篇）", "Read Working Papers →": "閱讀全部專論 →", "Full Lexical & Phonological Database": "全量字彙與歷時音系資料庫", "Search": "搜尋", "Examples:": "範例：", "All": "全部", "Characters": "單字", "Vocabulary": "詞彙", "Ngraax Working Papers · First-Principles Monographs": "雅言工作論文 · 第一性原理音系專論", "All (20)": "全部（20 篇）", "Codas & Tonogenesis": "韻尾與聲調起源", "A/B & Vowels": "A/B 類與元音", "Onsets & Clusters": "聲母與複輔音", "Methodology & Audits": "方法論與稽核", "Expand / Collapse All": "全部展開／收合", "The Three-Stage Onset Evolution Matrix": "三階段聲母連續演變矩陣", "How A-Class RTR Creates Divisions I–IV & Codas Create Four Tones": "A 類咽化如何催生中古四等、韻尾如何催生平上去入四聲", "First-Principles Monograph Archive": "第一性原理專論檔案庫", "Want the Deep-Dive Proof Behind Every Phonological Choice?": "想看雅言每一個音系抉擇背後的實證數據與論文級推導？", "Read All 20 Working Papers →": "閱讀全部 20 篇音系專論 →", "Five Core Modules": "五大核心入門模組", "6 Pure Vowels & A/B Length": "一、六大純元音與 A/B 類長短對立", "Voicing, Laterals & Presyllables": "二、全濁聲母、清邊音與次音節前冠", "A World Without Tones": "三、零聲調的世界：口腔韻尾與形態變化", "Pre-Qin Grammar: Copulas & Cases": "四、先秦語法：判斷句與人稱格位", "Questions, Inversion & Graded Readings": "五、疑問倒裝與分級經典選讀", "Spoken Audio Library": "口語語料與朗讀示範", "One Schema, All Three Stages Accepted": "一套方案，三階段拼寫全收", "Downloadable Multi-Stage Rime Package": "多階段 Rime 輸入法詞庫包", "Old Chinese Phonology in Vertical ’Phags-pa": "以正統豎排八思巴文轉寫上古漢語音系"};
  const ZH_CONTAINS = [["Ngraax encourages the earliest traceable Western Zhou reading", "雅言預設鼓勵採用<strong>可追溯的最早古音讀法（早期 · 約前10–8世紀偏西周，包含原本所有古層／彩蛋讀法一律設為預設）</strong>，同時支援一鍵切換至中期（春秋戰國）與晚期（兩漢）連續演變。"], ["Core phonology and orthography are permanently locked", "<strong style=\"color:#E6C78A;\">穩定性承諾與年度學術修訂：</strong>核心音系與拼寫規則已永久鎖定，全表超過 99%（高頻常用字約 99.9%）完全穩定，放心學不白費；同時每年結合最新語言學研究與出土簡帛文獻，僅針對極少數冷僻懸案持續精進。"], ["Before Mandarin, Chinese Sounded Like", "在普通話之前，漢語聽起來像<em>古藏語與高棉語</em>。"], ["Ngraax (雅言) <em>Dictionary</em>", "雅言（Ngraax）<em>全庫互動辭典</em>"], ["Phonological Decisions &amp; <em>Empirical Proofs</em>", "音系抉擇與<em>第一性原理實證專論</em>"], ["From Zhou Old Chinese to 601 CE Qieyun", "從周代上古漢語到 601 年《切韻》中古音"], ["Learn to Speak &amp; Read Ngraax", "從零學會開口說與讀雅言（Ngraax）"], ["Type Classical Chinese in Old Chinese", "用上古漢語拼寫直接打字輸入漢字"], ["Vertical ’Phags-pa Orthography", "雅言正統豎排八思巴文正字法"], ["is a full-scale, speakable revival of Old Chinese", "<strong>雅言（Ngraax，<span class=\"mono\">ŋˤraːx</span>）</strong>是一套基於出土簡帛與活語言類型學建構的完整可說上古漢語復興系統——以 <strong>98.9% 實證準確率</strong>貫通 1,400 年語音演變直達 601 年《切韻》。"], ["Step chronologically across three broad historical eras", "沿著三個寬鬆歷史時期連續演變：從結構透明的上古分離詞根，到壓縮融合的捲舌複輔音，再到漢代晚期塞化與喉化口語。進階音變開關預設折疊，有需要再點開微調。"], ["Search <strong>6,000+ audited character readings</strong>", "即時檢索 <strong>6,000+ 稽核單字讀音</strong>與 <strong>1,800+ 古今詞彙</strong>：支援繁體、簡體、現代漢語概念反查、英語反查與雅言拼寫檢索，並同步顯示早／中／晚三時期發音。"], ["Every sound, coda, cluster, and chronological boundary", "雅言（Ngraax）中的每一個音值、韻尾、複輔音與分期界線，皆以獨立論文形式完整呈現——結合活語言類型學、聲學物理、出土金文統計與 6,000+ 讀音全表碰撞稽核。"], ["Ngraax is engineered not as a static paper notation", "雅言不是靜態的紙面符號表，而是一套連續的演變引擎——以 98.9% 實證準確率推導中古《切韻》四聲、四等與聲母格局。"], ["Read <strong>20 independent, paper-grade monographs</strong>", "閱讀 <strong>20 篇獨立論文級專論</strong>，完整呈現上聲口腔尾（西周金文 OR 3.13→1.33、163 組 RTR 對立）、A 類禁小舌塞音鐵律、連續三軌 lə.r→ɭ→dr、異部位前綴、東漢去聲 -s 與全表碰撞稽核。"], ["Step-by-step lessons covering the 6 pure vowels", "循序漸進掌握六大純元音、A/B 類長短與咽化對立、活語言輔音、無聲調韻尾與先秦核心句法。"], ["Built on the open-source Rime engine", "基於開源 Rime 輸入法引擎（支援 Windows、macOS、Linux、iOS、Android），可直接用雅言早／中／晚三階段拼寫輸入漢字。"], ["Latin spelling and IPA are all you ever need", "學習與口語交流只需拉丁拼寫與 IPA；針對文字與書法愛好者，雅言另提供正統豎排右起的八思巴文轉寫系統。"]];
  const ORIG_KEY = '__ngraax_en_orig';
  const ORIG_HTML = '__ngraax_en_html';

  function getLang() {
    try { return localStorage.getItem('ngraax_lang') || 'en'; } catch (e) { return 'en'; }
  }

  function saveLang(l) {
    try { localStorage.setItem('ngraax_lang', l); } catch (e) {}
  }

  function walkAndTranslate(root, lang) {
    const selectors = [
      '.brand-sub', '.nav-item', '.hero-kicker', '.btn', '.plaque-badge',
      '.chain-era', '.metric-lbl', '.sec-tag', '.sec-h2', '.era-main', '.era-sub',
      '.custom-tag', '.reset-btn', '.dir-kicker', '.dir-card h3', '.dir-go',
      '.hero-search-label span', '.search-btn', '.quick-chips-lbl',
      '.d-tab', '.p-cat-btn', 'h2', 'h3'
    ];
    root.querySelectorAll(selectors.join(',')).forEach(el => {
      if (el.classList.contains('paper-title')) return;
      if (el.children.length > 0) return;
      const cur = el.textContent.trim();
      if (!el[ORIG_KEY]) el[ORIG_KEY] = cur;
      const en = el[ORIG_KEY];
      if (lang === 'zh' && ZH_TEXT[en]) el.textContent = ZH_TEXT[en];
      else if (lang === 'en') el.textContent = en;
    });

    // Adv toggle button
    const advBtn = document.getElementById('adv-toggle');
    if (advBtn) {
      const arrow = document.getElementById('adv-arrow')?.textContent || '▸';
      advBtn.innerHTML = `<span id="adv-arrow">${arrow}</span> ` + (lang === 'zh' ? '展開微調個別音變特徵（可選）' : 'Fine-Tune Individual Features (Optional)');
    }

    // Translate key rich-HTML blocks (h1, lead paragraphs, sec-lead)
    root.querySelectorAll('.page-hero h1, .page-hero .lead, .sec-lead, #first-principles p').forEach(el => {
      if (!el[ORIG_HTML]) el[ORIG_HTML] = el.innerHTML;
      const orig = el[ORIG_HTML];
      if (lang === 'zh') {
        for (const [needle, zhHtml] of ZH_CONTAINS) {
          if (orig.includes(needle)) { el.innerHTML = zhHtml; break; }
        }
      } else {
        el.innerHTML = orig;
      }
    });

    // Placeholders
    const homeInp = document.getElementById('home-search-input');
    if (homeInp) {
      homeInp.placeholder = lang === 'zh'
        ? '輸入繁體、簡體、現代詞、英語或雅言拼寫（如 龍、学、朋友、dragon、ngraax）...'
        : 'Search 龍, 龙, 朋友, dragon, water, or ngraax...';
    }
    const dictInp = document.getElementById('dict-input');
    if (dictInp) {
      dictInp.placeholder = lang === 'zh'
        ? '輸入 龍、龙、朋友、說話、dragon、water、ngraax 或 tleng 即時查詢...'
        : 'Type 龍, 龙, 朋友, 說話, dragon, water, ngraax, or tleng...';
    }
    const paperInp = document.getElementById('paper-search');
    if (paperInp) {
      paperInp.placeholder = lang === 'zh'
        ? '篩選專論關鍵字（如 RTR、-mb、tl-、Q321、上聲）...'
        : 'Filter papers (e.g. RTR, -mb, tl-, Q321)...';
    }

    // Re-render Working Papers in full ZH or full EN
    if (typeof window.renderPapers === 'function') {
      window.renderPapers();
    }

    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    document.documentElement.lang = (lang === 'zh') ? 'zh-Hant' : 'en';
  }

  window.setNgraaxLang = function(lang) {
    saveLang(lang);
    walkAndTranslate(document, lang);
  };

  window.applyCurrentNgraaxLang = function() {
    const l = getLang();
    if (l === 'zh') walkAndTranslate(document, 'zh');
    else {
      document.querySelectorAll('.lang-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-lang') === 'en');
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.applyCurrentNgraaxLang);
  } else {
    window.applyCurrentNgraaxLang();
  }
})();
