/* Free registration / sign-in for any element marked [data-protected].
   The protected content (an iframe) is only loaded after sign-in.
   Add data-src="..." and data-title="..." on the element. Reuse on any future 3D page. */
(function(){
 var gate=document.querySelector('[data-protected]');if(!gate)return;
 var cfg=window.DVS_CONFIG||{},base=(cfg.apiBase||'').replace(/\/$/,''),KEY='dvs_member_token';
 function tok(){try{return localStorage.getItem(KEY)||''}catch(e){return ''}}
 function setTok(t){try{t?localStorage.setItem(KEY,t):localStorage.removeItem(KEY)}catch(e){}}
 function api(path,method,body){return fetch(base+path,{method:method,headers:{'content-type':'application/json','authorization':'Bearer '+tok()},body:body?JSON.stringify(body):undefined}).then(function(r){return r.json().then(function(d){d._s=r.status;return d})})}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 var bar;
 function unlock(name){
  gate.innerHTML='';var f=document.createElement('iframe');f.src=gate.getAttribute('data-src');f.title=gate.getAttribute('data-title')||'3D model';f.setAttribute('allow','fullscreen');f.setAttribute('loading','lazy');f.style.border='0';gate.appendChild(f);
  if(!bar){bar=document.createElement('div');bar.className='auth-bar';gate.parentNode.insertBefore(bar,gate.nextSibling)}
  bar.innerHTML='<span>Signed in as '+esc(name)+'</span><button type="button">Sign out</button>';
  bar.querySelector('button').onclick=function(){setTok('');bar.remove();bar=null;form()}
 }
 function form(){
  var mode='in';
  gate.innerHTML='<div class="auth-card"><div class="auth-box"><h2>Sign in to view the 3D model</h2><p class="sub">Registration is free. Create a User ID and password to continue.</p><div class="auth-tabs"><button type="button" data-m="in" class="on">Sign in</button><button type="button" data-m="up">Register</button></div><form novalidate>'+
  '<div data-up hidden><label for="a_n">Full name</label><input id="a_n" autocomplete="name"><label for="a_e">Email address</label><input id="a_e" type="email" autocomplete="email"></div>'+
  '<label for="a_u">User ID</label><input id="a_u" autocomplete="username" autocapitalize="none"><label for="a_p">Password</label><input id="a_p" type="password" autocomplete="current-password">'+
  '<div class="auth-err" role="alert"></div><button class="auth-go" type="submit">SIGN IN</button><p class="auth-note" data-up hidden>We store your name, email and User ID only to manage access. Password: at least 8 characters.</p></form></div></div>';
  var card=gate.querySelector('.auth-card'),tabs=card.querySelectorAll('.auth-tabs button'),err=card.querySelector('.auth-err'),go=card.querySelector('.auth-go');
  function setMode(m){mode=m;tabs.forEach(function(t){t.classList.toggle('on',t.dataset.m===m)});card.querySelectorAll('[data-up]').forEach(function(x){x.hidden=m!=='up'});go.textContent=m==='up'?'CREATE FREE ACCOUNT':'SIGN IN';card.querySelector('#a_p').autocomplete=m==='up'?'new-password':'current-password';err.textContent=''}
  tabs.forEach(function(t){t.onclick=function(){setMode(t.dataset.m)}});
  card.querySelector('form').onsubmit=function(e){e.preventDefault();err.textContent='';
   var body={username:card.querySelector('#a_u').value,password:card.querySelector('#a_p').value};
   if(mode==='up'){body.name=card.querySelector('#a_n').value;body.email=card.querySelector('#a_e').value}
   if(!base){err.textContent='Sign-in is not available yet. Please try again later.';return}
   go.disabled=true;
   api(mode==='up'?'/api/auth/register':'/api/auth/login','POST',body).then(function(d){go.disabled=false;if(d&&d.ok&&d.token){setTok(d.token);unlock(d.name||body.username)}else err.textContent=(d&&d.error)||'Something went wrong. Please try again.'}).catch(function(){go.disabled=false;err.textContent='Could not connect. Please check your internet and try again.'})};
 }
 if(base&&tok()){api('/api/auth/me','GET').then(function(d){if(d&&d.ok)unlock(d.name||d.username);else{setTok('');form()}}).catch(form)}else form();
})();
