/* motion.js — runtime micro-animations. Adds html.mo only if it can run; content stays visible otherwise. */
(function () {
  "use strict";
  var d = document, de = d.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var io = "IntersectionObserver" in window;

  function init() {
    try {
      if (!reduce) de.classList.add("mo");
      hero(); counters(); mocks(); stagger(); process(); spotlight(); arrows(); header();
    } catch (e) { de.classList.remove("mo"); }
  }

  function seen(els, cb, th) {
    if (!io || reduce) { els.forEach(function (e) { cb(e, true); }); return; }
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { cb(en.target); o.unobserve(en.target); } });
    }, { threshold: th || 0.25 });
    els.forEach(function (e) { o.observe(e); });
  }

  function hero() {
    var h = d.querySelector(".hero-v2"); if (!h) return;
    var g = d.createElement("div"); g.className = "mo-glow"; g.setAttribute("aria-hidden", "true");
    g.innerHTML = "<i></i><i></i>"; h.insertBefore(g, h.firstChild);
    if (reduce) return;
    var i = 0;
    var h1 = h.querySelector("h1");
    if (h1) {
      (function split(n) {
        Array.prototype.slice.call(n.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var parts = c.textContent.split(/(\s+)/), f = d.createDocumentFragment();
            parts.forEach(function (p) {
              if (!p) return;
              if (/^\s+$/.test(p)) { f.appendChild(d.createTextNode(p)); return; }
              var s = d.createElement("span"); s.className = "mo-w"; s.style.setProperty("--i", 1 + i++ * 0.5);
              s.textContent = p; f.appendChild(s);
            });
            n.replaceChild(f, c);
          } else if (c.nodeType === 1) split(c);
        });
      })(h1);
    }
    var base = i * 0.5 + 1;
    $$(".pill-badge", h).slice(0, 1).forEach(function (e) { e.classList.add("mo-in"); e.style.setProperty("--i", 0); });
    $$(".lead,.btn-row,.desk,.logo-row", h).forEach(function (e, k) { e.classList.add("mo-in"); e.style.setProperty("--i", base + k); });
    h.classList.add("mo-hero");
  }

  function counters() {
    var els = $$(".stat-card-num,.stat-value");
    var items = [];
    els.forEach(function (e) {
      var t = e.textContent.trim(), m = /^(\d+(?:\.\d+)?)(.*)$/.exec(t);
      // only pure leading number followed by a simple suffix like %, ×, +, k
      if (!m || !/^[%×x+kKmM]*$/.test(m[2])) return;
      e._mo = { n: parseFloat(m[1]), s: m[2], dec: (m[1].split(".")[1] || "").length, t: t };
      items.push(e);
    });
    if (reduce) return;
    seen(items, function (e) {
      var o = e._mo, st = null, dur = 1200;
      e.style.minWidth = e.getBoundingClientRect().width + "px"; // prevent layout shift
      e.style.fontVariantNumeric = "tabular-nums";
      (function f(ts) {
        if (!st) st = ts;
        var p = Math.min((ts - st) / dur, 1), v = o.n * (1 - Math.pow(1 - p, 3));
        e.textContent = v.toFixed(o.dec) + o.s;
        if (p < 1) requestAnimationFrame(f); else e.textContent = o.t;
      })(performance.now());
    }, 0.6);
  }

  function mocks() {
    $$(".bars").forEach(function (b) { $$("i", b).forEach(function (x, k) { x.style.setProperty("--i", k); }); });
    $$(".mini-list").forEach(function (l) { $$("li", l).forEach(function (x, k) { x.style.setProperty("--i", k); }); });
    $$(".checks").forEach(function (l) { $$("li", l).forEach(function (x, k) { x.classList.add("mo-ck"); x.style.setProperty("--i", k); }); });
    $$(".mini-line path").forEach(function (p) { p.setAttribute("pathLength", "1"); });
    seen($$(".bento .mock,.proc-card"), function (e) { e.classList.add("mo-on"); }, 0.3);
  }

  function stagger() {
    $$(".bento,.proof-bento,.stat-cards,.card-grid,.logo-row .marquee-track").forEach(function (g) {
      if (g.matches(".marquee-track")) return;
      Array.prototype.slice.call(g.children).forEach(function (c, k) {
        if (c.className.indexOf("reveal-delay") < 0) { c.classList.add("mo-stagger"); c.style.setProperty("--i", k % 6); }
      });
    });
  }

  function process() {
    var l = d.querySelector(".proc-list"); if (!l) return;
    var steps = $$(".proc-step", l), n = steps.length;
    function upd() {
      var r = l.getBoundingClientRect(), vh = window.innerHeight;
      var horiz = window.innerWidth >= 980;
      var span = horiz ? vh * 0.45 : Math.max(r.height * 0.6, 1);
      var p = Math.min(Math.max((vh * 0.9 - r.top) / span, 0), 1);
      if (reduce) p = 1;
      steps.forEach(function (s, k) {
        s.style.setProperty("--sp", Math.min(Math.max(p * (n - 1) - k, 0), 1).toFixed(3));
        s.classList.toggle("mo-act", reduce || (p * (n - 1) >= k - 0.02 && p > 0));
      });
    }
    var t = false;
    function req() { if (!t) { t = true; requestAnimationFrame(function () { t = false; upd(); }); } }
    addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); upd();
  }

  function spotlight() {
    if (reduce || !matchMedia("(hover:hover)").matches) return;
    $$(".tile,.pcard,.stat-card").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", e.clientX - r.left + "px");
        c.style.setProperty("--my", e.clientY - r.top + "px");
      }, { passive: true });
    });
  }

  function arrows() {
    // wrap trailing arrow glyph in buttons/links so it can nudge on hover
    $$(".btn,.link-arrow").forEach(function (a) {
      var n = a.lastChild;
      if (n && n.nodeType === 3 && /[→↗]\s*$/.test(n.textContent)) {
        var m = /^([\s\S]*?)([→↗])(\s*)$/.exec(n.textContent); if (!m) return;
        var s = d.createElement("span"); s.className = "mo-arr"; s.setAttribute("aria-hidden", "true"); s.textContent = m[2];
        n.textContent = m[1]; a.appendChild(s);
        if (m[3]) a.appendChild(d.createTextNode(m[3]));
      } else if (a.querySelector("svg:last-child")) { var v = a.querySelector("svg:last-child"); v.classList.add("mo-arr"); }
    });
  }

  function header() {
    var h = d.querySelector(".site-header"); if (!h) return;
    var s = null, t = false;
    function on() {
      t = false;
      var v = window.scrollY > 24;
      if (v !== s) { s = v; h.classList.toggle("mo-scrolled", v); }
    }
    addEventListener("scroll", function () { if (!t) { t = true; requestAnimationFrame(on); } }, { passive: true }); on();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})();
