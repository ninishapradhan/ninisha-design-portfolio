(function () {
  "use strict";
  var root = document.documentElement;
  var MEDIA = "video/media/";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var groups = window.VIDEO_GROUPS || [];
  var all = [];
  groups.forEach(function (g) { g.videos.forEach(function (v) { v.group = g.heading; all.push(v); }); });
  var bySlug = {};
  all.forEach(function (v) { bySlug[v.slug || v.youtube] = v; });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function key(v) { return v.slug || v.youtube; }
  function poster(v) {
    if (v.thumb) return v.thumb;
    if (v.youtube) return "https://i.ytimg.com/vi/" + v.youtube + "/maxresdefault.jpg";
    return MEDIA + v.slug + ".jpg";
  }

  /* ── Smooth scrolling ── */
  var lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new window.Lenis({ lerp: 0.09 });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
  }

  /* ── Word-by-word headings ── */
  document.querySelectorAll("[data-reveal]").forEach(splitWords);
  function splitWords(node) {
    var words = node.textContent.trim().split(/\s+/);
    node.setAttribute("aria-label", words.join(" "));
    node.textContent = "";
    words.forEach(function (w, i) {
      var outer = el("span", "word");
      outer.setAttribute("aria-hidden", "true");
      var inner = el("span", null, w);
      inner.style.setProperty("--i", i);
      outer.appendChild(inner);
      node.appendChild(outer);
      node.appendChild(document.createTextNode(" "));
    });
  }

  /* ── Hero ── */
  var word = document.querySelector(".hero__word");
  if (word) {
    var letters = word.textContent.trim().split("");
    word.setAttribute("aria-label", letters.join(""));
    word.textContent = "";
    letters.forEach(function (ch, i) {
      var s = el("span", null, ch);
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", i);
      word.appendChild(s);
    });
  }
  var fan = document.querySelector(".fan");
  var fanCards = [];
  if (fan) {
    var picks = (window.HERO_SLUGS || []).map(function (s) { return bySlug[s]; }).filter(Boolean);
    var n = picks.length, mid = (n - 1) / 2;
    var ys = [1.6, -2.4, 2.2, -1, 2.8, -2, 1.4], rs = [-7, 4, -3, 1.5, -4, 5, -2.5];
    picks.forEach(function (v, i) {
      var b = el("button", "fan__card");
      b.type = "button";
      b.setAttribute("aria-label", "Play " + v.title);
      b.style.setProperty("--i", i);
      b.style.setProperty("--x", ((i - mid) * 78) + "%");
      b.style.setProperty("--y", ys[i % ys.length] + "vw");
      b.style.setProperty("--r", rs[i % rs.length] + "deg");
      b.style.zIndex = String(10 - Math.round(Math.abs(i - mid)));
      b.dataset.depth = String(0.4 + (1 - Math.abs(i - mid) / (mid || 1)) * 0.6);
      var vid = document.createElement("video");
      vid.muted = true; vid.loop = true; vid.playsInline = true; vid.autoplay = !reduce;
      vid.preload = "metadata"; vid.poster = poster(v);
      vid.src = MEDIA + v.slug + "-preview.mp4";
      b.appendChild(vid);
      b.addEventListener("click", function () { openPlayer(v, b); });
      fan.appendChild(b);
      fanCards.push(b);
    });
    window.addEventListener("pointermove", function (e) {
      if (reduce || e.pointerType === "touch") return;
      var nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      fanCards.forEach(function (c) {
        var d = parseFloat(c.dataset.depth);
        c.style.setProperty("--px", (nx * 26 * d).toFixed(1) + "px");
        c.style.setProperty("--py", (ny * 18 * d).toFixed(1) + "px");
      });
    }, { passive: true });
  }

  /* ── Groups and cards ── */
  var mount = document.getElementById("groups");
  groups.forEach(function (g) {
    var sec = el("section", "group");
    sec.id = g.id;
    var head = el("div", "group__head");
    var meta = el("div", "group__meta");
    meta.appendChild(el("span", null, g.videos.length + (g.videos.length === 1 ? " video" : " videos")));
    var clients = g.videos.map(function (v) { return v.client; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; });
    if (clients.length) meta.appendChild(el("span", null, clients.join(", ")));
    var h = el("h2", "display", g.heading);
    h.setAttribute("data-reveal", "");
    splitWords(h);
    head.appendChild(meta); head.appendChild(h);
    if (g.blurb) head.appendChild(el("p", "group__blurb", g.blurb));
    if (g.credit) head.appendChild(el("p", "group__credit", g.credit));
    if (g.stats && g.stats.length) {
      var gs = el("div", "group__stats");
      g.stats.forEach(function (r) {
        var st = el("div", "stat"); st.appendChild(el("b", null, r.value)); st.appendChild(el("span", null, r.label)); gs.appendChild(st);
      });
      head.appendChild(gs);
    }
    sec.appendChild(head);

    var films = g.videos.filter(function (v) { return v.youtube || v.wide; });
    var reels = g.videos.filter(function (v) { return !v.youtube && !v.wide; });
    if (films.length) {
      var fg = el("div", "films" + (films.length < 3 ? " films--few" : ""));
      films.forEach(function (v, i) { fg.appendChild(card(v, i)); });
      sec.appendChild(fg);
    }
    if (reels.length) {
      var grid = el("div", "reels");
      reels.forEach(function (v, i) { grid.appendChild(card(v, i)); });
      sec.appendChild(grid);
    }
    mount.appendChild(sec);
  });

  function card(v, i) {
    var b = el("button", "reel" + (v.youtube || v.wide ? " reel--wide" : ""));
    b.type = "button";
    b.style.setProperty("--i", i % 4);
    var frame = el("span", "reel__frame");
    var img = el("img");
    img.alt = ""; img.loading = "lazy"; img.decoding = "async";
    if (v.youtube) img.onerror = function () { img.onerror = null; img.src = "https://i.ytimg.com/vi/" + v.youtube + "/hqdefault.jpg"; };
    img.src = poster(v);
    frame.appendChild(img);
    if (v.status) frame.appendChild(el("span", "reel__tag", v.status));
    frame.appendChild(el("span", "reel__play", v.youtube ? "Watch" : "Play"));
    var text = el("span", "reel__text");
    if (v.series) text.appendChild(el("span", "reel__series", v.series));
    text.appendChild(el("span", "reel__title", v.title));
    if (v.results && v.results.length) text.appendChild(el("span", "reel__stat", v.results[0].value + " " + v.results[0].label));
    b.appendChild(frame); b.appendChild(text);
    b.addEventListener("click", function () { openPlayer(v, b); });
    if (v.slug && !reduce) hoverPreview(b, frame, v);
    return b;
  }

  function hoverPreview(card, frame, v) {
    var vid = null;
    card.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "touch") return;
      if (!vid) {
        vid = document.createElement("video");
        vid.muted = true; vid.loop = true; vid.playsInline = true;
        vid.src = MEDIA + v.slug + "-preview.mp4";
        frame.insertBefore(vid, frame.querySelector(".reel__play"));
      }
      vid.style.opacity = "1";
      var p = vid.play(); if (p && p.catch) p.catch(function () {});
    });
    card.addEventListener("pointerleave", function () {
      if (vid) { vid.pause(); vid.style.opacity = "0"; }
    });
  }

  /* ── Reveal on scroll ── */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll("[data-reveal], .reel").forEach(function (n) { io.observe(n); });
  } else {
    document.querySelectorAll("[data-reveal], .reel").forEach(function (n) { n.classList.add("in"); });
  }

  /* ── Scroll-linked motion ── */
  var panel = document.querySelector(".panel");
  var hero = document.querySelector(".hero");
  var ticking = false;
  function onScroll() {
    if (ticking || reduce) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY, vh = window.innerHeight;
      if (hero && y < hero.offsetHeight * 1.2) {
        var p = Math.min(1, y / (hero.offsetHeight * 0.9));
        fan.style.setProperty("--spread", (1 + p * 0.32).toFixed(3));
        fanCards.forEach(function (c) {
          c.style.setProperty("--sy", (-p * 140 * parseFloat(c.dataset.depth)).toFixed(1) + "px");
        });
        if (word) word.style.transform = "translate3d(0," + (p * 90).toFixed(1) + "px,0) scale(" + (1 - p * 0.06).toFixed(3) + ")";
      }
      if (panel) {
        var r = panel.getBoundingClientRect();
        var q = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.85)));
        panel.style.setProperty("--s", (0.86 + q * 0.14).toFixed(3));
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ── Load-in ── */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      root.classList.remove("loading");
      setTimeout(function () { if (fan) fan.classList.add("is-live"); onScroll(); }, 1700);
    });
  });

  /* ── Player ── */
  var modal = document.getElementById("player");
  var mMedia = modal.querySelector(".modal__media");
  var mInfo = modal.querySelector(".modal__info");
  var lastFocus = null, current = null;

  function block(title, value, todo) {
    if (!value && !window.SHOW_PLACEHOLDERS) return null;
    var d = el("div", "modal__block");
    d.appendChild(el("h3", null, title));
    d.appendChild(el("p", value ? null : "todo", value || todo));
    return d;
  }

  function openPlayer(v, from) {
    current = v;
    if (from) lastFocus = from;
    mMedia.textContent = ""; mInfo.textContent = "";
    modal.classList.toggle("modal--wide", !!(v.youtube || v.wide));
    if (v.youtube) {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtube) + "?autoplay=1&rel=0";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.title = v.title;
      mMedia.appendChild(f);
    } else {
      var vid = document.createElement("video");
      vid.controls = true; vid.playsInline = true; vid.autoplay = true;
      vid.poster = poster(v); vid.src = MEDIA + v.slug + ".mp4";
      mMedia.appendChild(vid);
    }
    var meta = el("div", "modal__meta");
    [v.series, v.client, v.date, v.status].forEach(function (t) { if (t) meta.appendChild(el("span", null, t)); });
    mInfo.appendChild(meta);
    var t = el("h2", "modal__title", v.title); t.id = "player-title";
    mInfo.appendChild(t);
    [block("Why I made it", v.why, "To add: a sentence or two on the brief and the idea."),
     block("My role", v.role, "To add: concept, script, shoot, edit, motion.")]
      .forEach(function (b) { if (b) mInfo.appendChild(b); });
    if ((v.results && v.results.length) || window.SHOW_PLACEHOLDERS) {
      var rb = el("div", "modal__block");
      rb.appendChild(el("h3", null, "How it performed"));
      if (v.results && v.results.length) {
        var st = el("div", "stats");
        v.results.forEach(function (r) {
          var s = el("div", "stat"); s.appendChild(el("b", null, r.value)); s.appendChild(el("span", null, r.label)); st.appendChild(s);
        });
        rb.appendChild(st);
      } else rb.appendChild(el("p", "todo", "To add: views, watch time, shares, saves or follows."));
      mInfo.appendChild(rb);
    }
    if (v.instagram || v.youtube) {
      var links = el("div", "modal__links");
      var a = el("a", "pill", v.youtube ? "Watch on YouTube" : "View on Instagram");
      a.href = v.youtube ? "https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtube) : v.instagram;
      a.target = "_blank"; a.rel = "noopener";
      links.appendChild(a); mInfo.appendChild(links);
    }
    var nav = el("div", "modal__nav");
    var prev = el("button", null, "Previous"), next = el("button", null, "Next");
    prev.type = next.type = "button";
    prev.addEventListener("click", function () { step(-1); });
    next.addEventListener("click", function () { step(1); });
    nav.appendChild(prev); nav.appendChild(next);
    mInfo.appendChild(nav);

    if (!modal.classList.contains("open")) {
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();
      requestAnimationFrame(function () { requestAnimationFrame(function () { modal.classList.add("shown"); }); });
      modal.querySelector(".modal__close").focus();
    }
    modal.querySelector(".modal__sheet").scrollTop = 0;
  }
  function step(d) {
    var i = all.indexOf(current);
    openPlayer(all[(i + d + all.length) % all.length]);
  }
  function closePlayer() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("shown");
    mMedia.textContent = "";
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    setTimeout(function () { modal.classList.remove("open"); }, 350);
    if (lastFocus) lastFocus.focus();
  }
  modal.querySelector(".modal__close").addEventListener("click", closePlayer);
  modal.querySelector(".modal__scrim").addEventListener("click", closePlayer);
  document.addEventListener("keydown", function (e) {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closePlayer();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });
})();
