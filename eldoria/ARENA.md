# Eldoria Arena (PvP)

Arena uses the story game's pixel-art heroes, weapons, ground and trees (random region theme per match).
Open the game, press **⚔ ARENA · PvP** on the start screen (or open `index.html?arena`).
Arena is separate from the story: it never reads or changes your saves. Fixed class power, best of 3 rounds, 90 s each.

## Modes
- **Local 2-Player** – same device. Works with no server.
  - P1 keyboard: WASD · F attack · G dash · H skill. P2 keyboard: arrows · `.` attack · `,` dash · `/` skill.
  - Controllers: left stick move, right stick aim, A/RT attack, B/LB dash, X/Y/RB skill.
    Two pads: pad 1 = P1, pad 2 = P2. One pad: it is P2 and the keyboard is P1.
- **Online** – Create Room (share the 4-letter code), Join, or Quick Match. Needs the Arena server (below).
  - PC: WASD/arrows, mouse aim + click (or J/Space), K/Shift dash, L/E skill, or a controller.
  - Phone: joystick + ATTACK / DASH / SKILL buttons (aim is automatic).

## Playing on the same Wi-Fi / hotspot
Two ways, both under Arena:
- **📡 Nearby · same Wi-Fi** – everyone opens the game from the same Arena server (see below) and taps Nearby. Anyone who taps *Host Room* appears in everybody's list; tap a room to join, both press Ready. Needs one PC running the server on that Wi-Fi.
- **📶 Direct · no PC needed** – no server at all, works between two phones on one Wi-Fi or a phone hotspot (game loaded from any web host). One taps Host and sends the short code to the friend (WhatsApp/Share), the friend pastes it, taps *Create reply code* and sends that back; the host pastes it and taps Connect. The host's device runs the match, so the host has zero lag and the guest has about one network hop. Browsers cannot scan a network, which is why this mode swaps codes instead of auto-finding.
If Direct will not connect: both devices must be on the same network, and "guest Wi-Fi / AP isolation" routers block device-to-device traffic (a phone hotspot usually works).

## Run the server (needs Node 16+)
    cd eldoria
    node server/arena-server.js        (Windows: double-click start-arena.bat)
The window prints two links:
- `http://<your-PC-ip>:3000` – you and your brother open this on the **same Wi-Fi** (phones included).
- Different houses/networks: host the folder on a Node host (Render, Railway, Fly.io…; start command `node server/arena-server.js`,
  it reads `PORT`) and both open the https link. Or run a tunnel on the PC (`cloudflared tunnel --url http://localhost:3000` or `ngrok http 3000`)
  and share that link. `node_modules/ws` is already included, so no `npm install` is needed.
If the game is hosted somewhere without the server, paste the server address in Arena > "Server address".

## Combat (Phase 1)
- **Chain:** tap attack 3× – light, light, finisher (finisher = heavy, more hit-stun, hit-stop). Ranged classes get a charged 3rd shot.
- **Hit-stun + combos:** hits stun the target; each extra hit in a combo does less damage (floor 50%) and less stun (floor 40%); a target that recovers gets brief wake-up invulnerability, so combos cannot loop forever.
- **Block (hold):** takes 20% chip damage and drains the Guard meter; at 0 = **Guard Break** (1 s stun). Skills/ultimates marked unblockable ignore block.
- **Perfect counter:** dash in the first 0.1 s of an incoming hit: the hit is negated, the attacker is stunned, you gain Spirit and a damage boost.
- **Spirit meter:** fills when you hit and are hit. At 100 you can use your **ultimate** (Warrior Heaven Splitter, Mage Arcane Nova, Ranger Arrow Storm).
- **Awakening:** once per match below 25% HP (aura, +25% damage, +12% speed, +Spirit).
- **Hit-stop:** heavy hits freeze the sim for 0.07–0.15 s (inside the simulation, so online stays in sync).

## Controls
| | P1 / online PC | P2 (local) | Controller |
|---|---|---|---|
| Move | WASD (online: WASD or arrows) | Arrows | Left stick / D-pad |
| Attack | F (online: J/Space, left click) | . | A / RT |
| Block (hold) | R (online: Q/C, right click) | ; | LT |
| Dash | G (online: K/Shift) | , | B / LB |
| Skill | H (online: L/E) | / | X / RB |
| Ultimate | T (online: R/V) | ' | Y |
Touch: joystick + ATTACK / SKILL / DASH / BLOCK / ULT buttons.

## Tools
`node tools/test-sim.js` – mechanic checks. `node tools/balance.js [--n 200] [--diff 2] [--sim file]` – bot-vs-bot win matrix (bots live in `js/arena/bot.js`).

## How it works
`js/arena/sim.js` is the match simulation, shared by the browser (local) and the server (online). The server is authoritative:
clients send inputs 30×/s, the server steps the match at 30 Hz and sends snapshots at 15 Hz; clients interpolate.
Server: rooms by code, quick-match queue, flood guard, static files only from the game folder (server/ and node_modules/ are blocked).

## Known limits (v1)
1v1 only (2v2 next), no client-side prediction (feels a little delayed on slow links), no reconnect (leaving ends the room), no rankings.

## Controls (Story vs Arena)
| | Story | Arena P1 | Arena P2 | Gamepad |
|---|---|---|---|---|
| Move | WASD / arrows | WASD | Arrows | L-stick |
| Attack | X / click | X (or F) | . | A / RT |
| Dash | Shift | Shift (or G) | , | B / LB |
| Skill | 1 | H (or 1) | / | X / RB |
| Block | right click | R | ; | LT |
| Ultimate | - | T | ' | Y |
