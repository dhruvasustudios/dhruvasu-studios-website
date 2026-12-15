(function(){
 document.querySelectorAll('[data-reel]').forEach(function(reel){
  var slides=[].slice.call(reel.querySelectorAll('.slide')),bars=[].slice.call(reel.querySelectorAll('.reel-bar i')),i=0,timer;
  function show(n){i=(n+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
   bars.forEach(function(b,k){b.classList.remove('active','done');if(k<i)b.classList.add('done');});
   var b=bars[i];if(b){void b.offsetWidth;b.classList.add('active')}}
  function start(){clearInterval(timer);timer=setInterval(function(){show(i+1)},6000)}
  bars.forEach(function(b,k){b.addEventListener('click',function(){show(k);start()})});
  document.addEventListener('visibilitychange',function(){if(document.hidden)clearInterval(timer);else{show(i);start()}});
  show(0);start();
 });
 document.querySelectorAll('.herobg').forEach(function(bg){
  var host=bg.parentNode,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!fine||reduce)return;
  var tx=0,ty=0,cx=0,cy=0,sx=70,sy=40,tsx=70,tsy=40,raf=0,vis=true;
  host.addEventListener('pointermove',function(e){var r=host.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;tsx=(e.clientX-r.left)/r.width*100;tsy=(e.clientY-r.top)/r.height*100;if(!raf)raf=requestAnimationFrame(tick)});
  host.addEventListener('pointerleave',function(){tx=0;ty=0;if(!raf)raf=requestAnimationFrame(tick)});
  function tick(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;sx+=(tsx-sx)*.14;sy+=(tsy-sy)*.14;
   bg.style.setProperty('--px',cx.toFixed(3));bg.style.setProperty('--py',cy.toFixed(3));bg.style.setProperty('--sx',sx.toFixed(1)+'%');bg.style.setProperty('--sy',sy.toFixed(1)+'%');
   raf=(Math.abs(tx-cx)>.002||Math.abs(ty-cy)>.002||Math.abs(tsx-sx)>.1)?requestAnimationFrame(tick):0}
 });
 document.querySelectorAll('.vcard').forEach(function(c){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--ry',(x*9).toFixed(2)+'deg');c.style.setProperty('--rx',(-y*7).toFixed(2)+'deg')});
  c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')});
 });
})();
