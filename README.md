<div align="center">

<img src="keyfob/icon.svg" alt="Keyfob app icon" width="128" height="128">

# Keyfob

**Secrets client for Infisical**

A native SwiftUI app for iPhone, iPad and Mac. Browse, search, reveal, copy and edit your secrets, locked behind Face ID.

![iPhone](https://img.shields.io/badge/iPhone-supported-0F3D4C) ![iPad](https://img.shields.io/badge/iPad-supported-0F3D4C) ![macOS](https://img.shields.io/badge/macOS-supported-0F3D4C) ![SwiftUI](https://img.shields.io/badge/Swift-SwiftUI-F05138?logo=swift&logoColor=white) ![Privacy: Data Not Collected](https://img.shields.io/badge/Privacy-Data%20Not%20Collected-2E7D32)

[Website](https://apps.woods-fehr.ca/keyfob/) · [Roadmap](https://apps.woods-fehr.ca/keyfob/roadmap/) · [Changelog](https://apps.woods-fehr.ca/keyfob/changelog/) · [Privacy](https://apps.woods-fehr.ca/keyfob/privacy/) · [Support](https://apps.woods-fehr.ca/keyfob/support/)

</div>

---

## Status

Keyfob is a **free beta**, coming to TestFlight soon. There is no public beta link yet. Follow the [website](https://apps.woods-fehr.ca/keyfob/) for news.

## Features

- **Locked by default.** Face ID or Touch ID lock, with an optional delay before it locks again.
- **Browse, search, reveal, copy.** Values stay hidden until you reveal them. Copies are concealed from the clipboard history and cleared after 60 seconds.
- **Works offline.** An encrypted, read-only cache keeps your secrets available without a connection.
- **Menu bar quick search (Mac).** A global shortcut opens a search popover you can drive entirely from the keyboard.
- **Edit with confidence.** Create and edit secrets, save one to several environments at once, and generate a random value.
- **Easy setup.** Pair with a QR code or link. Optional iCloud Keychain sync.
- **Widgets and Shortcuts.**
- **Multiple servers.** Switch between Infisical servers, each with its own lock and cache.
- **Light and dark.**

## Screenshots

All screenshots use Keyfob's built-in Demo mode with fictional sample data.

### iPhone

| Secrets | Secret | New secret | History | Settings |
| :---: | :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/iphone-1-secrets.jpg" width="160"> | <img src="docs/screenshots/iphone-2-secret.jpg" width="160"> | <img src="docs/screenshots/iphone-3-new-secret.jpg" width="160"> | <img src="docs/screenshots/iphone-5-history.jpg" width="160"> | <img src="docs/screenshots/iphone-7-settings.jpg" width="160"> |

### iPad

<p align="center"><img src="docs/screenshots/ipad-5-history.jpg" width="560" alt="Keyfob on iPad: history"></p>

### Mac

| | |
| :---: | :---: |
| <img src="docs/screenshots/mac-7-popover.jpg" alt="Quick search panel"><br>Quick search panel | <img src="docs/screenshots/mac-1-project.jpg" alt="Project view"><br>Project view |
| <img src="docs/screenshots/mac-2-secret.jpg" alt="Secret detail"><br>Secret detail | <img src="docs/screenshots/mac-3-new-secret.jpg" alt="New secret"><br>New secret |
| <img src="docs/screenshots/mac-4-history.jpg" alt="History"><br>History | <img src="docs/screenshots/mac-5-stats.jpg" alt="Stats"><br>Stats |
| <img src="docs/screenshots/mac-6-settings.jpg" alt="Settings"><br>Settings | |

## Security and privacy

- No analytics and no tracking.
- No data collected: once Keyfob ships on the App Store, its privacy label will say **Data Not Collected**.
- Connections use HTTPS only.
- Secret values are never written to history or shown in widgets.
- The offline cache is encrypted on the device.

Read the full [privacy policy](https://apps.woods-fehr.ca/keyfob/privacy/).

## Support

Questions, bugs and ideas: [open a GitHub issue](https://github.com/scottwf/keyfob-site/issues). More on the [support page](https://apps.woods-fehr.ca/keyfob/support/). Please never paste real secrets into an issue.

## Not affiliated

Keyfob is an independent client. It is not affiliated with, endorsed by or sponsored by Infisical. Infisical is a trademark of its owner.

## Source and license

The app's source code is private and is not published. This repository holds only the Keyfob website. No license is granted beyond viewing the website content; all rights reserved.

---

## Developing this site

Static site for `apps.woods-fehr.ca`. Plain HTML, CSS and JS: no build step, no dependencies, no CDN, system fonts only.

### Preview
```
python3 -m http.server 8080 --directory <path-to-site-folder>
```
Open http://localhost:8080/ (serve over HTTP, not `file://`, because roadmap, changelog and the hub read JSON files).

### Layout
- `index.html` hub; cards come from `apps.json` (a static copy is the no-JS fallback)
- `assets/site.css` shared glass styles and light/dark colours
- `shownotes/`, `savagelove/` single promo pages (shared `assets/promo.css`)
- `wedo/`, `tapout/`, `shield-core/` the other app pages
- `keyfob/` product page (`index.html`, `keyfob.css`, `keyfob.js`, `og.png` share image), `roadmap/`, `changelog/`, `support/`, `privacy/`
- `keyfob/roadmap.json` items: `title`, `status` (`in-progress`, `planned`, `idea`, `done`), `detail`
- `keyfob/changelog.json` newest first: `version`, `date`, `title`, `notes[]`

### Slug (name still undecided)
The slug is `keyfob` in one place per concern: the folder name `keyfob/` and `"slug"` in `apps.json` (plus the static fallback card in `index.html` and the favicon link). Pages inside the folder use relative links, so to rename: `mv keyfob <new>` then update those spots (`grep -rn keyfob .`). The visible name "Keyfob" is plain text in the page titles and copy.

### Add an app
1. Add an entry to `apps.json` (`status`: `soon` or `live`; `live` cards link to `/<slug>/`; add `icon` for an image, otherwise a coloured initial is used; add `badge` for a small status label such as "Private beta").
2. Add the same card to the fallback list in `index.html`.
3. For a live app, create `<slug>/index.html` (copy `keyfob/` as a starting point; it links `../assets/site.css`).

### Apps with their own domain (e.g. HallHop)
Add `"url": "https://their-domain"` to the app's entry in `apps.json` and set `status` to `live`. The hub card then links straight to that domain. Run `python3 make-redirects.py` to create `<slug>/index.html` redirect stubs, so `apps.woods-fehr.ca/<slug>/` also forwards there. Apps without `url` get their own page folder as above.

### Hosting (GitHub Pages)
`CNAME` (apps.woods-fehr.ca) and `.nojekyll` are in this folder, `404.html` sends strays back to the hub, and every link is relative so pages work at the domain root or any sub-path. See PLAN.md "Website hosting" for the DNS record and steps. `deploy/pages.yml.template` is an optional Actions workflow.

### Notes
- Icon: the Keyfob fob icon, copied from `design/icon/out-keyfob/keyfob-icon-light.svg` into `keyfob/icon.svg` and `favicon.svg`.
- "Infisical" appears only in the subtitle, descriptive copy and the not-affiliated notice.
- Animations pause off-screen, and `prefers-reduced-motion` shows a static final frame.
- Support and privacy pages are placeholders. Not deployed.
