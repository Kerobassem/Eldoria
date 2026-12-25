# Eldoria changelog

## Pro update

### AI
- New `js/game/ai.js`: A* pathfinding with line-of-sight smoothing, shared by enemies and NPCs.
- Enemies path around walls, remember the last place they saw you, alert nearby allies, flank, circle-strafe while recharging, dodge incoming shots, and (some) flee when nearly dead.
- NPCs use their real foot position for collision, follow routines by path, greet and face you, flee from monsters, and react to night, low health, crystal and boss state.
- Knockback now moves in small steps, so a hit can no longer launch a unit through a wall. Anything stuck in a wall is pushed out.

### Combat feel (`js/game/enhance.js`)
- Perfect dodge (hit during the start of a dash): hit negated, brief slow-mo, +10 mana, +40% damage for 3s.
- Flow: up to +20% damage for chaining hits without being hit.
- Kill streaks at 5/10/20 with small heal and mana; short hit-stop on kills.
- Class skill mastery: ranks 2 and 3 of all 12 active skills gain extra effects (see skill descriptions in the Skills menu).

### Enemies
- Affixes: Swift, Armored, Volatile, Regenerating. Rare Champions with extra rewards.
- Storms reduce enemy sight range.

### World
- Recurring storms per region (rain with lightning, blizzard, sandstorm, ash).
- Villagers chat with each other and greet the hero.

### Graphics
- Dusk/dawn colour grading, sun rays, falling leaves, embers, night spores.
- Additive glow on spells, arrows, status auras and enemy affixes.
- Low-health pulse vignette and perfect-dodge flash.

### Options and performance
- Settings > Visual and feel options: master switch, lighting/glow/ambience, storms/weather, combat feedback (slow-mo and hit-stop), FPS counter.
- F3 toggles the FPS counter in game.
- Adaptive performance governor: if frame time stays high the extra effects step down (eco 1: no rays/ambient, fewer glows; eco 2: no extra effects) and step back up when the game runs smoothly again. Low and Very Low quality modes skip the extra effects entirely.
- All options are stored with the existing settings; no save-file changes.

### Files
- Added: `js/game/ai.js`, `js/game/enhance.js`, `CHANGELOG.md`.
- Edited: `index.html` (two script tags), `js/game/update.js`, `js/game/combat.js`, `js/game/wildlife.js`, `js/render/pixel-world.js` (small hooks).

## Arena (PvP)
- New ⚔ ARENA mode on the start screen: Local 2-Player (keyboard / 1–2 controllers) and Online 1v1 (room code or quick match, phone and PC).
- Added: `js/arena/sim.js`, `js/arena/arena.js`, `css/arena.css`, `server/arena-server.js`, `package.json`, `ARENA.md`, start scripts.
- Edited: `index.html` (button + tags), `js/ui/gamepad.js` (pauses story gamepad handling while Arena is open).

## Arena in the story's art style + no more pop-in
- Arena now uses the story game's own pixel-art heroes (Hero/Heroine), real weapons, region ground tiles and trees/decorations. A random region theme is picked per match (the server picks it online, so both players see the same arena).
- Fix: trees and scenery appeared only when you walked close on wide screens / when zoomed out. The tile window was fixed at 32x19 tiles; it now covers the whole visible area (plus a margin), and entity culling follows the zoom too (`js/render/main.js`).

## Arena Phase 1: combat core
- sim.js: hit-stun, 3-step attack chain, combo counter + damage/stun scaling, block + guard break, perfect-dash counter, Spirit meter + ultimates, Awakening, in-sim hit-stop. Snapshot gains sp/gd/gb/bk/ch/cn/aw/ut/cb and fz.
- New: `js/arena/bot.js`, `tools/balance.js`, `tools/test-sim.js`. Client: Block + Ultimate inputs (keyboard, mouse, gamepad, touch), Spirit bar, combo counter, block shield, awakening aura.

## Arena: same Wi-Fi play
- Nearby list: server tracks public rooms (`list` message); Host Room appears for everyone on the network.
- Direct mode: WebRTC peer-to-peer, no server, copy/share codes; the host device runs the simulation.

## Arena fix pass
- Balance (sim.js): Ranger ult fan 0.05 rad, 9.5 dmg/arrow, unblockable; Frost Nova slow 1.2s; Mage ult radius 130; wake-up i-frames 0.15s; hit-stop light 40ms / finisher 90ms / ultimate 140ms. Extra tuning to reach 40-60%: Warrior hp 170, dash cd 1.0 + dash speed 560; Mage hp 94; Ranger hp 124.
- UI: round banner above, countdown numeral below; portrait phones get a rotate prompt, opaque background, and a stacked HUD canvas above a width-scaled arena; Arena keys aligned with the story (X attack, Shift dash, 1 skill) and a Story/Arena/Gamepad table on the setup screen.
- Game feel: white hit flash, directional shove, weapon-coloured sparks (150ms), ult windup flash + ground ring + radial flash, dash afterimages, white outline on perfect counter, 2-frame idle bob / 4-frame run cycle, banner scale-pop, 0.3s fade between rounds. Adaptive quality: slow frames cut particles first, then screen shake.

## Arena main menu
- New arcade main menu (hero with class-specific background, status panel, pixel selection arrow, gold pixel-border focus + glow, nav/confirm sounds). Keyboard (arrows/WASD, Enter, Esc), gamepad (d-pad/stick, A, B) and pointer navigation.
- Mode cards with pixel illustrations: Quick Match, Private Match, Local Multiplayer, Training; plus Character Select, Options (sound, effects quality, controls), Back to Main Game.
- Existing screens and button handlers are unchanged and reused (Private opens the room/Nearby/Direct screen, Character Select opens the class picker, Back now returns to the menu).
- New Training mode: local sim against a dummy that never dies, spirit refills for practice.

## Full pixel-art skin
- All Arena text (menu, screens, buttons, in-match HUD, banners, damage numbers) uses the bundled bitmap font Press Start 2P (fonts/PressStart2P.woff2, SIL OFL licence in fonts/). Arabic text falls back to the system font (the font has no Arabic glyphs).
- Emoji replaced by 16x16 pixel icons drawn in code; rounded corners, gradients and glows replaced by stepped pixel borders and hard shadows; dithered background.
