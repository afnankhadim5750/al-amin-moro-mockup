const btn=document.querySelector('[data-menu-toggle]'),menu=document.querySelector('[data-mobile-menu]');
btn.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;btn.setAttribute('aria-expanded',open);btn.textContent=open?'×':'☰';});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.hidden=true;btn.setAttribute('aria-expanded','false');btn.textContent='☰';}));
const links=[...document.querySelectorAll('.main-nav a')];
const spy=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.hash==='#'+e.target.id));}});},{rootMargin:'-40% 0px -55% 0px'});
['story','menu','rooms','evenings','gallery','visit'].forEach(id=>{const el=document.getElementById(id);if(el)spy.observe(el);});
document.querySelectorAll('[data-tab]').forEach(t=>t.addEventListener('click',()=>{
document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===t));
document.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==t.dataset.tab);}));
const gallery=[
['images/gallery-spices-800.webp','Spices ready for the karahi'],
['images/gallery-tandoor-800.webp','Bread from the tandoor'],
['images/gallery-tea-800.webp','Chai, the highway ritual']];
const grid=document.getElementById('galleryGrid');
gallery.forEach(([src,cap],i)=>{const b=document.createElement('button');b.setAttribute('aria-label','View photo: '+cap);
b.innerHTML=`<img src="${src}" alt="${cap}" loading="lazy">`;b.addEventListener('click',()=>openLb(i));grid.appendChild(b);});
const lb=document.getElementById('lightbox'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap');let cur=0;
function openLb(i){cur=i;lbImg.src=gallery[i][0].replace('-800','-1600');lbImg.alt=gallery[i][1];lbCap.textContent=gallery[i][1];lb.hidden=false;document.querySelector('.lb-close').focus();}
function step(d){openLb((cur+d+gallery.length)%gallery.length);}
document.querySelector('.lb-close').addEventListener('click',()=>lb.hidden=true);
document.querySelector('.lb-prev').addEventListener('click',()=>step(-1));
document.querySelector('.lb-next').addEventListener('click',()=>step(1));
lb.addEventListener('click',e=>{if(e.target===lb)lb.hidden=true;});
document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const topBtn=document.querySelector('.to-top');
addEventListener('scroll',()=>topBtn.classList.toggle('show',scrollY>700),{passive:true});
topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
