# Kai Toor: Engineering ePortfolio

Plain HTML + CSS + a little vanilla JS. No build step: edit a file, refresh the browser.

```
index.html              Landing sheet + About + Projects + Contact
projects/seepwell.html  Seepwell project (everything on one page)
reflection.html         Reflection video + written summary
css/style.css           The one stylesheet (colours, fonts, spacing at the top in :root)
js/main.js              Nav toggle, sheet zone markers, project-page interactions
assets/img/             Images (WebP)
assets/video/           MP4 animations
assets/fonts/           Archivo + Source Serif 4 (self-hosted)
```

`media/`, `answers.txt` and the brief are in `.gitignore` on purpose: the design reports contain teammates' phone numbers and emails. Never commit them.

## Preview locally

Open `index.html` in a browser, or run a tiny server (needed for some browser tests):

```
python -m http.server 5510 --bind 127.0.0.1
```

then visit http://127.0.0.1:5510/

## Add a new project card

1. In `index.html`, find the block between `PROJECT CARD: copy from here` and `copy to here`.
2. Copy the whole `<article class="register__row"> ... </article>` and paste it right below.
3. Change the number (`002`), image, alt text, title, link, description and the meta lines.
4. Make the project page: copy `projects/seepwell.html` to `projects/your-project.html`, then replace the content section by section. Keep every image inside a `<figure class="fig">` with a `<figcaption>`.

## Swap or add an image

1. Export at a sensible size (about 1600 px wide for full-width images, 900 px for half-width).
2. Convert to WebP (Squoosh.app works well) and save in `assets/img/` with a descriptive name.
3. In the HTML, update `src`, `width`, `height` and the `alt` text (say what the image shows).
4. Add `loading="lazy"` to any image that isn't near the top of the page.

Headshot: `assets/img/kai-headshot.webp` (800 × 1000, 4:5), shown at the top of About.

Hobby photos: in `index.html` under **Hobbies**, each hobby is one `<li>` with a tile button and a full-screen photo spread. The tile shows `assets/img/hobby-NAME-cover.webp` (800 × 600). The spread holds any number of photos: `hobby-NAME-1.webp` is the cover in the middle (`hpop__main`), and the rest (`-2`, `-3`, …) go in the two side columns (`hpop__side--l` and `hpop__side--r`), alternating left and right; the side photos shrink to share the screen height. Every `<img>` needs alt text. The text under the photos is the `<p class="hpop__text">` line. To add a hobby, copy a whole `<li>` and give its `popovertarget` and `id` a new matching name.

Adventure photos: under **Adventures** each photo is a `<button class="adv__item">` in one of the two strips (top: Canada, bottom: abroad) plus a matching popover (`adv-01` to `adv-35`). Each uses `assets/img/adventure-NN-sm.webp` (360px tall, in the strip) and `adventure-NN.webp` (1800px, in the popover). The popover shows the place (the `<h4>`) and year (`hpop__date`). To add one, copy a button and its popover and give them the next number. Strip location data (EXIF/GPS) from any photo before adding it: the site copies here have none.

## Embed the reflection video

1. Upload to YouTube (Unlisted is fine).
2. In `reflection.html`, find `TODO Q25`, delete the placeholder `<div class="todo">`, and uncomment the `<iframe>`.
3. Replace `VIDEO_ID` with the code after `youtu.be/` in the share link.

## Deploy to GitHub Pages

1. Create a GitHub repo (for example `portfolio`) and push this folder:
   ```
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. On GitHub: Settings > Pages > Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`.
3. After a minute the site is live at `https://<your-username>.github.io/portfolio/`.

All links are relative, so it works from any folder name.

## Still to fill in (search the HTML for `TODO`)

| Where | What |
|---|---|
| `index.html` Adventures | Thailand photo, once the year is known (optional) |
| `projects/seepwell.html` Results | Life-cycle / Report 5 takeaways (Q20) |
| `reflection.html` | Video, plus What? / So what? / Now what? / Information gap notes (Q25, Q26) |

### Seepwell tagline

Current: "A simple subsurface watering system that keeps farms growing through drought." It sits under the title in `projects/seepwell.html` (`proj-hero__pitch`). The project card in `index.html` has its own longer line: "A simple subsurface watering system to support farms during drought. Water seeps through buried clay pipes and is delivered right at the roots, fighting evaporation losses." Alternatives considered:

- Simple subsurface watering for farms facing drought.
- Watering crops from below the ground: a simple answer to drought on farms.
- Subsurface clay-pipe irrigation: a simple way to keep crops alive through drought.

## Notes on the design

- The look is an engineering drawing: slate drawing film, graphite ink, drafting-blue lines, and markup red reserved for dimensions and for Kai's own work (the contribution panel).
- The landing drawing "plots" itself on load. Visitors with reduced motion turned on see it finished straight away. Add `?static` to the URL to skip the animation.
- Colours, fonts and spacing are CSS variables at the top of `css/style.css`.
- After editing `css/style.css`, bump the version on the stylesheet link in all three pages (currently `style.css?v=14` and `main.js?v=6`; raise the number after each edit). Otherwise browsers that already visited may keep showing the old styles.
