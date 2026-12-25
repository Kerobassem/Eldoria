# Eldoria: The Heart Crystal

Browser action RPG with three hero classes, ten regions, English/Arabic, and separate Normal and Insane adventures. No build step, third-party scripts, remote fonts, or external game assets are required.

## Publish online

1. Extract the archive. It contains one `eldoria/` directory.
2. Upload the contents of that directory to your static web host, preserving the `css/` and `js/` directories and filename case. `index.html` must be the entry page.
3. Serve over HTTPS. The game also works in a subdirectory such as `/eldoria/`; all asset paths are relative.
4. Open the published page and confirm New Adventure, Continue, sound after the first tap, fullscreen, and phone touch controls. A local static-server check is not a test of your chosen host's settings.

For local preview, run `python3 -m http.server 8000` inside `eldoria/` and open `http://localhost:8000/`. Opening `index.html` directly may work, but browser storage and security rules for local files vary. Use a server for reliable preview.

The app wrapper is not included. There is no account server, cloud save, analytics, service worker, or multiplayer service.

## Saves

Three slots and settings use browser local storage. Existing version-6 saves retain their stats, equipment, gold, class disciplines and mode; older supported formats use the existing migration path. No save-key reset is part of this release.

Saves belong to the browser profile and site origin. Clearing site data, private browsing, using another device/browser, or moving between domains/protocols/ports can remove or hide saves. Local-preview saves do not transfer automatically to an online host. Keep a stable HTTPS address for updates. The game saves automatically, including when its page becomes hidden, but closing/crashing the browser is never a guaranteed last-moment save. Blocked/full storage now gives an on-screen warning instead of silently promising persistence.

## Start screen

New adventure, Save Slots and Controls have separate fitted panels. The start screen itself does not scroll. Short desktop/landscape windows use a two-column setup; portrait uses stacked choices. Existing saves are under Save Slots. All-full Begin directs you there to choose a slot and confirm before overwriting. Very tiny windows scale the card to keep it visible, so text/touch targets can become smaller.

## Controls

- WASD/arrows: move. Left click or X: basic attack. Space: jump.
- Insane firearms: hold left mouse, X, or Strike to fire repeatedly; each weapon keeps its own rate, magazine and automatic reload.
- Right click: class secondary attack. Touch: the Alt button (بديل in Arabic).
- Secondary cooldown: 2 seconds; recovery: 0.35 seconds. Warrior costs 10 mana, ranger 12, mage 16. It requires a class weapon. Firearms and tank fire keep their original controls.
- E: talk/use. Q: potion. Shift: dash. 1–4: skills. F: selected skill. R: cycle selected skill.
- 6–9: equipment presets. Z: zoom. P: pause. Escape: menu.
- I: gear. K: skills. U: forge. J: quests. N: map. G: secrets. H: awards. C: stats. O: settings. L: bestiary. M: music.
- Touch pad: left stick move, A attack, B dash, X talk, Y potion, shoulder skills, Jump, Alt and Zoom. On roomy portrait screens, Select/Start sit above the action buttons; compact portrait layouts use the on-screen Menu hub for Map and menus. Landscape is recommended on phones; menus scroll on small screens.
- Hardware gamepad: left stick move, right stick aim, A attack, B dash, X talk, Y potion, shoulders skills. See the in-game Controls screen for mappings and remapping. Secondary is currently mouse/touch, not a dedicated gamepad action.

## Modes and performance

Choose Normal or Insane when creating an adventure. The selection is stored per save. Normal and legacy Normal saves do not gain Insane firearms, tank content or blood effects.

Low and Very Low retain their reduced effects, terrain memory use and 30 FPS cap. Very Low is the best starting point for a slower phone. Actual speed depends on the device and browser. WebAudio starts only after a user gesture. Trap warnings are a quiet local triangle click, silent at 110 pixels or farther; music and other warning sounds are unchanged.

## Structure

`index.html` loads classic scripts in a required order. Do not reorder them. `css/` holds layout and responsive styles; `js/data/` content; `js/core/` world, player, audio and save code; `js/game/` combat and updates; `js/render/` canvas drawing; `js/ui/` menus and controls. `icon.svg` is the crystal favicon. Art, effects and music are generated locally.

See `QA-REPORT.md` for the release checks and remaining limits.

## Enhancements (AI, combat feel, graphics)
See `CHANGELOG.md`. Everything added lives in `js/game/ai.js` and `js/game/enhance.js`. To turn the extras off, use Settings > Visual and feel options, or remove the `enhance.js` script tag from `index.html`.
