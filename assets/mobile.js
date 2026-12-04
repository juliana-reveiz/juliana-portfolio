/* Mobile menu: the top nav links are hidden on small screens, so add a menu button and a full-screen panel. */
(function () {
  var LINKS = [['Mission', 'index.html#mission'], ['Work', 'work.html'], ['About', 'career.html'], ['Bonus', 'bonus.html'], ['Let’s talk', 'contact.html']];
  var css = document.createElement('style');
  css.textContent =
    '.mmenu-btn{all:unset;display:none;cursor:pointer;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;background:rgba(255,255,255,.1);font:700 12px/1 "DM Sans",sans-serif;letter-spacing:1px;color:#fff}' +
    '.mmenu-btn i{display:inline-flex;flex-direction:column;gap:3px}.mmenu-btn i b{display:block;width:14px;height:2px;background:#fff;border-radius:2px}' +
    '.mmenu-btn:focus-visible{outline:2px solid #A8DCFF;outline-offset:2px}' +
    '@media (max-width:860px){.mmenu-btn{display:inline-flex}header a[href="contact.html"]:not(.mm-keep){display:none!important}}' +
    '.mm-panel{position:fixed;inset:0;z-index:1000;background:rgba(18,18,20,.97);backdrop-filter:blur(12px);display:flex;flex-direction:column;padding:28px 24px 40px;opacity:0;pointer-events:none;transition:opacity .35s ease}' +
    '.mm-panel.on{opacity:1;pointer-events:auto}' +
    '.mm-top{display:flex;justify-content:flex-end}' +
    '.mm-x{all:unset;cursor:pointer;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-size:22px;color:#fff}' +
    '.mm-x:focus-visible{outline:2px solid #A8DCFF;outline-offset:2px}' +
    '.mm-list{list-style:none;margin:auto 0;padding:0;display:flex;flex-direction:column;gap:6px}' +
    '.mm-list a{display:block;padding:10px 0;font-family:Antonio,sans-serif;font-weight:500;font-size:clamp(44px,13vw,64px);line-height:1;text-transform:uppercase;text-decoration:none;color:#fff;transform:translateY(16px);opacity:0;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .4s,color .2s}' +
    '.mm-panel.on .mm-list a{transform:none;opacity:1}' +
    '.mm-list a[aria-current]{color:#A8DCFF}' +
    '.mm-foot{display:flex;gap:18px;font-size:14px;color:#A9A9AF}.mm-foot a{color:#fff}' +
    '@media (prefers-reduced-motion:reduce){.mm-panel,.mm-list a{transition:none}}';
  document.head.appendChild(css);
  var here = location.pathname.split('/').pop() || 'index.html';
  var t = setInterval(function () {
    var h = document.querySelector('header');
    if (!h) return;
    clearInterval(t);
    if (h.querySelector('.mmenu-btn')) return;
    var nav = h.querySelector('nav') || h;
    var btn = document.createElement('button');
    btn.className = 'mmenu-btn'; btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'mm-panel');
    btn.innerHTML = '<i aria-hidden="true"><b></b><b></b></i>MENU';
    nav.appendChild(btn);
    var p = document.createElement('div');
    p.className = 'mm-panel'; p.id = 'mm-panel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'true'); p.setAttribute('aria-label', 'Menu');
    p.innerHTML = '<div class="mm-top"><button class="mm-x" type="button" aria-label="Close menu">×</button></div><ul class="mm-list">' +
      LINKS.map(function (l, i) { return '<li><a href="' + l[1] + '" style="transition-delay:' + (60 + i * 50) + 'ms"' + (l[1].split('#')[0] === here && !/#/.test(l[1]) ? ' aria-current="page"' : '') + '>' + l[0] + '</a></li>'; }).join('') +
      '</ul><div class="mm-foot"><a href="https://www.linkedin.com/in/julianareveiz/">LinkedIn ↗</a><a href="mailto:julianareveize@gmail.com">Email ↗</a></div>';
    p.inert = true;
    document.body.appendChild(p);
    function open(on) {
      p.classList.toggle('on', on); p.inert = !on; btn.setAttribute('aria-expanded', on);
      document.documentElement.style.overflow = on ? 'hidden' : '';
      if (on) p.querySelector('.mm-x').focus(); else btn.focus();
    }
    btn.addEventListener('click', function () { open(true); });
    p.querySelector('.mm-x').addEventListener('click', function () { open(false); });
    p.addEventListener('click', function (e) { if (e.target.tagName === 'A') open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && p.classList.contains('on')) open(false); });
  }, 150);
})();
/* Touch screens have no hover: light up the mission cards as they scroll into view. */
(function () {
  if (matchMedia('(hover:hover)').matches || !('IntersectionObserver' in window)) return;
  var t = setInterval(function () {
    var cs = document.querySelectorAll('.mcard'); if (!cs.length) return; clearInterval(t);
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('is-on', e.isIntersecting); }); }, { threshold: .6 });
    cs.forEach(function (c) { io.observe(c); });
  }, 200);
  setTimeout(function () { clearInterval(t); }, 15000);
})();

/* sticky nav: solid backdrop once the page scrolls */
(function(){
  function hd(){return document.querySelector('header');}
  function on(){var h=hd();if(h)h.classList.toggle('is-solid',scrollY>24);}
  addEventListener('scroll',on,{passive:true});
  var n=0,t=setInterval(function(){on();if(hd()||++n>40)clearInterval(t)},150);
})();
