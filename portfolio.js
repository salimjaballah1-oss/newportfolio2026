document.addEventListener('DOMContentLoaded',()=>{
 const sidebar=document.querySelector('.sidebar'), toggle=document.querySelector('.menu-toggle');
 function menu(open){sidebar.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open))}
 toggle?.addEventListener('click',()=>menu(!sidebar.classList.contains('open')));
 document.querySelectorAll('.side-nav a').forEach(x=>x.addEventListener('click',()=>menu(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
 document.addEventListener('click',e=>{if(sidebar.classList.contains('open')&&!sidebar.contains(e.target)&&!toggle.contains(e.target))menu(false)});
 const nav=document.querySelectorAll('.home-page .side-nav a');
 if(nav.length){const sections=[...nav].map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);let update=()=>{let active=sections[0];for(const s of sections)if(s.getBoundingClientRect().top<=Math.min(190,innerHeight*.3))active=s;nav.forEach(a=>a.classList.toggle('active',a.hash==='#'+active.id))};window.addEventListener('scroll',update,{passive:true});update()}
 const filters=document.querySelectorAll('.filter'),cards=document.querySelectorAll('.project-card');
 filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter)}));
 const thumbs=[...document.querySelectorAll('.project__thumb')].filter(x=>x.querySelector('img'));
 const lightbox=document.querySelector('.lightbox-new');
 if(thumbs.length&&lightbox){let current=0;const img=lightbox.querySelector('img'),caption=lightbox.querySelector('.lb-caption');const local=(fr,en)=>document.documentElement.lang==='en'?en:fr;
  function show(i){current=(i+thumbs.length)%thumbs.length;const source=thumbs[current].querySelector('img');img.src=source.src;img.alt=source.alt;caption.textContent=source.alt+' — '+(current+1)+' / '+thumbs.length;if(!lightbox.open){lightbox.showModal();document.body.classList.add('body-lock');lightbox.querySelector('.lb-close').focus()}}
  function close(){lightbox.close()}
  lightbox.addEventListener('close',()=>{document.body.classList.remove('body-lock');thumbs[current]?.focus()});
  thumbs.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
  lightbox.querySelector('.lb-close').addEventListener('click',close);lightbox.querySelector('.lb-prev').addEventListener('click',()=>show(current-1));lightbox.querySelector('.lb-next').addEventListener('click',()=>show(current+1));
  lightbox.addEventListener('click',e=>{if(e.target===lightbox)close()});lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)});
 }
});
