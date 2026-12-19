# Keyfob / apps site

Static site for `apps.woods-fehr.ca`. Plain HTML, CSS and JS: no build step, no dependencies, no CDN, system fonts only.

## Preview
```
python3 -m http.server 8080 --directory /Users/scott/orca/projects/keyfob/site
```
Open http://localhost:8080/ (serve over HTTP, not `file://`, because roadmap, changelog and the hub read JSON files).

## Layout
- `index.html` hub; cards come from `apps.json` (a static copy is the no-JS fallback)
- `assets/site.css` shared glass styles and light/dark colours
- `keyfob/` landing page (`index.html`, `keyfob.css`, `keyfob.js`), `support/`, `privacy/`
- `keyfob/roadmap.json` items: `title`, `status` (`in-progress`, `planned`, `idea`, `done`), `detail`
- `keyfob/changelog.json` newest first: `version`, `date`, `title`, `notes[]`

## Slug (name still undecided)
The slug is `keyfob` in one place per concern: the folder name `keyfob/` and `"slug"` in `apps.json` (plus the static fallback card in `index.html` and the favicon link). Pages inside the folder use relative links, so to rename: `mv keyfob <new>` then update those spots (`grep -rn keyfob .`). The visible name "Keyfob" is plain text in the page titles and copy.

## Add an app
1. Add an entry to `apps.json` (`status`: `soon` or `live`; `live` cards link to `/<slug>/`; add `icon` for an image, otherwise a coloured initial is used).
2. Add the same card to the fallback list in `index.html`.
3. For a live app, create `<slug>/index.html` (copy `keyfob/` as a starting point; it links `../assets/site.css`).

## Apps with their own domain (e.g. HallHop)
Add `"url": "https://their-domain"` to the app's entry in `apps.json` and set `status` to `live`. The hub card then links straight to that domain. Run `python3 make-redirects.py` to create `<slug>/index.html` redirect stubs, so `apps.woods-fehr.ca/<slug>/` also forwards there. Apps without `url` get their own page folder as above.

## Hosting (GitHub Pages)
`CNAME` (apps.woods-fehr.ca) and `.nojekyll` are in this folder, `404.html` sends strays back to the hub, and every link is relative so pages work at the domain root or any sub-path. See PLAN.md "Website hosting" for the DNS record and steps. `deploy/pages.yml.template` is an optional Actions workflow.

## Notes
- Icon: the Keyfob fob icon, copied from `design/icon/out-keyfob/keyfob-icon-light.svg` into `keyfob/icon.svg` and `favicon.svg`.
- "Infisical" appears only in the subtitle, descriptive copy and the not-affiliated notice.
- Animations pause off-screen, and `prefers-reduced-motion` shows a static final frame.
- Support and privacy pages are placeholders. Not deployed.
