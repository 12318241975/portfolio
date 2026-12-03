/* Kai Toor ePortfolio: small, dependency-free behaviours.
   Everything here is progressive: the pages read fine with JS off. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile nav toggle ---------- */
  document.querySelectorAll("[data-nav]").forEach(function (nav) {
    var btn = nav.querySelector(".site-nav__toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", String(!open));
      btn.setAttribute("aria-expanded", String(!open));
    });
  });

  /* ---------- Drawing-sheet zone markers (decorative) ---------- */
  document.querySelectorAll(".zones").forEach(function (z) {
    var cols = 8, rows = 4, letters = "ABCDEFGH", html = "";
    for (var c = 0; c < cols; c++) {
      var x = ((c + 0.5) / cols) * 100;
      html += '<span style="left:' + x + '%;top:-11px">' + (c + 1) + "</span>";
      html += '<span style="left:' + x + '%;top:calc(100% + 11px)">' + (c + 1) + "</span>";
      if (c > 0) {
        var bx = (c / cols) * 100;
        html += '<i style="left:' + bx + '%;top:-6px;width:1px;height:6px"></i>';
        html += '<i style="left:' + bx + '%;bottom:-6px;width:1px;height:6px"></i>';
      }
    }
    for (var r = 0; r < rows; r++) {
      var y = ((r + 0.5) / rows) * 100;
      html += '<span style="top:' + y + '%;left:-11px">' + letters[r] + "</span>";
      html += '<span style="top:' + y + '%;left:calc(100% + 11px)">' + letters[r] + "</span>";
      if (r > 0) {
        var by = (r / rows) * 100;
        html += '<i style="top:' + by + '%;left:-6px;height:1px;width:6px"></i>';
        html += '<i style="top:' + by + '%;right:-6px;height:1px;width:6px"></i>';
      }
    }
    z.innerHTML = html;
  });

  /* Landing plot animation is started by a one-line script in index.html's <head>. */
  void reduceMotion;

  /* ---------- Project page: section index highlights where you are ---------- */
  var tocLinks = document.querySelectorAll(".toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (current) current.removeAttribute("aria-current");
          current = map[e.target.id];
          if (current) current.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  /* ---------- Seepage diagram: dry / moist soil toggle ---------- */
  document.querySelectorAll("[data-seep-toggle]").forEach(function (group) {
    var svg = document.getElementById(group.getAttribute("data-seep-toggle"));
    var status = document.getElementById(group.getAttribute("data-status"));
    if (!svg) return;
    group.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        group.querySelectorAll("button").forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        svg.setAttribute("data-soil", b.value);
        if (status) status.textContent = b.getAttribute("data-msg");
      });
    });
    /* only animate while on screen */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { svg.setAttribute("data-paused", String(!e.isIntersecting)); });
      }).observe(svg);
    }
  });

  /* ---------- Revision table: hover or focus a row to light the changed part ---------- */
  document.querySelectorAll("[data-rev-for]").forEach(function (table) {
    var schem = document.getElementById(table.getAttribute("data-rev-for"));
    if (!schem) return;
    var rows = table.querySelectorAll("tbody tr[data-part]");
    var set = function (row) {
      rows.forEach(function (r) { r.removeAttribute("data-active"); });
      if (row) {
        row.setAttribute("data-active", "true");
        schem.setAttribute("data-hl", row.getAttribute("data-part"));
      } else {
        schem.removeAttribute("data-hl");
      }
    };
    rows.forEach(function (row) {
      row.setAttribute("tabindex", "0");
      row.addEventListener("mouseenter", function () { set(row); });
      row.addEventListener("focus", function () { set(row); });
    });
    table.addEventListener("mouseleave", function () { set(null); });
    table.addEventListener("focusout", function (e) { if (!table.contains(e.relatedTarget)) set(null); });
  });
})();

// Hobby photo spread: photos fly out from the tile that opened them.
// Delegated on document so popovers added later (live edits, new hobbies) work too.
(() => {
  if (!document.querySelector(".hpop, [data-adv-strip]")) return;
  document.documentElement.classList.add("js-spread");
  let origin = null;
  document.addEventListener("click", (e) => {
    const tile = e.target.closest(".htile, .adv__item");
    if (tile) origin = tile.getBoundingClientRect();
    // the spread fills the screen, so a click on empty space (not a photo or button) closes it
    const pop = e.target.closest(".hpop");
    if (pop && (e.target === pop || e.target.classList.contains("hpop__gallery") || e.target.classList.contains("hpop__bar"))) pop.hidePopover();
  });
  document.addEventListener("toggle", (e) => {
    const pop = e.target;
    if (!(pop instanceof HTMLElement) || !pop.classList.contains("hpop")) return;
    if (e.newState !== "open") { pop.classList.remove("is-spread"); return; }
    const ox = origin ? origin.left + origin.width / 2 : innerWidth / 2;
    const oy = origin ? origin.top + origin.height / 2 : innerHeight / 2;
    pop.querySelectorAll(".hpop__gallery > *").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--dx", `${ox - (r.left + r.width / 2)}px`);
      el.style.setProperty("--dy", `${oy - (r.top + r.height / 2)}px`);
    });
    pop.classList.add("is-spread");
  }, true);
})();

// Adventures strip: drifts slowly, speeds up while the page scrolls and follows the
// scroll direction (scroll up and it runs the other way). Slows right down under the
// pointer so a photo is easy to click. Reduced motion: no drift, the strip scrolls by hand.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const strips = new Set();
  let dir = 1, boost = 0, lastY = scrollY;

  addEventListener("scroll", () => {
    const dy = scrollY - lastY;
    lastY = scrollY;
    if (!dy) return;
    dir = dy > 0 ? 1 : -1;
    boost = Math.min(boost + Math.abs(dy) * 5, 1400);
  }, { passive: true });

  function setup(strip) {
    strip.dataset.advInit = "";
    const viewport = strip.querySelector(".adv__viewport");
    const track = strip.querySelector(".adv__track");
    const set = track.querySelector(".adv__set");
    const st = { strip, viewport, track, set, x: 0, period: 0, slow: 1, visible: true,
      base: parseFloat(strip.dataset.base || "24"), sign: parseFloat(strip.dataset.dir || "1") };

    const fill = () => {
      track.querySelectorAll("[data-adv-clone]").forEach((c) => c.remove());
      st.period = set.offsetWidth;
      if (!st.period || reduce.matches) return;
      // enough copies that the loop never shows a gap
      while (track.scrollWidth < viewport.clientWidth + st.period) {
        const c = set.cloneNode(true);
        c.dataset.advClone = "";
        c.setAttribute("aria-hidden", "true");
        c.querySelectorAll("button").forEach((b) => b.tabIndex = -1);
        track.append(c);
      }
    };
    new ResizeObserver(fill).observe(viewport);
    new IntersectionObserver(([en]) => { st.visible = en.isIntersecting; }).observe(strip);
    const hold = (on) => () => { st.held = on; };
    viewport.addEventListener("pointerenter", hold(true));
    viewport.addEventListener("pointerleave", hold(false));
    viewport.addEventListener("focusin", hold(true));
    viewport.addEventListener("focusout", hold(false));
    reduce.addEventListener("change", () => { track.style.transform = ""; fill(); });
    fill();
    strips.add(st);
  }

  let last = performance.now();
  function frame(t) {
    const dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    document.querySelectorAll("[data-adv-strip]:not([data-adv-init])").forEach(setup);
    boost *= Math.pow(0.03, dt); // a scroll burst fades out over about a second
    if (!reduce.matches) {
      strips.forEach((st) => {
        if (!st.visible || !st.period || !st.strip.isConnected || !st.strip.offsetParent) return;
        st.slow += ((st.held ? 0.15 : 1) - st.slow) * Math.min(dt * 6, 1);
        st.x -= dir * st.sign * (st.base + boost) * st.slow * dt;
        st.x = ((st.x % st.period) - st.period) % st.period;
        st.track.style.transform = `translate3d(${st.x}px, 0, 0)`;
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
