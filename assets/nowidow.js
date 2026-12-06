/* No short last lines: keeps the last 4 words of every text block together,
   so no paragraph, caption or title ends on a line of 1–3 words. */
(function () {
  var css = document.createElement('style');
  css.textContent = 'h1,h2,h3,h4,h5{text-wrap:balance}p,li,figcaption,blockquote,dd{text-wrap:pretty}';
  document.head.appendChild(css);

  var SEL = 'p,li,h1,h2,h3,h4,h5,figcaption,blockquote,dd,td,span,strong,em,b,a,small,label,div';
  var BLOCKY = /^(P|LI|H[1-5]|FIGCAPTION|BLOCKQUOTE|DD|TD|DIV|SECTION|ARTICLE|UL|OL|FIGURE|HEADER|FOOTER|NAV|IMG|VIDEO|SVG|BUTTON|INPUT|TEXTAREA|SELECT|CANVAS|IFRAME|TABLE)$/;
  var NBSP = ' ';
  var JOIN = 4; // words kept together on the last line

  function textNodes(el) {
    var out = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }
  // A "text block" holds only text and inline elements (no block children).
  function isTextBlock(el) {
    if (el.closest('svg,script,style,noscript,[data-nowidow="off"],[contenteditable]')) return false;
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
      if (BLOCKY.test(c.tagName)) return false;
      var d = getComputedStyle(c).display;
      if (d === 'block' || d === 'flex' || d === 'grid' || d === 'table' || d === 'list-item') return false;
    }
    var disp = getComputedStyle(el).display;
    if (/^inline/.test(disp) && el.parentElement && el.parentElement !== document.body) {
      // inline element inside another text block: let the parent handle it
      var p = el.parentElement;
      if (p.matches(SEL) && isTextLike(p)) return false;
    }
    return true;
  }
  function isTextLike(el) {
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
      if (BLOCKY.test(c.tagName)) return false;
      var d = getComputedStyle(c).display;
      if (d === 'block' || d === 'flex' || d === 'grid') return false;
    }
    return true;
  }
  function join(nodes, n) {
    var need = n - 1, inWord = false;
    for (var i = nodes.length - 1; i >= 0 && need > 0; i--) {
      var t = nodes[i], arr = t.nodeValue.split(''), changed = false;
      for (var j = arr.length - 1; j >= 0 && need > 0; j--) {
        var ch = arr[j];
        if (/[ \t\n\r]/.test(ch)) {
          if (inWord) { var k = j; while (k > 0 && /[ \t\n\r]/.test(arr[k - 1])) k--; arr.splice(k, j - k + 1, NBSP); j = k; changed = true; need--; inWord = false; }
        } else if (ch === NBSP) { if (inWord) { need--; inWord = false; } }
        else inWord = true;
      }
      if (changed) t.nodeValue = arr.join('');
    }
  }
  function fits(el) {
    var box = el;
    while (box && box.parentElement && /^inline/.test(getComputedStyle(box).display)) box = box.parentElement;
    if (box.scrollWidth > box.clientWidth + 1) return false;
    var r = el.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    if (r.width && r.left < vw && r.right > vw + 1) return false;
    return true;
  }
  function fix(el) {
    // headings use text-wrap:balance instead, which keeps lines even without gluing words
    if (/^H[1-5]$/.test(el.tagName) && CSS.supports && CSS.supports('text-wrap','balance')) return;
    var nodes = textNodes(el);
    var words = el.textContent.trim().split(/\s+/).filter(Boolean);
    if (words.length < 4) return;
    var orig = nodes.map(function (n) { return n.nodeValue; });
    el.__orig = { nodes: nodes, vals: orig };
    // try to keep 4 words together; if that block is too wide for the box (narrow phones), try 3, then 2
    // very short lines (up to 6 words): try keeping them whole first
    // phones: only keep the last 2 words together, longer glued runs leave ragged half-empty lines
    var phone = document.documentElement.clientWidth <= 760;
    var start = phone ? 2 : words.length <= 6 ? words.length : Math.min(JOIN, words.length);
    for (var n = start; n >= 2; n--) {
      nodes.forEach(function (t, i) { t.nodeValue = orig[i]; });
      join(nodes, n);
      if (fits(el)) return;
    }
    nodes.forEach(function (t, i) { t.nodeValue = orig[i]; });
  }
  function reset() {
    document.querySelectorAll(SEL).forEach(function (el) {
      if (el.__orig) { el.__orig.nodes.forEach(function (t, i) { t.nodeValue = el.__orig.vals[i]; }); el.__orig = null; }
      el.__nw = null;
    });
  }
  function run(root) {
    var els = (root || document).querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.__nw === el.textContent) continue;
      if (!el.textContent || el.textContent.trim().split(/\s+/).length < 4) { el.__nw = el.textContent; continue; }
      if (!isTextBlock(el)) { el.__nw = el.textContent; continue; }
      fix(el);
      el.__nw = el.textContent;
    }
  }
  var t;
  function soon() { clearTimeout(t); t = setTimeout(function () { run(); }, 60); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', soon); else soon();
  window.addEventListener('load', soon);
  var rw = innerWidth, rt;
  window.addEventListener('resize', function () { if (Math.abs(innerWidth - rw) < 40) return; rw = innerWidth; clearTimeout(rt); rt = setTimeout(function () { reset(); run(); }, 200); });
  new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
