/*
  English for the project sites (Siyazu, FEEV, Myohan Coffee, Cube).
  The pages are written in Korean; when the portfolio is in English (or Russian),
  every Korean text and attribute is swapped for its English entry from the site's
  dictionary (window.I18N = { exact: { ko: en }, rules: [[regex, en]] }), including
  text that scripts add later (cart, checkout, cat profiles).
  Language: ?lang=ko|en|ru, else the portfolio's choice (localStorage "lang"), else Korean.
  Load in <head>, after the dictionary:  <script src="en.js"></script><script src="../i18n.js"></script>
*/
(function () {
  var q = new URLSearchParams(location.search).get("lang");
  var lang = q;
  try {
    if (q) localStorage.setItem("lang", q);
    lang = lang || localStorage.getItem("lang");
  } catch (e) {}
  if (lang !== "en" && lang !== "ru") return;

  window.I18N_LANG = "en"; // page scripts may pick their own English data
  var D = window.I18N || { exact: {}, rules: [] };
  var HANGUL = /[가-힣]/;
  // rules: [regex or string, replacement string or function(match, ...groups)]
  var rules = (D.rules || []).map(function (r) { return [new RegExp(r[0]), r[1]]; });
  // shared rules: prices and counts
  rules.push([/^([\d,]+)\s?원$/, "₩$1"]);
  // not "value" in general: scripts read option and input values; only buttons show theirs
  var ATTRS = ["alt", "title", "placeholder", "aria-label", "content", "value"];

  var root = document.documentElement;
  root.lang = "en";
  root.classList.add("i18n-wait");
  var css = document.createElement("style");
  css.textContent = "html.i18n-wait body{visibility:hidden}" + (D.css || ""); // D.css: English-only layout fixes
  document.head.appendChild(css);

  var norm = function (s) { return s.replace(/\s+/g, " ").trim(); };
  function tr(s) {
    if (!s || !HANGUL.test(s)) return null;
    var k = norm(s);
    var out = D.exact[k];
    if (out == null) {
      for (var i = 0; i < rules.length; i++) {
        if (rules[i][0].test(k)) { out = k.replace(rules[i][0], rules[i][1]); break; }
      }
    }
    if (out == null) {
      // "퀵뷰: Faux Mustang Bomber Jacket", "보기 ↗": a known label with a name or a mark next to it
      var m = k.match(/^(.+?)(: | ?[↗→←↓✓]$)(.*)$/);
      if (m) {
        var a = tr(m[1]), b = m[3] ? tr(m[3]) : "";
        if (a != null && (b != null || !HANGUL.test(m[3]))) out = a.trim() + m[2] + (b != null && m[3] ? b.trim() : m[3]);
      }
    }
    if (out == null) {
      // prices inside a longer line: "39,000원" → "₩39,000"
      var p = k.replace(/([\d,]+)\s?원/g, "₩$1");
      if (p !== k && D.exact[p] != null) out = D.exact[p];
      else if (p !== k && !HANGUL.test(p)) out = p;
    }
    if (out == null && D.terms) {
      // known names inside a longer line ("버블 글로스 No. 01 Nut Veil"); only if nothing Korean is left
      var r = k;
      for (var tk in D.terms) if (r.indexOf(tk) >= 0) r = r.split(tk).join(D.terms[tk]);
      if (r !== k && !HANGUL.test(r)) out = r;
    }
    if (out == null && / · /.test(k)) {
      // "쌍커풀 · 눈매교정 · 트임": each part on its own
      var parts = k.split(" · ").map(function (x) { var y = tr(x); return y == null ? (HANGUL.test(x) ? null : x) : y.trim(); });
      if (parts.indexOf(null) < 0) out = parts.join(" · ");
    }
    if (out == null) return null;
    out = out.replace(/([\d,]+)\s?원/g, "₩$1"); // a rule may pass a Korean price through
    // keep the spaces around the text (inline layout)
    var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
    return (lead ? " " : "") + out + (tail ? " " : "");
  }
  function textNode(n) {
    var p = n.parentNode;
    if (!p || p.nodeName === "SCRIPT" || p.nodeName === "STYLE") return;
    var t = tr(n.nodeValue);
    if (t == null || t === n.nodeValue) return;
    // an <option> without a value is worth its text: keep the Korean one for the page's scripts
    if (p.nodeName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", p.textContent.trim());
    n.nodeValue = t;
  }
  function attrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute || !el.hasAttribute(a)) continue;
      if (a === "content" && el.nodeName !== "META") continue;
      if (a === "value" && !(el.nodeName === "INPUT" && /^(button|submit|reset)$/.test(el.type))) continue;
      var v = el.getAttribute(a);
      var t = tr(v);
      if (t != null && t.trim() !== v) el.setAttribute(a, t.trim());
    }
  }
  function walk(node) {
    if (node.nodeType === 3) return textNode(node);
    if (node.nodeType !== 1) return;
    attrs(node);
    var w = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    var n;
    while ((n = w.nextNode())) n.nodeType === 3 ? textNode(n) : attrs(n);
  }

  // watching from the start translates the page while it is parsed, before the page's own
  // scripts run (some split text into words or letters for animation)
  new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === "characterData") textNode(m.target);
      else if (m.type === "attributes") attrs(m.target);
      else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
    }
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  function start() {
    walk(document.documentElement);
    var t = tr(document.title);
    if (t) document.title = t.trim();
    root.classList.remove("i18n-wait");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  setTimeout(function () { root.classList.remove("i18n-wait"); }, 1500); // never stay hidden
  // dialogs and toasts built from strings: alert("…"), confirm("…")
  ["alert", "confirm"].forEach(function (f) {
    var orig = window[f];
    window[f] = function (msg) { var t = tr(String(msg)); return orig.call(window, t != null ? t.trim() : msg); };
  });
  window.I18N_T = function (s) { var t = tr(s); return t != null ? t.trim() : s; };
})();
