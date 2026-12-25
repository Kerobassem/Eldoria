# Release QA: 23 November 2026

## Static start-screen update

The title screen now has New adventure, Save Slots and Controls panels rather than one long scrolling card. Main setup uses two columns in short landscape windows and stacks on portrait. A viewport-fit transform fits the card when it stays readable; very short or narrow windows scroll the card instead of shrinking its controls excessively. The backdrop no longer extends the scrollable area. Full slots switch Begin to the Save Slots panel; existing continue/new/delete confirmation behavior remains.

Verified English/Arabic across 1280x580, 1366x768, 800x450, 390x844, 320x568, 844x390, 667x375 and 360x640, all three panels with filled slots: zero document/menu horizontal or vertical overflow, all visible panel buttons inside viewport, no page exceptions. Additional live resize checks at 1920x1080, 1024x600, 480x320, 280x400 and 390x300. Very small layouts may require scrolling and cannot guarantee normal-size text or touch targets. New Insane mage and return-to-title checked through actual controls. Original 375 regression and 11 soak checks and the 240-visit in-game menu matrix rerun. No Arena changes.

## Current release

- Secondary cooldown reduced from 6 to 2 seconds. Basic-attack recovery after a secondary reduced from 0.65 to 0.35 seconds. Mana remains warrior 10, ranger 12, mage 16. English/Arabic instructions match. Left-click basics and Insane firearms are unchanged.
- Slot reads now handle denied local storage. Full/blocked storage shows a warning on the first failed save. Slot preview dates retain full epoch milliseconds instead of a truncated 32-bit value.
- Starting an adventure, losing focus and hiding the page clear held keyboard attack/movement and touch-stick state. Hiding the page also saves and pauses active play.
- Added a real crystal SVG favicon, description/social-title metadata, canvas fallback text and a JavaScript-required notice. No host-specific canonical/social URL is invented.
- README is now a short release/deployment guide, with honest local-save and browser limits.

## Current automated results

- 375 regression checks passed; zero failed.
- 11 extended soak checks passed; zero failed, including 3,600 update frames with combat/skills/jumps/waypoints, region/boss/ending/NG+ checks and death/revive.
- All JavaScript files passed `node --check`.
- Archive checked for integrity, duplicate paths and non-release files. Only the `eldoria/` tree is shipped.

Regression coverage includes both modes, all ten generated regions, connected enemy/supply placement, quest progression and stuck-save recovery, class disciplines, mode isolation, Normal gun-preset rejection, house minimap colors, cape relocation, castle wildlife across all quality settings, secondary damage/cost/repeat/wall/gun restrictions, trap falloff and storage/focus fixes. These are code-driven tests, not proof of a complete player campaign.

## Current browser checks

Headless desktop Chrome, with real DOM input and canvas rendering. Controlled state setup supplies characters, resources and targets for focused tests.

- Responsive sweep on 7 December: 280x400, 320x568, 360x640, 390x844, 430x932, 480x320, 667x375, 844x390, 1024x600, 1366x768, 1920x1080 and 3840x2160. Canvas backing resolution followed the visible stage aspect within rounding error and stayed capped at 1400x1100. Title controls stayed horizontally within the viewport; short layouts scroll instead of shrinking the card below a usable size. Touch-emulated portrait controller and game-menu/modal bounds checked at 280x400, 320x400, 320x568, 390x844 and 430x932; no page overflow or JavaScript exceptions observed. This is browser emulation, not physical-device certification.
- Actual right mouse clicks and touch Alt taps for warrior/ranger/mage. Targets took damage, mana was spent, cooldown appeared and context menus were suppressed. Repeat secondary succeeds after two seconds; immediate repeat is blocked.
- 240 hub-screen visits: ten screens x three classes x two modes x two languages x desktop/touch profiles. All opened/closed, with no horizontal content overflow in that matrix.
- Each class/mode/profile: forge purchases/upgrades, skill learning/casting, combo, preset, potion, waypoint and save normalization checks passed.
- Insane: all four guns bought/equipped/fired/reloaded; rune/key chain, tank boarding/cannon/hull/parking, blood and save/reload data passed. Normal legacy cleanup remains covered.
- Actual music and SFX toggle clicks changed the correct audio gain buses. Trap sound was silent beyond 110px, quieter with distance, routed to SFX and muted with SFX. This verifies routing, not perceived speaker quality.
- Local plain Python static server at `/eldoria/`, a subdirectory rather than the host root: no failed asset requests, external requests or console/page errors during the game check.
- Three distinct save slots, Normal/Insane mode, gold and disciplines survived reload. Arabic and Very Low settings survived reload. Full timestamps retained. Hidden-page save/pause and focus release verified in browser.
- Simulated denied local storage: New Adventure still starts, save returns failure and the warning appears; no page exception.
- 320x568, 390x844, 667x375 and 844x390 responsive checks: no horizontal page/modal overflow, secondary control inside viewport. Menus scroll in the short portrait game area. Landscape remains recommended.
- Final desktop scene, Arabic portrait hub, Arabic landscape controls and crystal icon inspected as pixels. The game canvas now follows the visible stage aspect ratio; portrait gives a taller, narrower play view, while landscape remains recommended. Browser emulation does not replace physical-device testing.

## Earlier cumulative checks retained

The release includes the earlier fixes for early-supply quest softlock, castle quality/wildlife, discipline retention through NG+, long cape stripe, Normal gun presets, house minimap color, Insane ammo-HUD overlap, nearby resident labels, reachable random placements and Arabic equipment/class/resident terminology.

Prior keyboard/touch runs reached the east-castle Warden, observed real damage, used potion/skill/revive and defeated him with explicitly boosted stats. Prior planner-assisted early-game runs used normal ranger stats/rewards in both modes, defeated the Forest Guardian and reached Shadow Mountains. Those used map-reading automation and some normal game functions, and were not fully human or fully unassisted balance tests.

Prior 4x-CPU Chrome profiling found Low and Very Low lighter than the higher-quality path, with Very Low reducing the terrain cache to about 1.375 MiB versus Low's 5.5 MiB. These are emulated measurements, not physical-phone battery/FPS claims.

## Remaining limits and release guidance

This is a tested static-browser release candidate, not a guarantee of zero bugs. No new full ten-region human playthrough, physical Android/iPhone or hardware-gamepad test, Safari/Firefox run, public-host deployment check, security audit, or store submission has been performed. Browser emulation does not replace a real-device check. Player feedback should guide further balance and device fixes.

Saves are local to a browser profile/site origin, not accounts/cloud saves. Storage denial/fullness, private browsing, data clearing and origin changes can prevent persistence. A local-preview save does not automatically follow a deployment. Keep the final HTTPS address stable, and smoke-test the actual host before announcing it. The app wrapper remains deferred.
