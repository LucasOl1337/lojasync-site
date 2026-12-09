(function(){
  var d=document,root=d.documentElement;
  root.classList.add('js');
  /* tema: auto | light | dark */
  var KEY='theme-pref',modes=['auto','light','dark'],names={auto:'AUTO',light:'CLARO',dark:'ESCURO'};
  function cur(){try{return localStorage.getItem(KEY)||root.getAttribute('data-default')||'auto'}catch(e){return 'auto'}}
  function apply(m){if(m==='auto')root.removeAttribute('data-theme');else root.setAttribute('data-theme',m);
    d.querySelectorAll('.theme-btn').forEach(function(b){b.textContent='[ TEMA: '+names[m]+' ]'});
    var mt=d.querySelector('meta[name=theme-color]');if(mt){var bg=getComputedStyle(root).getPropertyValue('--bg').trim();if(bg)mt.setAttribute('content',bg)}}
  apply(cur());
  d.querySelectorAll('.theme-btn').forEach(function(b){b.addEventListener('click',function(){
    var n=modes[(modes.indexOf(cur())+1)%3];try{localStorage.setItem(KEY,n)}catch(e){}apply(n)})});
  /* nav mobile */
  var menu=d.querySelector('.navp .menu'),nav=d.querySelector('.navp');
  if(menu){menu.addEventListener('click',function(){var o=nav.hasAttribute('data-open');
    if(o)nav.removeAttribute('data-open');else nav.setAttribute('data-open','');menu.setAttribute('aria-expanded',String(!o));
    menu.firstChild&&(menu.textContent=o?'MENU':'FECHAR')});
    d.querySelectorAll('.sheet a').forEach(function(a){a.addEventListener('click',function(){nav.removeAttribute('data-open');menu.setAttribute('aria-expanded','false');menu.textContent='MENU'})})}
  /* abas + copiar */
  d.querySelectorAll('.box[data-tabs]').forEach(function(box){
    var tabs=[].slice.call(box.querySelectorAll('[role=tab]')),line=box.querySelector('.line'),ind=box.querySelector('.tabs i'),copy=box.querySelector('[data-copy]');
    function sel(t){tabs.forEach(function(x){x.setAttribute('aria-selected',String(x===t))});line.textContent=t.dataset.cmd;
      if(ind){ind.style.width=t.offsetWidth+'px';ind.style.transform='translateX('+t.offsetLeft+'px)'}}
    tabs.forEach(function(t){t.addEventListener('click',function(){sel(t)})});
    sel(tabs[0]);addEventListener('resize',function(){sel(tabs.filter(function(x){return x.getAttribute('aria-selected')==='true'})[0])});
    if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){sel(tabs.filter(function(x){return x.getAttribute('aria-selected')==='true'})[0])});
    if(copy)copy.addEventListener('click',function(){var t=line.textContent;
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(function(){}).then(function(){var o=copy.dataset.label||copy.textContent;copy.dataset.label=o;copy.textContent='COPIADO';setTimeout(function(){copy.textContent=o},1400)})})});
  /* scroll-sync do palco */
  var story=d.querySelector('.story');
  if(story){
    var chunks=[].slice.call(d.querySelectorAll('.story .chunk')),imgs=[].slice.call(d.querySelectorAll('.stage-body img')),cap=d.querySelector('[data-stage-cap]'),act=-1,tick=false;
    function setActive(i){if(i===act)return;act=i;chunks.forEach(function(c,k){c.classList.toggle('is-active',k===i)});
      imgs.forEach(function(im,k){im.classList.toggle('on',k===i)});
      if(cap&&chunks[i])cap.textContent=chunks[i].dataset.fig||''}
    function pick(){tick=false;var mid=innerHeight*.42,best=0,bd=1e9;
      chunks.forEach(function(c,k){var r=c.getBoundingClientRect(),dist=r.top<=mid&&r.bottom>=mid?0:Math.min(Math.abs(r.top-mid),Math.abs(r.bottom-mid));if(dist<bd){bd=dist;best=k}});setActive(best)}
    function onScroll(){if(!tick){tick=true;requestAnimationFrame(pick)}}
    if(chunks.length){addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);pick()}
  }
  /* revelar */
  var rv=[].slice.call(d.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el)})}
  else rv.forEach(function(el){el.classList.add('in')});
})();
