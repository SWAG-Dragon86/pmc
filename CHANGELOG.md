# Changelog

Dates below follow the existing repository's commit dates (Asia/Seoul). They establish source history, not a claim that a package reached an app store or that a GitHub Release exists.

## 1.4.3 · 2026-12-12

- 合并 Regulation M-D 数据 + 数据区实底化。

## 1.4.2 · 2026-12-12

- 数据区改为实底，玻璃只保留在导航层，网页版。

## 1.4.1 · 2026-12-06

- 减少过小的辅助文字，并按角色区分字重。
- 去掉多余的「?」说明：首页标题、本回合结果、自动天气那一行。
- 性格选择不再被截断，分两行显示名称和效果，例如「认真 / 无增减」。
- 安卓 versionName 1.4.1，versionCode 9。本次只改版本号，不生成签名密钥，也不发布安装包。

## 1.4.0 source maintenance · 2026-11-26

- Replace all 350 ordinary, regional and Mega form images with Pokémon HOME full-body renders from PokeAPI/sprites `sprites/pokemon/other/home` at `c0542f7c51215d9672439012838c99f520596cbd`.
- Center every form on a 512×512 canvas with 8% padding on the long side, and draw those images smoothly instead of as pixel art.
- Replace the 37 Poké Ball icons with PokeAPI/sprites `sprites/items` from the same commit. Each icon is enlarged 6× with nearest-neighbor sampling onto a 144×144 canvas and stays pixelated in the picker and exported images.
- Replace the header, share-image, favicon and app icons with the maintainer-supplied Rotom Pokédex image. The image contents are copyright The Pokémon Company. `0479洛托姆图鉴.png` keeps the earlier Emmuffin portrait.
- Record The Pokémon Company copyright on those images. The sprites repository CC0 statement does not license them. Mega Meowstic male and female currently share one upstream HOME file; their catalog entries stay separate.

## 1.4.0 source maintenance · 2026-10-23

- Apply grounded Grassy Terrain priority to Grassy Glide in turn ordering and damage previews.
- Retain flinch metadata, skip a flinched actor's move, respect supported immunities and reject Fake Out for an explicitly recorded prior action. Existing entry-turn scenes keep their meaning.
- Share grounding checks across hazards, terrain effects and end-turn healing. Keep an intact Air Balloon airborne; pop it after damaging hits.
- Prepare all local OCR resources before Android builds and add isolated unsigned build verification.
- Patch Vite to 7.3.7, source-map-js to 1.2.2 and fflate to 0.8.3 without changing the sharing protocol.
- Add English/Chinese project documentation, GPL-3.0-or-later for maintainer-owned code, third-party notices, issue forms and a pull-request test/build workflow.
- Replace 350 Pokémon form images, 18 type icons, 37 Poké Ball images and the mascot/icon family with contributor-licensed artwork, retaining component credits and separate license terms. Keep the maintainer-created default background unchanged. Contributor permissions do not establish complete official character or trademark clearance; old artwork is removed from the rewritten branch history. Platform caches and external clones may remain.
- Include component artwork credits in exported PNG metadata and refresh the repository screenshots. Remove the unverified Strange Ball image and export theme at the maintainer's request; saved selections fall back to the default Poké Ball.

This maintenance update retains app version 1.4.0. It includes source/Pages changes and no new signed APK release. The existing 18 source commits retain their non-image trees with new commit IDs after artwork-history cleanup.

## 1.4.0 · 2026-10-14 source commits

- `a0de880`: sharing images and PMC QR configuration import; battle move cards; Poké Ball export themes.
- `3c7421c`: soften team-image type badges and group build details.
- `f07f60d`: hide generated player-name suffixes in shared images.
- `0d459d7`: first-camera-permission fix and Android release verification. Local Android package uses versionCode 8.

## 1.3.2 · 2026-10-04 source commits

- `4ca3b93`, `cba4fb7`: game screenshot layouts, compressed-image OCR and form/gender handling.
- `0c9e655`: retain version 1.3.2 for the web OCR fix.
- `b9a5b62`: prepare the signed Android 1.3.2 upgrade with versionCode 7.

The intermediate `cba4fb7` commit used a 1.3.3 label; the history does not establish a separate public 1.3.3 release.

## 1.3.1 · 2026-10-04 source commits

- `8316ebb`: screenshot import and search improvements.
- `72dc64e`, `d21c3ce`: Android OCR WASM policy and fallback handling.

## 1.3.0 · 2026-09-28 source commits

- `0c1720d`: team building and multilingual updates.
- `7dc2ef8`: mobile navigation reachability.
- `3b31bb5`: initial language selection based on the device.

## Earlier source history

- 2026-09-09, `d328570`: Champions 1.2.0 / regulation M-C data update. This is a game-data version, not proof of an app release called 1.2.0.
- 2026-09-08, `7a35670`, `54a00eb`, `48c9215`: initial import, existing-project Pages setup and verification retry.
