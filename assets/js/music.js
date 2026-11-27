// Leitor de música: arranca sozinho (ou ao primeiro toque, se o navegador bloquear)
(function(){
  const faixas=[
    {src:'assets/audio/musica1.mp3',nome:'Luzes de Palco'},
    {src:'assets/audio/musica2.mp3',nome:'Estrada Fora'},
    {src:'assets/audio/musica3.mp3',nome:'Noite Elétrica'}
  ];
  const box=document.getElementById('musicPlayer');if(!box)return;
  const btn=box.querySelector('.mp-play'),nxt=box.querySelector('.mp-next'),nome=box.querySelector('.mp-name');
  const audio=new Audio();audio.volume=.6;
  let n=0;
  function carregar(k){n=(k+faixas.length)%faixas.length;audio.src=faixas[n].src;nome.textContent=faixas[n].nome;}
  function estado(){const a=!audio.paused;box.classList.toggle('playing',a);btn.setAttribute('aria-label',a?'Pausar música':'Ouvir música');btn.setAttribute('aria-pressed',a);}
  carregar(0);
  nxt.addEventListener('click',()=>{carregar(n+1);audio.play().catch(()=>{});});
  audio.addEventListener('ended',()=>{carregar(n+1);audio.play().catch(()=>{});});
  audio.addEventListener('play',estado);audio.addEventListener('pause',estado);
  // arranque automático: tenta logo ao abrir; se o navegador bloquear,
  // começa no primeiro toque/clique/tecla do visitante em qualquer sítio da página
  let pausadoPeloVisitante=false;
  btn.addEventListener('click',()=>{if(audio.paused){pausadoPeloVisitante=false;audio.play().catch(()=>{});}else{pausadoPeloVisitante=true;audio.pause();}});
  const eventos=['pointerdown','touchend','keydown'];
  function arrancar(e){
    if(e&&box.contains(e.target))return limpar();
    if(!pausadoPeloVisitante&&audio.paused)audio.play().then(limpar).catch(()=>{});
  }
  function limpar(){eventos.forEach(ev=>document.removeEventListener(ev,arrancar,true));}
  audio.preload='auto';
  eventos.forEach(ev=>document.addEventListener(ev,arrancar,true));
  audio.play().then(limpar).catch(()=>{});
  // pausa a música se o visitante der play ao vídeo
  const v=document.querySelector('video');if(v)v.addEventListener('play',()=>audio.pause());
})();
