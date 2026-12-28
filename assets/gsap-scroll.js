/* GSAP scroll animations — progressive enhancement only.
   If the CDN fails or the user prefers reduced motion, app.js
   falls back to IntersectionObserver / instant reveal. */
(function(){
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.__maaReducedMotion = !!reduced;
  if(reduced || !window.gsap || !window.ScrollTrigger){ window.__maaGsap = false; return; }
  try{
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('gsap-on');
    window.__maaGsap = true;

    /* Hero entrance (keeps Three.js 3D arch untouched) */
    var heroBits = gsap.utils.toArray('.hero .eyebrow, .hero h1, .hero .lead, .hero .cta-row, .hero .fact-strip');
    if(heroBits.length){
      gsap.fromTo(heroBits,
        {y:36, opacity:0},
        {y:0, opacity:1, duration:1, ease:'power3.out', stagger:0.12, delay:0.1, clearProps:'transform'});
    }
    var d3 = document.querySelector('.d3-wrap');
    if(d3){
      gsap.fromTo(d3, {y:50, opacity:0, scale:0.97},
        {y:0, opacity:1, scale:1, duration:1.2, ease:'power3.out', delay:0.25,
         onComplete:function(){ d3.classList.add('in'); }});
      /* gentle parallax on the 3D panel while scrolling away */
      gsap.to('#dental3d', {yPercent:6, ease:'none',
        scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
    }

    /* Section reveals — batched, staggered within each row */
    gsap.utils.toArray('.reveal').forEach(function(el){
      if(el.classList.contains('d3-wrap')) return;
      gsap.fromTo(el, {y:44, opacity:0},
        {y:0, opacity:1, duration:0.95, ease:'power3.out',
         scrollTrigger:{trigger:el, start:'top 88%', once:true},
         onComplete:function(){ el.classList.add('in'); }});
    });

    /* Editorial image parallax */
    gsap.utils.toArray('.split img, .hero-img img').forEach(function(img){
      gsap.fromTo(img, {yPercent:-4}, {yPercent:4, ease:'none',
        scrollTrigger:{trigger:img, start:'top bottom', end:'bottom top', scrub:true}});
    });

    /* Big rating number settles in */
    gsap.utils.toArray('.big-rating').forEach(function(el){
      gsap.fromTo(el, {scale:0.85, opacity:0},
        {scale:1, opacity:1, duration:1.1, ease:'power3.out',
         scrollTrigger:{trigger:el, start:'top 85%', once:true}});
    });

    /* Headings slide in from the left */
    gsap.utils.toArray('section h2').forEach(function(h){
      gsap.fromTo(h, {x:-32, opacity:0},
        {x:0, opacity:1, duration:0.9, ease:'power3.out',
         scrollTrigger:{trigger:h, start:'top 90%', once:true}});
    });

    window.addEventListener('load', function(){ ScrollTrigger.refresh(); });
  }catch(e){
    window.__maaGsap = false;
    document.documentElement.classList.remove('gsap-on');
  }
})();
