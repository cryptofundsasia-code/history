# VietChronicle

An English introduction to Vietnamese history. Open index.html locally or run
`python3 -m http.server 8000` and visit http://localhost:8000/.
No build, database, access key or dependency installation required.

## Publishing

The site works at any subpath. For automatic updates from main, in GitHub
Settings → Pages choose Deploy from a branch → main → / (root) and save.
If Pages uses gh-pages instead, fast-forward that branch after each release
with `git push origin main:gh-pages` from an up-to-date checkout of main.

## Editing

- Add trusted editorial records to stories.js. Keep IDs unique, lowercase and stable for bookmarks and links. Use an integer year for sorting and one of People, Places, Culture or Timeline. All records appear on the timeline. Use null for artwork unless the story matches one of the paintings. Keep at least three illustrated stories. Separate paragraphs with \n. Include an HTTPS reading link and verify dates before publication.
- app.js handles navigation, filtering, accent-insensitive search and device-local bookmarks. No user input is rendered as markup.
- style.css defines the responsive layout. Playfair Display and DM Sans load from Google Fonts with system fallbacks. The WebP illustrations were generated for this project and are interpretive.
- Before release check narrow and wide layouts, timeline filters, searching "Tran Hung Dao", saving a story across reload, and direct links such as #hue.

Navigation inspired by https://hoclichsu.com/. Each entry links to further reading. This is a curated selection, not a comprehensive historical atlas.
