'use strict';
const {topics,groups,range,shuffle,series,fill}=exams;
const $=id=>document.getElementById(id);
const app=$('app'),modal=$('modal'),paper=$('paper');
const query=new URLSearchParams(location.search);
const topic=Object.hasOwn(topics,query.get('topic'))?query.get('topic'):null;
const version=/^[1-5]$/.test(query.get('v'))?Number(query.get('v')):1;
const title=topic?topics[topic][0]:'Тесты по грамматике';
const href=(k,n)=>'?topic='+k+'&amp;v='+n;
const safe=value=>String(value).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const glyphs={
  map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16m6-14v16',
  link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zm11-2h1',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  check:'M4 13l5 5L20 6',next:'M4 12h16M13 5l7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',close:'M5 5l14 14M5 19L19 5',
  again:'M4 4v6h6M4 10A8.5 8.5 0 1 1 6 18',copy:'M9 9h12v12H9zM5 15H3V3h12v2',
  speaker:'M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 0 1 0 6M19 5a10 10 0 0 1 0 14',
  stars:'M12 2l2.5 6.7 7 .5-5.3 4.7 1.8 7-6-4-6 4 1.8-7-5.3-4.7 7-.5Z',
  pen:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
  photo:'M3 6h5l2-3h4l2 3h5v14H3Zm13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0'
};
const icon=k=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="${glyphs[k]}"/></svg>`;
const btn=(action,text,classes='',attrs='')=>`<button data-act="${action}" class="${classes}" ${attrs}>${text}</button>`;
// Inline image elements also appear on printouts with background printing disabled.
function photo(id,extra='',lazy=false){
  const x=id%4,y=Math.floor(id%16/4);
  return `<span class="shot ${extra}" aria-hidden="true"><img src="../bank/${1+Math.floor(id/16)}.webp" alt="" draggable="false" ${lazy?'loading="lazy"':''} style="left:${-2-x*104}%;top:${-2-y*104}%"></span>`;
}
function header(){
  return `<header><a class="brand" href="../index.html"><svg aria-hidden="true" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" stroke="#f4b65b" stroke-width="1.5" fill="#103332"/><path d="M27 6 21 21 9 30 15 15Z" fill="#ffca64"/><path d="M9 30 15 15 21 21Z" fill="#9ee6ce"/><circle cx="18" cy="18" r="2.2" fill="#153236"/></svg><span>Grammar <b>Safari</b></span></a>
  <nav>${topic?`<a href="index.html#${topic}">${icon('grid')}Все тесты</a>`:''}<a href="../index.html">${icon('map')}Карта</a></nav></header>`;
}
function directory(){
  const tile=k=>{
    const [name,desc,id]=topics[k];
    return `<article id="${k}" class="tile"><div class="tile-top">${photo(id,'',true)}<div><h3>${name}</h3><p>${desc}</p></div></div>
      <div class="variants"><small>Вариант</small>${range(5).map(i=>`<a aria-label="${name}, вариант ${i+1}" href="${href(k,i+1)}">${i+1}</a>`).join('')}</div></article>`;
  };
  app.innerHTML=header()+`<section class="hero">${photo(62,'cover')}<div class="hero-text">
    <div class="eyebrow">18 тем <i></i> 90 вариантов</div><h1>Тесты по грамматике</h1>
    <p>Выбери тему и вариант. В каждом тесте 12 заданий на одной странице. Слушай рассказы, ищи ошибки и раскрывай тайны по уликам.</p>
    <div class="hero-label">${icon('pen')} Без набора текста <i></i> ${icon('print')} Можно распечатать</div>
    </div></section>
    <nav class="tabs" aria-label="Группы тем">${groups.map(([label],i)=>`<a href="#group${i}">${label}</a>`).join('')}</nav>
    ${groups.map(([label,keys],i)=>`<section id="group${i}" class="group"><div class="group-title"><small>0${i+1}</small><h2>${label}</h2></div><div class="catalog">${keys.map(tile).join('')}</div></section>`).join('')}
    <footer><span>Grammar Safari</span><a href="../bank/index.html">К банку заданий ${icon('next')}</a></footer>`;
  if(location.hash)$(location.hash.slice(1))?.scrollIntoView();
}
const rows=topic?Workshop.build(topic,version,series(topic)[version-1]):[];
const draftKey=()=>['grammar-safari.tests.v3',topic,version,encodeURIComponent(globalThis.SafariPlayer?.profileKey?.()||'guest')].join('.');
let storageKey=draftKey();
const signature=rows.map(x=>[x.type,x.q,x.a,x.img]);
const correct=x=>x.type==='find'?x.img:x.a;
function itemOptions(x){
  if(x.type==='order')return x.a.split(/\s+/);
  if(x.type==='find')return x.imgs;
  if(x.type==='pairs')return x.matches.map(m=>m[1]);
  if(x.type==='radio')return x.variants;
  if(x.type==='repair')return [x.sourceRow.a,...x.sourceRow.d].map(w=>x.at?w:w.charAt(0).toUpperCase()+w.slice(1));
  if(x.type==='spell')return x.letters;
  return [x.a,...x.d];
}
const isOrder=item=>['order','spell'].includes(rows[item.id].type);
function complete(item){
  const x=rows[item.id],n=item.marks.length;
  if(x.type==='pairs')return item.marks.filter(i=>i>=0).length===x.matches.length;
  if(x.type==='radio'||x.type==='repair')return n===2;
  if(x.type==='spell')return n===x.a.length;
  if(x.type==='order')return n===item.options.length;
  return n===1;
}
function answer(item){
  const x=rows[item.id],p=item.marks,values=p.map(j=>item.options[j]);
  switch(x.type){
    case 'order': return values.join(' ');
    case 'spell': return values.join('');
    case 'pairs': return x.matches.map(([s],n)=>s+' → '+(values[n]||'—')).join(' · ');
    case 'radio': return values.join(' ');
    case 'repair':return p.length===1?'Выбрано слово «'+x.tokens[p[0]]+'»':x.tokens.map((w,i)=>i===p[0]?w.replace(/[a-zA-Z'’]+/,values[1]==='∅'?'':values[1]):w).join(' ').replace(/ +/g,' ').replace(/ ([.?!])/g,'$1').trim();
    default:return values[0];
  }
}
function right(item){
  if(!complete(item))return false;
  const x=rows[item.id];
  if(x.type==='repair')return item.marks[0]===x.at&&item.options[item.marks[1]].toLowerCase()===x.sourceRow.a.toLowerCase();
  if(x.type==='radio')return item.marks.every(i=>x.keys.includes(item.options[i]));
  return answer(item)===correct(x);
}
const count=list=>list.filter(complete).length;
const score=list=>list.filter(right).length;
const missed=list=>list.filter(x=>!right(x));
const makeItem=id=>{
  const x=rows[id];
  const options=shuffle(itemOptions(x));
  if(x.type==='order'&&options.join(' ')===x.a)options.push(options.shift());
  if(x.type==='pairs'&&options.every((o,n)=>o===x.matches[n][1]))options.push(options.shift());
  return {id,options,marks:[]};
};
function validMarks(item){
  const x=rows[item.id],p=item.marks;
  if(!p.every(Number.isInteger))return false;
  if(x.type==='repair')return p.length<=2&&p.every((v,n)=>v>=0&&v<(n===0?x.tokens.length:item.options.length));
  if(x.type==='pairs')return p.length<=3&&p.every(v=>v>=-1&&v<3);
  const max=x.type==='spell'?x.a.length:x.type==='order'?item.options.length:x.type==='radio'?2:1;
  return p.every(j=>j>=0&&j<item.options.length)&&new Set(p).size===p.length&&p.length<=max;
}

let initial=[],items=[],index=0,repeat=false,submitted=false,toastTimer,printMode='',printing=false;
const gameTitle=()=>title+' · Тест '+version+(repeat?' · Повтор · '+items.length:'');
function readQuestion(){
  const item=items[index],row=rows[item.id];
  if(submitted)return fill(row);
  if(row.type==='pairs')return /[а-яё]/i.test(row.matches[0][0])?item.options.join('. '):row.q;
  if(row.type==='radio')return row.q;
  return row.type==='order'?(item.marks.length?answer(item):item.options.join(', ')):row.q.replace('___',' blank ');
}
const adjacent=step=>(version-1+step+5)%5+1;
function turnPage(direction){
  if(modal.open)return;
  if(submitted){
    if(repeat&&direction<0)return original();
    const target=adjacent(direction);
    if(window.confirm('Открыть вариант '+target+'? Разбор этой попытки закроется.'))location.assign('?topic='+topic+'&v='+target);
  }else if(direction>0&&index===items.length-1)confirmSubmit();
  else if(direction<0&&index===0)toTop();
  else go(index+direction);
}
function startPlayer(){
  globalThis.SafariPlayer?.start(gameTitle(),{canSwitchProfile:true,
    prev:()=>turnPage(-1),next:()=>turnPage(1),read:readQuestion,
    prevLabel:'Назад',nextLabel:'Дальше',
    viewOnly:submitted?{score:score(items),max:items.length}:null
  });
}
function begin(){
  initial=range(rows.length).map(makeItem);items=initial;index=0;repeat=false;submitted=false;
  startPlayer();
}
function save(){
  // Isolate unfinished attempts within this tab by the current game alias.
  if(repeat||submitted)return;
  try{sessionStorage.setItem(storageKey,JSON.stringify({signature,items,index}))}catch{}
}
function forget(){try{sessionStorage.removeItem(storageKey)}catch{}}
function resume(){
  begin();
  try{
    const draft=JSON.parse(sessionStorage.getItem(storageKey));
    const key=o=>JSON.stringify(o);
    if(!draft||key(draft.signature)!==key(signature)||!Array.isArray(draft.items)||draft.items.length!==rows.length)return;
    const valid=draft.items.every((v,i)=>v.id===i&&Array.isArray(v.options)&&Array.isArray(v.marks)
      &&key(v.options.slice().sort())===key(itemOptions(rows[i]).slice().sort())
      &&validMarks(v));
    if(valid&&Number.isInteger(draft.index)&&draft.items[draft.index]){
      items=initial=draft.items;index=draft.index;
    }
  }catch{}
}
function retry(){
  const errors=missed(items);
  if(!errors.length)return;
  items=errors.map(item=>makeItem(item.id));index=0;repeat=true;submitted=false;
  startPlayer();
  display();toTop();
}
function original(){
  items=initial;index=0;repeat=false;submitted=true;startPlayer();results();toTop();
}
function toTop(){window.scrollTo(0,0)}
function toast(text){
  const box=$('toast');clearTimeout(toastTimer);
  box.textContent=text;box.classList.add('visible');
  toastTimer=setTimeout(()=>box.classList.remove('visible'),2600);
}
function openDialog(heading,content){
  modal.innerHTML=`<div class="dialogbar"><h2 id="modal-heading">${heading}</h2>${btn('cancel',icon('close'),'square','aria-label="Закрыть"')}</div>${content}`;
  modal.showModal();
}
function confirmSubmit(){
  pauseStory();
  const pending=items.map((item,i)=>complete(item)?null:i).filter(j=>j!=null);
  const title=repeat?'Завершить повтор?':'Сдать тест?';
  const review=pending.length?`<p>Остались задания без полного ответа. Они не принесут баллов.</p>
    <div class="pending">${pending.map(j=>btn('jump',String(items[j].id+1),'','data-i="'+j+'"')).join('')}</div>`
    :'<p>Все ответы на месте. После сдачи откроется разбор.</p>';
  openDialog(title,`<strong>Готово ${count(items)} из ${items.length}</strong>${review}
    <div class="actions">${btn('cancel','Вернуться')}${btn('submit',icon('check')+(repeat?'Проверить':'Сдать'),'primary')}</div>`);
}
function resetDialog(){
  openDialog('Начать заново?',`<p>Ответы в этом варианте сотрутся. Задания останутся теми же.</p><div class="actions">${btn('cancel','Отмена')}${btn('reset','Начать заново','primary')}</div>`);
}
function instruction(x){
  const extra=x.type==='order'&&x.q!==x.a&&/[А-Яа-яЁё]/.test(x.q)?x.q+' ':'';
  return safe(extra+x.ru);
}
const prompt=x=>['order','repair','pairs','radio'].includes(x.type)?'':`<p class="question" lang="en">${safe(x.q).replace('___','<em>___</em>')}</p>`;
const label=v=>v==='∅'?'∅ Без слова':safe(v);
function visual(x){
  if(x.podium)return `<div class="podium">${x.podium.map(([id,n,v])=>`<div>${photo(id)}<b lang="en">${safe(n)}</b><strong>${safe(v)}</strong></div>`).join('')}</div>`;
  if(x.type==='find')return '';
  return x.img!=null?photo(x.img,'scene'):x.art?`<div class="art" aria-hidden="true">${safe(x.art)}</div>`:'';
}
function optionsView(item){
  const x=rows[item.id],picks=item.marks,pics=x.type==='find';
  if(isOrder(item))return `<div class="compose" aria-label="Твой ответ" lang="en">${picks.map((j,i)=>btn('undo',safe(item.options[j]),'token','data-i="'+i+'" title="Убрать слово"')).join('')||'<span lang="ru">Нажми на первое слово</span>'}</div>
    <div class="pool" lang="en">${item.options.map((w,i)=>btn('word',safe(w),'token','data-i="'+i+'" '+(picks.includes(i)?'disabled':''))).join('')}</div>`;
  return `<div class="options ${pics?'pictures':''}" lang="en">${item.options.map((v,i)=>{
    const selected=picks.includes(i),letter='ABCDE'[i];
    return btn('pick',`<b class="letter">${selected?icon('check'):letter}</b>${pics?photo(v):label(v)}`,'answer-btn',
      `data-i="${i}" aria-pressed="${selected}" ${pics?'aria-label="Картинка '+letter+'"':''}`);
  }).join('')}</div>`;
}
const typeName=x=>({order:'Собери фразу',find:'Фотоохота',pairs:'Найди пары',repair:'Редактор',radio:'Радиосводка',spell:'Секретное слово',case:'Расследование'}[x.type]||(x.podium?'Сравни карточки':x.q.includes('___')?'Заполни пропуск':'Выбери ответ'));
const started=item=>item.marks.some(n=>n>=0);
function choicesFor(item){
  const x=rows[item.id],p=item.marks;
  switch(x.type){
    case 'pairs':
      return `<div class="matching">${x.matches.map(([stem],n)=>`<label>
        <span>${safe(stem)}</span><select data-pair="${n}" aria-label="${safe(stem)}" class="${p[n]>=0?'paired':''}">
        <option value="-1">Выбери пару</option>${item.options.map((v,j)=>`<option value="${j}" ${p[n]===j?'selected':''}>${safe(v)}</option>`).join('')}</select>
      </label>`).join('')}</div>
      <p class="pair-note" role="status">${duplicatePairs(p)?'Одна карточка выбрана дважды. Проверь пары.':''}</p>`;
    case 'case':
      return `<div class="casegrid">${item.options.map((name,i)=>{
        const c=x.cards.find(c=>c.name===name);
        return btn('pick',`<b>${p[0]===i?icon('check'):''} ${safe(c.name)}</b><span>${safe(c.left)}</span><span>${safe(c.right)}</span>`,'answer-btn',`data-i="${i}" aria-pressed="${p[0]===i}"`);
      }).join('')}</div>`;
    case 'radio':
      return `<div class="dispatch">${item.options.map((text,i)=>btn('pick',`<b class="letter">${p.includes(i)?icon('check'):'ABCD'[i]}</b><span lang="en">${safe(text)}</span>`,'answer-btn',`data-i="${i}" aria-pressed="${p.includes(i)}"`)).join('')}</div>
      <p role="status" class="pair-note">Отмечено ${p.length} из 2</p>`;
    case 'repair':
      return `<div class="fix-line" lang="en">${x.tokens.map((w,j)=>btn('locate',safe(w),'token',`data-i="${j}" aria-pressed="${p[0]===j}"`)).join('')}</div>
        <div class="replacements">${p.length?`<span>Замени «${safe(x.tokens[p[0]])}»</span><div class="options">${item.options.map((opt,n)=>btn('replace',label(opt),'answer-btn',`data-i="${n}" aria-pressed="${p[1]===n}"`)).join('')}</div>`:'<span>Сначала найди ошибку в предложении.</span>'}
        ${p.length===2?`<p lang="en">${safe(answer(item))}</p>`:''}</div>`;
    case 'spell':
      return `<div class="compose spell" aria-label="Слово" lang="en">${range(x.a.length).map(n=>n<p.length?btn('undo',safe(item.options[p[n]]),'token',`data-i="${n}" title="Убрать букву"`):'<span aria-hidden="true">·</span>').join('')}</div>
      <div class="pool spell" lang="en">${item.options.map((w,i)=>btn('word',safe(w),'token',`data-i="${i}" ${p.includes(i)||complete(item)?'disabled':''}`)).join('')}</div>`;
    default:return optionsView(item);
  }
}
function duplicatePairs(marks){
  const used=marks.filter(n=>n>=0);
  return new Set(used).size!==used.length;
}
function soundLine(x){
  return x.type==='radio'?`<div class="radio-bar"><audio controls preload="metadata" aria-label="Послушать рассказ" src="${x.source}"></audio>
     <button data-act="slow" aria-pressed="false" class="quiet">Медленнее</button></div>
     <details class="transcript"><summary>Текст записи</summary><p lang="en">${safe(x.q)}</p></details>`:'';
}
function renderTask(item,i){
  const x=rows[item.id],find=x.type==='find';
  return `<section class="task kind-${x.type} ${complete(item)?'answered':''}" data-row="${i}" id="item-${i}" tabindex="-1" aria-labelledby="job-${i}">
    <div class="taskhead"><h2 class="status" id="job-${i}"><span class="no">${item.id+1}</span>${typeName(x)}</h2>
      <div class="actions">${x.type==='radio'?'':btn('listen',icon('speaker')+'<span>Слушать</span>','text-btn','aria-label="Слушать задание '+(item.id+1)+'"')}
      ${btn('clear',icon('again')+'<span>Очистить</span>','text-btn','aria-label="Очистить задание '+(item.id+1)+'" '+(started(item)?'':'disabled'))}</div></div>
    <div class="taskbody ${x.img!=null&&!find&&!x.podium?'split':''} ${x.podium?'scoreboard':''}">
      ${visual(x)}<div class="content">
        <p class="instruction">${instruction(x)}</p>${prompt(x)}${soundLine(x)}
        <div class="interactive">${choicesFor(item)}</div>
      </div>
    </div>
  </section>`;
}
const stepClass=item=>complete(item)?'done':started(item)?'partial':'';
const stepLabel=item=>'Задание '+(item.id+1)+', '+(complete(item)?'готово':started(item)?'начато':'без ответа');
function steps(){
  return `<nav class="steps" aria-label="Задания">${items.map((item,i)=>btn('jump',String(item.id+1),stepClass(item),
      `data-i="${i}" aria-label="${stepLabel(item)}" ${i===index?'aria-current="step"':''}`)).join('')}</nav>`;
}
const shareBtn=()=>btn('link',icon('link')+'Ссылка','quiet','title="Скопировать ссылку на вариант"');
const printBtn=(mode,text)=>btn(mode,icon('print')+text,'quiet');
function measurePlayer(){
  const toolbar=document.querySelector('safari-player');
  const top=toolbar&&getComputedStyle(toolbar).position==='sticky'?Math.ceil(toolbar.getBoundingClientRect().height):0;
  document.documentElement.style.setProperty('--toolbar',top+'px');
}
function jumpMargin(){
  const tracker=app.querySelector('.tracker');
  return (parseFloat(document.documentElement.style.getPropertyValue('--toolbar'))||0)+(tracker&&getComputedStyle(tracker).display==='flex'&&getComputedStyle(tracker).position==='sticky'?tracker.offsetHeight:0)+12;
}
function setActive(i){
  if(!items[i]||submitted)return;
  index=i;
  app.querySelector('.steps [aria-current]')?.removeAttribute('aria-current');
  app.querySelector(`.steps [data-i="${i}"]`)?.setAttribute('aria-current','step');
  globalThis.SafariPlayer?.setNav?.({prevLabel:i?'Назад':'Начало',nextLabel:i===items.length-1?(repeat?'Проверить':'Сдать тест'):'Дальше'});
}
function updateBar(){
  const ready=count(items);
  $('tally').textContent=ready+' из '+items.length;
  $('meter').value=ready;
  $('unanswered').hidden=ready===items.length;
}
function display(){
  const caption=repeat?'Завершить повтор':'Сдать тест';
  app.innerHTML=header()+`<div class="pagehead">
    <div><div class="eyebrow">Вариант ${version}${repeat?' · Повтор ошибок':''}</div><h1>${title}</h1></div>
    <div class="actions">${repeat?btn('original',icon('back')+'К результату'):shareBtn()+printBtn('blank','Печать')}</div>
    </div><div class="testpage">
      <aside class="tracker" aria-label="Готовность теста">
        <div class="tracker-head"><span>Выполнено</span><strong id="tally" aria-live="polite"></strong></div>
        <progress id="meter" aria-label="Готовые задания" value="0" max="${items.length}"></progress>
        ${steps()}
        <div class="sheet-actions">${btn('unanswered','К пропуску','quiet','id="unanswered"')+btn('finish',caption,'primary')}</div>
        <p>Листай вниз или нажми номер задания. До сдачи ответы можно изменить.</p>
      </aside>
      <div class="sheet">${items.map(renderTask).join('')}
        <div class="end-sheet">${repeat?btn('original','К результату','quiet'):btn('startOver',icon('again')+'Сначала','quiet')}
        ${btn('finish',icon('check')+caption,'primary')}</div>
      </div></div>`;
  measurePlayer();setActive(index);updateBar();save();
}
function updateTask(item,focus=''){
  const task=$('item-'+index);
  task.querySelector('.interactive').innerHTML=choicesFor(item);
  task.querySelector('[data-act=clear]').disabled=!started(item);
  task.classList.toggle('answered',complete(item));
  const step=app.querySelector(`.steps [data-i="${index}"]`);
  step.className=stepClass(item);step.setAttribute('aria-label',stepLabel(item));
  updateBar();
  if(focus)task.querySelector(focus)?.focus({preventScroll:true});
  save();
}
let frame;
window.addEventListener('scroll',()=>{
  if(!topic||submitted||modal.open||frame)return;
  frame=requestAnimationFrame(()=>{
    frame=null;
    if(submitted||!app.querySelector('.sheet'))return;
    const target=jumpMargin()+Math.min(130,innerHeight*.23);
    let at=0;
    for(const block of app.querySelectorAll('.sheet .task')){
      if(block.getBoundingClientRect().top<=target)at=Number(block.dataset.row);
    }
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4){
      const current=$('item-'+index);
      at=current&&current.contains(document.activeElement)&&current.getBoundingClientRect().top>=jumpMargin()-4?index:items.length-1;
    }
    if(at!==index){setActive(at);save()}
  });
},{passive:true});
window.addEventListener('resize',measurePlayer);
document.fonts?.ready.then(measurePlayer);
function pauseStory(){
  app.querySelectorAll('.sheet audio').forEach(audio=>audio.pause());
}
app.addEventListener('play',e=>{if(e.target.matches('audio'))globalThis.SafariPlayer?.stop()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseStory()});
window.addEventListener('pagehide',pauseStory);

function responseText(item){
  if(!started(item))return 'Без ответа';
  if(rows[item.id].type==='find')return 'Кадр '+('ABCDE'[item.marks[0]]);
  const value=answer(item);
  return (value==='∅'?'∅ Без слова':value)+(complete(item)?'':' (не завершено)');
}
function keyText(item){
  const x=rows[item.id];
  if(x.type==='find')return 'Кадр '+('ABCDE'[item.options.indexOf(x.img)]);
  return x.type==='choice'||x.type==='case'?responseText({...item,marks:[item.options.indexOf(x.a)]}):x.a;
}
function contextNote(x,print=false) {
  if(x.type==='repair')return '<p class="source-text" lang="en">'+safe(x.q)+'</p>';
  if(x.type==='radio')return print?'<p class="source-text" lang="en">'+safe(x.q)+'</p>':'';
  if(x.type==='case')return '<p class="source-text">'+x.cards.map(c=>safe(c.name+' · '+c.left+' · '+c.right)).join('<br>')+'</p>';
  if(x.type==='pairs'&&print)return '<ol>'+x.matches.map(m=>'<li>'+safe(m[0])+' ______</li>').join('')+'</ol>';
  return '';
}
function detail(item,forPrint=false){
  const x=rows[item.id],ok=right(item),found=x.type==='find';
  const picture=found?`<div class="frame-pair">${item.marks.length&&!ok?`<figure>${photo(answer(item))}<figcaption>Твой выбор</figcaption></figure>`:''}
    <figure>${photo(x.img)}<figcaption>Нужный кадр</figcaption></figure></div>`:visual(x);
  return `<article class="detail ${ok?'good':'wrong'}">
    <div class="detail-top"><b>№ ${item.id+1}</b><span>${icon(ok?'check':'pen')}${ok?'Верно':complete(item)?'Исправь ответ':'Без полного ответа'}</span></div>
    <div class="detail-body">${picture} <div>
      <p class="instruction">${instruction(x)}</p>${prompt(x)}${contextNote(x)}
      <p class="your">Твой ответ <b>${safe(responseText(item))}</b></p>
      ${!ok?`<p class="key">Верный ответ <b>${safe(keyText(item))}</b></p>`:''}
      ${x.type==='choice'?`<p class="full" lang="en">${safe(fill(x))}</p>`:''}
      <p class="why">${safe(x.hint)}</p>
      ${forPrint?'':btn('reviewVoice',icon('speaker')+'Слушать','text-btn','data-i="'+item.id+'"')}
    </div></div></article>`;
}
function results(){
  globalThis.SafariPlayer?.setNav?.({prevLabel:repeat?'К результату':'Вариант '+adjacent(-1),nextLabel:'Вариант '+adjacent(1)});
  const points=score(items),total=items.length,percent=Math.round(100*points/total),errors=total-points;
  const unfilled=total-count(items);
  const mood=errors===0?'Все ответы верны!':repeat?'Повтор завершён':'Тест завершён';
  const retryBtn=errors?btn('retry',icon('again')+'Повторить ошибки','primary'):'';
  const more=btn('nextVersion','Вариант '+adjacent(1)+' '+icon('next'),errors?'':'primary');
  app.innerHTML=header()+`<section class="summary">
    <div class="ring" style="--pct:${percent}%"><div><strong>${points}<small> / ${total}</small></strong><span>${percent}%</span></div></div>
    <div><div class="eyebrow">${title} · Вариант ${version}</div><h1>${mood}</h1>
      <p>${repeat?'Первый результат '+score(initial)+' из '+initial.length+'. ':''}${errors?'Нужно разобрать '+errors+' из '+total+'.':'Каждое задание выполнено верно.'} ${unfilled?'Без полного ответа '+unfilled+'.':''}</p>
      <div class="actions">${retryBtn}${repeat?btn('original',icon('back')+'К первому результату'):more}</div></div>
      ${photo(errors?53:72,'reward')}</section>
    <div class="actions reports">${btn('report',icon('copy')+'Скопировать результат')}${printBtn('reviewPrint','Печать разбора')}${printBtn('blank','Пустой тест')}${shareBtn()}</div>
    <div class="review-heading"><h2>Разбор заданий</h2>${errors&&points?btn('filter','Только ошибки','quiet','aria-pressed="false"'):''}</div>
    <section class="details" id="details">${items.map(item=>detail(item)).join('')}</section>
    <footer><a href="index.html#${topic}">${icon('back')} Все тесты</a>${retryBtn}${repeat?btn('original','К результату'):btn('reset','Пройти заново')}</footer>`;
}
function report(){
  const summary=(name,list)=>{
    const tally=score(list),pct=Math.round(tally/list.length*100);
    const issues=missed(list).map(item=>`№ ${item.id+1} · ${responseText(item)} → ${keyText(item)} · ${fill(rows[item.id])}`);
    return [name+' · '+tally+' из '+list.length+' ('+pct+'%)',...issues].join('\n');
  };
  return ['Grammar Safari · '+title+' · Вариант '+version,summary('Тест',initial),
    repeat?summary('Повтор ошибок',items):'',permalink()].filter(Boolean).join('\n');
}
function permalink(){
  const url=new URL(location.href);
  url.hash='';url.search='?topic='+topic+'&v='+version;
  return url.href;
}
async function copyText(text,what){
  try{
    await navigator.clipboard.writeText(text);
    toast(what==='Ссылка'?'Ссылка скопирована':'Результат скопирован');
  }catch{
    openDialog(what,`<p>Скопируй выделенный текст.</p><textarea id="copytext" readonly rows="${what==='Ссылка'?3:8}">${safe(text)}</textarea><div class="actions">${btn('cancel','Закрыть','primary')}</div>`);
    $('copytext').select();
  }
}
function speak(text){
  if(globalThis.SafariPlayer?.say)return globalThis.SafariPlayer.say(text);
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang='en-GB';u.rate=.82;
    u.voice=speechSynthesis.getVoices().find(v=>/^en-GB/i.test(v.lang))||null;
    u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Озвучка недоступна на этом устройстве.')};
    speechSynthesis.speak(u);
  }catch{toast('Озвучка недоступна на этом устройстве.')}
}
function blankQuestion(item){
  const x=rows[item.id],order=isOrder(item),find=x.type==='find';
  const answers=item.options.map((v,i)=>find?`<figure>${photo(v)}<b>○ ${'ABCDE'[i]}</b></figure>`:
    `<span>${order?'':'○ '+('ABCDE'[i])+'. '}${label(v)}</span>`).join('');
  return `<article class="paper-row"><b>${item.id+1}.</b>${visual(x)}
    <div><p>${instruction(x)}</p>${prompt(x)}${contextNote(x,true)}<div class="print-options ${find?'print-photos':''}">${answers}</div>${order?'<div class="line"></div>':''}</div>
  </article>`;
}
function preparePrint(mode){
  if(!topic)return;
  const review=mode==='reviewPrint'&&submitted;
  const lead=review?`${repeat?'Повтор ошибок':'Разбор'} · ${score(items)} из ${items.length} верно`:
    'Прочитай условия. Укажи буквы ответов, запиши слова и фразы на линиях. Для радиосводки прочитай текст.';
  paper.innerHTML=`<h2>Grammar Safari · ${title} · Вариант ${version}</h2><p>${lead}</p>`+
    (review?items.map(item=>detail(item,true)):initial.map(blankQuestion)).join('');
}
function printPage(mode){
  printMode=mode;printing=true;preparePrint(mode);
  window.print();
}
window.addEventListener('beforeprint',()=>preparePrint(printing?printMode:(submitted?'reviewPrint':'blank')));
window.addEventListener('afterprint',()=>{printing=false;printMode='';paper.innerHTML=''});
function go(i){
  if(i<0||i>=items.length||submitted)return;
  if(modal.open)modal.close();
  setActive(i);save();
  const task=$('item-'+i);
  if(!task)return;
  task.focus({preventScroll:true});
  window.scrollTo({top:Math.max(0,scrollY+task.getBoundingClientRect().top-jumpMargin()),behavior:'instant'});
}
function handle(action,i){
  const item=items[index];
  if(!topic)return;
  if(action==='cancel')return modal.close();
  if(action==='link')return copyText(permalink(),'Ссылка');
  if(action==='blank')return printPage('blank');
  if(action==='reset'){
    if(modal.open)modal.close();
    forget();begin();display();toTop();return;
  }
  if(action==='original'&&repeat)return original();
  if(submitted){
    if(action==='nextVersion')return turnPage(1);
    if(action==='report')return copyText(report(),'Результат');
    if(action==='reviewPrint')return printPage('reviewPrint');
    if(action==='reviewVoice')return speak(fill(rows[i]));
    if(action==='retry')return retry();
    if(action==='filter'){
      const active=$('details').classList.toggle('errors-only');
      const b=app.querySelector('[data-act="filter"]');
      b.setAttribute('aria-pressed',String(active));b.textContent=active?'Все задания':'Только ошибки';
    }
    return;
  }
  if(action==='unanswered')return go(items.findIndex(it=>!complete(it)));
  if(action==='finish')return confirmSubmit();
  if(action==='submit'&&modal.open){
    modal.close();submitted=true;forget();results();toTop();
    globalThis.SafariPlayer?.finish(gameTitle(),score(items),items.length);
    return;
  }
  if(action==='startOver')return resetDialog();
  if(action==='jump')return go(i);
  if(action==='next')return go(index+1);
  if(action==='back')return go(index-1);
  const x=rows[item.id];
  if(action==='listen'){pauseStory();return speak(readQuestion())}
  if(action==='slow'){
    const task=$('item-'+index),audio=task.querySelector('audio'),button=task.querySelector('[data-act=slow]');
    const slow=button.getAttribute('aria-pressed')!=='true';
    audio.defaultPlaybackRate=audio.playbackRate=slow ? 0.8 : 1;
    button.textContent=slow?'Медленно · 0,8×':'Медленнее';
    button.setAttribute('aria-pressed',String(slow));return;
  }
  if(action==='locate'){item.marks=[i];return updateTask(item,'[data-act=locate][data-i="'+i+'"]')}
  if(action==='replace'){item.marks[1]=i;return updateTask(item,'[data-act=replace][data-i="'+i+'"]')}
  if(action==='pick'&&!isOrder(item)&&i>=0&&i<item.options.length){
    if(x.type==='radio'){
      if(item.marks.includes(i))item.marks=item.marks.filter(n=>n!==i);
      else if(item.marks.length<2)item.marks.push(i);
      else return toast('Сними отметку с одного ответа, чтобы выбрать другой.');
    }else item.marks=[i];
    return updateTask(item,'[data-act="pick"][data-i="'+i+'"]');
  }
  if(action==='word'&&isOrder(item)&&!item.marks.includes(i)&&i>=0&&i<item.options.length){
    if(complete(item))return;
    item.marks.push(i);return updateTask(item,complete(item)?'[data-act=undo]:last-child':'[data-act=word]:not(:disabled)');
  }
  if(action==='undo'&&isOrder(item)){
    const [j]=item.marks.splice(i,1);return updateTask(item,'[data-act="word"][data-i="'+j+'"]');
  }
  if(action==='clear'){item.marks=[];updateTask(item);$('item-'+index).focus({preventScroll:true})}
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-act]');
  if(!button||button.disabled)return;
  const task=button.closest('[data-row]');
  if(task)setActive(Number(task.dataset.row));
  handle(button.dataset.act,Number(button.dataset.i));
});
app.addEventListener('change',e=>{
  const field=e.target.closest('select[data-pair]');
  if(!field||submitted)return;
  setActive(+field.closest('[data-row]').dataset.row);
  const item=items[index],n=Number(field.dataset.pair);
  while(item.marks.length<=n)item.marks.push(-1);
  item.marks[n]=Number(field.value);
  updateTask(item,'[data-pair="'+n+'"]');
});
app.addEventListener('click',e=>{
  if(submitted&&e.target.closest('a[href]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!window.confirm('Закрыть текущий разбор и перейти в другой раздел?'))e.preventDefault()
});
window.addEventListener('safari-profile-change',()=>{
  if(!topic||draftKey()===storageKey)return;
  storageKey=draftKey();
  if(modal.open)modal.close();
  paper.innerHTML='';resume();display();toTop()
});
if(topic){
  document.title=title+' • Вариант '+version+' • Grammar Safari';
  resume();display();
  const toolbar=document.querySelector('safari-player');
  if(toolbar&&window.ResizeObserver)new ResizeObserver(measurePlayer).observe(toolbar);
  if(index&&!location.hash)requestAnimationFrame(()=>go(index));
}else directory();
