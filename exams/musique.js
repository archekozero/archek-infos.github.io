/* Musique d'ambiance originale, en boucle. Démarre au premier toucher (règle d'iOS), se coupe d'un bouton, réglage commun aux apps. */
(()=>{const K='musique',on=()=>{try{return localStorage.getItem(K)!=='0'}catch(e){return true}},set=v=>{try{localStorage.setItem(K,v?'1':'0')}catch(e){}};
const LOOP=82.285714,VOL=.34;let ac,out,buf,busy,next=0,tm;
const B=document.createElement('button');B.type='button';B.id='zik';
const paint=()=>{const v=on();B.setAttribute('aria-pressed',v);B.setAttribute('aria-label',v?'Couper la musique':'Mettre la musique');B.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.500" cy="16" r="2.500"/>'+(v?'':'<path d="M3.500 3.500l17 17"/>')+'</svg>';B.style.opacity=v?1:.6;document.querySelectorAll('[data-mus]').forEach(x=>x.textContent=v?'Couper la musique':'Mettre la musique')};
// Chaque tour se superpose à la fin du précédent : la boucle ne s'entend pas
const plan=()=>{while(next<ac.currentTime+20){const s=ac.createBufferSource();s.buffer=buf;s.connect(out);s.start(next);next+=LOOP}};
async function play(){if(!on()||document.hidden)return;try{if(!ac){try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=0;out.connect(ac.destination)}
 ac.resume();if(busy)return;busy=true;if(!buf){const u=new URL('musique.mp3',document.baseURI).href,r=(window.caches&&await caches.match(u).catch(()=>0))||await fetch(u);if(!r.ok)throw 0;buf=await ac.decodeAudioData(await r.arrayBuffer())}
 if(!next){next=ac.currentTime+.05;plan();tm=setInterval(()=>{if(ac.state==='running')plan()},4000)}busy=false;if(on())fade(VOL,3)}catch(e){busy=false}}
const fade=(v,t)=>{const n=ac.currentTime;out.gain.cancelScheduledValues(n);out.gain.setValueAtTime(out.gain.value,n);out.gain.linearRampToValueAtTime(v,n+t)};
const stop=t=>{if(!ac)return;fade(0,t);setTimeout(()=>{if(!on()||document.hidden)ac.suspend()},t*1000+80)};
const flip=()=>{set(!on());paint();on()?play():stop(.6)};
B.onclick=e=>{e.stopPropagation();flip()};
const first=e=>{if(e.target.closest&&e.target.closest('#zik,[data-mus]'))return;if(!ac||ac.state!=='running')play()};
for(const n of['click','pointerup'])document.addEventListener(n,first,true);document.addEventListener('touchend',first,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(ac)ac.suspend()}else if(ac&&on())play()});
document.addEventListener('click',e=>{if(e.target.closest('[data-mus]'))flip()});
window.__mus=()=>({s:ac&&ac.state,g:out&&out.gain.value,b:!!buf,next});
const at=document.querySelector('[data-musat]');if(at)at.prepend(B);paint()})();
