(()=>{
'use strict';
const W=window.SnowWords,P=window.SafariPlayer,$=id=>document.getElementById(id);
const root=$('screen'),popup=$('prompt'),params=new URLSearchParams(location.search);
const games={
 thimble:['Снежные шапки','Проследи за словом, когда шапки поменяются местами.',2,2,'Место и память'],
 ice:['Ледокол','Разморозь фрагменты секретной картинки и угадай слово.',5,2,'Узнавание'],
 radar:['Буквенный радар','Отметь начало и конец слова на поле букв.',8,1,'Поиск слов'],
 chain:['Полярное эхо','Запомни сигнал и передай его перевод по порядку.',13,2,'Аудиопамять'],
 train:['Азбучный экспресс','Собери поезд из вагонов в алфавитном порядке.',3,2,'Алфавит'],
 auction:['Контроль посылок','Проверь печати на коробках. Отправляй верные и исправляй подмены.',0,2,'Быстрая проверка'],
 trail:['Следопыт','Доведи лису до нужного флажка, обходя скалы.',4,2,'Лабиринт'],
 fuse:['Фабрика огней','Подключи лампочки со словами к нужной части речи.',11,1,'Грамматика'],
 code:['Код от башни','Поверни диски замка и восстанови пропавшие буквы.',1,1,'Правописание'],
 signal:['Северное бинго','Отмечай слова, пока не загорится целая линия.',15,4,'Словарное лото']
};
const ids=Object.keys(games),levels=['A1','A2','B1','B2'],diffs=['easy','normal','hard'],difficulty=['Легко','Обычно','Сложно'];
const range=n=>Array.from({length:n},(_,i)=>i),pick=(arr,i)=>arr[(arr.length+i%arr.length)%arr.length];
function shuffle(a,rng){
 const b=a.slice();
 for(let i=b.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
 return b
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(id,label,c='',disabled=false,attrs='')=>'<button type="button" class="'+c+'" data-act="'+id+'" '+(disabled?'disabled ':'')+attrs+'>'+label+'</button>';
const picture=(i,s='story')=>'<span class="photo" aria-hidden="true" style="--sheet:url('+s+'.webp);--x:'+i%4*100/3+'%;--y:'+Math.floor(i/4)*100/3+'%"></span>';
const say=(label='Слушать')=>button('say','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>'+label,'voice small');
function art(w){
 return window.frostPicture?.(w)||W.picture?.(w)||(w.pic>=0?picture(w.pic,'snow'):'<span class="pict">'+esc(w.icon||w.en[0].toUpperCase())+'</span>')
}
const getNum=(key,allowed,defaultVal)=>params.has(key)&&allowed.includes(+params.get(key))?+params.get(key):defaultVal;
const validCounts=[...range(48).map(i=>i+3),72,0],times=[0,60,120,180,300,600,900],scores=[1,5,10,20];
let count=getNum('count',validCounts,6),time=getNum('time',times,0),points=getNum('points',scores,10);
let d=diffs.indexOf(params.get('difficulty'));if(d<0)d=1;
let level=[...levels,'all'].includes(params.get('level'))?params.get('level'):'set';
let game=ids.includes(params.get('game'))?params.get('game'):'';
let seed=Number(params.get('seed'))>>>0||newSeed(),run=null,clock=0,note=0,wait=0;
function newSeed(){return 1+Math.floor(Math.random()*2147483646)}
function pool(){
 const words=level==='set'?W.selected():level==='all'?W.list:W.list.filter(w=>w.level===level);
 const en=new Set(),ru=new Set();
 return words.filter(w=>{
  const a=w.en.toLowerCase(),b=w.ru.toLowerCase();
  if(en.has(a)||ru.has(b))return false;
  en.add(a);ru.add(b);return true
 })
}
const title=()=>games[game][0],item=()=>run.questions[run.at],rounds=()=>count||pool().length;
const fmt=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
function announce(text){$('toast').hidden=false;$('toast').textContent=text;clearTimeout(note);note=setTimeout(()=>$('toast').hidden=true,2900)}
function link(to=game){
 const url=new URL(location.href);url.search='';url.hash='';
 const kv={game:to,level,set:W.token(),count,time,points,difficulty:diffs[d],seed};
 for(const [k,v] of Object.entries(kv))if(v!=='')url.searchParams.set(k,v);
 return url.href
}
function replace(){try{history.replaceState(null,'',link())}catch{}}
function top(){window.scrollTo(0,0)}
function share(){
 const url=link(),fallback=()=>{popup.innerHTML='<h2>Ссылка на игру</h2><input readonly value="'+esc(url)+'">'+button('close','Закрыть');popup.showModal();popup.querySelector('input').select()};
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url).then(()=>announce('Ссылка скопирована. Слова и порядок раундов сохранятся.')).catch(fallback);else fallback()
}
const pronounce=w=>W.voice?.(w,0)||w.en;
function sound(text,slow=false){
 if(!text)return;
 if(P?.say)return P.say(text,slow);
 try{speechSynthesis.cancel();const v=new SpeechSynthesisUtterance(text);v.lang='en-GB';v.rate=slow?.68:.85;speechSynthesis.speak(v)}catch{announce('Голос недоступен. Можно играть по тексту.')}
}
function stop(){try{window.speechSynthesis?.cancel()}catch{}}
const levelTitle=()=>level==='set'?'Мой набор':level==='all'?'Все уровни':level;
const label=()=>title()+' · '+levelTitle()+' · '+difficulty[d]+' · '+rounds()+' × '+points+(time?' · '+time/60+' мин':'');
const help={
 thimble:['Две шапки и один обмен.','Три шапки и два обмена.','Четыре шапки и три обмена.'],
 ice:['Три варианта перевода.','Четыре варианта.','Шесть вариантов.'],
 radar:['Ищи слева направо.','Слева направо или сверху вниз.','В любом направлении, даже по диагонали.'],
 chain:['Запомни два слова.','Запомни три слова.','Запомни четыре слова.'],
 train:['Три вагона.','Четыре вагона.','Шесть вагонов.'],
 auction:['Проверь две коробки.','Проверь три коробки.','Проверь четыре коробки.'],
 trail:['Два флажка на поле 4 × 4.','Три флажка на поле 5 × 5.','Четыре флажка на поле 6 × 6.'],
 fuse:['Одна лампочка с переводом.','Две лампочки с переводом.','Три лампочки без перевода.'],
 code:['Скрыта одна буква.','Скрыты две буквы.','Скрыты три буквы.'],
 signal:['Линия из двух клеток.','Линия из трёх клеток.','Линия из четырёх клеток.']
};
const select=(key,text,options,value)=>'<label>'+text+'<select id="a-'+key+'">'+options.map(([k,t])=>'<option value="'+k+'" '+(k===value?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>';
function settings(){
 const deck=pool(),n=deck.length,min=game?games[game][3]:1;
 return '<div class="settings">'+select('level','Откуда брать слова',[['set','Мой набор · '+W.selected().length],...levels.map(x=>[x,'Все слова '+x]),['all','Все уровни']],level)+
 select('difficulty','Сложность',difficulty.map((x,i)=>[i,x]),d)+select('count','Раунды',validCounts.map(i=>[i,i===0?'Все слова':i]),count)+
 select('points','За раунд',scores.map(i=>[i,i+' '+(i===1?'балл':'баллов')]),points)+select('time','Таймер',times.map(i=>[i,i?i/60+' мин':'Без таймера']),time)+'</div>'+
 '<div class="spread"><span class="hint">'+(n?'Слов в игре · '+n+'. ':'')+'<a href="vocab.html">Выбрать слова по одному →</a></span>'+button('share','Скопировать ссылку','small subtle')+'</div>'+
 (n<min?'<p class="feedback warn">Нужно минимум '+min+' '+(['','слово','слова','слова','слова'][min])+'. Открой словарь или выбери целый уровень.</p>':'')
}
function hub(){
 document.title='Полярная аркада · Grammar Safari';replace();
 root.innerHTML='<section class="banner"><div><p class="eyebrow">Снежный город · 10 игр</p><h1>Полярная аркада</h1><p>Проведи лису через лабиринт, расшифруй сигнал или собери поезд. В каждой игре можно использовать свои слова.</p></div><div class="cover">'+picture(8)+'</div></section><section class="setbox">'+settings()+'</section><div class="gallery">'+ids.map((g,i)=>{
  const [name,desc,img,,tag]=games[g];
  return '<a class="tile" href="'+esc(link(g))+'" data-open="'+g+'"><div class="thumb">'+picture(img)+'<b>'+String(i+1).padStart(2,'0')+'</b></div><div class="copy"><small>'+tag+'</small><h2>'+name+'</h2><p>'+desc+'</p><strong>Играть →</strong></div></a>'
 }).join('')+'</div>'
}
function configure(){
 if(!game)return hub();
 replace();document.title=title()+' · Полярная аркада';
 const [name,desc,img,min,tag]=games[game],n=pool().length;
 const full={thimble:2+d,ice:[3,4,6][d],chain:2+d,train:[3,4,6][d],auction:2+d,trail:2+d,fuse:1+d,signal:(2+d)**2}[game]||1;
 const active=n>=full?help[game][d]:'Размер задания уменьшен под твой набор.';
 root.innerHTML='<div class="spread">'+button('home','← Все 10 игр','small subtle')+'<a href="vocab.html">Словарь →</a></div>'+
 '<section class="stage intro">'+picture(img)+'<div class="stack"><small>'+tag+'</small><h1>'+name+'</h1><p>'+desc+' '+active+'</p>'+
 settings()+'<p class="hint">За раунд без ошибок даём '+points+' '+(points===1?'балл':'баллов')+'. '+(points===1?'С подсказкой или ошибкой балл не начисляется.':'С подсказкой или ошибкой получишь '+Math.floor(points/2)+'.')+'</p><div class="spread">'+button('begin','Начать игру →','primary',n<min)+'<b class="gold">До '+rounds()*points+' '+(rounds()*points===1?'балла':'баллов')+'</b></div></div></section>'
}

/* A seed fixes both the sequence of target words and the layout of every board. */
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const neighbours=(pos,n)=>[pos-n,pos+n,pos%n?pos-1:-1,(pos+1)%n?pos+1:-1].filter(i=>i>=0&&i<n*n);
function room(q){
 const n=q.size,walk=[0],seen=new Set(walk);
 while(walk.length){
  const next=neighbours(walk.pop(),n);
  for(const x of next)if(!seen.has(x)&&!q.rocks.includes(x)){seen.add(x);walk.push(x)}
 }
 return [...seen]
}
function build(mode,words,n,initial){
 const rng=()=>((initial=(Math.imul(initial,1664525)+1013904223)>>>0)/4294967296);
 const mix=a=>shuffle(a,rng),random=n=>Math.floor(rng()*n);
 let deck=[];
 return range(n).map(source=>{
  if(!deck.length)deck=mix(words);
  const w=deck.pop(),others=mix(words.filter(x=>x.id!==w.id)),q={source,w,done:false,error:false,tip:false,feedback:'',step:0,sel:[],bad:-1,points:0};
  const cards=k=>mix([w,...others.slice(0,k-1)]);
  if(mode==='thimble'){
   q.cards=cards(2+d);q.phase='study';q.order=range(q.cards.length);
   q.moves=[];
   for(let j=0;j<=d;j++){
    const prev=q.moves[j-1],pair=mix(range(q.cards.length));
    if(prev&&pair.length>2&&prev.includes(pair[0])&&prev.includes(pair[1]))[pair[1],pair[2]]=[pair[2],pair[1]];
    q.moves.push(pair.slice(0,2))
   }
  }
  if(mode==='ice'){q.cards=cards([3,4,6][d]);q.revealed=[];q.cover=mix(range(9))}
  if(mode==='radar'){
   const word=w.en.toUpperCase().replace(/[^A-Z]/g,''),k=Math.max(1,Math.ceil(word.length/7));
   const parts=word.match(new RegExp('.{1,'+k+'}','g'))||[word],n=q.size=Math.max(4+d,parts.length);
   const [dx,dy]=mix([[1,0],[0,1],[1,1],[-1,0],[0,-1],[-1,-1],[-1,1],[1,-1]].slice(0,[1,2,8][d]))[0];
   const start=o=>!o?random(n):random(n-parts.length+1)+(o<0?parts.length-1:0);
   const a=start(dx),b=start(dy);
   q.grid=range(n*n).map(()=>range(k).map(()=>alphabet[random(26)]).join(''));
   q.path=parts.map((p,i)=>{const j=a+i*dx+n*(b+i*dy);q.grid[j]=p;return j});
   q.target=word;
  }
  if(mode==='chain'){
   q.cards=cards([3,5,7][d]);q.track=mix([w,...mix(q.cards.filter(c=>c!==w)).slice(0,d+1)]);
   q.phase='study'
  }
  if(mode==='train'){
   q.cards=cards([3,4,6][d]);q.sorted=q.cards.slice().sort((a,b)=>a.en.localeCompare(b.en,'en',{sensitivity:'base'}));
   if(q.cards.every((x,j)=>x===q.sorted[j]))q.cards.push(q.cards.shift())
  }
  if(mode==='auction'){
   q.cards=cards(2+d);q.tags=q.cards.map(x=>rng()<.5?x:mix(q.cards.filter(y=>x!==y))[0])
  }
  if(mode==='trail'){
   q.cards=cards(2+d);q.pos=0;q.path=[0];q.rocks=[];
   const n=q.size=4+d;
   for(const pos of mix(range(n*n-1).map(i=>i+1))){
    if(q.rocks.length>=n+d)break;
    q.rocks.push(pos);
    if(room(q).length<n*n-q.rocks.length)q.rocks.pop()
   }
   q.flags=mix(room(q).filter(i=>i>=2&&i!==n)).slice(0,q.cards.length)
  }
  if(mode==='fuse')q.cards=cards(d+1);
  if(mode==='code'){
   q.text=w.en.toUpperCase().split('');
   q.hidden=mix(range(q.text.length).filter(i=>/[A-Z]/.test(q.text[i]))).slice(0,d+1).sort((a,b)=>a-b);
   q.discs=q.hidden.map(i=>mix([q.text[i],...mix([...alphabet].filter(x=>x!==q.text[i])).slice(0,d+2)]));
   q.sel=q.discs.map((arr,i)=>arr.findIndex(x=>x!==q.text[q.hidden[i]]));
  }
  if(mode==='signal'){
   q.size=Math.min(2+d,Math.floor(Math.sqrt(words.length)));
   q.cards=cards(q.size*q.size);q.order=[q.cards.indexOf(w),...mix(range(q.cards.length).filter(i=>q.cards[i]!==w))];
  }
  return q
 })
}
const task=()=>{
 const q=item();
 return game==='auction'||game==='fuse'?q.cards[q.step]:game==='signal'?q.cards[q.order[q.step]]:q.w
};
const read=()=>{
 if(!run||run.finished)return '';
 const q=item();
 if(q.done)return q.w.sample||q.w.en;
 if(game==='chain'){
  if(q.phase==='study'||q.tip)return q.track.map(pronounce).join('. ');
  return q.sel.length?q.sel.map(i=>pronounce(q.cards[i])).join('. '):''
 }
 if(game==='train')return q.cards.map(pronounce).join('. ');
 return pronounce(task()||q.w)
};
const score=()=>run.questions.reduce((n,q)=>n+q.points,0);
const pad=(n,items,c='')=>'<div class="grid '+c+'" style="--n:'+n+'">'+items.join('')+'</div>';
const info=(t)=>'<p class="hint">'+t+'</p>';
const word=w=>'<span lang="en">'+esc(w.en)+'</span>';
const picWord=(w,c='')=>'<div class="art '+c+'">'+art(w)+'</div>';
const light=(s,c)=>'<span class="chip '+c+'">'+s+'</span>';
const icon=['◆','●','▲','★'];
const buttons=(q,field,action='pick')=>pad(2,q.cards.map((w,i)=>button(action+':'+i,esc(w[field]),q.bad===i?'wrong':q.tip&&w===q.w?'guide':'',false,field==='en'?'lang="en"':'')),'options');
const categories=['noun','verb','adj'],catNames=['Предмет','Действие','Признак'],catEn=['Noun','Verb','Adjective'];
function gameBoard(q){
 const w=q.w,n=q.size;
 let prompt='',html='',instruction='';
 if(game==='thimble'){
  const study=q.phase==='study',moving=q.phase==='move';
  prompt='Где '+esc(w.ru)+'?';
  instruction=study?'Найди английское слово и запомни его шапку.':moving?'Следи за шапками.':'Нажми на шапку, под которой спрятано слово.';
  html='<div class="cups" style="--n:'+q.cards.length+'">'+q.cards.map((x,j)=>button('pick:'+j,
   '<span class="cap" style="--tint:'+['#e0525d','#4375db','#138b8d','#975bc6'][j]+'"><i></i></span><b>'+(study?word(x):'?')+'</b>',
   'cup'+(q.tip&&x===w?' guide':q.bad===j?' wrong':''),moving||study,'id="cup'+j+'" style="--shift:'+q.order.indexOf(j)+'" aria-label="'+(study?esc(x.en):'Шапка № '+(q.order.indexOf(j)+1))+'"')).join('')+'</div>'+
   (study?button('shuffle','Спрятать и перемешать','primary'):moving?'<p role="status">Шапки меняются местами…</p>':button('repeat','Повторить · максимум '+Math.floor(points/2)+' очк.','subtle small'))
 }
 if(game==='ice'){
  prompt='Что подо льдом?';
  instruction='Открывай льдинки и читай подсказку. Затем выбери слово.'+(d?' Без снижения баллов можно открыть '+[9,6,3][d]+' из 9.':'');
  const mask=[...w.ru].map((c,i)=>!c.trim()||q.tip||q.revealed.includes(q.cover[i%9])?c:'•').join('');
  html='<div class="split"><div class="stack"><div class="icebox">'+art(w)+pad(3,range(9).map(i=>button('ice:'+i,q.revealed.includes(i)?'':'❄',q.revealed.includes(i)?'clear':'',q.revealed.includes(i),'aria-label="Льдинка '+(i+1)+'"')),'frost')+'</div><b class="secret">'+esc(mask)+'</b></div>'+buttons(q,'en')+'</div>'
 }
 if(game==='radar'){
  prompt=esc(w.ru);instruction=help.radar[d]+' Выбери первую и последнюю клетку. Пробелы пропускаем.';
  html=pad(n,q.grid.map((c,i)=>button('letter:'+i,c,q.sel.includes(i)?'chosen':q.tip&&i===q.path[0]?'guide':'')),'radar'+(q.grid.some(v=>v.length>2)?' tiny':q.grid.some(v=>v.length>1)?' narrow':''))+
   info(q.tip||!d?'Ищи '+esc(q.target)+'.':'В слове '+q.target.length+' букв. Повторный клик снимает выбор.')
 }
 if(game==='chain'){
  prompt='Передай сигнал';
  instruction=q.phase==='study'?'Запомни последовательность. Послушай и закрой образец.':'Нажимай переводы в том же порядке.';
  const study=q.phase==='study';
  html='<div class="beads">'+q.track.map((x,i)=>light(study?word(x):q.sel[i]!==undefined?esc(q.cards[q.sel[i]].ru):q.tip&&i===q.sel.length?word(x):i+1,i<q.sel.length?'lit':'')).join('<b>›</b>')+'</div>'+
   (study?button('hide','Я запомнил →','primary'):buttons(q,'ru'))
 }
 if(game==='train'){
  prompt='Составь поезд от A до Z';
  instruction='Выбери вагоны в алфавитном порядке. Чтобы вернуть вагон, нажми на него в поезде.';
  html='<div class="rail"><span aria-hidden="true">🚂</span>'+range(q.cards.length).map((_,i)=>q.sel[i]!==undefined?button('undo:'+i,word(q.cards[q.sel[i]]),'wagon'):'<i>'+(i+1)+'</i>').join('')+'</div>'+
   '<div class="row">'+q.cards.map((x,i)=>button('wagon:'+i,word(x),q.tip&&x===q.sorted[q.sel.length]?'guide':'',q.sel.includes(i))).join('')+'</div>'+(!d?info(alphabet.split('').join(' ')):'')+button('check','Проверить поезд','primary',q.sel.length!==q.cards.length)
 }
 if(game==='auction'){
  const x=task(),tag=q.tags[q.step];
  prompt='Посылка '+(q.step+1)+' из '+q.cards.length;
  instruction='Перевод на бирке верный? Отправь посылку или замени бирку. Можно смахнуть карточку.';
  html='<div id="parcel" class="package"><div class="seal">✦</div><div class="ticket">'+picWord(x,'mini')+'<h2>'+word(x)+'</h2><strong>'+esc(tag.ru)+'</strong></div></div>'+
   pad(2,[button('stamp:0','← Заменить','red'),button('stamp:1','Отправить →','green')])+
   (q.tip?info(esc(x.en)+' · '+esc(x.ru)):'')
 }
 if(game==='trail'){
  prompt='Найди флаг · '+esc(w.ru);
  instruction='Выбери соседнее поле или используй стрелки. Можно пройти через чужой флаг.';
  html='<div class="split">'+pad(n,range(n*n).map(i=>{
   const flag=q.flags.indexOf(i),rock=q.rocks.includes(i),fox=q.pos===i;
   return button('walk:'+i,fox?'🦊':rock?'⛰':flag>=0?icon[flag]:q.path.includes(i)?'•':'',fox?'fox':rock?'rock':flag>=0?'flag f'+flag:'',!neighbours(q.pos,n).includes(i)||rock,'aria-label="Ряд '+(1+Math.floor(i/n))+', клетка '+(1+i%n)+'"')
  }),'maze')+'<div class="stack"><div class="labels">'+q.cards.map((x,i)=>'<div class="'+(q.tip&&x===w?'guide':'')+'"><i class="f'+i+'">'+icon[i]+'</i>'+word(x)+'</div>').join('')+'</div>'+
  '<div class="pad">'+['↑','←','↓','→'].map((a,i)=>button('dir:'+i,a,'dir'+i)).join('')+'</div>'+button('land','Забрать флаг','primary',!q.flags.includes(q.pos))+'</div></div>'
 }
 if(game==='fuse'){
  const x=task();prompt='Лампочка '+(q.step+1)+' из '+q.cards.length;
  instruction='К какому проводу присоединить слово? Смотри, как оно работает в предложении.';
  html='<div class="bulbs">'+q.cards.map((_,i)=>'<span class="'+(i<q.step?'on':i===q.step?'ready':'')+'"></span>').join('')+'</div>'+
   '<div class="inline">'+picWord(x,'mini')+'<div><h2>'+word(x)+'</h2>'+(d<2||q.tip?esc(x.ru):'')+'</div></div><p lang="en">'+esc(x.sample||x.en)+'</p>'+
   pad(3,categories.map((c,i)=>button('plug:'+i,catEn[i]+'<small>'+catNames[i]+'</small>',q.tip&&x.pos===c?'guide':q.bad===i?'wrong':'')),'wires')
 }
 if(game==='code'){
  prompt=esc(w.ru);instruction='Поверни диски стрелками. Золотые буквы встанут на места пропусков.';
  html='<div class="lock">'+q.text.map((c,i)=>{const j=q.hidden.indexOf(i);return j<0?esc(c):'<b>'+q.discs[j][q.sel[j]]+'</b>'}).join('')+'</div>'+
  '<div class="drums">'+q.hidden.map((pos,j)=>'<div>'+button('up:'+j,'▲','','','aria-label="Следующая буква, диск '+(j+1)+'"')+'<b>'+q.discs[j][q.sel[j]]+'</b>'+button('down:'+j,'▼','','','aria-label="Предыдущая буква, диск '+(j+1)+'"')+'</div>').join('')+'</div>'+
  (q.tip?info(esc(w.en)):'')+button('check','Открыть башню','primary')
 }
 if(game==='signal'){
  const target=task();prompt=esc(target.ru);instruction='Найди слово. Собери полный ряд, столбец или диагональ.';
  html=pad(n,q.cards.map((x,i)=>button('cell:'+i,(q.sel.includes(i)?'✓ ':'')+word(x),q.sel.includes(i)?'lit':q.tip&&x===target?'guide':q.bad===i?'wrong':'',q.sel.includes(i))),'bingo')
 }
 return '<div class="ask"><h2>'+prompt+'</h2>'+(read()?say():'')+'</div><p>'+instruction+'</p><div class="board '+game+'">'+html+'</div>'
}

function roundWords(q){
 if(game==='chain')return q.track;
 if(game==='train')return q.sorted;
 if(game==='auction'||game==='fuse')return q.cards;
 if(game==='signal')return q.sel.length?q.sel.map(i=>q.cards[i]):[q.w];
 return [q.w]
}
function solved(q){
 const answers=roundWords(q);
 return '<div class="celebrate"><span class="star">✦</span><h2>'+(q.error?'Разобрались!':'Верно!')+' <b>+'+q.points+'</b></h2></div><div class="results">'+answers.map(w=>'<div class="answer">'+picWord(w,'mini')+'<div><b>'+word(w)+'</b> · '+esc(w.ru)+'<p lang="en">'+esc(w.sample||'')+'</p></div>'+button('listen:'+w.id,'▶','voice small',false,'aria-label="Послушать пример"')+'</div>').join('')+'</div>'
}
function draw(){
 const q=item(),n=run.questions.length,current=run.at+1;
 P?.setNav?.({prevLabel:current===1?'Настройки':'Назад',nextLabel:current===n?'Итоги':'Дальше'});
 const footer='<div class="foot">'+button('prev','← Назад','subtle',current===1)+
 (!q.done?button('tip','Подсказка','subtle',q.phase==='move'||q.tip):'')+
 button('next',current===n?'Итоги →':'Дальше →','primary',!q.done)+'</div>';
 root.innerHTML='<div class="spread"><h2>'+title()+'</h2>'+button('exit','К настройкам','subtle small')+'</div>'+
 '<div class="status"><span>Раунд '+current+' / '+n+'</span><progress max="'+n+'" value="'+(run.at+Number(q.done))+'"></progress><b>★ '+score()+' / '+(n*points)+'</b>'+(run.seconds?'<span class="time" id="counter">'+fmt(Math.max(0,Math.ceil((run.end-Date.now())/1000)))+'</span>':'')+'</div>'+
 '<section class="stage play">'+(q.done?solved(q):gameBoard(q)+(q.feedback?'<p role="status" class="feedback '+(q.bad>=0?'warn':'')+'">'+esc(q.feedback)+'</p>':''))+footer+'</section>';
 if(game==='auction'&&!q.done){
  const parcel=$('parcel');
  if(parcel){
   let start;
   parcel.onpointerdown=e=>{start=e.clientX;parcel.setPointerCapture?.(e.pointerId)};
   parcel.onpointercancel=()=>{start=null};
   parcel.onpointerup=e=>{if(start!=null&&Math.abs(start-e.clientX)>45)act('stamp',+(e.clientX>start));start=null}
  }
 }
}
function begin(repeat=false){
 const deck=pool();
 if(deck.length<games[game][3])return configure();
 const missed=repeat?run.questions.filter(q=>q.error||!q.done).map(q=>q.source):null;
 clearInterval(clock);clearTimeout(wait);
 const seconds=repeat?0:time;
 const original=build(game,deck,rounds(),seed);
 const questions=repeat?missed.map(i=>original[i]):original;
 run={questions,seconds,at:0,review:repeat,finished:false,start:Date.now(),end:Date.now()+1000*seconds,title:label()};
 P?.start?.(run.title,{read,next:()=>act('next'),prev:()=>act('prev')});
 draw();top();if(seconds)clock=setInterval(tick,250)
}
function tick(){
 if(!run||!run.seconds||run.finished)return;
 const left=Math.max(0,Math.ceil((run.end-Date.now())/1000)),el=$('counter');
 if(el){el.textContent=fmt(left);el.classList.toggle('urgent',left<16)}
 if(!left)end(true)
}
function end(timeup=false){
 if(!run||run.finished)return;
 clearInterval(clock);clearTimeout(wait);stop();run.finished=true;
 P?.setNav?.({prevLabel:'Настройки',nextLabel:'Следующая игра'});
 if(popup.open)popup.close();
 const n=run.questions.length,missed=run.questions.filter(q=>!q.done||q.error),total=score(),maximum=n*points;
 if(!run.review)P?.finish?.(run.title,total,maximum);
 const elapsed=Math.max(1,Math.floor((Date.now()-run.start)/1000));
 const next=pick(ids,ids.indexOf(game)+1);
 root.innerHTML='<section class="stage intro results-top">'+picture(total===maximum?15:14)+'<div class="stack"><small>'+title()+(run.review?' · Повтор без зачёта':'')+'</small><h1>'+(timeup?'Время вышло':missed.length?'Финиш!':'Все раунды без ошибок!')+'</h1><h2 class="gold">★ '+total+' / '+maximum+' · '+fmt(elapsed)+'</h2><p>Без ошибок '+(n-missed.length)+' из '+n+'.</p><div class="row">'+(missed.length?button('review','Повторить трудные · '+missed.length,'primary'):'')+button('new','Ещё партия →',missed.length?'':'primary')+button('nextgame',games[next][0]+' →','subtle')+button('home','Все игры','subtle')+'</div></div></section>'+
 '<div class="spread"><h2>Разбор раундов</h2>'+button('config','Настройки','small subtle')+'</div><div class="results">'+run.questions.map((q,i)=>{
  const words=roundWords(q);
  return '<div class="answer"><b class="'+(q.done&&!q.error?'mint':'gold')+'">'+(i+1)+'.</b><div><strong>'+(q.done?'+'+q.points:'Без ответа')+'</strong><p>'+words.map(w=>word(w)+' · '+esc(w.ru)).join('<br>')+'</p></div>'+button('hear:'+i,'▶','voice small',false,'aria-label="Послушать слова"')+'</div>'
 }).join('')+'</div>';
 top()
}
function landing(next=game){
 clearInterval(clock);clearTimeout(wait);if(popup.open)popup.close();stop();P?.hide?.();run=null;game=next;configure();top()
}
function quit(){
 popup.innerHTML='<h2>Вернуться к настройкам?</h2><p>Очки этой партии не сохранятся.</p><div class="row">'+button('close','Продолжить','primary')+button('config','Выйти','subtle')+'</div>';popup.showModal()
}
function success(q){
 if(q.done)return;
 q.done=true;q.points=q.error?Math.floor(points/2):points;
 sound(roundWords(q).map(pronounce).join('. '));top()
}
function wrong(q,text,bad=0){q.error=true;q.feedback=text;q.bad=bad}
function bingo(q){
 const n=q.size,lines=range(n).flatMap(i=>[range(n).map(j=>i*n+j),range(n).map(j=>j*n+i)]);
 lines.push(range(n).map(j=>j*n+j),range(n).map(j=>j*n+n-1-j));
 return lines.some(line=>line.every(i=>q.sel.includes(i)))
}
function travel(q,pos){
 if(!neighbours(q.pos,q.size).includes(pos)||q.rocks.includes(pos))return;
 q.pos=pos;q.path.push(pos);
 const target=q.cards[q.flags.indexOf(pos)];
 if(target){q.feedback='Флаг '+target.en+'. Если это нужное слово, забери флаг.';sound(pronounce(target))}
}
function swap(q){
 q.phase='move';q.order=range(q.cards.length);
 let t=0;
 function step(){
  if(!run||run.finished||item()!==q)return;
  if(t===q.moves.length){q.phase='guess';draw();return}
  const [a,b]=q.moves[t++];
  [q.order[a],q.order[b]]=[q.order[b],q.order[a]];
  q.order.forEach((v,j)=>$('cup'+v)?.style.setProperty('--shift',j));
  wait=setTimeout(step,1050-d*100)
 }
 wait=setTimeout(step,450)
}
function play(q,a,i){
 if(q.done||q.phase==='move')return;
 q.bad=-1;q.feedback='';
 if(a==='tip'){
  q.error=q.tip=true;
  const hints={radar:'Стартовая клетка отмечена золотым.',train:'Отмечен следующий по алфавиту вагон.',chain:'Нажми Слушать и повтори порядок слов.',code:'Сверь диски с образцом.',trail:'Ищи флаг с золотой рамкой.',thimble:'Следи за золотой рамкой.',fuse:'Смотри на выделенный провод.'};
  q.feedback=hints[game]||'Подсказка открыта. Продолжай!';
  return
 }
 if(game==='thimble'){
  if(a==='shuffle'&&q.phase==='study')swap(q);
  if(a==='repeat'){q.phase='study';q.order=range(q.cards.length);q.error=true}
  if(a==='pick'&&q.phase==='guess')q.cards[i]===q.w?success(q):wrong(q,'Под этой шапкой '+q.cards[i].en+'. Попробуй другую.',i)
 }
 if(game==='ice'){
  if(a==='ice'&&!q.revealed.includes(i)){
   q.revealed.push(i);
   if(q.revealed.length>[9,6,3][d]){q.error=true;q.feedback='Открыта дополнительная подсказка. Максимум за раунд · '+Math.floor(points/2)+'.'}
  }
  if(a==='pick')q.cards[i]===q.w?success(q):wrong(q,q.cards[i].en+' значит '+q.cards[i].ru+'. Разбей ещё льдинку.',i)
 }
 if(game==='radar'&&a==='letter'){
  if(!q.sel.length){q.sel=[i];return}
  if(q.sel[0]===i){q.sel=[];return}
  const a=q.sel[0],n=q.size,dx=i%n-a%n,dy=Math.floor(i/n)-Math.floor(a/n),len=Math.max(Math.abs(dx),Math.abs(dy));
  q.sel=[];
  if(dx&&dy&&Math.abs(dx)!==Math.abs(dy)){q.feedback='Выбери прямую линию.';return}
  const found=range(len+1).map(j=>q.grid[a+j*(Math.sign(dx)+n*Math.sign(dy))]).join('');
  if(found===q.target)success(q);else wrong(q,'Получилось '+found+'. Начни с '+q.grid[q.path[0]]+'.')
 }
 if(game==='chain'){
  if(a==='hide')q.phase='echo';
  if(a==='pick'&&q.phase==='echo'){
   if(q.cards[i]!==q.track[q.sel.length])return wrong(q,'Послушай сигнал ещё раз. Продолжи с того же места.',i);
   q.sel.push(i);q.tip=false;sound(pronounce(q.cards[i]));if(q.sel.length===q.track.length)success(q)
  }
 }
 if(game==='train'){
  if(a==='wagon'&&!q.sel.includes(i)){q.sel.push(i);q.tip=false;sound(pronounce(q.cards[i]))}
  if(a==='undo')q.sel.splice(i,1);
  if(a==='check'&&q.sel.length===q.cards.length){
   const bad=q.sel.findIndex((v,j)=>q.cards[v]!==q.sorted[j]);
   if(bad===-1)success(q);
   else{
    const goal=q.sorted[bad].en.toLowerCase(),got=q.cards[q.sel[bad]].en.toLowerCase();
    let n=0;while(n<goal.length&&goal[n]===got[n])n++;
    q.sel=q.sel.slice(0,bad);
    wrong(q,'Проверь вагон № '+(bad+1)+'. '+(n===goal.length?'Короткое слово ставится перед тем, которое начинается с него.':'Сравни слова с позиции '+(n+1)+'. Нужна буква '+goal[n].toUpperCase()+'.'))
   }
  }
 }
 if(game==='auction'&&a==='stamp'||game==='fuse'&&a==='plug'){
  const w=task(),correct=game==='auction'?i===Number(q.tags[q.step]===w):categories[i]===w.pos;
  if(!correct)return wrong(q,game==='auction'?w.en+' значит '+w.ru+'. Проверь бирку.':w.en+' · '+w.ru+'. '+categoryHint(w.pos),i);
  if(q.step===q.cards.length-1)success(q);
  else{q.step++;q.tip=false;q.feedback='Верно! '+w.en+' · '+w.ru;sound(pronounce(w))}
 }
 if(game==='trail'){
  if(a==='walk')travel(q,i);
  if(a==='dir')travel(q,q.pos+[-q.size,-1,q.size,1][i]);
  if(a==='land'&&q.flags.includes(q.pos)){
   const w=q.cards[q.flags.indexOf(q.pos)];
   if(w===q.w)success(q);else wrong(q,'Здесь '+w.en+' · '+w.ru+'. Можно идти дальше.')
  }
 }
 if(game==='code'){
  if(a==='up'||a==='down')q.sel[i]=(q.sel[i]+q.discs[i].length+(a==='up'?1:-1))%q.discs[i].length;
  if(a==='check'){
   const j=q.hidden.findIndex((pos,k)=>q.discs[k][q.sel[k]]!==q.text[pos]);
   if(j===-1)success(q);else wrong(q,'Диск № '+(j+1)+' пока не совпал. Проверь это место в слове.')
  }
 }
 if(game==='signal'&&a==='cell'&&!q.sel.includes(i)){
  if(i!==q.order[q.step])return wrong(q,q.cards[i].en+' значит '+q.cards[i].ru+'. Ищи другое слово.',i);
  q.sel.push(i);q.tip=false;if(bingo(q))success(q);else{q.step++;sound(pronounce(q.cards[i]))}
 }
}
function categoryHint(pos){return {verb:'Слово обозначает действие.',noun:'Слово называет предмет или явление.',adj:'Слово описывает признак.'}[pos]}
function act(a,i){
 if(a==='close'){popup.close();return}
 if(a==='config'||a==='home'||a==='nextgame'){landing(a==='home'?'':a==='nextgame'?pick(ids,ids.indexOf(game)+1):game);return}
 if(a==='share')return share();
 if(a==='listen'){const w=W.list[i];return sound(w?.sample||w?.en)}
 if(a==='hear'&&run)return sound(roundWords(run.questions[i]).map(pronounce).join('. '));
 if(a==='new'){seed=newSeed();replace();begin();return}
 if(a==='begin'||a==='review'){begin(a==='review');return}
 if(!run||popup.open)return;
 if(run.finished){if(a==='prev')landing();else if(a==='next')act('nextgame');return}
 if(run.seconds&&Date.now()>=run.end)return end(true);
 const q=item();
 if(a==='say')return sound(read(),!d);
 if(a==='exit')return quit();
 if(a==='prev'){
  if(!run.at)return quit();
  if(q.phase==='move'){clearTimeout(wait);q.phase='study';q.order=range(q.cards.length)}
  run.at--;draw();top();return
 }
 if(a==='next'){
  if(!q.done){
   if(game==='trail'&&q.flags.includes(q.pos))return announce('Можно идти дальше. Чтобы выбрать этот флаг, нажми Забрать флаг.');
   if(game==='train'&&q.sel.length===q.cards.length||game==='code')return announce('Проверь свой ответ кнопкой под заданием.');
   return announce('Сначала выполни задание.')
  }
  if(run.at===run.questions.length-1)return end();
  run.at++;draw();top();return
 }
 if(q.phase==='move')return;
 play(q,a,i);draw()
}
$('arcade').addEventListener('click',e=>{
 const card=e.target.closest('[data-open]');
 if(card&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();landing(card.dataset.open);return}
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const [action,index]=b.dataset.act.split(':');act(action,+index)
});
$('arcade').addEventListener('change',e=>{
 const el=e.target,v=el.value;
 if(el.id==='a-difficulty')d=+v;
 else if(el.id==='a-level')level=v;
 else if(el.id==='a-count')count=+v;
 else if(el.id==='a-time')time=+v;
 else if(el.id==='a-points')points=+v;
 else return;
 configure();
 $(el.id)?.focus?.({preventScroll:true})
});
document.addEventListener('keydown',e=>{
 if(e.target?.closest?.('safari-player')||!run||run.finished||popup.open||item().done||e.altKey||e.ctrlKey||e.metaKey)return;
 const i=['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].indexOf(e.key);
 if(i>=0&&game==='trail'){e.preventDefault();act('dir',i)}
 if(i>=0&&game==='auction'&&i%2){e.preventDefault();act('stamp',i===1?0:1)}
});
window.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
configure()
})();


