/* DVS homepage interactions. Vanilla JS, no dependencies.
   (Menu toggle, subject cursors and the footer year live in main.js.) */
(function(){
'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- header, progress, scroll-spy ---------- */
const header=$('.site-header'),bar=$('.progress i');
function onScroll(){
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  header.classList.toggle('scrolled',y>24);
  if(bar)bar.style.setProperty('--p',max>0?(y/max).toFixed(4):0);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

const links=$$('.nav-links a[href^="#"]');
const targets=links.map(a=>$(a.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window&&targets.length){
  const spy=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
      links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));
      $('.nav-links a[href="index.html"]').classList.toggle('active',false);
    }
  }),{rootMargin:'-45% 0px -50% 0px'});
  targets.forEach(t=>spy.observe(t));
  const homeObs=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){links.forEach(a=>a.classList.remove('active'));$('.nav-links a[href="index.html"]').classList.add('active')}
  }),{rootMargin:'-45% 0px -50% 0px'});
  homeObs.observe($('#home'));
}

/* ---------- reveal on scroll ---------- */
const rv=$$('.reveal');
if('IntersectionObserver' in window&&!reduce){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(el=>io.observe(el));
}else rv.forEach(el=>el.classList.add('in'));

/* ---------- hero: pointer parallax + particle network ---------- */
const hero=$('.hero');
if(hero&&fine&&!reduce){
  hero.addEventListener('pointermove',e=>{
    const r=hero.getBoundingClientRect();
    hero.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));
    hero.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3));
  },{passive:true});
}
(function particles(){
  const cv=$('.hero-fx');if(!cv)return;
  const ctx=cv.getContext('2d');let w,h,dpr,pts=[],raf,visible=true;
  const mouse={x:-9999,y:-9999};
  function size(){
    dpr=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;
    cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.round(Math.min(110,w*h/17000));
    pts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.5+.6,g:Math.random()<.18}));
  }
  function frame(){
    ctx.clearRect(0,0,w,h);
    for(const p of pts){
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
      const dx=p.x-mouse.x,dy=p.y-mouse.y,d=dx*dx+dy*dy;
      if(d<19600){const f=(1-d/19600)*.9;p.x+=dx*.02*f*5;p.y+=dy*.02*f*5}
    }
    for(let i=0;i<pts.length;i++){
      const a=pts[i];
      for(let j=i+1;j<pts.length;j++){
        const b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
        if(d<16000){ctx.strokeStyle=`rgba(77,227,242,${(1-d/16000)*.22})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
      }
      ctx.fillStyle=a.g?'rgba(227,194,122,.9)':'rgba(140,243,255,.8)';
      ctx.beginPath();ctx.arc(a.x,a.y,a.g?a.r*1.4:a.r,0,6.283);ctx.fill();
    }
    if(visible&&!reduce)raf=requestAnimationFrame(frame);
  }
  size();frame();
  addEventListener('resize',()=>{size();if(reduce)frame()});
  hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top},{passive:true});
  hero.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-9999});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;cancelAnimationFrame(raf);if(visible&&!reduce)frame()}).observe(hero);
})();

/* ---------- Who We Are: rotating simulation core (illustrative) ---------- */
(function core(){
  const cv=$('#core');if(!cv)return;
  const ctx=cv.getContext('2d');let w,h,dpr,t=0,raf,visible=false;
  const doms=[['MEDICAL','#2de2c9'],['EDUCATION','#ffb454'],['ENGINEERING','#5e9dff'],['AUTOMOTIVE','#ff8a3d'],['ENTERTAINMENT','#b59aff']];
  const N=320,pts=[];const ga=Math.PI*(3-Math.sqrt(5));
  for(let i=0;i<N;i++){const y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=ga*i;pts.push([Math.cos(th)*r,y,Math.sin(th)*r])}
  function size(){dpr=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  function rot(p,ax,ay){let [x,y,z]=p;let c=Math.cos(ay),s=Math.sin(ay);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(ax);s=Math.sin(ax);[y,z]=[y*c-z*s,y*s+z*c];return[x,y,z]}
  function proj(p,R){const f=3.2/(3.2-p[2]);return[w/2+p[0]*R*f,h/2+p[1]*R*f,f,p[2]]}
  function frame(){
    t+=reduce?0:.0042;ctx.clearRect(0,0,w,h);
    const R=Math.min(w,h)*.27,ax=.42,ay=t;
    const g=ctx.createRadialGradient(w/2,h/2,R*.2,w/2,h/2,R*1.7);g.addColorStop(0,'rgba(77,141,255,.28)');g.addColorStop(.5,'rgba(77,227,242,.08)');g.addColorStop(1,'rgba(77,227,242,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    const P=pts.map(p=>proj(rot(p,ax,ay),R));
    // wire links between near neighbours
    ctx.lineWidth=.8;
    for(let i=0;i<N;i++)for(let j=i+1;j<Math.min(N,i+14);j++){
      const a=pts[i],b=pts[j],d=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
      if(d<.085){const pa=P[i],pb=P[j],al=((pa[3]+pb[3])/2+1)/2;ctx.strokeStyle=`rgba(110,200,255,${.05+al*.28})`;ctx.beginPath();ctx.moveTo(pa[0],pa[1]);ctx.lineTo(pb[0],pb[1]);ctx.stroke()}
    }
    for(let i=0;i<N;i++){const p=P[i],al=(p[3]+1)/2;ctx.fillStyle=`rgba(160,235,255,${.18+al*.75})`;ctx.beginPath();ctx.arc(p[0],p[1],.7+al*1.5,0,6.283);ctx.fill()}
    // orbit rings + labelled domain nodes
    const nodes=[];
    doms.forEach((d,i)=>{
      const tilt=.5+i*.55,rad=R*(1.38+(i%2)*.16),ang=t*(1.1+i*.12)*(i%2?-1:1)+i*1.26;
      ctx.strokeStyle=d[1]+'33';ctx.lineWidth=1;ctx.beginPath();
      for(let k=0;k<=96;k++){const a=k/96*6.283;const q=proj(rot([Math.cos(a)*rad/R,0,Math.sin(a)*rad/R],tilt,i*.9+t*.25),R);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])}
      ctx.stroke();
      const q=proj(rot([Math.cos(ang)*rad/R,0,Math.sin(ang)*rad/R],tilt,i*.9+t*.25),R);
      nodes.push({q,d});
    });
    nodes.sort((a,b)=>a.q[3]-b.q[3]);
    ctx.font='500 10.5px "JetBrains Mono",monospace';ctx.textBaseline='middle';
    for(const n of nodes){
      const [x,y,f,z]=n.q,al=.45+(z+1.6)/3.2*.55,c=n.d[1];
      const gl=ctx.createRadialGradient(x,y,0,x,y,26*f);gl.addColorStop(0,c+'cc');gl.addColorStop(1,c+'00');ctx.fillStyle=gl;ctx.fillRect(x-30*f,y-30*f,60*f,60*f);
      ctx.fillStyle='#fff';ctx.globalAlpha=al;ctx.beginPath();ctx.arc(x,y,3.2*f,0,6.283);ctx.fill();
      const lw=ctx.measureText(n.d[0]).width,right=x<w/2+R*.1;
      const lx=right?x+14:x-14-lw;
      ctx.fillStyle='rgba(4,10,22,.7)';ctx.fillRect(lx-6,y-10,lw+12,20);ctx.strokeStyle=c+'88';ctx.lineWidth=1;ctx.strokeRect(lx-6,y-10,lw+12,20);
      ctx.fillStyle=c;ctx.fillText(n.d[0],lx,y+.5);ctx.globalAlpha=1;
    }
    // centre mark
    ctx.save();ctx.translate(w/2,h/2);ctx.textAlign='center';ctx.fillStyle='rgba(255,255,255,.95)';ctx.font='700 '+Math.round(R*.34)+'px "Space Grotesk",sans-serif';ctx.shadowColor='rgba(77,227,242,.9)';ctx.shadowBlur=24;ctx.fillText('DVS',0,0);ctx.restore();
    if(visible&&!reduce)raf=requestAnimationFrame(frame);
  }
  size();frame();addEventListener('resize',()=>{size();frame()});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;cancelAnimationFrame(raf);if(visible)frame()},{threshold:.05}).observe(cv);
})();

/* ---------- cards: 3D tilt that follows the pointer ---------- */
if(fine&&!reduce){
  $$('.card').forEach(card=>{
    card.addEventListener('pointermove',e=>{
      const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.setProperty('--ry',(x*9).toFixed(2)+'deg');
      card.style.setProperty('--rx',(-y*7).toFixed(2)+'deg');
    });
    card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')});
  });
}

})();
