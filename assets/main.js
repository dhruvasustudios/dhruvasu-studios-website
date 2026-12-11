
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');}));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('[data-enquiry-form]');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry — '+(d.get('division')||'General'));const body=encodeURIComponent(`Name: ${d.get('name')}\nOrganisation: ${d.get('organisation')}\nEmail: ${d.get('email')}\nDivision: ${d.get('division')}\n\nMessage:\n${d.get('message')}`);window.location.href=`mailto:dhruvasustudios@gmail.com?subject=${subject}&body=${body}`;});}
