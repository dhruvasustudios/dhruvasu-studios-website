/* Fills every [data-video-section] with the YouTube videos set in the private admin.
   Keeps the original placeholder if the API is unreachable or the section is empty. */
(function(){
 var cfg=window.DVS_CONFIG||{},base=(cfg.apiBase||'').replace(/\/$/,'');
 var nodes=[].slice.call(document.querySelectorAll('[data-video-section]'));
 if(!nodes.length||!base)return;
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function card(v){return '<button class="vg-item" type="button" data-id="'+v.id+'" aria-label="Play '+esc(v.title||'video')+'"><span class="vg-thumb"><img loading="lazy" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg" alt="" onload="if(this.naturalWidth<200)this.parentNode.classList.add(\'nothumb\')" onerror="this.parentNode.classList.add(\'nothumb\')"><i>▶</i></span><span class="vg-title">'+esc(v.title||'Simulation video')+'</span></button>'}
 function grid(list){return '<div class="vg-grid">'+list.map(card).join('')+'</div>'}
 fetch(base+'/api/videos').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  nodes.forEach(function(n){
   var k=n.getAttribute('data-video-section'),html='';
   if(k==='all'){Object.keys(d.sections).forEach(function(s){var l=d.sections[s];if(l&&l.length)html+='<h3 class="vg-head">'+esc(d.labels[s]||s)+'</h3>'+grid(l)})}
   else{var l=d.sections[k];if(l&&l.length)html=grid(l)}
   if(!html)return;
   n.innerHTML=html;n.classList.add('vg-live');
  });
 }).catch(function(){});
 document.addEventListener('click',function(e){var b=e.target.closest('.vg-item');if(!b)return;
  var t=b.querySelector('.vg-thumb');t.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0&modestbranding=1" title="DVS simulation video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowfullscreen></iframe>';b.classList.add('playing')});
})();
