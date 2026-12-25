# Eldoria pixel-art upgrade — notes & decisions

## What changed
All characters, enemies and bosses are now hand-built pixel art (1 art pixel = 2 screen px) with baked dark outlines,
edge shading, glowing eyes (bloom), white hit-flash and red "enraged" eyes at low HP.
- 27 enemy sprites (2 frames each), each with its own silhouette: fanged slime with a skull inside, maned wolves, skeletons (husk / frozen / warrior), 6 distinct knights, demon, wraith, scorpion, sea anglerfish, shark, dragonling, fire/lava/lightning creatures, ghost, echo, void beast...
- 10 boss sprites (56-80 px wide), 2 animation frames, unique silhouettes.
- Hero: 3 classes x male/female x armour tiers a0-a5, 3-frame walk, eyes follow aim, pixel cape, weapons/arms pixelised.
## Files (new, all in js/render/)
pixel-engine.js (ASCII->sprite compiler + painter), pixel-sprites-enemies.js, pixel-sprites-bosses.js,
pixel-sprites-hero.js, pixel-render.js (hooks drawEnemy / drawPlayer0 / drawPlayer / drawWeapon, adds pxBossDraw).
## Edits to existing files
- index.html: 5 new script tags after polish.js.
- characters.js: drawBoss calls `pxBossDraw` first (one line); old vector art stays as fallback.
## Decisions
- Gameplay, hitboxes, saves, controls untouched. Unknown enemy types fall back to old vector art.
- Sprites are authored as ASCII grids (pxS mirrors) or with the pxPaint shape painter; edit a sprite = edit its rows.
- Key legend: B/C auto-shaded body colours, E/e eyes, Q/q glow, W bone, R blood, M/N/m metal, Y/y gold, A/a/g accent.
- Not yet converted: NPCs, merchant, critters, terrain/buildings (still vector).

## Update: whole world pixelated
render() now draws the world layer (terrain, trees, buildings, NPCs, merchant, critters, chests, projectiles, effects) into a half-resolution buffer
and upscales it with nearest-neighbour (pxBegin/pxEnd in pixel-render.js, two one-line hooks in main.js). Lighting, weather, HUD and in-world text stay full-res.

## Update 2: painted environment (js/render/pixel-world.js)
Painted pixel sprites replace vector art for: region decorations (tree, pine, spire, cactus, coral, volcano, dead tree, cloud, void crystal, gold tower - 2 sway frames, 2 variants, recoloured per region),
village tents, hamlet houses, camp pillars, NPCs (Elder Maren, Bryn, generic), villagers, chests, shrines, rabbits, birds.
Castles/keep interiors, water, ground and other structures use the half-resolution pixel filter (not hand-painted yet).

## Update 3: fully responsive + longer weapons
- Canvas now fills its container (no letterbox). js/ui/viewport.js adapts the logical resolution: landscape ~450/540 px tall, portrait 600 px wide with a tall view; light/vignette/pixel buffers rebuild on resize/rotate.
- Portrait touch: game view above the controller pad; menu buttons at the bottom of the view. Landscape touch: compact HUD (no tip box, objective under the stat lines), shoulder buttons moved clear of HUD/minimap.
- Weapons ~50% longer (swords 22-30 -> 34-46, staffs 24 -> 38, bows x1.35) and melee reach +12 to match.
