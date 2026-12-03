/* Nadah demo site: vanilla JS */
(function () {
  "use strict";

  // Placeholder number until the client confirms the real one.
  var WHATSAPP_NUMBER = "919000000000";
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Catalogue: names and prices as listed on nadah.co.in ---------- */
  var SAREES = [
    { id: "wine", name: "Wine Mysore Silk Saree with Rich Border and Pallu", price: 25200, tag: "Silk sarees", back: "wine-b", lg: true, colour: "Wine", c: "#5A1427", desc: "Deep wine silk with a rich zari border and a full, worked pallu. A saree for the muhurtham, and for every wedding after." },
    { id: "red", name: "Red Mysore Silk Saree with Rich Border", price: 17000, tag: "Limited edition", back: "red-b", lg: true, colour: "Kumkum red", c: "#A0182A", desc: "Kumkum red with a broad gold border, from our limited edition. Woven in a small run." },
    { id: "teal-blue", name: "Teal Blue Mysore Silk Saree with Pink Pallu", price: 21600, tag: "Silk sarees", back: "teal-blue-b", lg: true, colour: "Teal and pink", c: "#0F5A6E", desc: "Teal blue body that turns to a soft pink at the pallu. Quietly unusual, and lovely in evening light." },
    { id: "jamoon", name: "Jamoon Purple Mysore Silk Saree with All Over Buttas", price: 23200, tag: "Silk sarees", back: "jamoon-b", lg: true, colour: "Jamoon", c: "#4A1E5A", desc: "Jamoon purple scattered with small zari buttas from end to end. Rich without being loud." },
    { id: "rust-peacock", name: "Rust Mysore Silk Saree with Peacock Border", price: 19600, tag: "Silk sarees", back: "rust-peacock-b", lg: true, colour: "Rust", c: "#9A4220", desc: "Warm rust silk with a woven peacock border, a motif Mysore weavers have used for generations." },
    { id: "peacock", name: "Peacock Blue Mysore Silk Saree", price: 22200, tag: "Silk sarees", back: "peacock-b", lg: true, colour: "Peacock blue", c: "#0E4E66", desc: "Peacock blue with a clean gold border. The kind of colour that only pure silk can hold." },
    { id: "grey-checks", name: "Light Grey Mysore Silk Saree with All Over Checks", price: 24600, tag: "Silk sarees" },
    { id: "mustard-checks", name: "Mustard Mysore Silk Saree with All Over Checks", price: 22400, tag: "Silk sarees" },
    { id: "red-mango", name: "Red Mysore Silk Saree with Mango Border", price: 19600, tag: "Silk sarees" },
    { id: "blue-mango", name: "Dark Blue Mysore Silk Saree with Mango Border", price: 19600, tag: "Silk sarees" },
    { id: "rust-mango", name: "Rust Mysore Silk Saree with Mango Border", price: 19600, tag: "Silk sarees" },
    { id: "peach", name: "Peach Mysore Silk Saree", price: 23200, tag: "Silk sarees" },
    { id: "yellow", name: "Yellow Mysore Silk Saree", price: 14200, tag: "Silk sarees" },
    { id: "rust-orange", name: "Rust Orange Mysore Silk Saree with Contrast Border", price: 17800, tag: "Silk sarees" },
    { id: "teal-border", name: "Teal Blue Mysore Silk Saree with Rich Border", price: 17800, tag: "Silk sarees" },
    { id: "red-2", name: "Red Mysore Silk Saree with Contrast Border", price: 17800, tag: "Silk sarees" },
    { id: "pink", name: "Amaranth Pink Mysore Silk Saree", price: 22200, tag: "Silk sarees" },
    { id: "purple", name: "Dark Purple Mysore Silk Saree", price: 22200, tag: "Silk sarees" },
    { id: "maroon-contrast", name: "Maroon Mysore Silk Saree with Contrast Border and Pallu", price: 21200, tag: "Silk sarees", sold: true },
    { id: "red-contrast", name: "Red Mysore Silk Saree with Contrast Border", price: 21400, tag: "Limited edition", sold: true },
    { id: "parrot", name: "Parrot Green Mysore Silk Saree with Contrast Border", price: 21200, tag: "Silk sarees", sold: true },
    { id: "yellow-green", name: "Yellow Green Mysore Silk Saree with Contrast Pallu", price: 18600, tag: "Silk sarees", sold: true },
    { id: "teal-green", name: "Teal Green Mysore Silk Saree with Pink Pallu", price: 21600, tag: "Silk sarees", sold: true }
  ];

  var OCCASIONS = [
    { id: "wine", name: "Wine", forText: "for the muhurtham" },
    { id: "red", name: "Kumkum red", forText: "for the wedding day" },
    { id: "peacock", name: "Peacock", forText: "for the reception" },
    { id: "jamoon", name: "Jamoon", forText: "for the sangeet" },
    { id: "mustard-checks", name: "Mustard", forText: "for the haldi" },
    { id: "grey-checks", name: "Silver grey", forText: "for the naming ceremony" }
  ];

  var STRIPS = [
    { img: "model-ivory", title: "The stitching studio", text: "Blouses, lehengas and bridal wear, stitched to your measure with a trial before the final.", link: "#studio", label: "Stitching" },
    { img: "pink-laugh", title: "Silk that moves with you", text: "Light enough to laugh in. Mysore silk drapes softly and never feels stiff.", link: "#arrivals", label: "Everyday" },
    { img: "trio", title: "Three shades of Mysore", text: "Royal blue, mustard and kumkum red, each with real zari woven into the border.", link: "#signatures", label: "Heritage" },
    { img: "seated-maroon", title: "The fitting chair", text: "Sit down, let someone drape a silk over your shoulder, and see it in the mirror.", link: "#visit", label: "Fittings" },
    { img: "pallu-flight", title: "The pallu, in flight", text: "Mysore silk is light enough to catch the air. That is the whole point.", link: "#look", label: "Pallu" },
    { img: "magenta-reclining", title: "Embroidered blouses", text: "Hand embroidery from our studio, made to sit with the silk rather than fight it.", link: "#studio", label: "Blouses" },
    { img: "purple-sofa", title: "Jewel tones", text: "Purple, teal and gold, worn together the way a Mysore wedding wears them.", link: "#season", label: "Jewel tones" },
    { img: "blue-garden", title: "Under the lights", text: "Royal blue with a fine zari stripe, made for evening functions in the garden.", link: "#signatures", label: "Evenings" },
    { img: "red-umbrella", title: "Monsoon reds", text: "A striped red silk that looks as good in the rain as it does at the mandap.", link: "#lookbook", label: "Monsoon" },
    { img: "blush-studio", title: "Soft blush", text: "Pale silks with a fine embroidered edge, for the quieter days of a wedding week.", link: "#arrivals", label: "Blush" }
  ];

  var EDITS = [
    { num: "I", img: "seated-jamoon", small: "Silks for the muhurtham", title: "The wedding edit", text: "Heavy zari borders in wine, red and jamoon, chosen for the day itself.", sarees: ["wine", "red", "jamoon"], link: "#bridal", go: "See the bridal edit" },
    { num: "II", img: "trio", small: "Straight from the loom", title: "Heritage weaves", text: "Mango borders, peacock borders and all-over checks, the motifs Mysore has woven for generations.", sarees: ["rust-peacock", "red-mango", "mustard-checks"], link: "#signatures", go: "See the signatures" },
    { num: "III", img: "blue-garden", small: "Lighter drapes, evening light", title: "The new drape", text: "Clean borders and quiet colour for receptions, dinners and the evenings after.", sarees: ["peacock", "teal-blue", "grey-checks"], link: "#season", go: "See the season" },
    { num: "IV", img: "magenta-portrait", small: "Made to measure, by hand", title: "Private atelier", text: "Bring your silk. We sketch, embroider and fit the blouse to you, with a trial before the final.", sarees: [], link: "#visit", go: "Book a fitting" }
  ];

  var CHAPTERS = [
    { img: "seated-jamoon", tint: "#6B3A10", title: "First Light", sub: "The ceremony study", products: ["jamoon", "mustard-checks", "yellow", "peach"] },
    { img: "pink-garden", tint: "#5A1A3A", title: "Courtyard Air", sub: "The garden study", products: ["pink", "teal-blue", "peach", "grey-checks"] },
    { img: "black-corridor", tint: "#3A1020", title: "Evening Lamps", sub: "The lamplight study", products: ["wine", "purple", "blue-mango", "peacock"] },
    { img: "red-umbrella", tint: "#1F3A2A", title: "Monsoon Reds", sub: "The rain study", products: ["red", "red-mango", "red-2", "rust-orange"] }
  ];

  var RANGE_IMAGES = [
    { img: "ivory-corridor", alt: "Woman in an ivory silk saree with a pink and green border, twirling in a wooden corridor" },
    { img: "magenta-stripe", alt: "Smiling woman in a magenta striped silk saree with a gold border" },
    { img: "blush-studio", alt: "Woman in a blush silk saree with a fine embroidered border" }
  ];

  /* ---------- Helpers ---------- */
  var byId = {};
  SAREES.forEach(function (s) { byId[s.id] = s; });
  function findSaree(id) { return byId[id] || null; }
  function formatRupees(n) { return "₹" + n.toLocaleString("en-IN"); }
  function sareeImage(id, large) { var s = byId[id]; return "images/saree-" + id + (large && s && s.lg ? "-lg" : "") + ".jpg"; }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function segment(p, a, b) { return clamp((p - a) / (b - a), 0, 1); }
  function el(tag, cls, parent, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html) d.innerHTML = html;
    if (parent) parent.appendChild(d);
    return d;
  }
  function inView(node, margin) {
    var r = node.getBoundingClientRect();
    return r.bottom > -(margin || 0) && r.top < window.innerHeight + (margin || 0);
  }
  function smooth() { return prefersReducedMotion ? "auto" : "smooth"; }
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
  var BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';

  var toastTimer;
  function showToast(text) {
    var t = document.getElementById("toast");
    t.textContent = text;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 2400);
  }

  /* ---------- Silk intro: the length of silk draws back ---------- */
  function playSilkIntro() {
    var intro = document.getElementById("silkIntro");
    function finish() { intro.classList.add("is-done"); document.body.classList.add("is-revealed"); }
    if (prefersReducedMotion || window.scrollY > 60) { finish(); return; }
    var timers = [], hurried = false;
    // A tap, key or scroll doesn't cut the silk away abruptly: it starts the draw-back early.
    function hurry() {
      if (hurried) return;
      hurried = true;
      timers.forEach(clearTimeout);
      intro.classList.add("is-out");
      setTimeout(function () { document.body.classList.add("is-revealed"); }, 500);
      setTimeout(finish, 1500);
    }
    timers.push(setTimeout(function () { intro.classList.add("is-out"); }, 1100));
    timers.push(setTimeout(function () { document.body.classList.add("is-revealed"); }, 1700));
    timers.push(setTimeout(finish, 2700));
    ["keydown", "pointerdown", "wheel", "touchstart"].forEach(function (ev) {
      window.addEventListener(ev, hurry, { once: true, passive: true });
    });
  }

  /* ---------- Header ---------- */
  function initHeaderState() {
    var header = document.getElementById("siteHeader");
    var darkZones = Array.prototype.slice.call(document.querySelectorAll(".journey, .bridal, .lookbook, .visit"));
    var lastY = window.scrollY;
    function update() {
      var y = window.scrollY;
      header.classList.toggle("is-solid", y > 40);
      var dark = false;
      for (var i = 0; i < darkZones.length; i++) {
        var r = darkZones[i].getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) { dark = true; break; }
      }
      header.classList.toggle("is-dark", dark);
      var menuOpen = header.classList.contains("menu-open");
      header.classList.toggle("is-hidden", !menuOpen && y > 700 && y > lastY + 4);
      if (y < lastY - 4 || y < 700) header.classList.remove("is-hidden");
      lastY = y;
    }
    window.addEventListener("scroll", update, { passive: true });
    header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
    update();
  }

  function initMobileMenu() {
    var toggle = document.getElementById("menuToggle");
    var nav = document.getElementById("mainNav");
    var header = document.getElementById("siteHeader");
    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      header.classList.toggle("menu-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      if (open) { var first = nav.querySelector("a"); if (first) first.focus(); }
    }
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a") && nav.classList.contains("is-open")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 820 && nav.classList.contains("is-open")) setMenu(false); });
  }

  /* ---------- Walk footage: a canvas draws the frame for the scroll position ---------- */
  function loadWalkFilm(stage, onReady) {
    if (!window.fetch || location.protocol === "file:") return;
    fetch("images/walk/frames.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("no footage"); return r.json(); })
      .then(function (meta) {
        var canvas = document.createElement("canvas");
        canvas.className = "walk-canvas";
        canvas.setAttribute("aria-hidden", "true");
        stage.insertBefore(canvas, stage.firstChild);
        var ctx = canvas.getContext("2d");
        var frames = new Array(meta.count), lastDrawn = -1, wanted = 0;
        function src(i) { return "images/walk/" + meta.pattern.replace("%03d", String(i).padStart(3, "0")); }
        function resize() {
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.round(stage.clientWidth * dpr);
          canvas.height = Math.round(stage.clientHeight * dpr);
          lastDrawn = -1;
          drawIndex(wanted);
        }
        function nearestLoaded(i) {
          for (var d = 0; d < meta.count; d++) {
            if (frames[i - d] && frames[i - d].complete && frames[i - d].naturalWidth) return frames[i - d];
            if (frames[i + d] && frames[i + d].complete && frames[i + d].naturalWidth) return frames[i + d];
          }
          return null;
        }
        function drawIndex(i) {
          var img = nearestLoaded(i);
          if (!img) return;
          var cw = canvas.width, ch = canvas.height, iw = img.naturalWidth, ih = img.naturalHeight;
          if (cw / ch < 0.9) {
            // Portrait phone: a landscape video cropped to full height shows only a sliver
            // and looks blurry. Frame it in the upper part instead and fade it into the page.
            var ps = Math.max(cw / iw, (ch * 0.64) / ih);
            var pw = iw * ps, ph = ih * ps, py = ch * 0.07;
            ctx.fillStyle = "#1F070E";
            ctx.fillRect(0, 0, cw, ch);
            ctx.drawImage(img, (cw - pw) / 2, py, pw, ph);
            var gTop = ctx.createLinearGradient(0, py, 0, py + ph * 0.18);
            gTop.addColorStop(0, "rgba(31,7,14,1)"); gTop.addColorStop(1, "rgba(31,7,14,0)");
            ctx.fillStyle = gTop; ctx.fillRect(0, py - 1, cw, ph * 0.18 + 1);
            var gBot = ctx.createLinearGradient(0, py + ph * 0.62, 0, py + ph);
            gBot.addColorStop(0, "rgba(31,7,14,0)"); gBot.addColorStop(1, "rgba(31,7,14,1)");
            ctx.fillStyle = gBot; ctx.fillRect(0, py + ph * 0.62, cw, ph * 0.38 + 2);
          } else {
            var s = Math.max(cw / iw, ch / ih);
            var w = iw * s, h = ih * s;
            ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
          }
          lastDrawn = i;
        }
        function load(i) {
          var im = new Image();
          im.decoding = "async";
          im.onload = function () {
            if (i === 0) stage.classList.add("has-film");
            if (Math.abs(i - wanted) < 4) drawIndex(wanted);
          };
          im.src = src(i);
          frames[i] = im;
        }
        load(0);
        // Every 8th frame first so scrubbing works early, then fill the gaps.
        [8, 4, 2, 1].forEach(function (step) {
          for (var i = 0; i < meta.count; i += step) if (!frames[i]) load(i);
        });
        resize();
        onReady({
          draw: function (t) {
            wanted = Math.round(t * (meta.count - 1));
            if (wanted !== lastDrawn) drawIndex(wanted);
          },
          resize: resize
        });
      })
      .catch(function () { /* no footage: the still photo stays */ });
  }

  function initJourney() {
    var journey = document.querySelector(".journey");
    var stage = document.getElementById("journeyStage");
    var caps = Array.prototype.slice.call(document.querySelectorAll(".journey .cap"));
    var hint = document.getElementById("scrollHint");
    var trust = document.getElementById("trustBar");
    var still = document.querySelector(".still-arch img");
    var wa = document.getElementById("dock");
    var visitEl = document.getElementById("visit");
    // Dock: hidden during the walk-through and once the booking section is on screen
    function updateDock() {
      if (!wa) return;
      var j = journey.getBoundingClientRect(), v = visitEl.getBoundingClientRect();
      var inWalk = j.bottom > window.innerHeight * 0.6;
      var nearVisit = v.top < window.innerHeight * 0.85;
      wa.classList.toggle("is-tucked", inWalk || nearVisit);
    }
    window.addEventListener("scroll", updateDock, { passive: true });
    var film = null, target = 0, current = 0, raf = null;

    function progressFromScroll() {
      if (prefersReducedMotion) return 0;
      var r = journey.getBoundingClientRect();
      var total = journey.offsetHeight - stage.clientHeight;
      return total > 0 ? clamp(-r.top / total, 0, 1) : 0;
    }

    function paint(p) {
      if (film) film.draw(segment(p, 0.02, 0.98));
      else if (still) still.style.transform = "scale(" + (1.04 + p * 0.22).toFixed(4) + ")";
      stage.style.setProperty("--shade-l", (0.78 - 0.5 * segment(p, 0.08, 0.3)).toFixed(3));
      caps.forEach(function (c) {
        var from = parseFloat(c.dataset.from), to = parseFloat(c.dataset.to), f = 0.04;
        var a = from === 0 ? 1 - segment(p, to - f, to + f)
                           : Math.min(segment(p, from - f, from + f), 1 - segment(p, to - f, to + f));
        var y = (1 - a) * 22;
        c.style.opacity = a.toFixed(3);
        if (c.classList.contains("hero-copy")) {
          c.style.transform = window.innerWidth > 820 ? "translateY(calc(-50% - " + y.toFixed(1) + "px))" : "translateY(" + (-y).toFixed(1) + "px)";
        } else {
          c.style.transform = "translateY(" + y.toFixed(1) + "px)";
        }
        c.classList.toggle("is-on", a > 0.5);
        c.setAttribute("aria-hidden", a > 0.5 ? "false" : "true");
      });
      var heroFade = 1 - segment(p, 0.1, 0.2);
      trust.style.opacity = heroFade.toFixed(3);
      hint.style.opacity = (1 - segment(p, 0, 0.05)).toFixed(3);
      var r = journey.getBoundingClientRect();
      updateDock();
    }

    function tick() {
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.0004) current = target;
      paint(current);
      raf = current !== target ? requestAnimationFrame(tick) : null;
    }
    function onScroll() {
      target = progressFromScroll();
      if (!raf) raf = requestAnimationFrame(tick);
    }

    loadWalkFilm(stage, function (f) { film = f; paint(current); });

    document.getElementById("walkBtn").addEventListener("click", function (e) {
      e.preventDefault();
      var total = journey.offsetHeight - stage.clientHeight;
      window.scrollTo({ top: journey.offsetTop + total * 0.45, behavior: smooth() });
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { if (film) film.resize(); paint(current); }, 150);
    });
    target = current = progressFromScroll();
    paint(current);
  }

  /* ---------- 3D tilt (mouse only) ---------- */
  function attachTilt(container, selector, amount) {
    if (!finePointer || prefersReducedMotion) return;
    container.addEventListener("pointermove", function (e) {
      var card = e.target.closest(selector);
      if (!card) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "rotateY(" + (px * amount).toFixed(2) + "deg) rotateX(" + (-py * amount * 0.8).toFixed(2) + "deg) translateZ(12px)";
    });
    container.addEventListener("pointerout", function (e) {
      var card = e.target.closest(selector);
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });
  }

  /* ---------- Six occasions ---------- */
  function initOccasions() {
    var row = document.getElementById("occasionRow");
    OCCASIONS.forEach(function (o) {
      var s = findSaree(o.id);
      el("li", "", row,
        '<button type="button" class="arch-card" data-id="' + o.id + '" aria-label="' + o.name + ', ' + o.forText + '. ' + s.name + '">' +
          '<span class="arch-img"><img src="' + sareeImage(o.id) + '" alt="" loading="lazy" width="900" height="1350"></span>' +
          '<span class="arch-name">' + o.name + '</span><span class="arch-for">' + o.forText + '</span></button>');
    });
    row.addEventListener("click", function (e) {
      var c = e.target.closest(".arch-card");
      if (c) openQuickLook(c.dataset.id, c);
    });
    attachTilt(row, ".arch-card", 10);
  }

  /* ---------- Signatures: concave 3D carousel ---------- */
  function initSignatureRing() {
    var stage = document.getElementById("ringStage");
    var ring = document.getElementById("ring");
    var list = SAREES.filter(function (s) { return !s.sold; }).slice(0, 14);
    var N = list.length, step = 360 / N, cards = [];
    var state = { angle: 0, target: 0, R: 600, visible: false, idle: 0, tilt: 0 };

    list.forEach(function (s) {
      var b = el("button", "ring-card", ring,
        '<img src="' + sareeImage(s.id) + '" alt="" loading="lazy" width="900" height="1350" draggable="false">' +
        '<span class="rc-info"><span class="rc-tag">' + s.tag + '</span><span class="rc-name">' + s.name + '</span><span class="rc-price">' + formatRupees(s.price) + '</span></span>');
      b.type = "button";
      b.tabIndex = -1;
      b.dataset.id = s.id;
      b.setAttribute("aria-label", "Look closer: " + s.name + ", " + formatRupees(s.price));
      cards.push(b);
    });

    function layout() {
      var w = window.innerWidth < 820 ? 180 : 260;
      stage.style.setProperty("--cw", w + "px");
      state.R = Math.round((w + 24) / (2 * Math.sin(Math.PI / N)));
      cards.forEach(function (c, i) { c.style.transform = "rotateY(" + (i * step) + "deg) translateZ(" + (-state.R) + "px)"; });
    }
    layout();
    window.addEventListener("resize", layout);

    function render() {
      state.angle += (state.target - state.angle) * 0.09;
      var r = stage.getBoundingClientRect();
      var tilt = prefersReducedMotion ? 0 : clamp((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight * -8, -6, 6);
      ring.style.transform = "rotateX(" + tilt.toFixed(2) + "deg) translateZ(" + state.R + "px) rotateY(" + state.angle.toFixed(3) + "deg)";
      for (var i = 0; i < cards.length; i++) {
        var a = ((i * step + state.angle) % 360 + 360) % 360;
        if (a > 180) a -= 360;
        cards[i].style.visibility = Math.abs(a) > 80 ? "hidden" : "visible";
      }
    }

    var dragging = false, startX = 0, startTarget = 0, moved = 0, lastX = 0, vel = 0;
    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      if (e.pointerType === "mouse") e.preventDefault(); // stops the browser's own image drag from swallowing the gesture
      dragging = true; moved = 0; startX = lastX = e.clientX; startTarget = state.target; vel = 0;
      stage.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      state.target = startTarget + dx * 0.16;
      vel = (e.clientX - lastX) * 0.16; lastX = e.clientX; state.idle = 0;
    });
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });
    window.addEventListener("pointercancel", function () { if (dragging) { dragging = false; stage.classList.remove("is-dragging"); } });
    window.addEventListener("pointerup", function () {
      if (!dragging) return;
      dragging = false; stage.classList.remove("is-dragging");
      state.target += clamp(vel, -3, 3) * 8;
    });
    stage.addEventListener("click", function (e) {
      var card = e.target.closest(".ring-card");
      if (card && moved < 6) openQuickLook(card.dataset.id, card);
    });
    function frontIndex() { return ((Math.round(-state.target / step) % N) + N) % N; }
    function turn(dir) { state.target = Math.round(state.target / step) * step + dir * step; state.idle = 0; }
    document.getElementById("sigPrev").addEventListener("click", function () { turn(1); });
    document.getElementById("sigNext").addEventListener("click", function () { turn(-1); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { turn(1); e.preventDefault(); }
      else if (e.key === "ArrowRight") { turn(-1); e.preventDefault(); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openQuickLook(list[frontIndex()].id, stage); }
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { state.visible = en[0].isIntersecting; }, { rootMargin: "100px" }).observe(stage);
    } else state.visible = true;
    (function loop() {
      if (state.visible) {
        state.idle++;
        if (!prefersReducedMotion && !dragging && state.idle > 90 && !stage.matches(":hover") && document.activeElement !== stage) state.target -= 0.04;
        render();
      }
      requestAnimationFrame(loop);
    })();
    render();
  }

  /* ---------- Product cards ---------- */
  var wished = {};
  function productCard(s) {
    var card = el("article", "pcard" + (s.sold ? " is-sold" : ""));
    card.innerHTML =
      '<div class="pcard-media">' +
        '<img src="' + sareeImage(s.id) + '" alt="' + s.name + ' draped on a stand" loading="lazy" width="900" height="1350">' +
        (s.back ? '<img class="alt" src="images/saree-' + s.back + '.jpg" alt="" loading="lazy">' : '') +
        '<button type="button" class="pcard-open" data-open="' + s.id + '" aria-label="Look closer: ' + s.name + '"></button>' +
        (s.sold ? '<span class="pcard-tag sold">Sold out</span>' : (s.tag === "Limited edition" ? '<span class="pcard-tag">Limited</span>' : '')) +
        '<button type="button" class="wish" data-wish="' + s.id + '" aria-pressed="false" aria-label="Save ' + s.name + '">' + HEART + '</button>' +
        (s.sold ? '<button type="button" class="pcard-add" data-ask="' + s.id + '">Ask for the next weave</button>'
                : '<button type="button" class="pcard-add" data-add="' + s.id + '">Add to bag</button>') +
      '</div>' +
      '<h3>' + s.name + '</h3><p class="pcard-meta">Pure Mysore silk &middot; woven zari</p><p class="pcard-price">' + formatRupees(s.price) + '</p>';
    return card;
  }

  function handleProductClicks(container) {
    container.addEventListener("click", function (e) {
      var b;
      if ((b = e.target.closest("[data-add]"))) { addToBag(b.dataset.add, "Unstitched blouse piece", 1, b); return; }
      if ((b = e.target.closest("[data-ask]"))) {
        var s = findSaree(b.dataset.ask);
        prefillEnquiry("A Mysore silk saree", "The " + s.name + " shows as sold out. Could you let me know when the next weave is due?");
        return;
      }
      if ((b = e.target.closest("[data-wish]"))) {
        var on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(on));
        wished[b.dataset.wish] = on;
        showToast(on ? "Saved to your shortlist" : "Removed from your shortlist");
        return;
      }
      if ((b = e.target.closest("[data-open]"))) openQuickLook(b.dataset.open, b);
    });
  }

  function initProductRows() {
    var sold = document.getElementById("soldRow");
    SAREES.filter(function (s) { return s.sold; }).forEach(function (s) { sold.appendChild(productCard(s)); });
    handleProductClicks(sold);
  }

  /* ---------- Bridal collection ---------- */
  function initBridal() {
    var row = document.getElementById("bridalRow");
    var ids = ["red", "wine", "jamoon", "peacock"];
    var cards = ids.map(function (id) {
      var s = findSaree(id);
      var c = el("article", "bcard", row,
        '<img src="' + sareeImage(id) + '" alt="' + s.name + '" loading="lazy" width="900" height="1350" draggable="false">' +
        '<span class="bcard-body"><span class="bcard-name">' + s.name + '</span><span class="bcard-price">' + formatRupees(s.price) + '</span></span>' +
        '<button type="button" data-add="' + id + '">Add to bag</button>');
      c.dataset.id = id;
      return c;
    });
    handleProductClicks(row);
    initBridalStack(row, cards);

    var imgs = Array.prototype.slice.call(document.querySelectorAll("#bridalFeature img"));
    var idx = 0, section = document.getElementById("bridal"), visible = false;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(section);
    if (!prefersReducedMotion) setInterval(function () {
      if (!visible) return;
      imgs[idx].classList.remove("is-on");
      idx = (idx + 1) % imgs.length;
      imgs[idx].classList.add("is-on");
    }, 4200);
  }

  /* Bridal: swipe the top card away and it slips to the back of the stack */
  function initBridalStack(stack, cards) {
    var order = cards.slice(), shown = 0, numEl = document.getElementById("bNum");
    document.getElementById("bTotal").textContent = String(cards.length).padStart(2, "0");
    function layout() {
      order.forEach(function (c, d) {
        var rot = d === 0 ? 0 : (d % 2 ? 1 : -1) * (2 + d * 1.6);
        var t = "translate(" + (d * 14) + "px, " + (d * -10) + "px) rotate(" + rot + "deg) scale(" + (1 - d * 0.05) + ")";
        c.style.setProperty("--t", t);
        c.style.transform = "";
        c.style.zIndex = String(order.length - d);
        c.style.opacity = d > 3 ? "0" : "1";
        c.classList.toggle("is-top", d === 0);
        c.setAttribute("aria-hidden", d === 0 ? "false" : "true");
        c.querySelectorAll("button").forEach(function (b) { b.tabIndex = d === 0 ? 0 : -1; });
      });
      numEl.textContent = String(shown + 1).padStart(2, "0");
    }
    function next(dir) {
      var top = order[0];
      top.style.transform = "translate(" + (dir * 130) + "%, -4%) rotate(" + (dir * 18) + "deg)";
      top.style.opacity = "0";
      setTimeout(function () {
        order.push(order.shift());
        shown = (shown + 1) % cards.length;
        top.style.transition = "none";
        layout();
        top.style.opacity = "0";
        void top.offsetWidth;
        top.style.transition = "";
        top.style.opacity = "1";
      }, 380);
    }
    function prev() {
      var last = order.pop();
      order.unshift(last);
      shown = (shown - 1 + cards.length) % cards.length;
      last.style.transition = "none";
      last.style.transform = "translate(-130%, -4%) rotate(-18deg)";
      last.style.opacity = "0";
      last.style.zIndex = String(cards.length + 1);
      void last.offsetWidth;
      last.style.transition = "";
      layout();
    }
    document.getElementById("bNext").addEventListener("click", function () { next(1); });
    document.getElementById("bPrev").addEventListener("click", prev);

    // Drag / swipe
    var startX = 0, startY = 0, dx = 0, dragging = false, card = null, moved = false;
    stack.addEventListener("pointerdown", function (e) {
      card = e.target.closest(".bcard.is-top");
      if (!card || e.target.closest("button")) { card = null; return; }
      dragging = true; moved = false; startX = e.clientX; startY = e.clientY; dx = 0;
      card.classList.add("is-dragging");
      try { card.setPointerCapture(e.pointerId); } catch (err) {}
    });
    stack.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      dx = e.clientX - startX;
      if (!moved && Math.abs(e.clientY - startY) > Math.abs(dx) && Math.abs(e.clientY - startY) > 8) { end(); return; }
      if (Math.abs(dx) > 6) moved = true;
      card.style.transform = "translate(" + dx + "px, " + (Math.abs(dx) * -0.05) + "px) rotate(" + (dx / 18) + "deg)";
    });
    function end() {
      if (!dragging) return;
      dragging = false;
      card.classList.remove("is-dragging");
      if (Math.abs(dx) > 80) next(dx > 0 ? 1 : -1);
      else {
        card.style.transform = "";
        if (!moved) openQuickLook(card.dataset.id, card);
      }
    }
    stack.addEventListener("pointerup", end);
    stack.addEventListener("pointercancel", function () { moved = true; dx = 0; end(); });
    stack.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") next(1);
      if (e.key === "ArrowLeft") prev();
    });
    layout();
  }

  /* ---------- New arrivals: drape reels that stack as you scroll ---------- */
  var DRAPES = [
    { v: "red-saree", tag: "Kumkum red", title: "Red that holds <em>the light</em>", text: "Kumkum red Mysore silk with fine gold stripes, worn the way it is meant to be: pleats crisp, pallu loose over the arm.", notes: ["Pure Mysore silk", "Woven zari stripes", "Blouse stitched to measure"] },
    { v: "orange-saree", tag: "Marigold", title: "Marigold, <em>for the morning</em>", text: "A warm marigold silk with a broad zari border. Light enough to wear all day, rich enough for the haldi.", notes: ["Pure Mysore silk", "Broad zari border", "Ready to drape"] },
    { v: "blue-saree", tag: "Royal blue", title: "Blue, <em>with a gold edge</em>", text: "Deep royal blue scattered with small zari buttas, and a pallu that shows its border when it falls over the shoulder.", notes: ["Pure Mysore silk", "All-over buttas", "Contrast pallu"] },
    { v: "lehenga", tag: "Bridal couture", title: "A lehenga, <em>made to measure</em>", text: "Gold silk pleated into a full skirt, with a hand-embroidered blouse. Designed and stitched in our Sahakar Nagar studio.", notes: ["Stitched to your measure", "Hand embroidery", "Bridal fittings"], ask: "A bridal lehenga" }
  ];
  function initDrapes() {
    var wrap = document.getElementById("drapes");
    if (!wrap) return;
    var cards = DRAPES.map(function (d, i) {
      var c = el("article", "drape", wrap,
        '<div class="drape-media">' +
          '<video muted playsinline loop preload="none" poster="videos/drape-' + d.v + '.jpg" aria-label="' + d.tag + ' drape in motion"><source src="videos/drape-' + d.v + '.mp4" type="video/mp4"></video>' +
          '<button type="button" class="drape-play" aria-label="Pause video">&#10074;&#10074;</button>' +
        '</div>' +
        '<div class="drape-info">' +
          '<p class="drape-num">' + String(i + 1).padStart(2, "0") + ' <span>/ ' + String(DRAPES.length).padStart(2, "0") + '</span></p>' +
          '<p class="drape-tag">' + d.tag + '</p>' +
          '<h3 class="drape-title">' + d.title + '</h3>' +
          '<p class="drape-text">' + d.text + '</p>' +
          '<ul class="drape-notes">' + d.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("") + '</ul>' +
          '<button type="button" class="btn btn-ivory drape-cta">Ask about this one</button>' +
        '</div>' +
        '<span class="drape-dim" aria-hidden="true"></span>');
      c.style.setProperty("--i", i);
      var video = c.querySelector("video"), playBtn = c.querySelector(".drape-play"), userPaused = false;
      // Skip the logo outro at the end of each reel so the loop stays on the silk
      video.addEventListener("timeupdate", function () {
        if (video.duration && video.currentTime > video.duration - 3.4) video.currentTime = 0.2;
      });
      playBtn.addEventListener("click", function () {
        userPaused = !video.paused;
        if (userPaused) video.pause(); else video.play().catch(function () {});
        playBtn.innerHTML = userPaused ? "&#9658;" : "&#10074;&#10074;";
        playBtn.setAttribute("aria-label", userPaused ? "Play video" : "Pause video");
      });
      c.querySelector(".drape-cta").addEventListener("click", function () {
        prefillEnquiry(d.ask || "A Mysore silk saree", "I saw the " + d.tag.toLowerCase() + " " + (d.ask ? "lehenga" : "saree") + " on your website. Could you share the price and availability?");
      });
      c._video = video;
      c._userPaused = function () { return userPaused; };
      return c;
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var c = en.target, v = c._video;
          if (en.isIntersecting && en.intersectionRatio > 0.35) {
            if (v.preload !== "auto") { v.preload = "auto"; }
            if (!prefersReducedMotion && !c._userPaused()) v.play().catch(function () {});
          } else v.pause();
        });
      }, { threshold: [0, 0.35, 0.6] });
      cards.forEach(function (c) { io.observe(c); });
    }

    // Each card shrinks and darkens a little as the next one slides over it
    var pending = false;
    function paint() {
      pending = false;
      cards.forEach(function (c, i) {
        var nxt = cards[i + 1];
        if (!nxt) { c.style.transform = ""; return; }
        var a = c.getBoundingClientRect(), b = nxt.getBoundingClientRect();
        var p = clamp(1 - (b.top - a.top) / a.height, 0, 1);
        c.style.transform = "scale(" + (1 - p * 0.06).toFixed(4) + ")";
        c.querySelector(".drape-dim").style.opacity = (p * 0.55).toFixed(3);
      });
    }
    window.addEventListener("scroll", function () { if (!pending) { pending = true; requestAnimationFrame(paint); } }, { passive: true });
    window.addEventListener("resize", paint);
    paint();
  }

  /* ---------- The edit this week ---------- */
  function initEditRows() {
    function fill(rowId, ids) {
      var row = document.getElementById(rowId);
      ids.forEach(function (id) {
        var s = findSaree(id);
        var item = el("div", "hitem", row,
          '<button type="button" class="hitem-img" data-open="' + id + '" aria-label="Look closer: ' + s.name + '"><img src="' + sareeImage(id) + '" alt="" loading="lazy"></button>' +
          '<div><h4>' + s.name + '</h4><p class="meta">Pure Mysore silk</p>' +
          '<div class="mini-opts" role="radiogroup" aria-label="Blouse for ' + s.name + '">' +
            '<button type="button" class="mini-opt" role="radio" aria-checked="true" data-v="Unstitched blouse piece">Unstitched</button>' +
            '<button type="button" class="mini-opt" role="radio" aria-checked="false" data-v="Blouse stitched to measure">Stitched</button>' +
          '</div>' +
          '<div class="hitem-foot"><span class="price">' + formatRupees(s.price) + '</span><button type="button" class="round-add" data-quick="' + id + '" aria-label="Add ' + s.name + ' to bag">' + BAG + '</button></div></div>');
        item.dataset.id = id;
      });
      row.addEventListener("click", function (e) {
        var b;
        if ((b = e.target.closest(".mini-opt"))) {
          b.parentNode.querySelectorAll(".mini-opt").forEach(function (o) { o.setAttribute("aria-checked", String(o === b)); });
          return;
        }
        if ((b = e.target.closest("[data-quick]"))) {
          var chosen = b.closest(".hitem").querySelector('.mini-opt[aria-checked="true"]');
          addToBag(b.dataset.quick, chosen ? chosen.dataset.v : "Unstitched blouse piece", 1, b);
          return;
        }
        if ((b = e.target.closest("[data-open]"))) openQuickLook(b.dataset.open, b);
      });
    }
    fill("rowEveryday", ["yellow", "grey-checks", "mustard-checks", "rust-orange", "teal-border"]);
    fill("rowWedding", ["red-2", "red", "wine", "rust-peacock", "blue-mango"]);
  }

  /* ---------- Change the look ---------- */
  function initLookSpotlight() {
    var looks = ["wine", "teal-blue", "jamoon", "rust-peacock", "peacock"].map(findSaree);
    var thumbs = document.getElementById("lookThumbs");
    var swatches = document.getElementById("lookSwatches");
    var imgA = document.getElementById("lookImgA"), imgB = document.getElementById("lookImgB");
    var info = document.querySelector(".look-info");
    var drapeBtn = document.getElementById("drapeBtn"), drapeLabel = document.getElementById("drapeLabel");
    var addBtn = document.getElementById("lookAdd"), addLabel = document.getElementById("lookAddLabel");
    var qtyVal = document.getElementById("qtyVal");
    var current = 0, showingBack = false, front = imgA, qty = 1, swapTimer;

    looks.forEach(function (s, i) {
      var t = el("button", "look-thumb", thumbs, '<img src="' + sareeImage(s.id) + '" alt="" loading="lazy">');
      t.type = "button";
      t.setAttribute("role", "tab");
      t.setAttribute("aria-label", s.name);
      t.dataset.i = i;
      var sw = el("button", "swatch", swatches);
      sw.type = "button";
      sw.setAttribute("role", "radio");
      sw.setAttribute("aria-label", s.colour);
      sw.style.setProperty("--c", s.c);
      sw.dataset.i = i;
    });

    function crossfade(src, alt) {
      var back = front === imgA ? imgB : imgA;
      back.src = src;
      back.alt = alt;
      back.classList.add("is-on");
      front.classList.remove("is-on");
      front = back;
    }

    function render(i, instant) {
      var s = looks[i];
      thumbs.querySelectorAll(".look-thumb").forEach(function (t, k) {
        t.setAttribute("aria-selected", String(k === i));
        t.tabIndex = k === i ? 0 : -1;
      });
      swatches.querySelectorAll(".swatch").forEach(function (sw, k) { sw.setAttribute("aria-checked", String(k === i)); });
      document.getElementById("lookColour").textContent = s.colour;
      function writeText() {
        document.getElementById("lookTag").textContent = s.tag;
        document.getElementById("lookName").textContent = s.name;
        document.getElementById("lookPrice").textContent = formatRupees(s.price);
        document.getElementById("lookDesc").textContent = s.desc;
        info.classList.remove("is-swapping");
      }
      if (instant) writeText();
      else { info.classList.add("is-swapping"); clearTimeout(swapTimer); swapTimer = setTimeout(writeText, prefersReducedMotion ? 0 : 380); }
      showingBack = false;
      drapeBtn.setAttribute("aria-pressed", "false");
      drapeLabel.textContent = "See the pallu";
      addBtn.classList.remove("is-done");
      addLabel.textContent = "Add to bag";
    }

    function select(i) {
      i = (i + looks.length) % looks.length;
      if (i === current) return;
      current = i;
      crossfade(sareeImage(looks[i].id, true), looks[i].name + ", full drape");
      render(i);
    }

    thumbs.addEventListener("click", function (e) { var t = e.target.closest(".look-thumb"); if (t) select(+t.dataset.i); });
    thumbs.addEventListener("keydown", function (e) {
      var dir = (e.key === "ArrowDown" || e.key === "ArrowRight") ? 1 : (e.key === "ArrowUp" || e.key === "ArrowLeft") ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      select(current + dir);
      thumbs.querySelectorAll(".look-thumb")[current].focus();
    });
    swatches.addEventListener("click", function (e) { var s = e.target.closest(".swatch"); if (s) select(+s.dataset.i); });
    document.getElementById("lookPrev").addEventListener("click", function () { select(current - 1); });
    document.getElementById("lookNext").addEventListener("click", function () { select(current + 1); });
    drapeBtn.addEventListener("click", function () {
      var s = looks[current];
      showingBack = !showingBack;
      crossfade(showingBack ? "images/saree-" + s.back + ".jpg" : sareeImage(s.id, true), s.name + (showingBack ? ", the pallu" : ", full drape"));
      drapeBtn.setAttribute("aria-pressed", String(showingBack));
      drapeLabel.textContent = showingBack ? "See the drape" : "See the pallu";
    });
    document.querySelectorAll("#blouseOpts .opt").forEach(function (o, k, all) {
      o.addEventListener("click", function () {
        all.forEach(function (x) { x.classList.toggle("is-on", x === o); x.setAttribute("aria-checked", String(x === o)); });
      });
    });
    document.getElementById("qtyMinus").addEventListener("click", function () { qty = Math.max(1, qty - 1); qtyVal.textContent = qty; });
    document.getElementById("qtyPlus").addEventListener("click", function () { qty = Math.min(5, qty + 1); qtyVal.textContent = qty; });
    addBtn.addEventListener("click", function () {
      var blouse = document.querySelector("#blouseOpts .opt.is-on").dataset.v;
      addToBag(looks[current].id, blouse, qty, null);
      addBtn.classList.add("is-done");
      addLabel.textContent = "Added to bag";
    });
    imgA.alt = looks[0].name + ", full drape";
    render(0, true);
  }

  /* ---------- Worth your attention: expanding strips ---------- */
  function initStrips() {
    var wrap = document.getElementById("strips");
    var strips = [];
    STRIPS.forEach(function (s, i) {
      var b = el("button", "strip" + (i === 2 ? " is-open" : ""), wrap,
        '<img class="s-gray" src="images/' + s.img + '.jpg" alt="" loading="lazy">' +
        '<img class="s-color" src="images/' + s.img + '.jpg" alt="" loading="lazy">' +
        '<span class="s-num">0' + (i + 1) + '</span><span class="s-label">' + s.label + '</span>' +
        '<span class="s-body"><span class="s-title">' + s.title + '</span><span class="s-text">' + s.text + '</span><span class="s-link">Take a look &rarr;</span></span>');
      b.type = "button";
      b.setAttribute("aria-expanded", i === 2 ? "true" : "false");
      b.dataset.link = s.link;
      strips.push(b);
    });
    var openIdx = 2, dragMoved = 0;
    function open(target, center) {
      strips.forEach(function (s, k) {
        var on = s === target;
        if (on) openIdx = k;
        s.classList.toggle("is-open", on);
        s.setAttribute("aria-expanded", String(on));
      });
      if (center) {
        // wait for the width transition, then bring the open strip into view
        setTimeout(function () {
          var r = target.getBoundingClientRect(), w = wrap.getBoundingClientRect();
          wrap.scrollBy({ left: r.left + r.width / 2 - (w.left + w.width / 2), behavior: smooth() });
        }, prefersReducedMotion ? 0 : 420);
      }
    }
    strips.forEach(function (s) {
      if (finePointer) s.addEventListener("pointerenter", function () { if (!wrap.classList.contains("is-dragging")) open(s); });
      s.addEventListener("focus", function () { open(s, true); });
      s.addEventListener("click", function () {
        if (dragMoved > 6) return;
        if (!s.classList.contains("is-open")) { open(s, true); return; }
        var dest = document.querySelector(s.dataset.link);
        if (dest) dest.scrollIntoView({ behavior: smooth() });
      });
    });
    document.getElementById("stripPrev").addEventListener("click", function () { open(strips[(openIdx - 1 + strips.length) % strips.length], true); });
    document.getElementById("stripNext").addEventListener("click", function () { open(strips[(openIdx + 1) % strips.length], true); });

    // Drag to scroll sideways with a mouse; touch uses native scrolling.
    var down = false, startX = 0, startScroll = 0;
    wrap.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; dragMoved = 0; startX = e.clientX; startScroll = wrap.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      if (dragMoved > 6) wrap.classList.add("is-dragging");
      wrap.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!down) return;
      down = false;
      setTimeout(function () { wrap.classList.remove("is-dragging"); dragMoved = 0; }, 0);
    });
    // The page always scrolls down normally here; sideways is by drag, trackpad swipe or the arrows.
  }

  /* ---------- Season arches drift at different speeds; studio thread draws itself ---------- */
  function initSeasonAndStudio() {
    var season = document.getElementById("season");
    var figs = season ? Array.prototype.slice.call(season.querySelectorAll(".season-arches figure")) : [];
    var speeds = [-50, 40, -30];
    var thread = document.getElementById("studioThread");
    var steps = Array.prototype.slice.call(document.querySelectorAll("#studioSteps li"));
    var studio = document.getElementById("studio");
    var pending = false;
    function paint() {
      pending = false;
      var vh = window.innerHeight;
      if (season && !prefersReducedMotion && window.innerWidth > 820) {
        var r = season.getBoundingClientRect();
        var t = clamp((vh - r.top) / (vh + r.height), 0, 1) - 0.5;
        figs.forEach(function (f, i) {
          f.style.setProperty("--py", (t * speeds[i] * 2).toFixed(1) + "px");
          f.style.setProperty("--fx", (t * -24).toFixed(1) + "px");
          f.style.setProperty("--fy", (t * 30).toFixed(1) + "px");
        });
      }
      if (studio) {
        var s = studio.getBoundingClientRect();
        var p = prefersReducedMotion ? 1 : clamp((vh * 0.85 - s.top) / (s.height * 0.75), 0, 1);
        if (thread) {
          thread.style.setProperty("--p", p.toFixed(3));
          thread.style.setProperty("--nx", (p * thread.clientWidth).toFixed(1) + "px");
        }
        steps.forEach(function (li, i) { li.classList.toggle("is-lit", p > (i + 0.35) / steps.length); });
      }
    }
    window.addEventListener("scroll", function () { if (!pending) { pending = true; requestAnimationFrame(paint); } }, { passive: true });
    window.addEventListener("resize", paint);
    paint();
  }

  /* ---------- Phones: swipeable rows turn like a coverflow ---------- */
  function initCoverflow() {
    if (prefersReducedMotion) return;
    var mq = window.matchMedia("(max-width: 820px)");
    var rows = [
      { row: document.getElementById("occasionRow"), item: "li" },
            { row: document.getElementById("soldRow"), item: ".pcard" },
    ];
    function paint(cfg) {
      var items = cfg.row.querySelectorAll(cfg.item);
      if (!mq.matches) { items.forEach(function (it) { it.style.transform = ""; it.style.opacity = ""; }); return; }
      var rr = cfg.row.getBoundingClientRect(), mid = rr.left + rr.width / 2;
      items.forEach(function (it) {
        var r = it.getBoundingClientRect();
        var d = clamp(((r.left + r.width / 2) - mid) / rr.width, -1.2, 1.2);
        it.style.transform = "rotateY(" + (-d * 28).toFixed(2) + "deg) scale(" + (1 - Math.abs(d) * 0.1).toFixed(3) + ")";
        it.style.opacity = (1 - Math.abs(d) * 0.35).toFixed(3);
      });
    }
    rows.forEach(function (cfg) {
      if (!cfg.row) return;
      var pending = false;
      cfg.row.addEventListener("scroll", function () {
        if (pending) return;
        pending = true;
        requestAnimationFrame(function () { pending = false; paint(cfg); });
      }, { passive: true });
      paint(cfg);
    });
    window.addEventListener("resize", function () { rows.forEach(function (c) { if (c.row) paint(c); }); });
  }

  /* ---------- Reviews: one quote at a time ---------- */
  function initReviews() {
    var stage = document.getElementById("revStage");
    var slides = Array.prototype.slice.call(stage.querySelectorAll(".rev-slide"));
    var bar = document.getElementById("revBar"), num = document.getElementById("revNum");
    var current = 0, elapsed = 0, DURATION = 6500, paused = false, visible = false, last = 0;
    document.getElementById("revTotal").textContent = String(slides.length).padStart(2, "0");
    function show(i) {
      current = (i + slides.length) % slides.length;
      elapsed = 0;
      slides.forEach(function (s, k) { s.classList.toggle("is-on", k === current); s.setAttribute("aria-hidden", k === current ? "false" : "true"); });
      num.textContent = String(current + 1).padStart(2, "0");
    }
    document.getElementById("revPrev").addEventListener("click", function () { show(current - 1); });
    document.getElementById("revNext").addEventListener("click", function () { show(current + 1); });
    stage.addEventListener("pointerenter", function () { paused = true; });
    stage.addEventListener("pointerleave", function () { paused = false; });
    stage.addEventListener("focusin", function () { paused = true; });
    stage.addEventListener("focusout", function () { paused = false; });
    var downX = null;
    stage.addEventListener("pointerdown", function (e) { if (!e.target.closest("button")) downX = e.clientX; });
    stage.addEventListener("pointerup", function (e) {
      if (downX === null) return;
      var dx = e.clientX - downX; downX = null;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(stage);
    (function loop(t) {
      var dt = last && t ? Math.min(t - last, 100) : 0; last = t || 0;
      if (visible && !paused && !prefersReducedMotion) {
        elapsed += dt;
        if (elapsed >= DURATION) show(current + 1);
      }
      bar.style.transform = "scaleX(" + clamp(elapsed / DURATION, 0, 1).toFixed(4) + ")";
      requestAnimationFrame(loop);
    })();
    show(0);
  }

  /* ---------- Edits: a fanned deck of cards you pick and turn over ---------- */
  function initDeck() {
    var deck = document.getElementById("deck");
    var hint = document.getElementById("deckHint");
    var cards = [], picked = null, order = EDITS.map(function (_, i) { return i; });

    EDITS.forEach(function (ed, i) {
      var card = el("div", "deck-card", deck);
      var picks = ed.sarees.map(function (id) {
        var s = findSaree(id);
        return '<button type="button" class="dc-pick" data-open="' + id + '" aria-label="Look closer: ' + s.name + '"><img src="' + sareeImage(id) + '" alt="" loading="lazy"></button>';
      }).join("");
      card.innerHTML =
        '<div class="dc-inner">' +
          '<button type="button" class="dc-front" aria-label="Turn over: ' + ed.title + '">' +
            '<img src="images/' + ed.img + '.jpg" alt="" loading="lazy">' +
            '<span class="dc-num">' + ed.num + '</span>' +
            '<span class="dc-text"><span class="dc-small">' + ed.small + '</span><span class="dc-title">' + ed.title + '</span></span>' +
          '</button>' +
          '<div class="dc-back" inert>' +
            '<span class="dc-small">' + ed.num + ' &middot; ' + ed.small + '</span>' +
            '<span class="dc-title">' + ed.title + '</span>' +
            '<p class="dc-desc">' + ed.text + '</p>' +
            (picks ? '<div class="dc-picks">' + picks + '</div>' : '') +
            '<div class="dc-actions"><a class="dc-go" href="' + ed.link + '">' + ed.go + ' &rarr;</a><button type="button" class="dc-close">Back to the deck</button></div>' +
          '</div>' +
        '</div>';
      cards.push(card);
    });

    function layout() {
      var n = order.length, mobile = window.innerWidth < 820;
      var spread = mobile ? 7 : 9, stepX = mobile ? 0.16 : 0.34;
      var w = cards[0].offsetWidth || 240;
      order.forEach(function (cardIdx, pos) {
        var t = pos - (n - 1) / 2;
        var c = cards[cardIdx];
        c.style.setProperty("--rot", (t * spread) + "deg");
        c.style.setProperty("--tx", Math.round(t * w * stepX) + "px");
        c.style.setProperty("--ty", Math.round(Math.abs(t) * Math.abs(t) * (mobile ? 6 : 10)) + "px");
        c.style.setProperty("--z", String(pos + 1));
      });
    }

    function pick(card) {
      if (picked === card) return;
      if (picked) unpick(true);
      picked = card;
      card.classList.add("is-picked");
      deck.classList.add("has-pick");
      card.querySelector(".dc-back").removeAttribute("inert");
      card.querySelector(".dc-front").setAttribute("tabindex", "-1");
      hint.textContent = "Tap outside to put it back";
      setTimeout(function () { var c = card.querySelector(".dc-close"); if (c) c.focus({ preventScroll: true }); }, prefersReducedMotion ? 0 : 600);
    }
    function unpick(silent) {
      if (!picked) return;
      var card = picked;
      picked = null;
      card.classList.remove("is-picked");
      deck.classList.remove("has-pick");
      card.querySelector(".dc-back").setAttribute("inert", "");
      card.querySelector(".dc-front").removeAttribute("tabindex");
      hint.textContent = "Tap a card to turn it";
      if (!silent) card.querySelector(".dc-front").focus({ preventScroll: true });
    }

    deck.addEventListener("click", function (e) {
      var b;
      if ((b = e.target.closest(".dc-pick"))) { openQuickLook(b.dataset.open, b); return; }
      if (e.target.closest(".dc-close")) { unpick(); return; }
      if ((b = e.target.closest(".dc-front"))) { pick(b.closest(".deck-card")); return; }
      if (!e.target.closest(".dc-back")) unpick(true);
    });
    deck.addEventListener("keydown", function (e) { if (e.key === "Escape") unpick(); });
    document.addEventListener("click", function (e) { if (picked && !deck.contains(e.target) && !e.target.closest("dialog")) unpick(true); });
    deck.addEventListener("click", function (e) {
      var go = e.target.closest(".dc-go");
      if (go) setTimeout(function () { unpick(true); }, 400);
    });

    document.getElementById("deckShuffle").addEventListener("click", function () {
      unpick(true);
      deck.classList.remove("is-dealt");
      setTimeout(function () {
        for (var i = order.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t;
        }
        layout();
        deck.classList.add("is-dealt");
      }, prefersReducedMotion ? 0 : 650);
    });

    layout();
    window.addEventListener("resize", layout);
    // Deal the fan when the deck comes into view
    if (prefersReducedMotion || !("IntersectionObserver" in window)) deck.classList.add("is-dealt");
    else {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { setTimeout(function () { deck.classList.add("is-dealt"); }, 250); io.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(deck);
    }
  }

  /* ---------- Lookbook chapters ---------- */
  function initLookbook() {
    var section = document.getElementById("lookbook");
    var bgs = document.getElementById("lbBgs"), tint = document.getElementById("lbTint");
    var copy = document.getElementById("lbCopy"), prods = document.getElementById("lbProducts");
    var bar = document.getElementById("lbBar");
    var imgs = [], current = -1, elapsed = 0, DURATION = 7000, paused = false, visible = false, last = 0, swapT;
    document.getElementById("lbTotal").textContent = String(CHAPTERS.length).padStart(2, "0");

    CHAPTERS.forEach(function (c) { var im = el("img", "", bgs); im.src = "images/" + c.img + ".jpg"; im.alt = ""; im.loading = "lazy"; imgs.push(im); });

    function show(i) {
      i = (i + CHAPTERS.length) % CHAPTERS.length;
      if (i === current) return;
      current = i; elapsed = 0;
      var c = CHAPTERS[i];
      imgs.forEach(function (im, k) { im.classList.toggle("is-on", k === i); });
      tint.style.setProperty("--tint", c.tint);
      document.getElementById("lbNum").textContent = String(i + 1).padStart(2, "0");
      copy.classList.add("is-swapping");
      clearTimeout(swapT);
      swapT = setTimeout(function () {
        document.getElementById("lbTitleText").textContent = c.title;
        document.getElementById("lbSub").textContent = c.sub;
        prods.innerHTML = "";
        c.products.forEach(function (id, k) {
          var s = findSaree(id);
          var b = el("button", "lb-prod" + (k === 0 ? " is-big" : ""), prods,
            '<img src="' + sareeImage(id) + '" alt="" loading="lazy"><span class="lb-bag">' + BAG + '</span>');
          b.type = "button";
          b.dataset.id = id;
          b.setAttribute("aria-label", "Look closer: " + s.name + ", " + formatRupees(s.price));
        });
        copy.classList.remove("is-swapping");
      }, prefersReducedMotion ? 0 : 420);
    }

    prods.addEventListener("pointerover", function (e) {
      var b = e.target.closest(".lb-prod");
      if (!b) return;
      prods.querySelectorAll(".lb-prod").forEach(function (p) { p.classList.toggle("is-big", p === b); });
    });
    prods.addEventListener("focusin", function (e) {
      var b = e.target.closest(".lb-prod");
      if (b) prods.querySelectorAll(".lb-prod").forEach(function (p) { p.classList.toggle("is-big", p === b); });
    });
    prods.addEventListener("click", function (e) {
      var b = e.target.closest(".lb-prod");
      if (!b) return;
      if (e.target.closest(".lb-bag")) addToBag(b.dataset.id, "Unstitched blouse piece", 1, b);
      else openQuickLook(b.dataset.id, b);
    });

    section.addEventListener("keydown", function (e) {
      if (e.target !== section) return;
      if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
    });
    var downX = null;
    section.addEventListener("pointerdown", function (e) { if (!e.target.closest(".lb-prod")) downX = e.clientX; });
    window.addEventListener("pointerup", function (e) {
      if (downX === null) return;
      var dx = e.clientX - downX;
      downX = null;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    });
    section.addEventListener("pointerenter", function () { paused = true; });
    section.addEventListener("pointerleave", function () { paused = false; });
    section.addEventListener("focusin", function () { paused = true; });
    section.addEventListener("focusout", function () { paused = false; });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(section);

    (function loop(t) {
      var dt = last && t ? Math.min(t - last, 100) : 0; last = t || 0;
      if (visible && !paused && !prefersReducedMotion) {
        elapsed += dt;
        if (elapsed >= DURATION) show(current + 1);
      }
      bar.style.transform = "scaleX(" + clamp(elapsed / DURATION, 0, 1).toFixed(4) + ")";
      requestAnimationFrame(loop);
    })();
    show(0);
  }

  /* ---------- Range slider ---------- */
  function initRangeSlider() {
    var frame = document.getElementById("rangeFrame");
    var count = document.getElementById("rangeCount");
    var imgs = RANGE_IMAGES.map(function (r, i) {
      var im = el("img", i === 0 ? "is-on" : "", frame);
      im.src = "images/" + r.img + ".jpg"; im.alt = r.alt; im.loading = "lazy";
      return im;
    });
    var idx = 0;
    function go(i) {
      idx = (i + imgs.length) % imgs.length;
      imgs.forEach(function (im, k) { im.classList.toggle("is-on", k === idx); });
      count.textContent = (idx + 1) + " / " + imgs.length;
    }
    document.getElementById("rangePrev").addEventListener("click", function () { go(idx - 1); });
    document.getElementById("rangeNext").addEventListener("click", function () { go(idx + 1); });
    var downX = null;
    frame.addEventListener("pointerdown", function (e) { downX = e.clientX; });
    frame.addEventListener("pointerup", function (e) {
      if (downX === null) return;
      var dx = e.clientX - downX; downX = null;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Bag ---------- */
  var bag = [];
  function addToBag(id, blouse, qty, trigger) {
    var s = findSaree(id);
    if (!s || s.sold) return;
    var existing = bag.filter(function (b) { return b.id === id && b.blouse === blouse; })[0];
    if (existing) existing.qty = Math.min(5, existing.qty + qty);
    else bag.push({ id: id, blouse: blouse, qty: qty });
    renderBag();
    var btn = document.getElementById("bagBtn");
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    showToast("Added to your bag");
  }
  function renderBag() {
    var list = document.getElementById("bagList");
    var count = bag.reduce(function (n, b) { return n + b.qty; }, 0);
    var total = bag.reduce(function (n, b) { return n + b.qty * findSaree(b.id).price; }, 0);
    var badge = document.getElementById("bagCount");
    badge.textContent = count;
    badge.classList.toggle("has", count > 0);
    document.getElementById("bagBtn").setAttribute("aria-label", "Open your bag, " + count + (count === 1 ? " item" : " items"));
    list.innerHTML = "";
    bag.forEach(function (b, i) {
      var s = findSaree(b.id);
      el("li", "bag-item", list,
        '<img src="' + sareeImage(b.id) + '" alt="">' +
        '<div><h4>' + s.name + '</h4><p>' + b.blouse + ' &middot; Qty ' + b.qty + '</p><p>' + formatRupees(s.price * b.qty) + '</p></div>' +
        '<button type="button" class="bag-remove" data-i="' + i + '" aria-label="Remove ' + s.name + '">Remove</button>');
    });
    document.getElementById("bagEmpty").hidden = bag.length > 0;
    document.getElementById("bagFoot").hidden = bag.length === 0;
    document.getElementById("bagTotal").textContent = formatRupees(total);
  }
  function initBag() {
    var drawer = document.getElementById("bagDrawer");
    var trigger = document.getElementById("bagBtn");
    trigger.addEventListener("click", function () {
      renderBag();
      drawer.showModal();
      document.body.classList.add("has-dialog");
      document.getElementById("bagClose").focus();
    });
    function close() { if (drawer.open) drawer.close(); }
    document.getElementById("bagClose").addEventListener("click", close);
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) close();
      var r = e.target.closest(".bag-remove");
      if (r) { bag.splice(+r.dataset.i, 1); renderBag(); }
    });
    drawer.addEventListener("close", function () { document.body.classList.remove("has-dialog"); trigger.focus({ preventScroll: true }); });
    document.getElementById("bagSend").addEventListener("click", function () {
      var lines = ["Hello Nadah, I'd like to enquire about these sarees:", ""];
      bag.forEach(function (b) {
        var s = findSaree(b.id);
        lines.push("- " + s.name + " (" + formatRupees(s.price) + "), " + b.blouse + ", qty " + b.qty);
      });
      lines.push("", "Total: " + document.getElementById("bagTotal").textContent);
      window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
    renderBag();
  }

  /* ---------- Quick look dialog ---------- */
  var quickTrigger = null, quickId = null;
  function openQuickLook(id, trigger) {
    var s = findSaree(id);
    var dialog = document.getElementById("quickLook");
    if (!s) return;
    quickTrigger = trigger || null;
    quickId = id;
    var img = document.getElementById("quickImg");
    img.src = sareeImage(id, true);
    img.alt = s.name + " draped on a stand";
    document.getElementById("quickName").textContent = s.name;
    document.getElementById("quickPrice").textContent = formatRupees(s.price);
    document.getElementById("quickTag").textContent = s.sold ? "Sold out" : s.tag;
    var add = document.getElementById("quickAdd");
    add.hidden = !!s.sold;
    if (dialog.open) return;
    dialog.showModal();
    document.body.classList.add("has-dialog");
    document.getElementById("quickClose").focus();
  }
  function closeQuickLook() { var d = document.getElementById("quickLook"); if (d.open) d.close(); }
  function initQuickLook() {
    var dialog = document.getElementById("quickLook");
    document.getElementById("quickClose").addEventListener("click", closeQuickLook);
    dialog.addEventListener("click", function (e) { if (e.target === dialog) closeQuickLook(); });
    dialog.addEventListener("close", function () {
      document.body.classList.remove("has-dialog");
      if (quickTrigger && document.contains(quickTrigger)) quickTrigger.focus({ preventScroll: true });
    });
    document.getElementById("quickAdd").addEventListener("click", function () { addToBag(quickId, "Unstitched blouse piece", 1, null); closeQuickLook(); });
    document.getElementById("quickAsk").addEventListener("click", function () {
      var s = findSaree(quickId);
      closeQuickLook();
      prefillEnquiry("A Mysore silk saree", "I'd like to know more about the " + s.name + " (" + formatRupees(s.price) + ").");
    });
  }

  /* ---------- Waves and bend (transform only) ---------- */
  function initScrollEffects() {
    if (prefersReducedMotion) return;
    var waves = Array.prototype.slice.call(document.querySelectorAll(".wave"));
    var bend = document.querySelector(".bridal .bend");
    var lastY = window.scrollY, v = 0;
    (function frame() {
      var y = window.scrollY, d = y - lastY;
      lastY = y;
      v += (d - v) * 0.12;
      if (Math.abs(v) < 0.01) v = 0;
      var stretch = clamp(1 + Math.abs(v) * 0.03, 1, 1.9);
      waves.forEach(function (w) { if (inView(w, 200)) w.style.transform = "scaleY(" + stretch.toFixed(3) + ")"; });
      if (bend && inView(bend, 100)) bend.style.transform = "perspective(1600px) rotateX(" + clamp(-v * 0.08, -4, 4).toFixed(2) + "deg)";
      requestAnimationFrame(frame);
    })();
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) { items.forEach(function (n) { n.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Enquiry form ---------- */
  function prefillEnquiry(interest, message) {
    if (interest) document.getElementById("fInterest").value = interest;
    if (message) document.getElementById("fMsg").value = message;
    showFormView();
    document.getElementById("visit").scrollIntoView({ behavior: smooth(), block: "start" });
    setTimeout(function () { document.getElementById("fName").focus({ preventScroll: true }); }, prefersReducedMotion ? 0 : 700);
  }
  function normaliseMobile(raw) {
    var d = String(raw).replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }
  function validateIndianMobile(raw) { return /^[6-9]\d{9}$/.test(normaliseMobile(raw)); }
  function buildWhatsAppMessage(data) {
    var lines = ["Hello Nadah, I'd like to enquire.", "", "Name: " + data.name, "Mobile: +91 " + data.phone, "Looking for: " + data.interest];
    if (data.date) lines.push("Needed by: " + new Date(data.date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }));
    if (data.message) lines.push("", data.message);
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
  }
  function showFieldError(field, errorEl, show) {
    field.closest(".field").classList.toggle("has-error", show);
    errorEl.hidden = !show;
    field.setAttribute("aria-invalid", show ? "true" : "false");
  }
  function showFormView() {
    document.getElementById("formBody").hidden = false;
    document.getElementById("formSuccess").hidden = true;
    document.getElementById("enquiryForm").classList.remove("is-loading");
  }
  function initEnquiryForm() {
    var form = document.getElementById("enquiryForm");
    var nameEl = document.getElementById("fName"), phoneEl = document.getElementById("fPhone");
    var nameErr = document.getElementById("fNameErr"), phoneErr = document.getElementById("fPhoneErr");
    var formError = document.getElementById("formError"), status = document.getElementById("formStatus");
    var success = document.getElementById("formSuccess"), fallback = document.getElementById("waFallback");
    var dateEl = document.getElementById("fDate");
    var t = new Date();
    dateEl.min = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
    phoneEl.addEventListener("input", function () { if (phoneEl.getAttribute("aria-invalid") === "true" && validateIndianMobile(phoneEl.value)) showFieldError(phoneEl, phoneErr, false); });
    nameEl.addEventListener("input", function () { if (nameEl.getAttribute("aria-invalid") === "true" && nameEl.value.trim()) showFieldError(nameEl, nameErr, false); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      formError.hidden = true;
      var nameOk = nameEl.value.trim().length > 1, phoneOk = validateIndianMobile(phoneEl.value);
      showFieldError(nameEl, nameErr, !nameOk);
      showFieldError(phoneEl, phoneErr, !phoneOk);
      if (!nameOk || !phoneOk) { (nameOk ? phoneEl : nameEl).focus(); status.textContent = "Please fix the highlighted fields."; return; }
      var url = buildWhatsAppMessage({ name: nameEl.value.trim(), phone: normaliseMobile(phoneEl.value), interest: document.getElementById("fInterest").value, date: dateEl.value, message: document.getElementById("fMsg").value.trim() });
      form.classList.add("is-loading");
      status.textContent = "Opening WhatsApp";
      var failed = !navigator.onLine;
      if (!failed) { try { window.open(url, "_blank", "noopener"); } catch (err) { failed = true; } }
      setTimeout(function () {
        form.classList.remove("is-loading");
        fallback.href = url;
        if (failed) {
          formError.textContent = "You seem to be offline, so WhatsApp couldn't open. Check your connection and try again, or call us.";
          formError.hidden = false;
          status.textContent = formError.textContent;
          return;
        }
        document.getElementById("formBody").hidden = true;
        success.hidden = false;
        success.focus();
        status.textContent = "WhatsApp opened with your message.";
      }, 650);
    });
    document.getElementById("formReset").addEventListener("click", function () { form.reset(); showFormView(); nameEl.focus(); });
  }

  function initNewsletter() {
    var form = document.getElementById("newsForm"), input = document.getElementById("newsEmail"), msg = document.getElementById("newsMsg");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
        msg.textContent = "Please enter a valid email address.";
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      input.setAttribute("aria-invalid", "false");
      msg.textContent = "Thank you. You're on the list.";
      form.reset();
    });
  }

  function initApp() {
    playSilkIntro();
    initHeaderState();
    initMobileMenu();
    initJourney();
    initOccasions();
    initSignatureRing();
    initProductRows();
    initBridal();
    initDrapes();
    initEditRows();
    initLookSpotlight();
    initStrips();
    initDeck();
    initReviews();
    initCoverflow();
    initSeasonAndStudio();
    initLookbook();
    initRangeSlider();
    initBag();
    initQuickLook();
    initEnquiryForm();
    initNewsletter();
    initReveal();
    initScrollEffects();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initApp);
  else initApp();
})();
