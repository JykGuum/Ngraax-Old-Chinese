# Chrome Web Store Listing — Ngraax Hover v1.0.1

## Name
Ngraax Hover — Old Chinese Popup Dictionary

## Short Summary (<= 132 chars)
Hover over any Traditional or Simplified Chinese text to see Spring–Autumn Old Chinese (Ngraax) pronunciation, IPA, and gloss.

## Category
Education

## Detailed Description
Ngraax Hover is a fast, 100% offline popup dictionary for reading Chinese texts in Spring–Autumn Old Chinese (Ngraax / 雅言).

Simply move your cursor over any Traditional or Simplified Chinese character on Wikipedia, Chinese Text Project (CText), Wikisource, Reddit, or any other webpage to see:
- Ngraax orthography and IPA transcription (5,426 characters / 6,709 readings, frozen v1.6.1 baseline)
- Polyphonic readings with rime group labels
- Concise English and Chinese glosses
- An inline 2–6 character phrase reading strip so you can follow entire clauses at a glance

Designed for zero friction:
- Pixel-accurate character locking with a subtle underline highlight
- Works seamlessly on both Traditional and Simplified Chinese
- Press Alt+N to toggle on/off anytime, or enable "Hold Shift to show" in the toolbar popup
- Press C while hovering to copy the character, spelling, and IPA to your clipboard
- 100% offline and private: zero external network requests, zero tracking

Links:
- Online Dictionary: https://ngraax.org/dictionary.html
- Open-Source Repository: https://github.com/JykGuum/Ngraax-Old-Chinese
- Practice Community: https://discord.gg/pHgW9wxp6d

## Permission Justification (for Chrome Web Store Review Form)
- `storage`: Used solely to save the user's local preferences (enabled/disabled toggle, Shift-key trigger mode, and gloss language) in `chrome.storage.local`.
- Host permissions (`<all_urls>` content script): Required so the user can hover over Chinese text on any webpage (such as Wikipedia, CText, Wikisource, news sites, or forums) to display the offline Old Chinese popup dictionary. No page data is ever collected or transmitted off the device.
