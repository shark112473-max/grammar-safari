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
 const txt=filter==='winter'?'<p class="pairHelp"><a href="../winter/extra.html">10 игр Полярной аркады →</a> · <a href="../winter/vocab.html">Выбрать слова и играть →</a> · <a href="../winter/hunt.html">Детективы и зимняя грамматика →</a></p>':filter==='pair'?'<p class="pairHelp">Все игры поддерживают два устройства. Выбери игру, создай комнату и отправь ученику его ссылку.</p>':filter==='all'||filter==='words'?'<p class="pairHelp"><a href="../winter/extra.html">Полярная аркада · 10 новых игр →</a> · <a href="../winter/vocab.html?game=table">103 неправильных глагола →</a></p>':'';
 $('catalog').innerHTML=txt+sections.map(([key,h,list])=>{
 const cards=list.map(deck).filter(g=>g&&(filter==='all'||filter==='pair'||g.group===filter||(filter==='words'&&g.group==='special')));
 return !cards.length?'':(key!=='star'||filter==='grammar'?'<h2>'+h+'</h2>':'')+'<section class="grid '+key+'">'+cards.map(tile).join('')+'</section>'
 }).join('');
}
function choices(g,t){return !g.topics?.length?'':'<label class="picker">Тема<select id="chooseTopic">'+g.topics.map(k=>'<option value="'+k+'" '+(k===t?'selected':'')+'>'+esc(topics[k]||k)+'</option>').join('')+'</select></label>'}
const guides={"be":"I am. He, she, it + is. You, we, they + are. Для вопроса перенеси am, is или are в начало. I am the team captain.","simple":"После he, she, it добавляй к действию -s или -es. В вопросе с does и после does not верни глагол без окончания. Kim draws maps every Tuesday.","continuous":"Для действия сейчас нужны две части. Выбери am, is или are, затем добавь глагол с -ing. Look! The team is dancing.","mixed":"Every week и usually часто говорят о привычке. С now и Look! здесь нужно am, is или are и действие с -ing. We usually read, but now we are running.","past":"Для прошедшего времени добавь -ed или возьми особую форму, например see → saw. После did и did not ставь начальную форму. We found a key yesterday.","perfect":"I, we, you, they + have. He, she, it + has. Затем нужна третья форма, например seen, made, done. Ever спрашивает об опыте. I have just made a paper plane.","future":"После will и will not идёт глагол без окончаний. В вопросе will ставим перед героем. I will carry the blue bag.","articles":"A и an нужны для одного нового предмета. Выбирай по первому звуку. The указывает на уже понятный предмет. Знак Ø означает пропуск артикля. I see a drum. The drum is red.","number":"Чаще всего добавляем -s. После x, ch, sh обычно -es. Есть особые формы, например mouse → mice, child → children. One box, two boxes.","demonstratives":"Один рядом → this, один далеко → that. Несколько рядом → these, несколько далеко → those. These are my boots here.","there":"There is указывает на один предмет или вещество. There are указывает на несколько. Для вопроса начни с Is there или Are there. There are two tents by the lake.","have":"I, you, we, they + have got. He, she, it + has got. Для вопроса перенеси have или has в начало. My sister has got a camera.","comparative":"Чтобы сравнить двух, используй faster than или more careful than. Big → bigger. Good → better. A horse is faster than a snail.","superlative":"Для рекорда в группе обычно нужны the и -est или the most. Good → the best. Big → the biggest. The green tent is the smallest of the three.","degrees":"С than сравниваем двух. В группе выбираем the fastest. Если результаты равны, используй as fast as. The red car is as fast as the blue car.","place":"In значит внутри, on значит на поверхности, under значит под. Behind указывает на место сзади, between на положение между предметами. The scarf is between two bags.","time":"At ставим перед точным временем, on перед днём или датой, in перед месяцем, сезоном или частью дня. Запомни at night. The race starts at ten on Friday.","motion":"Into означает внутрь, out of означает наружу, across ведёт на другую сторону, through ведёт сквозь что-то. Over значит через препятствие сверху. The kite flies over a wall."};
const modes=['Разминка','Обычный','Турнир'];
const difficulty=['easy','normal','hard'].includes(params.get('difficulty'))&&!online?params.get('difficulty'):'normal';
const factor={easy:1,normal:1,hard:2}[difficulty];
const seriesLength=!online&&[1,2,3,5,10,15,20,30,50].includes(+params.get('rounds'))?+params.get('rounds'):1;
let partNo=1,previousPoints=[0,0];
const withTotals=()=>previousPoints.map((n,i)=>n+(state.score[i]||0)*factor);
function setupFields(){
 return '<fieldset class="levels"><legend>Один игрок или общий экран</legend><label>Сложность<select id="diff">'+['easy','normal','hard'].map((a,i)=>'<option value="'+a+'" '+(a===difficulty?'selected':'')+'>'+modes[i]+'</option>').join('')+'</select></label><label>Раундов в серии<select id="series">'+[1,2,3,5,10,15,20,30,50].map(n=>'<option '+(seriesLength===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>На раунд<select id="timerChoice"><option value="0">Без таймера</option>'+[1,2,3,5,10].map(n=>'<option value="'+n*60+'" '+(+params.get('seconds')===n*60?'selected':'')+'>'+n+' мин</option>').join('')+'</select></label><p class="levelNote" id="levelNote"></p></fieldset>'
}
function describeLevel(){
 const d=$('diff').value;
 const strict=d==='hard';
 $('timerChoice').options[0].disabled=strict;
 if(strict&&!+$('timerChoice').value)$('timerChoice').value='180';
 $('levelNote').textContent=d==='easy'?'Есть памятка и подсказки. В части заданий меньше лишних вариантов.':strict?'Игра на время. За каждый балл в копилку идут два. Подсказки отключены.':'Обычные правила игры. Все баллы раундов складываются.';
}
function settings(){return '&difficulty='+difficulty+'&rounds='+seriesLength+(+params.get('seconds')?'&seconds='+Number(params.get('seconds')):'')}
function roundBar(){
 if(online)return '';
 const easy=difficulty==='easy',rule=config.topics?.length?guides[topic]:'';
 const sums=withTotals();
 return '<div class="roundBar"><strong>'+({easy:'Разминка',normal:'Обычный',hard:'Турнир ×2'})[difficulty]+' · Раунд '+partNo+' из '+seriesLength+'</strong><span>За серию · '+sums[0]+(ctx.shared?' / '+sums[1]:'')+'</span></div>'+
 (easy?'<details open class="training"><summary>Подсказка к игре</summary>'+esc(rule||config.desc)+' <br>Нажми на динамик, чтобы услышать слово или фразу.</details>':'');
}
function setup(){
 topic=usable(config,topic);title(config.name);
 main.innerHTML='<section class="setup">'+cover(gameId)+'<div><div class="tag">Игротека · '+(config.group==='winter'?'<a href="../winter/">Рождество и Новый год</a>':config.group==='grammar'?'грамматика':config.group==='words'?'слова':'приключения')+'</div><h1>'+esc(config.name)+'</h1><p class="intro">'+esc(config.desc)+'</p>'+choices(config,topic)+setupFields()+'<div class="playModes"><button class="primary" data-start="solo">Играть одному</button><button data-start="shared">На одном экране</button><button class="online" data-start="teacher">Создать комнату</button></div><p class="explain">Для игры с двух устройств учитель создаёт комнату. Ученик получает свою ссылку и делает первый ход. Оставьте обе вкладки открытыми.</p><p class="mini">В комнате на двух устройствах действуют стандартные правила. Для связи используется PeerJS. Для рейтинга используется игровой псевдоним.</p></div></section>';
if($('diff')?.options){$('diff').onchange=describeLevel;describeLevel()}
}
function context(seed){
 let x=seed;
 const rnd=n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return Math.floor(x/4294967296*n)};
 return {rnd,shuffle:items=>{const a=items.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},bank,topic,esc,pic,difficulty,duo:mode!=='solo',shared:mode==='shared',me};
}
const number=()=>crypto.getRandomValues(new Uint32Array(1))[0];

let buzzer,endsAt=0;
function roundTitle(){return config.name+(mode==='shared'?' · Вдвоём':online?' · Комната':'')+(seriesLength>1?' · Серия '+seriesLength:'')+(difficulty==='normal'?'':difficulty==='easy'?' · Разминка':' · Турнир')+(config.topics?.length?' · '+topics[topic]:'')+(endsAt?' · '+((+params.get('seconds')||180)/60)+' мин':'')}
const drafts=new Map();
let activeKey='',savedLocally=true,shownFor=null,storedTime=0,beganAt=0;
function profileKey(){
 return 'gs.rounds.v4.'+JSON.stringify([globalThis.SafariPlayer?.profileKey?.()||'guest',gameId,topic,mode,settings()]);
}
function duration(){
 return storedTime+Math.max(0,Date.now()-beganAt)
}
function checkpoint(){
 if(online||!activeKey||!record||!state)return;
 const remove=state.done&&partNo===seriesLength;
 if(remove)drafts.delete(activeKey);
 else drafts.set(activeKey,JSON.stringify({record,partNo,previousPoints,endsAt,timeout:!!state.timeout,elapsed:duration()}));
 try{
  if(remove)sessionStorage.removeItem(activeKey);
  else sessionStorage.setItem(activeKey,drafts.get(activeKey));
  savedLocally=true;
 }catch{savedLocally=false}
}
const runPractice=!online&&mode==='solo'&&gameId==='crossword'&&params.get('practice')==='run';
function restore(){
 // A direct practice link opens fresh without overwriting an unfinished regular crossword.
 if(runPractice){start();render();return}
 topic=usable(config,topic);activeKey=profileKey();
 let raw=drafts.get(activeKey);
 if(!raw)try{raw=sessionStorage.getItem(activeKey)}catch{}
 if(raw)try{
  const d=JSON.parse(raw),r=d.record;
  const ok=n=>Number.isSafeInteger(n)&&n>=0;
  if(r.id!==gameId||r.topic!==topic||!ok(r.seed)||!Array.isArray(r.log)||r.log.length>6000||
   !ok(d.partNo)||!d.partNo||d.partNo>seriesLength||!Array.isArray(d.previousPoints)||d.previousPoints.length!==2||
   !d.previousPoints.every(ok)||!ok(d.elapsed)||!ok(d.endsAt))throw Error();
  start(r.seed,false,r.rules!==2);partNo=d.partNo;previousPoints=d.previousPoints;endsAt=d.endsAt;storedTime=d.elapsed;
  for(const a of r.log)if(!act(a))throw Error();
  if(d.timeout)expired();
  if(state.done&&partNo===seriesLength)throw Error();
  render();toast('Продолжаем серию · Раунд '+partNo+' из '+seriesLength);return
 }catch{toast('Не удалось восстановить партию. Начинаем новую.')}
 start();render()
}
function canLeave(){
 if(!state||online||state.done&&partNo===seriesLength||partNo===1&&!record.log.length&&!state.done)return true;
 if(runPractice)return confirm('Выйти из тренировки? По этой ссылке откроется новый кроссворд.');
 return confirm(savedLocally?'Выйти из серии? В этой вкладке можно вернуться с теми же настройками. Таймер не остановится.':'Выйти из серии? Вкладка не может сохранить результат. Прогресс потеряется.')
}
function previous(){
 if(online){if(host)switchGame();else toast('Игру выбирает учитель.');return}
 if(canLeave())navigate(page(gameId,topic)+settings())
}
function labelAgain(){return online?'Новая партия':seriesLength>1?'Новая серия из '+seriesLength:'Сыграть ещё'}
function advance(){
 if(!state?.done||online||partNo>=seriesLength)return;
 previousPoints=withTotals();partNo++;start(number(),true);render();window.scrollTo?.(0,0)
}
function forward(){
 if(!state)return;
 if(state.done){
  if(online&&!host){toast('Новую партию запускает учитель.');return}
  if(partNo<seriesLength)return advance();
  restart();window.scrollTo?.(0,0);return
 }
 const next=main.querySelector('.stage button[data-a="next"]:not(:disabled)');
 if(next){next.click();return}
 if(online&&(waiting||!ready||state.turn!==me)){toast(!ready?'Подключаемся…':'Ждём ход второго игрока.');return}
 const el=main.querySelector('.stage');
 el?.scrollIntoView?.({block:'start'});
 toast(config.desc)
}
function expired(){state.timeout=true;state.done=true;state.result='Время вышло.'}
function resultLine(){
 const sums=withTotals(),who=ctx.duo?['Ученик','Учитель']:['Ты'];
 return who.map((label,i)=>{
  const raw=state.score[i]||0,part=raw*factor;
  return label+' · за раунд '+(factor!==1?raw+' × '+factor+' = ':'')+part+(seriesLength>1?' · за серию '+sums[i]:'')
 }).join('<br>')+(ctx.duo?'<br>В личный рейтинг идёт результат ученика.':'')
}
window.addEventListener('safari-profile-change',()=>{
 if(!online&&state)restore()
});
document.addEventListener('click',e=>{
 if(e.defaultPrevented||!state||online||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0)return;
 const a=e.target.closest('a[href]');
 if(a&&!a.target&&!a.getAttribute('href').startsWith('#')&&!canLeave())e.preventDefault()
});
function timeLeft(){
 if(!endsAt||state.done)return;
 const left=Math.max(0,Math.ceil((endsAt-Date.now())/1000)),node=$('seconds');
 if(node)node.textContent='⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 if(left===0){expired();render()}
}
function start(seed=number(),continuing=false,legacy=false){
 storedTime=continuing?duration():0;beganAt=Date.now();
 if(!continuing){previousPoints=[0,0];partNo=1}
 config=deck(gameId);topic=usable(config,topic);record={id:gameId,topic,seed,log:[],rules:legacy?1:2};ctx=context(seed);ctx.legacy=legacy;
 if(runPractice&&!continuing)ctx.practiceWord='RUN';
 state=config.make(ctx);title(config.name);
 if(buzzer)clearInterval(buzzer);endsAt=0;
 const selected=+params.get('seconds'),limit=difficulty==='hard'&&![60,120,180,300,600].includes(selected)?180:selected;
 if(!online&&[60,120,180,300,600].includes(limit)){endsAt=Date.now()+limit*1000;buzzer=setInterval(timeLeft,300)}
 if(!continuing)globalThis.SafariPlayer?.start(roundTitle(),{
 canSwitchProfile:!online,prev:previous,next:forward,nextLabel:'Как играть',prevLabel:online?'Режим':'К режимам',
 read:readArena
 });
}
// The common speaker reads what the learner sees, never the first button from an old correction.
let crossReplay=null;
function readArena(){
 if(!state)return '';
 if(gameId==='crossword'){
  const i=crossReplay?.round===state?crossReplay.i:state.selected;
  return state.paths[i].w.toLowerCase()
 }
 const local=()=>main.querySelector('.stage [data-say]')?.dataset.say;
 if(state.done)return state.note?.[1]||'Round complete.';
 if(['penalty','gravity','constellations','lagoon'].includes(gameId)){
  const task=state.challenge;
  if(task&&!state.unlocked){
   if(task.kind==='duet')return Array.from(main.querySelectorAll('.gg-duet [data-say]'),b=>b.dataset.say).join(' ');
   if(task.kind==='build')return (task.picks.length?task.picks.map(i=>task.tiles[i]):task.tiles).join(', ');
   if(task.kind==='referee'&&!task.fix)return local()||'';
  }
  const r=ctx.bank[ctx.topic][gameId==='lagoon'?state.id:state.deck[state.q]];
  return state.unlocked?r.q.replace('___',r.a==='∅'?'':r.a):r.q
 }
 if(gameId==='studio'){
  if(state.role==='direct'&&state.target.length<2)return '';
  if(state.role==='write'||state.role==='direct')return state.captions[state.film.length].join('. ');
  return state.script
 }
 if(gameId==='express')return state.picked.length?state.picked.map(i=>state.tiles[i]).join(' '):state.tiles.join(', ');
 if(gameId==='editor')return state.words.join(' ').replace(/ ([.?!,])/g,'$1');
 if(gameId==='icebridge'&&!state.feedback)return state.rounds[state.n].q[1];
 if(gameId==='workshop'){
  const action=main.querySelector('.stage .gg-label span')?.textContent?.match(/[a-z]+(?: [a-z]+)*/i)?.[0];
  return (action?action+'. ':'')+(state.now[state.i]?'Right now.':'Every day.')
 }
 if(gameId==='sort'&&state.orders&&state.pick<0)return state.loaded.map((v,j)=>v.length<3?state.orders[j*3+v.length][1]:'').join(' ').trim()||'Good job.';
 if(gameId==='sort')return (state.list[state.pick]||state.list.filter(w=>!state.loaded.flat().includes(w)).join(', ')).toLowerCase()||'Good job.';
 if(gameId==='memory')return state.voice?.toLowerCase()||(state.face.length?'Find the matching card.':'Turn over a card.');
 if(gameId==='sack'&&state.hidden&&!state.feedback)return 'Which gift is missing?';
 if(gameId==='ladder')return state.path[state.i][0].toLowerCase();
 if(gameId==='wordsearch')return state.set.filter(w=>!state.found.includes(w)).join(', ').toLowerCase();
 if(gameId==='podium')return state.clues.join(' ');
 if(gameId==='streams'){
  const phrases=Array.from(main.querySelectorAll('.stage .gg-lane [data-say]'),b=>b.dataset.say);
  return phrases.join(' ')||'Choose a lane.'
 }
 return local()||({fleet:'Choose a square.',club:'Spin the wheel.'})[gameId]||'Choose a card.'
}
function sufficient(a){
 if(typeof a!=='string'||a.length>95||state.done)return false;
 const markup=config.view(state,{...ctx,me:state.turn});
 return Array.from(markup.matchAll(/<button\b[^>]*\bdata-a="([^"]*)"[^>]*>/g)).some(([m,v])=>v===esc(a)&&!m.includes(' disabled'));
}
function act(a){
 if(!sufficient(a)||difficulty==='hard'&&(['tip','clue','ru','hint'].includes(a)||gameId==='wordsearch'&&/^h[0-9]+$/.test(a)))return false;
 config.act(state,a,ctx);record.log.push(a);return true
}
function importRound(r,force=false){
 if(!r||!games.has(r.id)||!Number.isInteger(r.seed)||r.seed<0||r.seed>4294967295||!Array.isArray(r.log)||r.log.length>6000||usable(deck(r.id),r.topic)!==r.topic)return false;
 if(force||!record||record.seed!==r.seed||r.id!==record.id||record.topic!==r.topic){
 gameId=r.id;topic=r.topic;start(r.seed,false,r.rules!==2);
 }
 if(r.log.length<record.log.length)return false;
 for(let i=record.log.length;i<r.log.length;i++)if(!act(r.log[i]))return false;
 return true
}
function remember(){
 if(host&&net&&record)try{sessionStorage.setItem('gs.v4.'+net.tag,JSON.stringify(record))}catch{}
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
 const firstFinish=state.done&&shownFor!==state;
 if(firstFinish){
  shownFor=state;if(buzzer)clearInterval(buzzer);
  if(!host&&partNo===seriesLength)globalThis.SafariPlayer?.finish(roundTitle(),withTotals()[0],0,Math.round(duration()/1000))
 }
 checkpoint();
 const frozen=state.done||online&&(!ready||waiting||me!==state.turn);
 const more=state.done&&partNo<seriesLength;
 const again=labelAgain();
 const prompt=more?'Раунд '+(partNo+1)+' из '+seriesLength:online&&!host?'Ждём учителя':again;
 const controls=more?'<button data-advance class="primary">'+prompt+' →</button>':(!online||host)?'<button data-again class="'+(state.done?'primary':'')+'">'+(state.done?again:'Начать заново')+'</button>':state.done?'<b>Новую партию запускает учитель.</b>':'';
 const result=state.done?'<div class="finish" role="status" tabindex="-1"><div><strong>'+esc(state.result||'Раунд завершён!')+'</strong><p class="roundTotals">'+resultLine()+'</p></div> '+controls+'</div>':'';
 main.innerHTML=header()+roundBar()+(endsAt&&!state.done?'<b id="seconds" style="font-size:1.28rem;color:#ffd782"></b>':'')+result+'<section class="stage" data-game="'+gameId+'">'+config.view(state,ctx)+'</section><footer>'+controls+'<a href="'+page(gameId,topic)+settings()+'">Режимы игры</a><a href="./index.html">Выбрать игру</a></footer>';
 if(firstFinish){const target=main.querySelector('.finish');target?.focus?.({preventScroll:true});target?.scrollIntoView?.({block:'nearest'})}
 if(endsAt&&!state.done)timeLeft();if(gameId==='club'&&state.sector!==lastSector){lastSector=state.sector;main.querySelector('.wheel')?.classList.add('spinning')}
 if(difficulty==='hard')main.querySelectorAll('.stage button[data-a]').forEach(b=>{if((['tip','clue','ru','hint'].includes(b.dataset.a)||gameId==='wordsearch'&&/^h[0-9]+$/.test(b.dataset.a)))b.hidden=true});
 if(frozen)main.querySelectorAll('.stage button[data-a]').forEach(b=>b.disabled=true);
 const hasNext=main.querySelector('.stage button[data-a="next"]:not(:disabled)');
 globalThis.SafariPlayer?.setNav?.({nextLabel:state.done?prompt:hasNext?'Дальше':frozen?'Ждём ход':'Как играть'});
}
function toast(text){$('toast').hidden=false;$('toast').textContent=text;setTimeout(()=>$('toast').hidden=true,2400)}
function say(t){if(globalThis.SafariPlayer?.say)return globalThis.SafariPlayer.say(t);if(!window.speechSynthesis){toast('Устройство не поддерживает озвучку.');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.81;speechSynthesis.speak(u)}
function navigate(path){location.assign(path)}
window.addEventListener('hashchange',()=>{if(location.hash!==room)location.reload()});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset;
 if(d.genre){document.querySelectorAll('[data-genre]').forEach(x=>x.classList.toggle('active',x===b));catalog(d.genre)}
 else if(d.start){const t=usable(config,$('chooseTopic')?.value);navigate(page(gameId,t,d.start==='teacher'?'':d.start)+(d.start==='teacher'?Net.invite():'&difficulty='+$('diff').value+'&rounds='+$('series').value+(+$('timerChoice').value?'&seconds='+$('timerChoice').value:'')))}
 else if('crossVoice'in d&&gameId==='crossword'&&state){
  const i=Number(d.crossVoice),p=state.paths[i];if(!p)return;
  // Replaying a solved clue must not replace the entry currently being filled.
  if(!online&&!state.done&&i!==state.selected&&p.cells.some(k=>!state.fill[k])){
   if(act('w'+i))render()
  }
  crossReplay={round:state,i};say(p.w.toLowerCase())
 }
 else if('say'in d){
  if(gameId==='crossword')crossReplay=null;
  say(d.say)
 }
 else if('copy'in d){
 const el=$(d.copy);el.select();
 try{await navigator.clipboard.writeText(el.value);$('ack').textContent=(d.copy==='pupil'?'Ссылка ученика':'Ссылка учителя')+' скопирована'}catch{$('ack').textContent='Ссылка выделена. Скопируй её вручную.'}
 }
 else if('share'in d)share();
 else if('switch'in d&&host)switchGame();
 else if('connect'in d)net?.reconnect();
 else if('change'in d&&host){gameId=$('roundGame').value;topic=usable(deck(gameId),$('chooseTopic')?.value);$('share').close();restart();history.replaceState(null,'',page(gameId,topic)+room)}
 else if('advance'in d)advance();
 else if('again'in d){
 if(!state.done&&(partNo>1||record.log.length)){$('invite').innerHTML='<h2>Начать заново?</h2><p>Счёт всей серии обнулится.</p><button class="primary" data-reset>Сбросить серию</button>';$('share').showModal()}
 else{restart();window.scrollTo?.(0,0)}
 }
 else if('reset'in d){$('share').close();restart()}
 else if('a'in d&&state&&!state.done){
 if(online&&(!ready||waiting||me!==state.turn))return;
 if(online&&!host){
 if(!net.send({kind:'act',seed:record.seed,i:record.log.length,a:d.a})){net.reconnect();return}
 waiting=true;clearTimeout(pending);pending=setTimeout(()=>{if(waiting)net.send({kind:'sync'})},2400);
 }else if(act(d.a)){
  if(gameId==='crossword'){
   crossReplay=null;
   if(/^[wz]\d+$/.test(d.a)&&!globalThis.SafariPlayer?.isMuted?.()){
    const z=d.a[0]==='z'?Number(d.a.slice(1)):null;
    if(z!==null&&!state.paths[state.selected].cells.includes(z)){
     const i=state.paths.findIndex(p=>p.cells.includes(z));
     if(i>=0)crossReplay={round:state,i}
    }
    say(readArena())
   }
  }
  push()
 }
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
 let restored=false;try{const cached=sessionStorage.getItem('gs.v4.'+net.tag);if(cached)restored=importRound(JSON.parse(cached),true)}catch{}
 if(!restored)start();remember();render();share()
 }else lobby()
 }catch{main.innerHTML='<h2>Не удалось открыть комнату</h2><p>Проверь, что ссылка скопирована полностью.</p><a class="btn" href="'+page(gameId)+'">Вернуться к игре</a>'}
 }else if(mode==='solo'||mode==='shared'){restore()}else setup()
}
window.addEventListener('pagehide',()=>net?.close());
window.addEventListener('pageshow',e=>{if(e.persisted&&state)location.reload()});
boot();
})();
