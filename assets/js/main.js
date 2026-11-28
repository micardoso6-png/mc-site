// Slider de fotos
const imgs=[...document.querySelectorAll('.slides img')];
const dotsBox=document.querySelector('.dots');
let i=0,timer=null;const ms=4200;
imgs.forEach((_,idx)=>{const b=document.createElement('button');b.setAttribute('aria-label','Foto '+(idx+1));if(idx===0)b.classList.add('active');b.onclick=()=>go(idx);dotsBox.appendChild(b)});
const dots=[...dotsBox.children];
function show(idx){imgs.forEach(el=>el.classList.remove('active'));imgs[idx].classList.add('active');dots.forEach(d=>d.classList.remove('active'));dots[idx].classList.add('active');}
function go(idx){i=(idx+imgs.length)%imgs.length;show(i);restart();}
function start(){timer=setInterval(()=>go(i+1),ms);}function stop(){clearInterval(timer);}function restart(){stop();start();}
document.querySelector('.next').addEventListener('click',()=>go(i+1));
document.querySelector('.prev').addEventListener('click',()=>go(i-1));
const slider=document.querySelector('#slider');
slider.addEventListener('mouseenter',stop);slider.addEventListener('mouseleave',start);
// deslizar com o dedo no telemóvel
let x0=null;slider.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
slider.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>45)go(i+(dx<0?1:-1));x0=null});
start();

// Secções aparecem ao fazer scroll
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Fecha o menu no telemóvel ao clicar num link
document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',()=>{const t=document.getElementById('nav-toggle');if(t)t.checked=false;}));

// Ano atual no rodapé
const anoEl=document.getElementById('ano');if(anoEl)anoEl.textContent=new Date().getFullYear();

// Agenda: esconde espetáculos que já passaram (e a secção, se não houver nenhum)
(function(){
  const box=document.getElementById('agenda');if(!box)return;
  const hoje=new Date();hoje.setHours(0,0,0,0);
  const itens=[...box.querySelectorAll('.agenda-list li')];
  itens.forEach(li=>{const d=new Date(li.dataset.date+'T00:00:00');if(d<hoje)li.remove();});
  if(!box.querySelector('.agenda-list li')){box.remove();document.querySelector('a[href="#agenda"]')?.remove();}
})();
