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
    <p>Выбери тему и номер варианта. В каждом тесте 12 заданий. Ответы можно менять до сдачи.</p>
    <div class="hero-label">${icon('pen')} Без набора текста <i></i> ${icon('print')} Можно распечатать</div>
    </div></section>
    <nav class="tabs" aria-label="Группы тем">${groups.map(([label],i)=>`<a href="#group${i}">${label}</a>`).join('')}</nav>
    ${groups.map(([label,keys],i)=>`<section id="group${i}" class="group"><div class="group-title"><small>0${i+1}</small><h2>${label}</h2></div><div class="catalog">${keys.map(tile).join('')}</div></section>`).join('')}
    <footer><span>Grammar Safari</span><a href="../bank/index.html">К банку заданий ${icon('next')}</a></footer>`;
  if(location.hash)$(location.hash.slice(1))?.scrollIntoView();
}
const rows=topic?series(topic)[version-1]:[];
const draftKey=()=>['grammar-safari.tests.v2',topic,version,encodeURIComponent(globalThis.SafariPlayer?.profileKey?.()||'guest')].join('.');
let storageKey=draftKey();
const signature=rows.map(x=>[x.q,x.a,x.img]);
const correct=x=>x.type==='find'?x.img:x.a;
const itemOptions=x=>x.type==='order'?x.a.split(/\s+/):x.type==='find'?x.imgs:[x.a,...x.d];
const isOrder=item=>rows[item.id].type==='order';
const complete=item=>isOrder(item)?item.marks.length===item.options.length:item.marks.length===1;
const answer=item=>isOrder(item)?item.marks.map(j=>item.options[j]).join(' '):item.options[item.marks[0]];
const right=item=>complete(item)&&answer(item)===correct(rows[item.id]);
const count=list=>list.filter(complete).length;
const score=list=>list.filter(right).length;
const missed=list=>list.filter(x=>!right(x));
const makeItem=id=>{
  const x=rows[id];
  const options=shuffle(itemOptions(x));
  if(x.type==='order'&&options.join(' ')===x.a)options.push(options.shift());
  return {id,options,marks:[]};
};
let initial=[],items=[],index=0,repeat=false,submitted=false,toastTimer,printMode='',printing=false;
const gameTitle=()=>title+' · Тест '+version+(repeat?' · Повтор · '+items.length:'');
function readQuestion(){
  const item=items[index],row=rows[item.id];
  if(submitted)return fill(row);
  return isOrder(item)?(item.marks.length?answer(item):item.options.join(', ')):row.q.replace('___',' blank ');
}
const adjacent=step=>(version-1+step+5)%5+1;
function turnPage(direction){
  if(modal.open)return;
  if(submitted){
    if(repeat&&direction<0)return original();
    const target=adjacent(direction);
    if(window.confirm('Открыть вариант '+target+'? Разбор этой попытки закроется.'))location.assign('?topic='+topic+'&v='+target);
  }else if(direction>0&&index===items.length-1)confirmSubmit();
  else if(direction<0&&index===0)globalThis.SafariPlayer?.hint?.('Первое задание. Выбери номер, чтобы перейти к нему.');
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
      &&v.marks.every(j=>Number.isInteger(j)&&j>=0&&j<v.options.length)
      &&new Set(v.marks).size===v.marks.length&&(isOrder(v)||v.marks.length<=1));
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
  const pending=items.map((item,i)=>complete(item)?null:i).filter(j=>j!=null);
  const title=repeat?'Завершить повтор?':'Сдать тест?';
  const review=pending.length?`<p>Остались задания без полного ответа. Они не принесут баллов.</p>
    <div class="pending">${pending.map(j=>btn('jump',String(j+1),'','data-i="'+j+'"')).join('')}</div>`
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
const prompt=x=>x.type==='order'?'':`<p class="question" lang="en">${safe(x.q).replace('___','<em>___</em>')}</p>`;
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
function steps(){
  return `<nav class="steps" aria-label="Задания">${items.map((item,i)=>{
    const ready=complete(item),active=i===index;
    const description=ready?'готово':item.marks.length?'начато':'без ответа';
    return btn('jump',String(i+1),ready?'done':item.marks.length?'partial':'',
      `data-i="${i}" aria-label="Задание ${i+1}, ${description}" ${active?'aria-current="step"':''}`);
  }).join('')}</nav>`;
}
const shareBtn=()=>btn('link',icon('link')+'Ссылка','quiet','title="Скопировать ссылку на вариант"');
const printBtn=(mode,text)=>btn(mode,icon('print')+text,'quiet');
function display(focus=''){
  const item=items[index],x=rows[item.id],order=isOrder(item),find=x.type==='find';
  const last=index===items.length-1,done=count(items);
  globalThis.SafariPlayer?.setNav?.({prevLabel:index===0?'Первое задание':'Назад',nextLabel:last?(repeat?'Завершить повтор':'Сдать тест'):'Дальше'});
  const label=order?'Собери фразу':find?'Найди картинку':x.podium?'Сравни карточки':x.q.includes('___')?'Заполни пропуск':'Выбери ответ';
  app.innerHTML=header()+`<div class="pagehead">
    <div><div class="eyebrow">Вариант ${version}${repeat?' · Повтор ошибок':''}</div><h1>${title}</h1></div>
    <div class="actions">${repeat?btn('original',icon('back')+'К результату'):shareBtn()+printBtn('blank','Печать')}</div>
    </div><div class="tracker">${steps()}<strong>${done} из ${items.length}</strong></div>
    <section class="task">
      <div class="taskhead"><span class="status">${repeat?'№ '+(item.id+1)+' в тесте':'Задание '+(index+1)}<i></i> ${label}</span>
      <div class="actions">${btn('listen',icon('speaker')+'Слушать','text-btn')}${btn('clear',icon('again')+'Очистить','text-btn',item.marks.length?'':'disabled')}</div></div>
      <div class="taskbody ${x.img!=null&&!find&&!x.podium?'split':''} ${x.podium?'scoreboard':''}">
        ${visual(x)}<div class="content">
          <p class="instruction">${instruction(x)}</p>${prompt(x)}${optionsView(item)}
        </div></div>
    </section>
    <div class="move">${btn('back',icon('back')+'Назад','',index===0?'disabled':'')}
      <span class="pager">${index+1} / ${items.length}</span>
      ${last?btn('finish',repeat?'Завершить повтор':'Сдать тест','primary'):btn('next','Дальше'+icon('next'),'primary')}</div>
    <footer><span>${order?'Чтобы убрать слово, нажми на него в ответе.':'Ответ можно изменить до сдачи.'}</span>
      ${!last?btn('finish',repeat?'Завершить повтор':'Сдать тест','text-btn'):''}
      ${!repeat?btn('startOver',icon('again')+'Сначала','text-btn'):''}</footer>`;
  if(focus)app.querySelector(focus)?.focus({preventScroll:true});
  save();
}
function responseText(item){
  if(!item.marks.length)return 'Без ответа';
  if(rows[item.id].type==='find')return 'Кадр '+('ABCDE'[item.marks[0]]);
  const value=answer(item);
  return (value==='∅'?'∅ Без слова':value)+(complete(item)?'':' (не завершено)');
}
function keyText(item){
  const x=rows[item.id];
  if(x.type==='find')return 'Кадр '+('ABCDE'[item.options.indexOf(x.img)]);
  return x.type==='order'?x.a:responseText({...item,marks:[item.options.indexOf(x.a)]});
}
function detail(item,forPrint=false){
  const x=rows[item.id],ok=right(item),found=x.type==='find';
  const picture=found?`<div class="frame-pair">${item.marks.length&&!ok?`<figure>${photo(answer(item))}<figcaption>Твой выбор</figcaption></figure>`:''}
    <figure>${photo(x.img)}<figcaption>Нужный кадр</figcaption></figure></div>`:visual(x);
  return `<article class="detail ${ok?'good':'wrong'}">
    <div class="detail-top"><b>№ ${item.id+1}</b><span>${icon(ok?'check':'pen')}${ok?'Верно':complete(item)?'Исправь ответ':'Без полного ответа'}</span></div>
    <div class="detail-body">${picture} <div>
      <p class="instruction">${instruction(x)}</p>${prompt(x)}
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
    <div><p>${instruction(x)}</p>${prompt(x)}<div class="print-options ${find?'print-photos':''}">${answers}</div>${order?'<div class="line"></div>':''}</div>
  </article>`;
}
function preparePrint(mode){
  if(!topic)return;
  const review=mode==='reviewPrint'&&submitted;
  const lead=review?`${repeat?'Повтор ошибок':'Разбор'} · ${score(items)} из ${items.length} верно`:
    'Обведи один вариант ответа. Фразы из слов запиши на линиях.';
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
  index=i;display();toTop();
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
  if(action==='listen')return speak(readQuestion());
  if(action==='pick'&&!isOrder(item)&&i>=0&&i<item.options.length){
    item.marks=[i];return display('[data-act="pick"][data-i="'+i+'"]');
  }
  if(action==='word'&&isOrder(item)&&!item.marks.includes(i)&&i>=0&&i<item.options.length){
    item.marks.push(i);return display('[data-act="word"]:not(:disabled),[data-act="next"],.move [data-act="finish"]');
  }
  if(action==='undo'&&isOrder(item)){
    const [j]=item.marks.splice(i,1);return display('[data-act="word"][data-i="'+j+'"]');
  }
  if(action==='clear'){item.marks=[];display()}
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-act]');
  if(!button||button.disabled)return;
  handle(button.dataset.act,Number(button.dataset.i));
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
}else directory();
