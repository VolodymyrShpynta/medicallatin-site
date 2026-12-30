// Small enhancements on every page: the phone menu, the hero figures counting up,
// the dots under the swipeable reviews and a viewer for the review screenshots.
// Without JavaScript the menu stays open as a plain row of links, the figures show
// their final values, the reviews are a list and the screenshots open as images.
(() => {
  const en = document.documentElement.lang === "en";
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Time-limited notes (a discount) carry data-until="YYYY-MM-DD" and disappear after
  // that day, by the visitor's clock. Remove them from the HTML once the date has passed.
  const now = new Date();
  document.querySelectorAll("[data-until]").forEach((el) => {
    const [y, m, d] = el.dataset.until.split("-").map(Number);
    if (now >= new Date(y, m - 1, d + 1)) el.hidden = true;
  });

  // Phone menu: a ☰ button that opens the navigation as a drawer.
  const header = document.querySelector(".site-header");
  const nav = header?.querySelector(".nav");
  if (header && nav) {
    nav.id = nav.id || "site-nav";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "menu-toggle";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", nav.id);
    button.innerHTML =
      '<svg class="menu-toggle__open" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
      '<svg class="menu-toggle__close" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
      `<span class="visually-hidden">${en ? "Menu" : "Меню"}</span>`;
    const anchor = header.querySelector(".theme-toggle") || header.querySelector(".lang-switch");
    anchor.after(button);
    header.classList.add("has-menu");

    const set = (open) => {
      header.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
    };
    button.addEventListener("click", () => set(!header.classList.contains("is-open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.classList.contains("is-open")) {
        set(false);
        button.focus();
      }
    });
    document.addEventListener("click", (e) => { if (!header.contains(e.target)) set(false); });
  }

  // Hero figures count up the first time they come into view (17 років, 80 %).
  // Screen readers get the final text; the moving number is hidden from them.
  const figures = Array.from(document.querySelectorAll(".metrics dd")).filter((dd) => {
    const m = dd.textContent.match(/\d+/);
    return m && Number(m[0]) < 1000 && !dd.textContent.includes("/");
  });
  if (figures.length && !calm && "IntersectionObserver" in window) {
    const runs = figures.map((dd) => {
      const text = dd.textContent;
      const target = Number(text.match(/\d+/)[0]);
      const shown = document.createElement("span");
      shown.setAttribute("aria-hidden", "true");
      const spoken = document.createElement("span");
      spoken.className = "visually-hidden";
      spoken.textContent = text;
      dd.replaceChildren(shown, spoken);
      const paint = (n) => { shown.textContent = text.replace(/\d+/, String(n)); };
      paint(0);
      return () => {
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / 1200);
          paint(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
    });
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        runs.forEach((run) => run());
        io.disconnect();
      }
    }, { threshold: 0.5 });
    io.observe(figures[0].closest(".metrics"));
  }

  // Reviews: dots that follow the swipeable row on phones; tapping one scrolls to it.
  document.querySelectorAll(".quotes").forEach((row) => {
    const items = Array.from(row.children);
    if (items.length < 2) return;
    const dots = document.createElement("div");
    dots.className = "swipe-dots";
    dots.setAttribute("aria-hidden", "true");
    const marks = items.map((item) => {
      const dot = document.createElement("span");
      dot.addEventListener("click", () => {
        row.scrollTo({ left: item.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft), behavior: calm ? "auto" : "smooth" });
      });
      return dot;
    });
    dots.append(...marks);
    row.after(dots);

    const mark = () => {
      const left = row.scrollLeft;
      let current = 0;
      items.forEach((item, i) => {
        if (item.offsetLeft - left < item.offsetWidth / 2) current = i;
      });
      if (left + row.clientWidth >= row.scrollWidth - 2) current = items.length - 1;
      marks.forEach((m, i) => m.classList.toggle("is-current", i === current));
    };
    row.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
    mark();
  });

  // Review screenshots open in a viewer instead of leaving the page: previous / next
  // (buttons, arrow keys, swipe) and zoom (buttons, + and − keys, pinch, Ctrl+wheel,
  // double-click), with panning by scroll or drag. Without JavaScript the links open
  // the image itself.
  const shotLinks = Array.from(document.querySelectorAll('main a[href^="/assets/img/"]'));
  if (shotLinks.length && typeof HTMLDialogElement === "function") {
    const t = en
      ? { title: "Original messages", close: "Close", prev: "Previous", next: "Next", zoomIn: "Zoom in",
          zoomOut: "Zoom out", reset: (p) => `Fit to screen, now ${p}`, pct: (n) => `${n}%`, of: "of",
          alt: "Screenshot of the original message (in Ukrainian)" }
      : { title: "Оригінали відгуків", close: "Закрити", prev: "Попередній", next: "Наступний", zoomIn: "Збільшити",
          zoomOut: "Зменшити", reset: (p) => `Вмістити на екран, зараз ${p}`, pct: (n) => `${n}\u00a0%`, of: "з",
          alt: "Знімок повідомлення" };

    // One entry per image, in page order. A screenshot linked from several places
    // (a case and its review) is shown once, captioned with every name.
    const nameOf = (a) => {
      if (a.dataset.caption) return a.dataset.caption;
      const card = a.closest(".case");
      if (card) return card.querySelector(".case__name")?.textContent.trim() || "";
      const cap = a.closest("figcaption");
      if (!cap) return "";
      const copy = cap.cloneNode(true);
      copy.querySelectorAll("a").forEach((n) => n.remove());
      return copy.textContent.trim().replace(/(\S{2,})\.$/u, "$1");
    };
    const shots = [];
    shotLinks.forEach((a) => {
      const src = a.getAttribute("href");
      let shot = shots.find((s) => s.src === src);
      if (!shot) shots.push((shot = { src, names: [] }));
      const name = nameOf(a);
      if (name) {
        const same = shot.names.findIndex((n) => name.startsWith(n) || n.startsWith(name));
        if (same < 0) shot.names.push(name);
        else if (name.length > shot.names[same].length) shot.names[same] = name;
      }
      a.addEventListener("click", (e) => {
        if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        open(shots.indexOf(shot), a);
      });
    });

    const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
    const dialog = document.createElement("dialog");
    dialog.className = "viewer";
    dialog.setAttribute("aria-label", t.title);
    dialog.innerHTML =
      '<div class="viewer__top">' +
        '<p class="viewer__caption" aria-live="polite"><span class="viewer__count"></span><span class="viewer__name"></span></p>' +
        `<button type="button" class="viewer__btn" data-act="close" aria-label="${t.close}">${icon("M6 6l12 12M18 6 6 18")}</button>` +
      "</div>" +
      '<div class="viewer__stage"><img class="viewer__img" alt="" draggable="false"></div>' +
      '<div class="viewer__bar">' +
        `<button type="button" class="viewer__btn" data-act="prev" aria-label="${t.prev}">${icon("M15 5l-7 7 7 7")}</button>` +
        '<div class="viewer__zoom">' +
          `<button type="button" class="viewer__btn" data-act="out" aria-label="${t.zoomOut}">${icon("M5 12h14")}</button>` +
          '<button type="button" class="viewer__btn viewer__pct" data-act="fit"></button>' +
          `<button type="button" class="viewer__btn" data-act="in" aria-label="${t.zoomIn}">${icon("M12 5v14M5 12h14")}</button>` +
        "</div>" +
        `<button type="button" class="viewer__btn" data-act="next" aria-label="${t.next}">${icon("M9 5l7 7-7 7")}</button>` +
      "</div>";
    document.body.append(dialog);

    const stage = dialog.querySelector(".viewer__stage");
    const img = dialog.querySelector(".viewer__img");
    const countEl = dialog.querySelector(".viewer__count");
    const nameEl = dialog.querySelector(".viewer__name");
    const btn = (act) => dialog.querySelector(`[data-act="${act}"]`);
    const [prevBtn, nextBtn, outBtn, fitBtn, inBtn] = ["prev", "next", "out", "fit", "in"].map(btn);
    if (shots.length < 2) { prevBtn.hidden = true; nextBtn.hidden = true; }

    const MAX = 4; // the most a screenshot is enlarged, times its real size
    let index = 0;
    let zoom = 1; // 1 = the whole image fits the screen
    let fit = 1; // fitted size / natural size
    let most = 2; // the largest zoom: 400 % of the real size, or at least twice the fit
    let opener = null;
    const clamp = (z) => Math.min(most, Math.max(1, z < 1.04 ? 1 : z));

    // Resize the image, keeping the point under (x, y) in place; default: the centre.
    const apply = (x = stage.clientWidth / 2, y = stage.clientHeight / 2) => {
      const w0 = img.offsetWidth || 1;
      const h0 = img.offsetHeight || 1;
      const fx = (stage.scrollLeft + x - img.offsetLeft) / w0;
      const fy = (stage.scrollTop + y - img.offsetTop) / h0;
      const w = Math.round(img.naturalWidth * fit * zoom);
      const h = Math.round(img.naturalHeight * fit * zoom);
      img.style.width = `${w}px`;
      img.style.height = `${h}px`;
      stage.scrollLeft = img.offsetLeft + fx * w - x;
      stage.scrollTop = img.offsetTop + fy * h - y;
      stage.classList.toggle("is-zoomed", zoom > 1);
      const pct = t.pct(Math.round(fit * zoom * 100));
      fitBtn.textContent = pct;
      fitBtn.setAttribute("aria-label", t.reset(pct));
      outBtn.setAttribute("aria-disabled", String(zoom <= 1));
      inBtn.setAttribute("aria-disabled", String(zoom >= most));
    };
    const measure = () => {
      if (!img.naturalWidth) return;
      const cs = getComputedStyle(stage);
      const w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const h = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      // Fill the screen, but enlarge small screenshots at most 1.5 times so they stay sharp
      fit = Math.min(1.5, w / img.naturalWidth, h / img.naturalHeight);
      most = Math.max(2, MAX / fit);
      zoom = clamp(zoom);
      apply();
      img.classList.remove("is-loading");
    };
    const zoomTo = (z, x, y) => {
      zoom = clamp(z);
      apply(x, y);
    };
    const at = (e) => {
      const r = stage.getBoundingClientRect();
      return [e.clientX - r.left - stage.clientLeft, e.clientY - r.top - stage.clientTop];
    };

    const show = (i) => {
      index = (i + shots.length) % shots.length;
      const shot = shots[index];
      const caption = shot.names.join("; ");
      zoom = 1;
      img.classList.add("is-loading");
      img.alt = caption ? `${t.alt}: ${caption}` : t.alt;
      img.src = shot.src;
      countEl.innerHTML = shots.length > 1
        ? `<span aria-hidden="true">${index + 1} / ${shots.length}</span><span class="visually-hidden">${index + 1} ${t.of} ${shots.length}. </span>`
        : "";
      nameEl.textContent = caption;
      if (img.complete && img.naturalWidth) measure();
      [index - 1, index + 1].forEach((n) => { new Image().src = shots[(n + shots.length) % shots.length].src; });
    };
    const open = (i, link) => {
      opener = link;
      dialog.showModal();
      show(i);
    };
    img.addEventListener("load", measure);
    dialog.addEventListener("close", () => opener?.focus());
    new ResizeObserver(() => { if (dialog.open) measure(); }).observe(stage);

    const act = {
      close: () => dialog.close(),
      prev: () => show(index - 1),
      next: () => show(index + 1),
      out: () => zoomTo(zoom / 1.5),
      in: () => zoomTo(zoom * 1.5),
      fit: () => zoomTo(1),
    };
    dialog.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (b && b.getAttribute("aria-disabled") !== "true") act[b.dataset.act]();
    });
    // Arrow keys pan a zoomed image; otherwise ← and → switch screenshots.
    const pan = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    dialog.addEventListener("keydown", (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (zoom > 1 && pan[e.key]) {
        e.preventDefault();
        const [x, y] = pan[e.key];
        stage.scrollBy({ left: x * stage.clientWidth * 0.25, top: y * stage.clientHeight * 0.25, behavior: calm ? "auto" : "smooth" });
        return;
      }
      const f = { ArrowLeft: act.prev, ArrowRight: act.next, "+": act.in, "=": act.in, "-": act.out, "0": act.fit }[e.key];
      if (f) { e.preventDefault(); f(); }
    });

    // A click on the dark area around the image closes the viewer. It must start
    // there too: while dragging, the stage captures the pointer and gets the click.
    let drag = null;
    let dragged = false;
    let downOn = null;
    stage.addEventListener("click", (e) => {
      if (e.target === stage && downOn === stage && !dragged) dialog.close();
    });
    stage.addEventListener("dblclick", (e) => {
      if (downOn === img) zoomTo(zoom > 1 ? 1 : 2, ...at(e));
    });
    stage.addEventListener("wheel", (e) => {
      if (!e.ctrlKey) return; // trackpad pinch arrives as Ctrl+wheel
      e.preventDefault();
      zoomTo(zoom * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) / 120), ...at(e));
    }, { passive: false });

    // Mouse: drag to pan a zoomed image.
    stage.addEventListener("pointerdown", (e) => {
      dragged = false;
      downOn = e.target;
      if (e.pointerType === "touch" || e.button !== 0 || zoom <= 1) return;
      e.preventDefault();
      drag = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop };
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("is-dragging");
    });
    stage.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) dragged = true;
      stage.scrollLeft = drag.left - dx;
      stage.scrollTop = drag.top - dy;
    });
    const endDrag = () => { drag = null; stage.classList.remove("is-dragging"); };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    // Touch: pinch to zoom; swipe sideways for the next or previous screenshot when
    // the image fits. One finger pans a zoomed image natively.
    let pinch = null;
    let swipe = null;
    const gap = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    stage.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        const [a, b] = e.touches;
        pinch = { d: gap(a, b), zoom };
        swipe = null;
      } else if (e.touches.length === 1 && !pinch) {
        swipe = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });
    stage.addEventListener("touchmove", (e) => {
      if (pinch && e.touches.length === 2) {
        if (e.cancelable) e.preventDefault();
        const [a, b] = e.touches;
        const r = stage.getBoundingClientRect();
        zoomTo(pinch.zoom * gap(a, b) / pinch.d, (a.clientX + b.clientX) / 2 - r.left, (a.clientY + b.clientY) / 2 - r.top);
      } else if (zoom <= 1 && e.cancelable) {
        e.preventDefault(); // our swipe, not the browser's back gesture
      }
    }, { passive: false });
    stage.addEventListener("touchend", (e) => {
      if (pinch) {
        if (!e.touches.length) pinch = null;
        return;
      }
      if (swipe && zoom <= 1) {
        const dx = e.changedTouches[0].clientX - swipe.x;
        const dy = e.changedTouches[0].clientY - swipe.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
      }
      swipe = null;
    });
  }
})();
