# MIZAN — Handover Instructions

## For the owner: continuing in a new Claude chat
1. Start a new conversation with Claude.
2. **Attach the latest `MIZAN_HANDOVER_vX.X_YYYY-MM-DD.zip`.**
3. Paste the text inside `NEXT_SESSION_PROMPT.md` as your first message.
4. Claude will report what's done and what's next, then continue.

Keep every ZIP you receive (for example, in Google Drive). Each one is a full restore point.

## ZIP layout
```
MIZAN_HANDOVER/
  MIZAN_PROJECT/   ← complete working source code (also contains all docs)
  HANDOVER/        ← copies of the status documents, for quick reading
```

## For the next Claude session: ground rules
- The source of truth is the files, not memory. Read the documents listed in NEXT_SESSION_PROMPT.md.
- Do **not** redesign or regenerate working modules. Extend them.
- Money is integer paise. Balances are computed, never stored. Follow BUSINESS_RULES.md.
- Schema changes require a new migration + `DB_VERSION` bump + DATABASE_SCHEMA.md update.
- Any new app file must be added to `APP_FILES` in `service-worker.js`, and `CACHE_VERSION` bumped (a test enforces the list).
- Never mark a test passed unless it was run. Record results in TESTING.md.
- At the end of each phase: update the docs, bump the version, and run `python3 scripts/create-handover.py`.

## Creating a handover ZIP
From the `MIZAN` folder: `python3 scripts/create-handover.py`
It verifies the required files and prints the ZIP path.
