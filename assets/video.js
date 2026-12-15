/* YouTube-ready video stage. Used by index.html and work.html.
   Paste a video ID or full YouTube link into data-youtube-id (main stage) or data-video-id (category buttons). */
(function(){
 var stage=document.querySelector('[data-video-stage]');if(!stage)return;
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 [].forEach.call(stage.querySelectorAll('.wave span,.wk-wave span'),function(s,i,all){var m=Math.sin(i/all.length*Math.PI);s.style.setProperty('--i',Math.round(14+m*60));s.style.setProperty('--d',(i*.07).toFixed(2))});
 function parseId(v){if(!v)return null;v=v.trim();if(/^[\w-]{11}$/.test(v))return v;var m=v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:null}
 function play(id,title){stage.classList.add('playing');stage.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&modestbranding=1" title="'+(title||'DVS simulation video').replace(/"/g,'')+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>'}
 var mainId=parseId(stage.dataset.youtubeId);
 if(mainId){var btn=stage.querySelector('.play,.wk-play');btn.disabled=false;stage.querySelector('strong').textContent='Watch the DVS showreel';stage.querySelector('small').textContent='Streamed from the DVS YouTube channel.';btn.addEventListener('click',function(){play(mainId,'DVS showreel')})}
 var items=[].slice.call(document.querySelectorAll('[data-video-id]'));
 items.forEach(function(item){var id=parseId(item.dataset.videoId);if(!id)return;item.classList.add('live');item.querySelector('.state').textContent='Watch';
  item.addEventListener('click',function(){items.forEach(function(x){x.classList.remove('active')});item.classList.add('active');play(id,item.dataset.title);stage.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})})});
 var cfgb=((window.DVS_CONFIG||{}).apiBase||'').replace(/\/$/,'');
 if(!mainId&&cfgb){fetch(cfgb+'/api/videos').then(function(r){return r.json()}).then(function(d){var l=d.sections&&d.sections.showreel;if(!l||!l.length)return;var id=l[0].id,btn=stage.querySelector('.play,.wk-play');if(!btn)return;btn.disabled=false;stage.querySelector('strong').textContent=l[0].title||'Watch the DVS showreel';stage.querySelector('small').textContent='Streamed from the DVS YouTube channel.';btn.addEventListener('click',function(){play(id,l[0].title)})}).catch(function(){})}
})();
