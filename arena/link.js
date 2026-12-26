'use strict';
// The two roles get different URL fragments. Only the teacher originates rounds.
const Net=(()=>{
 const version=3,random=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))).map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,32);
 const valid=s=>/^[a-f0-9]{32}$/.test(s);
 function invite(){return '#teacher.'+random()+'.'+random()}
 let loader;
 function library(){
  if(window.Peer)return Promise.resolve();
  if(loader)return loader;
  loader=(async()=>{
   for(const base of ['https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js','https://unpkg.com/peerjs@1.5.5/dist/peerjs.min.js']){
    const ok=await new Promise(r=>{const el=document.createElement('script');el.referrerPolicy='no-referrer';el.src=base;
     const stop=setTimeout(()=>{el.remove();r(false)},7500);
     el.onload=()=>{clearTimeout(stop);r(!!window.Peer)};el.onerror=()=>{clearTimeout(stop);r(false)};document.head.append(el)});
    if(ok)return
   }throw Error('offline')
  })().catch(e=>{loader=null;throw e});
  return loader
 }
 async function start(fragment,receive,status){
  const [role,key,pass]=fragment.slice(1).split('.');
  if(!['teacher','student'].includes(role)||!valid(key)||!valid(pass))throw Error('bad_link');
  const host=role==='teacher',id=host?await hash(key):key;
  const name='safari-'+id,localId=random(),opened=Date.now();
  let local=null,conn=null,peer=null,method='',lastAt=0,dead=false,joining=0,other=null,attempts=0,serverReady=false,working=false;
  const active=()=>!!method&&Date.now()-lastAt<31000;
  const describe=(text,ready=false)=>{if(!dead)status(text,ready)};
  function send(data){
   const msg={key:pass,version,from:localId,host,data};
   if(method==='direct'&&conn?.open){try{conn.send(msg);return true}catch{return false}}
   if(method==='tab'&&local){local.postMessage(msg);return true}return false
  }
  function handle(msg,source,channel){
   if(dead||!msg||msg.key!==pass||msg.host!==!host||msg.from===localId||!valid(msg.from)||!msg.data)return;
   if(msg.version!==version){describe('Обновите страницу на двух устройствах.');return}
   if(active()&&(other!==msg.from||source!==method))return;
   if(!active()&&msg.data.kind!=='hello'&&msg.data.kind!=='here')return;
   if(source==='direct')conn=channel;
   const fresh=!active();other=msg.from;lastAt=Date.now();method=source;
   if(fresh)describe((host?'Ученик на связи':'Учитель на связи')+(source==='direct'?' · онлайн':' · соседняя вкладка'),true);
   if(msg.data.kind==='hello'){send({kind:'here'});if(host)receive({kind:'sync'});return}
   if(msg.data.kind==='here'){if(!host)send({kind:'sync'});return}
   if(msg.data.kind==='pulse'){send({kind:'pong'});return}
   if(msg.data.kind!=='pong')receive(msg.data);
  }
  function reset(){
   method='';other=null;lastAt=0;joining=0;
   describe(host?'Ожидаем ученика. Отправьте ему ссылку.':'Восстанавливаем связь с учителем…');
  }
  function attach(c){
   if(dead)return c.close();
   c.on('open',()=>{
    if(!host&&c.open&&!active())c.send({key:pass,version,host,from:localId,data:{kind:'hello'}});
   });
   c.on('data',msg=>handle(msg,'direct',c));
   c.on('close',()=>{if(conn===c&&method==='direct')reset()});
   c.on('error',()=>{if(conn===c&&method==='direct')reset()});
  }
  function join(){
   if(host||dead||active()||!serverReady||!peer?.open||Date.now()-joining<9000)return;
   joining=Date.now();
   try{attach(peer.connect(name,{reliable:true,serialization:'json'}))}catch{}
  }
  async function connect(){
   if(working||dead||active()||peer&&!peer.destroyed&&!peer.disconnected)return;
   working=true;attempts++;
   try{
    await library();if(dead||active())return;
    if(peer)peer.destroy();
    const p=host?new Peer(name,{debug:0}):new Peer({debug:0});peer=p;
    p.on('open',()=>{if(p!==peer||dead)return;serverReady=true;
     if(!active())describe(host?'Комната готова. Ждём ученика.':'Ищем комнату учителя…');join()});
    p.on('connection',c=>{if(!host||p!==peer||active())return c.close();attach(c)});
    p.on('disconnected',()=>{if(p===peer)serverReady=false});
    p.on('error',e=>{
     if(dead||active()||p!==peer)return;
     if(e.type==='unavailable-id')describe('Эта ссылка учителя уже открыта. Оставьте одну вкладку.');
     else if(e.type==='peer-unavailable')describe('Ждём учителя. Оставь вкладку открытой.');
     else describe('Связь прервалась. Пробуем ещё раз…')
    });
   }catch{if(!dead&&!active())describe('Нет связи. Проверьте интернет или выберите один экран.')}
   finally{working=false}
  }
  try{local=new BroadcastChannel(name);local.onmessage=e=>handle(e.data,'tab',null)}catch{}
  function tick(){
   if(dead)return;
   if(method&&!active())reset();
   if(active()){send({kind:'pulse'});return}
   if(!host&&Date.now()-opened>13000&&local) local.postMessage({host,from:localId,version,key:pass,data:{kind:'hello'}});
   if(!peer||peer.destroyed||peer.disconnected)connect();else join();
  }
  const timer=setInterval(tick,3500);
  setTimeout(connect,50);
  return {send,active,student:'#student.'+id+'.'+pass,host,tag:id,close(){dead=true;clearInterval(timer);local?.close();peer?.destroy()},reconnect(){if(conn)conn.close();if(peer)peer.destroy();reset();tick()}}
 }
 return {start,invite};
})();
