// Leitor de música: só toca quando o visitante carrega no botão
(function(){
  const faixas=[
    {src:'assets/audio/musica1.mp3',nome:'Luzes de Palco'},
    {src:'assets/audio/musica2.mp3',nome:'Estrada Fora'},
    {src:'assets/audio/musica3.mp3',nome:'Noite Elétrica'}
  ];
  const box=document.getElementById('musicPlayer');if(!box)return;
  const btn=box.querySelector('.mp-play'),nxt=box.querySelector('.mp-next'),nome=box.querySelector('.mp-name');
  const audio=new Audio();audio.preload='none';audio.volume=.6;
  let n=0;
  function carregar(k){n=(k+faixas.length)%faixas.length;audio.src=faixas[n].src;nome.textContent=faixas[n].nome;}
  function estado(){const a=!audio.paused;box.classList.toggle('playing',a);btn.setAttribute('aria-label',a?'Pausar música':'Ouvir música');btn.setAttribute('aria-pressed',a);}
  carregar(0);
  btn.addEventListener('click',()=>{audio.paused?audio.play().catch(()=>{}):audio.pause();});
  nxt.addEventListener('click',()=>{carregar(n+1);audio.play().catch(()=>{});});
  audio.addEventListener('ended',()=>{carregar(n+1);audio.play().catch(()=>{});});
  audio.addEventListener('play',estado);audio.addEventListener('pause',estado);
  // pausa a música se o visitante der play ao vídeo
  const v=document.querySelector('video');if(v)v.addEventListener('play',()=>audio.pause());
})();
