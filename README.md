<div align="center">
  <img src="logo-seal.png" alt="Ngraax (雅言) Ancient Seal" width="140" />
  <h1>Ngraax (雅言) · Spoken Old Chinese（上古漢語口語復興）</h1>
  <p><strong>Ngraax (雅言, ŋˤraːx) · Spoken Old Chinese (~Western–Eastern Zhou): a philologically grounded reconstruction structured for spoken recitation</strong></p>
  <p><strong>雅言（Ngraax）· 上古漢語口語復興（兩周之際）· 古詩文注音 · 詩印工坊 · Rime 輸入法 · 豎排八思巴文</strong></p>
  <p>
    <a href="https://ngraax.org"><img src="https://img.shields.io/badge/Live%20Site-ngraax.org-C43B2E?style=for-the-badge" alt="Live Site"></a>
    <a href="https://ngraax.org/dictionary.html"><img src="https://img.shields.io/badge/Dictionary-6,709%20Readings-1F6F6B?style=for-the-badge" alt="Dictionary"></a>
    <a href="https://ngraax.org/dictionary.html"><img src="https://img.shields.io/badge/Vocabulary-3,615%20Entries-2E5A88?style=for-the-badge" alt="Vocabulary"></a>
    <a href="https://huggingface.co/datasets/JykGuum/ngraax-old-chinese"><img src="https://img.shields.io/badge/Hugging%20Face-Dataset-FFD21E?style=for-the-badge" alt="Hugging Face Dataset"></a>
    <a href="https://www.kaggle.com/datasets/jykguum/ngraax-spoken-old-chinese-dataset"><img src="https://img.shields.io/badge/Kaggle-Dataset-20BEFF?style=for-the-badge" alt="Kaggle Dataset"></a>
    <a href="https://ngraax.org/papers.html"><img src="https://img.shields.io/badge/Working%20Papers-30%20Monographs-D4AF6A?style=for-the-badge" alt="Working Papers"></a>
    <a href="https://doi.org/10.5281/zenodo.25197275"><img src="https://img.shields.io/badge/Dataset%20DOI-10.5281%2Fzenodo.25197275-007EC6?style=for-the-badge" alt="Zenodo Dataset DOI"></a>
    <a href="https://doi.org/10.5281/zenodo.25234904"><img src="https://img.shields.io/badge/Preprint%20%231-10.5281%2Fzenodo.25234904-1F6F6B?style=for-the-badge" alt="Zenodo Preprint #1 DOI"></a>
    <a href="https://doi.org/10.5281/zenodo.25238383"><img src="https://img.shields.io/badge/Preprint%20%232-10.5281%2Fzenodo.25238383-9E2A22?style=for-the-badge" alt="Zenodo Preprint #2 DOI"></a>
    <a href="https://bsky.app/profile/ngraax.org"><img src="https://img.shields.io/badge/Bluesky-%40ngraax.org-1185FE?style=for-the-badge" alt="Bluesky @ngraax.org"></a>
    <a href="https://www.youtube.com/@JykGuum"><img src="https://img.shields.io/badge/YouTube-%40JykGuum-FF0000?style=for-the-badge" alt="YouTube @JykGuum"></a>
    <a href="https://ko-fi.com/ngraax"><img src="https://img.shields.io/badge/Ko--fi-ngraax-FF5E5B?style=for-the-badge" alt="Support on Ko-fi"></a>
    <img src="https://img.shields.io/badge/Qieyun%20Accuracy-98.9%25-12161C?style=for-the-badge" alt="Qieyun Accuracy">
    <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License">
  </p>
</div>

---

## Overview · 專案簡介（上古漢語／上古汉语）

Most academic reconstructions of Old Chinese serve primarily as comparative paper notation rather than practical spoken standards. **Ngraax** (`ŋˤraːx`, **雅言**) is a philologically constrained phonological reconstruction — not an a priori constructed language — drawing on the same primary sources used across mainstream Old Chinese scholarship (pre-Qin rhymes, phonetic series, excavated manuscripts, Han glosses, and *Qieyun* correspondences) while prioritizing phonetic explicitness and feasibility for reading aloud. In this reconstruction, lexical tone is not posited; contrasts are carried instead by syllable structure, onset clusters, unstressed minor syllables, six vowel-length pairs, and coda consonants (resonants, fricatives, and stops). Across five compared systems in internal rule-based evaluations documented in **30 English working papers**, Ngraax records roughly **42%–54%** lower weighted phonotactic junction cost (a symbolic rule metric, not a biomechanical or fluid simulation) and **2.6×–5.3×** lower degraded compound ambiguity *(standalone single-file benchmark verification scripts are being bundled for an upcoming release)*. Each entry targets the earliest evidence-backed stage — roughly centered around the **~Western–Eastern Zhou** transition, with earlier items traced to Western Zhou and later words anchored in Eastern Zhou — forming a unified default baseline for reading and reciting pre-Qin texts (Western Zhou through the Warring States). This repository is a **text-based phonological derivation & Rime input toolkit** (spoken recitation demonstrations are published separately on [YouTube @JykGuum](https://www.youtube.com/@JykGuum)). It ships **5,426 distinct characters (6,709 sense-indexed reading records; 6,588 distinct char–IPA pairs)**, **3,615 unique vocabulary headwords** (`3,769` master lexicon rows; `3,758` complete live rows in `dict_data.js`), and a **Rime input method**. *(An experimental, hypothetical 3-stage sound-shift matrix is included separately for illustration only.)*

Historical phonology rarely converges with quantitative phonotactic evaluation, software tooling, and systematic recitation practice within a single project. Co-developed under **JykGuum** by two collaborators from different cultures and continents — combining training in Old Chinese paleography and classical texts with computational and typological analysis — Ngraax aims to provide an explicit, fully specified reconstruction that can be read, written, typed, and recited. Every proposed reading remains open to scrutiny and revision against primary textual evidence and reproducible verification.

**雅言（Ngraax，`ŋˤraːx`）**並非任意架空造語，而是與主流上古音研究同樣依據第一手文獻證據（先秦押韻、諧聲、出土簡帛、漢魏音注與《切韻》／切韵對應）所建立的**上古漢語／上古汉语**口語復興構擬方案。於本構擬中不設詞彙聲調對立，而以音節結構、輔音叢、輕短前置音節、六組長短元音及韻尾輔音（響音、擦音與塞音）區分詞形。逐字溯至最早有證層次，整體大約錨定於**兩周之際**（早溯西周、晚錨東周），統一為兼顧誦讀先秦文獻與實際口語使用的預設基準；目前收錄 **5,426 漢字、6,709 讀項、3,615 核心詞彙**（含 Rime 輸入法與 30 篇英文專論）。在五家體系對照的內部音位規則評分（屬符號統計，非生理或流體模擬）中，加權連讀銜接代價低約 **42%–54%**、雙字退化歧義低 **2.6×–5.3×**。（三階段音變示意另作實驗性／假想演變附錄單獨列出。）

> **Stability Commitment & Ongoing Audit**: Core phonological architecture and spelling rules are locked, with over 99% of readings stable for learners. An ongoing blind statistical audit (`n = 240` across 6 batches) shows **0/240** hard phonological errors (Wilson 95% CI upper bound: `1.6%`). Annual scholarly reviews refine rare edge cases (`<1%`) transparently.

## Transparency, Exact Counts & Verification · 數據透明與一鍵複驗

- **Scope & Modality**: This repository is a **text-based phonological derivation & Rime input toolkit** (no embedded audio synthesizer or TTS engine); spoken demonstrations of Ngraax recitation are hosted separately on [YouTube (@JykGuum)](https://www.youtube.com/@JykGuum).
- **Character Table (`dict_data.js` / Rev 7)**: **5,426** distinct characters, **6,709** sense-indexed reading records, and **6,588** distinct `(character, IPA)` pairs (**121** same-reading distinct-sense entries such as `粟 /sok/`), with **0** IPA ↔ spelling bijection conflicts.
- **Vocabulary Table Reconciliation**: The unified master lexicon contains **3,615** unique classical headwords (**3,769** total rows). The live web dictionary (`dict_data.js`) ships **3,758** complete rows (**3,604** unique classical headwords / **3,755** unique modern-gloss entries), intentionally omitting **11** incomplete/pending entries so zero `∅` placeholders appear in the live lookup index.
- **Methodological Boundaries**:
  - The **98.9%** *Qieyun* tone-to-coda correspondence is an **internal rule-consistency check** verifying deterministic alignment within the reconstruction table, **not** independent historical proof.
  - Rising-tone oral codas (`-x`, `-ç`, `-ŋg`, `-nd`, `-mb`) are an **explicit spoken-system engineering choice** synthesized on top of mainstream Old Chinese phonological frameworks (Baxter–Sagart, Zhengzhang, Pan, etc.) to keep non-tonal distinctions audibly clear in connected speech.
- **Reproducible Self-Verification**: Run the zero-dependency repository check directly from the repo root:
  ```bash
  python3 scripts/verify_ngraax_claims.py
  ```

## Live Portal & Modules · 線上入口與核心模組

| Module / 模組 | Live Link | Description / 說明 |
| :--- | :--- | :--- |
| **Home · 主頁入口** | [ngraax.org](https://ngraax.org/) | Overview, interactive reading specimens, corpus checks & portal to core tools · 兩周之際雅言總入口、例句檢覽與核心工具索引 |
| **1-Page Starter Card · 新手一頁速查卡** | [ngraax.org/starter_card.html](https://ngraax.org/starter_card.html) | Offline printable A4 quick-reference card covering key spelling & pronunciation cues · 離線單頁 A4 列印版核心發音速查卡 |
| **Learn Ngraax · 雙層發音入門頁** | [ngraax.org/learn.html](https://ngraax.org/learn.html) | Dual-layer (Beginner / Dual / Scholar) guide to vowels, voicing, laterals, 273 presyllables & annotated readings · 入門／雙層／學者三視角互動發音指南與測驗 |
| **Classics Reader (36) · 36 篇古詩文注音頁** | [ngraax.org/classics/index.html](https://ngraax.org/classics/index.html) | 36 static pre-Qin poetry and prose pages (*Shijing*, *Chuci*, *Laozi*, *Lunyu*, *Mengzi*, *Daxue*, *Zhuangzi*) with character-by-character IPA & spelling · 逐字對照雅言音標、拼寫與韻腳 |
| **Seal Studio · 詩印工坊圖卡** | [ngraax.org/ngraax_seal_card.html](https://ngraax.org/ngraax_seal_card.html) | Offline bilingual poetry & seal card generator with Rev 7 readings, optional local ancient-script font hooks & PNG export · 離線雙語古詩詞書籤與印章圖卡製作 |
| **Full Dictionary · 上古漢語線上字典** | [ngraax.org/dictionary.html](https://ngraax.org/dictionary.html) | Search 6,709 readings (5,426 chars) & 3,615 words (Traditional/Simplified/English/Ngraax) · 支援繁體、簡體、現代漢語釋義、英文與雅言拼寫即時檢索 |
| **Core 1,000 English Glosses · 核心 1,000 讀項英譯表** | [data/ngraax_core1000_en_gloss.tsv](data/ngraax_core1000_en_gloss.tsv) | Open TSV table providing English glosses for 1,000 core Rev 7 readings · 修訂版 7 核心 1,000 讀項英文釋義資料表 |
| **Working Papers (30) · 音韻專論（30 篇）** | [ngraax.org/papers.html](https://ngraax.org/papers.html) | 30 English phonological working papers backed by epigraphic & corpus statistics · 涵蓋長短元音、咽化（RTR）、次音節證據分級、`/dzr-/` 構音音段分析與跨語詞級冗餘度 |
| **Rime IME · Rime 輸入法** | [ngraax.org/ime.html](https://ngraax.org/ime.html) · [zip](ngraax_rime_ime.zip) · [recipe](ngraax.recipe.yaml) | Rev 7 Rime package (`13,331` entries; `2,204` compounds) plus Plum recipe (`rime install JykGuum/Ngraax-Old-Chinese:ngraax --deploy --frontend auto`) & 5 root `.yaml` files |
| **Vertical ’Phags-pa · 豎排八思巴文** | [ngraax.org/phagspa.html](https://ngraax.org/phagspa.html) | Traditional vertical right-to-left ’Phags-pa orthography specimens · 傳統右行直排八思巴文拼寫與書法展示 |
| **Evolution Matrix · 歷時演變總表** *(Experimental)* | [ngraax.org/evolution.html](https://ngraax.org/evolution.html) | *(Experimental reference)* Hypothetical 3-stage onset, division & tonogenesis illustration · （實驗性參考）連續三階段音變示意矩陣 |

## Open Datasets & Zenodo Preprints · 公開資料集與 Zenodo 預印本

- **Hugging Face**: https://huggingface.co/datasets/JykGuum/ngraax-old-chinese
- **Kaggle**: https://www.kaggle.com/datasets/jykguum/ngraax-spoken-old-chinese-dataset
- **Zenodo Dataset Archive (Permanent DOI)**: https://doi.org/10.5281/zenodo.25197275
- **Zenodo Preprint #1 (`A02 v2.0`, Open Dataset & Quantitative Benchmarks · OpenAIRE Indexed)**: https://doi.org/10.5281/zenodo.25234904 *(Concept DOI: https://doi.org/10.5281/zenodo.25234903)*
- **Zenodo Preprint #2 (`A03 v1`, *Did Old Chinese rising-tone syllables end alike?* · OpenAIRE Indexed)**: https://doi.org/10.5281/zenodo.25238383 *(Concept DOI: https://doi.org/10.5281/zenodo.25238382)*
- **Bluesky**: https://bsky.app/profile/ngraax.org
- **YouTube**: https://www.youtube.com/@JykGuum
- **Ko-fi**: https://ko-fi.com/ngraax
- **Core 1,000 English Gloss TSV**: [data/ngraax_core1000_en_gloss.tsv](data/ngraax_core1000_en_gloss.tsv)

## What’s New (2026-12-15 · v1.6.6) · 更新日誌

- **Dual Zenodo Archival Preprints (OpenAIRE Indexed)**: Embedded permanent DOIs for **Preprint #1 (`A02 v2.0`, Open Dataset & Quantitative Benchmarks)**: [`10.5281/zenodo.25234904`](https://doi.org/10.5281/zenodo.25234904) *(Concept DOI [`10.5281/zenodo.25234903`](https://doi.org/10.5281/zenodo.25234903))* and **Preprint #2 (`A03 v1`, *Did Old Chinese rising-tone syllables end alike?*)**: [`10.5281/zenodo.25238383`](https://doi.org/10.5281/zenodo.25238383) *(Concept DOI [`10.5281/zenodo.25238382`](https://doi.org/10.5281/zenodo.25238382))* alongside the Dataset Archive DOI [`10.5281/zenodo.25197275`](https://doi.org/10.5281/zenodo.25197275) across `README.md`, `llms.txt`, `index.html`, and `papers.html`.
- **Papers Portal Top Archive Banner**: Added a dedicated *Zenodo Archival Preprints (OpenAIRE Indexed)* section at the top of `papers.html` linking both preprints and the dataset archive.

## What’s New (2026-12-15 · v1.6.5) · 更新日誌

- **Reproducible Self-Verification (`scripts/verify_ngraax_claims.py`)**: Added a zero-dependency Python 3 verifier that parses `dict_data.js` directly and checks all published counts (`5,426` chars / `6,709` reading records / `6,588` char–IPA pairs / `3,758` live vocab rows), IPA ↔ spelling bijection (`0` conflicts), data-hygiene zero-residuals, and the Wilson 95% CI upper bound (`0/240` → `1.6%`).
- **`dict_data.js` Hygiene Cleanup**: Removed substring-leaked English tags from vocabulary entries (including all non-`子` `"master child son prince"` leaks), enriched `675` core character readings from `data/ngraax_core1000_en_gloss.tsv`, and cleaned leftover scratch notes and internal audit-ID fragments with zero IPA/spelling mutations.
- **Audit Transparency Alignment**: Clarified text-based toolkit scope (with spoken demonstrations on YouTube), reconciled `3,769` master vs. `3,758` live web vocabulary counts, and stated explicit methodological boundaries for the `98.9%` *Qieyun* internal consistency check and oral rising-tone coda design.

## What’s New (2026-12-14 · v1.6 / v1.6.1) · 更新日誌

- **Zenodo Permanent DOI (`v1.6` / `v1.6.1`)**: Minted permanent archival identifier [`10.5281/zenodo.25197275`](https://doi.org/10.5281/zenodo.25197275) and added formal citation metadata to `index.html`, `README.md`, and `llms.txt`.
- **Scholarly Copy Alignment (`v1.6.1`)**: Audited core bilingual front-facing pages (`index.html`, `README.md`, `llms.txt`) to ensure explicit reconstruction framing, accurate non-tonal coda terminology, and restrained academic register across English and Chinese.
- **v1.6 Portal & Open Resources**: Consolidated the editorial homepage (`index.html`), offline 1-page starter card (`starter_card.html`), dual-layer pronunciation guide (`learn.html`), 36 static annotated pre-Qin texts (`classics/`), Seal Studio (`ngraax_seal_card.html`), Core 1,000 English gloss table (`data/ngraax_core1000_en_gloss.tsv`), and Rime Plum recipe (`ngraax.recipe.yaml`).

## What’s New (2026-12-14 · v1.5) · 更新日誌

- **30 Standalone Working Paper Pages (`papers/np-01.html` – `np-30b.html`)**: Every English working paper from `v1.4` now has its own static, crawlable HTML URL with canonical metadata, `ScholarlyArticle` JSON-LD, and adjacent-note navigation.
- **Large Social Preview Banner (`social-preview.png`)**: Upgraded Open Graph and Twitter/X cards across all core pages and all 30 monograph pages to `summary_large_image` (`1280×640`).
- **AI Search / Crawlability**: Added root [`llms.txt`](https://ngraax.org/llms.txt) and expanded `sitemap.xml` from 7 to **37 URLs**; embedded a static fallback index inside `papers.html`.
- **Synced Overview Copy**: Updated project description to the locked December 2026 positioning and noted the ongoing blind audit baseline (`0/240` hard phonological errors across 6 batches, Wilson 95% CI upper bound `1.6%`).

## What’s New (2026-12-13 · v1.3) · 更新日誌

- **Lexicon synced to Rev 7**: Expanded from 5,173 characters / 6,456 readings to **5,426 unique characters / 6,709 audited readings** (`+253`), verified 100% against `pin()`.
- **Vocabulary doubled**: Expanded from 1,891 to **3,615 unique classical vocabulary entries** (excluding 11 incomplete entries queued for annotation), and updated `乘` (chariot counter) from `mlyng` to `mlyngs`.
- **Rime IME upgraded (2026-12-11 Rev 7)**: `13,331` total entries (`9,933` three-stage single-char codes, `2,204` multi-char compounds + `1,194` fused shorthand codes), rebuilt `6,709`-reading reverse-lookup table, removed deprecated `-q` rising codas and `hr-`/`χr-` overlaps, and locked `dzr-`.
- **Working Papers expanded (24 → 30)**: Added six neutral English empirical monographs (`NP-26`, `NP-27`, `NP-28`, `NP-29`, `NP-30`, `NP-30b`) covering connected-speech benchmarks, minor-syllable evidence grading, `/dzr-/` articulatory assessment, and cross-linguistic word-level redundancy — and fixed sections 3–4 rendering on `NP-21`, `NP-22`, `NP-23`, and `NP-25`.
- **Interactive & UI fixes**: Fixed Late-period double-vowel shortening (`\1` regex), `hr-`/`sə.ŋr-` derivation, and oral rising-coda orthography in `dictionary.html`; replaced the stale placeholder card on `ime.html` with a direct download & 4-step guide; improved callout-box contrast on `index.html` and `learn.html`; synced `lang.js` and `sitemap.xml` (`2026-12-13`).

---

## Three Continuous Historical Eras · 三大連續歷史階段

For the optional experimental 3-stage reference (`evolution.html`), Ngraax adopts **broad century spans** rather than single-year dynastic cutoffs:

| Era / 階段 | Broad Century Span | Approx. Historical Anchor / 參考時期 | Active Phonological Profile / 核心音系特徵 |
| :--- | :--- | :--- | :--- |
| **Early Period（早期）** | `c. 10th–8th c. BCE` | approx. Western Zhou（約西周） | Pure vowel length (`ː`), transparent minor syllables (`lə.r`, `nə.r`, `hə.ŋr`), oral Rising codas (`-x/-ç`, `-mb/-nd/-ŋg/-rd`) |
| **Middle Period（中期）** | `c. 8th–3rd c. BCE` | approx. Spring & Autumn – Warring States（約春秋戰國） | Length (`ː`) + Pharyngeal RTR (`ˤ`) register complex, fused retroflexes (`ɭ`, `ɳ`, `sr`), oral Rising codas |
| **Late Period（晚期）** | `c. 2nd c. BCE – 2nd c. CE` | approx. Han Dynasty（約兩漢） | RTR (`ˤ`) replaces length, late fortition (`ɭ→dr`, `ɬ→tʰ`, `tɬ→tʰr`, `hr→tʰ`), Rising codas debuccalize to `-ʔ` (`-mʔ/-nʔ/-ŋʔ/-rʔ`) |

---

## Empirical Highlights · 核心數據與證據鏈

- **98.9% Qieyun Tone-to-Coda Internal Rule Consistency（切韻規則內部一致性 98.9%，屬表內規則一致檢驗而非獨立歷史證明）**: Level `98.8%` · Rising `99.0%` · Departing `99.0%` · Entering `99.1%` · Type B no-`r` → Div III `99.6%` · Type A no-`r` → Div I/IV `98.6%` · Type A gutturals `ʔˤ/χ/ʁ` → 影曉匣 `182/182 (100%)`.
- **Evidence Hierarchy（取證優先級）**: 出土金文簡帛 > 先秦早詩押韻 > 古文字諧聲 > 漢魏聲訓注音 > 601 CE《切韻》 > 現代各家擬音。
- **Bilingual Interface（雙語介面）**: Client-side `EN | 中文` switching across core interface pages, with working papers published in English.

---

## Keywords · 檢索關鍵詞

`Old Chinese` · `Archaic Chinese` · `Historical Linguistics` · `Chinese Phonology` · `Qieyun` · `Shijing` · `Rime Input Method` · `Phags-pa` · `上古漢語` · `上古汉语` · `古漢語` · `古汉语` · `上古音` · `先秦漢語` · `先秦汉语` · `雅言` · `漢語音韻學` · `汉语音韵学` · `上古音擬音` · `上古音拟音` · `詩經古音` · `诗经古音` · `切韻` · `切韵` · `Rime輸入法` · `Rime输入法` · `八思巴文`

---

## How to Cite · 引用方式

[![Dataset DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25197275.svg)](https://doi.org/10.5281/zenodo.25197275) [![Preprint #1 DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25234904.svg)](https://doi.org/10.5281/zenodo.25234904) [![Preprint #2 DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25238383.svg)](https://doi.org/10.5281/zenodo.25238383)

- **Dataset Archive (`v1.6`)**: JykGuum (2026). *Ngraax (雅言) · Spoken Old Chinese* (v1.6). Zenodo. https://doi.org/10.5281/zenodo.25197275
- **Preprint #1 (`A02 v2.0`, OpenAIRE Indexed)**: JykGuum (2026). *Ngraax (Rev.7 / v1.6): An Open, Machine-Readable Dataset and Quantitative Benchmark Suite for Reconstructed Spoken Old Chinese* (v2.0). Zenodo. https://doi.org/10.5281/zenodo.25234904 *(Concept DOI: https://doi.org/10.5281/zenodo.25234903)*
- **Preprint #2 (`A03 v1`, OpenAIRE Indexed)**: JykGuum (2026). *Did Old Chinese rising-tone syllables end alike? Testing a context-conditioned reconstruction of shǎngshēng 上聲* (v1). Zenodo. https://doi.org/10.5281/zenodo.25238383 *(Concept DOI: https://doi.org/10.5281/zenodo.25238382)*

```bibtex
@misc{jykguum_2026_ngraax_v1_6,
  author    = {JykGuum},
  title     = {Ngraax (雅言) · Spoken Old Chinese},
  version   = {v1.6},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25197275},
  url       = {https://doi.org/10.5281/zenodo.25197275}
}

@misc{jykguum_2026_ngraax_preprint1_a02,
  author    = {JykGuum},
  title     = {Ngraax (Rev.7 / v1.6): An Open, Machine-Readable Dataset and Quantitative Benchmark Suite for Reconstructed Spoken Old Chinese},
  version   = {v2.0},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25234904},
  url       = {https://doi.org/10.5281/zenodo.25234904}
}

@misc{jykguum_2026_ngraax_preprint2_a03,
  author    = {JykGuum},
  title     = {Did Old Chinese rising-tone syllables end alike? Testing a context-conditioned reconstruction of sh{\v{a}}ngsh{\={e}}ng 上聲},
  version   = {v1},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25238383},
  url       = {https://doi.org/10.5281/zenodo.25238383}
}
```

---

## License

Repository code and website pages are released under the [MIT License](LICENSE); the [Hugging Face open dataset](https://huggingface.co/datasets/JykGuum/ngraax-old-chinese) is released under CC-BY-4.0. Hosted automatically via Cloudflare Workers + GitHub.
