(function(){
var css='.st-tog{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;padding:22px 0;border-top:1px solid #3A3A40;border-bottom:1px solid #3A3A40;color:#fff}'
+'.st-tog .l{display:flex;flex-direction:column;gap:6px;text-align:left}.st-tog .l b{font-weight:500;font-size:clamp(18px,1.6vw,22px)}'
+'.st-tog .l small{font-size:13px;letter-spacing:.14em;color:#8A8A90;text-transform:uppercase}'
+'.st-tog i{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid #3A3A40;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:20px;transition:transform .45s cubic-bezier(.2,.8,.2,1),background .3s,color .3s,border-color .3s}'
+'.st-tog:hover i{border-color:#8A8A90}.st-tog[aria-expanded="true"] i{transform:rotate(45deg);background:#fff;color:#1E1E1E;border-color:#fff}'
+'.st-tog[aria-expanded="true"]{border-bottom-color:transparent}.st-tog:focus-visible{outline:2px solid #A8DCFF;outline-offset:4px}'
+'section.story.st-closed>*:not(.st-tog){display:none!important}'
+'section.story.st-open>*:not(.st-tog){animation:stIn .55s cubic-bezier(.2,.8,.2,1) both}'
+'section.story.st-open>.st-tog+*{border-top:0!important}'
+'@keyframes stIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}';
var s0=document.createElement('style');s0.textContent=css;document.head.appendChild(s0);
setInterval(function(){
 var st=document.querySelector('section.story');if(!st||st.querySelector(':scope>.st-tog'))return;
 var labels=[].map.call(st.querySelectorAll('.row > .lbl'),function(l){return l.textContent.trim().toLowerCase().replace(/\bi\b/g,'I')}).filter(function(l){return l&&l!=='tools'&&l!=='link'});
 var sum=labels.length?labels.slice(0,-1).join(', ')+(labels.length>1?' & ':'')+labels[labels.length-1]:'The full story';
 sum=sum.charAt(0).toUpperCase()+sum.slice(1);
 var open=st.classList.contains('st-open');
 var b=document.createElement('button');b.className='st-tog';b.type='button';b.setAttribute('aria-expanded',open?'true':'false');
 b.innerHTML='<span class="l"><small>The brief</small><b></b></span><i aria-hidden="true">+</i>';b.querySelector('b').textContent=sum;
 st.insertBefore(b,st.firstChild);
 if(!open)st.classList.add('st-closed');
 b.addEventListener('click',function(){var o=st.classList.toggle('st-open');st.classList.toggle('st-closed',!o);b.setAttribute('aria-expanded',o?'true':'false')});
},300);
})();
