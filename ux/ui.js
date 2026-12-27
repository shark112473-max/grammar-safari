(()=>{
'use strict';
const key='safari.effects', html=document.documentElement;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
let pref='on';
try{pref=localStorage.getItem(key)==='off'?'off':'on'}catch{}
function apply(){
 const active=pref==='on'&&!reduce.matches;
 html.dataset.motion=active?'on':'off';
 const sw=document.getElementById('effects');
 if(sw){
  sw.setAttribute('aria-pressed',String(active));
  sw.title=reduce.matches?'В системе включено уменьшение движения':active?'Выключить анимации':'Включить анимации'
 }
 return active
}
apply();
reduce.addEventListener?.('change',apply);
addEventListener('storage',e=>{if(e.key===key){pref=e.newValue==='off'?'off':'on';apply()}});
addEventListener('pageshow',()=>{try{pref=localStorage.getItem(key)==='off'?'off':'on'}catch{}apply()});
let tid;
document.addEventListener('DOMContentLoaded',()=>{
 apply();
 document.getElementById('effects')?.addEventListener('click',()=>{
  if(!reduce.matches){
   pref=pref==='on'?'off':'on';
   try{localStorage.setItem(key,pref)}catch{}
  }
  const enabled=apply(),message=document.getElementById('statusFx');
  if(message){
   message.textContent=reduce.matches?'В системе включено уменьшение движения':enabled?'Анимации включены':'Анимации выключены';
   clearTimeout(tid);tid=setTimeout(()=>message.textContent='',2600)
  }
 });
 let last=0;
 const flags='.filmWin, #task .summary,.vResults,.vFinish,.gwin,.endCard,.finishBox,.wx-win,.gg-win,.finalScore,.congrats,.results .medal';
 const zones=document.querySelector('#trail,#vocabApp,#main,#app,main');
 if(!zones||!window.MutationObserver||!Element.prototype.animate)return;
 const success=node=>node.nodeType===1&&(node.matches(flags)?node:node.querySelector(flags));
 new MutationObserver(list=>{
  if(html.dataset.motion!=='on'||Date.now()-last<1600)return;
  for(const entry of list)for(const newNode of entry.addedNodes){
   const el=success(newNode);
   if(!el||!el.isConnected||el.closest('[hidden]'))continue;
   const box=el.getBoundingClientRect();
   if(box.width===0||box.top>innerHeight||box.bottom<0)continue;
   last=Date.now();
   const colors=['#ffc63d','#5ddbc2','#ff7b5b','#68a7ff'];
   for(let i=0;i<16;i++){
    const dot=document.createElement('i');
    dot.className='sfSpark';dot.setAttribute('aria-hidden','true');
    Object.assign(dot.style,{left:Math.min(innerWidth-16,box.x+box.width*(i%2?.81:.19))+'px',top:Math.max(100,box.top+55)+'px',backgroundColor:colors[(i+Math.floor(i/4))%4],borderRadius:i%3===0?'50%':'2px'});
    document.body.append(dot);
    const d=(i%2?1:-1)*(20+Math.random()*65),h=40+Math.random()*62;
    const a=dot.animate([{opacity:0},{opacity:1,transform:'translate('+d*.55+'px,-'+h+'px) rotate(135deg)',offset:.42},{opacity:0,transform:'translate('+d+'px,28px) rotate(310deg)'}],{duration:570+i*18,delay:i*8,easing:'ease-out'});
    a.onfinish=a.oncancel=()=>dot.remove()
   }
   return
  }
 }).observe(zones,{childList:true,subtree:true})
});
})();
