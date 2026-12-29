# ells website

The introduction and download page of [ells](https://github.com/ells-app/ells), for <https://ells-app.github.io>. Static HTML built with Astro: one small inline script (copy buttons, a note for non-Windows visitors), no tracking, fonts included. No AI runs on this site.

Korean is at `/`, English at `/en/`. Pictures with words in them change with the language (`src/assets/shots/<lang>/`); what may move is in `MOTION.md`. All wording is in `src/content/text.ts`; its rules are in `COPY.md`.

## Preview

```powershell
npm ci
```

```powershell
npm run build
```

```powershell
npm run preview
```

Check links after a build with `npm run check:links`.

## What the build reads

- The latest release of the app (GitHub's public API): version, date, file name, size and SHA256. Without a release the page shows no numbers and points to the releases page.
- The site's own commit and the app's version, shown at the end of the line in the footer. Before the first release the version comes from the app's `apps/desktop/package.json`.
- `CHANGELOG.md` of the app for `/news/`: from GitHub, or from `../agentloom-public` while the repository is not public.

The workflow rebuilds once a day so a new release appears by itself.

## Pictures

- `node scripts/capture-app.mjs` retakes the app screenshots. It needs the app repository in `../agentloom` with its web app built (`apps/web/out`) and Microsoft Edge. It uses a temporary data folder and practice-mode replies only.
- `node scripts/shots.mjs` (after a build) saves page pictures to `docs/shots/` and the share pictures to `public/og-ko.png` and `og-en.png`. Build again afterwards.
- Windows warning screenshots: `src/assets/shots/<lang>/smartscreen-<lang>-1.png` and `-2.png`; a language without them shows the Korean ones. The build fails if a placeholder box is left.

## Publishing

Push to a repository named `ells-app/ells-app.github.io` and set Settings, Pages, Source to "GitHub Actions". The workflow in `.github/workflows/pages.yml` does the rest.

## Licenses

MIT. Noto Sans KR and JetBrains Mono are included through `@fontsource` under the SIL Open Font License.
