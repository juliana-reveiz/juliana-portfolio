{
  const b = document.querySelector('.burger');
  const root = document.documentElement;
  const close = () => { root.classList.remove('menu-open'); b && b.setAttribute('aria-expanded', 'false'); };
  if (b) {
    b.addEventListener('click', () => {
      const open = root.classList.toggle('menu-open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.drawer a').forEach(a => a.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('resize', () => { if (innerWidth > 860) close(); });

  // highlight the page you're on
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav a, .drawer a').forEach(a => {
    if ((a.getAttribute('href') || '').toLowerCase() === here) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); }
  });

  // light or dark glass, depending on the section under the bar
  const lights = [...document.querySelectorAll('[data-tone="light"]')];
  const tone = () => {
    const y = (document.querySelector('.bar') || {}).offsetHeight / 2 || 35;
    root.classList.toggle('bar-light', lights.some(s => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
  };
  if (lights.length) { addEventListener('scroll', () => requestAnimationFrame(tone), { passive: true }); addEventListener('resize', tone); tone(); }
  else {
    // pages without tone marks: read the colour of whatever sits under the bar
    const lum = c => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b, a = 1] = m.map(Number); if (a < .5) return null; return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
    const sample = () => {
      const bar = document.querySelector('.bar'); if (!bar) return;
      const y = bar.offsetHeight + 4, xs = [innerWidth * .25, innerWidth * .5, innerWidth * .75];
      let light = 0, n = 0;
      xs.forEach(x => {
        const stack = document.elementsFromPoint(x, y).filter(el => !el.closest('.bar,.drawer'));
        for (const el of stack) {
          if (/^(VIDEO|IMG|CANVAS|IFRAME)$/.test(el.tagName)) { n++; return; }
          const v = lum(getComputedStyle(el).backgroundColor);
          if (v !== null) { n++; if (v > .62) light++; return; }
        }
      });
      root.classList.toggle('bar-light', n && light / n > .5);
    };
    addEventListener('scroll', () => requestAnimationFrame(sample), { passive: true }); addEventListener('resize', sample);
    setTimeout(sample, 300); setTimeout(sample, 1500);
  }

  // older pages: point "Let's talk" at their own contact block
  let ctTries = 0;
  const ct = setInterval(() => {
    if (document.getElementById('contact') || ++ctTries > 40) return clearInterval(ct);
    const t = document.querySelector('section[aria-label="Let\'s talk"]') || document.querySelector('footer');
    if (t) { t.id = 'contact'; clearInterval(ct); }
  }, 150);

  // autoplay muted videos on iOS
  document.querySelectorAll('video[autoplay]').forEach(v => { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); });
}

/* SostenME thumbnail: curtains stay closed until the tile is seen, then open once */
(function(){
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      var v = e.target;
      if (e.isIntersecting && e.intersectionRatio >= 0.5) {
        if (!v._smPlayed) { v._smPlayed = 1; try { v.currentTime = 0; } catch(_){} var p = v.play(); if (p && p.catch) p.catch(function(){}); }
      } else if (!e.isIntersecting && v._smPlayed && v.ended) {
        v._smPlayed = 0; try { v.pause(); v.currentTime = 0; } catch(_){}
      }
    });
  }, { threshold: [0, 0.5] });
  function scan(){
    document.querySelectorAll('video[src*="sm-thumb.mp4"]').forEach(function(v){
      if (v._smWatch) return; v._smWatch = 1;
      v.loop = false; v.removeAttribute('loop'); v.autoplay = false; v.removeAttribute('autoplay'); v.muted = true;
      try { v.pause(); v.currentTime = 0; } catch(_){}
      v.addEventListener('play', function(){ if (!v._smPlayed) { v.pause(); try { v.currentTime = 0; } catch(_){} } });
      io.observe(v);
    });
  }
  scan(); setInterval(scan, 800);
})();
