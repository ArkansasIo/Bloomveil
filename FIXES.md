# Bloomveil — error/warning fixes
- Boot watchdog: loading screen explains CDN/connection failure + reload
  instead of hanging on "Loading…" forever.
- Global error + unhandled-rejection capture surfaced on the boot screen.
- WebGL unavailable message.
- Texture load failures no longer break murals/world (silent fallback).
- Verified: all src/*.js pass node --check; all 28 referenced asset paths
  exist; no console/TODO/FIXME leftovers in game code.
- Known non-defect: audit sandbox blocks Three.js CDN (loading capture).
