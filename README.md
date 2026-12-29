# Tone

Minimal Astro blog starter with quiet defaults.

<p>
  <a href="https://hanityx.github.io/astro-tone/">Live demo</a> ·
  <a href="https://astro.build/themes/details/tone/">Astro themes directory</a> ·
  <a href="https://github.com/new?template_name=astro-tone&template_owner=hanityx">Use this template</a>
</p>

![Tone responsive preview](.github/assets/astro-tone-showcase-1600x900.png)

## Features

- Responsive Astro 7 static site
- Markdown and MDX posts in `src/content/posts`
- Posts index with category filters and inline list search
- `/search` route powered by Pagefind
- `Cmd`/`Ctrl` + `K` command palette for quick post search
- Dark mode with CSS tokens
- Custom code block theme via Expressive Code
- Related posts, RSS, sitemap, Open Graph metadata, and JSON-LD
- Optional giscus comments, disabled by default
- Optional per-post scroll-to-dark reading effect (`focusEffect: 'scroll-dark'`)

### Command palette

Open quick post search with `Cmd`/`Ctrl` + `K`.

<p>
  <img src=".github/assets/command-palette-light-1600x900.png" alt="Tone command palette in light mode" width="49%" />
  <img src=".github/assets/command-palette-dark-1600x900.png" alt="Tone command palette in dark mode" width="49%" />
</p>

<details>
<summary>Performance Snapshot</summary>

Measured with Lighthouse 12.8.2 against a local production preview of the sample content, May 20, 2026.

| Surface | Mode    | Performance | Accessibility | Best Practices | SEO | FCP    | LCP    | CLS | TBT  |
| ------- | ------- | ----------- | ------------- | -------------- | --- | ------ | ------ | --- | ---- |
| Home    | Mobile  | 100         | 100           | 100            | 100 | 830 ms | 981 ms | 0   | 0 ms |
| Home    | Desktop | 100         | 100           | 100            | 100 | 228 ms | 249 ms | 0   | 0 ms |
| Post    | Mobile  | 100         | 100           | 100            | 100 | 1.21 s | 1.36 s | 0   | 0 ms |
| Post    | Desktop | 100         | 100           | 100            | 100 | 349 ms | 372 ms | 0   | 0 ms |

Reproduce locally with `npm run build && npm run preview`, then run
Lighthouse against the preview URL.

</details>

## Quick Start

Requires Node.js 22.22.0 or newer.

Create with the Astro CLI:

```bash
npm create astro@latest astro-tone -- --template hanityx/astro-tone
cd astro-tone
npm run dev
```

Or clone it directly:

```bash
git clone https://github.com/hanityx/astro-tone.git
cd astro-tone
npm install
npm run dev
```

The dev server runs at `http://localhost:4321` (Astro picks the next free
port if it is taken).

Before publishing your own site, update `astro-theme-config.ts`, replace the
sample posts and assets, then run `npm run check && npm run build`.

## Commands

| Command            | Action                                         |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Start the local dev server                     |
| `npm run build`    | Build the site and generate the Pagefind index |
| `npm run preview`  | Preview the production build                   |
| `npm run check`    | Run Astro type checks                          |
| `npm run lint`     | Run ESLint                                     |
| `npm run lint:css` | Run Stylelint                                  |
| `npm run format`   | Format source files with Prettier              |

## Customize

Most site-level settings live in `astro-theme-config.ts`.

The bundled [setup post](src/content/posts/getting-started-v2.md) walks through
configuration, the project structure, writing posts, replacing the samples,
deployment, and optional giscus comments.

## Deploy

Tone builds as a static site.

| Setting          | Value           |
| ---------------- | --------------- |
| Build command    | `npm run build` |
| Output directory | `dist`          |

The starter supports domain-root deploys and GitHub Pages project paths. A
GitHub Pages workflow is included (`.github/workflows/deploy.yml`); it derives
the site URL and base path from the repository name, so project pages work
without extra configuration.

## License

MIT licensed.
