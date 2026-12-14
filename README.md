<div align="center">
  <img src="logo-seal.png" alt="Ngraax (雅言) Ancient Seal" width="140" />
  <h1>Ngraax (雅言) · Spoken Old Chinese（上古漢語口語復興）</h1>
  <p><strong>Ngraax (雅言, ŋˤraːx) · Spoken Old Chinese (~Western–Eastern Zhou): strictly philological, empirically unmatched in speakability</strong></p>
  <p><strong>雅言（Ngraax）· 上古漢語口語復興（兩周之際）· 古詩文注音 · 詩印工坊 · Rime 輸入法 · 豎排八思巴文</strong></p>
  <p>
    <a href="https://ngraax.org"><img src="https://img.shields.io/badge/Live%20Site-ngraax.org-C43B2E?style=for-the-badge" alt="Live Site"></a>
    <a href="https://ngraax.org/dictionary.html"><img src="https://img.shields.io/badge/Dictionary-6,709%20Readings-1F6F6B?style=for-the-badge" alt="Dictionary"></a>
    <a href="https://ngraax.org/dictionary.html"><img src="https://img.shields.io/badge/Vocabulary-3,615%20Entries-2E5A88?style=for-the-badge" alt="Vocabulary"></a>
    <a href="https://huggingface.co/datasets/JykGuum/ngraax-old-chinese"><img src="https://img.shields.io/badge/Hugging%20Face-Dataset-FFD21E?style=for-the-badge" alt="Hugging Face Dataset"></a>
    <a href="https://www.kaggle.com/datasets/jykguum/ngraax-spoken-old-chinese-dataset"><img src="https://img.shields.io/badge/Kaggle-Dataset-20BEFF?style=for-the-badge" alt="Kaggle Dataset"></a>
    <a href="https://ngraax.org/papers.html"><img src="https://img.shields.io/badge/Working%20Papers-30%20Monographs-D4AF6A?style=for-the-badge" alt="Working Papers"></a>
    <img src="https://img.shields.io/badge/Qieyun%20Accuracy-98.9%25-12161C?style=for-the-badge" alt="Qieyun Accuracy">
    <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License">
  </p>
</div>

---

## Overview · 專案簡介（上古漢語／上古汉语）

Most Old Chinese reconstructions are designed for paper notation, forcing a false split between historical rigor and human speakability. **Ngraax** (`ŋˤraːx`, **雅言**) is not an arbitrary conlang or invented smoothing — every reading is strictly anchored in primary philological evidence (pre-Qin rhymes, phonetic series, excavated manuscripts, Han glosses, and *Qieyun* correspondences), on equal footing with mainstream reconstructions. Where the gap opens up dramatically is empirical living-language realism: across five compared systems documented in our benchmarks, Ngraax cuts weighted articulatory transition cost by roughly **42%–54%** and degraded compound ambiguity by **2.6×–5.3×**, backed by **30 English working papers** *(standalone single-file benchmark verification scripts are being bundled for the next release)*. Each entry targets the earliest evidence-backed stage — roughly centered around the **Western–Eastern Zhou transition**, with earlier items traced to the Western Zhou and later words anchored in the Eastern Zhou — unified into the most balanced, optimal default compromise available for reading pre-Qin texts (Western Zhou through the Warring States) and actually speaking them. It includes **5,426 characters (6,709 readings)**, **3,615 vocabulary entries**, and a **Rime input method**. *(An experimental, hypothetical 3-stage sound-shift demo is included separately for illustration only.)*

Traditional philologists rarely run cross-linguistic articulatory benchmarks; engineers and typologists rarely spend years inside primary pre-Qin texts, early scripts, and traditional calligraphy; and almost no one in academia tries to actually speak a reconstruction aloud. Co-developed under **JykGuum** by two collaborators from completely different cultures and continents — one of whom brings a deep background in Old Chinese paleography and classical texts — Ngraax comes out of that rare intersection, treating Old Chinese not as dead paper notation, but as a living heritage to be read, written, typed, and spoken. Even so, no reading asks for blind trust: every entry stands or falls on open textual evidence and reproducible verification.

**雅言（Ngraax，`ŋˤraːx`）**不是任意架空造語，而是與主流擬音（拟音）站在同一條第一手文獻起跑線上的**上古漢語／上古汉语**實用通語標準（嚴守先秦押韻、諧聲、出土簡帛、漢魏音注與《切韻》／切韵對應）。逐字溯至最早有證層次，整體大約落在**兩周之際**（早溯西周、晚錨東周），統一為兼顧通讀先秦文獻與實際口說的最平衡預設折中方案；目前收錄 **5,426 漢字、6,709 讀項、3,615 核心詞彙**（含 Rime 輸入法與 30 篇英文專論），在五家同場基準測試中加權連讀代價低約 **42%–54%**、雙字退化歧義低 **2.6×–5.3×**。（三階段音變模擬器另作實驗性／假想演變示意單獨附列。）

> **Stability Commitment & Ongoing Audit**: Core phonological architecture and spelling rules are locked, with over 99% of readings stable for learners. An ongoing blind statistical audit (`n = 180`) shows **0/180** hard phonological errors (Wilson 95% CI upper bound: `2.1%`). Annual scholarly reviews refine rare edge cases (`<1%`) transparently.

## Live Portal & Modules · 線上入口與核心模組

| Module / 模組 | Live Link | Description / 說明 |
| :--- | :--- | :--- |
| **Home · 主頁入口** | [ngraax.org](https://ngraax.org/) | Quick first-sentence introduction & portal to core reading and lookup tools · 兩周之際雅言總入口與快速體驗 |
| **1-Page Starter Card · 新手一頁速查卡** | [ngraax.org/starter_card.html](https://ngraax.org/starter_card.html) | Offline printable A4 quick-reference card covering key spelling & pronunciation cues · 離線單頁 A4 列印版核心發音速查卡 |
| **Learn Ngraax · 雙層發音入門頁** | [ngraax.org/learn.html](https://ngraax.org/learn.html) | Dual-layer (Beginner / Dual / Scholar) guide to vowels, voicing, laterals, 273 presyllables & annotated readings · 入門／雙層／學者三視角互動發音指南與測驗 |
| **Classics Reader (36) · 36 篇古詩文注音頁** | [ngraax.org/classics/index.html](https://ngraax.org/classics/index.html) | 36 static pre-Qin poetry and prose pages (*Shijing*, *Chuci*, *Laozi*, *Lunyu*, *Mengzi*, *Daxue*, *Zhuangzi*) with character-by-character IPA & spelling · 逐字對照雅言音標、拼寫與韻腳 |
| **Seal Studio · 詩印工坊圖卡** | [ngraax.org/ngraax_seal_card.html](https://ngraax.org/ngraax_seal_card.html) | Offline bilingual poetry & seal card generator with Rev 7 readings, optional local ancient-script font hooks & PNG export · 離線雙語古詩詞書籤與印章圖卡製作 |
| **Full Dictionary · 上古漢語線上字典** | [ngraax.org/dictionary.html](https://ngraax.org/dictionary.html) | Search 6,709 readings (5,426 chars) & 3,615 words (Traditional/Simplified/English/Ngraax) · 支援繁體、簡體、現代漢語釋義、英文與雅言拼寫即時檢索 |
| **Core 1,000 English Glosses · 核心 1,000 讀項英譯表** | [data/ngraax_core1000_en_gloss.tsv](data/ngraax_core1000_en_gloss.tsv) | Open TSV table providing English glosses for 1,000 core Rev 7 readings · 修訂版 7 核心 1,000 讀項英文釋義資料表 |
| **Working Papers (30) · 音韻專論（30 篇）** | [ngraax.org/papers.html](https://ngraax.org/papers.html) | 30 English first-principles phonological monographs backed by epigraphic & corpus statistics · 涵蓋長短元音、咽化（RTR）、次音節證據分級、dzr 氣動分析與跨語詞級冗餘度 |
| **Rime IME · Rime 輸入法** | [ngraax.org/ime.html](https://ngraax.org/ime.html) · [zip](ngraax_rime_ime.zip) · [recipe](ngraax.recipe.yaml) | Rev 7 Rime package (`13,331` entries; `2,204` compounds) plus Plum recipe (`rime install JykGuum/Ngraax-Old-Chinese:ngraax --deploy --frontend auto`) & 5 root `.yaml` files |
| **Vertical ’Phags-pa · 豎排八思巴文** | [ngraax.org/phagspa.html](https://ngraax.org/phagspa.html) | Traditional vertical right-to-left ’Phags-pa orthography specimens · 傳統右行直排八思巴文拼寫與書法展示 |
| **Evolution Matrix · 歷時演變總表** *(Experimental)* | [ngraax.org/evolution.html](https://ngraax.org/evolution.html) | *(Experimental reference)* Hypothetical 3-stage onset, division & tonogenesis illustration · （實驗性參考）連續三階段音變示意矩陣 |

## Open Datasets · 公開資料集

- **Hugging Face**: https://huggingface.co/datasets/JykGuum/ngraax-old-chinese
- **Kaggle**: https://www.kaggle.com/datasets/jykguum/ngraax-spoken-old-chinese-dataset
- **Core 1,000 English Gloss TSV**: [data/ngraax_core1000_en_gloss.tsv](data/ngraax_core1000_en_gloss.tsv)

## What’s New (2026-12-14 · v1.5) · 更新日誌

- **30 Standalone Working Paper Pages (`papers/np-01.html` – `np-30b.html`)**: Every English working paper from `v1.4` now has its own static, crawlable HTML URL with canonical metadata, `ScholarlyArticle` JSON-LD, and adjacent-note navigation.
- **Large Social Preview Banner (`social-preview.png`)**: Upgraded Open Graph and Twitter/X cards across all core pages and all 30 monograph pages to `summary_large_image` (`1280×640`).
- **AI Search / Crawlability**: Added root [`llms.txt`](https://ngraax.org/llms.txt) and expanded `sitemap.xml` from 7 to **37 URLs**; embedded a static fallback index inside `papers.html`.
- **Synced Overview Copy**: Updated project description to the locked December 2026 positioning and noted the ongoing blind audit baseline (`0/180` hard phonological errors, Wilson 95% CI upper bound `2.1%`).

## What’s New (2026-12-13 · v1.3) · 更新日誌

- **Lexicon synced to Rev 7**: Expanded from 5,173 characters / 6,456 readings to **5,426 unique characters / 6,709 audited readings** (`+253`), verified 100% against `pin()`.
- **Vocabulary doubled**: Expanded from 1,891 to **3,615 unique classical vocabulary entries** (excluding 11 incomplete entries queued for annotation), and updated `乘` (chariot counter) from `mlyng` to `mlyngs`.
- **Rime IME upgraded (2026-12-11 Rev 7)**: `13,331` total entries (`9,933` three-stage single-char codes, `2,204` multi-char compounds + `1,194` fused shorthand codes), rebuilt `6,709`-reading reverse-lookup table, removed deprecated `-q` rising codas and `hr-`/`χr-` overlaps, and locked `dzr-`.
- **Working Papers expanded (24 → 30)**: Added six neutral English empirical monographs (`NP-26`, `NP-27`, `NP-28`, `NP-29`, `NP-30`, `NP-30b`) covering connected-speech benchmarks, minor-syllable evidence grading, `/dzr-/` aerodynamics, and cross-linguistic word-level redundancy — and fixed sections 3–4 rendering on `NP-21`, `NP-22`, `NP-23`, and `NP-25`.
- **Interactive & UI fixes**: Fixed Late-period double-vowel shortening (`\1` regex), `hr-`/`sə.ŋr-` derivation, and oral rising-coda orthography in `dictionary.html`; replaced the stale placeholder card on `ime.html` with a direct download & 4-step guide; improved callout-box contrast on `index.html` and `learn.html`; synced `lang.js` and `sitemap.xml` (`2026-12-13`).

---

## Three Continuous Historical Eras · 三大連續歷史階段

Ngraax uses rigorous **broad century spans** rather than artificial single-year dynastic cutoffs:

| Era / 階段 | Broad Century Span | Approx. Historical Anchor / 參考時期 | Active Phonological Profile / 核心音系特徵 |
| :--- | :--- | :--- | :--- |
| **Early Period（早期）** | `c. 10th–8th c. BCE` | approx. Western Zhou（約西周） | Pure vowel length (`ː`), transparent minor syllables (`lə.r`, `nə.r`, `hə.ŋr`), oral Rising codas (`-x/-ç`, `-mb/-nd/-ŋg/-rd`) |
| **Middle Period（中期）** | `c. 8th–3rd c. BCE` | approx. Spring & Autumn – Warring States（約春秋戰國） | Length (`ː`) + Pharyngeal RTR (`ˤ`) register complex, fused retroflexes (`ɭ`, `ɳ`, `sr`), oral Rising codas |
| **Late Period（晚期）** | `c. 2nd c. BCE – 2nd c. CE` | approx. Han Dynasty（約兩漢） | RTR (`ˤ`) replaces length, late fortition (`ɭ→dr`, `ɬ→tʰ`, `tɬ→tʰr`, `hr→tʰ`), Rising codas debuccalize to `-ʔ` (`-mʔ/-nʔ/-ŋʔ/-rʔ`) |

---

## Empirical Highlights · 核心數據與證據鏈

- **98.9% Qieyun Derivation Accuracy（切韻演變準確率 98.9%）**: Level `98.8%` · Rising `99.0%` · Departing `99.0%` · Entering `99.1%` · Type B no-`r` → Div III `99.6%` · Type A no-`r` → Div I/IV `98.6%` · Type A gutturals `ʔˤ/χ/ʁ` → 影曉匣 `182/182 (100%)`.
- **First-Principles Evidence Hierarchy（證據優先級）**: 出土金文簡帛 > 先秦早詩押韻 > 古文字諧聲 > 漢魏聲訓注音 > 601 CE《切韻》 > 現代各家擬音。
- **Zero-Latency Bilingual UI（雙語介面）**: Instant `EN | 中文` switching across all 7 pages, with full scholarly monographs published in English.

---

## Keywords · 檢索關鍵詞

`Old Chinese` · `Archaic Chinese` · `Historical Linguistics` · `Chinese Phonology` · `Qieyun` · `Shijing` · `Rime Input Method` · `Phags-pa` · `上古漢語` · `上古汉语` · `古漢語` · `古汉语` · `上古音` · `先秦漢語` · `先秦汉语` · `雅言` · `漢語音韻學` · `汉语音韵学` · `上古音擬音` · `上古音拟音` · `詩經古音` · `诗经古音` · `切韻` · `切韵` · `Rime輸入法` · `Rime输入法` · `八思巴文`

---

## License

Released under the [MIT License](LICENSE). Hosted automatically via Cloudflare Workers + GitHub.
