'use strict';
const TrailEngine=(()=>{
const {lessons,clean}=TrailData;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const take=(a,n)=>shuffle(a).slice(0,n);
const seq=n=>Array.from({length:n},(_,i)=>i);
const uniq=a=>Array.from(new Set(a));
const others=(a,v,n=2)=>shuffle([v,...take(uniq(a).filter(x=>x!==v),n)]);
const group=['Словарь в кадрах','Первые шаги','Лаборатория фраз','Архив детектива','Самостоятельная работа'];
const tasks=[
 ['Стыковка','Нажми на английское слово и найди его картинку. Собери все пары.'],
 ['Сигнал по рации','Послушай слово. Найди картинку, которая ему подходит.'],
 ['Верю или нет','Проверь, подходит ли подпись к картинке.'],
 ['Рассыпанные буквы','Составь слово из букв. Нажми на букву в ответе, чтобы вернуть её.'],
 ['Секретные пары','Переворачивай по две карточки. Ищи английское слово и его перевод.'],
 ['Пропавший кадр','Запомни картинки и нажми на кнопку. Какой кадр исчез?'],
 ['Под лупой','Найди в английской фразе нужную часть. Нажми на неё.'],
 ['Вставь слово','Выбери вариант для пропуска. Проверь форму и смысл.'],
 ['Редактор','Совпадают ли смысл и грамматика? Найди ошибочные подписи.'],
 ['Ключ от замка','Куда подходит ключ? Выбери фразу для этого слова.'],
 ['Порванные записки','Соедини начала и окончания фраз. На первой карточке есть перевод всей фразы.'],
 ['Поиск слов','Найди слово на поле. Нажми сначала на первую букву, потом на последнюю. Ищи вправо или вниз.'],
 ['Поймай ошибку','Нажми на неверный фрагмент, затем найди ему замену.'],
 ['Дырявый шифр','Восстанови недостающую букву в слове по смыслу фразы.'],
 ['Свободное место','Выбери дорожный знак + там, где нужно вставить пропущенную часть.'],
 ['Устный перевод','Послушай сообщение. Выбери его точный перевод.'],
 ['Незваный гость','Убери лишнее слово или сочетание, чтобы осталась правильная фраза.'],
 ['Собери фразу','Восстанови порядок слов. Начни с заглавной буквы, закончи знаком препинания.'],
 ['Записки из поездки','Вставь слова в текст по порядку. Каждую карточку можно использовать один раз.'],
 ['В поисках улики','Прочитай историю и выбери в ней ответ на вопрос.'],
 ['Свидетель','Сравни показания с историей. Так сказано в тексте или свидетель изменил деталь?'],
 ['Перемешанные страницы','Прослушай рассказ. Собери предложения в том порядке, в котором они звучат.'],
 ['Интервью','Нажми на рацию, послушай вопрос и выбери ответ по рассказу.'],
 ['Звуковая дорожка','Озвучь кадр по-английски. Сравни свой вариант с образцом.'],
 ['Слово по памяти','Впиши английское название с картинки. Если трудно, можно открыть буквы.'],
 ['Короткий ответ','Впиши только пропущенную часть. Можно собрать ответ на экране.'],
 ['Диктант','Запиши точно то, что услышишь. Знаки препинания в конце можно пропустить.'],
 ['Спираль','Вспомни знакомые слова и формы. Они перемешаны с заданиями из других разделов.'],
 ['Контрольная точка','Справься с заданиями разного типа без подсказок. Ошибки вернутся на повтор.'],
 ['Мой репортаж','Составь свои фразы. Их можно сказать вслух или записать в поле.']
];
function build(l,k){
 const words=l.words,rows=l.rows,text=l.text,valid=rows.filter(x=>x.a!=='Ø'),photo=words.map(w=>w.img),read=text.map(t=>t.full).join(' ');
 const pic=(w)=>({type:'pic',a:w.img,opts:others(photo,w.img,3),audio:w.en,reveal:w.en,solution:w.en+' · '+w.ru,say:w.en});
 const choose=(a,opts,lead,more={})=>({type:'pick',a,opts:shuffle(opts),lead,...more});
 const yes=(ok,lead,more)=>choose(ok?'Да':'Нет',['Да','Нет'],lead,more);
 const gram=(r,lesson=l)=>({note:r.ru,tip:lesson.rule,solution:r.full,say:r.full});
 const gap=(r,lesson=l)=>choose(r.a,[r.a,...r.bad],r.q,gram(r,lesson));
 const judge=(r,ok)=>yes(ok,ok?r.full:clean(r.left+r.bad[0]+r.right),gram(r));
 const slots=(r,a=r.a)=>[...r.left.trim().split(/ +/).filter(Boolean),a,...r.right.trim().split(/ +/).filter(v=>v&&!/^[.!?]+$/.test(v))];
 const pos=r=>r.left.trim().split(/ +/).filter(Boolean).length;
 const batch=(n,m,fn)=>rows.concat(rows).slice(n,n+m).map(fn);
 const tape=(parts,more)=>{let rack=shuffle(parts);if(rack.join('|')===parts.join('|')&&parts.length>1)rack.push(rack.shift());return {type:'tiles',parts,rack,...more}};
 const matrix=(pairs,type='pairs')=>[{type,pairs,order:shuffle(seq(pairs.length)),cards:shuffle(seq(pairs.length*2))}];
 const missing=(r)=>{
  let i=take(seq(r.a.length).filter(i=>/[a-z]/i.test(r.a[i])),1)[0],a=r.a[i].toLowerCase();
  return choose(a,others('aeiouytsrdmnpklgfbhw'.split(''),a),r.left+r.a.slice(0,i)+'▢'+r.a.slice(i+1)+r.right,{...gram(r),letter:true});
 };
 const sound=r=>choose(r.ru,others(rows.map(x=>x.ru),r.ru),'',{audio:r.full,reveal:r.full,solution:r.full+' · '+r.ru,say:r.full});
 const write=(a,t,more)=>({type:'write',a,lead:t,...more});
 const asked=[true,true,false,false];
 switch(k){
 case 0:return matrix(words.map(w=>({a:w.en,b:w.img})));
 case 1:return shuffle(words).map(pic);
 case 2:return shuffle([true,false,true,false,false,true]).map((ok,i)=>{const w=words[i];let val=ok?w.en:words[(i+2)%6].en;return yes(ok,val,{img:w.img,voice:val,solution:w.en+' · '+w.ru,say:w.en})});
 case 3:return shuffle(words).map(w=>tape(w.en.replaceAll(' ','').toUpperCase().split(''),{img:w.img,note:w.ru,letter:true,shape:w.en,tip:w.en.slice(0,2)+'…',solution:w.en,say:w.en}));
 case 4:return matrix(words.map(w=>({a:w.en,b:w.ru})),'memory');
 case 5:return take(words,4).map(w=>({type:'gone',a:w.en,imgs:others(photo,w.img,3),hidden:w.img,opts:others(words.map(v=>v.en),w.en,3),solution:w.en+' · '+w.ru,say:w.en}));
 case 6:return take(valid,6).map(r=>({type:'spot',opts:slots(r),a:pos(r),lead:'Найди '+l.target+'.',spotHint:r.q,voice:r.full,...gram(r)}));
 case 7:return batch(0,8,r=>gap(r));
 case 8:return shuffle([...asked,true,false]).map((ok,i)=>judge(rows[(i+6)%12],ok));
 case 9:return take(rows,5).map(r=>{
  const options=take(rows.filter(o=>o.a.toLowerCase()!==r.a.toLowerCase()&&!o.a.toLowerCase().includes(r.a.toLowerCase()+' ')),2);
  return {type:'pick',a:r.q,opts:shuffle([r.q,...options.map(x=>x.q)]),subs:Object.fromEntries([r,...options].map(x=>[x.q,x.ru])),lead:r.a,tip:l.rule,solution:r.full,say:r.full}
 });
 case 10:{
  const seen=new Set(),ends=new Set(),pairs=[];
  for(const r of rows){const a=r.full.split(' '),m=Math.ceil(a.length/2),x=a.slice(0,m).join(' '),y=a.slice(m).join(' ');if(seen.has(x)||ends.has(y))continue;seen.add(x);ends.add(y);pairs.push({a:x,b:y,sub:r.ru});if(pairs.length===5)break}
  return matrix(pairs)
 }
 case 11:return take(words,5).map(w=>{
   const name=w.en.toUpperCase().replaceAll(' ',''),n=Math.max(6,name.length),cells=seq(n*n).map(()=>String.fromCharCode(65+Math.floor(Math.random()*26))),inc=Math.random()<.5?1:n;
   let start=Math.floor(Math.random()*n)*(inc===1?n:1)+Math.floor(Math.random()*(n-name.length+1))*inc;
   const path=seq(name.length).map(i=>start+i*inc);path.forEach((v,i)=>cells[v]=name[i]);
   return {type:'search',cells,n,path,name,note:w.ru,lead:w.en,voice:w.en,solution:w.en+' · '+w.ru,say:w.en}
 });
 case 12:return take(valid,5).map(r=>({type:'repair',pieces:slots(r,r.bad[0]),index:pos(r),opts:shuffle([r.a,...r.bad]),a:r.a,...gram(r)}));
 case 13:return take(valid.filter(r=>r.a.length>=2),5).map(missing);
 case 14:return take(valid,5).map(r=>({type:'insert',parts:slots(r,'').filter(Boolean),a:pos(r),lead:r.a,...gram(r)}));
 case 15:return take(rows,6).map(sound);
 case 16:return take(valid,5).map(r=>{let opts=slots(r),i=pos(r)+(Math.random()<.5?1:0);opts.splice(i,0,r.bad[1]);return {type:'spot',a:i,opts,...gram(r)}});
 case 17:return batch(3,5,r=>tape(r.full.split(' '),{...gram(r),tip:r.full.split(' ').slice(0,2).join(' ')+'…'}));
 case 18:return [{...tape(text.map(t=>t.a),{}),type:'cloze',text,solution:read,say:read,tip:l.rule}];
 case 19:return shuffle(text).map(t=>({type:'clue',text,lead:t.ask,a:t.fact,voice:t.ask,tip:t.ru,solution:t.full,say:t.full}));
 case 20:return shuffle(asked).map((ok,i)=>yes(ok,ok?text[i].full:text[i].falseText,{voice:ok?text[i].full:text[i].falseText,passage:read,solution:text[i].full,say:text[i].full}));
 case 21:return [tape(text.map(v=>v.full),{audio:read,reveal:read,line:true,solution:read,say:read})];
 case 22:return shuffle(text).map(t=>choose(t.fact,[t.fact,t.lie], '',{audio:t.ask,reveal:t.ask,passage:read,solution:t.full,say:t.full}));
 case 23:return text.map((t,i)=>({type:'oral',note:'Кадр '+(1+i),lead:t.ru,tip:t.q,model:t.full,say:t.full}));
 case 24:return shuffle(words).map(w=>write(w.en,'',{img:w.img,note:w.ru,solution:w.en,say:w.en,tip:'Начало слова · '+w.en.slice(0,2)+'…'}));
 case 25:return take(valid,6).map(r=>write(r.a,r.q,gram(r)));
 case 26:return take(rows.filter(r=>r.full.split(' ').length<=9),4).map(r=>write(r.full,'',{audio:r.full,reveal:r.ru,dict:true,solution:r.full,say:r.full,tip:r.q}));
 case 27:{
   const n=lessons.indexOf(l),past=lessons.slice(Math.max(0,n-2),n);
   return shuffle([pic(words[4]),pic(words[2]),gap(rows[9]),gap(rows[11]),...(past.length?past.map(p=>({...gap(take(p.rows,1)[0],p),topic:p.title})): [gap(rows[3]),gap(rows[8])]),sound(rows[5])]);
 }
 case 28:return shuffle([pic(words[1]),gap(rows[10]),gap(rows[5]),gap(rows[9]),judge(rows[8],false),judge(rows[1],true),missing(valid[2]),sound(rows[4])]);
 case 29:return [{type:'oral',lead:l.task,tip:l.rule,model:l.model,say:l.model,free:true}];
 }
}
return {build,tasks,group};
})();
(()=>{
const {lessons}=TrailData,{build,tasks,group}=TrailEngine;
const $=id=>document.getElementById(id);
const root=$('trail'),pop=$('pop');
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const pad=i=>String(i).padStart(2,'0');
const pic=i=>'<span class="portrait" aria-hidden="true" style="--image:url(../bank/'+(Math.floor(i/16)+1)+'.webp);--px:'+i%4*100/3+'%;--py:'+Math.floor(i%16/4)*100/3+'%"></span>';
const btn=(a,t,c='',off=false,extra='')=>'<button type="button" class="'+c+'" data-action="'+a+'" '+(off?'disabled ':'')+extra+'>'+t+'</button>';
const audio=(t,label='Слушать')=>btn('audio','<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8M18 5q7 7 0 14"/></svg>'+label,'voice',false,'data-voice="'+esc(t)+'" aria-label="Послушать"');
const speak=t=>{
 if(t&&window.SafariPlayer?.say){window.SafariPlayer.say(t);return}
 if(!window.speechSynthesis){notice('Озвучка недоступна. Покажи текст и прочитай его вместе с учителем.');return}
 let msg=new SpeechSynthesisUtterance(t);msg.lang='en-GB';msg.rate=.81;
 window.speechSynthesis.cancel();window.speechSynthesis.speak(msg)
};
const notice=t=>{$('voiceInfo').textContent=t;$('voiceInfo').hidden=false;setTimeout(()=>$('voiceInfo').hidden=true,3400)};
const params=new URLSearchParams(location.search);
let l=lessons.find(x=>x.id===params.get('lesson')),k=Number(params.get('step'))-1;
if(!Number.isInteger(k)||k<0||k>=30)k=-1;
const link=(lesson,i=-1)=>'?lesson='+lesson.id+(i>=0?'&amp;step='+(i+1):'');
const home=()=>'<a href="./" class="brand"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" stroke="#ffca64" stroke-width="2" fill="none"/><path d="m34 9-5 19-19 10 9-19z" fill="#ecf1da"/><path d="m34 9-5 19-10-9z" fill="#ffca64"/></svg>Grammar <b>Safari</b></a>';
const header=()=>'<header>'+home()+'<nav>'+(l?'<a href="./">Все уроки</a>'+btn('dictionary','Слова')+btn('rule','Правило'):'<a href="../">На главную ↗</a>')+'</nav></header>';
const mapWords=()=>'<div class="lexicon">'+l.words.map(w=>'<article>'+pic(w.img)+'<div><strong lang="en">'+w.en+'</strong><p>'+w.ru+'</p>'+audio(w.en)+'</div></article>').join('')+'</div>';
const theory=()=>'<div class="rule"><h3>'+l.title+'</h3><div>'+l.rule+'</div><div class="sample"><span lang="en">'+l.example+'</span>'+audio(l.example)+'</div></div>';
const notes=()=>'<details><summary>Учителю</summary><p>'+l.teacher+'</p>'+(extras()?.tip?extras().tip.split('\n').map(s=>'<p>'+esc(s)+'</p>').join(''):'')+'<p>За каждую задачу начисляется один балл, если ответ выбран с первой попытки. Пары и сборка текста считаются одной задачей на всё поле. Устная часть оценивается самим учеником.</p></details>';
function openDialog(kind){
 let content=kind==='dictionary'?'<h2>Слова урока</h2>'+mapWords():kind==='rule'?theory()+notes():'<h2>Выбери этап</h2>'+menu()+morePractice();
 pop.innerHTML='<div class="close">'+btn('close','Закрыть ×')+'</div>'+content;
 pop.showModal()
}
const storageKey=()=> 'gs.trail.v1.'+l.id;
function getScores(){try{return JSON.parse(sessionStorage.getItem(storageKey()))||{}}catch{return {}}}
function saveResult(){
 const scores=getScores(),a=score(),n=rounds.length;
 scores[k]=[a,n];
 try{sessionStorage.setItem(storageKey(),JSON.stringify(scores))}catch{}
 window.SafariPlayer?.finish(gameName(),a,n)
}
function menu(){
 const scores=getScores();
 return '<div class="map">'+group.map((title,n)=>'<section><h3><i>'+pad(n+1)+'</i>'+title+'</h3>'+tasks.slice(n*6,n*6+6).map(([v],j)=>{
 const i=n*6+j;return '<a '+(i===k?'aria-current="page"':'')+' href="'+link(l,i)+'"><small>'+pad(i+1)+'</small><span>'+v+'</span><b>'+(scores[i]?'✓ '+scores[i].join('/'):'→')+'</b></a>'
 }).join('')+'</section>').join('')+'</div>'
}
const art=(id,alt,eager=false)=>'<img class="scene" src="art/'+id+'.jpg" alt="'+esc(alt)+'" '+(eager?'fetchpriority="high"':'loading="lazy"')+' decoding="async">';
const extras=()=>window.TrailCreative?.[lessons.indexOf(l)];
const extraTitles={extra:'Дополнительные задания',home:'Домашняя работа'};
const extraHref=key=>link(l)+'&amp;section='+key;
const extraResults=key=>{
 try{return JSON.parse(sessionStorage.getItem(storageKey()+'.'+key))}catch{return null}
};
const storyShots=[["Какого цвета плащ режиссёра? Начни с It is…","It is yellow."],["У робота чистое лицо. А колёса? Скажи две фразы.","His face is clean. His wheels are dirty."],["Представь, что дракон играет каждое утро. Что он делает?","The dragon kicks a ball every morning."],["Где тюлень держит мяч во время номера?","The seal balances a ball on its nose."],["Скажи, что сейчас делают козёл и коты.","The goat is riding a bike. The cats are drinking tea."],["Что сейчас делает лиса? Задай про неё вопрос и ответь.","Is the fox drinking water? Yes, she is."],["Что Сэм обычно ест в обед? А что сейчас ест двойник?","Sam usually eats soup. His double is eating ice cream now."],["По утрам сова обычно спит. Что она делает сейчас?","The owl usually sleeps in the morning. Now it is reading."],["Представь, что снимок сделан вчера. Что увидела обезьяна?","The monkey saw a mouse on a scooter."],["Куда бежал мышонок? Что у него было с собой?","The mouse ran to the sea. It had a camera."],["Что путешественница уже успела сделать у озера? Назови два события.","She has seen a monkey. She has played the guitar."],["Что герой уже сделал с самолётом? Подскажет цвет.","He has painted the plane green."],["Ветер усиливается. Какой зонт возьмёт герой?","He will take the red umbrella."],["Сладости падают с неба. Спроси, откроет ли лиса зонт.","Will the fox open the umbrella?"],["Назови фрукт и инструмент из чемодана. Начни с I can see…","I can see an orange and a drum."],["Назови предмет над головой фокусника. Затем опиши его цвет.","I can see an umbrella. The umbrella is purple."],["Назови один фрукт и несколько фруктов того же вида.","One apple. Three apples."],["Из коробок выбегают мышата. Назови одного и всю группу.","One mouse. Three mice."],["Что за фрукт прямо перед тобой? Покажи и назови его цвет.","This apple is green."],["Сначала укажи на жёлтый зонт, затем на дальние зонты.","This umbrella is yellow. Those umbrellas are purple."],["Сколько уток и апельсинов в кадре? Начни с There…","There is one duck. There are three oranges."],["Кто на барабане? Составь вопрос и ответ.","Are there two ducks on the drum? Yes, there are."],["Представь, что ты играешь на гитаре. Что есть у тебя и у гепарда?","I have got a guitar. The cheetah has got a drum."],["Что есть у собаки? Спроси и ответь.","Has the dog got a balloon? Yes, it has."],["Кто из гонщиков крупнее? Сравни их.","The elephant is bigger than the mouse."],["Сравни свет фары и небо. Используй bright.","The light is brighter than the sky."],["Кому досталась самая большая медаль?","The mouse has got the biggest medal."],["Выбери победителя в номинации за лучшую шляпу.","The lion has got the best hat."],["Придумай скорость каждого самоката. Кто быстрее зелёного? Кто самый быстрый?","Blue is faster than Green. Red is the fastest."],["Красный в воздухе! Представь, что он прыгнул дальше всех. Сравни его с синим.","Red jumped farther than Blue. Red jumped the farthest."],["Где ключ? А где стоит сумка?","The key is under the desk. The bag is on the desk."],["Где мышонок и что лежит рядом с коробкой?","The mouse is in the box. The cheese is next to it."],["В какое время года цветут деревья? Во сколько начинается матч по сюжету?","The trees bloom in spring. The game starts at noon."],["Когда летают летучие мыши? Когда замерзает озеро?","Bats fly at night. The lake freezes in winter."],["Как лиса преодолевает препятствие? Дай ей команду.","Jump over the log!"],["Придумай два участка полёта бумажного самолёта.","It flies through the ring and into the tent."]];
function closeup(b) {
 const [ask,answer]=storyShots[2*lessons.indexOf(l)+Number(section==='home')];
 return '<div class="closeup">'+art(l.id+'-'+section,b.title,true)+'<details><summary>🔎 Вопрос по картинке</summary><p>'+esc(ask)+'</p><details><summary>Пример ответа</summary><p lang="en">'+esc(answer)+'</p>'+audio(answer)+'</details></details></div>'
}
function morePractice(){
 if(!extras())return '';
 return '<div class="morePractice">'+Object.entries(extraTitles).map(([key,title],i)=>{
  const result=extraResults(key);
  return '<a href="'+extraHref(key)+'">'+art(l.id+'-'+key,title)+'<span class="over">'+(i?'06 фраз · Своими словами':'08 фраз · С опорой')+'</span><h3>'+title+'</h3><span>'+(result?'С первой попытки · '+result.join(' из '):i?'Впиши слова и придумай свою историю.':'Подбери слова и выполни творческое задание.')+'</span><b>→</b></a>'
 }).join('')+'</div>'
}
function directory(){
 root.innerHTML=header()+'<section class="book"><div class="bookCopy"><span class="over">2-4 классы · 18 уроков</span><h1>Грамматические экспедиции</h1><p>Учи слова по картинкам, собирай фразы и раскрывай тайны команды.</p><div class="row"><a class="primary" href="'+link(lessons[0])+'">Первый урок →</a><a href="#gallery" class="ghost">Выбрать тему ↓</a><a href="art/" class="ghost">Говорим по картинкам</a></div></div>'+art('cover','Команда следопытов с картой и компасом',true)+'</section>'+
 '<div class="heading" id="gallery"><h2>Все уроки</h2><p>В каждом уроке 30 этапов, дополнительные задания и домашняя работа.</p></div><div class="catalog safariGrid">'+lessons.map((s,i)=>'<a href="'+link(s)+'"><div class="sceneFrame">'+art(s.id,s.story)+'<small>Урок '+pad(i+1)+'</small></div><div class="sceneCaption"><h2>'+s.title+'</h2><p>'+s.story+'</p><b aria-hidden="true">→</b></div></a>').join('')+'</div>'
}
function landing(){
 document.title=l.title+' · '+l.story;
 const scores=getScores(),next=tasks.findIndex((_,i)=>!scores[i]);
 root.innerHTML=header()+'<section class="book lessonBook"><div class="bookCopy"><span class="over">Урок '+pad(lessons.indexOf(l)+1)+' · '+l.story+'</span><h1>'+l.title+'</h1><p>'+l.goal+'</p><div class="row"><a class="primary" href="'+link(l,next>=0?next:0)+'">'+(next>0?'Продолжить':'К заданиям')+' →</a><a href="#route" class="ghost">Все 30 этапов ↓</a></div></div>'+art(l.id,l.story,true)+'</section>'+
 '<div id="photoWarm" class="photoWarm"></div><div class="lessonRule">'+theory()+'</div>'+morePractice()+'<div class="heading"><h2>Слова урока</h2><p>Послушай и повтори. Придумай движение для каждого слова.</p></div>'+mapWords()+'<div class="heading" id="route"><h2>Карта урока</h2><p>В этой вкладке пройдено '+Object.keys(scores).length+' из 30. Начать можно с любого этапа.</p></div>'+menu()+notes();
 if(typeof runPhotoLesson==='function')runPhotoLesson(lessons.indexOf(l),'photoWarm')
}
let rounds,order,turn,checks,card,phase,answers,view,help,errors,showText,feedback,solution,typed,first,matched,opened,revealed,showKeys,usedTip,letters;
const gameName=()=>l.title+' · '+pad(k+1)+' '+tasks[k][0];
const score=()=>checks.filter(Boolean).length;
function start(){
 window.SafariPlayer?.start(gameName(),{
  prev:()=>visit(k-1),next:()=>visit(k===29&&extras()?'extra':k===29?-1:k+1),
  prevLabel:k===0?'К уроку':'Этап назад',nextLabel:k===29?'Дальше':'Этап вперёд',
  read:()=>card?fixed()&&card.say?card.say:card.audio||card.voice||(card.lead&&!/[а-яё]/i.test(card.lead)?card.lead.replace(/___/g,' blank '):''):''
 });
 document.title=gameName()+' · Grammar Safari';
 rounds=build(l,k);order=rounds.map((_,i)=>i);turn=0;checks=[];phase='first';begin()
}
function begin(){
 card=rounds[order[turn]];answers=[];view='task';help=false;errors=0;showText=false;feedback='';solution='';typed='';first=-1;matched=[];opened=[];revealed=false;showKeys=false;usedTip=false;letters=[];
 if(card.type==='write'){
  letters=card.dict?card.a.split(' '):card.a.split('');
  for(let i=letters.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[letters[i],letters[j]]=[letters[j],letters[i]]}
 }
 panel()
}
function panel(){
 root.innerHTML=header()+'<div class="sectionBar"><a href="'+link(l)+'">← <span>'+l.title+'</span></a>'+btn('map',pad(k+1)+' / 30 · Карта урока ▾')+'</div><div class="rail">'+group.map((t,i)=>'<a href="'+link(l,i*6)+'" '+(Math.floor(k/6)===i?'aria-current="step"':'')+'><i>'+(i+1)+'</i><span>'+t+'</span></a>').join('')+'</div><section class="board"><div id="task"></div></section><div class="navlinks">'+(k>0?'<a href="'+link(l,k-1)+'">← Предыдущий этап</a>':'<a href="'+link(l)+'">← К уроку</a>')+'<span>'+l.story+'</span>'+(k<29?'<a href="'+link(l,k+1)+'">Следующий этап →</a>':extras()?'<a href="'+extraHref('extra')+'">Дополнительные задания →</a>':'<a href="'+link(l)+'">Итоги урока →</a>')+'</div>';
 render()
}
const voiced=t=>audio(t,'');
const fixed=()=>view==='solved';
function prompt(){
 const {lead,note,img,audio:t,voice,passage,topic}=card;
 let clue=lead||'';
 if(k===6){
 const a=card.opts[card.a].toLowerCase();
 if(l.id==='mixed'||l.id==='simple'||l.id==='past'){
  clue=/^(are|is|do|does|did|was|were)( not)?$/.test(a)?'Найди служебный глагол или форму be. Возьми вместе с not, если оно есть.':'Найди действие героя.';
  if(card.opts[0]==='Today')clue='Какое действие повторяется обычно?';
 }
 if(l.id==='articles')clue='Найди артикль в последнем предложении.';
 if(l.id==='number')clue='Найди слово, которое меняет форму при счёте. Одно или несколько?';
 if(l.id==='motion'&&a==='from')clue='Найди предлог перед местом вылета.';
 if(l.id==='place'&&a==='between')clue='Найди предлог, который связывает три предмета.';
 if(l.id==='have')clue='Найди have или has вместе с not, если оно есть.';
 if(l.id==='perfect')clue=/^(have|has)/.test(a)?'Найди have или has вместе с not, если оно есть.':'Найди третью форму действия.';
 if(l.id==='continuous')clue=['am','is','are','am not'].includes(a)?'Найди форму be вместе с not, если оно есть.':'Найди действие с окончанием -ing.';
 if(l.id==='future')clue=a==='will'||a==='will not'?'Найди will вместе с not, если оно есть.':'Найди действие после will или will not.';
 }
 if(k===6&&['number','simple','past','mixed'].includes(l.id))clue+=' Подсказка · '+card.spotHint;
 return (topic?'<div class="over">'+topic+'</div>':'')+(img!==undefined?'<div class="focusPic">'+pic(img)+'</div>':'')+(passage?'<div class="paragraph" lang="en">'+passage+' '+voiced(passage)+'</div>':'')+
 (clue?'<div class="prompt">'+esc(clue).replace(/___/g,'<mark>•••</mark>')+(voice?' '+voiced(voice):'')+'</div>':'')+
 (note?'<div class="note">'+note+'</div>':'')+
 (t?'<div class="row mid">'+audio(t,'Послушать')+btn('transcript',showText?'Скрыть текст':'Показать текст','quiet')+'</div>'+(showText?'<div class="note">'+esc(card.reveal)+'</div>':''):'')
}
function choices(){
 const isPic=card.type==='pic';
 return '<div class="options '+(isPic?'images':'')+'">'+card.opts.map((v,i)=>btn('pick'+i,isPic?pic(v):'<span>'+esc(v)+(card.subs?'<small>'+esc(card.subs[v])+'</small>':'')+'</span>',fixed()&&v===card.a?'correct':'',fixed(),isPic?'aria-label="Картинка '+(i+1)+'"':'')).join('')+'</div>'
}
function pairBoard(){
 const {pairs,order}=card;
 const left=pairs.map((p,i)=>btn('left'+i,'<span>'+p.a+(p.sub?'<small>'+p.sub+'</small>':'')+'</span>',matched.includes(i)?'paired':first===i?'selected':'',fixed()||matched.includes(i))).join('');
 const right=order.map(i=>btn('right'+i,k===0?pic(pairs[i].b):pairs[i].b,matched.includes(i)?'paired':'',fixed()||matched.includes(i),k===0?'aria-label="Картинка '+(order.indexOf(i)+1)+'"':'')).join('');
 return '<div class="match '+(k===0?'visual':'')+'"><div>'+left+'</div><div>'+right+'</div></div>'
}
function memory(){
 const n=card.pairs.length;
 return '<div class="memory">'+card.cards.map((v,i)=>{
 const p=card.pairs[v%n],ok=matched.includes(i),open=ok||opened.includes(i);
 return btn('flip'+i,open?v<n?p.a:p.b:'✦ '+(i+1),ok?'paired':open?'selected':'',ok||open)
 }).join('')+'</div>'+(opened.length===2?btn('turnOver','Закрыть пару ↻','quiet'):'')
}
const token=(t,i)=>btn('token'+i,t||'␣','token',fixed()||answers.includes(i));

function puzzle(){
 const {rack,parts,letter,line,text,shape}=card;
 const f=answers.map(i=>rack[i]);
 let answer=f.map((w,i)=>btn('remove'+i,w,'filled',fixed())).join('');
 if(letter&&shape){
  let j=0;answer=Array.from(shape).map(x=>x===' '?'<span class="space"></span>':j<f.length?btn('remove'+j,f[j++],'filled',fixed()):'<span class="blank">·</span>').join('')
 }
 if(text)answer=text.map((t,i)=>t.q.replace('___',i<f.length?btn('remove'+i,f[i],'filled',fixed()):'<mark>'+(i+1)+' ···</mark>')).join(' ');
 if(!answer)answer='<span class="dim">Здесь появится ответ</span>';
 return '<div class="puzzle '+(letter?'letters':line?'lines':text?'cloze':'')+'"><div class="drop">'+answer+'</div><div class="row mid">'+rack.map(token).join('')+'</div></div>'+(!fixed()?'<div class="row mid">'+btn('undo','↶ Убрать','quiet',!answers.length)+btn('check','Проверить','primary',answers.length!==parts.length)+'</div>':'')
}
function question(){
 const {type,opts,imgs,pieces,pairs,text,parts,cells,model,free,n}=card;
 switch(type){
 case 'pick':case 'pic':return choices();
 case 'spot':return '<div class="row mid">'+opts.map((t,i)=>btn('part'+i,t,fixed()&&i===card.a?'correct':'',fixed())).join('')+'</div>';
 case 'repair':return '<div class="row mid">'+pieces.map((v,i)=>btn('fault'+i,fixed()&&i===card.index?card.a:v,revealed&&i===card.index?fixed()?'correct':'selected':'',revealed)).join('')+'</div>'+(revealed&&!fixed()?choices():'');
 case 'insert':return '<div class="row mid">'+parts.concat(['']).map((v,i)=>btn('part'+i,fixed()&&i===card.a?card.lead:'+','place '+(fixed()&&i===card.a?'correct':''),fixed(),'aria-label="Вставить в позицию '+(i+1)+'"')+'<span lang="en">'+v+'</span>').join('')+'</div>';
 case 'pairs':return pairBoard();
 case 'memory':return memory();
 case 'gone':return '<div class="recall">'+imgs.map(i=>revealed&&!fixed()&&i===card.hidden?'<span>?</span>':pic(i)).join('')+'</div>'+(revealed?choices():btn('hide','Запомнил! Спрятать →','primary'));
 case 'search':return '<div class="finder" style="--n:'+n+'">'+cells.map((c,i)=>btn('cell'+i,c,fixed()&&card.path.includes(i)?'correct':i===first?'selected':'',fixed())).join('')+'</div>';
 case 'tiles':case 'cloze':return puzzle();
 case 'clue':return '<div class="paragraph" lang="en">'+text.map((r,i)=>{
  const j=r.full.toLowerCase().indexOf(r.fact.toLowerCase());
  return r.full.slice(0,j)+btn('fact'+i,r.fact,fixed()&&r.fact===card.a?'correct':'',fixed())+r.full.slice(j+r.fact.length)
 }).join(' ')+'</div>';
 case 'write':return '<form id="entry"><input type="text" id="field" placeholder="Ответ по-английски" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Введи ответ" '+(fixed()?'disabled':'')+' value="'+esc(typed)+'"><button class="primary" '+(fixed()?'disabled':'')+'>Проверить</button></form>'+(!fixed()?btn('keys',showKeys?'Убрать карточки':card.dict?'Собрать из слов':'Собрать из букв','quiet'):'')+(showKeys&&!fixed()?'<div class="row mid">'+letters.map((t,i)=>btn('key'+i,t===' '?'Пробел':t,'',answers.includes(i))).join('')+btn('clear','Стереть всё','quiet')+'</div>':'');
 case 'oral':return (free?'<textarea id="notes" placeholder="Можно записать свои фразы здесь" maxlength="700" aria-label="Свои фразы">'+esc(typed)+'</textarea>':'')+(!revealed?btn('showModel','Я ответил · Сверить','primary'):'<div class="model"><small>Один из вариантов</small><p lang="en">'+model+' '+voiced(model)+'</p></div>'+(!fixed()?'<p>Смысл передан? Нужная форма на месте?</p><div class="row mid">'+btn('yes','Да, получилось','primary')+btn('no','Ещё потренируюсь')+'</div>':''));
 }
}
function render(){
 const [title,how]=tasks[k],after=fixed();
 const canHelp=k!==28&&(card.tip||card.solution||card.type==='pairs');
 const tip=card.tip||(card.type==='pairs'?'Начни слева. Затем выбери карточку справа.':card.solution);
 const more=(card.type==='pick'||card.type==='write')&&l.id==='articles'?' Знак Ø означает, что артикль не нужен.':'';
 const progress=turn+Number(after);
 const step=order.length;
 const nextLabel=turn<step-1?'Дальше →':phase==='first'&&checks.includes(false)?'К повтору →':'Результат →';
 const status=after?('<div class="feedback solved"><span>'+(feedback||'Верно!')+' '+esc(solution)+'</span>'+(card.say?voiced(card.say):'')+'</div>'):feedback?'<div class="feedback">'+esc(feedback)+'</div>':'';
 $('task').innerHTML='<div class="step"><div class="over">'+(phase==='retry'?'Повтор':'Этап '+pad(k+1))+'</div><div class="meter"><div style="width:'+100*progress/step+'%"></div></div><b>'+(turn+1)+' из '+step+'</b></div><h2>'+title+'</h2><p class="how">'+how+more+'</p><div class="challenge">'+prompt()+question()+'</div><div class="bottom"><div role="status">'+status+'</div>'+
 (help&&canHelp?'<div class="tip">'+esc(tip)+'</div>':'')+'<div class="row ends">'+(canHelp&&!after?btn('help',help?'Скрыть':'Подсказка','quiet'):'<span></span>')+(after?btn('next',nextLabel,'primary'):'<span class="meterText">Верно сразу · '+score()+' / '+rounds.length+'</span>')+'</div></div>';
}
function wrong(message='Попробуй ещё раз.'){
 errors++;
 feedback=message;
 if(errors>=2&&k!==28)help=true;
 render()
}
function solve(ok=true,message=''){
 if(phase==='first')checks[turn]=ok&&errors===0&&!usedTip;
 view='solved';feedback=message||(ok?'Верно!':'Сравни с примером.');solution=card.solution||'';
 render()
}
function verify(ok,nudge){
 if(ok)return solve();
 if(k===28&&phase==='first')return solve(false,'Запомни верную форму.');
 if(k===28&&errors>=1)return wrong('Правильный вариант · '+card.solution+'. Выбери его.');
 wrong(nudge)
}
function done(){
 saveResult();
 const right=score(),n=rounds.length;
 $('task').innerHTML='<div class="summary">'+pic(l.images[k%6])+'<div><div class="over">Этап '+(k+1)+' завершён</div><h2>'+right+' из '+n+' с первой попытки</h2><p>'+(right===n?'Все задания пройдены.':phase==='retry'?'Повтор завершён. Счёт показывает первую попытку.':'Сравни свои фразы с примерами.')+'</p><div class="row">'+btn('again','Ещё раз','quiet')+'<a class="primary" href="'+(k===29&&extras()?extraHref('extra'):link(l,k===29?-1:k+1))+'">'+(k===29?(extras()?'Дополнительные задания':'К карте'):'Следующий этап')+' →</a></div></div></div>'
}
function next(){
 if(!fixed())return;
 if(++turn<order.length){begin();return}
 if(phase==='first'){
  const again=order.filter(i=>!checks[i]);
  if(again.length){phase='retry';order=again;turn=0;begin();return}
 }
 view='done';done()
}
const norm=v=>v.trim().toLowerCase().replace(/\s+/g,' ').replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/^(i'm)\b/,'i am').replace(/\b(we|you|they)'re\b/g,'$1 are').replace(/\b(he|she|it)'s\b/g,'$1 is').replace(/\bwon't\b/g,'will not').replace(/\b(is|are|has|have|do|does|did|was|were)n't\b/g,'$1 not');
// The extra route keeps its own score so the 30 original stages stay independent.
const section=params.get('section');
let bonus;
function sectionLink(key){
 if(key==='home'||key==='extra')return extraHref(key);
 return link(l,key);
}
function visit(key){location.assign(sectionLink(key).replace(/&amp;/g,'&'))}
function plusStart(){
 const text=extras()[section].trim().split(/\r?\n/);
 const [title,instruction]=text;
 const questions=[],closing=[];
 for(const raw of text.slice(2)){
  const line=raw.trim();
  if(!line)continue;
  const match=line.match(/^\d+[.)]\s*(.*?)\[([^\]]+)\](.*)$/u);
  if(match){
   const [,left,key,right]=match;
   questions.push({left,key,right,sentence:(left+(/^[Ø∅]$/.test(key)?'':key)+right).replace(/\s*\([^)]*\)\s*$/,'').replace(/[^a-zA-Z0-9.,!?\s’'-]/g,'').replace(/\s+([.,!?])/g,'$1').replace(/\s+/g,' ').trim()});
  }else closing.push(line);
 }
 if(!questions.length){landing();return}
 const bank=Array.from(new Set(questions.map(q=>q.key==='Ø'?'Ø':q.key.toLowerCase())));
 for(let j=bank.length-1;j>0;j--){
  const at=Math.floor(Math.random()*(j+1));[bank[j],bank[at]]=[bank[at],bank[j]]
 }
 const name=l.title+' · '+extraTitles[section];
 bonus={questions,bank,title,instruction,closing,name,order:questions.map((_,i)=>i),missed:new Set(),index:0,review:false,mode:section==='extra'?'word':'type',solved:false};
 const prev=section==='extra'?29:'extra',next=section==='extra'?'home':-1;
 root.innerHTML=header()+'<div class="sectionBar"><a href="'+link(l)+'">← '+l.title+'</a>'+btn('map','Карта урока ▾')+'</div><section class="board"><div id="plusTask"></div></section><div class="navlinks"><a href="'+sectionLink(prev)+'">← '+(prev===29?'Этап 30':extraTitles.extra)+'</a><a href="'+sectionLink(next)+'">'+(next===-1?'К уроку':extraTitles.home)+' →</a></div>'+notes();
 window.SafariPlayer?.start(name,{
  prev:()=>visit(prev),next:()=>visit(next),prevLabel:'Раздел назад',nextLabel:next===-1?'К уроку':'Дальше',
  read:()=>{const q=bonus.questions[bonus.order[bonus.index]];return !q?'':bonus.solved?q.sentence:(q.left+' blank '+q.right).replace(/\s*\([^)]*\)\s*$/,'')}
 });
 plusRender()
}
function plusRender(){
 const b=bonus,q=b.questions[b.order[b.index]];
 const words=b.mode==='word';
 const target=b.solved?'<mark>'+esc(q.key)+'</mark>':words?'<span id="plusDrop">___</span>':'<input id="plusFill" aria-label="Пропущенные слова" maxlength="60" autocomplete="off" spellcheck="false" autocapitalize="off" size="10">';
 const controls=words?'<div class="row mid plusRack">'+b.bank.map((value,i)=>btn('plusPick',esc(value),'',false,'lang="en" draggable="true" data-choice="'+i+'"')).join('')+'</div>':'<button type="submit" class="primary">Проверить →</button>';
 const switcher=btn('plusSwitch',words?'Вписать ответ':'Выбрать из слов','quiet');
 const caption=b.instruction.replace(/^(Перетащи ответы в пропуски|Впиши ответы)\.\s*/,'');
 const story=b.questions.slice(0,b.order[b.index]);
 const before=story.length?'<div class="plusStory" lang="en"><span class="over" lang="ru">Начало истории</span><p>'+story.map(r=>esc(r.sentence)).join(' ')+'</p></div>':'';
 const result=b.review?b.questions.length-b.missed.size:b.order.slice(0,b.index).filter(j=>!b.missed.has(j)).length;
 const hint=words?'Нажми на ответ или перетащи его в пропуск.':'Впиши ответ по-английски.'+(b.bank.includes('Ø')?' Если артикль не нужен, впиши 0.':'');
 $('plusTask').innerHTML='<div class="step"><div class="over">'+(b.review?'Повтор':extraTitles[section])+'</div><div class="meter"><div style="width:'+100*(b.index+Number(b.solved))/b.order.length+'%"></div></div><b>'+(b.index+1)+' из '+b.order.length+'</b></div><h2>'+esc(b.title)+'</h2>'+
 '<p class="how">'+esc(caption)+' '+(b.solved?'Послушай фразу и повтори её.':hint)+'</p><div class="plusWork">'+closeup(b)+'<form id="plusForm"><p class="plusPhrase" lang="en">'+esc(q.left)+target+esc(q.right)+'</p>'+
 (b.solved?audio(q.sentence,'Слушать') :controls)+'</form></div><div id="plusMessage" role="status" aria-live="polite">'+(b.solved?'<div class="feedback solved">Верно!</div>':'')+'</div>'+
 '<div class="row ends">'+(b.solved?'<span></span>'+btn('plusNext',b.index+1<b.order.length?'Дальше →':!b.review&&b.missed.size?'Повторить трудные →':'Творческое задание →','primary'):switcher+'<span class="meterText">Без ошибок · '+result+' / '+b.questions.length+'</span>')+'</div>'+before;
}
function plusCheck(value){
 const b=bonus;
 if(!b||b.over||b.solved||typeof value!=='string')return;
 const i=b.order[b.index],q=b.questions[i];
 if(!value.trim()){$('plusMessage').textContent='Напиши ответ или выбери слово.';return}
 if(norm(value)===norm(q.key)||(q.key==='Ø'&&/^[0∅-]$/.test(value.trim()))){
  b.solved=true;plusRender();speak(q.sentence);return;
 }
 b.missed.add(i);
 $('plusMessage').innerHTML='<div class="feedback">Попробуй ещё раз. '+(b.mode==='word'?'Сверь ответ с правилом.':'Проверь написание или выбери ответ из списка.')+'</div>';
 if(b.mode==='type')$('plusFill').select()
}
function plusNext(){
 const b=bonus;
 if(!b.solved||b.over)return;
 b.solved=false;b.index++;
 if(b.index<b.order.length)return plusRender();
 if(!b.review&&b.missed.size){
  b.review=true;b.order=[...b.missed];b.index=0;plusRender();return;
 }
 b.over=true;
 const n=b.questions.length,right=n-b.missed.size;
 const [heading,...lines]=b.closing;
 const forward=section==='extra'?'<a class="primary" href="'+extraHref('home')+'">Домашняя работа →</a>':'<a class="primary" href="'+link(l)+'">К уроку →</a>';
 $('plusTask').innerHTML='<div class="over">С первой попытки · '+right+' из '+n+'</div><h2>'+esc(heading||'Творческое задание')+'</h2><div class="plusWork">'+closeup(b)+'<div class="plusCreative">'+lines.map(line=>'<p>'+esc(line)+'</p>').join('')+'</div></div><div class="row ends">'+btn('plusAgain','Ещё раз','quiet')+forward+'</div>';
 try{sessionStorage.setItem(storageKey()+'.'+section,JSON.stringify([right,n]))}catch{}
 window.SafariPlayer?.finish(b.name,right,n)
}
function plusAction(action,el){
 if(action==='plusAgain')return plusStart();
 if(action==='plusNext')return plusNext();
 if(action==='plusPick')return plusCheck(bonus.bank[Number(el.dataset.choice)]);
 if(action==='plusSwitch'&&!bonus.solved){
  bonus.mode=bonus.mode==='word'?'type':'word';plusRender();
  if(bonus.mode==='type')$('plusFill').focus()
 }
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='plusForm')return;
 e.preventDefault();plusCheck($('plusFill')?.value)
});
document.addEventListener('dragstart',e=>{
 if(e.target.dataset?.choice!=null)e.dataTransfer.setData('text/plain',e.target.dataset.choice)
});
document.addEventListener('dragover',e=>{if(e.target.id==='plusDrop')e.preventDefault()});
document.addEventListener('drop',e=>{
 if(e.target.id!=='plusDrop'||!bonus)return;
 e.preventDefault();
 const i=e.dataTransfer.getData('text/plain');
 if(/^\d+$/.test(i))plusCheck(bonus.bank[Number(i)])
});
function handle(action,el){
 if(action.startsWith('plus'))return plusAction(action,el);
 if(el?.dataset.voice)return speak(el.dataset.voice);
 if(action==='close'){pop.close();return}
 if(['dictionary','rule','map'].includes(action))return openDialog(action);
 if(action==='again')return start();
 if(action==='next'){next();window.scrollTo(0,0);return}
 if(view==='done')return;
 if(action==='transcript'){showText=!showText;render();return}
 if(fixed())return;
 const [_,a,num]=action.match(/^(\D+)(\d*)$/)||[],i=Number(num);
 const {type,opts,index,pairs,cards,parts,rack,n,path,name}=card;
 switch(a){
 case 'help':help=!help;usedTip=true;break;
 case 'pick':return verify(opts[i]===card.a);
 case 'part':return verify(i===card.a);
 case 'fact':return verify(card.text[i].fact===card.a);
 case 'fault':if(i!==index)return wrong('Эта часть верна. Найди другую.');revealed=true;feedback='Замени выделенную часть.';break;
 case 'left':first=i;feedback='Теперь найди пару справа.';break;
 case 'right':
  if(first<0){feedback='Сначала выбери карточку слева.';break}
  if(i!==first)return wrong('Другая пара. Попробуй ещё.');
  speak(pairs[i].a+(k===10?' '+pairs[i].b:''));
  first=-1;feedback='Есть пара!';matched.push(i);
  if(matched.length===pairs.length)return solve(true,'Все пары найдены!');
  break;
 case 'flip':
  if(opened.length===2)opened=[];
  opened.push(i);feedback='';
  if(opened.length===2){
   if(cards[opened[0]]%pairs.length===cards[i]%pairs.length){
    matched.push(...opened);opened=[];speak(pairs[cards[i]%pairs.length].a);
    if(matched.length===cards.length)return solve(true,'Все пары найдены!');
   }else{feedback='Запомни карточки и открой другую пару.'}
  }
  break;
 case 'turnOver':opened=[];feedback='';break;
 case 'hide':revealed=true;break;
 case 'cell':
  if(first<0){first=i;feedback='Теперь нажми на последнюю букву.';break}
  {
   const d=i-first,dir=first%n===i%n?n:1;
   const valid=d===(name.length-1)*dir&&(dir!==1||Math.floor(first/n)===Math.floor(i/n))&&Array.from(name).every((v,j)=>v===card.cells[first+dir*j]);
   if(valid){card.path=Array.from(name,(_,j)=>first+dir*j);solve();return}
   first=-1;return wrong('Сначала первая буква, потом последняя. Ищи вправо или вниз.')
  }
 case 'token':answers.push(i);feedback='';break;
 case 'remove':answers.splice(i,1);feedback='';break;
 case 'undo':answers.pop();feedback='';break;
 case 'check':{
  const cmp=answers.map(i=>rack[i]);
  const index=cmp.findIndex((v,i)=>v!==parts[i]);
  if(index<0&&cmp.length===parts.length)return solve();
  const bad=Math.max(0,index);answers.splice(bad);
  return wrong('Верное начало осталось. Проверь позицию '+(bad+1)+'.')
 }
 case 'keys':showKeys=!showKeys;answers=[];typed='';break;
 case 'key':answers.push(i);typed=answers.map(j=>letters[j]).join(card.dict?' ':'');break;
 case 'clear':answers=[];typed='';break;
 case 'submit':
  if(!typed.trim()){feedback='Введи ответ или выбери карточки.';break}
  if(norm(typed)!==norm(card.a)&&showKeys){typed='';answers=[]}
  return verify(norm(typed)===norm(card.a),'Проверь написание. Можно собрать ответ из карточек.');
 case 'showModel':revealed=true;break;
 case 'yes':return solve(true,'Ответ проверен.');
 case 'no':return solve(false,'Вернёмся к этой фразе.');
 }
 render()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');
 if(b&&!b.disabled)handle(b.dataset.action,b)
});
document.addEventListener('input',e=>{if(e.target.id==='field'||e.target.id==='notes')typed=e.target.value});
document.addEventListener('submit',e=>{if(e.target.id==='entry'){e.preventDefault();typed=$('field').value;handle('submit')}});
if(!l)directory();else if(k<0&&Object.hasOwn(extraTitles,section)&&extras())plusStart();else if(k<0)landing();else start();
})();
