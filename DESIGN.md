---
name: Kai Toor ePortfolio
description: An engineering portfolio drawn as a released drawing sheet; slate film, graphite ink, drafting-blue linework, markup red for dimensions and Kai's own work.
colors:
  film: "#e8ecf0"
  film-recessed: "#dde3e9"
  sheet: "#f4f6f8"
  rule: "#c5ced8"
  rule-strong: "#93a1b0"
  steel: "#556677"
  ink: "#1c2733"
  drafting-blue: "#1d4f91"
  water: "#3a7fc1"
  markup-red: "#b3302a"
  red-wash: "#f3dcd9"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.75rem, 1.2rem + 5vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 118"
  display-project:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 1.6rem + 6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.8vw, 3.5rem)"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  headline-section:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1.4vw, 2.375rem)"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5625rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title-small:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "0em"
  body:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
  lead:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.5625rem"
    fontWeight: 450
    lineHeight: 1.38
    letterSpacing: "-0.005em"
  caption:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.01em"
  data:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 450
    lineHeight: 1.62
    fontFeature: "'tnum' 1"
rounded:
  none: "0px"
  balloon: "50%"
spacing:
  s-1: "0.25rem"
  s0: "0.5rem"
  s1: "0.75rem"
  s2: "1rem"
  s3: "1.5rem"
  s4: "2rem"
  s5: "3rem"
  s6: "4.5rem"
  s7: "7rem"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.5rem"
    height: "2.75rem"
  button-outline-hover:
    textColor: "{colors.markup-red}"
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.5rem"
    height: "2.75rem"
  button-solid-hover:
    backgroundColor: "{colors.markup-red}"
    textColor: "{colors.sheet}"
  mine-mark:
    backgroundColor: "transparent"
    textColor: "{colors.markup-red}"
    rounded: "{rounded.none}"
    padding: "0.3em 0.55em 0.32em"
  tag:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.5em 0.75em"
  todo-placeholder:
    textColor: "{colors.steel}"
    rounded: "{rounded.none}"
    padding: "{spacing.s3}"
  contribution-panel:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.s4}"
  figure-frame:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    padding: "{spacing.s3}"
  segmented-toggle-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    height: "2.75rem"
  revision-row-active:
    backgroundColor: "{colors.red-wash}"
    textColor: "{colors.ink}"
---

# Design System: Kai Toor ePortfolio

## Overview

**Creative North Star: "The Released Drawing"**

The site is an engineering drawing that has been checked and issued. The landing is a full-viewport sheet with a zone-ticked border that plots its own line drawing of an RC aircraft, then fills in a title block carrying Kai's name. Below it, About is the sheet's notes, projects sit in a numbered drawing register, and a project page is one long sheet with numbered sections, numbered figures, a design-changes table and a contribution panel. Every device on the page is one a drafter would recognise: hairline rules, title-block cells, dimension lines with arrowheads, balloon numbers, a dimensioned plan view, a construction grid on the drawing field.

Density is that of a reading document, not a dashboard: one serif reading column held to 66ch, generous section padding (7rem top on home sections), with drawing apparatus kept at the edges of the reading flow. The palette is cool slate and graphite with one ink colour for linework (drafting blue) and one for markup (red). Red is scarce on purpose: on any screen it marks a measurement, a leader, or something Kai did himself.

Motion is one orchestrated moment per page and otherwise nothing. The landing plots stroke by stroke, then the title block rises in; the project page's only live behaviours are the design-changes table highlight and the seepage diagram's soil toggle. With reduced motion, drawings appear complete.

**Key Characteristics:**
- Light slate film ground, graphite ink, square corners everywhere except balloon numbers.
- Archivo set expanded (118% width) for the big display lines; Archivo at normal width for every label, table and UI string; Source Serif 4 for reading.
- Structure drawn with 1px and 1.5px rules in ink or rule grey; no cards, no rounded panels.
- Drafting blue for linework, links and position state; markup red for dimensions, leaders, Kai's role marks and interaction marks.
- Every figure is captioned; documentary figures carry a bold "Fig. N." number.

## Colors

A cool, low-chroma drawing-office palette: slate film and graphite carry everything, blue draws, red marks up.

### Primary
- **Drafting Blue** (drafting-blue): the drawing's linework. Plotted strokes of the landing aircraft, inline links, section numerals on the project page (01, 02...), the active entry in the project page's sticky section index (text plus a 2px left rule), comparison bar fills, text selection background.

### Secondary
- **Markup Red** (markup-red): the checker's pen. At rest it appears only on dimension lines, arrowheads and dimension values; on leader callouts; and on the contribution panel's border and check icons. There are no inline "My part" tags: Kai removed them as clutter, so his role is stated once in the project hero ("My part: ...") and in full in the contribution panel. In interaction it is the hover colour for links, nav links and buttons, the focus-visible outline (2px, 3px offset), the caret, and the highlight on the design-changes schematic. The pen dot that travels with the landing plot is also red.
- **Red Wash** (red-wash): background of the active design-changes table row, paired with the red part highlight on the schematic beside it.

### Tertiary
- **Water Blue** (water): used only for water inside diagrams (seepage rings, moist-soil zone, water labels). Never UI.

### Neutral
- **Slate Drawing Film** (film): the page ground and the sticky nav (92% mix with transparency, light blur).
- **Recessed Film** (film-recessed): bar tracks and image wells behind register thumbnails.
- **Lifted Sheet** (sheet): the drawing field, title block, figure frames, tags, contribution panel; text colour on solid ink buttons.
- **Rule Grey** (rule): the standard hairline (1px) between sections, table rows and footer cells; the construction grid on the landing field.
- **Hard Rule** (rule-strong): figure frame borders, register row dividers, tag borders, the current-page outline in the site nav, dashed TODO borders, muted comparison bars.
- **Steel** (steel): secondary text, labels, table headers, ledes, centre lines in drawings (4.9:1 on film).
- **Graphite Ink** (ink): body text, headings, heavy rules (1.5px) that open tables, registers and the footer, sheet borders, solid buttons.

### Named Rules
**The Checker's Pen Rule.** Markup red at rest means one of two things: a measurement (dimension, leader, value) or Kai's own work. Section numerals, navigation state, category encodings and decoration never use it. If a new red element is neither a measurement nor Kai's, it is blue, steel or ink.

**The Water Is Water Rule.** Water Blue is for water in diagrams only. Links and linework are Drafting Blue.

## Typography

**Display Font:** Archivo, variable weight 100–900 and width 62–125% (with Helvetica Neue, Arial)
**Body Font:** Source Serif 4, variable weight 200–900 (with Georgia, Times New Roman)
**Label/Data Font:** Archivo at normal width

**Character:** An expanded, heavy grotesque does the job of drawing-title lettering, while a calm text serif carries the story. Archivo at normal width is the drafter's annotation hand: every label, table, button and caption number.

### Hierarchy
- **Display** (800, clamp 2.75rem to 5rem, line-height 0.92, -0.04em, width 118%): Kai's name in the landing title block only. Revealed by a left-to-right wipe.
- **Display, project** (800, clamp 3rem to 6rem, line-height 0.95, -0.04em, width 118%): the h1 of project and reflection pages.
- **Headline** (750, clamp 2.25rem to 3.5rem, 1.1, -0.02em, width 118%): home section h2s and the contact line ("contact big" also uses 118%).
- **Headline, section** (750, clamp 1.75rem to 2.375rem): project-page section h2s beside a blue numeral; reflection h2s; register titles (at title weight).
- **Title** (700, 1.5625rem, -0.01em): h3 sub-sections. Normal width.
- **Title small** (650, 1.25rem): h4.
- **Body** (Source Serif 4, 400, 1.0625rem, 1.62): running text, held to 66ch.
- **Lead** (450, 1.5625rem, 1.38, max 34ch): the bio lead and project pitch (pitch at 1.35, max 30ch).
- **Caption** (Source Serif 4, 0.9375rem, 1.5, max 62ch): figcaptions, with the "Fig. N." number in Archivo 700 and sources in steel.
- **Label** (Archivo 500, 0.875rem, 0.01em, steel, sentence case): title-block cell names, table headers, meta lines, legends.
- **Data** (Archivo 450, 0.9375rem, tabular figures): tables, bars, risk matrix.

### Named Rules
**The Stretched Title Rule.** Only h1, h2 and the contact line are set at 118% width. h3 and below, labels and UI stay at normal width. The expansion is what makes a heading read as drawing lettering; spreading it to small text makes it read as a poster.

**The Sentence-Case Label Rule.** Labels are sentence case, never all caps, never letterspaced into an eyebrow. They name a cell or a column; they do not introduce a heading.

**The Cache-Bust Rule.** Archivo font URLs (in @font-face and preload links) carry `?v=2`. Bump it whenever the font file changes, or returning visitors keep the old narrow-only cut and the 118% width silently fails.

## Layout

A single centred wrap (72rem, with 1.5rem side gutters) holds every section. Reading text is capped at 66ch; section heads at 48rem. Spacing follows the s-1 to s7 scale (0.25rem to 7rem); home sections pad s7 top, s6 bottom; project sections s6 top, s5 bottom; adjacent sections are divided by a rule-grey hairline.

The landing is one full-viewport sheet (100svh). Below 64rem the title block sits under the drawing field; from 64rem the title block becomes a 28rem right column aligned to the bottom, as on a real drawing. The field carries a 48px construction grid faded by a radial mask so it never competes with the drawing.

The project page adds a sticky 12.5rem section index on the left from 70rem; below that it is hidden and the page reads as one column. Two-up figure rows (.two) start at 56rem; the design-changes table and its schematic go side by side at 60rem with the schematic sticky.

Breakpoints in use: 34rem (phone adaptations), 40rem (nav collapses to a toggle; footer becomes 2 x 2), 52rem (register and contact go multi-column), 56rem, 60rem, 64rem (landing sheet layout), 70rem (section index).

### Named Rules
**The Phone-Reads-Everything Rule.** At 34rem and below nothing is shrunk past legibility or pushed off-screen: SVG labels swap to short forms (long and short label pairs), Venn region labels become letters with a key list below, data tables marked as stackable become labelled blocks (each cell prefixed by its column name), risk-matrix headings abbreviate, SVG text is enlarged, and comparison bars stack by container query (30rem container) rather than viewport. New figures and tables must ship their phone form alongside the desktop one.

## Elevation & Depth

Flat by default. Depth comes from rule weight and tone (film behind, lifted sheet in front), not shadow. The one shadow is paper lift on the landing sheet, combined with a film-coloured spread that sits between the sheet's border and its outer outline to make the double border.

### Shadow Vocabulary
- **Paper lift** (`box-shadow: 0 0 0 clamp(6px, 1vw, 12px) var(--film), 0 18px 40px -24px rgba(28, 39, 51, 0.45)`): the landing sheet only.

### Named Rules
**The One Sheet Rule.** Only the landing sheet lifts off the film. Figures, panels, buttons and tables stay flat and are separated by rules.

## Shapes

Square corners throughout (0px): buttons, tags, marks, figure frames, panels, toggles, embeds. The one round form is the balloon number (50%, 2.25rem, 1.5px ink stroke) used on the About notes, as item balloons are on a drawing. Revision letters sit inside an outlined triangle. Borders come in two weights: 1px for hairlines and frames, 1.5px ink for "heavy" rules that open a table, register or footer, and for outlined controls and marks. TODO placeholders use a dashed hard-rule border with fine 45-degree hatching, the drawing convention for an unfinished region.

## Components

### Buttons
Drawing-cell actions: outlined, square, plain.
- **Shape:** square (0px), 1.5px ink border, min-height 2.75rem.
- **Outline (default):** transparent ground, ink text, Archivo 650 0.9375rem, padding 0.75rem 1.5rem.
- **Solid:** ink ground, sheet text. Used for the primary action in a group.
- **Hover / Focus:** on fine pointers, border and text turn markup red (solid: red ground). Press scales to 0.97 over 140ms. Focus-visible is the global 2px red outline.

### Segmented toggle
Ink-bordered pair of buttons divided by a 1.5px rule; the pressed one fills ink with sheet text (aria-pressed). Used for the seepage diagram's dry/moist state.

### Chips (tags)
- **Style:** sheet ground, 1px hard-rule border, Archivo 550 0.9375rem, square. Interests and skills lists only; not interactive.

### Hobbies showcase
Closes the About section after a hairline rule. An h3 at step-3, set at 118% width like the display headings, then a one-sentence lead in body serif. Hobbies sit in two groups, each opened by a steel label over a 1.5px ink rule: "Outdoors" (3-up, minimum 16rem) and "Other hobbies" (4-up from 64rem, pairs on phones). Each tile is a button: a blue two-digit number and the hobby name in Archivo 650 over a hairline, then a 4:3 cover photo. Tiles carry no caption; the name is the label (Kai's choice). Clicking a tile opens a full-screen `popover` spread: the backdrop drops to near-black (rgba(10,14,19,.95)), the hobby name sits top-left with a Close button top-right, the cover photo sits in the middle at its own shape and the rest stack in two side columns (left column sits high, right sits low); side photos are 4:3 crops that shrink to share the screen height, so a hobby can have any number of photos without scrolling and a one-line description sits centred below. The photos fly out from the clicked tile (js/main.js sets --dx/--dy and an order index --i; 560ms ease-out, 45ms stagger from the cover outward); reduced motion gets a plain fade. Close, Escape or a click on empty space dismisses it. Below 48rem the photos stack in one scrolling column. Every photo has alt text; tile covers use empty alt because the tile label names them.


**Adventures strip.** A third group, "Adventures", closes the showcase: two rows of photos (no text on them) that run in opposite directions. They drift at about 20–26 px/s, speed up while the page scrolls (up to roughly 500+ px/s, fading back over about a second) and follow the scroll direction, so scrolling up reverses them. They slow almost to a stop under the pointer so a photo is easy to click. Frames share one height and keep each photo's own width. Click-and-drag (or a sideways swipe) moves a row by hand; on release it glides on with momentum (friction about 0.08 per second, fling capped at 6000 px/s) and the drift eases back in as the glide dies. A press only becomes a drag after 6px, so a plain click still opens the photo, and the click that ends a drag is swallowed. Vertical swipes stay page scrolls (touch-action: pan-y). Clicking one opens the same dark full-screen popover as the hobbies, single photo, with the place as the large title top-left and the year under it. js/main.js clones the set so the loop never shows a gap. Reduced motion: no drift and no momentum; the rows scroll sideways by hand and dragging moves them directly.

**Skills rows.** Each row of the Skills table slides in from the left (3rem, with opacity) as it scrolls into view, scrubbed to the scroll with a CSS view timeline. No JS; browsers without scroll timelines and reduced-motion visitors see the table as is.
### Project page structure (Seepwell)
Built to the assignment criteria: a short story of why, what and how, aimed at a professional engineer. Hero (what it is, plain-language summary, "My part", facts strip), then six sections: 1 Why (need statement, stakeholders, two figures), 2 How it works (plain-language explanation beside the interactive cross-section and animation, for non-engineers), 3 How we got there (seven numbered steps from planning through ideas, risk tests, three prototypes and the seepage test, closed by the "What changed, and why" table), 4 Final design and results, 5 My main contributions, 6 Next steps (with team video and sources). Text stays short; the figures and their captions carry the engineering detail. The risk matrix, mitigation table and riskiest-assumption table were cut (their decisions live in captions and the design-changes table).

### Gantt chart (Seepwell)
Step 1 of "How we got there", "Plan the work", shows the team's real Gantt chart from Report 2 (Fig. 6) instead of a redrawn chart: two upright screenshots (Reports 1–2 and Reports 3–5) on white behind a two-way segmented switch (ink border, the selected half filled ink; radio inputs, CSS-only via :has). Clicking the chart opens that half full size, since the text is small at column width. The screenshots carry task names and dates only; the WBS and network-diagram images are not used because they name teammates.

### Contribution panel
A full 1.5px markup-red border around a sheet panel (padding 2rem), list items with red stroked check icons. Never a coloured side stripe.

### Figures
- **Frame:** sheet ground, 1px hard-rule border, optional 1.5rem padding for drawings; video wells are dark.
- **Caption:** always present. On project and reflection pages it opens with "Fig. N." in Archivo 700, then a descriptive sentence, then sources in steel. Estimates say "Estimate" in bold inside the caption.

### Tables
Data tables, the skills spec table and the design-changes table share one form: Archivo, tabular figures, a 1.5px ink rule on top, hairline rows, steel label-sized headers, no zebra, no fills. Numbers right-align.

### Navigation
- **Site nav:** a slim sticky strip (3.5rem) on translucent film with a hairline bottom. Name left in Archivo 750; links right in Archivo 550. The current page is an outlined cell (1px hard rule); hover turns text red. Below 40rem the links collapse behind an outlined "Menu" toggle into a full-width drop panel.
- **Section index (project page, 70rem+):** sticky list with a hairline left rule; numerals in tabular figures; the current section is ink 650 text with a 2px drafting-blue left rule and blue numeral.

### Drawing register (signature)
Projects listed as register rows, not cards: 1.5px ink rule on top, hard-rule dividers, a steel drawing number, a 16:9 thumbnail in a recessed well, title, label meta lines and a blue "open" link. The whole row is the hit area; hover scales the thumbnail to 1.025 over 500ms and turns the link red. New projects copy a row.

### Title block (signature)
Grid of ink-ruled cells, each a steel label over an Archivo 600 value. Used on the landing (name, programme, heading for, page / date, actions). The site footer on every page is a single cell: "Page" over links to About, Seepwell and Reflection. Kai asked for no revision marks, course line or "drawn by" anywhere: they read as clutter.

### Design-changes table (signature)
Numbered steps (1 to 6) in bold tabular figures; no revision letters or triangles. Hovering or focusing a row (rows are keyboard focusable) washes the row in red-wash and highlights the matching part on the adjacent schematic in markup red while other parts dim to 35%.

### Landing plot (signature motion)
Every plotted path has pathLength 1 and draws via stroke-dashoffset (1100ms, ease-in-out), staggered in seven delay steps from 150ms to 2400ms; hidden and centre lines fade; dimensions, arrowheads and values follow; a red pen dot travels the path; the name wipes in, then title-block rows rise (6px, 500ms ease-out). The animation runs only when an inline head script adds `plot-ready` to the html element, which it skips for prefers-reduced-motion and for any URL containing `?static`. Without the class the drawing is simply complete.

### TODO placeholder
Dashed hard-rule border, light hatching, steel Archivo text with an ink strong line naming what is missing. The honest form for absent content (headshot, video, data still to come). Never replaced with stock or invented content.

### Open opportunities (not shipped)
Optional ceiling notes from the finish review, recorded so a future editor can pick them up. None of these exist in the build and none is a rule yet:
- Carry the zone-ticked sheet frame down the whole project page, not just the landing.
- Add detail-bubble labels (circled detail references) on project photos.

## Do's and Don'ts

### Do:
- **Do** give every figure a caption, and give every project and reflection figure a bold "Fig. N." number with a descriptive sentence. Captions are a graded requirement; no edit may remove one.
- **Do** keep markup red to dimensions, leaders, Kai's own work marks and interaction states (hover, focus, active highlight).
- **Do** use drafting blue for section numerals, the current-section rule in the index, links and linework.
- **Do** set h1, h2 and the contact line in Archivo at 118% width, and bump the `?v=` query on Archivo URLs whenever the font file changes.
- **Do** ship a phone form with every new figure or table: long and short SVG labels, a letter key for crowded diagrams, stackable labelled table rows, container-query bars.
- **Do** label estimates as estimates in the figure or table where they appear.
- **Do** mark missing content with the hatched TODO placeholder.
- **Do** keep motion to one orchestrated moment per page, gated by `plot-ready` (or an equivalent class) so reduced motion and `?static` show the finished drawing.
- **Do** separate content with 1px rule-grey hairlines and open tables and registers with a 1.5px ink rule.

### Don't:
- **Don't** use markup red for section numbers, nav state, category colours or decoration.
- **Don't** name teammates anywhere: not in captions, tables, alt text or metadata.
- **Don't** round corners, add card shadows, or put content in floating cards; only the landing sheet lifts.
- **Don't** draw a coloured side stripe on panels; the contribution panel gets a full red border.
- **Don't** set labels in all caps or letterspace them into eyebrows above headings.
- **Don't** use Water Blue outside diagrams of water.
- **Don't** fill gaps with invented data, stock photos or placeholder people.

### Navigation and the reflection link
The top bar carries About, Projects and Contact only. The reflection belongs to the Seepwell project, so the Seepwell page ends with a "Next" block (steel label, h2 "Reflection", one line, solid button "Read my reflection") after the last section's hairline. The footer Page links still list About, Seepwell, Reflection.
