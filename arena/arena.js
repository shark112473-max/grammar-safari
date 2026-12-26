(()=>{
'use strict';
const $=s=>document.getElementById(s), main=$('main'),params=new URLSearchParams(location.search);
const ids='fleet club crossword hangman wordsearch cipher maze memory domino sort anagram ladder streams penalty express gravity editor island suspects workshop podium lagoon studio constellations snowlotto sack frost icebridge'.split(' ');
const topics={simple:'Present Simple',continuous:'Present Continuous',mixed:'Обычно или сейчас?',be:'Am, is, are',past:'Past Simple',perfect:'Present Perfect',future:'Future Simple',comparative:'Сравнительная степень',superlative:'Превосходная степень',degrees:'Сравнение вместе',demonstratives:'This, that, these, those',articles:'Артикли',number:'Один или несколько?',place:'Предлоги места',time:'Предлоги времени',motion:'Предлоги движения',there:'There is / There are',have:'Have got / Has got',l1:'I am / You are',l2:'He is / She is / It is',l3:'We are / They are'};
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const pic=i=>'<span class="pic" aria-hidden="true" style="background-image:url(../bank/'+(1+Math.floor(i/16))+'.webp);background-position:'+i%4*100/3+'% '+(Math.floor(i%16/4)*100/3)+'%"></span>';
const cover=id=>{const i=ids.indexOf(id);if(i>=24){const n=[7,2,10,8][i-24];return '<span class="art glacier" aria-hidden="true" style="--image:url(../winter/'+(i===27?'story':'snow')+'.webp);--x:'+n%4*100/3+'%;--y:'+Math.floor(n/4)*100/3+'%"></span>'}return '<span class="art" aria-hidden="true" style="--image:url('+(i<12?'expedition':'grammar')+'.webp);--x:'+i%4*100/3+'%;--y:'+Math.floor(i%12/4)*50+'%"></span>'};
let lastSector=null;
let gameId=params.get('game'),topic=params.get('topic'),mode=params.get('mode'),config=games.get(gameId),room=location.hash,net=null,ctx,state,record,waiting=false,ready=false,me=0,netText='Подключение…',pending=0;
const online=/^#(teacher|student)\./.test(room),host=room.startsWith('#teacher.');
const deck=id=>games.get(id);
const page=(id,t='',m='')=>'?game='+id+(t?'&topic='+t:'')+(m?'&mode='+m:'');
const usable=(g,t)=>g?.topics?.includes(t)?t:g?.topics?.[0]||'simple';
function title(t){document.title=t+' • Grammar Safari'}
function tile(g){
 return '<a class="tile" href="'+page(g.id)+'">'+cover(g.id)+'<div><h3>'+esc(g.name)+'</h3><p>'+esc(g.desc)+'</p></div></a>'
}
const sections=[['star','Для старта',ids.slice(0,4)],['words','Слова и картинки',ids.slice(4,12)],['grammar','Грамматика в игре',ids.slice(12,24)],['winter','Рождество и Новый год',ids.slice(24)]];
function directory(){
 title('Игротека');const mainIds=ids.filter(i=>games.has(i));
 main.innerHTML='<div class="topline"><div><div class="tag">Grammar Safari · '+mainIds.length+' игр</div><h1>Игротека</h1></div><div class="lede">Выбери игру. Играй сам или создай комнату для двоих.</div></div><nav id="genres">'+[['all','Все игры'],['words','Слова'],['grammar','Грамматика'],['winter','Зимние'],['pair','Для двоих']].map(([key,l])=>'<button data-genre="'+key+'" class="'+(key==='all'?'active':'')+'">'+l+'</button>').join('')+'</nav><div id="catalog"></div>';
 catalog('all')
}
function catalog(filter){
 const txt=filter==='winter'?'<p class="pairHelp"><a href="../winter/vocab.html">Выбрать слова и играть →</a> · <a href="../winter/hunt.html">Детективы и зимняя грамматика →</a></p>':filter==='pair'?'<p class="pairHelp">Все игры поддерживают два устройства. Выбери игру, создай комнату и отправь ученику его ссылку.</p>':'';
 $('catalog').innerHTML=txt+sections.map(([key,h,list])=>{
 const cards=list.map(deck).filter(g=>g&&(filter==='all'||filter==='pair'||g.group===filter||(filter==='words'&&g.group==='special')));
 return !cards.length?'':(key!=='star'||filter==='grammar'?'<h2>'+h+'</h2>':'')+'<section class="grid '+key+'">'+cards.map(tile).join('')+'</section>'
 }).join('');
}
function choices(g,t){return !g.topics?.length?'':'<label class="picker">Тема<select id="chooseTopic">'+g.topics.map(k=>'<option value="'+k+'" '+(k===t?'selected':'')+'>'+esc(topics[k]||k)+'</option>').join('')+'</select></label>'}
function setup(){
 topic=usable(config,topic);title(config.name);
 main.innerHTML='<section class="setup">'+cover(gameId)+'<div><div class="tag">Игротека · '+(config.group==='winter'?'<a href="../winter/">Рождество и Новый год</a>':config.group==='grammar'?'грамматика':config.group==='words'?'слова':'приключения')+'</div><h1>'+esc(config.name)+'</h1><p class="intro">'+esc(config.desc)+'</p>'+choices(config,topic)+'<label class="picker">Таймер для одного<select id="timerChoice"><option value="0">Без таймера</option>'+[1,2,3,5,10].map(n=>'<option value="'+n*60+'">'+n+' мин</option>').join('')+'</select></label><div class="playModes"><button class="primary" data-start="solo">Играть одному</button><button data-start="shared">На одном экране</button><button class="online" data-start="teacher">Создать комнату</button></div><p class="explain">Для игры с двух устройств учитель создаёт комнату. Ученик получает свою ссылку и делает первый ход. Оставьте обе вкладки открытыми.</p><p class="mini">Для связи используется PeerJS. Для рейтинга используется игровой псевдоним.</p></div></section>';
}
function context(seed){
 let x=seed;
 const rnd=n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return Math.floor(x/4294967296*n)};
 return {rnd,shuffle:items=>{const a=items.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},bank,topic,esc,pic,duo:mode!=='solo',shared:mode==='shared',me};
}
const number=()=>crypto.getRandomValues(new Uint32Array(1))[0];

let buzzer,endsAt=0;
function roundTitle(){return config.name+(config.topics?.length?' · '+topics[topic]:'')+(endsAt?' · '+(+params.get('seconds')/60)+' мин':'')}
function shiftGame(n){
 if(online&&!host){toast('Игру переключает учитель.');return}
 if(!state.done&&record.log.length&&!confirm('Перейти к другой игре? Этот раунд закончится без записи нового результата.'))return;
 const id=ids[(ids.indexOf(gameId)+n+ids.length)%ids.length],t=usable(deck(id),topic);
 if(online){gameId=id;topic=t;restart();history.replaceState(null,'',page(gameId,topic)+room)}
 else navigate(page(id,t,mode));
}
function timeLeft(){
 if(!endsAt||state.done)return;
 const left=Math.max(0,Math.ceil((endsAt-Date.now())/1000)),node=$('seconds');
 if(node)node.textContent='⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 if(left===0){state.done=true;state.result='Время вышло. Твой результат • '+state.score[0];render()}
}
function start(seed=number()){
 config=deck(gameId);topic=usable(config,topic);record={id:gameId,topic,seed,log:[]};ctx=context(seed);state=config.make(ctx);title(config.name);
 if(buzzer)clearInterval(buzzer);endsAt=0;
 const limit=+params.get('seconds');
 if(mode==='solo'&&[60,120,180,300,600].includes(limit)){endsAt=Date.now()+limit*1000;buzzer=setInterval(timeLeft,300)}
 globalThis.SafariPlayer?.start(roundTitle(),{
 prev:()=>shiftGame(-1),next:()=>shiftGame(1),nextLabel:'Следующая игра',prevLabel:'Предыдущая игра',
 read:()=>main.querySelector('.stage [data-say]')?.dataset.say||main.querySelector('.stage h2,.stage h3,.stage .task')?.innerText||config.desc
 });
}
function sufficient(a){
 if(typeof a!=='string'||a.length>95||state.done)return false;
 const markup=config.view(state,{...ctx,me:state.turn});
 return Array.from(markup.matchAll(/<button\b[^>]*\bdata-a="([^"]*)"[^>]*>/g)).some(([m,v])=>v===esc(a)&&!m.includes(' disabled'));
}
function act(a){
 if(!sufficient(a))return false;
 config.act(state,a,ctx);record.log.push(a);return true
}
function importRound(r,force=false){
 if(!r||!games.has(r.id)||!Number.isInteger(r.seed)||r.seed<0||r.seed>4294967295||!Array.isArray(r.log)||r.log.length>6000||usable(deck(r.id),r.topic)!==r.topic)return false;
 if(force||!record||record.seed!==r.seed||r.id!==record.id||record.topic!==r.topic){
 gameId=r.id;topic=r.topic;start(r.seed);
 }
 if(r.log.length<record.log.length)return false;
 for(let i=record.log.length;i<r.log.length;i++)if(!act(r.log[i]))return false;
 return true
}
function remember(){
 if(host&&net&&record)try{sessionStorage.setItem('gs.v3.'+net.tag,JSON.stringify(record))}catch{}
}
function push(){remember();if(net&&ready)net.send({kind:'round',r:record})}
function receive(msg){
 if(!msg||!net)return;
 if(host){
 if(msg.kind==='sync')push();
 if(msg.kind==='act'){
 if(!state||record.seed!==msg.seed||msg.i!==record.log.length||state.turn!==0||!act(msg.a)){push();return}
 push();render()
 }
 }else if(msg.kind==='round'){
 if(importRound(msg.r)){waiting=false;clearTimeout(pending);render()}
 }
}
function status(text,ok){
 netText=text;ready=ok;
 if($('status')){$('status').textContent=netText;$('status').classList.toggle('connected',ready)}
 if($('linkStatus'))$('linkStatus').textContent=text;
 if(!ok){waiting=false;clearTimeout(pending)}
 if(state)render();else if(!host)lobby()
}
function handoff(){
 return '<div class="wire"><span id="status" class="'+(ready?'connected':'')+'">'+esc(netText)+'</span><div>'+(host?'<button data-share>Ссылки</button><button data-switch>Сменить игру</button>':'')+(!ready?'<button data-connect>Переподключиться</button>':'')+'</div></div>'
}
function lobby(){main.innerHTML=handoff()+'<section class="waiting">'+cover(config.id)+'<div><span class="tag">Вход ученика</span><h2>'+esc(config.name)+'</h2><p>Учителю нужно открыть свою ссылку и оставить вкладку открытой. Когда он подключится, игра начнётся здесь.</p><a class="btn" href="'+page(config.id,usable(config,topic),'shared')+'">На одном экране</a></div></section>'}
function info(label,url,id){return '<label>'+label+'<div class="urlbox"><input readonly id="'+id+'" value="'+esc(url)+'"><button class="'+(id==='pupil'?'primary':'')+'" data-copy="'+id+'">Скопировать</button></div></label>'}
function share(){
 if(!net||!host)return;
 const path=location.origin+location.pathname+page(gameId,topic);
 $('invite').innerHTML='<div class="tag">Комната на двоих</div><h2>'+esc(config.name)+'</h2><p>Оставь эту вкладку открытой. Отправь ученику первую ссылку. По второй можно вернуться к роли учителя.</p>'+info('Ссылка ученика',path+net.student,'pupil')+info('Ссылка учителя',path+room,'mentor')+'<div id="linkStatus">'+esc(netText)+'</div><p id="ack" role="status"></p>';
 if(!$('share').open)$('share').showModal()
}
function switchGame(){
 $('invite').innerHTML='<h2>Сменить игру</h2><p>Обе ссылки останутся прежними. Начнётся новый раунд для двоих.</p><label class="picker">Игра<select id="roundGame">'+ids.filter(i=>games.has(i)).map(id=>'<option value="'+id+'" '+(gameId===id?'selected':'')+'>'+esc(deck(id).name)+'</option>').join('')+'</select></label><div id="newTopic">'+choices(config,topic)+'</div><button data-change class="primary">Начать раунд</button>';
 $('roundGame').onchange=()=>{const g=deck($('roundGame').value);$('newTopic').innerHTML=choices(g,usable(g,topic))};
 $('share').showModal()
}
function restart(){
 if(!online||host){start();waiting=false;push();render()}
}
function header(){
 const live=online?handoff():'';
 const person=mode==='solo'?['Ты','Капитан']:['Ученик','Учитель'];
 const score=(n)=>'<span class="score '+(state.turn===n&&!state.done?'current':'')+'">'+person[n]+' <b>'+state.score[n]+'</b></span>';
 const current=state.done?'Финиш':mode==='solo'?'':waiting?'Отправляем ход…':online&&!ready?'Ждём второго игрока':online&&me===state.turn?'Твой ход':state.turn===0?'Ход ученика':'Ход учителя';
 return live+'<div class="scoreRow"><div class="gameTitle">'+cover(gameId)+'<div><h1>'+esc(config.name)+'</h1><p>'+(config.topics?.length?esc(topics[topic])+' · ':'')+(online?(host?'Ты играешь за учителя':'Ты играешь за ученика'):mode==='solo'?'Один игрок':'Игра вдвоём')+'</p></div></div><div class="scores">'+score(0)+(ctx.duo||gameId==='fleet'?score(1):'')+'</div><b class="turn" role="status">'+current+'</b></div>'
}
function render(){
 if(!state)return;
 if(ctx.shared)ctx.me=state.turn;
 if(state.done){if(buzzer)clearInterval(buzzer);if(!host)globalThis.SafariPlayer?.finish(roundTitle(),state.score[0],0)}
 const frozen=state.done||online&&(!ready||waiting||me!==state.turn);
 const controls=(!online||host)?'<button data-again class="'+(state.done?'primary':'')+'">'+(state.done?'Ещё раунд':'Начать заново')+'</button>':'';
 const result=state.done?'<div class="finish" role="status"><strong>'+esc(state.result||'Раунд завершён!')+'</strong> '+controls+'</div>':'';
 main.innerHTML=header()+(endsAt&&!state.done?'<b id="seconds" style="font-size:1.28rem;color:#ffd782"></b>':'')+result+'<section class="stage" data-game="'+gameId+'">'+config.view(state,ctx)+'</section><footer>'+(!state.done?controls:'')+'<a href="'+page(gameId,topic)+'">Режимы игры</a><a href="./">Выбрать игру</a></footer>';
 if(endsAt&&!state.done)timeLeft();if(gameId==='club'&&state.sector!==lastSector){lastSector=state.sector;main.querySelector('.wheel')?.classList.add('spinning')}
 if(frozen)main.querySelectorAll('.stage button[data-a]').forEach(b=>b.disabled=true);
}
function toast(text){$('toast').hidden=false;$('toast').textContent=text;setTimeout(()=>$('toast').hidden=true,2400)}
function say(t){if(globalThis.SafariPlayer)return globalThis.SafariPlayer.say(t);if(!window.speechSynthesis){toast('Устройство не поддерживает озвучку.');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.81;speechSynthesis.speak(u)}
function navigate(path){location.assign(path)}
window.addEventListener('hashchange',()=>{if(location.hash!==room)location.reload()});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset;
 if(d.genre){document.querySelectorAll('[data-genre]').forEach(x=>x.classList.toggle('active',x===b));catalog(d.genre)}
 else if(d.start){const t=usable(config,$('chooseTopic')?.value);navigate(page(gameId,t,d.start==='teacher'?'':d.start)+(d.start==='teacher'?Net.invite():d.start==='solo'&&+$('timerChoice').value?'&seconds='+$('timerChoice').value:''))}
 else if('say'in d)say(d.say);
 else if('copy'in d){
 const el=$(d.copy);el.select();
 try{await navigator.clipboard.writeText(el.value);$('ack').textContent=(d.copy==='pupil'?'Ссылка ученика':'Ссылка учителя')+' скопирована'}catch{$('ack').textContent='Ссылка выделена. Скопируй её вручную.'}
 }
 else if('share'in d)share();
 else if('switch'in d&&host)switchGame();
 else if('connect'in d)net?.reconnect();
 else if('change'in d&&host){gameId=$('roundGame').value;topic=usable(deck(gameId),$('chooseTopic')?.value);$('share').close();restart();history.replaceState(null,'',page(gameId,topic)+room)}
 else if('again'in d){
 if(!state.done&&record.log.length){$('invite').innerHTML='<h2>Начать заново?</h2><p>Текущий счёт обнулится.</p><button class="primary" data-reset>Новый раунд</button>';$('share').showModal()}
 else restart()
 }
 else if('reset'in d){$('share').close();restart()}
 else if('a'in d&&state&&!state.done){
 if(online&&(!ready||waiting||me!==state.turn))return;
 if(online&&!host){
 if(!net.send({kind:'act',seed:record.seed,i:record.log.length,a:d.a})){net.reconnect();return}
 waiting=true;clearTimeout(pending);pending=setTimeout(()=>{if(waiting)net.send({kind:'sync'})},2400);
 }else if(act(d.a))push();
 render()
 }
});
async function boot(){
 if(!config){directory();return}
 if(online){
 me=host?1:0;mode='online';topic=usable(config,topic);
 try{
 net=await Net.start(room,receive,status);
 if(host){
 let restored=false;try{const cached=sessionStorage.getItem('gs.v3.'+net.tag);if(cached)restored=importRound(JSON.parse(cached),true)}catch{}
 if(!restored)start();remember();render();share()
 }else lobby()
 }catch{main.innerHTML='<h2>Не удалось открыть комнату</h2><p>Проверь, что ссылка скопирована полностью.</p><a class="btn" href="'+page(gameId)+'">Вернуться к игре</a>'}
 }else if(mode==='solo'||mode==='shared'){start();render()}else setup()
}
window.addEventListener('pagehide',()=>net?.close());
window.addEventListener('pageshow',e=>{if(e.persisted&&online)location.reload()});
boot();
})();
