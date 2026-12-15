# Ngraax (雅言) International Reverse-Lookup Rime Bundle (`Rev.7 / v1.6`)

Type **Spoken Old Chinese (Ngraax)** directly, or reverse-lookup Old Chinese characters, Ngraax Rev.7 spellings, and IPA (`U+02E4` `ˤ` pharyngealization) using **Modern Mandarin Full Pinyin** or **English gloss keywords** — no Double Pinyin (Flypy) required.

## Included Files

- `yayan_intl.schema.yaml` — Main International Ngraax Rime schema (`schema_id: yayan_intl`).
- `yayan.dict.yaml` — Ngraax Rev.7 3-stage Old Chinese typing dictionary (5,426 characters / 6,709 formal readings + classical lexicon).
- `yayan_pinyin.dict.yaml` & `yayan_pinyin.schema.yaml` — Modern Mandarin Full Pinyin reverse-lookup dictionary covering all 5,426 Rev.7 characters (`v`/`u` tolerant for `lü`/`nü`).
- `yayan_en.dict.yaml` & `yayan_en.schema.yaml` — English keyword reverse-lookup dictionary built from `ngraax_core1000_en_gloss.tsv` (plus Rev.7 #1051 `龍` / `dragon`).
- `yayan_intl_note.dict.yaml` & `yayan_intl_note.schema.yaml` — Reverse-lookup annotation table showing exact Ngraax Rev.7 spelling + IPA (`U+02E4` `ˤ` only) for every candidate.

## Installation

1. Install a Rime frontend for your platform:
   - **macOS**: [Squirrel (鼠鬚管)](https://rime.im/) — user folder `~/Library/Rime`
   - **Windows**: [Weasel (小狼毫)](https://rime.im/) — user folder `%APPDATA%\Rime`
   - **Linux**: `ibus-rime` (`~/.config/ibus/rime`) or `fcitx5-rime` (`~/.local/share/fcitx5/rime`)
   - **iOS / Android**: Hamster (倉輸入法) or Trime (同文輸入法)
2. Unzip all `.yaml` files from this bundle directly into your Rime user folder.
3. Add `yayan_intl` to your `default.custom.yaml` (create it if it does not exist):

```yaml
patch:
  schema_list:
    - schema: yayan_intl
```

4. Click **Deploy / 重新部署** in Rime, then switch to **Ngraax 雅言 (Intl)**.

## Quick Usage

| Mode | Trigger | Example Input | Candidate Output |
| :--- | :--- | :--- | :--- |
| **Direct Old Chinese** | *(none)* | `stuix` / `mraax` / `byrong` | `水` / `馬` / `龍` |
| **Mandarin Full Pinyin** | `` ` `` or `/py` | `` `shui `` or `/pyshui` | `水 (stuix[/stuiç/])` |
| **Mandarin Full Pinyin** | `` ` `` or `/py` | `` `long `` or `/pylong` | `龍 (by.rong[/bə.roŋ/])` |
| **English Gloss** | `/en` | `/enwater` | `水 (stuix[/stuiç/])` |
| **English Gloss** | `/en` | `/enriver` | `河 (y.gaai[/ə.gˤaːi/])` |
| **English Gloss** | `/en` | `/enhorse` | `馬 (mraax[/mˤraːx/])` |
| **English Gloss** | `/en` | `/endragon` | `龍 (by.rong[/bə.roŋ/])` |
| **English Gloss** | `/en` | `/enking` | `王 (wang[/waŋ/·king], wangs[/waŋs/·reign])` |

- Press `'` to close a reverse-lookup segment early if needed.
- Prefix completion is enabled in `/en` mode (typing `/endrag` immediately suggests `龍`).
- All pharyngealized Type-A IPA forms strictly use Unicode modifier letter small reversed glottal stop `ˤ` (`U+02E4`), never `U+0295`.
