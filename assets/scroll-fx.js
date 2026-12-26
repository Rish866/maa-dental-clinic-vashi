// Original scroll effects for this site (no third-party component code).
(function(){
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Tracing beam: scroll progress line with glowing head.
var beam=document.createElement('div');beam.className='beam';beam.setAttribute('aria-hidden','true');
beam.innerHTML='<i></i><b></b>';document.body.appendChild(beam);
var fill=beam.querySelector('i'),head=beam.querySelector('b'),ticking=false;
function draw(){var max=document.documentElement.scrollHeight-innerHeight;
var p=max>0?Math.min(1,scrollY/max):0;fill.style.height=(p*100)+'%';head.style.top='calc('+(p*100)+'% - 4px)';ticking=false;}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(draw);}},{passive:true});
addEventListener('resize',draw);draw();
// Text generate: split into words, stagger in when visible. Re-runs on language switch.
function split(el){var html=el.innerHTML;if(el.dataset.split===html)return;el.dataset.split=html;
el.classList.add('gen');el.classList.remove('go');
var walk=function(node){Array.prototype.slice.call(node.childNodes).forEach(function(n){
if(n.nodeType===3){var frag=document.createDocumentFragment();
n.textContent.split(/(\s+)/).forEach(function(part){
if(!part)return;if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));}
else{var s=document.createElement('span');s.className='w';s.textContent=part;frag.appendChild(s);}});
node.replaceChild(frag,n);}else if(n.nodeType===1){walk(n);}});};
walk(el);var i=0;el.querySelectorAll('.w').forEach(function(w){w.style.transitionDelay=(i++*70)+'ms';});
requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('go');});});}
var genEls=document.querySelectorAll('[data-gen]');
if(reduced){genEls.forEach(function(el){el.classList.add('gen','go');});}
else{var gio=new IntersectionObserver(function(es){es.forEach(function(e){
if(e.isIntersecting){split(e.target);gio.unobserve(e.target);}});},{threshold:.35});
genEls.forEach(function(el){gio.observe(el);});
document.addEventListener('click',function(e){if(e.target.id==='langBtn'){
setTimeout(function(){genEls.forEach(function(el){delete el.dataset.split;split(el);});},30);}});}
// Spotlight cards: radial glow follows pointer.
document.querySelectorAll('.spot').forEach(function(card){
card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect();
card.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
card.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');});});
// Sticky scroll reveal: steps activate matching visual.
var steps=document.querySelectorAll('.sticky-step'),imgs=document.querySelectorAll('.sticky-visual img');
if(steps.length&&imgs.length){var sio=new IntersectionObserver(function(es){es.forEach(function(e){
if(e.isIntersecting){var i=+e.target.dataset.step;
steps.forEach(function(s,j){s.classList.toggle('on',j===i);});
imgs.forEach(function(im,j){im.classList.toggle('on',j===i);});}});},
{rootMargin:'-42% 0px -42% 0px'});
steps.forEach(function(s){sio.observe(s);});}
})();
