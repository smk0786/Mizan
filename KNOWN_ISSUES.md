# MIZAN — Known Issues and Limitations

## Open items
1. **jsPDF is not yet in `vendor/`.** This development environment has no internet, so the library couldn't be downloaded. Needed in **Phase 4**. Fix: in a session with internet, download `jspdf.umd.min.js` (2.5.x) and `jspdf.plugin.autotable.min.js` (3.8.x) from cdnjs into `vendor/`, add them to `service-worker.js`, and embed a ₹-capable font (e.g. Noto Sans, OFL licence) in `assets/fonts/`. The owner can also download these two files and attach them to the chat.
2. **Real-phone tests not done.** Install, offline and storage behaviour were verified only in desktop Chromium. The owner must run the checklist in TESTING.md on Android and iPhone.

## Platform limitations (by design, explained to the owner)
- **Reminders:** no timed notifications while the app is closed (that needs a paid/online server). In-app reminders + "Add to Calendar" files are used instead.
- **Storage:** data is on-device only. Clearing site data, deleting the home-screen app, or losing the phone deletes records. Backups are essential.
- **PIN:** a lock screen, not encryption.
- **Opening `index.html` by double-click won't work.** The app must be served over http(s) (local server or GitHub Pages).
- **GitHub Pages (free):** the app's code is public; financial data never leaves the phone.
