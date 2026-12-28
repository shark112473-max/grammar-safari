'use strict';
const topicInfo={
 simple:['Present Simple','Привычки и распорядок дня',19,'I ride my bike every day. She rides too.'],
 continuous:['Present Continuous','Что происходит сейчас?',25,'Look! Leo is running. We are watching him.'],
 mixed:['Обычно или сейчас?','Present Simple и Continuous',17,'I often draw. Look! I am drawing now.'],
 be:['Am, is, are','Кто я? Какой ты? Как спросить?',0,'I am happy. You are ready. Is he tired?'],
 past:['Past Simple','Что случилось вчера?',20,'Ben played football yesterday. Did he win?'],
 perfect:['Present Perfect','Опыт и результат',18,'Mia has already eaten her sandwich.'],
 future:['Future Simple','Прогнозы с will',30,'I will fly my kite tomorrow.'],
 comparative:['Сравнительная степень','Сравниваем двоих',7,'A cheetah is faster than a lion.'],
 superlative:['Превосходная степень','Один из всех',5,'The elephant is the biggest of the three.'],
 degrees:['Сравниваем вместе','As … as, -er и the -est',10,'Fast, faster, the fastest. Who is as fast as Leo?'],
 demonstratives:['This, that, these, those','Близко или далеко? Один или много?',43,'This is an orange. Those are oranges.'],
 articles:['Артикли','A, an, the или без артикля',44,'I see an umbrella. The umbrella is purple.'],
 number:['Один или несколько?','Единственное и множественное число',41,'One apple, two apples. One mouse, two mice.'],
 place:['Предлоги места','Где спрятался предмет?',36,'The duck is under the chair.'],
 time:['Предлоги времени','Когда это происходит?',21,'At five, on Monday, in May.'],
 motion:['Предлоги движения','Куда направляется герой?',26,'Leo jumps over a log.'],
 there:['There is / There are','Что есть на картинке?',47,'There is a bag. There are three bags.'],
 have:['Have got / Has got','У кого что есть?',59,'I have got a balloon. It has got a balloon too.'],
 l1:['Лагерь','I am • You are',0,'I am happy. You are tired.'],
 l2:['У реки','He is • She is • It is',68,'He is Ben. She is Mia. It is big.'],
 l3:['Гонка команд','We are • They are',77,'We are ready. They are fast.']
};
const groups=[['tenses','Времена и глагол to be',['mixed','be','past','perfect','future']],['words','Предметы и признаки',['articles','number','demonstratives','there','have']],['compare','Степени сравнения',['comparative','superlative','degrees']],['prep','Предлоги',['place','time','motion']],['trails','Фототренировки по урокам',['l1','l2','l3']]];
const root=document.getElementById('root'),params=new URLSearchParams(location.search);
const key=params.get('topic'),all=Object.keys(topicInfo),fmt=x=>x.toLocaleString('ru-RU'),url=k=>'?topic='+k;
const wordCount=n=>fmt(n)+' '+(n%100>=11&&n%100<=14?'заданий':n%10===1?'задание':n%10>=2&&n%10<=4?'задания':'заданий');
const total=all.filter(k=>!/^l/.test(k)).reduce((acc,k)=>acc+bank[k].length,0);
const info=topicInfo[key],rows=bank[key];
// Some generated questions begin a sentence with a lowercase auxiliary.
for(const x of Array.isArray(rows)?rows:[]){
 if(x.type==='choice'&&x.q.startsWith('___')&&/^[a-z]/.test(x.a)){
  const cap=v=>v.charAt(0).toUpperCase()+v.slice(1);
  x.a=cap(x.a);x.d=x.d.map(cap);
 }
}
const photo=id=>'<span aria-hidden="true" class="photo" style="background-image:url('+ (1+Math.floor(id/16))+'.webp);background-position:'+((id%4)*100/3)+'% '+(Math.floor(id%16/4)*100/3)+'%"></span>';
const nav=(inside=true)=>'<header><a class="brand" href="../index.html">Grammar <b>Safari</b></a><a href="'+(inside?'index.html':'../index.html')+'">← '+(inside?'Все темы':'Карта игр')+'</a></header>';
const tile=(k,feature=false)=>{
 const [title,sub,id]=topicInfo[k],count=wordCount(bank[k].length);
 return '<a href="'+url(k)+'" class="'+(feature?'show':'tile')+'">'+photo(id)+(feature?'<span class="tag">'+count+'</span><h2>'+title+'</h2><p>'+sub+'</p><span class="btn primary">Выбрать серию →</span>':'<div><h3>'+title+'</h3><p>'+sub+'</p><small>'+count+' →</small></div>')+'</a>';
};
function directory(){
 root.innerHTML=nav(false)+'<h1>Банк заданий</h1><p class="sub">'+wordCount(total)+' по 18 темам • Ещё 3 фототренировки по урокам</p><div class="feature">'+tile('simple',true)+tile('continuous',true)+'</div><nav class="tabs rowflex"><a href="../arena/index.html">Игротека</a><a href="../tests/index.html">Все тесты</a><a href="../cards/index.html" style="color:#ffca64">Игра Фотоохота</a>'+groups.map(([id,n])=>'<a href="#'+id+'">'+n+'</a>').join('')+'</nav>'+groups.map(([id,n,keys])=>'<h2 id="'+id+'">'+n+'</h2><div class="grid">'+keys.map(k=>tile(k)).join('')+'</div>').join('');
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
function shuffled(xs,r=Math.random){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fixed(xs){
 let seed=8735;
 const a=shuffled(xs,()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296));
 if(a.length<30)return a;
 const pics=a.filter(x=>x.img!=null),rest=a.filter(x=>x.img==null);
 if(!pics.length||!rest.length)return a;
 let j=0,k=0;return a.map((_,i)=>j<Math.ceil((i+1)*pics.length/a.length)?pics[j++]:rest[k++]);
}
const modes={
 all:['Вперемешку',x=>true],
 photo:['По картинкам',x=>x.img!=null],
 find:['Найти кадр',x=>x.type==='find'],
 choice:['Выбрать слово',x=>x.type==='choice'],
 order:['Собрать фразу',x=>x.type==='order']
};
let mode=Object.hasOwn(modes,params.get('mode'))?params.get('mode'):'all';
let size=[8,12,20,40].includes(+params.get('n'))?+params.get('n'):12;
let easy=params.get('level')==='easy';
let sheet=params.get('format')!=='cards';
const withCase=()=>sheet&&mode==='all'&&block===0&&Object.hasOwn(bankCases,key);
let block=Math.max(0,Number.parseInt(params.get('set'))-1||0),pool=[],queue=[],mistakes=[],current,words,chosen,opts,solved,wrong,counter,usedHint,finished,feedback,correct,full,round;
let pages=[],activeRound=false;
const gameTitle=()=>[info[0],modes[mode][0],round,'Заданий '+queue.length+(sheet?' · Лист':size===queue.length?'':' из '+size),easy?'Легко':'Обычно'].join(' · ');
function labels(){
 if(!activeRound)return;
 const complete=solved+mistakes.length===queue.length;
 const nextBlank=queue.findIndex((_,i)=>i!==counter&&!pages[i]?.finished);
 const next=complete?'Итоги':counter===queue.length-1&&nextBlank>=0?'К № '+(nextBlank+1):finished?'Дальше':'Пропустить';
 globalThis.SafariPlayer?.setNav?.({prevLabel:counter?'Назад':'Первое задание',nextLabel:next})
}
function setup(){
 globalThis.SafariPlayer?.hide?.();
 activeRound=false;
 document.title=info[0]+' • Grammar Safari';
 if(!rows.some(modes[mode][1])||mode==='photo'&&rows.every(modes.photo[1]))mode='all';
 pool=fixed(rows.filter(modes[mode][1]));
 if(size>8&&size>pool.length)size=[40,20,12,8].find(n=>n<=pool.length)||8;const max=Math.ceil(pool.length/size);
 if(block>=max)block=0;
 const choices=Object.entries(modes).filter(([id,[label,f]])=>rows.some(f)&&!(id==='photo'&&rows.every(f))).map(([id,[label,f]])=>'<button data-mode="'+id+'" class="'+(id===mode?'active':'')+'" aria-pressed="'+(mode===id)+'">'+label+' · '+fmt(rows.filter(f).length)+'</button>').join('');
 root.innerHTML=nav()+'<section class="frame">'+photo(info[2])+'<div><div class="tag">'+info[1]+'</div><h1>'+info[0]+'</h1><p lang="en">'+info[3]+'</p><fieldset><legend>Как играть?</legend><div class="tools">'+choices+'</div></fieldset><div class="rowflex"><label>Формат<select id="format"><option value="sheet" '+(sheet?'selected':'')+'>Лист целиком</option><option value="cards" '+(!sheet?'selected':'')+'>По карточке</option></select></label><label>Сложность<select id="level"><option value="easy" '+(easy?'selected':'')+'>С опорой</option><option value="full" '+(!easy?'selected':'')+'>Самостоятельно</option></select></label><label>Заданий в серии<select id="size">'+[8,12,20,40].filter(n=>n<=pool.length||n===8).map(n=>'<option '+(size===n?'selected':'')+' value="'+n+'">'+n+'</option>').join('')+'</select></label><label>Номер серии<select id="set">'+Array.from({length:max},(_,i)=>'<option '+(block===i?'selected':'')+' value="'+i+'">'+(i+1)+' из '+max+' · '+(Math.min(pool.length,(i+1)*size)-i*size)+' шт.</option>').join('')+'</select></label></div><p class="bk-preview" id="seriesInfo"></p><div class="act"><button class="primary" data-start>Начать →</button><button data-random>Случайная серия</button>'+(/^l[1-3]$/.test(key)?'<a class="btn" href="../cards/index.html?lesson='+key[1]+'">Фотоохота →</a>':'')+'</div><div class="small" style="margin-top:15px">'+(!/^l/.test(key)?'<a href="../tests/index.html#'+key+'" style="color:var(--foam)">5 тестов по теме</a> · ':'')+''+(easy?'Два ответа на выбор. В сборке первое слово уже стоит на месте.':sheet?'В конце можно повторить трудные задания.':'Нажимай на ответы. В конце можно повторить трудные задания.')+'</div></div></section>';
 root.querySelector('#format').onchange=e=>{sheet=e.target.value==='sheet';setup()};
 root.querySelector('#level').onchange=e=>{easy=e.target.value==='easy';setup()};
 root.querySelector('#size').onchange=e=>{size=+e.target.value;block=0;setup()};
 root.querySelector('#set').onchange=e=>{block=+e.target.value;sync()};
 sync();
}
function sync(){
 const preview=root.querySelector('#seriesInfo');
 if(preview)preview.textContent=withCase()?'Сначала разгадай историю «'+bankCases[key][0]+'». Затем выполни '+wordCount(Math.min(size,pool.length))+'.':sheet?'Все задания на одной странице. Меняй ответы до общей проверки.':'Один вопрос на экране. Проверка после каждого ответа.';
 try{history.replaceState(null,'','?topic='+key+'&mode='+mode+'&n='+size+'&set='+(block+1)+'&level='+(easy?'easy':'full')+'&format='+(sheet?'sheet':'cards'))}catch{}
}
function begin(list,name){
 queue=list;round=name;mistakes=[];solved=0;counter=0;pages=[];activeRound=true;
 if(sheet){
  if(mode==='all'||mode==='photo')queue=bankSheet.vary(list);
  if(name==='Серия 1'&&withCase())queue=[bankSheet.mission(key),...queue];
  return bankSheet.open(queue);
 }
 reset();
 globalThis.SafariPlayer?.start(gameTitle(),{
  prev:()=>turnPage(-1),next:()=>turnPage(1),read:readQuestion,
  prevLabel:'Назад',nextLabel:'Дальше'
 });
 labels();
}
function readQuestion(){
 if(!activeRound||!current)return '';
 return finished?full:current.type==='order'?(chosen.length?chosen.map(i=>words[i]).join(' '):words.join(', ')):current.q.replace('___',' blank ');
}
function turnPage(direction){
 if(!activeRound){
  const n=Math.ceil(pool.length/size);
  block=(block+n+direction)%n;
  sync();begin(pool.slice(size*block,size*(block+1)),'Серия '+(block+1));window.scrollTo(0,0);return;
 }
 // Keep both the shuffled options and the answer to prevent a second score.
 pages[counter]={current,words,chosen,opts,wrong,usedHint,finished,feedback,correct,full};
 let target=counter+direction;
 if(target<0){globalThis.SafariPlayer?.hint?.('Ты на первом задании.');return}
 const answered=solved+mistakes.length;
 if(direction>0&&answered===queue.length)target=queue.length;
 else if(target===queue.length)target=queue.findIndex((_,i)=>!pages[i]?.finished);
 counter=target;
 if(pages[counter]){
  ({current,words,chosen,opts,wrong,usedHint,finished,feedback,correct,full}=pages[counter]);
  display();
 }else reset();
 window.scrollTo(0,0);
}
function reset(){
 current=queue[counter];if(!current)return summaryPage();
 const x=current;
 full=x.type==='choice'?(x.q.includes('___')?x.q.replace('___',x.a==='∅'?'':x.a).replace(/ +/g,' ').replace(/ ([.?!])/g,'$1').trim():x.q+' '+x.a):x.a;
 words=x.type==='order'?shuffled(x.a.split(/\s+/)):[];
 if(words.join(' ')===x.a)words.push(words.shift());
 opts=x.type==='find'?shuffled(x.imgs):x.type==='choice'?shuffled([x.a,...x.d]):[];
 if(easy&&opts.length>2){const good=x.type==='find'?x.img:x.a;opts=shuffled([good,opts.find(v=>v!==good)]);}
 chosen=[];finished=false;usedHint=false;wrong=false;feedback='';correct=false;
 if(easy&&words.length>=3)chosen=[words.indexOf(x.a.split(' ')[0])];
 display();
}
function speech(text){
 if(globalThis.SafariPlayer?.say)return globalThis.SafariPlayer.say(text);
 if(!('speechSynthesis' in window)){feedback='В этом браузере нет озвучки.';display();return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.8;
 const voices=speechSynthesis.getVoices();u.voice=voices.find(v=>/en-GB/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))||null;
 speechSynthesis.speak(u);
}
function display(){
 labels();
 const x=current,order=x.type==='order',find=x.type==='find',pic=x.img!=null&&!find;
 const lead=order?((x.q!==x.a&&/[а-яё]/i.test(x.q)?x.q+' ':'')+x.ru):x.ru;
 const panels=x.podium?'<div class="podium">'+x.podium.map(([i,name,value])=>'<div>'+photo(i)+'<b>'+name+'</b><p>'+value+'</p></div>').join('')+'</div>':'';
 const prompt=order?'':x.q.replace('___','<em>___</em>');
 const right=find?x.img:x.a,complete=chosen.length===words.length;
 const q=order?'<div class="answer" aria-label="Твой ответ">'+chosen.map((i,j)=>'<button data-undo="'+j+'" '+(finished?'class="ok" disabled':'')+'>'+words[i]+'</button>').join('')+(chosen.length?'':'<p>Нажми на первое слово</p>')+'</div><div class="choices">'+words.map((s,i)=>'<button data-word="'+i+'" '+(finished||chosen.includes(i)?'disabled':'')+'>'+s+'</button>').join('')+'</div>':'<div class="question" lang="en">'+prompt+'</div><div class="choices '+(find?'photos'+(opts.length===2?' two':''):'')+'">'+opts.map((v,i)=>'<button data-option="'+i+'" '+(finished?'disabled':'')+' class="'+(finished&&v===right?'ok':finished&&v===wrong?'bad':'')+'" '+(find?'aria-label="Кадр '+(i+1)+'"':'')+'>'+(find?photo(v):v)+'</button>').join('')+'</div>';
 root.innerHTML=nav()+'<div class="row"><h3>'+info[0]+'</h3><b class="stat">'+(counter+1)+' / '+queue.length+'</b></div><div class="progress"><i style="width:'+100*(solved+mistakes.length)/queue.length+'%"></i></div><div class="exercise '+(pic&&!x.podium?'illustrated':'')+'">'+(x.podium?panels:pic?photo(x.img):'')+'<div>'+(!pic&&!find&&x.art?'<div class="art">'+x.art+'</div>':'')+'<div class="actline">'+lead+'</div>'+q+'</div></div><div class="utility"><button data-settings>← Настройки</button>'+(!finished?'<button data-hint>Подсказка</button>':'')+'<button data-speak>▷ Послушать</button>'+(order&&!finished?'<button data-clear>Сначала</button>':'')+'</div><div class="foot"><div class="feedback '+(finished?correct?'good':'note':'')+'" role="status">'+feedback+'</div>'+(finished?'<button class="primary" data-next>'+(solved+mistakes.length===queue.length?'Итоги →':'Дальше →')+'</button>':order?'<button class="primary" data-check '+(complete?'':'disabled')+'>Проверить</button>':'')+'</div>';
 if(finished&&!correct&&x.type==='order'){
  root.querySelector('.answer').textContent=full;
  root.querySelector('.choices').innerHTML='';
 }
}
function check(v){
 if(finished)return;
 const x=current;
 correct=v===(x.type==='find'?x.img:x.a);wrong=correct?null:v;
 if(!correct||usedHint)mistakes.push(x);else solved++;
 finished=true;
 feedback=(correct?'Верно! ':'Посмотри ещё раз. ')+full+(!correct?'<br>'+x.hint:'');
 if(x.type==='order'&&!correct)chosen=[];
 display();
}
function summaryPage(){
 activeRound=false;
 globalThis.SafariPlayer?.setNav?.({prevLabel:pool.length>size?'Предыдущая серия':'Повторить серию',nextLabel:pool.length>size?'Следующая серия':'Повторить серию'});
 globalThis.SafariPlayer?.finish(gameTitle(),solved,queue.length);
 root.innerHTML=nav()+'<section class="exercise finish"><div>'+photo(mistakes.length?72:77)+'<div class="tag" style="justify-content:center">'+info[0]+'</div><h2>Серия пройдена!</h2><p>С первой попытки без подсказки <strong>'+solved+' из '+queue.length+'</strong></p><p>'+(mistakes.length?'Для повтора • '+mistakes.length:'Все ответы верны!')+'</p><div class="act">'+(mistakes.length?'<button class="primary" data-retry>Повторить трудные</button>':'')+(pool.length>size?'<button data-more>Следующая серия</button>':'')+'<button data-settings>Выбрать задания</button></div></div></section>';
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset;
 if('mode'in d){mode=d.mode;block=0;size=Math.min(size,[40,20,12,8].find(n=>n<=rows.filter(modes[mode][1]).length)||8);setup()}
 else if('start'in d)begin(pool.slice(size*block,size*(block+1)),'Серия '+(block+1));
 else if('random'in d)begin(shuffled(pool).slice(0,size),'Случайная серия');
 else if('retry'in d)begin(shuffled(mistakes),'Повтор');
 else if('more'in d){block=(block+1)%Math.ceil(pool.length/size);sync();begin(pool.slice(size*block,size*(block+1)),'Серия '+(block+1))}
 else if('settings'in d){if(activeRound&&(solved+mistakes.length||chosen.length||usedHint)&&!window.confirm('Выйти к настройкам? Ответы незавершённой серии не сохранятся.'))return;setup()}
 else if('next'in d)turnPage(1);
 else if('option'in d)check(opts[+d.option]);
 else if('word'in d){chosen.push(+d.word);display()}
 else if('undo'in d){chosen.splice(+d.undo,1);display()}
 else if('clear'in d){chosen=[];display()}
 else if('check'in d)check(chosen.map(i=>words[i]).join(' '));
 else if('hint'in d){usedHint=true;feedback=current.hint;display()}
 else if('speak'in d)speech(readQuestion());
});
window.addEventListener('safari-profile-change',()=>{
 if(info&&Array.isArray(rows)&&!activeRound)setup()
});
if(Object.hasOwn(topicInfo,key)&&Array.isArray(rows)){
 if(rows.filter(modes[mode][1]).length<size)size=[40,20,12,8].find(n=>n<=rows.filter(modes[mode][1]).length)||8;
 setup()
}else directory();
