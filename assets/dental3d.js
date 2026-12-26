/* Original interactive 3D dental arch — drag to inspect. Educational visual, not a scan of any patient. */
(function(){
var box=document.getElementById('dental3d'); if(!box) return;
var fallback=box.querySelector('.d3-fallback'), label=document.getElementById('d3Label');
function fail(){box.classList.add('d3-failed');}
if(!window.THREE){fail();return;}
var renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});}catch(e){fail();return;}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
box.appendChild(renderer.domElement);
renderer.domElement.setAttribute('aria-label','Interactive 3D dental arch. Drag to rotate.');
var scene=new THREE.Scene();
var camera=new THREE.PerspectiveCamera(38,1,0.1,100); camera.position.set(0,2.6,11.5); camera.lookAt(0,0,0);
scene.add(new THREE.AmbientLight(0xffffff,0.75));
var key=new THREE.DirectionalLight(0xfff2dd,1.15); key.position.set(4,6,6); scene.add(key);
var rim=new THREE.DirectionalLight(0x7fd8cf,0.7); rim.position.set(-6,2,-4); scene.add(rim);
var fill=new THREE.PointLight(0xb98a44,0.55,30); fill.position.set(0,-3,5); scene.add(fill);
var root=new THREE.Group(); scene.add(root);
var enamel=new THREE.MeshPhysicalMaterial({color:0xf7f1e3,roughness:0.28,metalness:0.02,clearcoat:0.65,clearcoatRoughness:0.35});
var enamel2=new THREE.MeshPhysicalMaterial({color:0xefe4cf,roughness:0.34,clearcoat:0.5});
var gumMat=new THREE.MeshPhysicalMaterial({color:0xc96f74,roughness:0.55,clearcoat:0.25});
var goldMat=new THREE.MeshStandardMaterial({color:0xb98a44,roughness:0.3,metalness:0.75});
var teeth=[];
function tooth(kind){
 var g=new THREE.Group();
 var w=kind==='molar'?0.62:kind==='premolar'?0.5:kind==='canine'?0.44:0.42;
 var h=kind==='canine'?0.95:0.78;
 var crown=new THREE.Mesh(new THREE.SphereGeometry(0.5,28,22),enamel.clone());
 crown.scale.set(w*1.55,h,w*1.25); crown.position.y=0.18; g.add(crown);
 if(kind==='molar'||kind==='premolar'){
   [[-0.16,-0.13],[0.16,-0.13],[-0.16,0.13],[0.16,0.13]].forEach(function(p){
     var c=new THREE.Mesh(new THREE.SphereGeometry(0.16,16,12),enamel2);c.position.set(p[0],0.52,p[1]);c.scale.y=0.75;g.add(c);});
 }
 if(kind==='canine'){var tip=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.42,20),enamel);tip.position.y=0.72;g.add(tip);}
 var roots=kind==='molar'?2:1;
 for(var i=0;i<roots;i++){
   var r=new THREE.Mesh(new THREE.ConeGeometry(0.17,0.85,18),enamel2);
   r.rotation.x=Math.PI; r.position.set(roots===2?(i?0.17:-0.17):0,-0.55,0); r.scale.z=0.8; g.add(r);
 }
 g.userData.kind=kind; crown.userData.tooth=g; teeth.push(g); return g;
}
function arch(upper){
 var grp=new THREE.Group();
 var kinds=['molar','molar','premolar','premolar','canine','incisor','incisor','incisor','incisor','canine','premolar','premolar','molar','molar'];
 kinds.forEach(function(kind,i){
   var t=(i/(kinds.length-1))*Math.PI; // U shape
   var x=Math.cos(t)*3.15, z=Math.sin(t)*2.35-0.55;
   var toothObj=tooth(kind);
   toothObj.position.set(x,0,z);
   toothObj.rotation.y=-t+Math.PI/2;
   if(!upper){toothObj.rotation.z=Math.PI; toothObj.rotation.y=t-Math.PI/2;}
   grp.add(toothObj);
 });
 // gum: flattened torus arc following the arch
 var gum=new THREE.Mesh(new THREE.TorusGeometry(2.95,0.42,18,64,Math.PI),gumMat);
 gum.rotation.x=Math.PI/2; gum.scale.set(1.07,0.82,0.55); gum.position.set(0,upper?0.62:-0.62,-0.55);
 grp.add(gum);
 grp.position.y=upper?0.95:-0.95;
 return grp;
}
var upperArch=arch(true), lowerArch=arch(false);
root.add(upperArch); root.add(lowerArch);
// gold halo rings
[4.6,5.15].forEach(function(r,i){
 var ring=new THREE.Mesh(new THREE.TorusGeometry(r,0.018,8,140),goldMat);
 ring.rotation.x=Math.PI/2.35+i*0.22; ring.position.y=i?0.25:-0.25; root.add(ring);
});
// sparkle particles
var pGeo=new THREE.BufferGeometry(), pts=[];
for(var i=0;i<220;i++){pts.push((Math.random()-0.5)*13,(Math.random()-0.5)*7,(Math.random()-0.5)*6-1);}
pGeo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
var sparkles=new THREE.Points(pGeo,new THREE.PointsMaterial({color:0xd9b47c,size:0.045,transparent:true,opacity:0.75}));
scene.add(sparkles);
root.rotation.x=0.32;
// interaction: drag rotate w/ inertia, pinch + wheel zoom, raycast highlight
var dragging=false,px=0,py=0,vx=0.0035,vy=0,zoom=11.5,targetZoom=11.5,pinchD=0,lastTouch=0;
var el=renderer.domElement; el.style.touchAction='none'; el.style.cursor='grab';
function down(x,y){dragging=true;px=x;py=y;el.style.cursor='grabbing';box.classList.add('d3-touched');}
function move(x,y){if(!dragging)return;var dx=x-px,dy=y-py;px=x;py=y;
 root.rotation.y+=dx*0.008; root.rotation.x=Math.max(-0.9,Math.min(1.15,root.rotation.x+dy*0.006));
 vx=dx*0.00045; vy=dy*0.0003; lastTouch=performance.now();}
function up(){dragging=false;el.style.cursor='grab';lastTouch=performance.now();}
el.addEventListener('pointerdown',function(e){el.setPointerCapture(e.pointerId);down(e.clientX,e.clientY);});
el.addEventListener('pointermove',function(e){move(e.clientX,e.clientY);hover(e);});
el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
el.addEventListener('wheel',function(e){e.preventDefault();targetZoom=Math.max(7.5,Math.min(16,targetZoom+e.deltaY*0.01));},{passive:false});
el.addEventListener('touchmove',function(e){if(e.touches.length===2){var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
 if(pinchD)targetZoom=Math.max(7.5,Math.min(16,targetZoom-(d-pinchD)*0.03)); pinchD=d;}},{passive:true});
el.addEventListener('touchend',function(){pinchD=0;});
var ray=new THREE.Raycaster(),mouse=new THREE.Vector2(),hovered=null;
var names={molar:['Molar','दाढ़'],premolar:['Premolar','अग्रचर्वणक'],canine:['Canine','रदनक'],incisor:['Incisor','कृन्तक']};
function hover(e){
 var r=el.getBoundingClientRect();
 mouse.x=((e.clientX-r.left)/r.width)*2-1; mouse.y=-((e.clientY-r.top)/r.height)*2+1;
 ray.setFromCamera(mouse,camera);
 var hits=ray.intersectObjects(teeth,true);
 var g=hits.length?hits[0].object.userData.tooth||hits[0].object.parent:null;
 if(hovered&&hovered!==g)hovered.scale.setScalar(1);
 hovered=g;
 if(g){g.scale.setScalar(1.13);
   var hi=document.documentElement.lang==='hi';
   if(label)label.textContent=(hi?names[g.userData.kind][1]:names[g.userData.kind][0])+(hi?' — शैक्षणिक दृश्य':' — educational visual');
 } else if(label){label.textContent=document.documentElement.lang==='hi'?'घुमाने के लिए खींचें · ज़ूम के लिए पिंच करें':'Drag to rotate · Pinch or scroll to zoom';}
}
// controls
document.querySelectorAll('[data-d3]').forEach(function(b){b.addEventListener('click',function(){
 var a=b.dataset.d3;
 if(a==='reset'){root.rotation.set(0.32,0,0);targetZoom=11.5;vx=0.0035;}
 if(a==='upper'){upperArch.visible=true;lowerArch.visible=false;}
 if(a==='lower'){upperArch.visible=false;lowerArch.visible=true;}
 if(a==='both'){upperArch.visible=true;lowerArch.visible=true;}
 document.querySelectorAll('[data-d3]').forEach(function(x){x.classList.toggle('on',x===b&&a!=='reset')});
});});
function resize(){var w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;
 renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}
window.addEventListener('resize',resize); resize();
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var visible=true;
if('IntersectionObserver' in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting;}).observe(box);
var t0=performance.now();
(function loop(now){
 requestAnimationFrame(loop);
 if(!visible)return;
 var t=(now-t0)/1000;
 if(!dragging&&!reduced){
   var idle=now-lastTouch>2500;
   root.rotation.y+=idle?0.0035:vx; vx*=0.96;
   root.position.y=Math.sin(t*0.9)*0.12;
 }
 sparkles.rotation.y=t*0.02;
 zoom+=(targetZoom-zoom)*0.08; camera.position.z=zoom;
 renderer.render(scene,camera);
})(performance.now());
if(fallback)fallback.style.display='none';
box.classList.add('d3-ready');
})();
