/* A series is one worksheet. The unit of scoring is the original task,
   or the whole opening mystery. Never score a correction a second time. */
const bankSheet=(()=>{
'use strict';
const h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clean=s=>String(s).toLowerCase().trim().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
const cap=s=>s.replace(/^[a-z]/,c=>c.toUpperCase());
const gap=(row,word)=>row.q.replace('___',word==='∅'?'':word).replace(/ +/g,' ').replace(/ ([.?!])/g,'$1').trim();
const sayable=row=>row.type==='choice'?(row.q.includes('___')?gap(row,row.a):row.q+' '+row.a):row.a;
const option=s=>s==='∅'?'Без слова':s;
const title={case:'Расследование',find:'Фотоохота',choice:'Выбери ответ',order:'Собери фразу',remove:'Вычеркни лишнее',repair:'Проверь репортёра',spell:'Восстанови слово'};
function mission(id){
 const data=bankCases[id];
 if(!data)return null;
 const [name,ru,q,pairs,hint]=data;
 return {name,ru,q,pairs,hint,type:'case',a:q};
}
// Keep original series membership and the order of the numbered sets.
 // Within a mixed sheet, separate adjacent repeats before assigning mechanics.
function vary(list){
 const rest=list.slice(), result=[];
 while(rest.length){
  const prev=result.at(-1), before=result.at(-2);
  const next=prev?rest.findIndex(x=>clean(x.a)!==clean(prev.a)&&x.q!==prev.q&&
    (x.img==null||x.img!==prev.img)&&(x.type==='choice'||x.type!==prev.type)&&
    (x.ru!==prev.ru||x.ru!==before?.ru)):0;
  result.push(rest.splice(Math.max(0,next),1)[0]);
 }
 return result;
}
function questions(list,easy,mode){
 let sequence=0;
 return list.map(x=>{
  let kind=x.type, chunks=[], options=[],answer=x.a, report='', text='',selected=[],pairs=[];
  if(kind==='case'){
   pairs=x.pairs.map(()=>null);
   options=shuffled(x.pairs.map(p=>p[1]));
  }
  if(kind==='find'){answer=x.img;options=shuffled(x.imgs)}
  if(kind==='order'){
   const original=x.a.split(/\s+/);
   chunks=shuffled(original);
   if(chunks.join(' ')===x.a)chunks.push(chunks.shift());
   if(easy&&chunks.length>=3)selected.push(chunks.indexOf(original[0]));
  }
  if(kind==='choice'){
   options=shuffled([x.a,...x.d]);
   if(x.q.includes('___')&&['all','photo'].includes(mode)&&!x.podium){
    const cycle=easy?['choice','repair','remove']:['choice','remove','repair','spell'];
    kind=cycle[sequence++%cycle.length];
    // Require spelling only when there is a tightly constrained word or form.
    if(kind==='spell'&&(!/^[a-z]{3,11}$/i.test(x.a)||x.img!=null))kind='choice';
    if(kind==='remove'){
     const distractors=x.d.filter(c=>c!=='∅'&&/^[a-z']+$/i.test(c));
     if(!/^[a-z']+$/i.test(x.a)||!distractors.length)kind=x.a==='∅'||!x.d.some(v=>v!=='∅')?'choice':'repair';
     else {
      const bad=shuffled(distractors)[0];
      const extra=shuffled([x.a,bad]);
      const sentence=gap(x,extra.join(' '));
      chunks=sentence.split(/\s+/);
      // A repeated word can make two removals equivalent. Decide by the
      // resulting sentence, never by a hidden index of the inserted token.
      answer=clean(sayable(x)).replace(/[?.!,]/g,'');
     }
    }
    if(kind==='repair'){
     if(x.a==='∅')kind='choice';
     else {
      const wrong=x.d.filter(s=>s!=='∅');
      report=wrong.length&&Math.random()<.65?shuffled(wrong)[0]:x.a;
      options=[report,...shuffled(options.filter(o=>o!==report))];
     }
    }
   }
  }
  if(easy&&options.length>2&&kind!=='case'){
   const other=kind==='repair'&&report!==answer?report:options.find(v=>v!==answer);
   options=kind==='repair'?[report,answer===report?other:answer]:shuffled([answer,other]);
  }
  return {x,kind,answer,options,report,chunks,selected,pairs,text,pick:null,hint:false,graded:false,solved:false};
 });
}
const stripped=s=>clean(s).replace(/[?.!,]/g,'');
function status(s){
 const {kind,answer,selected,chunks,pairs,x,pick,text}=s;
 // 0 incomplete, 1 needs another try, 2 correct.
 if(kind==='case')return pairs.includes(null)?0:pairs.every((v,n)=>v===x.pairs[n][1])?2:1;
 if(kind==='spell')return !clean(text)?0:clean(text)===clean(answer)?2:1;
 if(kind==='order')return selected.length!==chunks.length?0:selected.map(i=>chunks[i]).join(' ')===answer?2:1;
 if(pick===null)return 0;
 if(kind==='remove')return stripped(chunks.filter((_,i)=>i!==pick).join(' '))===answer?2:1;
 return pick===answer?2:1;
}
function visuals(x){
 if(x.podium)return '<div class="bk-podium">'+x.podium.map(([i,name,value])=>'<div>'+photo(i)+'<b lang="en">'+h(name)+'</b><p>'+h(value)+'</p></div>').join('')+'</div>';
 if(x.type!=='find'&&x.img!=null)return photo(x.img);
 return '';
}
function component(s,i){
 const {x,kind,report,options,chunks,selected}=s;
 const button=(k,n,label,attr='')=>'<'+'button type="button" data-'+k+'="'+n+'" '+attr+'>'+label+'</button>';
 if(kind==='case'){
  const choices=options.map((v,n)=>'<option value="'+n+'">'+h(v)+'</option>').join('');
  return '<p class="bk-passage" lang="en">'+h(x.q)+'</p><div class="bk-pairs">'+x.pairs.map(([label],n)=>'<label>'+h(label)+'<select data-pair="'+n+'"><option value="">Выбери пару</option>'+choices+'</select></label>').join('')+'</div>';
 }
 if(kind==='order'){
  const show=w=>h(w.replace(/[?!.]$/,''));
  return '<div class="bk-sentence" aria-label="Собранная фраза">'+(selected.length?selected.map((n,j)=>button('drop',j,show(chunks[n]),'aria-label="Убрать '+show(chunks[n])+'"')).join(''):'<span>Выбирай слова по порядку</span>')+'<b>'+h(x.a.match(/[?!.]$/)?.[0]||'')+'</b></div><div class="bk-options">'+chunks.map((w,n)=>button('add',n,show(w),selected.includes(n)?'disabled':'')).join('')+'</div>';
 }
 if(kind==='remove'){
  return '<p class="bk-rule">Нажми на одно лишнее слово. Нажми ещё раз, чтобы вернуть.</p><div class="bk-options bk-remove" lang="en">'+chunks.map((w,n)=>button('pick',n,h(w),'aria-pressed="false"')).join('')+'</div>';
 }
 let q=h(x.q).replace('___','<strong>___</strong>');
 if(kind==='spell'){
  const len=x.a.length,mask=len>3?x.a[0]+'·'.repeat(len-1):'·'.repeat(len);
  q=q.replace('<strong>___</strong>','<input data-spell placeholder="'+h(mask)+'" type="text" lang="en" aria-label="Впиши слово полностью. '+(len>3?'Первая буква '+x.a[0]+'. ':'')+'Всего букв '+len+'" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="24" size="'+Math.max(4,len)+'">');
  return '<p class="bk-rule">Впиши слово целиком. Каждая точка заменяет букву.</p><div class="bk-prompt" lang="en">'+q+'</div>';
 }
 if(kind==='repair'){
  q=q.replace('<strong>___</strong>','<mark>'+h(report)+'</mark>');
  q='<p class="bk-rule">Оставь выделенную часть или замени её.</p><div class="bk-prompt" lang="en">'+q+'</div>';
 }else q='<div class="bk-prompt" lang="en">'+q+'</div>';
 return q+'<div class="bk-options '+(kind==='find'?'bk-images':'')+'">'+options.map((v,n)=>button('pick',n,kind==='find'?photo(v):kind==='repair'&&v===report?'Оставить как есть':h(option(v)),'aria-pressed="false" '+(kind==='find'?'aria-label="Кадр '+(n+1)+'"':''))).join('')+'</div>';
}
function render(s,i){
 const {x,kind}=s;
 const lead=x.type==='order'&&/[а-яё]/i.test(x.q)?x.q+' '+x.ru:x.ru;
 // The old lead sometimes instructed players to fill a gap even after
 // that gap had become a proofreading challenge.
 const ru=['remove','spell','repair'].includes(kind)?lead.replace(/(?:Подбери|Выбери) форму глагола ([A-Za-z]+)\./gi,'Глагол $1.').replace(/(?:Подбери|Выбери|Вставь|Дополни|Договори|Верни)\s[^.?!•]*[.?!]/gi,'').trim():lead;
 const pic=visuals(x);
 return `<article class="bk-unit bk-${kind}" data-index="${i}" tabindex="-1">
  <div class="bk-head"><span class="bk-number">${i+1}</span><b>${title[kind]}</b>
  <button type="button" data-hear aria-label="Послушать задание ${i+1}" title="Послушать"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 4 6 9H3v6h3l6 5zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg></button></div>
  <div class="bk-body ${pic&&!x.podium?'bk-pic':''}">${pic}<div>
   ${x.name?'<h2>'+h(x.name)+'</h2>':''}
   ${ru?'<p class="bk-lead">'+h(ru)+'</p>':''}
   <div class="bk-input">${component(s,i)}</div>
   <div class="bk-bottom"><button type="button" data-clue>Подсказка</button><span class="bk-state"></span></div>
   <p class="bk-explain" role="status"></p>
  </div></div></article>`;
}
function open(list){
 const tasks=questions(list,easy,mode);
 let first=false,position=0;
 root.innerHTML=nav()+`<section class="bk-page">
  <header class="bk-header"><div><h1>${h(info[0])}</h1><p>${h(round)} · ${wordCount(tasks.length)}</p></div>
    <button type="button" data-config>Настройки</button></header>
  <p class="bk-intro">Листай вниз и решай в любом порядке. До проверки можно менять ответы. С подсказкой задание попадёт в повтор.</p>
  <div class="bk-work"><div class="bk-tasks">${tasks.map(render).join('')}</div>
    <aside class="bk-route"><strong role="status"></strong>
     <div>${tasks.map((s,i)=>'<button data-go="'+i+'" aria-label="Перейти к заданию '+(i+1)+'">'+(i+1)+'</button>').join('')}</div>
     <button data-empty>К пропуску</button><button class="primary" data-grade>Проверить лист</button>
    </aside>
  </div>
  <footer class="bk-actions"><span role="status"></span><button class="primary" data-grade>Проверить лист</button></footer>
 </section>`;
 const pane=root.querySelector('.bk-page'), cards=[...pane.querySelectorAll('.bk-unit')],navButtons=[...pane.querySelectorAll('[data-go]')],summary=pane.querySelector('.bk-actions span');
 function read(i){
  const s=tasks[i];
  if(s.solved)return sayable(s.x);
  if(s.kind==='order')return (s.selected.length?s.selected.map(n=>s.chunks[n]):s.chunks).join(' ');
  if(s.kind==='repair')return gap(s.x,s.report);
  if(s.kind==='remove')return s.chunks.filter((_,n)=>n!==s.pick).join(' ');
  return s.x.q.replace('___',' blank ');
 }
 function jump(i){
  position=i;
  cards[i].focus({preventScroll:true});cards[i].scrollIntoView({block:'start'});
 }
 function near(){
  const top=(document.querySelector('safari-player')?.offsetHeight||0)+Math.min(innerHeight*.3,180);
  return Math.max(0,cards.findLastIndex(c=>c.getBoundingClientRect().top<=top));
 }
 function move(step){
  if(!activeRound)return turnPage(step);
  const target=near()+step;
  if(target>=tasks.length)return pane.querySelector('footer').scrollIntoView({block:'center'});
  jump(Math.max(0,target));
 }
 function stats(){
  const pending=tasks.filter(s=>!status(s)).length;
  const unsolved=tasks.filter(s=>!s.solved).length;
  pane.querySelector('.bk-route strong').textContent=first?'Осталось исправить · '+unsolved:'Заполнено · '+(tasks.length-pending)+' из '+tasks.length;
  const skip=pane.querySelector('[data-empty]');
  skip.hidden=first?!unsolved:!pending;
  skip.textContent=first?'К ошибке':'К пропуску';
  pane.querySelectorAll('[data-grade]').forEach(b=>b.textContent=first?'К итогам':'Проверить лист');
  if(first)summary.textContent=unsolved?'Можно исправить ещё '+unsolved+'. Первую попытку сохраним.':'Всё решено! В итогах увидишь первую попытку.';
  else summary.textContent=pending?'Без ответа · '+pending:'Лист заполнен. Проверь ответы.';
 }
 function refresh(i){
  const s=tasks[i],card=cards[i],done=status(s);
  // Only fully correct responses lock after the learner requests checking.
  if(first&&done===2)s.solved=true;
  const state=s.solved?'ok':first?'again':done?'ready':'open';
  card.dataset.state=navButtons[i].dataset.state=state;
  const label={ok:'Верно',again:'Исправь',ready:'Ответ есть',open:'Без ответа'}[state];
  navButtons[i].setAttribute('aria-label','Задание '+(i+1)+'. '+label);
  card.querySelector('.bk-state').textContent=label;
  const clue=card.querySelector('[data-clue]');
  clue.hidden=s.hint||first;
  const feedback=card.querySelector('.bk-explain');
  feedback.textContent=s.solved?sayable(s.x):s.hint||first?s.x.hint:'';
  if(s.kind==='case'){
   card.querySelectorAll('select').forEach((el,n)=>{
    const bad=first&&s.pairs[n]!==s.x.pairs[n][1];
    el.setAttribute('aria-invalid',String(bad));
    el.parentElement.classList.toggle('bk-wrong',bad);
   });
   if(s.solved)feedback.textContent='Все пары совпали!';
  }
  if(first&&!s.solved){
   let details=card.querySelector('.bk-key');
   if(!details){
    details=document.createElement('details');
    details.className='bk-key';
    const answer=s.kind==='case'?s.x.pairs.map(pair=>pair.join(' — ')).join(' · '):sayable(s.x);
    details.innerHTML='<summary>Показать решение</summary><p>'+h(answer)+'</p>';
    card.querySelector('.bk-explain').after(details);
   }
  }else card.querySelector('.bk-key')?.remove();
  if(s.solved)card.querySelectorAll('.bk-input button,.bk-input input,.bk-input select').forEach(b=>b.disabled=true);
 }
 function grade(){
  if(first){summaryPage();window.scrollTo(0,0);return}
  const missing=tasks.findIndex(s=>!status(s));
  if(missing>=0){jump(missing);globalThis.SafariPlayer?.hint('Задание '+(missing+1)+' ещё не закончено.');return}
  first=true;
  mistakes=tasks.filter(s=>status(s)!==2||s.hint).map(s=>s.x);
  solved=tasks.length-mistakes.length;
  tasks.forEach((s,i)=>refresh(i));
  stats();globalThis.SafariPlayer?.finish(gameTitle(),solved,tasks.length);
  const err=tasks.findIndex(s=>!s.solved);
  if(err>=0)jump(err);
  else pane.querySelector('footer').scrollIntoView({block:'center'});
 }
 function changed(i){
  const s=tasks[i];
  if(s.kind==='order'){
   cards[i].querySelector('.bk-input').innerHTML=component(s,i);
   const target=cards[i].querySelector('[data-add]:not(:disabled)')||cards[i].querySelector('[data-drop]');
   target?.focus({preventScroll:true});
  }
  if(['choice','remove','repair','find'].includes(s.kind))cards[i].querySelectorAll('[data-pick]').forEach((el,n)=>el.setAttribute('aria-pressed',String((s.kind==='remove'?n:s.options[n])===s.pick)));
  refresh(i);stats();
 }
 pane.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  if('config'in d){
   if(first||!tasks.some(s=>s.hint||s.text||s.pick!==null||s.selected.length||s.pairs.some(Boolean))||window.confirm('Перейти к настройкам? Незаконченные ответы будут потеряны.'))setup();
   return;
  }
  if('go'in d)return jump(+d.go);
  if('grade'in d)return grade();
  if('empty'in d){const i=tasks.findIndex(s=>first?!s.solved:!status(s));if(i>=0)jump(i);return}
  const card=b.closest('[data-index]');if(!card)return;
  position=+card.dataset.index;
  const s=tasks[position];
  if('hear'in d)return speech(read(position));
  if(s.solved)return;
  if('clue'in d)s.hint=true;
  else if('pick'in d){const n=+d.pick;s.pick=s.kind==='remove'?(s.pick===n?null:n):s.options[n]}
  else if('add'in d)s.selected.push(+d.add);
  else if('drop'in d)s.selected.splice(+d.drop,1);
  changed(position);
 });
 pane.addEventListener('input',e=>{
  const el=e.target, card=el.closest('[data-index]');
  if(!card)return;
  position=+card.dataset.index;
  const s=tasks[position];
  if('spell'in el.dataset)s.text=el.value;
  else if('pair'in el.dataset)s.pairs[+el.dataset.pair]=el.value===''?null:s.options[+el.value];
  changed(position);
 });
 globalThis.SafariPlayer?.start(gameTitle(),{prev:()=>move(-1),next:()=>move(1),read:()=>activeRound?read(near()):'',prevLabel:'Назад',nextLabel:'Дальше'});
 tasks.forEach((s,i)=>refresh(i));stats();window.scrollTo(0,0);
}
return {mission,open,vary};
})();
