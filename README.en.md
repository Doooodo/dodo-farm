[![한국어 README](https://img.shields.io/badge/한국어_README-보기-16A34A?style=for-the-badge)](./README.md) [![English README](https://img.shields.io/badge/English_README-현재_언어-2563EB?style=for-the-badge)](./README.en.md)

# 🐄 Dodo Farm — Pixel Farm Tycoon

[![▶ Play Dodo Farm](https://img.shields.io/badge/▶_PLAY_NOW-doooodo.github.io%2Fdodo--farm-16A34A?style=for-the-badge&logo=githubpages&logoColor=white)](https://doooodo.github.io/dodo-farm/)

### 👉 **Play now:** https://doooodo.github.io/dodo-farm/

A pixel-art farm game built for portrait phone screens.
Raise 4 kinds of livestock — pigs, sheep, chickens, and cows — across 8 barns, collect 12 byproducts, and complete village delivery requests to grow your farm.
It runs from a single [`index.html`](./index.html) file with no install or build step. Every pixel sprite is drawn in code rather than loaded from image files, and sound effects are synthesized in real time with the Web Audio API. Two original BGM tracks switch automatically between the farm map and the barns, and farm rankings are shared live through Firebase Realtime Database. It also includes a story mode (opening, Chapter 1 & 2 cutscenes, Grand Festival ending), a clear certificate you can save as PNG, and Endless Mode.

> **📢 Deployment status — Public (GitHub Pages)**
> GitHub Pages deploys automatically from the root of the `main` branch. Play right away at the permanent address **https://doooodo.github.io/dodo-farm/**.
> If an older screen shows up, it is **cache**: append `?v=cf47aaf` (latest commit that changed the game itself) to the URL and refresh.
> *(Tailwind CSS and Google Fonts load from CDNs, so an internet connection is needed. BGM files are loaded straight from the `audio/` folder in this repository.)*

- **Version:** v2.7 — Korean / English
- **Main file:** [`index.html`](./index.html) — HTML · CSS · JavaScript in one file (no external build)
- **Screen target:** Portrait phones (touch) first · playable on landscape screens and desktops too
- **Sound:** 2 original BGM tracks (farm map / inside barns) + 12 Web Audio API synthesized SFX
- **Save:** Browser `localStorage` (`dodo_farm_v2_7`) — auto-save every 8 seconds + save on every action, with automatic migration from older saves
- **Live ranking:** Connected automatically through Firebase Realtime Database with an anonymous player ID (`dodo_farm_player_id`)

## ✨ Key Features

- **🐷🐑🐔🐄 4 livestock types × 8 barns** — Pig, sheep, chicken, and cow barns come in Barn 1 and Barn 2 (themed expansions). Only Pig Barn 1 (the wooden barn) starts unlocked; unlock the rest with coins in the shop. Each barn holds up to 5 animals.
- **☀️ Day → 🌇 Sunset → 🌙 Night, two care rounds a day** — Time advances through progress, not real-world time. Finish every daytime task and sunset falls with new evening care tasks; finish those and `🌙 Lights Out` → `☀️ Next Day` follow. Each day ends with a settlement report covering growth, births, and hatching.
- **🧰 7 care tools per species** — Pick from the bottom dock: `🔍 Info · ✋ Pet · 🥕 Feed · 🍓 Treat · 🧽 Groom · ✨ Finish · 🧹 Broom`. Petting, filling the trough, foaming → showering, brushing, shearing, changing water, milking, swatting flies, and sweeping the floor all depend on the species.
- **🧺 12 byproducts in storage** — Pig mud, wool, eggs, and milk each come in 3 tiers: basic (Tier 1), rare (Tier 2), and legendary (Tier 3). Check what you have in the top `🎒 Storage` menu.
- **🌱 Growth · 🐣 Breeding · 🎲 Mutations** — Raise a baby animal well and it grows into an adult that unlocks new byproducts. Happy adults pair up and a baby arrives the next day; Barn 2 and treat buffs raise the odds of rare and legendary mutations. At sunset, hens lay eggs in 3 nest slots, and eggs left in the nest hatch the next day.
- **📋 Village delivery requests** — 3 requests are always posted; deliver the right byproducts for 🪙 coins and ⭐ fame. Swap one out with `🔄 Pass`, and every 3 days (plus a small random chance) a double-reward ⭐ festival request appears.
- **🏪 Farm shop with 3 tabs** — `🛠️ Tools & Expansions` (barn unlocks/expansions, 7 upgrades, treats), `🐷 Livestock Market` (baby/adult × 3 variants), and `👷 Helpers` (cleaning robot, feed/water helper, bath/grooming helper).
- **👷 Auto helpers** — Assign one per barn and they handle sweeping (+coins), filling troughs and water, bathing, brushing, changing water, and chasing flies every 3 seconds.
- **🏆 Farm Ranking & Settings** — Two ranking tabs: `🌐 Live Ranking` (Firebase real-time ranking against other players) and `🏡 Village NPC` (8 NPC rivals vs. your farm). Settings let you rename your farm (tap the wooden signboard, up to 14 chars) and animals (up to 12 chars), toggle 🎵 BGM and 🔊 SFX, use the dev test code, and reset your save.
- **📖 Story Mode & Ending** — Your first launch plays a prologue cutscene that starts with Grandma's phone call (city night → call with Grandma → name your farm → bus to the countryside → arrival at the farm), followed by cutscenes and rewards at each milestone: restoring the 4 starter barns (Chapter 1), unlocking all 8 barns (Chapter 2), and breeding all 4 legendaries on your own farm (final goal). Once all 4 legendaries are bred, a `🎪 Open Festival!` button appears for the Grand Festival ending → ending credits → 📸 Clear Certificate (PNG save) → 👑 Endless Mode.
- **🎵 Sound & BGM** — The main BGM plays on the farm map and the barn BGM plays inside barns, switching automatically. Use the top `🎵` and `🔊` buttons to toggle each on or off right away.
- **🌐 Korean / English** — Tap `🌐 EN` (or `🌐 한`) in the top bar to switch every UI string instantly (saved).
- **📱 Portrait phone optimization** — The canvas picks its logical resolution and pixel scale (2–5×) to fit the screen, and switches the map layout to a wider arrangement in landscape.

## 🎮 How to Play

1. **Farm map** — Tap the signs for 🐷 Pig Wing · 🐑 Sheep Wing · 🐔 Chicken Wing · 🐄 Cow Wing · 📋 Requests · 🏪 Shop · 🏆 Ranking to move around. Barns with remaining tasks show a red alert dot and `Tasks N`.
2. **Barn care** — Choose a bottom tool inside a barn to care for the animals. Tap the top `Tasks N` badge and it lists what is left in one line. Barns with all tasks done show `Done ✅`.
3. **Day → Sunset** — Finish every task in all unlocked barns and sunset falls; fullness and cleanliness drop and new evening tasks appear. Wool and milk refill, and eggs appear in the nest. (Evening care uses the same tools once more!)
4. **Night → Next Day** — Once evening tasks are done, the `🌙 Lights Out` button appears in the top bar. Animals sleep at night (Zzz); pressing `☀️ Next Day` brings up the daily report (baby growth · adult growth · births · hatching · festival requests).
5. **Deliveries & shop** — Sell collected byproducts through `📋 Delivery Requests` for coins and fame, and buy new barns, upgrades, livestock, and helpers in the `🏪 Farm Shop`.

## 🧺 Care Tools

Every barn has **7 tools** along the bottom, and the same button does different jobs depending on the species.

| Button | Pig barn | Sheep barn | Chicken barn | Cow barn |
| --- | --- | --- | --- | --- |
| 🥕 Feed | Swill | Hay | Feed | Feed · Water (trough / water bucket) |
| 🧽 Groom | Foam up with a sponge | Brush | Change water | Scratch backs with a big brush |
| ✨ Finish | 🚿 Rinse off foam → mud drop | ✂️ Shear → wool drop (at 100% wool) | 🧺 Collect nest eggs | 🪣 Milk, swipe down (at 100% milk) |
| 💡 Tip | Rub the foam in, then shower, to get mud | Sheared wool falls on the floor — tap it to pick it up | Leave eggs in the nest to hatch next day (45%, 65% with treat buff) | Tap flies around the head to swat them; refresh the water bucket when dirty |

| Shared tool | What it does |
| --- | --- |
| 🔍 Info | Tap an animal to open its status card — fullness · cleanliness (fur, back scratch, water) · ♥ happiness · 🌱 growth (babies) · 🧶 wool / 🥛 milk gauge. ✏️ Rename, or rehome an adult to a neighbor farm (+coins, +25 fame) |
| ✋ Pet | Rub to pet, tap for a hop. The first pet of the day gives ♥+12, and babies gain +4 growth. (Cows also swat flies with this tool) |
| 🍓 Treat | Uses a treat strawberry — ♥+28 · fullness +35, baby growth +20, and a treat buff until the next birth/hatch |
| 🧹 Broom | Sweep poops and straw off the floor for +7🪙 (+14🪙 with the Golden Broom) |

## 🐄 Barn & Animal Guide

### 8 Barns

| Barn | Unlock price | Theme | Starting animals |
| --- | --- | --- | --- |
| 🐷 Pig Barn 1 · Wooden Barn | Free | Wooden | 1 pink adult pig · 1 pink piglet |
| ♨️ Pig Barn 2 · Hot Spring Spa | 2,200🪙 | Hot spring spa | 1 pink adult pig · 1 pink piglet |
| 🐑 Sheep Barn 1 · Cozy Meadow | 400🪙 | Cozy meadow | 1 white adult sheep · 1 white lamb |
| 🍬 Sheep Barn 2 · Sweet Candy Forest | 3,000🪙 | Sweet candy forest | 1 white adult sheep · 1 white lamb |
| 🐔 Chicken Barn 1 · Sunny Coop | 750🪙 | Sunny coop | 1 white adult chicken · 1 white chick |
| ☁️ Chicken Barn 2 · Sky Cloud Garden | 3,800🪙 | Sky cloud garden | 1 white adult chicken · 1 white chick |
| 🐄 Cow Barn 1 · Starlight Pasture | 1,200🪙 | Starlight pasture | 1 spotted adult cow · 1 spotted calf |
| 🌌 Cow Barn 2 · Milky Way Observatory | 4,800🪙 | Milky Way observatory | 1 spotted adult cow · 1 spotted calf |

Each barn holds up to 5 animals, and unlocking Barn 2 slightly raises rare birth and mutation odds.

### Animal Variants & 12 Byproducts

| Species | Tier 1 (basic) | Tier 2 (rare) | Tier 3 (legendary) |
| --- | --- | --- | --- |
| 🐷 Pig | Pink → 🟤 Plain Mud (18🪙) | Spotted → ✨ Sparkle Mud (30🪙) | 👑 Golden → 👑 Golden Mud (55🪙) |
| 🐑 Sheep | White → ☁️ White Wool (20🪙) | Cotton Candy → 🌸 Pink Wool (35🪙) | Candy → 🍬 Candy Wool (60🪙) |
| 🐔 Chicken | White → 🥚 Plain Egg (18🪙) | Cloud → 🩵 Blue Egg (32🪙) | Phoenix → 🔥 Phoenix Egg (58🪙) |
| 🐄 Cow | Spotted → 🥛 Regular Milk (24🪙) | Starlight → 🌌 Starlight Milk (42🪙) | Galaxy → 🌠 Galaxy Milk (72🪙) |

Numbers in parentheses are the base price per byproduct. (Delivery coin reward = quantity × base price; ⭐ festival requests pay 2×.)

### Growth & Breeding Rules

- **Baby → Adult** — Babies grow when a day is finished well. Fullness and cleanliness at 70+ give +30%, otherwise +20%, and growth stops on a hungry or dirty day. They also grow from petting (first time of day +4) · eating feed (+6) · finishing a bath or brushing (+10) · treats (+20). At 100% they become adults!
- **Births (pigs · sheep · cows)** — At the start of the next day, if 2+ adults have happiness 75 or higher and there is room, a baby arrives with a 35% chance. Mutation odds are higher in Barn 2, and a treat buff boosts both rare and legendary odds.
- **Hatching (chickens)** — Hens lay eggs in the 3 nest slots at sunset. The next day eggs hatch with a 45% chance (65% with a treat buff), and only eggs left in the nest produce chicks. Eggs collected with the basket become byproducts.

## 🏪 Farm Shop

### 🛠️ Tools & Expansions

| Item | Price | Effect |
| --- | --- | --- |
| 🍓 Treat Strawberry (×3) | 60🪙 | Happiness & fullness UP, baby growth +20, treat buff (rare & hatch odds UP) |
| 🐑 Sheep Barn 1 (Cozy Meadow) | 400🪙 | Unlocks barn + 1 white adult sheep & 1 lamb |
| 🐔 Chicken Barn 1 (Sunny Coop) | 750🪙 | Unlocks barn + 1 white adult chicken & 1 chick |
| 🐄 Cow Barn 1 (Starlight Pasture) | 1,200🪙 | Unlocks barn + 1 spotted adult cow & 1 calf |
| ♨️ Pig Barn 2 (Hot Spring Spa) | 2,200🪙 | Themed expansion + 1 pink adult & piglet each, rare birth odds UP |
| 🍬 Sheep Barn 2 (Sweet Candy Forest) | 3,000🪙 | Themed expansion + 1 white adult & lamb each, rare birth odds UP |
| ☁️ Chicken Barn 2 (Sky Cloud Garden) | 3,800🪙 | Themed expansion + 1 white adult chicken & chick each, rare mutation odds UP |
| 🌌 Cow Barn 2 (Milky Way Observatory) | 4,800🪙 | Themed expansion + 1 spotted adult cow & calf each, rare birth odds UP |
| 🌈 Rainbow Sponge | 220🪙 | 2× foam speed + pastel rainbow bubbles |
| ✨ Golden Broom | 260🪙 | 2× floor cleaning coins (+14🪙) |
| 🚿 Power Shower | 380🪙 | Wider water stream + mud bonus chance |
| ✂️ Golden Shears | 420🪙 | 2× shearing speed + wool bonus chance |
| 🧺 Golden Basket | 450🪙 | Chance of +1 bonus egg when collecting |
| 🪥 Premium Big Brush | 550🪙 | 2× cow back-scratch speed + extra happiness |
| 🪣 Golden Bucket | 650🪙 | 2× milking speed + bonus milk (+1) chance |

### 🐷 Livestock Market (Baby · Adult × 3 Variants)

| Species | Baby (basic / rare / legendary) | Adult (basic / rare / legendary) |
| --- | --- | --- |
| 🐷 Pig | 100 / 400 / 1,400🪙 | 180 / 700 / 2,200🪙 |
| 🐑 Sheep | 110 / 440 / 1,500🪙 | 200 / 760 / 2,400🪙 |
| 🐔 Chicken | 110 / 440 / 1,500🪙 | 200 / 760 / 2,400🪙 |
| 🐄 Cow | 140 / 520 / 1,800🪙 | 250 / 900 / 2,800🪙 |

### 👷 Helpers (1 per barn)

| Helper | Price | What it does |
| --- | --- | --- |
| 🧹 Cleaning Robot | 600🪙 | Sweeps poops and straw every 3 seconds and collects coins (+7🪙) |
| 🥕 Feed/Water Helper | 750🪙 | Refills the trough whenever an animal is hungry (and the water bucket for cows) |
| 🫧 Bath/Brush/Brush/Water Helper | 900🪙 | Pig baths, sheep brushing, chicken water changes, cow back scratches & fly swatting |

## 📖 Story Mode & Ending

On first launch a prologue cutscene opens automatically with Grandma's phone call. Skip any cutscene with `Skip ⏭️`, and switch languages mid-cutscene with the `🌐 EN` button.

| Stage | When it opens | Content · Reward |
| --- | --- | --- |
| 📖 Prologue (Opening) | First launch | Gray city night → Grandma's call → name your farm (up to 14 chars, `Dodo Farm` if left blank) → bus to the countryside → arrival at the farm |
| 🎉 Chapter 1 | Restore all 4 starter barns (Pig · Sheep · Chicken · Cow Barn 1) | Villagers cutscene + 300🪙 coins · 🍓 treats ×3 · +60 fame |
| 📞 Chapter 2 | Unlock all 8 barns | Grandma's call cutscene + 🍓 treats ×5 · +120 fame · legendary odds UP |
| 🎪 Grand Festival ending | Breed all 4 legendaries (Golden Pig · Candy Sheep · Phoenix Hen · Galaxy Cow) yourself | The map's `🎪 Open Festival!` button → festival cutscene → ending credits → 📸 Grand Festival Certificate → 👑 Endless Mode unlocked |

- **Ending credits · Clear certificate** — Shows the clear day, final farm score, and records for the 4 legendaries and 8 restored barns. Save the certificate as a PNG with `💾 Save Image (PNG)`. The clear bonus is +300 fame (+300 score), granted only once on the first clear, so the credits and the certificate show the same final score.
- **👑 Endless Mode** — Your farm continues after clearing the story. A golden monument and festival bunting decorate the center of the map, and the 📖 journal button at the top-right of the map becomes `👑 Endless`.
- **📖 Story Journal** — Tap the 📖 journal button at the top-right of the map to see Chapter 1 · 2 · final goal progress, the 4-legendary collection, and buttons for `📸 View Certificate` · `🎪 Replay Festival` · `📜 Replay Opening`.

## 🏆 Farm Ranking & Settings

Tap `🏆 Ranking · Settings` (or `🏆 #rank` in the top HUD) to open two ranking tabs and the settings.

- **🌐 Live Ranking** — Compete in real time against other players' farms stored in Firebase Realtime Database.
  - On first visit, an anonymous player ID (`farm_…`, stored in `localStorage` under `dodo_farm_player_id`) is created, and your farm name (up to 14 chars) · score · day · animal count are saved to `ranks/{playerId}`. It syncs automatically when you save the game (batched over 2 seconds), rename your farm, or reset your save.
  - A status line shows `🟢 Live synced · N farms` or `⚠️ Offline (showing local score)`, and `🔄 Refresh` reloads the latest standings. The top 50 farms plus your own row are listed, each with `Day N · 🐾 animals`.
  - The top HUD rank badge follows the live ranking too (falling back to the Village NPC ranking when the server is unreachable).
  - Resetting your save deletes your old ranking record and starts fresh with a new anonymous ID.
- **🏡 Village NPC** — 8 NPC rivals + your farm ranked by score, showing how many points remain until the next rank. A tied score is shown as `🤝 It's a tie!`.
- **Score formula** — `fame + (coins ÷ 10) + animals × 15 + rare-or-better animals × 30 + unlocked barn bonuses (60–130)`
- **Settings** — 🏡 Rename farm, 🎵 BGM on/off, 🔊 SFX on/off, 🔑 dev test code, 🗑️ Reset save

## 🎛️ Controls

| Input | Action |
| --- | --- |
| Tap the screen | Pet animals (Pet tool) · pick up dropped mud and wool · collect nest eggs · fill troughs and water buckets · swat flies |
| Drag the screen (rub) | Pet · foam · brush · scratch backs · shear · milk (swipe down) · sweep with the broom |
| Bottom dock, 7 buttons | Choose a tool (`🔍 Info` `✋ Pet` `🥕 Feed` `🍓 Treat` `🧽 Groom` `✨ Finish` `🧹 Broom`) — names and icons change by species |
| Top `🗺️ Map` | Return to the farm map |
| Top `🎒 Storage` | Open the 12-byproduct inventory |
| Top `🎵` button | Toggle BGM on / off (`🎵` ↔ `🎵✕`) |
| Top `🔊` button | Toggle SFX on / off (`🔊` ↔ `🔇`) |
| Tap the wooden signboard | Rename farm (up to 14 chars) |
| Top `🌐 EN` / `🌐 한` | Switch Korean ↔ English |
| Map top-right 📖 journal | Open the Story Journal (progress · legendary collection · certificate · replay cutscenes) |
| Map top `🎪 Open Festival!` | Start the Grand Festival ending after breeding all 4 legendaries |
| `Skip ⏭️` | Skip the story cutscene being shown |
| `🌙 Lights Out` / `☀️ Next Day` | Progress sunset → night → next morning |

## 🗂️ Folder Structure

```
.
├── index.html                    # Dodo Farm v2.7 — the game itself (HTML + CSS + JS in one file)
├── audio/
│   ├── dodo-farm-main-bgm.mp3    # Original BGM · farm main map (69 sec)
│   └── dodo-farm-barn-bgm.mp3    # Original BGM · inside barns (60 sec)
├── server.mjs                    # Local static server (port 3000, MP3 Range 206 support)
├── build.mjs                     # Build script (syntax check, then index.html + audio/ → dist/)
├── package.json                  # npm scripts: dev / start / build / lint
├── README.md                     # Korean documentation
└── README.en.md                  # English documentation
```

Running `npm run build` copies the checked `index.html` and `audio/` into a `dist/` folder. (`dist/` is generated output and is not committed to the repository.)

## 🚀 Run & Build Locally

With just Node.js installed you can run it immediately — zero external dependencies, Node.js built-in modules only.

```bash
# Start the local server → http://localhost:3000
npm run dev        # or npm start — node server.mjs
# To change the port: PORT=8080 node server.mjs

# Build → copies index.html + audio/ into dist/
npm run build      # node build.mjs

# Syntax checks (server.mjs · build.mjs · inline script in index.html)
npm run lint
```

- **`server.mjs`** — A static HTTP server on port 3000 (override with the `PORT` environment variable). It accepts only `GET` and `HEAD`, and serves MP3 files with `Range` support (`206 Partial Content`, `Accept-Ranges: bytes`) for streaming. Requests for `server.mjs`, `build.mjs`, `package.json`, and `package-lock.json` return 403, and path traversal outside the folder is blocked.
- **`build.mjs`** — First validates the inline `<script>` in `index.html` with `new Function()`, then copies `index.html` and `audio/` into `dist/`.
- **`package.json`** — Contains the `dev`, `start`, `build`, and `lint` scripts.
- **GitHub Pages** — Serves the root of the `main` branch directly, so `index.html` and `audio/` go live without any build step.

## 🛠️ Tech Stack

- **Single HTML file** — `index.html` holds the HTML, CSS, and vanilla JavaScript all in one. No build tools, frameworks, or package installs required.
- **Canvas 2D pixel rendering** — Picks a 2–5× pixel scale to fit the screen, draws at 1-pixel precision on a logical resolution, then scales up with `image-rendering: pixelated`.
- **Code-drawn pixel sprites** — Without any image files, pig, sheep (fluffy / sheared / candy), chick, chicken, calf, and cow sprites are defined as character grids in code; 12 species palettes swap to show mutant colors. Blinking, hopping, happy and sleepy faces, bouncy walks, plus heart, sparkle, and droplet particles are all drawn in code too.
- **UI** — Tailwind CSS (CDN) + hand-written wooden-theme CSS, with `Jua` · `Noto Sans KR` from Google Fonts
- **Sound** — 12 Web Audio API synthesized SFX (jump · pop · scrub · brush · shear · milk · swat · splash · munch · sweep · chime · lullaby) + 2 scene-switching BGM tracks played through `HTMLAudioElement`
- **Live ranking** — Firebase Realtime Database REST API (`fetch`, no SDK) storing and reading anonymous farm name · score · day · animal count
- **Storage** — JSON in `localStorage`, auto-migrating old save keys (`dodo_farm_v2_6_1` … `dodo_farm_v1_4`)
- **Languages** — Built-in KR / EN string table, instant toggle and save from the top bar
- **Local dev tooling** — `server.mjs` (static server · MP3 Range 206) · `build.mjs` (syntax check + `dist/` copy) · `package.json` (npm scripts), no external packages

## 🎵 Sound & BGM

### Background Music (BGM) — 2 tracks, auto-switching by scene

| File | Plays in | Length | Volume |
| --- | --- | --- | --- |
| [`audio/dodo-farm-main-bgm.mp3`](./audio/dodo-farm-main-bgm.mp3) | Farm main map (`map`) | 69 sec | 35% |
| [`audio/dodo-farm-barn-bgm.mp3`](./audio/dodo-farm-barn-bgm.mp3) | Inside all barns (`barn1` … `cow2`, 8 barns) | 60 sec | 35% |

- **How it is wired** — `BGM_PATHS` in `index.html` points to `./audio/dodo-farm-main-bgm.mp3` and `./audio/dodo-farm-barn-bgm.mp3`, and two tracks created with `new Audio(...)` are preloaded (`preload = 'auto'`). Both loop (`loop = true`) and play at volume `0.35` (35%).
- **When it plays & scene switching** — `syncBgmForScene()` runs when the game starts and whenever the scene changes. The main BGM plays on the farm map; the barn BGM plays in every barn (pig · sheep · chicken · cow, all 8). Moving to another scene pauses the previous track and rewinds it to the start, and the new track starts from the beginning. Within the same scene, the track keeps playing without interruption.
- **First-touch unlock** — Because of mobile browser autoplay policies, `unlockAudioOnFirstTouch` wakes audio on the first `pointerdown` · `touchstart` · `click` · `keydown` and starts the BGM. After that it follows scene changes automatically.
- **Pause when tab is hidden** — Switching to another tab or app (`visibilitychange` · `document.hidden`) pauses the BGM, and returning resumes the current scene's BGM.
- **On / off** — Use the top HUD `🎵` button (`🎵` on / `🎵✕` off) or the `🎵 BGM` row in `🏆 Ranking · Settings`. When off, the button dims, and each toggle shows a quick `🎵 BGM ON` / `🔇 BGM OFF` popup. Default is on, and the setting is saved with your save data.

### Sound Effects (SFX)

- 12 effects synthesized in real time with the Web Audio API — no external audio files.
- Toggle with the top HUD `🔊` button (`🔊` on / `🔇` off) or the `🔊 SFX` row in `🏆 Ranking · Settings`. Default is on, and the setting is saved with your save data.

## 💾 Save Data

- Stored in browser `localStorage` under the key `dodo_farm_v2_7`. Auto-saved every 8 seconds and immediately on every action. Older saves (`dodo_farm_v2_6_1` … `dodo_farm_v1_4`) migrate automatically.
- The anonymous player ID is kept separately in `localStorage` under `dodo_farm_player_id` and is used for live ranking sync.
- Daily settlement · animal growth · birth · hatching results, story progress (opening · chapters · legendary collection · festival clear), and sound settings (BGM · SFX on/off) are all saved. Start over from `🏆 Ranking · Settings → 🗑️ Reset Save` — resetting also deletes your record from the live ranking and creates a new anonymous ID.
- **🔑 Dev test code** — Enter the code in `🏆 Ranking · Settings` to turn on test mode: all 8 barns unlocked + coins · treats · byproducts granted + a top `⚡ Skip Turn` button. In test mode the 📖 journal also shows quick-play buttons for the `🎬 Opening` · `🎉 Ch.1` · `📞 Ch.2` · `🎪 Festival` cutscenes.
