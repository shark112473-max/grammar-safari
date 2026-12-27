(function(){
'use strict';
const W=window.SnowWords,{list,levels,positions,captions,themes}=W;
const $=id=>document.getElementById(id);
const root=$('vRoot'),params=new URLSearchParams(location.search);
const range=n=>Array.from({length:n},(_,i)=>i);
const pick=(arr,i)=>arr[(i%arr.length+arr.length)%arr.length];
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function shuffle(seq,draw=Math.random){
 const arr=seq.slice();
 for(let i=arr.length-1;i>0;i--){let j=Math.floor(draw()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
 return arr
}
const pic=(i,isScene=false)=>'<span class="vPic" aria-hidden="true" style="--sprite:url('+(isScene?'story':'snow')+'.webp);--px:'+i%4*100/3+'%;--py:'+Math.floor(i/4)*100/3+'%"></span>';
const voiceIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8M18 5q7 7 0 14"/></svg>';
const btn=(a,t,c='',off=false,extra='')=>'<button type="button" class="vBtn '+c+'" data-do="'+a+'" '+(off?'disabled':'')+' '+extra+'>'+t+'</button>';
const say=(t,label='')=>'<button class="vSpeak" data-say="'+t+'" aria-label="Послушать по-английски">'+voiceIcon+label+'</button>';
const wordImage=w=>'<span class="vIllustration" aria-hidden="true">'+W.picture(w)+'</span>';
const sayForms=w=>w.forms?w.forms.map((_,i)=>W.voice(w,i)).join(', '):W.voice(w);
const verbList=list.filter(w=>w.forms).sort((a,b)=>a.en.localeCompare(b.en,'en'));
const coreVerbs=[
 ['Старт','be have do go come make get take give see'],
 ['Мой день','eat drink sleep wake run swim ride drive fly fall'],
 ['В школе','read write speak say tell hear know think learn understand'],
 ['В городе','buy sell pay cost spend bring send meet leave find'],
 ['События','sing begin break forget choose grow draw throw catch blow'],
 ['Люди и игры','sit stand wear feel keep hold win lose hide teach'],
 ['За дело','put cut shut let hit hurt set spread build feed']
].map(([label,seq])=>[label,seq.split(' ').map(en=>verbList.find(w=>w.en===en))]);
function useCore(i){
 const deck=i===0?coreVerbs.flatMap(d=>d[1]):coreVerbs[i-1]?.[1];
 if(!deck?.length)return;
 irregular=true;query='';only=true;
 filters={level:new Set(levels),pos:new Set(['verb']),theme:new Set(themes)};
 chosen=new Set(deck.map(w=>w.id));exclude=new Set(verbList.filter(w=>!chosen.has(w.id)).map(w=>w.id));
 wordsPage()
}
function coreMenu(){
 const on=deck=>deck.length===chosen.size&&deck.every(w=>chosen.has(w.id));
 const buttons=[['Все 70',coreVerbs.flatMap(d=>d[1])],...coreVerbs].map(([label,deck],i)=>{
  const active=on(deck);
  return btn('core:'+i,(i?i+'. ':'')+label,active?'prime':'clear',false,'aria-pressed="'+active+'"')
 });
 return '<div class="vSets"><h3>70 основных глаголов</h3><p>Выбери все 70 или один набор из 10. Убери лишние слова галочками и нажми <b>В игры</b>.</p><div class="vPresets">'+buttons.join('')+'</div></div>'
}
const groupKey={level:levels,pos:positions,theme:themes};
const labels={level:'Уровни',pos:'Части речи',theme:'Темы'};
const games={
 flash:['Открытки','Вспомни перевод и переверни открытку.',1],
 pairs:['Секретные пары','Найди пару каждому слову. Начни с любой стороны.',2],
 listen:['Голос за окном','Услышь слово и выбери перевод.',10],
 letters:['Снежные буквы','Составь слово из букв. Можно и с клавиатуры.',9],
 verbs:['Три формы','Верни пропавшую форму неправильного глагола.',8],
 context:['Письма из зимы','Восстанови фразы. Найди пропавшее слово по переводу.',0],
 cross:['Кроссворд','Впиши слова по подсказкам. Играй на время или без спешки.',4]
};
let counter=0;
function announce(text){$('vAlert').hidden=false;$('vAlert').textContent=text;clearTimeout(counter);counter=setTimeout(()=>$('vAlert').hidden=true,3200)}
function speak(t){
 if(window.SafariPlayer?.say){window.SafariPlayer.say(t);return}
 try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.8;speechSynthesis.speak(u)}
 catch{announce('Озвучка недоступна на этом устройстве.')}
}
function url(game,seed){
 const u=new URL(location.href);u.search='';u.hash='';
 u.searchParams.set('set',game&&state?.custom?state.custom:W.token());
 if(game)u.searchParams.set('game',game);
 if(seed!==undefined)u.searchParams.set('seed',seed);
 u.searchParams.set('time',time);u.searchParams.set('count',count);u.searchParams.set('difficulty',difficulty);u.searchParams.set('rounds',game&&state?.custom?1:rounds);
 // Later rounds use a stable shuffle weighted by prior exposure. Restore that history, never the player's results.
 if(game&&state?.prior.length){
  u.searchParams.set('prior',state.prior.join('.'));
  u.searchParams.set('rounds',1)
 }
 return u.href
}
function replace(game,seed){try{history.replaceState(null,'',url(game,seed))}catch{}}
function share(game,seed){
 if(!W.selected().length){announce('Сначала отметь слова.');return}
 $('linkV').value=url(game,seed);
 $('shareCount').textContent='Выбрано слов · '+(state?.custom?state.pool.length:W.selected().length)+'. '+(game&&games[game]?'Откроется игра '+games[game][0]+'. В ссылке сохранён именно этот раунд.':'Ученик сможет выбрать одну из игр.')+' '+(time?'Таймер · '+fmt(time):'Без таймера.');
 $('copyNote').textContent='Ссылка содержит только настройки задания.';
 $('shareV').showModal();$('linkV').select()
}
function resetScroll(){window.scrollTo({top:0,behavior:'instant'})}
let chosen=new Set(W.selected().map(w=>w.id)),exclude=new Set(),filters={},irregular=false,query='',only=false;
const difficulties={easy:'Легко',normal:'Обычно',hard:'Сложно'};
const roundChoices=[1,2,3,5],amounts=[6,10,16,24,36,48,72,0],asOptions=seq=>seq.map(n=>[n,n||'Весь набор']);
let difficulty=Object.hasOwn(difficulties,params.get('difficulty'))?params.get('difficulty'):'normal';
let rounds=roundChoices.includes(+params.get('rounds'))?+params.get('rounds'):1;
let time=[60,120,180,300,600,900].includes(+params.get('time'))?+params.get('time'):0;
let count=params.has('count')&&amounts.includes(+params.get('count'))?+params.get('count'):10;
function extraUrl(){
 const u=new URL('extra.html',location.href);u.search=new URL(url('menu')).search;u.searchParams.delete('game');return u.href
}
function refreshExtras(){
 for(const link of root.querySelectorAll('[data-extra]'))link.href=extraUrl()
}
function setupGroups(){
 const words=W.selected();
 irregular=!!words.length&&words.every(w=>!!w.forms);
 for(const key of Object.keys(groupKey)){
  filters[key]=new Set(words.length?words.map(w=>w[key]):key==='level'?[]:groupKey[key]);
 }
 exclude=new Set(list.filter(w=>match(w)&&!chosen.has(w.id)).map(w=>w.id))
}
function match(w){
 return filters.level.has(w.level)&&filters.pos.has(w.pos)&&filters.theme.has(w.theme)&&(!irregular||!!w.forms)
}
function visible(){
 const q=query.toLowerCase().trim().replaceAll('ё','е');
 return list.filter(w=>match(w)&&(!only||chosen.has(w.id))&&(!q||(w.en+' '+w.ru+' '+(w.forms||[]).join(' ')).toLowerCase().replaceAll('ё','е').includes(q)))
}
function save(){
 W.save([...chosen]);replace('');refreshExtras();
 if($('vCount')){
  $('vCount').textContent=chosen.size;
  $('vStatus').textContent=W.stored()?'Выбор сохранён в этом браузере':'Набор открыт на этой странице';
  for(let b of root.querySelectorAll('[data-do="games"],[data-do="share"]'))b.disabled=!chosen.size
 }
}
function check(k,t,value,yes,cls=''){
 return '<label class="vCheck '+cls+'"><input type="checkbox" data-vk="'+k+'" value="'+value+'" '+(yes?'checked':'')+'><span>'+t+'</span></label>'
}
function drawFilter(){
 const el=$('vGroups');
 el.innerHTML=Object.entries(groupKey).map(([k,arr])=>'<section><div class="vRow"><b>'+labels[k]+'</b>'+btn('toggle:'+k,filters[k].size===arr.length?'Снять все':'Все','asLink')+'</div><div class="vOpts">'+arr.map((value,i)=>check(k,captions[value]||value,i,filters[k].has(value))).join('')+'</div></section>').join('')+'<section>'+check('irreg','Только неправильные глаголы',0,irregular,'vIrregular')+'</section>';
}
function allVerbs(){
 irregular=true;query='';only=false;
 filters={level:new Set(levels),pos:new Set(['verb']),theme:new Set(themes)};
 exclude.clear();chosen=new Set(verbList.map(w=>w.id));wordsPage()
}
function verbTable(words){
 const row=w=>'<tr><td><label><input type="checkbox" data-vk="item" value="'+w.id+'" '+(chosen.has(w.id)?'checked':'')+'>'+wordImage(w)+'<span>'+w.ru+'<small>'+w.level+'</small></span></label></td>'+
  w.forms.map((form,i)=>'<td><button class="vFormSound" type="button" lang="en" data-say="'+W.voice(w,i)+'" aria-label="Слушать '+form+'"><strong>'+form+'</strong><small>/'+w.ipa[i]+'/</small></button></td>').join('')+'<td>'+say(sayForms(w))+'</td></tr>';
 return '<div class="vVerbHead"><h3>Неправильные глаголы</h3>'+btn('play:verbs','Тренировать →','prime',!chosen.size)+'</div><p class="vFine">Нажми на форму, чтобы её услышать. Динамик читает всю строку. В таблице приведены британские формы и произношение.</p>'+
 '<table class="vTable"><thead><tr><th>Значение</th><th>V1 · Infinitive</th><th>V2 · Past Simple</th><th>V3 · Participle</th><th aria-label="Озвучка"></th></tr></thead><tbody>'+words.sort((a,b)=>a.en.localeCompare(b.en,'en')).map(row).join('')+'</tbody></table>'
}
function drawList(){
 if($('vCoreBox'))$('vCoreBox').innerHTML=irregular?coreMenu():'';
 const pool=visible(),vis=pool.filter(w=>chosen.has(w.id));
 $('vShown').textContent='На экране · '+pool.length;
 $('markVisible').disabled=!pool.length;
 $('markVisible').checked=!!pool.length&&pool.length===vis.length;
 $('markVisible').indeterminate=vis.length>0&&vis.length<pool.length;
 if(irregular&&pool.length){$('vList').innerHTML=verbTable(pool);return}
 let cards='';
 for(const theme of themes){
  const words=pool.filter(w=>w.theme===theme);
  if(!words.length)continue;
  cards+='<div class="vTitle"><h3>'+theme+'</h3><span>'+words.filter(w=>chosen.has(w.id)).length+' / '+words.length+'</span></div><div class="vCards">';
  for(const w of words){
   const details=w.forms?'<small>'+w.forms.join(' · ')+'</small>':'';
   cards+='<article class="vWord"><label><input type="checkbox" data-vk="item" value="'+w.id+'" '+(chosen.has(w.id)?'checked':'')+'>'+wordImage(w)+'<span><strong lang="en">'+w.en+'</strong><span class="vRu">'+w.ru+'</span>'+details+'<small>'+w.level+' · '+({noun:'Сущ.',verb:'Глагол',adj:'Прил.'}[w.pos])+'</small></span></label>'+say(sayForms(w))+'</article>'
  }
  cards+='</div>'
 }
 $('vList').innerHTML=cards||'<div class="vEmpty"><h3>Здесь пока нет слов</h3><p>Проверь поиск, уровни, части речи и темы. Можно начать с готового набора.</p>'+btn('level:A1','Взять слова A1','prime')+'</div>'
}
function allLevels(level){
 chosen=new Set(list.filter(w=>level==='all'||w.level===level).map(w=>w.id));exclude.clear();query='';only=false;irregular=false;
 W.save([...chosen]);setupGroups();wordsPage()
}
function recalc(){
 chosen=new Set(list.filter(w=>match(w)&&!exclude.has(w.id)).map(w=>w.id));
 save();drawFilter();drawList()
}
function wordsPage(){
 clear();resetScroll();replace('');
 root.innerHTML='<section class="vHero"><div class="vMicro">'+list.length+' слов · '+levels.join(' / ')+'</div><h1>Зимний словарь</h1><p>Отметь нужные слова. Игры возьмут их из твоего набора.</p><div class="vPresets">'+levels.map(l=>btn('level:'+l,'Только '+l,'clear')).join('')+btn('core:0','Основные 70','prime')+btn('allVerbs','Все '+verbList.length+' глагола','clear')+'</div></section>'+
 '<div class="vToolbar"><div><b>Выбрано · <span id="vCount">'+chosen.size+'</span> из '+list.length+'</b><small id="vStatus"></small></div><div class="vRow">'+'<a class="vMore" data-extra href="'+extraUrl()+'">Ещё 10 игр ↗</a>'+btn('share','Ссылка ученику')+btn('games','В игры →','prime')+'</div></div>'+
 '<div id="vCoreBox"></div><div class="vLayout"><aside class="vSide"><div class="vRow">'+btn('all','Выбрать всё','asLink')+btn('none','Снять всё','asLink')+'</div><div id="vGroups"></div><p class="vFine">Уровни примерные. Меняй группы, а затем убирай отдельные слова галочками.</p></aside><div class="vSheet"><div class="vSearch"><input id="vFind" type="search" aria-label="Найти слово" placeholder="Слово, перевод или форма">'+check('only','Только выбранные',0,only)+'</div><div class="vRow vAll"><label class="vCheck"><input id="markVisible" type="checkbox" data-vk="visible"><span>Все на экране</span></label><span id="vShown"></span></div><div id="vList"></div></div></div>';
 $('vFind').value=query;save();drawFilter();drawList()
}
function mark(id,yes){
 if(yes){chosen.add(id);exclude.delete(id)}else{chosen.delete(id);exclude.add(id)}
}
root.addEventListener('change',ev=>{
 const el=ev.target,k=el.dataset.vk;
 if(['vTime','vAmount','vDifficulty','vRounds'].includes(el.id)){
  if(el.id==='vTime')time=+el.value;
  if(el.id==='vAmount')count=+el.value;
  if(el.id==='vDifficulty')difficulty=el.value;
  if(el.id==='vRounds')rounds=+el.value;
  if(state&&!state.started){
   pregame(state.mode,state.seed,state.custom?state.source:null);
   $('vBefore').open=true;$(el.id).focus({preventScroll:true})
  }else{replace('menu');refreshExtras()}
  return
 }
 if(!k)return;
 if(k==='only'){only=el.checked;drawList();return}
 if(k==='irreg'){
  irregular=el.checked;
  if(irregular){
   if(!filters.level.size)filters.level=new Set(levels);filters.pos=new Set(['verb']);
   if(!filters.theme.size)filters.theme=new Set(themes);
  }else filters.pos=new Set(positions);
  recalc();return
 }
 if(k==='item'||k==='visible'){
  if(k==='item')mark(+el.value,el.checked);else visible().forEach(w=>mark(w.id,el.checked));
  save();drawList();if(k==='item'&&!only)root.querySelector('[data-vk="item"][value="'+el.value+'"]')?.focus({preventScroll:true});return
 }
 if(k==='pos')irregular=false;
 const value=groupKey[k][+el.value];
 if(el.checked)filters[k].add(value);else filters[k].delete(value);
 recalc()
});
root.addEventListener('input',ev=>{if(ev.target.id==='vFind'){query=ev.target.value;drawList()}});
function fmt(seconds){return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')}
function opts(a,now){return a.map(([val,text])=>'<option value="'+val+'" '+(val===now?'selected':'')+'>'+text+'</option>').join('')}
function blocked(mode){
 const pool=W.selected();
 if(!pool.length)return 'Сначала выбери слова.';
 if(mode==='verbs'&&!pool.some(w=>w.forms))return 'Добавь неправильные глаголы.';
 if(mode==='cross'&&!canCross(pool))return 'Нужны два слова с общей буквой.';
 if((mode==='listen'||mode==='pairs'||mode==='context')&&pool.length<2)return 'Нужны хотя бы два слова.';
 return ''
}
function settings(){return '<div class="vOptions"><label>Сложность <select id="vDifficulty">'+opts(Object.entries(difficulties),difficulty)+'</select></label><label>Слов за раунд <select id="vAmount">'+opts(asOptions(amounts),count)+'</select></label><label>Раундов <select id="vRounds">'+opts(asOptions(roundChoices),rounds)+'</select></label><label>Время на раунд <select id="vTime">'+opts([[0,'Без таймера'],[60,'1 минута'],[120,'2 минуты'],[180,'3 минуты'],[300,'5 минут'],[600,'10 минут'],[900,'15 минут']],time)+'</select></label><span>За первый верный ответ даётся 1 балл. Сложность меняет подсказки и число вариантов. В кроссворде до 12 слов. В игре с глаголами только неправильные.</span></div>'}
function gamesPage(){
 clear();resetScroll();replace('menu');
 const selection=W.selected(),setLevels=levels.filter(l=>selection.some(w=>w.level===l)).join(' · ');
 root.innerHTML='<div class="vTop"><div><div class="vMicro">Слов в наборе · '+selection.length+(setLevels?' &nbsp; '+setLevels:'')+'</div><h1>Игры со словами</h1></div><div class="vRow">'+btn('words','← Изменить слова')+btn('share','Ссылка ученику','prime',!chosen.size)+'</div></div>'+
 settings() +
 '<div class="vGames">'+Object.entries(games).map(([id,[name,desc,n]])=>{
  const why=blocked(id);
  return '<button class="vGame" data-do="'+(why?id==='verbs'?'allVerbs':'words':'play:'+id)+'">'+pic(n,true)+'<span><strong>'+name+'</strong><span>'+desc+'</span><b>'+(why?why+' →':'Играть →')+'</b></span></button>'
 }).join('')+'<a class="vGame" data-extra href="'+extraUrl()+'">'+pic(5,true)+'<span><strong>Ещё 10 игр</strong><span>Те же слова, новые задания и испытания.</span><b>Открыть →</b></span></a></div><p class="vFine">У каждого нового раунда свой порядок слов. Чтобы дать ученику именно эти задания, открой игру и скопируй ссылку на раунд до старта.</p>'
}
const letters=w=>w.en.toUpperCase().replace(/[^A-Z]/g,'');
const key=(x,y)=>x+','+y;
function canCross(pool){
 const seen=new Set;
 for(const w of pool){
  const str=letters(w);
  if([...str].some(ch=>seen.has(ch)))return true;
  for(const ch of str)seen.add(ch)
 }
 return false
}
// Connected crossword. A letter can belong to one across and one down entry.
// Parallel neighbours and unmatched touching endpoints are prohibited.
function crossLayout(words,limit,draw){
 const pool=shuffle(words,draw).map(w=>({w,str:letters(w)})),cells=new Map(),placed=[];
 const size=Math.max(14,...pool.map(it=>it.str.length));
 const first=pool.find(it=>pool.some(other=>other!==it&&[...it.str].some(ch=>other.str.includes(ch))));
 if(!first)return null;
 let minX=0,maxX=0,minY=0,maxY=0;
 function add(it,x,y,d){
  const {w,str}=it,dx=1-d,dy=d,loc=[];
  for(let i=0;i<str.length;i++){
   let xx=x+i*dx,yy=y+i*dy,k=key(xx,yy),val=cells.get(k);
   if(!val){val={x:xx,y:yy,ch:str[i],k,dirs:[],items:[]};cells.set(k,val)}
   val.dirs.push(d);val.items.push(placed.length);loc.push(k);
   minX=Math.min(minX,xx);minY=Math.min(minY,yy);
   maxX=Math.max(maxX,xx);maxY=Math.max(maxY,yy)
  }
  placed.push({w,str,x,y,d,loc});
  pool.splice(pool.indexOf(it),1)
 }
 function candidate(it,x,y,d){
  let dx=1-d,dy=d,len=it.str.length;
  const width=Math.max(maxX,x+(len-1)*dx)-Math.min(minX,x)+1,height=Math.max(maxY,y+(len-1)*dy)-Math.min(minY,y)+1;
  if(width>size||height>size||cells.has(key(x-dx,y-dy))||cells.has(key(x+dx*len,y+dy*len)))return null;
  let crossings=0;
  for(let i=0;i<len;i++){
   const xx=x+i*dx,yy=y+i*dy,cell=cells.get(key(xx,yy));
   if(cell){
    if(cell.ch!==it.str[i]||cell.dirs.includes(d))return null;
    crossings++
   }else if(cells.has(key(xx+dy,yy+dx))||cells.has(key(xx-dy,yy-dx)))return null
  }
  return {it,x,y,d,cost:width*height*.25+Math.max(width,height)-crossings*18+draw()*7}
 }
 add(first,0,0,0);
 while(placed.length<limit&&pool.length){
  let best=null,checked=0;
  for(const it of pool){
   for(const c of cells.values()){
    if(c.dirs.length>1)continue;
    const d=1-c.dirs[0];
    for(let i=it.str.indexOf(c.ch);i>=0;i=it.str.indexOf(c.ch,i+1)){
     const cand=candidate(it,c.x-i*(1-d),c.y-i*d,d);
     if(cand&&(!best||cand.cost<best.cost))best=cand
    }
   }
   if(++checked>20&&best)break
  }
  if(!best)break;
  add(best.it,best.x,best.y,best.d)
 }
 let index=0;
 for(const w of placed.slice().sort((a,b)=>a.y-b.y||a.x-b.x)){
  const c=cells.get(w.loc[0]);if(!c.num)c.num=++index;w.num=c.num
 }
 return {cells,placed,minX,minY,width:maxX-minX+1,height:maxY-minY+1}
}
let state=null,interval=0;
function clear(){
 clearInterval(interval);state=null;
 window.SafariPlayer?.hide?.();
 try{window.speechSynthesis?.cancel()}catch{}
}
function newSeries(max){
 return {index:1,max,score:0,total:0,elapsed:0,seen:new Map(),missed:new Map(),history:[]}
}
function linkedRound(){
 const parts=params.get('prior')?.split('.');
 if(!parts||parts.length>4)return null;
 const series=newSeries(1);
 for(const mask of parts){
  const ids=W.decode(mask);
  if(!ids)return null;
  series.history.push(mask);
  for(const id of ids)series.seen.set(id,1+(series.seen.get(id)||0))
 }
 return series
}
function pregame(mode,seed,subset=null,series=null){
 const why=blocked(mode);
 if(why){wordsPage();announce(why);return}
 clear();resetScroll();
 if(seed===undefined)seed=Math.floor(Math.random()*4294967296);
 const draw=rng(seed),[name,desc,n]=games[mode];
 const source=(subset||W.selected()).filter(w=>mode!=='verbs'||w.forms).sort((a,b)=>a.id-b.id);
 const prior=Array.isArray(series?.history)?series.history.slice():[];
 
 let nmax=count||source.length;
 let deck=shuffle(source,draw);
 if(series)deck.sort((a,b)=>(series.seen.get(a.id)||0)-(series.seen.get(b.id)||0));
 let pool=deck.slice(0,nmax);
 const s={mode,seed,name,draw,prior,series:series||newSeries(subset?1:rounds),custom:subset?W.encode(source.map(w=>w.id)):null,source,pool,correct:new Set(),failed:new Set(),done:new Set(),i:0,round:0,retry:false,elapsed:0};
 if(mode==='cross'){
  s.board=crossLayout(series?deck:source,Math.min(nmax,12),draw);
  s.pool=s.board.placed.map(it=>it.w);
  s.filled=new Map();s.locks=new Set();s.at=0
 }
 s.series.title??=[s.name,difficulties[difficulty],s.series.max>1?s.series.max+' × '+(mode==='cross'?'до '+Math.min(nmax,12):s.pool.length):s.pool.length+' слов',time?time/60+' мин на раунд':'Без таймера'].join(' · ');
 s.ranking=s.series.title;
 s.series.history.push(W.encode(s.pool.map(w=>w.id)));
 state=s;
 for(const w of s.pool)s.series.seen.set(w.id,1+(s.series.seen.get(w.id)||0));
 replace(mode,seed);
 const help={context:'Прочитай предложение с пропуском. Подбери английское слово по русскому переводу. В конце проверь фразу на слух.',cross:'Нажми на подсказку или клетку. Вводи буквы кнопками или с клавиатуры. Слова из нескольких частей пиши слитно. За слово с первой попытки без подсказки даётся 1 балл.',listen:'Нажми на динамик. Если нет звука, раскрой слово. Выбери его перевод.',verbs:'Нужны три формы глагола. Выбери пропущенную форму. В конце можно повторить трудные слова.',letters:'Выбери буквы по порядку. Нажми на стрелку стирания, чтобы исправить последнюю букву.',flash:'Вспомни перевод. Переверни открытку и честно отметь, удалось ли тебе вспомнить слово.',pairs:'Нажми на английское слово и перевод. После верного ответа пара загорается. За ошибку пара вернётся в конце игры.'};
 root.innerHTML='<div class="vReady">'+pic(n,true)+'<div><div class="vMicro">Слов · '+s.pool.length+' · '+difficulties[difficulty]+' · Раунд '+s.series.index+' / '+s.series.max+' · '+(time?'Время · '+fmt(time):'Без таймера')+'</div><h1>'+name+'</h1><p>'+help[mode]+'</p><p class="vFine">'+(mode==='cross'?'Можно послушать слово. Подсказка открывает букву.':mode==='flash'?'Самооценка. В рейтинг не входит.':'По 1 баллу за слово с первой попытки без подсказки. Ошибки вернутся на повтор.')+'</p><div class="vRow">'+btn('begin','Начать →','prime')+btn('roundlink','Ссылка на раунд')+'</div><div class="vRow">'+btn('games','← В игры','asLink')+btn('new','Другой раунд ↻','asLink')+'</div><details id="vBefore"><summary>Настроить сложность и раунды</summary>'+settings()+'</details></div></div>'
}
function begin(){
 const s=state;if(!s||s.started)return;
 s.started=Date.now();s.deadline=time?s.started+time*1000:0;
 if(s.mode==='cross')setCross(0);
 else if(s.mode==='pairs')newPairs();
 else prepare();

 window.SafariPlayer?.start(s.ranking,{
  prev:()=>{if(s!==state)return;if(!s.over&&s.mode==='cross')return moveCross(-1);navigate('games')},
  next:()=>{if(s!==state)return;if(s.over)return navigate(s.series.index<s.series.max?'continue':'new');navigate(s.mode==='cross'?'forward':'next')},
  prevLabel:'К играм',nextLabel:'Дальше',
  read:()=>{
   if(s.over)return s.mode==='flash'?'Self check.':'Round complete.';
   if(s.mode==='flash'&&difficulty==='hard'&&!s.turned)return 'Try to remember the word.';
   if(s.mode==='cross')return W.voice(s.pool[s.i]);
   if(s.mode==='pairs')return W.voice(s.a??s.left.find(w=>!s.matched.has(w.id))??s.left[0]);
   if(s.ok!==null)return s.w.sample;
   if(s.mode==='context')return s.w.cloze.replace('*',' blank ');
   if(s.mode==='verbs')return s.w.forms.map((word,i)=>hideVerb(s,i)?'blank':W.voice(s.w,i)).join(', ');
   return W.voice(s.w)
  }
 });
 function tick(){
  if(!state||state!==s||s.over)return;
  s.elapsed=Math.floor((Date.now()-s.started)/1000);
  if(s.deadline&&Date.now()>=s.deadline){finish(true);return}
  if($('vClock')){$('vClock').textContent=fmt(time?time-s.elapsed:s.elapsed);$('vClock').classList.toggle('low',!!time&&time-s.elapsed<=15)}
 }
 interval=setInterval(tick,250);drawGame()
}
function status(s){
 const total=s.retry?s.again.length:s.pool.length,n=s.retry?s.i+(s.mode==='pairs'?s.matched.size:Number(s.ok!==null)):s.done.size;
 return '<div class="vHeads"><div><div class="vMicro">'+((s.retry?'Повтор слов':s.name)+' · Раунд '+s.series.index+' / '+s.series.max)+'</div><b>Готово · '+n+' из '+total+'</b></div><div class="vRow"><span class="vPoints">★ '+(s.series.score+s.correct.size)+'</span><span class="vTimer">'+(time?'Осталось':'Время')+' <b id="vClock">'+fmt(time?time-s.elapsed:s.elapsed)+'</b></span></div></div><div class="vTrack"><span style="width:'+n*100/total+'%"></span></div>'
}
function canAdvance(s){
 return s.mode==='pairs'?s.matched.size===s.left.length:s.ok!==null
}
function nextLabel(s){
 if(s.mode==='cross')return s.done.has(s.pool[s.i].id)?'Дальше':'Пропустить';
 if(!canAdvance(s))return 'Дальше';
 const end=s.i+(s.mode==='pairs'?s.left.length:1)>=(s.retry?s.again:s.pool).length;
 return !end?'Дальше':!s.retry&&s.failed.size?'К повтору':s.series.index<s.series.max?'Итог раунда':'Итоги'
}
function drawGame(){
 const s=state;if(!s||s.over)return;
 const scroll=s.mode==='cross'?(root.querySelector?.('.vClues')?.scrollTop||0):0;
 window.SafariPlayer?.setNav?.({prevLabel:s.mode==='cross'?'Назад':'К играм',nextLabel:nextLabel(s)});
 root.innerHTML=status(s)+'<section class="vPlay">'+(s.mode==='cross'?drawCross(s):s.mode==='pairs'?drawPairs(s):drawSolo(s))+'</section><div class="vRow vBottom">'+btn('games','← К выбору игр','asLink')+btn('roundlink','Ссылка на раунд','asLink')+(s.mode==='cross'?btn('submit','Завершить раунд →','asLink',!s.done.size):'')+'</div>';
 if(s.mode==='cross'){
  const pane=root.querySelector?.('.vClues'),active=pane?.querySelector?.('.active');
  if(pane&&active){
   pane.scrollTop=scroll;
   const box=pane.getBoundingClientRect(),at=active.getBoundingClientRect();
   if(at.top<box.top)pane.scrollTop-=box.top-at.top+3;
   else if(at.bottom>box.bottom)pane.scrollTop+=at.bottom-box.bottom+3
  }
 }
}
function record(w,ok){
 const s=state;
 if(!ok)s.failed.add(w.id);
 else{
  if(!s.failed.has(w.id))s.correct.add(w.id);
  s.done.add(w.id)
 }
}
function next(){
 const s=state;
 if(s.mode==='pairs')s.i+=s.left.length;
 else s.i++;
 if(s.i>=(s.retry?s.again:s.pool).length){
  if(s.retry||!s.failed.size)return finish(false);
  s.retry=true;s.again=shuffle(s.pool.filter(w=>s.failed.has(w.id)),s.draw);
  s.i=0
 }
 if(s.mode==='pairs')newPairs();else prepare();
 drawGame()
}
function finish(timeout){
 const s=state;if(!s||s.over)return;
 clearInterval(interval);s.over=true;
 s.elapsed=Math.max(1,Math.round((Date.now()-s.started)/1000));
 const series=s.series;series.elapsed=(series.elapsed||0)+(timeout?time:s.elapsed);
 series.score+=s.correct.size;series.total+=s.pool.length;
 for(const w of s.pool)if(!s.correct.has(w.id))series.missed.set(w.id,w);
 const total=series.total,correct=series.score;
 const missed=[...series.missed.values()];
 window.SafariPlayer?.setNav?.({prevLabel:'К играм',nextLabel:series.index<series.max?'Раунд '+(series.index+1):'Новая серия'});
 if(series.index<series.max){
  root.innerHTML='<div class="vResult"><div class="vMicro">'+s.name+' · Раунд '+series.index+' / '+series.max+'</div><h1>'+(timeout?'Время вышло!':'Раунд завершён')+'</h1><h2>За раунд · '+s.correct.size+' из '+s.pool.length+'</h2><p>Сумма баллов · '+correct+' из '+total+'</p><div class="vRow">'+btn('continue','Следующий раунд →','prime')+btn('games','К выбору игр')+'</div></div>';
  resetScroll();return
 }
 if(s.mode!=='flash')window.SafariPlayer?.finish(s.ranking,correct,total,series.elapsed);
 const more=pick(Object.keys(games).filter(k=>!blocked(k)),Object.keys(games).filter(k=>!blocked(k)).indexOf(s.mode)+1);
 root.innerHTML='<div class="vResult"><div class="vMicro">'+s.name+' · '+difficulties[difficulty]+' · Раундов '+series.max+' · '+fmt(series.elapsed)+'</div><h1>'+(timeout?'Время вышло!':correct===total?'Все слова собраны!':'Раунд завершён')+'</h1><h2>'+correct+' из '+total+(s.mode==='flash'?' · самооценка, без рейтинга':' с первой попытки без подсказки')+'</h2><p>'+(missed.length?'Слова для повторения можно прослушать ниже.':'Отличная работа! Попробуй другую игру с этими же словами.')+'</p><div class="vRow">'+(missed.length?btn('errors','Повторить трудные','prime'):'')+btn('new','Новая серия',missed.length?'':'prime')+btn('play:'+more,'Следующая игра →')+btn('games','Все игры')+'</div></div>'+
 (missed.length?'<div class="vReview">'+missed.map(w=>'<article>'+wordImage(w)+'<div><b>'+w.en+'</b><span>'+w.ru+'</span>'+(w.forms?'<small>'+w.forms.join(' · ')+'</small>':'')+'</div>'+say(sayForms(w))+'</article>').join('')+'</div>':'');
 resetScroll()
}
function prepare(){
 const s=state,w=(s.retry?s.again:s.pool)[s.i];s.w=w;s.ok=null;s.turned=false;s.reveal=false;s.answer='';
 if(s.mode==='letters'){
  const word=letters(w);
  const decoys=difficulty==='hard'?shuffle([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(c=>!word.includes(c)),s.draw).slice(0,2):[];
  s.pieces=shuffle([...word,...decoys],s.draw);s.picked=[];s.goal=word.length;
  if(s.pieces.join('')===letters(w))s.pieces.push(s.pieces.shift())
 }
 if(s.mode==='listen'||s.mode==='context'){
  let other=shuffle(s.source.filter(t=>t!==w),s.draw);
  if(s.mode==='context')other.sort((l,r)=>Number(r.pos===w.pos)-Number(l.pos===w.pos));
  s.options=shuffle([w,...other.slice(0,difficulty==='easy'?1:difficulty==='hard'?5:3)],s.draw)
 }
 if(s.mode==='verbs'){
  s.missing=difficulty==='hard'?(s.i+s.seed)%3:s.retry?1+Math.floor(s.draw()*2):1+(s.i+s.seed)%2;
  const correct=w.forms[s.missing];
  const choices=new Set([correct]);
  for(const v of shuffle(s.source,s.draw))if(choices.size<(difficulty==='easy'?2:difficulty==='hard'?6:4))choices.add(v.forms[s.missing]);
  if(choices.size<2)for(const str of w.forms)choices.add(str);
  if(choices.size<2)choices.add(w.en==='read'?'reading':w.en+'s');
  s.options=shuffle([...choices],s.draw)
 }
}
function soloAnswer(val){
 const s=state,w=s.w;
 if(s.ok!==null)return;
 s.ok=val;
 record(w,val);s.done.add(w.id);
 drawGame()
}
function hideVerb(s,i){
 return i===s.missing||s.w.forms[i]===s.w.forms[s.missing]
}
function drawSolo(s){
 const w=s.w;
 const countHere=s.retry?s.again.length:s.pool.length;
 let head='<div class="vMicro">'+(s.i+1)+' / '+countHere+'</div>';
 const image=wordImage(w);
 if(s.ok!==null){
  const text=w.forms&&s.mode==='verbs'?w.forms.join(' · '):w.en;
  const attempt=!s.ok&&s.mode==='letters'?'<p>Твой ответ · '+s.picked.map(i=>s.pieces[i]).join('')+'</p>':'';
  return '<div class="vSolo">'+head+image+'<div class="vMessage '+(s.ok?'ok':'wrong')+'" role="status">'+(s.ok?(s.reveal?'Верно с текстом · без балла':'✓ Верно!'):'Запомни ответ')+'</div>'+attempt+'<h2 lang="en">'+text+'</h2><p>'+w.ru+'</p><div class="vExample"><span lang="en">'+w.sample+'</span>'+say(w.sample,'Фраза')+'</div><div class="vRow">'+say(s.mode==='verbs'?sayForms(w):W.voice(w),'Послушать')+btn('next',nextLabel(s)+' →','prime')+'</div></div>'
 }
 let body='';
 if(s.mode==='flash'){
  const reverse=difficulty==='hard';
  body=image+'<h2 lang="'+(reverse?'ru':'en')+'">'+(reverse?w.ru:w.en)+'</h2>'+(reverse&&!s.turned?'':say(W.voice(w),'Послушать'))+
   (difficulty==='easy'?'<p class="vFine">'+w.sample+'</p>':'')+
  (s.turned?'<p class="vAnswer">'+(reverse?w.en:w.ru)+'</p><div class="vRow">'+btn('forgot','Ещё раз')+btn('knew','Помню →','prime')+'</div>':btn('flip','Проверить себя →','prime'))
 }
 if(s.mode==='context'){
  body=(difficulty==='easy'?image:'')+'<div class="vTranslate">Вставь слово со значением <b>'+w.ru+'</b></div><h2 lang="en">'+w.cloze.replace('*','<span class="vBlank">___</span>')+'</h2><div class="vAnswers">'+s.options.map((x,i)=>btn('answer:'+i,x.en)).join('')+'</div>'
 }
 if(s.mode==='listen'){
  body=(difficulty==='easy'?image:'')+'<h2>Что прозвучало?</h2>'+say(W.voice(w),'Послушать')+
  (s.reveal?'<div class="vAnswer">'+w.en+'</div>':btn('reveal','Показать слово без балла','asLink'))+
  '<div class="vAnswers">'+s.options.map((x,i)=>btn('answer:'+i,x.ru)).join('')+'</div>'
 }
 if(s.mode==='verbs'){
  body=(difficulty==='easy'?image:'')+'<h2>'+w.ru+'</h2><div class="vForms">'+w.forms.map((f,i)=>'<div class="'+(i===s.missing?'gap':'')+'"><small>'+['Начальная форма','Past Simple','Причастие V3'][i]+'</small><b>'+(i===s.missing?'?':hideVerb(s,i)?'•••':f)+'</b></div>').join('')+'</div><div class="vAnswers">'+s.options.map((x,i)=>btn('answer:'+i,x)).join('')+'</div>'
 }
 if(s.mode==='letters'){
  let offset=0;
  body='<div class="vPrompt">'+image+'<h2>'+w.ru+'</h2>'+say(W.voice(w))+'</div>'+(difficulty==='easy'?'<p class="vFine">Первая буква · '+letters(w)[0]+'</p>':difficulty==='hard'?'<p class="vFine">Две буквы лишние.</p>':'')+
  '<div class="vSlots">'+w.en.split(' ').map(word=>'<span>'+[...word].map(ch=>{if(!/[a-z]/i.test(ch))return '<b>'+ch+'</b>';let p=s.picked[offset++];return '<b>'+(p===undefined?'·':s.pieces[p])+'</b>'}).join('')+'</span>').join('')+'</div>'+
  '<div class="vKeys">'+s.pieces.map((ch,j)=>btn('letter:'+j,ch,'',s.picked.includes(j)||s.picked.length===s.goal)).join('')+'</div>'+
  '<div class="vRow">'+btn('erase','⌫ Стереть','',!s.picked.length)+btn('check','Проверить →','prime',s.picked.length!==s.goal)+'</div>'
 }
 return '<div class="vSolo">'+head+body+'</div>'
}
function newPairs(){
 const s=state,items=s.retry?s.again:s.pool;
 const block=difficulty==='easy'?3:difficulty==='hard'?6:4;
 s.left=items.slice(s.i,s.i+block);
 if(items.length-s.i===block+1)s.left.pop();
 s.right=shuffle(s.left,s.draw);
 if(s.left.length===1){
  const decoy=s.pool.find(w=>w.id!==s.left[0].id);
  if(decoy)s.right=shuffle([...s.right,decoy],s.draw)
 }
 s.matched=new Set();s.a=null;s.b=null;s.msg=s.left.length===1?'Выбери верный перевод. Один вариант лишний.':'Выбери слово и его перевод.';
 if(s.right.length===s.left.length&&s.right.length>1&&s.right.every((x,j)=>x===s.left[j]))s.right.push(s.right.shift())
}
function matchPair(side,n){
 const s=state;
 const w=(side==='a'?s.left:s.right)[n];if(s.matched.has(w.id))return;
 if(!s.a&&!s.b)s.anchor=side;
 s[side]=s[side]===w?null:w;
 if(s.a&&s.b){
  if(s.a===s.b){
   s.matched.add(s.a.id);record(s.a,true);
   s.msg='✓ '+s.a.en+' · '+s.a.ru
  }else{
   record(s.left.length===1?s.a:s[s.anchor],false);
   s.msg='Это разные слова. Подбери другую пару.'
  }
  s.a=null;s.b=null
 }
 drawGame()
}
function drawPairs(s){
 const col=(side,words)=>'<div>'+words.map((w,j)=>{
  let done=s.matched.has(w.id);
  return '<div class="vPair">'+btn('pair'+side+':'+j,(side==='a'?wordImage(w):'')+(done?'✓ ':'')+(side==='a'?w.en:w.ru),done?'solved':w===s[side]?'active':'',done)+(side==='a'?say(W.voice(w)):'')+'</div>'
 }).join('')+'</div>';
 const ready=s.matched.size===s.left.length;
 return '<div class="vCouples"><h2>Найди пары</h2><div class="vPairGrid">'+col('a',s.left)+col('b',s.right)+'</div><p role="status">'+s.msg+'</p>'+btn('next',nextLabel(s)+' →','prime',!ready)+'</div>'
}
function setCross(index,k){
 const s=state,it=s.board.placed[index];s.i=index;s.crossTap=k??null;
 s.at=k&&it.loc.includes(k)?it.loc.indexOf(k):Math.max(0,it.loc.findIndex(x=>!s.filled.has(x)));
 s.msg='Нажми на клетку или перевод, чтобы услышать слово. На пересечении нажми ещё раз для смены слова.';
 const choices=new Set(it.str.split(''));
 for(const ch of shuffle([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],rng(s.seed+index+1)))if(choices.size<Math.max(difficulty==='easy'?6:difficulty==='hard'?26:9,it.str.length))choices.add(ch);
 s.keys=shuffle([...choices],rng(s.seed+index+731))
}
function moveCross(dir){
 const s=state;
 if(s.done.size===s.pool.length){finish(false);return}
 for(let step=1;step<=s.pool.length;step++){
  let index=(s.i+dir*step+s.pool.length)%s.pool.length;
  if(!s.done.has(s.pool[index].id)){setCross(index);break}
 }
 drawGame()
}
function crossKey(ch){
 const s=state,it=s.board.placed[s.i],loc=it.loc;s.crossTap=null;
 if(s.done.has(it.w.id))return;
 if(ch==='erase'){
  let i=s.at;
  if(!s.filled.has(loc[i])||s.locks.has(loc[i]))i--;
  while(i>=0&&s.locks.has(loc[i]))i--;
  if(i>=0){s.at=i;s.filled.delete(loc[i])}
  drawGame();return
 }
 let k=loc[s.at];
 if(s.locks.has(k)){
  const open=loc.findIndex(x=>!s.locks.has(x)&&!s.filled.has(x));
  if(open<0)return;
  s.at=open;k=loc[open]
 }
 if(ch==='hint'){
  record(it.w,false);ch=s.board.cells.get(k).ch;s.locks.add(k);
  s.msg='Открыта буква '+ch+'. За это слово балл не начисляется.'
 }else s.msg='Клавиша ⌫ стирает букву.';
 s.filled.set(k,ch);
 const notFilled=loc.findIndex((x,n)=>n>s.at&&!s.filled.has(x));
 s.at=notFilled<0?Math.max(0,loc.findIndex(x=>!s.filled.has(x))):notFilled;
 const complete=w=>w.loc.every(c=>s.filled.has(c));
 const correct=w=>w.loc.every(c=>s.filled.get(c)===s.board.cells.get(c).ch);
 if(complete(it)&&!correct(it)){
  record(it.w,false);
  for(const x of it.loc)if(s.filled.get(x)!==s.board.cells.get(x).ch)s.filled.delete(x);
  s.at=loc.findIndex(x=>!s.filled.has(x));s.msg='Проверь пропуски. Верные буквы остались на месте.'
 }
 for(const entry of s.board.placed){
  if(!s.done.has(entry.w.id)&&complete(entry)&&correct(entry)){
   entry.loc.forEach(x=>s.locks.add(x));record(entry.w,true);
   if(entry===it)s.msg='✓ '+it.w.en+' · '+it.w.ru
  }
 }
 if(s.done.size===s.pool.length){finish(false);return}
 drawGame()
}
function drawCross(s){
 const b=s.board,it=b.placed[s.i],solved=s.done.has(it.w.id);
 const num=entry=>entry.num+(entry.d?' ↓':' →');
 const max=Math.max(b.width,b.height,7);
 const matrix='<div class="vMatrix" style="--cols:'+b.width+';--rows:'+b.height+';--max:'+max+'">'+[...b.cells.values()].map(c=>{
  const active=it.loc.includes(c.k),filled=s.filled.get(c.k);
  return '<button class="vCell '+(active?'inLine ':'')+(s.locks.has(c.k)?'fixed ':'')+(c.k===it.loc[s.at]&&!solved?'cursor':'')+'" style="grid-area:'+(c.y-b.minY+1)+'/'+(c.x-b.minX+1)+'" data-do="cell:'+c.k+'" aria-label="Строка '+(c.y-b.minY+1)+', столбец '+(c.x-b.minX+1)+', '+(filled||'пусто')+'">'+(c.num?'<small>'+c.num+'</small>':'')+'<b>'+(filled||'')+'</b></button>'
 }).join('')+'</div>';
 const clues='<div class="vClues">'+b.placed.map((entry,j)=>'<div class="vSpokenClue">'+btn('clue:'+j,(s.done.has(entry.w.id)?'✓ ':'')+num(entry)+' '+entry.w.ru,s.i===j?'active':s.done.has(entry.w.id)?'solved':'')+'<button type="button" class="vSpeak" data-do="crossvoice:'+j+'" aria-label="Послушать слово '+num(entry)+' · '+entry.w.ru+'">'+voiceIcon+'</button></div>').join('')+'</div>';
 const keys='<div class="vKeys">'+s.keys.map(ch=>btn('key:'+ch,ch,'',solved)).join('')+btn('erase','⌫','',solved,'aria-label="Стереть букву"')+'</div>';
 return '<div class="vCross"><div class="vBoard">'+matrix+'</div><div class="vPuzzle"><div class="vMicro">Кроссворд · '+it.w.level+'</div><h2>'+num(it)+' '+it.w.ru+' <small>('+it.w.en.split(' ').map(w=>w.replace(/[^A-Z]/ig,'').length).join(' + ')+')</small></h2>'+keys+'<div class="vRow">'+say(W.voice(it.w),'Слушать')+btn('hint','Буква','',solved)+btn('forward',solved?'Дальше →':'Пропустить →','prime')+'</div><p role="status">'+s.msg+'</p>'+clues+'</div></div>'
}
function navigate(action){
 const [verb,arg]=action.split(':'),s=state,n=Number(arg);
 if(verb==='share'){share('menu');return}
 if(verb==='roundlink'&&s){share(s.mode,s.seed);return}
 if(verb==='close'){$('shareV').close();return}
 if(verb==='copy'){
  $('linkV').select();
  try{
   navigator.clipboard.writeText($('linkV').value).then(()=>$('copyNote').textContent='Ссылка скопирована.').catch(()=>$('copyNote').textContent='Скопируй выделенную ссылку вручную.')
  }catch{$('copyNote').textContent='Скопируй выделенную ссылку вручную.'}
  return
 }
 if(verb==='core'){useCore(n);return}
 if(verb==='allVerbs'){allVerbs();return}
 if(verb==='words'){wordsPage();return}
 if(verb==='games'){
  if(s?.started&&(!s.over||s.series.index<s.series.max)&&!window.confirm('Выйти из серии? Очки незавершённой серии не сохранятся.'))return;
  gamesPage();return
 }
 if(verb==='level'){allLevels(arg);return}
 if(verb==='all'||verb==='none'){allLevels(verb);return}
 if(verb==='toggle'){
  const group=groupKey[arg];
  if(arg==='pos')irregular=false;
  filters[arg]=new Set(filters[arg].size===group.length?[]:group);recalc();return
 }
 if(verb==='play'&&Object.hasOwn(games,arg)){pregame(arg);return}
 if(!s)return;
 if(verb==='continue'&&s.over&&s.series.index<s.series.max){
  s.series.index++;
  pregame(s.mode,(s.seed+2654435761)>>>0,null,s.series);begin();return
 }
 if(verb==='new'){pregame(s.mode);return}
 if(verb==='begin'){begin();return}
 if(verb==='errors'){
  const missed=[...s.series.missed.values()];
  pregame('flash',undefined,missed);return
 }
 if(!s.started||s.over)return;
 if(s.deadline&&Date.now()>=s.deadline){finish(true);return}
 if(verb==='submit'){
  if(s.mode!=='cross')return;
  if(!s.done.size)return announce('Сначала разгадай хотя бы одно слово. Выйти без результата можно через К выбору игр.');
  if(s.done.size<s.pool.length&&!window.confirm('Осталось слов без ответа · '+(s.pool.length-s.done.size)+'. Завершить раунд сейчас?'))return;
  finish(false);return
 }
 if(s.mode==='cross'){
  if(verb==='forward')return moveCross(1);
  if(verb==='hint'||verb==='erase'||verb==='key')return crossKey(arg||verb);
  if(verb==='clue'||verb==='crossvoice'){
   if(!s.board.placed[n])return;
   if(verb==='clue'||s.i!==n)setCross(n);
   if(verb==='crossvoice'||!window.SafariPlayer?.isMuted?.())speak(W.voice(s.board.placed[n].w))
  }
  if(verb==='cell'){
   const c=s.board.cells.get(arg);if(!c)return;
   let j=c.items.includes(s.i)?s.i:c.items[0];
   if(c.items.length===2&&(s.crossTap===arg||(!c.items.includes(s.i)&&s.done.has(s.pool[j].id))))j=c.items.find(x=>x!==j);
   setCross(j,arg);
   if(!window.SafariPlayer?.isMuted?.())speak(W.voice(s.board.placed[j].w))
  }
  drawGame();return
 }
 if(verb==='next'){
  if(!canAdvance(s))return announce(s.mode==='pairs'?'Сначала соедини все пары.':s.mode==='flash'?'Переверни открытку и оцени свой ответ.':'Сначала ответь на вопрос.');
  next();resetScroll();return
 }
 if(verb==='paira'||verb==='pairb')return matchPair(verb.slice(-1),n);
 if(verb==='flip')s.turned=true;
 if(verb==='reveal'&&s.mode==='listen'&&s.ok===null){s.reveal=true;record(s.w,false)}
 if(verb==='knew'||verb==='forgot')return soloAnswer(verb==='knew');
 if(verb==='answer')return soloAnswer((s.mode==='listen'||s.mode==='context')?s.options[n]===s.w:s.options[n]===s.w.forms[s.missing]);
 if(verb==='letter'&&s.picked.length<s.goal&&!s.picked.includes(n))s.picked.push(n);
 if(verb==='erase')s.picked.pop();
 if(verb==='check'&&s.picked.length===s.goal)return soloAnswer(s.picked.map(i=>s.pieces[i]).join('')===letters(s.w));
 drawGame()
}
$('vocabApp').addEventListener('click',ev=>{
 const b=ev.target.closest('button');
 if(!b||b.disabled)return;
 if(b.dataset.say){speak(b.dataset.say);return}
 if(b.dataset.do)navigate(b.dataset.do)
});
document.addEventListener('keydown',ev=>{
 const s=state;
 if(!s||s.over||!s.started||ev.altKey||ev.metaKey||ev.ctrlKey||ev.repeat||document.querySelector('dialog[open]')||ev.target.closest('input,textarea,select,[contenteditable=true]'))return;
 const ch=ev.key.toUpperCase();
 let action;
 if(s.mode==='cross'){
  if(/^[A-Z]$/.test(ch))action='key:'+ch;
  else if(ch==='BACKSPACE'||ch==='DELETE')action='erase';
  else if(ch==='ARROWRIGHT'){ev.preventDefault();return moveCross(1)}
  else if(ch==='ARROWLEFT'){ev.preventDefault();return moveCross(-1)}
  else if(ch==='ENTER'&&!ev.target.closest('button'))action='forward'
 }else if(s.mode==='letters'&&s.ok===null){
  if(ch==='BACKSPACE'||ch==='DELETE')action='erase';
  else if(ch==='ENTER'&&s.picked.length===s.goal&&!ev.target.closest('button'))action='check';
  else if(/^[A-Z]$/.test(ch)){
   const j=s.pieces.findIndex((c,i)=>!s.picked.includes(i)&&c===ch);
   if(j>=0)action='letter:'+j;
   else announce('Выбери букву из набора.')
  }
 }
 if(action){ev.preventDefault();navigate(action)}
});
setupGroups();
const entry=params.get('game');
if(entry==='core'&&!params.has('set'))useCore(/^[1-7]$/.test(params.get('pack'))?+params.get('pack'):0);
else if(entry==='table'&&!params.has('set'))allVerbs();
else if(entry==='menu')gamesPage();
else if(Object.hasOwn(games,entry))pregame(entry,params.has('seed')&&/^\d{1,10}$/.test(params.get('seed'))?+params.get('seed')>>>0:undefined,null,linkedRound());
else wordsPage();
})();

