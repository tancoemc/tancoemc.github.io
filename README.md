# Tanco Electromechanical — tancoemc.com

A static bilingual (English / Arabic) site: four pages, no framework, no build step, no server code.

## The pages
- `index.html` — home: hero, the 1980 / 40+ / 35 band, a short about paragraph, the three
  disciplines, a short block on the engineers, and the contact block.
- `about.html` — the full about text, the team, and two photographs.
- `services.html` — the three disciplines with the complete list under each.
- `projects.html` — all thirty-five projects, grouped by six sectors, each with its owner,
  city and works.

## The name
The brand lockup is typeset in text until the image arrives: TANCO at full size, with
ELECTROMECHANICAL set small and letterspaced beneath it. No Arabic line in the lockup, in the
header or the footer. When the image arrives, replace the two spans in `.brand` (in each HTML
file, in both language blocks) with the image; the CSS classes are `.brand__name` and
`.brand__tag`. The footer's plain legal line (`.ftr__legal`) is separate from the lockup and
reads "Tanco Electromechanical · شركة محمود الطناني وشركاه · Cairo, Egypt."
The old logo is still in `assets/img/logo.svg` and `logo.png` if it is needed again.

## Open it
Double-click `index.html`. It works straight from the file, offline, fonts included.

## Put it online
Upload the whole folder to any host (shared hosting, Netlify, Cloudflare Pages, GitHub Pages).
`index.html` must sit at the web root next to the `assets` folder.

## The language switch
Top right: EN / العربية. It swaps the page in place without reloading, and the choice is
remembered as the reader moves between pages.

## What to change, and where
Everything is plain text in the four HTML files, in two places in each: the English block and
the Arabic block.

- **Phone, email, addresses** — search for `tel:+20` and `hossameltanany@tancoemc.com`.
  Phones and email appear in the contact block on the home page and in the footer of every page.
- **Services** — each discipline is a `<ul class="svc-list">`; add or remove `<li>` lines there.
- **Projects** — each project is an `<article class="prow">`: name, owner, city, then the works.
- **Photographs** — in `assets/img/`. They are the best resolution the company profile PDF
  contained; replace with originals when available, keeping the same file names.
  The residential-buildings sector has no photograph yet; drop one in and copy the
  `<figure class="fig fig--sector">` block from the sector above it.

## Notes
- The gold line is `--gold` in `assets/css/site.css`.
- Arabic uses IBM Plex Sans Arabic and a native right-to-left layout, not a mirrored English one.
- Fonts are self-hosted in `assets/fonts/` (SIL Open Font License), so the site needs no
  connection to a font CDN.
- The company profile lists no dates for individual projects, so the projects page shows owner
  and city but no year.
