/* Rotating dotted globe, drawn over the static globe in the hero photo.
   Geometry: hero image 1672x941, globe centre ~(1006,370), radius ~270 (in image px). */
(function(){
  var stage=document.querySelector('.hero-stage'),cv=document.querySelector('.hero-globe'),img=stage&&stage.querySelector('img');
  if(!stage||!cv||!window.EARTH_DOTS)return;
  var ctx=cv.getContext('2d'),D=window.EARTH_DOTS,N=D.length/2,IW=1672,IH=941,CX=1006,CY=370,R0=268;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,rot=-1.2,tilt=.38,dpr=Math.min(devicePixelRatio||1,2);
  var rad=Math.PI/180,pre=[];for(var i=0;i<N;i++){var lo=D[2*i]*rad,la=D[2*i+1]*rad;pre.push([lo,Math.cos(la),Math.sin(la)])}
  var cities=[[77.6,12.97],[72.9,19.07],[-74,40.7],[-0.1,51.5],[139.7,35.7],[151.2,-33.9],[55.3,25.2],[103.8,1.35],[-46.6,-23.5],[2.3,48.9],[18.4,-33.9],[-122.4,37.8]].map(function(c){return[c[0]*rad,c[1]*rad]});
  var G={x:0,y:0,r:0};
  function layout(){
    var w=stage.clientWidth,h=stage.clientHeight,s=Math.max(w/IW,h/IH),dw=IW*s,dh=IH*s,ox=(w-dw)*.58,oy=(h-dh)*.5;
    G.r=R0*s;G.x=ox+CX*s;G.y=oy+CY*s;
    var pad=G.r*.5,size=Math.ceil(G.r*2+pad*2);
    cv.style.width=size+'px';cv.style.height=size+'px';cv.style.left=(G.x-size/2)+'px';cv.style.top=(G.y-size/2)+'px';
    cv.width=Math.round(size*dpr);cv.height=Math.round(size*dpr);G.size=size;
  }
  function proj(lo,coslat,sinlat,r,c){ // orthographic, rotated by rot, tilted
    var l=lo+rot,x=coslat*Math.sin(l),y=sinlat,z=coslat*Math.cos(l);
    var y2=y*Math.cos(tilt)-z*Math.sin(tilt),z2=y*Math.sin(tilt)+z*Math.cos(tilt);
    return[c+x*r,c-y2*r,z2];
  }
  function draw(){
    var s=G.size,c=s/2,r=G.r*1.0;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,s,s);
    // atmosphere
    var a=ctx.createRadialGradient(c,c,r*.96,c,c,r*1.32);a.addColorStop(0,'rgba(90,200,255,.45)');a.addColorStop(.35,'rgba(60,140,255,.18)');a.addColorStop(1,'rgba(30,80,200,0)');
    ctx.fillStyle=a;ctx.beginPath();ctx.arc(c,c,r*1.32,0,7);ctx.fill();
    // ocean disc
    var o=ctx.createRadialGradient(c-r*.35,c-r*.4,r*.1,c,c,r);o.addColorStop(0,'#10407a');o.addColorStop(.6,'#0a2755');o.addColorStop(1,'#050f2a');
    ctx.fillStyle=o;ctx.beginPath();ctx.arc(c,c,r,0,7);ctx.fill();
    // graticule
    ctx.strokeStyle='rgba(110,190,255,.12)';ctx.lineWidth=1;
    for(var lat=-60;lat<=60;lat+=30){ctx.beginPath();var f=1;for(var lon=-180;lon<=180;lon+=6){var p=proj(lon*rad,Math.cos(lat*rad),Math.sin(lat*rad),r,c);if(p[2]>0){f?ctx.moveTo(p[0],p[1]):ctx.lineTo(p[0],p[1]);f=0}else f=1}ctx.stroke()}
    for(var lo2=-180;lo2<180;lo2+=30){ctx.beginPath();f=1;for(var la2=-90;la2<=90;la2+=6){var q=proj(lo2*rad,Math.cos(la2*rad),Math.sin(la2*rad),r,c);if(q[2]>0){f?ctx.moveTo(q[0],q[1]):ctx.lineTo(q[0],q[1]);f=0}else f=1}ctx.stroke()}
    // land dots
    var ds=Math.max(1.1,r/190);
    for(var i=0;i<N;i++){var P=pre[i],p2=proj(P[0],P[1],P[2],r,c);if(p2[2]<=0)continue;
      var k=p2[2];ctx.fillStyle='rgba('+(70+k*100|0)+','+(180+k*60|0)+',255,'+(.25+k*.7).toFixed(2)+')';
      ctx.fillRect(p2[0]-ds/2,p2[1]-ds/2,ds,ds)}
    // cities + pulses
    var t=performance.now()/1000,vis=[];
    cities.forEach(function(ct,j){var p3=proj(ct[0],Math.cos(ct[1]),Math.sin(ct[1]),r,c);if(p3[2]<=.05)return;vis.push(p3);
      var ph=(t*.8+j*.37)%1;ctx.fillStyle='rgba(255,205,110,.95)';ctx.shadowColor='#ffc86b';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(p3[0],p3[1],ds*1.3,0,7);ctx.fill();ctx.shadowBlur=0;
      ctx.strokeStyle='rgba(255,205,110,'+(.6*(1-ph)).toFixed(2)+')';ctx.beginPath();ctx.arc(p3[0],p3[1],ds*1.3+ph*r*.06,0,7);ctx.stroke()});
    // arcs between visible cities
    ctx.strokeStyle='rgba(120,230,255,.35)';ctx.lineWidth=1;
    for(var m=0;m+1<vis.length;m+=2){var A=vis[m],B=vis[m+1],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2-r*.16;ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.quadraticCurveTo(mx,my,B[0],B[1]);ctx.stroke()}
    // terminator shading + rim
    var sh=ctx.createRadialGradient(c-r*.4,c-r*.3,r*.2,c,c,r);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(2,6,20,.55)');ctx.fillStyle=sh;ctx.beginPath();ctx.arc(c,c,r,0,7);ctx.fill();
    ctx.strokeStyle='rgba(130,220,255,.55)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(c,c,r,0,7);ctx.stroke();
  }
  var last=0;
  function loop(ts){requestAnimationFrame(loop);if(!visible||document.hidden)return;var dt=Math.min((ts-last)/1000,.1);last=ts;if(!reduce)rot+=dt*.22;draw()}
  function init(){layout();draw();requestAnimationFrame(loop)}
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting}).observe(stage);
  addEventListener('resize',function(){layout();draw()});
  init();
})();
