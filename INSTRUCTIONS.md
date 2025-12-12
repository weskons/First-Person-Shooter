# First Person Shooter - Game Design Document

## 1. Game Concept
**Title**: [Project Code: NEON STRIKE]
**Genre**: Fast-paced Arena First-Person Shooter
**Theme**: Abstract Sci-Fi / Cyberpunk. High-contrast neon visuals against dark backgrounds. "Tron-like" aesthetic.
**Core Loop**: Enter arena -> Defeat waves of enemies -> Score points/Upgrade -> Survive.

## 2. Technical Stack
- **Engine**: **Three.js** (WebGL Rendering)
- **Physics**: Simple sphere-AABB collision detection (Custom implementation for performance control, or **Cannon.js** if complexity grows).
- **Language**: JavaScript (ES6+)
- **Build Tool**: Vite (for rapid development)

## 3. Controls
### Movement
- **W / S**: Move Forward / Backward
- **A / D**: Strafe Left / Right
- **Space**: Jump
- **Shift**: Dash / Sprint (Stamina based)
- **C**: Crouch / Slide

### Combat
- **Mouse**: Look / Aim
- **Left Click**: Primary Fire
- **Right Click**: Secondary Fire / Zoom
- **R**: Reload
- **1, 2, 3**: Weapon Switch

### Meta
- **Esc**: Pause / Menu
- **Tab**: Scoreboard / Stats

## 4. Mechanics

### Player
- **Health**: 100 HP. Regenerates after short delay without taking damage.
- **Shield**: 50 SP. Absorbs damage before HP.
- **Movement**: Fast, fluid. Includes air-control and slight bunny-hopping capability.

### weapons
1.  **Pulse Rifle** (Slot 1): Rapid fire, moderate damage, projectile-based energy bolts.
2.  **Railgun** (Slot 2): Slow fire rate, instant hitscan, high damage, requires precision.
3.  **Plasma Grenade** (Slot 3): AOE damage, timed detonation.

### Enemies
- **Drone**: Flying, low health, shoots weak projectiles.
- **Charger**: Ground-based, melee only, rushes player, explodes on contact.
- **Titan**: Slow, high health, heavy projectile attacks.

## 5. UI / HUD
- **Crosshair**: Dynamic (expands on movement/firing).
- **Vitals**: Health and Shield bars (bottom left).
- **Ammo**: Current clip / Reserve (bottom right).
- **Wave Counter**: Top center.

## 6. Audio Design
- **Music**: Synthwave / Darksynth driving beat.
- **SFX**: Digital, crunchy impacts.

## 7. MVP Goals (Phase 1)
1.  Setup Three.js environment.
2.  Implement Player Controller (Movement + Look).
3.  Implement shooting (Raycasting visual debug).
4.  Spawn one static target.
