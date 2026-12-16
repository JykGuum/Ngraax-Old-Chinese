# Ngraax portal update · 2026-12-16

## Deployment

- Extract these four files into the existing site root. Keep the other pages, icons, data files, `styles.css`, `dict_data.js` and `lang.js` in place. No build step is required.

## Changes

- Kept one dark GitHub action in each homepage and dictionary hero. Moved academic identifiers out of the top area. The bilingual footers credit Tim JykGuum and link the public email, ORCID, dataset DOI and both preprints (A02 and A03).
- Replaced the final primary navigation item on all three pages with **Deep Dives / 深研**. Preserved the direct `phagspa.html` route and its Tools & Archive entry. Added links beside Papers and below the corpus methodology notes.
- Published Deep Dive 01 from the supplied English Markdown, preserving its text, citations, links, hierarchy, lists and phonetic notation. The self-contained reader uses a 740 px column, 1.75 line height, HTML math, section links, print styles and a bilingual interface. The article stays in English.
- Unified responsive navigation, active-page and language states, skip links, keyboard focus, Escape and outside-click dismissal. Adjusted wrapping, contrast, search controls, IPA fallbacks and small-screen reading cards. Added reduced-motion support and protected new-tab links with `noopener noreferrer`.
- Preserved the homepage scripts, dictionary data and language imports, search scoring and three-period derivation. Made character lookups keyboard-accessible, kept filter totals when switching languages, cleared outdated totals, escaped displayed queries and added localized status and missing-data messages.
- Distinguished the Rev.7 master lexicon (3,615 headwords) from the online index (3,758 complete records for 3,604 headwords), following the project README and checking the web data directly. The underlying data files are unchanged.

## Verification

- Python passed all five required checks. The article matched all 62 Markdown blocks, 279 inline code spans, five links and 16 math expressions. It retains the 428 minimal pairs and exactly 17 U+02E4 characters. The three pages contain zero U+0295 characters and no unrendered math.
- Checked tag nesting, script syntax, public attribution, 92 internal references and assets against the existing site tree, and 53 new-tab links.
- Browser tests passed all 2,098 assertions across 120 layouts (three pages, two interface languages and 20 widths from 320 to 1440 px). Tested example selection, keyboard controls, menu behavior, language persistence, search, filtering and homepage-to-dictionary queries with the local site data.
