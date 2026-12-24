# Overseas Launch Posts (3 Distinct Angles — Calm, Tool-First, Zero Academic Links)

---
## 1. r/ClassicalChinese (Angle: Reading CText / Wikisource aloud with a hover popup)

**Title:** I built a free offline Chrome/Edge hover dictionary to read CText & Wikisource in Spring–Autumn Old Chinese (Ngraax)

**Body:**
If you use Zhongwen or Yomitan for reading Chinese texts online, I put together a lightweight offline equivalent specifically for Old Chinese pronunciation (**Ngraax Hover**).

Hover over any Traditional or Simplified character on CText, Wikisource, or Wikipedia and it pops up:
- Spring–Autumn Old Chinese spelling and IPA (5,426 characters / 6,709 readings, v1.6.1)
- Polyphonic readings (e.g., 食 *mlyk* 'to eat' vs. *slyks* 'to feed'; 行 *y.graang* 'to walk' vs. *gaang* 'row')
- Concise EN/ZH glosses and a 2–6 character inline reading strip for following clauses

It runs 100% offline with zero tracking (`Alt+N` to toggle, optional Shift-to-show mode, `C` to copy `Char spelling /IPA/`).

- Extension & full open-source lexicon (GitHub): https://github.com/JykGuum/Ngraax-Old-Chinese
- Online dictionary & classics reader: https://ngraax.org/

Happy to hear bug reports on tricky edge cases (especially vertical text or unusual polyphones on CText).

---
## 2. r/ChineseLanguage (Angle: Curious about what Chinese sounded like 2,500 years ago while browsing?)

**Title:** Free offline browser extension: hover over any Chinese text to see its Old Chinese (~Spring–Autumn period) pronunciation & IPA

**Body:**
I've been working on **Ngraax**, an open-source spoken Old Chinese system anchored to the Spring–Autumn period (~770–476 BCE), and just finished a small Chrome/Edge hover popup extension so anyone can test how everyday Chinese text looks and sounds in Old Chinese while browsing.

It handles both Simplified and Traditional characters automatically, shows polyphonic readings and bilingual glosses, and includes a short 2–6 character reading strip at the bottom of the popup. Everything runs locally offline (5,426 chars / 6,709 readings).

- GitHub (unpacked extension + lexicon): https://github.com/JykGuum/Ngraax-Old-Chinese
- Browser dictionary (no install needed): https://ngraax.org/dictionary.html

If you try it on a poem or a Wikipedia article, let me know which readings surprise you the most.

---
## 3. r/linguistics (Angle: Open-source phonological lexicon + offline lookup tooling)

**Title:** Ngraax Hover: an open-source, 100% offline browser popup dictionary for Spring–Autumn Old Chinese phonology (5,426 chars / 6,709 readings)

**Body:**
Sharing a small open-source tool we just wrapped up for anyone interested in Old Chinese phonology: **Ngraax Hover**, a Manifest V3 Chrome/Edge extension backed by a frozen 5,426-character / 6,709-reading Spring–Autumn Old Chinese lexicon (`v1.6.1`).

Key details:
- Standard six-vowel system with phonemic length/pharyngealization (`ˤ`), full voicing/aspiration contrasts, and audibly released entering-tone stops (`-p / -t / -k`) for the Spring–Autumn layer
- Shows all recorded polyphonic readings with rime labels and concise EN/ZH glosses
- Pixel-accurate bounding-box hit-testing via Shadow DOM; 100% offline JSON bundle (~275 KB)

- Source & lexicon: https://github.com/JykGuum/Ngraax-Old-Chinese
- Online lookup: https://ngraax.org/dictionary.html

Feedback on both the UX and any polyphone or gloss discrepancies is welcome on GitHub Issues.
