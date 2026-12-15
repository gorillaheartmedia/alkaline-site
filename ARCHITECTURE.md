# Alkaline Philosophy architecture

The site remains a dependency-free static HTML project. `admin-server.js`, `editor.html`, and `generate-post.js` continue to provide the local publishing workflow; article HTML files remain the source of truth.

The redesign adds shared `editorial.css` and `site.js` assets for the public pages. This avoids a framework migration and keeps every existing route deployable on any static host. The pre-redesign state is recoverable from the Git commit immediately preceding this redesign (`main` was clean except for the existing untracked `.vscode/` directory).

`reading-room.html` uses local, typographic placeholder covers because no licensed cover artwork was present. The entries are explicitly presented as a demonstration collection and contain no fabricated quotations or bibliographic claims.

The Study Desk source of truth is `study-prompts.json`. `study-prompts-data.js` is a browser-readable snapshot that allows `study-desk.html` to work when opened directly through `file://`, where browsers prohibit JSON fetching. The administrative server rewrites both files together after every prompt or Current Inquiry change. HTTP visitors use the JSON source directly; filesystem visitors use the synchronized script snapshot.
