/* Briques « Univers » : JS des briques qui bougent (liste-allumee, heures, pied-diapo). Sans dépendance. */
/* brique:liste-allumee */
(function(){var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.bu-liste').forEach(function(b){
var l=[].slice.call(b.querySelectorAll('li')),v=b.querySelector('.bu-vue'),i=0,t;
function on(n){l[i].classList.remove('on');i=n;l[i].classList.add('on');
if(v){var s=v.querySelector('small'),p=v.querySelector('p');if(s)s.textContent=l[i].getAttribute('data-cat')||'';if(p)p.textContent=l[i].getAttribute('data-vue')||''}}
function go(){clearInterval(t);if(!rm)t=setInterval(function(){on((i+1)%l.length)},2600)}
l.forEach(function(e,k){e.addEventListener('pointerenter',function(){on(k);clearInterval(t)});
e.addEventListener('click',function(){on(k);go()});e.tabIndex=0;
e.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();on(k)}})});
on(0);go()})})();
/* fin:liste-allumee */
/* brique:heures */
(function(){function tic(){document.querySelectorAll('.bu-heures [data-tz]').forEach(function(e){
var b=e.querySelector('b');if(!b)return;
try{b.textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:e.getAttribute('data-tz'),hour:'2-digit',minute:'2-digit'}).format(new Date())}catch(x){b.textContent='--:--'}})}
tic();setInterval(tic,15000)})();
/* fin:heures */
/* brique:pied-diapo */
(function(){document.querySelectorAll('.bu-diapo').forEach(function(d){
var s=[].slice.call(d.querySelectorAll('.bu-slide')),i=0,r=d.querySelector('.bu-pied [data-rub]'),g=d.querySelector('.bu-pied [data-leg]'),n=d.querySelector('[data-n]');
function show(k){i=(k+s.length)%s.length;s.forEach(function(e,j){e.hidden=j!==i});
if(r)r.textContent=s[i].getAttribute('data-rub')||'';if(g)g.textContent=s[i].getAttribute('data-leg')||'';if(n)n.textContent=(i+1)+' / '+s.length}
d.querySelectorAll('[data-pas]').forEach(function(b){b.addEventListener('click',function(){show(i+(+b.getAttribute('data-pas')))})});
var x=null;d.addEventListener('touchstart',function(e){x=e.touches[0].clientX},{passive:true});
d.addEventListener('touchend',function(e){if(x===null)return;var dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));x=null});
show(0)})})();
/* fin:pied-diapo */
/* --- Tour 2 : mot-defile (le mot est dupliqué pour une boucle sans saut ; le compteur « en ligne » bouge un peu) --- */
/* brique:mot-defile */
(function(){document.querySelectorAll('.bu-defile').forEach(function(d){
var p=d.querySelector('.bu-piste');if(p&&!p.hasAttribute('data-x')){p.setAttribute('data-x','1');p.setAttribute('aria-hidden','true');p.innerHTML+=p.innerHTML}
var n=d.querySelector('.bu-en-ligne b');if(n&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
setInterval(function(){var v=(+n.textContent||2)+(Math.random()<.5?-1:1);n.textContent=Math.max(1,Math.min(9,v))},4000)}})})();
/* fin:mot-defile */
