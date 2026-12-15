#!/usr/bin/env python3
"""
Ngraax (雅言) Repository Self-Verification Script
=================================================
Zero-dependency Python 3 verifier that parses `dict_data.js` directly and
reproduces all core quantitative, structural, and data-hygiene claims made in
`README.md` and `llms.txt`.

Usage:
    python3 scripts/verify_ngraax_claims.py
"""

from __future__ import annotations

import json
import math
import re
import sys
from collections import defaultdict
from pathlib import Path


def extract_js_assignments(js_text: str) -> dict[str, object]:
    """Extract top-level `window.<NAME> = <JSON>;` payloads from dict_data.js."""
    parts = re.split(r"(window\.\w+\s*=)", js_text)
    parsed: dict[str, object] = {}
    for i in range(1, len(parts), 2):
        match = re.search(r"window\.(\w+)", parts[i])
        if not match:
            continue
        name = match.group(1)
        payload = parts[i + 1].strip()
        if payload.endswith(";"):
            payload = payload[:-1].strip()
        parsed[name] = json.loads(payload)
    return parsed


def wilson_upper_bound(k: int, n: int, z: float = 1.959963984540054) -> float:
    """Return the Wilson score 95% CI upper bound for k successes in n trials."""
    if n <= 0:
        raise ValueError("n must be positive")
    p = k / n
    z2 = z * z
    denom = 1.0 + z2 / n
    center = p + z2 / (2.0 * n)
    margin = z * math.sqrt((p * (1.0 - p) + z2 / (4.0 * n)) / n)
    return (center + margin) / denom


def main() -> int:
    repo_root = Path(__file__).resolve().parent.parent
    dict_path = repo_root / "dict_data.js"
    if not dict_path.is_file():
        print(f"FAIL: {dict_path} not found.", file=sys.stderr)
        return 1

    raw_js = dict_path.read_text(encoding="utf-8")
    data = extract_js_assignments(raw_js)

    chars = data.get("NGRAAX_CHARS")
    vocab = data.get("NGRAAX_VOCAB")
    if not isinstance(chars, list) or not isinstance(vocab, list):
        print("FAIL: Missing NGRAAX_CHARS or NGRAAX_VOCAB arrays in dict_data.js.", file=sys.stderr)
        return 1

    # 1. Character & reading counts
    total_char_rows = len(chars)
    distinct_chars = len({row[0] for row in chars})
    distinct_char_ipa = len({(row[0], row[1]) for row in chars})
    same_reading_distinct_sense = total_char_rows - distinct_char_ipa

    # 2. Exact IPA <-> spelling bijection check
    ipa_to_spell: dict[str, set[str]] = defaultdict(set)
    spell_to_ipa: dict[str, set[str]] = defaultdict(set)
    for row in chars:
        ipa, spell = row[1], row[2]
        ipa_to_spell[ipa].add(spell)
        spell_to_ipa[spell].add(ipa)
    ipa_to_spell_conflicts = sum(1 for v in ipa_to_spell.values() if len(v) > 1)
    spell_to_ipa_conflicts = sum(1 for v in spell_to_ipa.values() if len(v) > 1)

    # 3. Vocabulary counts in dict_data.js
    total_vocab_rows = len(vocab)
    unique_classical_headwords = len({row[2] for row in vocab})
    unique_modern_glosses = len({row[1] for row in vocab})

    # 4. Data hygiene checks
    u0295_count = raw_js.count("\u0295")
    meichadao_count = len(re.findall(r"[沒没]查到", raw_js))
    audit_id_count = len(re.findall(r"Q\d+", raw_js))
    non_zi_mcsp_chars = sum(
        1 for row in chars if "master child son prince" in row[5] and row[0] != "子"
    )
    non_zi_mcsp_vocab = sum(
        1 for row in vocab if "master child son prince" in row[5] and row[2] != "子"
    )
    non_zi_mcsp_total = non_zi_mcsp_chars + non_zi_mcsp_vocab

    # 5. Wilson 95% CI upper bound for 0/240 blind audit
    wilson_ub_pct = wilson_upper_bound(0, 240) * 100.0
    wilson_rounded = round(wilson_ub_pct, 1)

    checks = [
        ("Distinct characters", distinct_chars, 5426),
        ("Sense-indexed reading records", total_char_rows, 6709),
        ("Distinct (char, IPA) pairs", distinct_char_ipa, 6588),
        ("Same-reading distinct-sense records", same_reading_distinct_sense, 121),
        ("IPA -> spelling conflicts", ipa_to_spell_conflicts, 0),
        ("Spelling -> IPA conflicts", spell_to_ipa_conflicts, 0),
        ("dict_data.js vocabulary rows", total_vocab_rows, 3758),
        ("dict_data.js unique classical headwords", unique_classical_headwords, 3604),
        ("dict_data.js unique modern-gloss entries", unique_modern_glosses, 3755),
        ("U+0295 (pharyngeal fricative) occurrences", u0295_count, 0),
        ("Unresolved scratch note occurrences", meichadao_count, 0),
        ("Internal audit-ID (Q###) occurrences", audit_id_count, 0),
        ("Non-子 'master child son prince' tag leaks", non_zi_mcsp_total, 0),
        ("Wilson 95% CI upper bound for 0/240 (%)", wilson_rounded, 1.6),
    ]

    failures = 0
    print("Ngraax (雅言) Repository Verification Report")
    print("=" * 60)
    for label, actual, expected in checks:
        ok = actual == expected
        status = "PASS" if ok else "FAIL"
        if not ok:
            failures += 1
        print(f"[{status}] {label}: {actual} (expected {expected})")

    print("=" * 60)
    print(f"Wilson 95% CI upper bound (0/240, exact): {wilson_ub_pct:.4f}% (~{wilson_rounded:.1f}%)")
    if failures:
        print(f"RESULT: FAILED ({failures} check(s) did not match).", file=sys.stderr)
        return 1

    print("RESULT: ALL 14 CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
