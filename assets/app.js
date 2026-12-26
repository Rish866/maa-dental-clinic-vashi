/* Reveal fallback: GSAP (gsap-scroll.js) handles animation when loaded.
   Reduced motion -> show everything instantly. CDN failure -> IntersectionObserver. */
if(window.__maaReducedMotion){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));}
else if(!window.__maaGsap){
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));}
let lang='en';
function setLang(l){lang=l;document.documentElement.lang=l==='hi'?'hi':'en';
document.querySelectorAll('[data-en]').forEach(el=>{el.innerHTML=el.dataset[l]});
document.querySelectorAll('[data-ph-en]').forEach(el=>{el.placeholder=el.dataset[l==='hi'?'phHi':'phEn']});
const b=document.getElementById('langBtn');if(b)b.textContent=l==='hi'?'English':'हिन्दी';}
document.addEventListener('click',e=>{if(e.target.id==='langBtn')setLang(lang==='en'?'hi':'en')});
const f=document.getElementById('enquiry');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
const msg=`Hello Maa Dental Clinic, I would like to enquire about an appointment.%0AName: ${encodeURIComponent(d.get('name'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0AConcern: ${encodeURIComponent(d.get('concern'))}%0APreferred time: ${encodeURIComponent(d.get('time'))}`;
window.open('https://wa.me/919819327552?text='+msg,'_blank');});
