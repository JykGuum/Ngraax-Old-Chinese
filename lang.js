(function() {
  const ZH_TEXT = {"Spoken Old Chinese": "上古漢語口語復興", "Classics": "古詩文", "Starter Card": "速查卡", "Seal Card": "詩印", "Evolution Matrix (experimental)": "三期演變矩陣（實驗性參考）", "Home": "首頁", "Dictionary": "辭典", "Evolution": "演變", "Papers": "專論", "Learn": "入門", "IME": "輸入法", "’Phags-pa": "八思巴文", "Spoken Old Chinese · ~Western–Eastern Zhou": "上古漢語口語復興 · 兩周之際", "Quick Dictionary Lookup · 6,000+ Readings & 1,800+ Words": "快速辭典查詢 · 6,000+ 讀音與 1,800+ 古今詞彙", "Search →": "查詢 →", "Try:": "試查：", "Explore the Derivation Matrix": "體驗三軌演變引擎", "View Evolution Matrix →": "查看歷時演變矩陣 →", "OLD CHINESE → TODAY": "上古音 → 現代", "Early · c. 10th–8th c. BCE": "早期 · 約前10–8世紀", "Middle · c. 8th–3rd c. BCE": "中期 · 約前8–3世紀", "Late · c. 2nd c. BCE–2nd c. CE": "晚期 · 約前2–後2世紀", "601 CE · Qieyun Middle Chinese": "601年 · 《切韻》中古音", "Today · Modern Mandarin": "現代 · 普通話／國語", "Audited Readings (5,000+ Characters)": "實證稽核讀音（5,000+ 獨立字）", "Empirical Derivation Accuracy to Qieyun": "推導至《切韻》實證準確率", "Pure Clusters, Minor Syllables & Codas": "零聲調 · 純複輔音、次音節與韻尾", "c. 10th c. BCE → c. 2nd c. CE Continuous": "約前10世紀 → 後2世紀連續演變", "Interactive 3-Stage Derivation Matrix": "互動三階段音變引擎", "An Evolution Engine — Never Skipping the Middle Step": "連續演變引擎——絕不跳過中間過渡階段", "Early": "早期", "Middle": "中期", "Late": "晚期", "c. 10th–8th c. BCE": "約前10–8世紀", "c. 8th–3rd c. BCE": "約前8–3世紀", "c. 2nd c. BCE–2nd c. CE": "約前2–後2世紀", "Custom Mix": "自訂組合", "Reset to Era Default": "恢復時期預設", "01 · Full Database": "01 · 全庫檢索", "Interactive Dictionary": "互動全庫辭典", "Open Dictionary →": "開啟辭典 →", "03 · Monographs": "03 · 音系專論", "Working Papers (24)": "第一性原理專論（24 篇）", "Read Working Papers →": "閱讀全部專論 →", "Full Lexical & Phonological Database": "全量字彙與歷時音系資料庫", "Search": "搜尋", "Examples:": "範例：", "All": "全部", "Characters": "單字", "Vocabulary": "詞彙", "Ngraax Working Papers · First-Principles Monographs": "雅言工作論文 · 第一性原理音系專論", "All (24)": "全部（24 篇）", "Codas & Tonogenesis": "韻尾與聲調起源", "A/B & Vowels": "A/B 類與元音", "Onsets & Clusters": "聲母與複輔音", "Methodology & Audits": "方法論與稽核", "Expand / Collapse All": "全部展開／收合", "The Three-Stage Onset Evolution Matrix": "三階段聲母連續演變矩陣", "How A-Class RTR Creates Divisions I–IV & Codas Create Four Tones": "A 類咽化如何催生中古四等、韻尾如何催生平上去入四聲", "First-Principles Monograph Archive": "第一性原理專論檔案庫", "Want the Deep-Dive Proof Behind Every Phonological Choice?": "想看雅言每一個音系抉擇背後的實證數據與論文級推導？", "Read All 20 Working Papers →": "閱讀全部 24 篇音系專論 →", "Five Core Modules": "五大核心入門模組", "6 Pure Vowels & A/B Length": "一、六大純元音與 A/B 類長短對立", "Voicing, Laterals & Presyllables": "二、全濁聲母、清邊音與次音節前冠", "A World Without Tones": "三、零聲調的世界：口腔韻尾與形態變化", "Pre-Qin Grammar: Copulas & Cases": "四、先秦語法：判斷句與人稱格位", "Questions, Inversion & Graded Readings": "五、疑問倒裝與分級經典選讀", "Spoken Audio Library": "口語語料與朗讀示範", "One Schema, All Three Stages Accepted": "一套方案，三階段拼寫全收", "Downloadable Multi-Stage Rime Package": "多階段 Rime 輸入法詞庫包", "Old Chinese Phonology in Vertical ’Phags-pa": "以正統豎排八思巴文轉寫上古漢語音系", "Quick Dictionary Lookup · 6,709 Readings & 3,615 Words": "快速辭典查詢 · 6,709 讀音與 3,615 古今詞彙", "Audited Readings (5,426 Characters)": "實證稽核讀音（5,426 獨立字）", "Diachronic Phonology · 6,709 Audited Readings": "歷時音韻學 · 6,709 實證稽核讀音", "Working Papers (30)": "音系專論（30 篇）", "All (30)": "全部（30 篇）", "Read All 30 Working Papers →": "閱讀全部 30 篇音系專論 →", "3-Era Evolution Matrix": "三期歷時演變矩陣", "Open Evolution Matrix →": "開啟演變矩陣 →", "Learn & Pre-Qin Grammar": "入門指南與先秦語法", "Visit Learning Portal →": "前往入門指南 →", "Rime Input Method (IME)": "Rime 上古漢語輸入法", "View IME Details →": "查看與下載輸入法 →", "Download 3-Stage Rime IME Package": "下載三階段 Rime 輸入法詞庫包（修訂版 7）", "Download 3-Stage Rime IME (.zip · 188 KB) ↓": "下載三階段 Rime 輸入法（.zip · 188 KB）↓", "Browse Repository on GitHub →": "前往 GitHub 專案頁 →", "How Multi-Stage Typing Works": "三階段容錯打字說明", "Rime Input Method · Multi-Stage Support": "Rime 輸入法 · 早中晚三階段支援", "Ngraax Technical Notes · Old Chinese Phonology": "雅言技術筆記 · 上古音韻實證"};
  const ZH_CONTAINS = [["Ngraax encourages the earliest traceable Western Zhou reading", "雅言預設鼓勵採用<strong>可追溯的最早古音讀法（早期 · 約前10–8世紀偏西周，包含原本所有古層／彩蛋讀法一律設為預設）</strong>，同時支援一鍵切換至中期（春秋戰國）與晚期（兩漢）連續演變。"], ["Core phonology and orthography are permanently locked", "<strong style=\"color:#7A5618;\">穩定性承諾與年度學術修訂：</strong>核心音系與拼寫規則已永久鎖定，全表 6,709 讀音中超過 99%（高頻常用字約 99.9%）完全穩定，放心學不白費；同時每年結合最新語言學研究與出土簡帛文獻，僅針對極少數冷僻懸案持續精進。"], ["Before Mandarin, Chinese Sounded Like", "在普通話之前，漢語聽起來像<em>古藏語與高棉語</em>。"], ["Ngraax (雅言) <em>Dictionary</em>", "雅言（Ngraax）<em>全庫互動辭典</em>"], ["Phonological Decisions &amp; <em>Empirical Proofs</em>", "音系抉擇與<em>第一性原理實證專論</em>"], ["From Zhou Old Chinese to <em>601 CE Qieyun</em>", "從周代上古漢語到 <em>601 年《切韻》中古音</em>"], ["Learn to Speak &amp; Read <em>Ngraax</em>", "從零學會開口說與讀<em>雅言（Ngraax）</em>"], ["Type Classical Chinese in <em>Old Chinese</em>", "用<em>上古漢語</em>拼寫直接打字輸入漢字"], ["Vertical ’Phags-pa Orthography", "雅言正統豎排八思巴文正字法"], ["is a full-scale, speakable revival of Old Chinese", "<strong>雅言（Ngraax，<span class=\"mono\">ŋˤraːx</span>）</strong>是一套基於出土簡帛與活語言類型學建構的完整可說上古漢語復興系統——以 <strong>98.9% 實證準確率</strong>貫通 1,400 年語音演變直達 601 年《切韻》。"], ["Step chronologically across three broad historical eras", "沿著三個寬鬆歷史時期連續演變：從結構透明的上古分離詞根，到壓縮融合的捲舌複輔音，再到漢代晚期塞化與喉化口語。進階音變開關預設折疊，有需要再點開微調。"], ["Search <strong>6,709 audited character readings</strong>", "即時檢索 <strong>6,709 稽核單字讀音</strong>（5,426 獨立字）與 <strong>3,615 古今詞彙</strong>：支援繁體、簡體、現代漢語概念反查、英語反查與雅言拼寫檢索，並同步顯示早／中／晚三時期發音。"], ["Every sound, coda, cluster, and chronological boundary", "雅言（Ngraax）中的每一個音值、韻尾、複輔音與分期界線，皆以獨立英文專論形式完整呈現——結合活語言類型學、聲學物理、出土金文統計、跨語詞級冗餘度與 6,709 讀音全表稽核。"], ["Ngraax is engineered not as a static paper notation", "雅言不是靜態的紙面符號表，而是一套連續的演變引擎——以 98.9% 實證準確率推導中古《切韻》四聲、四等與聲母格局。"], ["Read <strong>30 independent, paper-grade monographs</strong>", "閱讀 <strong>30 篇獨立英文專論</strong>，完整呈現上聲口腔尾（西周金文 OR 3.13→1.33、163 組 RTR 對立）、A 類禁小舌塞音、連續三軌 lə.r→ɭ→dr、次音節前綴證據分級、dzr 氣動分析、跨語詞級冗餘度與多體系對照稽核。"], ["Step-by-step lessons covering the 6 pure vowels", "循序漸進掌握六大純元音、A/B 類長短與咽化對立、活語言輔音、無聲調韻尾與先秦核心句法。"], ["Built on the open-source Rime engine", "基於開源 Rime 輸入法引擎（支援 Windows、macOS、Linux、iOS、Android），可直接用雅言早／中／晚三階段拼寫輸入漢字。"], ["Latin spelling and IPA are all you ever need", "學習與口語交流只需拉丁拼寫與 IPA；針對文字與書法愛好者，雅言另提供正統豎排右起的八思巴文轉寫系統。"], ["Why Ngraax Sounds <em>Like This</em>", "雅言為什麼<em>這樣讀</em>"], ["Old Chinese reconstructions usually live on paper", "多數上古音擬音只活在紙面上，沒人真得一口氣連讀四個清輔音。這裡放著 <strong>雅言（Ngraax）</strong> 超過 6,000 條稽核讀音背後的音系筆記、語料統計，以及我們自己測出來的短板。"]];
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
      if (el.classList.contains('paper-title') || el.id === 'paper-cat-all') return;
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
    root.querySelectorAll('.page-hero h1, .page-hero .lead, .sec-lead, .stability-banner, #first-principles p').forEach(el => {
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
        ? '篩選專論關鍵字（如 RTR、-mb、tl-、dzr、上聲）...'
        : 'Filter notes (e.g. RTR, -mb, tl-, dzr)...';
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
