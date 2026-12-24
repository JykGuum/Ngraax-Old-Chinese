# Contributing to Ngraax (雅言)

Thank you for your interest in Ngraax, an open-source project for practical spoken Old Chinese anchored to the Spring–Autumn standard.

## What You Can Contribute

1. **Character Reading & Gloss Feedback**
   - Report typos, missing polyphonic readings, or unclear English/Chinese glosses in the `v1.6.1` lexicon.
   - Please cite a specific Pre-Qin or Han primary passage when proposing a semantic or polyphonic adjustment.
2. **Tools & Extensions**
   - Bug reports, browser compatibility fixes, or UI improvements for **Ngraax Hover** (Chrome/Edge extension), dictionary scripts, or Anki/Yomitan/Pleco exporters.
3. **Documentation & Translations**
   - Clarifications to guides, README files, or bilingual glosses.

## Phonological Stability Policy

The `v1.6.1` phonological baseline (5,426 characters / 6,709 readings) is frozen for learner stability:
- Pharyngealization is strictly encoded with `ˤ` (`U+02E4`).
- Spring–Autumn entering-tone codas `-p / -t / -k` are audibly released.
- Proposals that alter established phonological rules require strong, multi-source Pre-Qin textual and comparative evidence and are batched into major version releases rather than ad-hoc edits.

## Pull Request Process

1. Fork the repository and create a focused branch.
2. Keep changes minimal, self-contained, and verified against `dict_data.js` (`v1.6.1`).
3. Open a pull request describing what changed and why.

## Contact & Community

- Dictionary & Guides: https://ngraax.org/
- Practice Community: https://discord.gg/pHgW9wxp6d
- Maintainer: `jykguum@proton.me`
