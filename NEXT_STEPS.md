# MIZAN — Next Steps

## For the owner (now)
1. **Upload to GitHub Pages**: follow README.md → "Put it online". Upload the *contents* of MIZAN_PROJECT.
2. Install on Android (Chrome) and iPhone (Safari) and run the phone checklist in TESTING.md. Report results.

## For Claude (Phase 3)
See DEVELOPMENT_ROADMAP.md → "Phase 3 task order" and PROJECT_STATUS.md → "Exact next task".
Rules: add new files to `service-worker.js` APP_FILES + bump CACHE_VERSION; use `navigate()` for screen changes;
render into the `view` passed by the router (fresh container each time); run both test suites; update docs; make ZIP.
