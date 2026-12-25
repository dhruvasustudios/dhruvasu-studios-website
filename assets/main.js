document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}));}
 document.querySelectorAll('.nav-dd-btn').forEach(b=>{b.addEventListener('click',e=>{e.stopPropagation();const dd=b.parentNode,o=!dd.classList.contains('open');dd.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))})});
 document.addEventListener('click',()=>document.querySelectorAll('.nav-dd.open').forEach(d=>{d.classList.remove('open');d.firstElementChild.setAttribute('aria-expanded','false')}));
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 // Subject-specific cursor SVGs. Falls back to the system cursor on touch devices.
 const cursorArt={
  dvs:'<path d="M5 3 L25 15 L16 18 L20 27 L15 29 L11 20 L5 26Z"/>',
  medical:'<path d="M7 5 L22 20 M5 8 L9 4 M19 24 L23 20 M13 11 L18 6 M10 14 L5 19 M17 18 L12 23"/><path d="M20 3 L27 10 L10 27 L3 20Z"/>',
  education:'<path d="M3 8 Q10 4 16 9 Q22 4 29 8 V25 Q22 21 16 26 Q10 21 3 25Z"/><path d="M16 9 V26"/>',
  automotive:'<path d="M7 7 L10 10 L14 6 L11 3 Q18 1 20 8 L11 17 L20 26 L24 22 L15 13 L24 4 Q31 12 23 19 L27 23 L23 27 L19 23 L10 14Z"/>',
  entertainment:'<path d="M4 8 H27 V26 H4Z M4 8 L10 3 H27 L21 8 M10 8 L15 3 M19 8 L24 3"/><path d="M12 13 L21 17 L12 22Z"/>',
  engineering:'<path d="M16 3 V29 M3 16 H29 M7 7 L25 25 M25 7 L7 25"/><circle cx="16" cy="16" r="7"/>',
  realestate:'<path d="M4 28 V13 L13 7 V28 M13 28 V3 H23 V28 M23 28 V14 L29 18 V28Z"/>',
  news:'<path d="M5 6 H22 V26 H8 Q5 26 5 23Z M22 11 H27 V23 Q27 26 24 26 H8 M9 11 H18 M9 16 H18 M9 21 H15"/>',
  social:'<circle cx="16" cy="9" r="4"/><circle cx="7" cy="13" r="3"/><circle cx="25" cy="13" r="3"/><path d="M8 28 Q8 18 16 18 Q24 18 24 28 M1 27 Q1 19 7 19 M31 27 Q31 19 25 19"/>'
 };
 function cursorUrl(kind){const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M4 2 L4 25 L10 19.5 L14.6 29 L19 27 L14.4 17.6 L22.5 17.6Z" fill="#1f8cff" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 2 L4 25 L10 19.5 L14.6 29 L19 27 L14.4 17.6 L22.5 17.6Z" fill="none" stroke="#06223f" stroke-width=".6" stroke-linejoin="round" opacity=".6"/></svg>`;return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 4 2, auto`;}
 const coarse=window.matchMedia('(pointer: coarse)').matches;
 function setCursor(kind){if(!coarse)document.documentElement.style.setProperty('--subject-cursor',cursorUrl(kind));}
 setCursor(document.body.dataset.cursor||'dvs');
 document.querySelectorAll('[data-cursor]').forEach(el=>{el.addEventListener('mouseenter',()=>setCursor(el.dataset.cursor));el.addEventListener('mouseleave',()=>setCursor(document.body.dataset.cursor||'dvs'));});
 // The homepage uses dedicated animated SVG simulation scenes; no loose particle field.
 // Existing contact forms continue to prepare an email; no data is stored by this static site.
 const form=document.querySelector('[data-enquiry-form]');if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),body=[...d.entries()].map(([k,v])=>`${k}: ${v}`).join('\n\n');location.href='mailto:dhruvasustudios@gmail.com?subject='+encodeURIComponent('Website Enquiry - DVS Artificial Intelligence Simulations')+'&body='+encodeURIComponent(body);});}
});
