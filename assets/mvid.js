/* Phones: swap heavy videos for lighter -m.mp4 versions, load each video only as it nears the screen,
   and pause muted loops that are far off screen. Runs from <head>, before the body is parsed. */
(function(){
  if (!window.matchMedia || !matchMedia('(max-width:760px)').matches) return;
  var M = {"bekki-back-office":1,"bettermile-bekki":1,"blurred-lines-london":1,"career-hero":1,"celia-beans":1,"celia-closing":1,"celia-thumb":1,"crealytics-covid":1,"crealytics-hero":1,"dc-mosaic-eggs":1,"dc-mosaic-jamon":1,"dc-mosaic-olives":1,"del-costat-hero":1,"ergo-nomad-logo":1,"es-customer-lifetime-value":1,"es-sponsored-product-ads":1,"garbarino-carre-dor":1,"garbarino-hero":1,"garbarino-loop":1,"nd-loop":1,"nd-thumb":1,"nounce-hero":1,"ny-know-go-hero":1,"reel":1,"sm-walkthrough":1,"stars":1};
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){
      var v = e.target;
      if (e.isIntersecting) {
        if (v.preload !== 'auto') v.preload = 'auto';
        if (v.hasAttribute('autoplay') && v.paused && !v.__userPaused) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function(){}); }
      } else if (v.hasAttribute('autoplay') && !v.hasAttribute('controls') && !v.paused) {
        v.__autoPaused = 1; v.pause();
      }
    });
  }, { rootMargin: '400px 0px' }) : null;
  function swap(el){
    var s = el.getAttribute('src'); if (!s) return;
    var m = s.match(/([\w-]+)\.mp4(\?[^#]*)?$/);
    if (m && M[m[1]]) el.setAttribute('src', s.replace(m[1] + '.mp4', m[1] + '-m.mp4'));
  }
  function fix(v){
    if (v.__mv) return; v.__mv = 1;
    swap(v); [].forEach.call(v.querySelectorAll('source'), swap);
    v.preload = 'none';
    if (/sm-thumb/.test(v.getAttribute('src') || '')) return;
    if (io) io.observe(v);
  }
  function scan(n){
    if (n.nodeType !== 1) return;
    if (n.tagName === 'VIDEO') fix(n);
    else if (n.getElementsByTagName) [].forEach.call(n.getElementsByTagName('video'), fix);
  }
  new MutationObserver(function(ms){ ms.forEach(function(m){ [].forEach.call(m.addedNodes, scan); }); })
    .observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', function(){ scan(document.body); });
})();
