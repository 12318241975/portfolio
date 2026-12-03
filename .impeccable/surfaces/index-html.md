---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["projects/seepwell.html","reflection.html"]
---

# Surface: Kai Toor ePortfolio (home, project pages, reflection)

Scope and mode: Persuade (home) + Read (project/reflection pages). Audience: APSC 169 marker reading as an industry engineer; later co-op recruiters (mech/aero). Job: understand who Kai is, why engineering, and see Seepwell's process with Kai's role obvious. Constraints in PRODUCT.md (captions required, single-page project, no fabrication, no teammate names, reduced motion).

Kai's steer (decision page + chat, 2026-12-02): "I'd like some interesting animation in the site." Main page: "an eye catching landing page with my name on it that opens up to an about me section. projects are displayed below and explained on separate pages."

## Direction contract

THESIS: The portfolio is a released engineering drawing. The landing is a sheet that plots itself; the About section is the sheet's notes; projects are numbered drawings in a register; a project page is one long sheet with a revision table for how the design changed. Refuses the category default of a photo hero over identical project cards.

OWN-WORLD: Light slate drawing film #E8ECF0, rule grey #C5CED8, steel #5A6B7C, graphite ink #1C2733, drafting blue #1D4F91 for linework and links, markup red #C8372D only for dimensions, leaders, callouts and Kai's-role marks. Archivo (variable width; expanded for display, normal for UI) and Source Serif 4 for running text. Components: sheet border with zone letters/numbers, title block, dimension lines with arrowheads, leader callouts, revision table, drawing register. Square corners, hairline rules, no shadows except paper lift on the sheet.

STORY: In seconds the visitor sees Kai's name in a title block on a drawing of an RC aircraft being plotted; scrolls into his story (why engineering, grandpa, RC plane at 13), skills and interests; picks a project drawing from the register; on Seepwell reads problem to final design through dimensioned visuals and a revision table, Kai's work marked in red; contacts him.

FIRST VIEWPORT: Full-viewport sheet. Zone border on all edges. Field: line drawing (top view) of an RC aircraft, plotted stroke by stroke over ~2.4 s, then red dimension lines extend with values. Bottom-right title block: KAI TOOR at display scale (clamp to ~6rem), "Engineering, UBC Okanagan", sheet/rev cells, tagline cell (TODO). Primary actions in the title block: "Read about me" (scrolls into the sheet notes) and "View projects". Nav as a slim drawing-index strip at top.

FORM: Pick (my top-ranked grounded candidate, Engineering Drawing Sheet), chosen by Kai. seed:f32bc7d544e38113. Signature interaction: plotter draw-on of the landing drawing; on project page, hover a revision row to highlight the changed part. Motion grammar: stroke draw (stroke-dashoffset), dimension extension, one orchestrated moment per page; everything else static. Reduced motion: drawing appears complete.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
