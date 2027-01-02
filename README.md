# Native Projects

Official site for fifteen experimental, open-source console research projects:

| Project | Console | Approach |
|---|---|---|
| [x360-native](https://github.com/fabegalo/x360-native) | Xbox 360 | PowerPC AOT → C++, ReXGlue runtime, original Dashboard 17559 |
| [ps2-native](https://github.com/fabegalo/ps2-native) | PlayStation 2 | EE/IOP/VU AOT via PS2Recomp, native HLE, original BIOS/Browser |
| [xone-native](https://github.com/fabegalo/xone-native) | Xbox One | x86-64 ERA execution, KernelX/WinRT, original dashboard, Guide and Settings |
| [ps3-native](https://github.com/fabegalo/ps3-native) | PlayStation 3 | PPU/SPU AOT via ps3recomp, RSX, original XMB as a diagnostic |
| [megadrive-native](https://github.com/fabegalo/megadrive-native) | Mega Drive / Genesis | 68000/Z80 offline AOT with an integrated ares hardware runtime |
| [snes-native](https://github.com/fabegalo/snes-native) | Super Nintendo / Super Famicom | 65C816/SPC700 offline AOT with an integrated ares hardware runtime |
| [psp-native](https://github.com/fabegalo/psp-native) | PlayStation Portable | Allegrex offline AOT on a PSPRecomp core, original XMB |
| [psvita-native](https://github.com/fabegalo/psvita-native) | PlayStation Vita | ARM/Thumb offline AOT, original SceLibKernel, home screen and LiveArea |
| [n64-native](https://github.com/fabegalo/n64-native) | Nintendo 64 | VR4300/RSP offline AOT via N64Recomp, paraLLEl-RDP on Vulkan, original IPL3 boot |
| [ps1-native](https://github.com/fabegalo/ps1-native) | PlayStation | R3000A offline AOT with its own translator, hardware code adapted from ares, games started from the original menu |
| [xbox-native](https://github.com/fabegalo/xbox-native) | Xbox | x86 offline AOT with a fork of xboxrecomp on Direct3D 11, original dashboard and first games on Windows x64 |
| [nes-native](https://github.com/fabegalo/nes-native) | NES / Famicom | 6502 offline AOT with an ares hardware runtime, first cartridges and the original Disk System BIOS on Windows x64 |
| [dreamcast-native](https://github.com/fabegalo/dreamcast-native) | Dreamcast | SH-4 and ARM7 offline AOT, the original boot ROM and a first game on Windows x64 |
| [neogeo-native](https://github.com/fabegalo/neogeo-native) | Neo Geo AES / MVS | Just started: read-only check of NeoSD files and ROM sets, AOT planned |
| [switch-native](https://github.com/fabegalo/switch-native) | Nintendo Switch | Just started: library and read-only check of NRO, NSO, NSP and XCI files, AOT planned |

**Live site:** https://fabegalo.github.io/native-projects/ (English) · https://fabegalo.github.io/native-projects/pt-br/ (Português)

## Stack

- Vite + React 18 + TypeScript, React Router.
- Every route is **prerendered at build time** (`scripts/prerender.mjs`) to static HTML with its own title, description, canonical, `hreflang` and Open Graph tags, then hydrated in the browser.
- No backend. GitHub data (stars, releases, last commit) is fetched **at build time** by `scripts/fetch-github.mjs` and stored as a static snapshot in `src/data/github-snapshot.json`. If the API is unavailable or rate limited, the previous snapshot is kept and marked stale — the build never fails because of GitHub. No token ever reaches the browser.
- Self-hosted variable fonts, inline SVG artwork, CSS-only animations that switch off under `prefers-reduced-motion`.

## Structure

```
src/
  data/projects.ts          Project content (EN + PT-BR), sourced from each repo's README/STATUS
  data/github-snapshot.json Build-time GitHub snapshot
  data/media.json           Dimensions of the imported banners and captures
  i18n/strings.ts           UI copy; Portuguese is type-checked against English
  components/               Header, Footer, ProjectCard, Gallery (lightbox), Motif, HeroDie…
  pages/                    Home, ProjectPage, About, Contribute, FAQ, NotFound
  seo.ts                    Per-route metadata shared by the prerender and the client
public/media/<project>/     Official banners and real captures, converted to WebP
scripts/
  fetch-github.mjs          GitHub snapshot (run by CI before each build)
  prerender.mjs             Static HTML per route, 404.html, sitemap.xml, robots.txt
  optimize-images.mjs       One-shot import of banners/captures from the project repos
  brand-assets.mjs          Favicons, manifest and home Open Graph image
```

## Develop

```sh
npm ci
npm run dev          # http://localhost:5173/native-projects/
npm run build        # typecheck + client build + prerender into dist/
npm run build:fresh  # refresh the GitHub snapshot first
npm run preview
```

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`, on manual dispatch and once a day (to refresh the snapshot). Pages must use **GitHub Actions** as its source.

## Content rules

Content must match what the project repositories document. Do not add compatibility, gameplay, FPS, platform or release claims that the repositories do not make; real captures only; a screen drawn by a project itself must be labelled as a recreation. Banners and captures come from the project repositories; game and system imagery belongs to its respective owners.

Not affiliated with Microsoft, Sony, Sega, Nintendo or SNK. Console names and marks belong to their owners.

## License

Site code: [BSD-3-Clause](LICENSE). Each project keeps its own license.
