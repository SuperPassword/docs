# Super Password documentation

[Read the documentation](https://superpassword.github.io/docs/) in English, Spanish, Traditional Chinese, French or German.

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` for a local preview or `npm run build` to generate the static site in `dist/`. The site uses Astro Starlight, local SVGs, system fonts and Pagefind search.

Each guide in `src/content/docs/` has matching pages under `es/`, `zh-tw/`, `fr/` and `de/`. Update all translations together. Use only synthetic examples under example.org. Never add credentials, personal information or private infrastructure details.

The build checks page coverage, internal links and contact addresses before publication. GitHub Pages serves the prebuilt `gh-pages` branch. The optional manual publishing workflow requires a trusted self-hosted Linux runner with Node.js 24, npm, Git, GitHub CLI and rsync.
