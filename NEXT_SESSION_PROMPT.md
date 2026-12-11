# Paste this into a new Claude conversation (with the latest handover ZIP attached)

---

I am continuing development of **MIZAN**, an offline personal finance PWA (vanilla JS + IndexedDB). The attached ZIP contains the complete project and its handover documents. I am a beginner, so explain things simply.

Please:
1. Unzip the attachment. Read, in order, from `MIZAN_PROJECT/`: HANDOVER_INSTRUCTIONS.md, PROJECT_STATUS.md, REQUIREMENTS.md, DEVELOPMENT_ROADMAP.md, BUSINESS_RULES.md, DATABASE_SCHEMA.md, KNOWN_ISSUES.md, TESTING.md and `docs/MASTER_PROMPT.md` (my original full brief).
2. Inspect the complete source code and understand the existing architecture.
3. Run the tests (`node tests/run-tests.js`, plus `node tests/browser-tests.cjs` if Playwright is available) to confirm the current state.
4. **Do not redesign the app or regenerate working modules.**
5. Before writing code, briefly tell me: what is completed, what is working, what is incomplete, known bugs, and the exact next task (from PROJECT_STATUS.md).
6. Then continue development from that exact next task, phase by phase, following the working rules in my brief.
7. At the end of the phase, or when I type **HANDOVER NOW**, update all the documents and create a new handover ZIP with `scripts/create-handover.py`.

---
