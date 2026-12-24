#!/usr/bin/env python3
"""Single-source-of-truth sync: run whenever dict_data.js is updated to rebuild Ngraax Hover data automatically."""
import json, re, os

DICT_JS = "dict_data.js"
HOVER_JSON = os.path.join("ngraax-hover", "data", "ngraax_compact.json")

raw = open(DICT_JS, encoding="utf-8").read()
def extract(name):
    m = re.search(rf"window\.{name}\s*=\s*([{{\[].*?[\}}\]])\s*;", raw, re.S)
    return json.loads(m.group(1))

s2t = extract("S2T_MAP")
chars = extract("NGRAAX_CHARS")
char_map = {}
for ch, ipa, sp, rime, zh_g, en_g in chars:
    zh_short = zh_g[:80] + ("…" if len(zh_g) > 80 else "")
    char_map.setdefault(ch, []).append([sp, ipa, rime, zh_short, en_g])

os.makedirs(os.path.dirname(HOVER_JSON), exist_ok=True)
with open(HOVER_JSON, "w", encoding="utf-8") as f:
    json.dump({"v": "synced", "s2t": s2t, "c": char_map}, f, ensure_ascii=False, separators=(",", ":"))
print(f"Synced {len(char_map)} chars / {len(chars)} readings -> {HOVER_JSON}")
