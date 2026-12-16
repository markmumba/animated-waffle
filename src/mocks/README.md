# Mock data

Stand-in data until the real sources are connected. Read it only through `src/lib/data/`; see `docs/DATA-SOURCES.md`.

- `crm/` — JSON in the exact response shapes `nudipu-api` returns. The numbers are made up.
- `cms/` — content that will move into Payload CMS. Copy is placeholder from the design mockups unless it was supplied by NUDIPU; text marked `[Placeholder story]` must be replaced before launch.
- `cms/wp/` — real content imported from nudipu.org by `scripts/import-wordpress.py`. Don't edit by hand; rerun the script.
