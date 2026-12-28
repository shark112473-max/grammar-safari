'use strict';
const TrailEngine=(()=>{
const {lessons,clean}=TrailData;
const group=['Словарь в кадрах','Первые шаги','Лаборатория фраз','Архив детектива','Самостоятельная работа'];
const tasks=[
 ['Стыковка','Нажми на английское слово и найди его картинку. Собери все пары.'],
 ['Сигнал по рации','Послушай слово. Найди картинку, которая ему подходит.'],
 ['Верю или нет','Проверь подпись. Если она чужая, подбери верное слово.'],
 ['Рассыпанные буквы','Составь слово из букв. Нажми на букву в ответе, чтобы вернуть её.'],
 ['Секретные пары','Переворачивай по две карточки. Ищи английское слово и его перевод.'],
 ['Пропавший кадр','Запомни картинки и нажми на кнопку. Какой кадр исчез?'],
 ['Под лупой','Найди в английской фразе нужную часть. Нажми на неё.'],
 ['Вставь слово','Выбери вариант для пропуска. Проверь форму и смысл.'],
 ['Редактор','Прочитай перевод и проверь выделенную часть. Оставь её или выбери замену.'],
 ['Ключ от замка','Куда подходит ключ? Выбери фразу для этого слова.'],
 ['Порванные записки','Нажми на начало слева и послушай записку. Найди справа конец именно этой фразы. Если звука нет, помогут значки и кнопка Перевод.'],
 ['Поиск слов','Найди слово на поле. Нажми сначала на первую букву, потом на последнюю. Ищи вправо или вниз.'],
 ['Поймай ошибку','Нажми на неверный фрагмент, затем найди ему замену.'],
 ['Дырявый шифр','Восстанови недостающую букву в слове по смыслу фразы.'],
 ['Свободное место','Выбери дорожный знак + там, где нужно вставить пропущенную часть.'],
 ['Устный перевод','Послушай сообщение. Выбери его точный перевод.'],
 ['Незваный гость','Убери лишнее слово или сочетание, чтобы осталась правильная фраза.'],
 ['Собери фразу','Восстанови порядок слов. Начни с заглавной буквы, закончи знаком препинания.'],
 ['Записки из поездки','Вставь слова в текст по порядку. Каждую карточку можно использовать один раз.'],
 ['В поисках улики','Прочитай историю и выбери в ней ответ на вопрос.'],
 ['Свидетель','Найди в дневнике строку, о которой говорит свидетель. Проверь, не изменил ли он деталь.'],
 ['Перемешанные страницы','Прослушай рассказ. Собери предложения в том порядке, в котором они звучат.'],
 ['Интервью','Послушай вопрос и найди ответ в рассказе.'],
 ['Звуковая дорожка','Озвучь кадр по-английски. Сравни свой вариант с образцом.'],
 ['Слово по памяти','Впиши английское название с картинки. Если трудно, можно открыть буквы.'],
 ['Короткий ответ','Впиши только пропущенную часть. Можно собрать ответ на экране.'],
 ['Диктант','Запиши точно то, что услышишь. Знаки препинания в конце можно пропустить.'],
 ['Спираль','Вспомни знакомые слова и формы. Они перемешаны с заданиями из других разделов.'],
 ['Контрольная точка','Выполни восемь заданий на одной странице. Меняй ответы до общей проверки.'],
 ['Мой репортаж','Составь свои фразы. Их можно сказать вслух или записать в поле.']
];
const messageClues={"be":[[2,"🧭 Day 1"],[2,"🟢"],[2,"😄"],[2,"👟 💧"],[3,"✨ 🧼"],[3,"🎭 🎟️"],[4,"🌧️"],[3,"🚲 🟤"],[2,"🤝"],[2,"🔋 100%"],[2,"🏆 👥"],[3,"🎒 ✅"]],
"simple":[[3,"🏫 14:00 → 🗺️ 15:00"],[3,"💬 📖 · Fri"],[2,"🏊 07:00 → 🥣 08:00"],[3,"🕛 12:00"],[3,"🐦 🌅"],[3,"🎤 🏫"],[4,"⚽ 🏠"],[3,"🥾 🥾"],[4,"🌅 + 🌙"],[4,"🚫 🪙"],[3,"👜"],[4,"♟️ · Sun"]],
"continuous":[[3,"☕ 🫧"],[3,"🐴"],[3,"🖌️ 🚪"],[3,"🐕 ⬆️"],[3,"💧"],[2,"🕺 🎵"],[3,"🏃 🚫"],[3,"⛺"],[4,"🪵"],[2,"🛌 🚫"],[3,"✏️ 🖼️"],[4,"📝 🎵"]],
"mixed":[[3,"🏃 07:30 → 🏫 08:30"],[3,"🪁"],[3,"📅 Fri · Fri · Fri"],[4,"💤"],[3,"📖 → 🛌"],[2,"🍴"],[3,"🍳 · Mon"],[3,"♟️ · 1× / 7 days"],[3,"🎤 🌳"],[4,"🐶 🔇"],[3,"🥛 🧃"],[5,"🏠 · 6 days / 7"]],
"past":[[2,"📷 🖼️"],[2,"🛴 · Sun"],[2,"🐭 🌙"],[3,"⬆️ 🎒"],[2,"🚪 · 1 h"],[3,"📞 🧭"],[3,"📷 🚫"],[4,"🐭 → ?"],[3,"💧 👢"],[6,"🎬 · 30 min"],[3,"📦"],[4,"📝"]],
"perfect":[[3,"🧱 🗼"],[3,"📄 ✈️"],[4,"🎨 🧱"],[4,"🐒 🌴"],[4,"🏊 🏞️"],[4,"🎸"],[4,"📄 10 / 10"],[3,"👨‍✈️ 🤝"],[3,"🥪"],[4,"📖"],[3,"📷"],[3,"🏆"]],
"future":[[3,"🎒"],[4,"🌧️"],[4,"🚩"],[3,"☂️"],[4,"🌱 → 🌻"],[3,"🗓️ +1 day"],[4,"🔵 ⛺"],[2,"👥 🛏️"],[3,"🌙 −5°C"],[4,"🤐"],[3,"👢 📏"],[3,"👋 ➕"]],
"articles":[[2,"🛶 · 0"],[3,"🔔 🔊"],[2,"🍌 🍌"],[2,"🔴 ☂️"],[2,"🟠 🎒"],[2,"🥁"],[3,"🥛 🚫"],[2,"🔑 🚪"],[2,"🍎"],[4,"🐕 · S"],[2,"🎾"],[6,"🦉 ⚪"]],
"number":[[3,"3 × 🦊"],[2,"1 × 🍊"],[3,"2 × 🐭"],[2,"5 × 🍎"],[3,"2 × ⌚"],[2,"📦 📦"],[3,"1 × ☂️"],[2,"👧 👦 · ?"],[2,"🐶 🐶"],[3,"0 × 🚌"],[2,"🦈 🦷"],[2,"🥶"]],
"demonstratives":[[3,"🍎 → me"],[2,"⛺ → us"],[2,"⛰️ ⬆️"],[3,"🗺️ ✨"],[2,"🐦 · 100 m"],[3,"✋ 🖊️"],[4,"🎒 ≠ me"],[2,"🔑 🔑"],[2,"☂️"],[2,"🌊 · 💧 🚫"],[3,"💡 · 1 km"],[2,"🍎 🍎"]],
"there":[[4,"⛺"],[4,"🦆 💦"],[4,"🍶"],[4,"🪜"],[3,"🎒 🕳️"],[4,"🥣"],[3,"🎟️ 🚫"],[2,"🛝"],[5,"🚰"],[3,"❄️"],[2,"⛺ ⛺ · ?"],[4,"🎒 ↓"]],
"have":[[3,"🗺️ ✨"],[4,"🟡 📷"],[3,"⚪ 🪁"],[4,"🐇 👂"],[4,"🎸"],[3,"🥁"],[5,"⚽ 🚫"],[3,"🎟️"],[4,"🟢 🚪"],[4,"🎈 🚫"],[5,"👜"],[5,"🎒 = 🎒"]],
"comparative":[[3,"🐆 100 > 🐭 10"],[3,"2026 > 2023"],[3,"🐘 > 🐎"],[3,"🔵 500 m > 🔴 300 m"],[4,"🎢 2 🤩 > 1 🙂"],[3,"🐢 1 < 🐇 50"],[4,"🎮 20 🧩 > 5 🧩"],[3,"🎒 ? kg"],[4,"🛣️ ⭐⭐⭐ > ⭐⭐"],[4,"🟢 90 < 🔴 120"],[2,"👦 📏"],[3,"🥾 2 ⭐ < 1 ⭐⭐⭐"]],
"superlative":[[4,"4 × 🐒"],[4,"📷 📖"],[2,"🐒 📏"],[3,"🐆 🏁"],[5,"3 × 🧭"],[3,"🐘"],[4,"🐪 📏"],[4,"⚽ 😂"],[2,"☀️ 35°C"],[4,"📅 🧳"],[5,"🐚 🏖️"],[2,"🎒 8 kg"]],
"degrees":[[3,"🧑 > 👨"],[4,"🚲 2026 · 2022 · 2021"],[3,"🛴 2020 = 2020"],[4,"🔴 30 000 > 🔵 20 000"],[4,"🏅 ⬆️"],[3,"🧱 📏 = ?"],[4,"🚲 9 kg ≠ 12 kg"],[3,"🏁 ? m"],[4,"🏎️ 😓"],[2,"Finn 9 · Mia 12"],[4,"💪 🏋️"],[3,"⭐⭐⭐ = ⭐⭐⭐"]],
"place":[[3,"👖"],[4,"🪑 🌳"],[3,"🥁 ↓"],[3,"🐸 💧"],[3,"🗺️ ⬆️"],[3,"🚌"],[4,"🚪"],[3,"☕ 🔑 ☕"],[3,"📖"],[4,"🐭 🥾"],[3,"🧺"],[4,"🛏️ 🎒 🪑"]],
"time":[[2,"🕖 07:00"],[2,"📅 Wed"],[3,"🌷 Mar · Apr · May"],[2,"🌇 19:00"],[3,"🌅 Fri · 08:00"],[4,"🕛 12:00"],[4,"🦇 🌙"],[3,"📆 Jul"],[3,"📅 12.05"],[3,"🫖 15:30"],[3,"🕝 14:30"],[3,"🎄 Dec"]],
"motion":[[2,"🚇 🌑"],[3,"⬆️ 🚧"],[2,"🚴 〰️"],[3,"🐸 ↘️ 💦"],[3,"🇬🇧 ✈️ 🇮🇹"],[3,"🏊 ↔️"],[3,"🏫 🚪 →"],[4,"🚌 → 🏫 →"],[3,"👶 → ⚽"],[3,"🌳 ⬆️"],[3,"⛰️ ↘️ 🛴"],[3,"🏃 🔄 💧"]]};
function build(l,k,random=Math.random,legacy=false){
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const take=(a,n)=>shuffle(a).slice(0,n);
const seq=n=>Array.from({length:n},(_,i)=>i);
const uniq=a=>Array.from(new Set(a));
const others=(a,v,n=2)=>shuffle([v,...take(uniq(a).filter(x=>x!==v),n)]);

 const words=l.words,rows=l.rows,text=l.text,valid=rows.filter(x=>x.a!=='Ø'),photo=words.map(w=>w.img),read=text.map(t=>t.full).join(' ');
 const pic=(w)=>({type:'pic',a:w.img,opts:others(photo,w.img,3),audio:w.en,reveal:w.en,solution:w.en+' · '+w.ru,say:w.en});
 const choose=(a,opts,lead,more={})=>({type:'pick',a,opts:shuffle(opts),lead,...more});
 const yes=(ok,lead,more)=>choose(ok?'Да':'Нет',['Да','Нет'],lead,more);
 const gram=(r,lesson=l)=>({note:r.ru,tip:lesson.rule,solution:r.full,say:r.full});
 const gap=(r,lesson=l)=>choose(r.a,[r.a,...r.bad],r.q,gram(r,lesson));
 const judge=(r,ok)=>yes(ok,ok?r.full:clean(r.left+r.bad[0]+r.right),gram(r));
 const slots=(r,a=r.a)=>[...r.left.trim().split(/ +/).filter(Boolean),a,...r.right.trim().split(/ +/).filter(v=>v&&!/^[.!?]+$/.test(v))];
 const pos=r=>r.left.trim().split(/ +/).filter(Boolean).length;
 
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
 case 2:if(!legacy){
  const captions=shuffle(words), flags=shuffle([true,true,false,false,random()<.5,random()<.5]);
  return captions.map((w,i)=>{
   const label=flags[i]?w.en:take(words.filter(x=>x.en!==w.en),1)[0].en;
   return {type:'caption',img:w.img,voice:label,lead:label,a:w.en,opts:others(words.map(v=>v.en),w.en).filter(v=>v!==label),
    solution:w.en+' · '+w.ru,say:w.en,tip:w.ru}
  })
 }
 return shuffle([true,false,true,false,false,true]).map((ok,i)=>{const w=words[i];let val=ok?w.en:take(words.filter(x=>x.en!==w.en),1)[0].en;return yes(ok,val,{img:w.img,voice:val,solution:w.en+' · '+w.ru,say:w.en})});
 case 3:return shuffle(words).map(w=>tape(w.en.replaceAll(' ','').toUpperCase().split(''),{img:w.img,note:w.ru,letter:true,shape:w.en,tip:w.en.slice(0,2)+'…',solution:w.en,say:w.en}));
 case 4:return matrix(words.map(w=>({a:w.en,b:w.ru})),'memory');
 case 5:return take(words,4).map(w=>{
  const pool=others(words,w,3);
  return {type:'gone',a:w.en,imgs:pool.map(v=>v.img),hidden:w.img,opts:shuffle(pool.map(v=>v.en)),solution:w.en+' · '+w.ru,say:w.en}
 });
 case 6:return take(valid,6).map(r=>({type:'spot',opts:slots(r),a:pos(r),lead:'Найди '+l.target+'.',spotHint:r.q,voice:r.full,...gram(r)}));
 case 7:{
  const yes=rows.filter(r=>r.full.endsWith('?')),neg=rows.filter(r=>!r.full.endsWith('?')&&/\bnot\b/.test(r.full));
  const must=[...take(yes,2),...take(neg,2)];
  return shuffle([...must,...take(rows.filter(r=>!must.includes(r)),8-must.length)]).map(r=>gap(r))
 }
 case 8:if(!legacy){
  const flags=shuffle([true,false,false,false,random()<.5,random()<.5]);
  return take(rows,6).map((r,i)=>{
   const given=flags[i]?r.a:take(r.bad,1)[0];
   return {type:'edit',left:r.left,right:r.right,given,a:r.a,opts:[given,...shuffle([r.a,...r.bad].filter(v=>v!==given))],...gram(r)}
  })
 }
 return shuffle([...asked,true,false]).map((ok,i)=>judge(rows[(i+6)%12],ok));
 case 9:return take(rows,5).map(r=>{
  const options=take(rows.filter(o=>o.a.toLowerCase()!==r.a.toLowerCase()&&!o.a.toLowerCase().includes(r.a.toLowerCase()+' ')),2);
  return {type:'pick',a:r.q,opts:shuffle([r.q,...options.map(x=>x.q)]),subs:Object.fromEntries([r,...options].map(x=>[x.q,x.ru])),lead:r.a,tip:l.rule,solution:r.full,say:r.full}
 });
 case 10:{
  const lines=rows.map((r,j)=>{
   const [cut,cue]=messageClues[l.id][j];
   const full=r.full.replace('Where is the key to this one door?', 'Where is the key to this door?')
    .replace('Are the kids making a tent?', 'Are the kids putting up a tent?')
    .replace('The film was not long last night.', 'The film we watched last night was not long.');
   const tokens=full.split(' ');
   return {a:tokens.slice(0,cut).join(' '),b:tokens.slice(cut).join(' '),cue,sub:r.ru,full}
  });
  const result=matrix(take(lines,5)),card=result[0];
  if(card.order.every((v,i)=>v===i))card.order.push(card.order.shift());
  return result
 }
 case 11:return take(words,5).map(w=>{
   const name=w.en.toUpperCase().replaceAll(' ',''),n=Math.max(6,name.length),cells=seq(n*n).map(()=>String.fromCharCode(65+Math.floor(random()*26))),inc=random()<.5?1:n;
   let start=Math.floor(random()*n)*(inc===1?n:1)+Math.floor(random()*(n-name.length+1))*inc;
   const path=seq(name.length).map(i=>start+i*inc);path.forEach((v,i)=>cells[v]=name[i]);
   return {type:'search',cells,n,path,name,note:w.ru,lead:w.en,voice:w.en,solution:w.en+' · '+w.ru,say:w.en}
 });
 case 12:return take(valid,5).map(r=>({type:'repair',pieces:slots(r,r.bad[0]),index:pos(r),opts:shuffle([r.a,...r.bad]),a:r.a,...gram(r)}));
 case 13:return take(valid.filter(r=>r.a.length>=2),5).map(missing);
 case 14:return take(valid,5).map(r=>({type:'insert',parts:slots(r,'').filter(Boolean),a:pos(r),lead:r.a,...gram(r)}));
 case 15:return take(rows,6).map(sound);
 case 16:return take(valid,5).map(r=>{let opts=slots(r),i=pos(r)+(random()<.5?1:0);opts.splice(i,0,r.bad[1]);return {type:'spot',a:i,opts,...gram(r)}});
 case 17:return take(rows,5).map(r=>tape(r.full.split(' '),{...gram(r),tip:r.full.split(' ').slice(0,2).join(' ')+'…'}));
 case 18:return [{...tape(text.map(t=>t.a),{}),type:'cloze',text,solution:read,say:read,tip:l.rule}];
 case 19:return shuffle(text).map(t=>({type:'clue',text,lead:t.ask,a:t.fact,voice:t.ask,tip:t.ru,solution:t.full,say:t.full}));
 case 20:if(!legacy){
  const flags=shuffle([true,false,random()<.5,random()<.5]);
  return shuffle(text).map((t,i)=>{
   const quote=flags[i]?t.full:t.falseText;
   return {type:'proof',text,lead:quote,a:t.fact,index:text.indexOf(t),voice:quote,opts:shuffle([t.fact,t.lie]),
    tip:t.ru,solution:t.full,say:t.full}
  })
 }
 return shuffle(asked).map((ok,i)=>yes(ok,ok?text[i].full:text[i].falseText,{voice:ok?text[i].full:text[i].falseText,passage:read,solution:text[i].full,say:text[i].full}));
 case 21:return [tape(text.map(v=>v.full),{audio:read,reveal:read,line:true,solution:read,say:read})];
 case 22:if(!legacy)return shuffle(text).map((t,i)=>{
  const scene={audio:t.ask,reveal:t.ask,passage:read,solution:t.full,say:t.full,tip:t.ru};
  if(i===1||i===3)return write(t.fact,'',{...scene,how:'Послушай вопрос. Выпиши одно слово из рассказа, которое отвечает на него.'});
  return choose(t.fact,shuffle([t.fact,t.lie,...take(text.filter(x=>x!==t),1).map(x=>x.fact)]),'',{...scene,how:'Послушай вопрос. Выбери верный ответ по рассказу.'})
 });
 return shuffle(text).map(t=>choose(t.fact,[t.fact,t.lie], '',{audio:t.ask,reveal:t.ask,passage:read,solution:t.full,say:t.full}));
 case 23:return text.map((t,i)=>({type:'oral',note:'Кадр '+(1+i),frame:i,lead:t.ru,tip:t.q,model:t.full,say:t.full}));
 case 24:return shuffle(words).map(w=>write(w.en,'',{img:w.img,note:w.ru,solution:w.en,say:w.en,tip:'Начало слова · '+w.en.slice(0,2)+'…'}));
 case 25:return take(valid,6).map(r=>write(r.a,r.q,gram(r)));
 case 26:return take(rows.filter(r=>r.full.split(' ').length<=9),4).map(r=>write(r.full,'',{audio:r.full,reveal:r.ru,dict:true,solution:r.full,say:r.full,tip:r.q}));
 case 27:{
   const n=lessons.indexOf(l),past=n>0?[lessons[n-1],...take(lessons.slice(0,n-1),1)]:[];
   const [w1,w2]=take(words,2),[one,two,listen,...own]=take(rows,5-past.length);
   const recall=past.map(p=>({...gap(take(p.rows,1)[0],p),topic:p.title}));
   if(!legacy)return shuffle([pic(w1),write(w2.en,'',{img:w2.img,note:w2.ru,solution:w2.en,say:w2.en,how:'Вспомни и впиши слово по картинке.'}),
    gap(one),tape(two.full.split(' '),{...gram(two),how:'Собери фразу по переводу.'}),...recall,...own.map(row=>gap(row)),sound(listen)]);
   return shuffle([pic(w1),pic(w2),gap(one),gap(two),...recall,...own.map(row=>gap(row)),sound(listen)]);
 }
 case 28:{
  const spelling=take(valid.filter(r=>r.a.length>=2),1)[0],p=take(rows.filter(r=>r!==spelling),6);
  if(!legacy){
   const [w,v]=take(words,2),t=take(text,1)[0];
   const proof=shuffle(text.map(line=>line.full));
   return [
    {...pic(w),how:'Послушай слово. Найди картинку.'},
    {...gap(p[0]),how:'Вставь нужную форму.'},
    write(v.en,'',{img:v.img,note:v.ru,solution:v.en,say:v.en,how:'Вспомни слово по картинке. Впиши его по-английски.'}),
    {...missing(spelling),how:'Какая буква потерялась?'},
    tape(p[1].full.split(' '),{...gram(p[1]),voice:p[1].full,how:'Собери фразу по переводу. Если возможны разные варианты, сверь порядок слов на слух.'}),
    {...sound(p[2]),how:'Послушай сообщение. Выбери его перевод.'},
    {type:'pick',lead:t.ask,voice:t.ask,a:t.full,opts:proof,solution:t.full,say:t.full,how:'Какая строка из истории отвечает на вопрос?'},
    write(p[3].a,p[3].q,{...gram(p[3]),how:'Впиши пропущенную часть по переводу.'+(p[3].a.length>3?' Подсказка · '+p[3].a.replace(/\B[a-z]/gi,'_'):'')})
   ];
  }
  return shuffle([pic(take(words,1)[0]),gap(p[0]),gap(p[1]),gap(p[2]),judge(p[3],false),judge(p[4],true),missing(spelling),sound(p[5])]);
 }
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
const home=()=>'<a href="./index.html" class="brand"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" stroke="#ffca64" stroke-width="2" fill="none"/><path d="m34 9-5 19-19 10 9-19z" fill="#ecf1da"/><path d="m34 9-5 19-10-9z" fill="#ffca64"/></svg>Grammar <b>Safari</b></a>';
const header=()=>'<header>'+home()+'<nav>'+(l?'<a href="./index.html">Все уроки</a>'+btn('dictionary','Слова')+btn('rule','Правило'):'<a href="../index.html">На главную ↗</a>')+'</nav></header>';
const mapWords=()=>'<div class="lexicon">'+l.words.map(w=>'<article>'+pic(w.img)+'<div><strong lang="en">'+w.en+'</strong><p>'+w.ru+'</p>'+audio(w.en)+'</div></article>').join('')+'</div>';
const theory=()=>'<div class="rule"><h3>'+l.title+'</h3><div>'+l.rule+'</div><div class="sample"><span lang="en">'+l.example+'</span>'+audio(l.example)+'</div></div>';
const notes=()=>'<details><summary>Учителю</summary><p>'+l.teacher+'</p>'+(extras()?.tip?extras().tip.split('\n').map(s=>'<p>'+esc(s)+'</p>').join(''):'')+'<p>За каждую задачу начисляется один балл, если ответ выбран с первой попытки. Пары и сборка текста считаются одной задачей на всё поле. Устный ответ ученик сверяет с образцом. Он остаётся без автоматического балла. Ответ с открытым текстом или опорой возвращается на повтор.</p></details>';
function openDialog(kind){
 let content=kind==='dictionary'?'<h2>Слова урока</h2>'+mapWords():kind==='rule'?theory()+notes():'<h2>Выбери этап</h2>'+menu()+morePractice();
 pop.innerHTML='<div class="close">'+btn('close','Закрыть ×')+'</div>'+content;
 pop.showModal()
}
// Personal results stay on this device. Drafts are scoped to this tab.
const profile=()=>String(window.SafariPlayer?.profileKey?.()||'guest');
let owner=profile(),dirty=false,storageNotice=false;
const backup=new Map(),storageKey=()=> 'gs.trail.v2.'+encodeURIComponent(owner)+'.'+l.id;
const draftKey=()=>practicing?reviewKey()+".draft":storageKey()+'.draft.'+(k<0?section:k);
function readStore(key,draft=false){
 if(backup.has(key))return backup.get(key);
 try{return JSON.parse((draft?sessionStorage:localStorage).getItem(key))}catch{return null}
}
function saveStore(key,value,draft=false){
 backup.set(key,value);
 try{
  const area=draft?sessionStorage:localStorage;
  if(value===null)area.removeItem(key);else area.setItem(key,JSON.stringify(value));
  if(draft)dirty=false;
 }catch{
  if(draft&&value!==null)dirty=true;
  if(!storageNotice){
   storageNotice=true;
   notice('Хранилище недоступно. Не закрывай эту страницу до окончания работы.')
  }
 }
}
// The review book stores exercise references and progress, never a child's typed answer.
let practicing=false,reviewPlan=[];
const reviewKey=()=> 'gs.trail.review.v1.'+encodeURIComponent(owner);
const reviewCache=new Map();
const reviewUnits=new Map();
for(const lesson of lessons){
 const n=lessons.indexOf(lesson);
 const add=(kind,items)=>items.forEach((value,i)=>{
  const id=lesson.id+'/'+kind+'/'+i;
  reviewUnits.set(id,{id,lesson,n,kind,i,value})
 });
 add('word',lesson.words);add('row',lesson.rows);add('story',lesson.text);
 for(const form of ['extra','home']){
  const data=window.TrailCreative?.[n]?.[form];
  if(data)add(form,parsePractice(data).questions)
 }
}
function reviewBook(){
 const key=reviewKey();
 if(reviewCache.has(key))return reviewCache.get(key);
 const b={todo:new Map(),learned:new Set(),revision:0,where:'page'};
 for(const where of ['localStorage','sessionStorage']){
  try{
   const raw=window[where].getItem(key);
   if(b.where==='page')b.where=where;
   if(!raw)continue;
   const val=JSON.parse(raw);
   if(!Array.isArray(val.list)||!Array.isArray(val.learned)||!Number.isSafeInteger(val.revision)||val.revision<=b.revision)continue;
   b.todo=new Map(val.list.filter(x=>Array.isArray(x)&&reviewUnits.has(x[0])&&[0,1].includes(x[1])));
   b.learned=new Set(val.learned.filter(id=>reviewUnits.has(id)&&!b.todo.has(id)));
   b.where=where;b.revision=val.revision
  }catch{}
 }
 reviewCache.set(key,b);return b
}
window.addEventListener('storage',e=>{
 const k=reviewKey();
 if((e.key===k||!e.key)&&reviewCache.get(k)?.where!=='page'){
  reviewCache.delete(k);
  if(!l&&!filmOn)directory()
 }
});
function updateReview(id,pass=false){
 if(!reviewUnits.has(id))return '';
 const b=reviewBook(),was=b.todo.get(id);
 if(pass&&was===undefined)return '';
 b.todo.delete(id);b.learned.delete(id);
 if(pass&&was===1)b.learned.add(id);
 else b.todo.set(id,pass?1:0);
 const key=reviewKey(),json=JSON.stringify({revision:++b.revision,list:[...b.todo],learned:[...b.learned]});
 b.where='page';
 for(const area of ['localStorage','sessionStorage']){
  try{window[area].setItem(key,json);b.where=area;break}catch{}
 }
 return pass?was?'Закреплено · 2 из 2.':'Первый успех · 1 из 2.':'Оставим для повторения.'
}
function storageStatus(){
 const area=reviewBook().where;
 return area==='localStorage'?'':'<p class="reviewWarn" role="status">'+(area==='sessionStorage'?'Список доступен только в этой вкладке.':'Браузер блокирует сохранение. Повтори задания на этой странице до её закрытия.')+'</p>'
}
function reviewBanner(infoOnly=false){
 const {todo,learned}=reviewBook();
 const count=todo.size,almost=[...todo.values()].filter(Boolean).length;
 const themes=new Map();
 for(const key of todo.keys()){
  const topic=reviewUnits.get(key).lesson.title;themes.set(topic,(themes.get(topic)||0)+1)
 }
 const badges=[...themes].slice(0,4).map(([v,n])=>'<span>'+esc(v)+' · '+n+'</span>');
 if(themes.size>4)badges.push('<span>Ещё тем · '+(themes.size-4)+'</span>');
 return '<section id="review" class="reviewBanner" aria-label="Личное повторение"><div><div class="over">Мой повтор · '+esc(owner)+'</div><h2>'+(count?'Осталось повторить · '+count:learned.size?'Все трудные карточки пройдены':'Здесь будут трудные карточки')+'</h2>'+
 '<p>'+(count?'Нужно два верных ответа с первой попытки без подсказок в разных сериях.':'Здесь появятся слова и фразы, с которыми понадобилась помощь.')+'</p>'+
 '<div class="reviewTopics">'+badges.join('')+'</div>'+storageStatus()+'</div><div class="reviewAside"><div>Один успех · <b>'+almost+'</b> &nbsp; Закреплено · <b>'+learned.size+'</b></div>'+
 (infoOnly?'':count?btn('reviewGo','Повторить · '+Math.min(count,6)+' →','primary'):'<small>Выбери урок и начни с любой темы.</small>')+'</div></section>'
}
function directoryControls(){
 window.SafariPlayer?.start('Мой повтор',{canSwitchProfile:true,prevLabel:'На главную',prev:()=>location.assign('../index.html'),
  nextLabel:reviewBook().todo.size?'Повторить':'К урокам',next:()=>reviewBook().todo.size?reviewGo():$('gallery')?.scrollIntoView(),read:()=>''})
}
function reviewHome(){
 if(pop.open)pop.close();
 practicing=false;reviewPlan=[];l=null;k=-1;bonus=null;view='done';card=null;
 document.title='Грамматические экспедиции · Grammar Safari';
 try{history.replaceState(null,'',location.pathname)}catch{}
 directory();window.scrollTo(0,0)
}
function reviewGo(){
 if(!reviewBook().todo.size)return reviewHome();
 if(pop.open)pop.close();
 practicing=true;l=lessons[0];k=27;bonus=null;waitUntil=0;
 start(true);window.scrollTo(0,0)
}
function reviewId(){
 if(card.reviewId)return card.reviewId;
 const lesson=card.topic?lessons.find(t=>t.title===card.topic)||l:l;
 const key=(kind,i)=>i<0?'':lesson.id+'/'+kind+'/'+i;
 if(card.type==='pairs'&&first>=0){
  const pair=card.pairs[first];
  if(k===0)return key('word',lesson.words.findIndex(w=>w.en===pair.a));
  return key('row',lesson.rows.findIndex(r=>r.full===pair.full||r.full===pair.a+' '+pair.b||r.ru===pair.sub))
 }
 if(card.type==='cloze'||card.line){
  const i=card.parts.findIndex((v,j)=>v!==card.rack[answers[j]]);
  return key('story',i)
 }
 const word=lesson.words.findIndex(w=>w.en===card.say);
 if(word>=0)return key('word',word);
 const row=lesson.rows.findIndex(r=>r.full===card.say);
 if(row>=0)return key('row',row);
 return key('story',lesson.text.findIndex(t=>t.full===card.say))
}
function recordDifficulty(){
 if(oral())return;
 const id=reviewId();
 if(!id)return;
 if(!work.remembered)work.remembered=[];
 if(work.remembered.includes(id))return;
 work.remembered.push(id);updateReview(id)
}
function makeReviewCard([id,streak],random){
 const {lesson,kind,value:v,i}=reviewUnits.get(id);
 const mix=values=>{
  const a=[...values];for(let n=a.length-1;n>0;n--){let j=Math.floor(random()*(n+1));[a[n],a[j]]=[a[j],a[n]]}
  return a
 };
 const base={reviewId:id,topic:lesson.title,reviewLesson:lesson.id,tip:lesson.rule};
 if(kind==='word'){
  const alt=mix(lesson.words.filter(w=>w!==v)).slice(0,3);
  const x={...base,solution:v.en+' · '+v.ru,say:v.en,tip:v.ru};
  if(streak)return {...x,type:'pick',img:v.img,a:v.en,opts:mix([v.en,...alt.map(w=>w.en)]),how:'Выбери английское слово для картинки.'};
  return {...x,type:'pic',a:v.img,audio:v.en,reveal:v.en,opts:mix([v.img,...alt.map(w=>w.img)]),how:'Послушай слово и найди картинку.'}
 }
 const full=v.full||v.sentence;
 const a={...base,solution:full,say:full,...(kind==='story'?{filmStill:i}:{})};
 if(streak){
  const parts=full.split(/\s+/),rack=mix(parts);
  if(parts.every((v,n)=>v===rack[n]))rack.push(rack.shift());
  const note=v.ru||'';
  return {...a,type:'tiles',parts,rack,note,how:'Собери фразу из слов. Начни с заглавной буквы.',tip:parts.slice(0,2).join(' ')+'…'}
 }
 if(kind==='story'){
  return {...a,type:'pick',passage:lesson.text.map(t=>t.full).join(' '),lead:v.ask,voice:v.ask,opts:mix([v.fact,v.lie]),a:v.fact,tip:v.ru,how:'Прочитай историю и выбери ответ на вопрос.'}
 }
 if(kind==='home'||kind==='extra'){
  const opt=x=>x==='Ø'?'Ø':x.toLowerCase(),correct=opt(v.key);
  const source=window.TrailCreative[lessons.indexOf(lesson)][kind];
  const alternatives=[...new Set(parsePractice(source).questions.map(q=>opt(q.key)))].filter(x=>x!==correct);
  const opts=mix([correct,...mix(alternatives).slice(0,2)]);
  const passage=lesson.id==='articles'&&i?parsePractice(source).questions.slice(0,i).map(q=>q.sentence).join(' '):'';
  return {...a,type:'pick',lead:v.left+'___'+v.right,passage,audio:full,reveal:full,opts,a:correct,how:'Послушай фразу и выбери пропущенную часть.'}
 }
 return {...a,type:'pick',lead:v.q,note:v.ru,opts:mix([v.a,...v.bad]),a:v.a,how:'Вставь нужную форму в пропуск.'}
}
function includeReview(saved){
 if(k!==27){reviewPlan=[];return}
 const limit=practicing?6:2;
 const valid=Array.isArray(saved)&&saved.length<=limit&&saved.every(x=>Array.isArray(x)&&reviewUnits.has(x[0])&&[0,1].includes(x[1]));
 reviewPlan=valid?saved:[...reviewBook().todo].filter(([id])=>practicing||reviewUnits.get(id).n<=lessons.indexOf(l)).slice(0,limit);
 const random=sequence(seed^0xb8a491),found=reviewPlan.map(ref=>makeReviewCard(ref,random));
 if(practicing){rounds=found;return}
 for(const x of found){
  const match=rounds.findIndex(r=>!r.reviewId&&r.say===x.say);
  const free=rounds.findIndex(r=>!r.reviewId&&r.type==='pick'&&!r.audio&&!r.topic);
  const at=match>=0?match:free>=0?free:rounds.findIndex(r=>!r.reviewId);
  rounds[at]=x
 }
}
const getScores=()=>readStore(storageKey())||{};
const oral=()=>k===23||k===29;
function saveResult(){
 if(practicing){
  saveStore(draftKey(),null,true);dirty=false;
  window.SafariPlayer?.finish(gameName(),score(),rounds.length);return
 }
 const scores=getScores(),a=score(),n=rounds.length;
 scores[k]=oral()?['Устно']:[a,n];
 saveStore(storageKey(),scores);
 saveStore(draftKey(),null,true);
 dirty=false;
 if(!oral())window.SafariPlayer?.finish(gameName(),a,n)
}
function checkpoint(){
 if(!l)return;
 if(k<0){
  if(bonus&&!bonus.over){
   const b=bonus;
   saveStore(draftKey(),{index:b.index,missed:[...b.missed],review:b.review,solved:b.solved,mode:b.mode,input:b.input||'',assisted:[...b.assisted]},true)
  }
  return
 }
 if(!card||view==='done')return;
 saveStore(draftKey(),{seed,variant:legacy?0:1,checks,phase,turn,view,answers,errors,showText,typed,first,matched,opened,revealed,showKeys,usedTip,help,assists,reading,work,reviewPlan},true)
}
const nums=(a,n)=>Array.isArray(a)&&a.every(i=>Number.isInteger(i)&&i>=0&&i<n);
const textOf=s=>typeof s==='string'?s.slice(0,700):'';
const sequence=n=>()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
function nav(nextLabel){
 window.SafariPlayer?.setNav?.({prevLabel:practicing?'Все уроки':'Карта урока',nextLabel})
}
function openMap(){if(practicing)return reviewHome();if(!pop.open)openDialog('map')}
let waitUntil=0;
function advance(){
 if(pop.open)return;
 if(view==='done'||bonus?.over){
  if(Date.now()<waitUntil)return;
  if(practicing)return reviewBook().todo.size?reviewGo():reviewHome();
  return visit(k<0?(section==='extra'?'home':-1):k===29?(extras()?'extra':-1):k+1)
 }
 if(k<0?bonus?.solved:fixed()){
  waitUntil=Date.now()+450;
  if(k<0)plusNext();else next();
  window.scrollTo(0,0)
 }else notice('Сначала выполни задание. Для выбора другого этапа открой карту урока.')
}
window.addEventListener('beforeunload',e=>{
 if(dirty){e.preventDefault();e.returnValue=''}
});
function switchProfile(){
 if(profile()===owner)return;
 owner=profile();dirty=false;storageNotice=false;waitUntil=0;
 if(pop.open)pop.close();
 if(filmOn){cinema=startCinema();return}
 if(practicing)return reviewGo();
 if(!l)return directory();
 if(k>=0)start(true);
 else if(bonus)plusStart(true);
 else landing()
}
window.addEventListener('safari-profile-change',switchProfile);
window.addEventListener('pageshow',event=>{
 if(event.persisted){location.reload();return}
 switchProfile()
});
function menu(){
 const scores=getScores();
 return '<div class="map">'+group.map((title,n)=>'<section><h3><i>'+pad(n+1)+'</i>'+title+'</h3>'+tasks.slice(n*6,n*6+6).map(([v],j)=>{
 const i=n*6+j;return '<a '+(i===k?'aria-current="page"':'')+' href="'+link(l,i)+'"><small>'+pad(i+1)+'</small><span>'+v+'</span><b>'+(scores[i]?'✓ '+esc(scores[i].join('/')):'→')+'</b></a>'
 }).join('')+'</section>').join('')+'</div>'
}
const art=(id,alt,eager=false)=>'<img class="scene" src="art/'+id+'.jpg" alt="'+esc(alt)+'" '+(eager?'fetchpriority="high"':'loading="lazy"')+' decoding="async">';
const extras=()=>window.TrailCreative?.[lessons.indexOf(l)];
const extraTitles={extra:'Дополнительные задания',home:'Домашняя работа'};
const extraHref=key=>link(l)+'&amp;section='+key;
const extraResults=key=>{
 return readStore(storageKey()+'.'+key)
};
const storyShots=[["Какого цвета плащ режиссёра? Начни с It is…", "It is yellow."], ["У робота чистое лицо. А колёса? Скажи две фразы.", "His face is clean. His wheels are dirty."], ["Представь, что дракон играет каждое утро. Что он делает?", "The dragon kicks a ball every morning."], ["Где тюлень держит мяч во время номера?", "The seal balances a ball on its nose."], ["Скажи, что сейчас делают козёл и коты.", "The goat is riding a bike. The cats are drinking tea."], ["Что сейчас делает лиса? Задай про неё вопрос и ответь.", "Is the fox drinking water? Yes, she is."], ["Что Сэм обычно ест в обед? А что сейчас ест двойник?", "Sam usually eats soup. His double is eating ice cream now."], ["По утрам сова обычно спит. Что она делает сейчас?", "The owl usually sleeps in the morning. Now it is reading."], ["Представь, что снимок сделан вчера. Что увидела обезьяна?", "The monkey saw a mouse on a scooter."], ["Куда бежал мышонок? Что у него было с собой?", "The mouse ran to the sea. It had a camera."], ["Что путешественница уже успела сделать у озера? Назови два события.", "She has seen a monkey. She has played the guitar."], ["Что герой уже сделал с самолётом? Подскажет цвет.", "He has painted the plane green."], ["Волк уже держит зонт. Что он возьмёт с собой, если завтра снова пойдёт дождь?", "He will take the red umbrella."], ["Зонт уже открыт. Дождь из сладостей заканчивается. Спроси, закроет ли лиса зонт.", "Will the fox close the umbrella?"], ["Назови фрукт и инструмент из чемодана. Начни с I can see…", "I can see an orange and a drum."], ["Назови предмет над головой фокусника. Затем опиши его цвет.", "I can see an umbrella. The umbrella is purple."], ["Назови один фрукт и несколько фруктов того же вида.", "One apple. Three apples."], ["Из коробок выбегают мышата. Назови одного и всю группу.", "One mouse. Three mice."], ["Что за фрукт прямо перед тобой? Покажи и назови его цвет.", "This apple is green."], ["Сначала укажи на жёлтый зонт, затем на дальние зонты.", "This umbrella is yellow. Those umbrellas are purple."], ["Сколько уток и апельсинов в кадре? Начни с There…", "There is one duck. There are three oranges."], ["Кто на барабане? Составь вопрос и ответ.", "Are there two ducks on the drum? Yes, there are."], ["Представь, что ты играешь на гитаре. Что есть у тебя и у гепарда?", "I have got a guitar. The cheetah has got a drum."], ["Что есть у собаки? Спроси и ответь.", "Has the dog got a balloon? Yes, it has."], ["Кто из гонщиков крупнее? Сравни их.", "The elephant is bigger than the mouse."], ["Сравни свет фары и небо. Используй bright.", "The light is brighter than the sky."], ["На табло указаны размеры медалей. У кого самая большая медаль?", "The mouse has got the biggest medal."], ["Выбери победителя в номинации за лучшую шляпу.", "The lion has got the best hat."], ["Посмотри на табло. Кто быстрее зелёного? Сравни красный и синий самокаты.", "Blue is faster than Green. Red is as fast as Blue."], ["Сравни красного и синего по длине прыжков. У кого самый длинный прыжок?", "Red’s jump is longer than Blue’s. Red has the longest jump."], ["Где ключ? А где стоит сумка?", "The key is under the desk. The bag is on the desk."], ["Где мышонок и что лежит рядом с коробкой?", "The mouse is in the box. The cheese is next to it."], ["В какое время года цветут деревья? Посмотри на билет. Во сколько начинается матч?", "The trees bloom in spring. The game starts at noon."], ["Когда летают летучие мыши? Когда замерзает озеро?", "Bats fly at night. The lake freezes in winter."], ["Как лиса преодолевает препятствие? Дай ей команду.", "Jump over the log!"], ["Самолёт летит вправо. Он уже покинул палатку. Назови два участка пути.", "It flies out of the tent and through the ring."]];
function sceneFacts(){
 const notes={
  'degrees-extra':['Скорость · км/ч','🔴 Red · 12','🔵 Blue · 12','🟢 Green · 9'],
  'degrees-home':['Длина прыжка · см','🔴 Red · 90','🔵 Blue · 70','🟡 Yellow · 70'],
  'superlative-extra':['Диаметр медали · см','Mouse · 15','Lion · 10','Cheetah · 8'],
  'time-extra':['Билет на матч','1 May','12:00 noon'],
  'mixed-extra':['Обеды Сэма','Mon · 🥣 Soup','Tue · 🥣 Soup','Wed · 🥣 Soup','Двойник сейчас · 🍦'],
  'place-extra':['Подсказка к карте','Стол между окнами','Сейф за картиной','Монета в сейфе','Кот под стулом']
 }[l.id+'-'+section];
 if(!notes)return '';
 const [head,...facts]=notes;
 const card='<div class="facts"><b>'+head+'</b>'+facts.map(t=>'<span>'+t+'</span>').join('')+'</div>';
 return l.id==='place'?'<details><summary>Чего не видно в кадре</summary>'+card+'</details>':card
}
function closeup(b) {
 const [ask,answer]=storyShots[2*lessons.indexOf(l)+Number(section==='home')];
 return '<div class="closeup">'+art(l.id+'-'+section,b.title,true)+sceneFacts()+'<details><summary>🔎 Вопрос по картинке</summary><p>'+esc(ask)+'</p><details><summary>Пример ответа</summary><p lang="en">'+esc(answer)+'</p>'+audio(answer)+'</details></details></div>'
}
function morePractice(){
 if(!extras())return '';
 return '<div class="morePractice">'+Object.entries(extraTitles).map(([key,title],i)=>{
  const result=extraResults(key);
  return '<a href="'+extraHref(key)+'">'+art(l.id+'-'+key,title)+'<span class="over">'+(i?'06 фраз · Своими словами':'08 фраз · С опорой')+'</span><h3>'+title+'</h3><span>'+(result?'Самостоятельно · '+esc(result.join(' из ')):i?'Впиши слова и придумай свою историю.':'Подбери слова и выполни творческое задание.')+'</span><b>→</b></a>'
 }).join('')+'</div>'
}
function directory(){
 directoryControls();
 root.innerHTML=header()+'<section class="book"><div class="bookCopy"><span class="over">2-4 классы · 18 уроков</span><h1>Грамматические экспедиции</h1><p>Учи слова по картинкам, собирай фразы и раскрывай тайны команды.</p><div class="row"><a class="primary" href="'+link(lessons[0])+'">Первый урок →</a><a href="#gallery" class="ghost">Выбрать тему ↓</a><a href="art/index.html" class="ghost">Слушаем и говорим по картинкам</a></div></div>'+art('cover','Команда следопытов с картой и компасом',true)+'</section>'+
 reviewBanner()+filmPromo(null)+'<div class="heading" id="gallery"><h2>Все уроки</h2><p>В каждом уроке 30 этапов, дополнительные задания и домашняя работа.</p></div><div class="catalog safariGrid">'+lessons.map((s,i)=>'<a href="'+link(s)+'"><div class="sceneFrame">'+art(s.id,s.story)+'<small>Урок '+pad(i+1)+'</small></div><div class="sceneCaption"><h2>'+s.title+'</h2><p>'+s.story+'</p><b aria-hidden="true">→</b></div></a>').join('')+'</div>'
}
function landing(){
 document.title=l.title+' · '+l.story;
 const scores=getScores(),next=tasks.findIndex((_,i)=>!scores[i]);
 root.innerHTML=header()+'<section class="book lessonBook"><div class="bookCopy"><span class="over">Урок '+pad(lessons.indexOf(l)+1)+' · '+l.story+'</span><h1>'+l.title+'</h1><p>'+l.goal+'</p><div class="row"><a class="primary" href="'+link(l,next>=0?next:0)+'">'+(next>0?'Продолжить':'К заданиям')+' →</a><a href="#route" class="ghost">Все 30 этапов ↓</a><a href="art/index.html#'+l.id+'/listen" class="ghost">Слушаем и говорим по картинкам</a></div></div>'+art(l.id,l.story,true)+'</section>'+
 filmPromo(l)+'<div id="photoWarm" class="photoWarm"></div><div class="lessonRule">'+theory()+'</div>'+morePractice()+'<div class="heading"><h2>Слова урока</h2><p>Послушай и повтори. Придумай движение для каждого слова.</p></div>'+mapWords()+'<div class="heading" id="route"><h2>Карта урока</h2><p>В этом профиле пройдено '+Object.keys(scores).length+' из 30. Начать можно с любого этапа.</p></div>'+menu()+notes();
 if(typeof runPhotoLesson==='function')runPhotoLesson(lessons.indexOf(l),'photoWarm')
}
let sheet=null,legacy=false;
let seed,assists,reading,work,rounds,order,turn,checks,card,phase,answers,view,help,errors,showText,feedback,solution,typed,first,matched,opened,revealed,showKeys,usedTip,letters;
const gameName=()=>practicing?'Личные карточки · '+rounds.length:l.title+' · '+pad(k+1)+' '+tasks[k][0];
const score=()=>checks.filter(Boolean).length;
function start(resume=false){
 let d=resume&&readStore(draftKey(),true);
 seed=Number.isInteger(d?.seed)?d.seed:Math.floor(Math.random()*4294967296);
 sheet=null;
 // Old in-progress rounds retain the original card order until the next replay.
 legacy=!!(d&&d.seed===seed&&!d.variant&&!d.sheet&&['task','solved'].includes(d.view));
 rounds=practicing?[]:build(l,k,sequence(seed),legacy);
 includeReview(d?.reviewPlan);
 if(practicing&&!rounds.length)return reviewHome();
 if(k===28&&!legacy){
  checks=[];assists=[];reading=[];phase='first';view='sheet';turn=0;card=null;
  document.title=gameName()+' · Grammar Safari';
  panel();
  sheet=makeSheet(d?.sheet);
  return
 }
 window.SafariPlayer?.start(gameName(),{
  canSwitchProfile:true,prev:openMap,next:advance,
  prevLabel:practicing?'Все уроки':'Карта урока',nextLabel:'Дальше',
  read:()=>card&&k===10?(card.pairs[first]?.full||card.pairs[matched[matched.length-1]]?.full||''):card?(fixed()||k===23&&revealed)&&card.say?card.say:card.audio||card.voice||(card.lead&&!/[а-яё]/i.test(card.lead)?card.lead.replace(/___/g,' blank '):''):''
 });
 document.title=gameName()+' · Grammar Safari';
 order=rounds.map((_,i)=>i);turn=0;checks=[];phase='first';assists=[];reading=[];work={};
 if(d&&['task','solved'].includes(d.view)&&Array.isArray(d.checks)&&d.checks.every(v=>typeof v==='boolean')&&nums(d.assists,rounds.length)){
  const review=d.phase==='retry',list=review?order.filter(i=>!d.checks[i]):order;
  if(Number.isInteger(d.turn)&&list[d.turn]!=null&&d.checks.length===(review?rounds.length:d.turn+Number(d.view==='solved'))){
   checks=d.checks;turn=d.turn;order=list;phase=d.phase;assists=d.assists;reading=nums(d.reading,rounds.length)?d.reading:[];
   begin(d);notice('Продолжаем с сохранённого места.');return
  }
 }
 begin()
}
function begin(d=null){
 card=rounds[order[turn]];answers=[];view='task';help=false;errors=0;showText=false;feedback='';solution='';typed='';first=-1;matched=[];opened=[];revealed=false;showKeys=false;usedTip=false;letters=[];
 if(card.type==='write'){
  letters=card.dict?card.a.split(' '):card.a.split('');
  const random=sequence(seed+order[turn]+1);
  for(let i=letters.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[letters[i],letters[j]]=[letters[j],letters[i]]}
 }
 work={};
 if(d){
  view=d.view;usedTip=!!d.usedTip;errors=Number.isInteger(d.errors)?d.errors:0;
  help=!!d.help;showText=!!d.showText;revealed=!!d.revealed;showKeys=!!d.showKeys;
  first=Number.isInteger(d.first)?d.first:-1;
  if(nums(d.answers,card.rack?.length||letters.length))answers=d.answers;
  if(nums(d.matched,card.cards?.length||0))matched=d.matched;
  if(nums(d.opened,card.cards?.length||0))opened=d.opened;
  typed=textOf(d.typed);work={blind:!!d.work?.blind,draft:textOf(d.work?.draft),remembered:Array.isArray(d.work?.remembered)?d.work.remembered.filter(id=>reviewUnits.has(id)):[]};
  if(fixed()){
   solution=card.solution||'';
   feedback=oral()?'Самооценка сохранена.':phase==='first'&&!checks[turn]?'Сверь ответ с образцом.':'Верно!'
  }
 }
 panel()
}
function panel(){
 if(practicing){
  root.innerHTML='<header>'+home()+'<nav>'+btn('reviewHome','Все уроки')+'</nav></header><section class="board"><div id="task"></div></section>';
  return render()
 }
 root.innerHTML=header()+'<div class="sectionBar"><a href="'+link(l)+'">← <span>'+l.title+'</span></a>'+btn('map',pad(k+1)+' / 30 · Карта урока ▾')+'</div><div class="rail">'+group.map((t,i)=>'<a href="'+link(l,i*6)+'" '+(Math.floor(k/6)===i?'aria-current="step"':'')+'><i>'+(i+1)+'</i><span>'+t+'</span></a>').join('')+'</div><section class="board"><div id="task"></div></section><div class="navlinks">'+(k>0?'<a href="'+link(l,k-1)+'">← Предыдущий этап</a>':'<a href="'+link(l)+'">← К уроку</a>')+'<span>'+l.story+'</span>'+(k<29?'<a href="'+link(l,k+1)+'">Следующий этап →</a>':extras()?'<a href="'+extraHref('extra')+'">Дополнительные задания →</a>':'<a href="'+link(l)+'">Итоги урока →</a>')+'</div>';
 render()
}
const voiced=t=>audio(t,'');
const fixed=()=>view==='solved';
// The nine original atlases contain eight equal landscape stills each.
const filmNames=['Экипаж Мэг','Книга для учителя','Сюрприз для бабушки','По дороге в школу','Карта в бутылке','Морской музей','Концерт в саду','Билет из жёлтой сумки','На ферме','На причале','Тайна старого дуба','Ночь в палатке','Регата','Группа Лили','Кто сильнее?','Секрет красной шкатулки','Четыре события','Дорога в замок'];
const filmOn=params.has('film'),filmNumber=lesson=>lessons.indexOf(lesson),filmPath=lesson=>'?lesson='+lesson.id+'&amp;film=1';
const filmClues={
 be:['','MEG','',''],simple:['','','',''],continuous:['','','',''],mixed:['Обычно','Сегодня','Обычно','Сейчас'],
 past:['Вчера','','',''],perfect:['','','','Касса · продано 10'],future:['План','','',''],
 articles:['Новая находка','Та же сумка','Первая находка внутри','Один из цирков города'],
 demonstratives:['Здесь','Здесь','Вдалеке','Вдалеке · Финн'],
 have:['','','',''],comparative:['','Гонка · 1-е место у синей','',''],
 superlative:['Лили · 8 лет','Арон','Громкость · 100%','Любимая песня группы'],
 degrees:['Моя · оранжевая','','Ада','Ада'],time:['ИЮНЬ','ПН','10:00','Вечер']
};
function still(lesson,i,mode=''){
 const index=filmNumber(lesson)*4+i,q=lesson.text[i];
 const label=filmClues[lesson.id]?.[i]||'';
 const clue=lesson.id==='time'&&i<2?'<b class="stDate"><i></i>'+label+'</b>':lesson.id==='time'&&i===2?'<b class="stDate"><span class="stClock"></span>10:00</b>':label?'<b>'+esc(label)+'</b>':'';
 return '<span class="stillScene '+mode+'" role="img" aria-label="'+esc(q.ru)+'" style="--still:url(stills/'+(1+Math.floor(index/8))+'.webp);--sx:'+(index%2*100)+'%;--sy:'+(Math.floor(index%8/2)*100/3)+'%">'+clue+'</span>'
}
function oralScene(){
 const i=card.frame,only=!!work.blind;
 return '<div class="storySpeak">'+still(l,i)+'<div class="storyText"><div class="over">'+esc(filmNames[filmNumber(l)])+' · '+(i+1)+' / 4</div>'+
 (only&&!revealed?'<p>Скажи по-английски, что происходит в кадре.</p>':'<p class="prompt">'+esc(card.lead)+'</p>')+
 (!revealed?btn('sceneLang',only?'Показать перевод':'Только картинка','quiet'):'')+question()+'</div></div>'
}
function filmPromo(lesson){
 const a=lesson||lessons[4];
 return '<a class="filmPromo" href="'+(lesson?filmPath(lesson):'?film=all')+'">'+still(a,lesson?0:3)+'<span><small class="over">Кинозал · '+(lesson?'4 кадра':'18 историй')+'</small><b>'+(lesson?esc(filmNames[filmNumber(a)]):'Сыграй по картинкам')+'</b><small>Сопоставь звук с кадром, собери реплику или смонтируй фильм.</small></span><strong>Играть →</strong></a>'
}
const filmGrammar={
 be:[['am','is','are'],'I + am. Для одного имени выбирай is. Несколько человек или we требуют are.'],
 simple:[['live/living','draw/drawing','makes/making','gives/giving'],'Если это Lena или she, в обычном действии нужно окончание -s. С they или friends оставь начальную форму.'],
 continuous:[['am/are','cut/cuts','is/am','write/writes'],'Для действия в кадре нужны am, is или are и глагол с -ing. Посмотри, какая часть уже дана.'],
 mixed:[['walk/walking','ride/is ride','takes/taking','waiting/is waiting'],['Обычный маршрут Тесс. На привычку указывает usually.','Сегодня Тесс едет иначе. Нужна форма действия в процессе.','Это привычка нескольких друзей. После friends окончание -s не нужно.','Они ждут прямо сейчас. Найди форму с are и окончанием -ing.']],
 past:[['go/gone','carries/carry','find/finding','follow/follows'],'Это рассказ о вчерашнем дне. Выбери прошедшую форму глагола.'],
 perfect:[['have/is','has/are','make/making','sell/selling'],'После have или has нужна третья форма. С class в этой истории используем has, с двумя именами используем have.'],
 future:[['am/does','brings/brought','sings/sang','sitting/sat'],'Мы говорим о плане концерта через will. После него ставь начальную форму глагола.'],
 articles:[['an/Ø','A/An','a/Ø','an/Ø'],['Пока это неизвестная сумка. Слово bag начинается с согласного звука.','Речь о той самой сумке со станции. Нужен определённый артикль.','Билет упомянут впервые. Слушай первый звук в old.','Один из цирков. В начале circus согласный звук /s/.']],
 number:[['ponys/pony','children/childs','mouse/mouses','goose/gooses'],['После согласной в конце pony буква y меняется на ies.','В кадре кормит только один ребёнок.','У mouse особая форма для нескольких мышей.','У goose при переходе во множественное число меняются обе гласные.']],
 demonstratives:[['That/These','Those/This','This/Those','These/That'],'Сначала посчитай предметы. Для близких выбери this или these, для далёких нужны that или those.'],
 there:[['is','are'],'Найди, о скольких предметах речь. Один предмет требует is, несколько требуют are.'],
 have:[['have','has'],'У Kai и одной собаки будет has got. У I и нескольких людей будет have got.'],
 comparative:[['big/biggest','fast/fastest','old/oldest','colourful/most colourful'],'Сравниваем с помощью than. К короткому слову добавь -er, перед colourful поставь more.'],
 superlative:[['young/younger','big/bigger','loud/louder','better/good'],'Выбираем одного из всей группы. Вспомни окончание -est и особую форму от good.'],
 degrees:[['big/biggest','heavier/heaviest','strong/stronger','fast/fastest'],['Две палатки разные по размеру. Найди сравнительную форму.','Между as и as ставь слово в начальной форме.','Аду сравнивают сразу со всей группой.','Сигнал than указывает на сравнение двух людей.']],
 place:[['on/above','in/above','under/on','behind/under'],['Край ковра пришлось поднять.','Часы закрывают часть ключа.','По обе стороны от коробки стоит по стулу.','Билет достают изнутри.']],
 time:[['in','on','at'],'Для месяца и части дня используй in, для дня недели on, для точного времени at.'],
 motion:[['through/under','under/between','into/under','along/over'],['Тропа идёт рядом с рекой в том же направлении.','Путь проходит сквозь лес.','В середине прыжка бревно внизу.','Снаружи внутрь, в ворота замка.']]
};
function filmOptions(lesson,i){
 const [words,rules]=filmGrammar[lesson.id],q=lesson.text[i];
 const choices=words.length===4?[q.a,...words[i].split('/')]:words;
 return {choices,why:Array.isArray(rules)?rules[i]:rules}
}
const filmSounds=[
 'The pilot is flying the plane.|Look at the name on her jacket.|Find the two red-haired twins.|All three friends are together.',
 'Lena is next to her house.|Lena is drawing a blue bird.|Two friends are making a book.|The teacher is holding the book.',
 'A boy is making a cake.|Two girls are cutting apples.|Mum and Dad are putting up flags.|Find the birthday card.',
 'Tess is walking to school.|Tess is riding a bike.|Two friends are getting on a bus.|Two friends are waiting at the gate.',
 'The friends are walking on the beach.|There is a bottle in the water.|The children are looking at a map.|The children are in a cave.',
 'The children are cutting a red ribbon.|Look for the giant whale.|A boy is holding a model ship.|Find the yellow tickets.',
 'A boy is showing his plan.|Max is carrying a drum.|Two girls are singing.|Guests are taking their seats.',
 'The bag is under a bench.|The bag is on a bench.|There is a ticket inside the bag.|Look for the big circus tent.',
 'Two ponies are looking over a fence. No carrots yet!|A boy is feeding the ponies.|Three mice are running.|Two geese are swimming.',
 'Find the orange hat.|Can you see the red boots?|There is a boat on the water.|A boy is pointing at two bags.',
 'Find the school behind the tree.|There are two empty nests.|How many eggs can you see?|Look for a blue feather.',
 'Two children are standing by the tent.|Kai is holding a torch.|Find the box of biscuits.|The dog has a blue toy.',
 'A big red boat is next to a small blue boat.|Two boats are racing.|Look for the old car.|Find the grey bus.',
 'Lily is singing. Look for the star on her shirt!|A boy has a big red guitar.|The drum is very loud.|There is a yellow umbrella above the band.',
 'Find the orange and blue tents.|Compare the bags and the rocks.|Ada is lifting a bag.|Two children are riding bikes.',
 'Someone is lifting the rug.|The key is behind the clock.|Find two empty chairs.|Can you see the yellow ticket?',
 'Find the open camp gates.|The children are getting off a bus.|Two teams are ready to play.|It is evening by the fire.',
 'Walk along the river.|Go through the forest.|Jump over a log.|Run into the castle.'
].map(s=>s.split('|'));
const filmStages=['Узнай кадр','Вставь слово','Собери реплику'];
const filmTitle=lesson=>filmNames[filmNumber(lesson)];
function startCinema(){
 const P=window.SafariPlayer,deck=filmNumber(l),series=['all','listen','gap','tiles','edit'],catalog=!l;
 const goHome=()=>location.assign('?film=all');
 function filmHeader(){
  return '<header>'+home()+'<nav><a href="index.html">Учебник</a>'+(catalog?'<a href="frames.html">Кадры для урока</a><a href="../index.html">На главную</a>':'<a href="?film=all">Все истории</a><a href="'+link(l)+'">Урок '+pad(deck+1)+'</a>')+'</nav></header>'
 }
 if(catalog){
  P?.start('Кинозал',{prev:()=>location.assign('index.html'),prevLabel:'К урокам',next:()=>location.assign('?lesson=be&film=1'),nextLabel:'Первая история',read:()=>''});
  root.innerHTML=filmHeader()+'<div class="filmTitle"><div class="over">18 историй · 72 кадра</div><h1>Кинозал</h1><p>Выбери историю. Найди кадры, собери реплики или смонтируй короткий фильм по звуку.</p></div><div class="filmGrid">'+lessons.map((a,n)=>'<a class="filmItem" href="'+filmPath(a)+'">'+still(a,[0,1,0,1,2,1,2,3,2,2,0,3,1,3,3,1,3,2][n])+'<span><small>'+pad(n+1)+' · '+esc(a.title)+'</small><b>'+esc(filmTitle(a))+' →</b></span></a>').join('')+'</div>';
  document.title='Кинозал · Grammar Safari';return
 }
 const story=l.text,sounds=filmSounds[deck],id=l.id;
 const selected=series.indexOf(params.get('play'));
 const url=m=>'?lesson='+id+'&film=1&play='+series[m],homeUrl='?lesson='+id+'&film=1';
 const playMode=m=>location.assign(url(m)),back=()=>location.assign(homeUrl);
 const modes=['Все три раунда',...filmStages,'Монтаж'],game='Кинозал · '+filmTitle(l)+(selected>=0?' · '+modes[selected]:'');
 document.title=game;
 const renderTitle=()=>'<div class="over">'+pad(deck+1)+' · '+esc(l.title)+'</div><h1>'+esc(filmTitle(l))+'</h1>';
 const storage=key=>storageKey()+'.cinema.'+key;
 let state;
 // A sound editor deals a new sequence. The four slots stay editable until checked together.
 let cut;
 function openCut(resume=true){
  const key=storage('edit'),a=[0,1,2,3],saved=resume&&readStore(key,true);
  const permutation=v=>Array.isArray(v)&&v.length===4&&a.every(i=>v.includes(i));
  if(saved&&permutation(saved.track)&&permutation(saved.rack)&&nums(saved.picks,4)&&new Set(saved.picks).size===saved.picks.length&&
     nums(saved.hints,4)&&Array.isArray(saved.correct)&&[0,4].includes(saved.correct.length)&&saved.correct.every(v=>typeof v==='boolean')){
   cut=saved
  }else{
   const track=shuffle(a,Math.random),rack=shuffle(a,Math.random);
   if(track.every((v,i)=>v===i))track.push(track.shift());
   if(rack.every((v,i)=>v===track[i]))rack.unshift(rack.pop());
   cut={track,rack,picks:[],hints:[],correct:[],clip:0,final:false,message:''}
  }
  P?.start(game,{canSwitchProfile:true,prev:back,next:cutNext,prevLabel:'К выбору',nextLabel:'Проверить',read:()=>sounds[cut.track[cut.clip]]});
  paintCut()
 }
 function paintCut(){
  const c=cut,complete=c.picks.length===4,after=c.final;
  const count=c.correct.filter(Boolean).length;
  if(!after)saveStore(storage('edit'),c,true);
  P?.setNav({prevLabel:'К выбору',nextLabel:after?'К историям':'Проверить'});
  const length=c.picks.length;
  const tile=(v,action,label,off=false,extra='')=>btn(action,(v==null?'＋':still(l,v))+'<strong>'+label+'</strong>',
   'cutTile '+(v==null?'':off?'offFrame':'filledFrame')+' '+extra,off,'aria-label="'+esc(v==null?'Свободное место '+label:(after?'Кадр ':action.includes('drop')?'Убрать кадр ':'Добавить кадр ')+label+' · '+story[v].ru)+'"');
  const track=c.track.map((v,i)=>{
   const chosen=c.picks[i];
   const state=c.correct.length&&!after&&c.message&&chosen!==undefined&&chosen!==v?'cutWrong':'';
   return '<div class="cutSound">'+btn('cin:clip:'+i,'▶ Звук '+(i+1),'voice')+
    (after?'<div class="cutTile filledFrame">'+still(l,v)+'</div>':tile(chosen,'cin:drop:'+i,i+1,chosen===undefined,state))+
    (after?'<p lang="en">'+esc(sounds[v])+'</p>':c.hints.includes(i)?'<p lang="en">'+esc(sounds[v])+'</p>':btn('cin:script:'+i,'Показать текст','quiet'))+'</div>'
  }).join('');
  root.innerHTML=filmHeader()+'<section class="board filmBoard"><div class="filmHead"><div><div class="over">'+esc(filmTitle(l))+'</div><h2>Монтаж</h2></div><b>'+
   (after?count+' из 4 самостоятельно':length+' / 4')+'</b></div>'+
   (after?'<p class="how">Фильм собран! Послушай дорожки по порядку и перескажи историю своими словами.</p>':
    '<p class="how">Послушай четыре дорожки. Нажимай на кадры внизу в том же порядке. Чтобы вернуть кадр, нажми на него под звуковой дорожкой. Текст считается подсказкой.</p>')+
   '<div class="cutGrid">'+track+'</div>'+
   (after?'':'<h3 class="cutLine">Кадры для монтажа</h3><div class="cutGrid">'+c.rack.map((v,j)=>tile(v,'cin:place:'+v,'АБВГ'[j],c.picks.includes(v))).join('')+'</div>')+
   '<div class="filmBottom"><div role="status">'+esc(c.message)+'</div><div class="row">'+
   (after?btn('cin:newCut','Новый монтаж','primary')+btn('cin:cutNext','Все истории','quiet'):
    btn('cin:clearCut','Начать заново','quiet',!length)+btn('cin:cutNext','Проверить','primary',!complete))+'</div></div></section>'
 }
 function cutNext(){
  const c=cut;
  if(c.final)return goHome();
  if(c.picks.length<4){notice('Размести все четыре кадра.');return}
  const marks=c.track.map((v,i)=>c.picks[i]===v);
  if(!c.correct.length){
   c.correct=marks.map((ok,i)=>ok&&!c.hints.includes(i));
   c.correct.forEach((v,i)=>{if(!v)updateReview(id+'/story/'+c.track[i])})
  }
  if(marks.every(Boolean)){
   c.final=true;saveStore(storage('edit'),null,true);
   const count=c.correct.filter(Boolean).length;
   c.message=count===4?'Все кадры на месте с первой попытки!':'Трудные кадры попали в Мой повтор.';
   P?.finish(game,count,4)
  }else{
   c.message='Переставь кадры в позициях '+marks.flatMap((ok,i)=>ok?[]:[i+1]).join(', ')+'. Нажми на кадр, чтобы вернуть его в набор.'
  }
  paintCut()
 }
 function editCut(code,arg){
  const c=cut;
  if(code==='newCut'&&c.final)return openCut(false);
  if(code==='cutNext')return cutNext();
  if(code==='clip'){c.clip=arg;return speak(sounds[c.track[arg]])}
  if(c.final)return;
  c.message='';
  if(code==='script'&&!c.hints.includes(arg))c.hints.push(arg);
  if(code==='place'&&!c.picks.includes(arg))c.picks.push(arg);
  if(code==='drop')c.picks.splice(arg,1);
  if(code==='clearCut')c.picks=[];
  paintCut()
 }


 function page(){
  if(selected===4)return openCut();
  if(selected<0){
   P?.start(game,{canSwitchProfile:true,prev:goHome,prevLabel:'Все истории',next:()=>playMode(0),nextLabel:'Три раунда',read:()=>''});
   root.innerHTML=filmHeader()+'<section class="filmSetup"><div class="filmCast">'+[0,1,2,3].map(i=>still(l,i)).join('')+'</div><div class="filmSetupBody">'+renderTitle()+'<p>Играем без клавиатуры. За верный ответ с первой попытки получишь одно очко. Незнакомые фразы попадут в Мой повтор.</p><div class="filmModes">'+modes.map((t,i)=>{
    const d=readStore(storage(series[i]),true);
    return btn('cin:mode:'+i,'<b>'+esc(t)+'</b><small>'+(d&&!d.final?'Продолжить · '+(i===4?d.picks.length+' / 4':d.pos+1):i===4?'4 дорожки':i?'4 задания':'12 заданий')+' →</small>',i?'':'primary')
   }).join('')+'</div><a class="filmBack" href="'+link(l,23)+'">Озвучить историю самому →</a><a class="filmBack" href="frames.html#'+(deck*4)+'">Кадры для печати и ProgressMe →</a></div></section>';return
  }
  const fresh=()=>{let seed=Math.floor(Math.random()*4294967296),r=sequence(seed),order=[];
   for(let j=0;j<3;j++)if(!selected||j===selected-1){
    const steps=shuffle([0,1,2,3],r);
    if(order.length&&order.at(-1)[1]===steps[0])steps.push(steps.shift());
    order.push(...steps.map(i=>[j,i]))
   }
   return {variant:1,seed,order,pos:0,right:0,log:[],wrong:[],picked:[],hint:false,text:false,won:false,final:false,note:''}
  };
  state=readStore(storage(series[selected]),true);
  const ok=state&&Array.isArray(state.order)&&state.order.length===(selected?4:12)&&Number.isInteger(state.pos)&&!!state.order[state.pos]&&state.order.every((row,j)=>Array.isArray(row)&&row[0]===(selected?selected-1:Math.floor(j/4))&&[0,1,2,3].includes(row[1]))&&Array.isArray(state.log)&&Array.isArray(state.picked)&&Array.isArray(state.wrong)&&state.log.length===state.pos+Number(state.won)&&!state.final;
  if(!ok)state=fresh();
  P?.start(game,{canSwitchProfile:true,prev:back,prevLabel:'К выбору',next:forward,nextLabel:'Дальше',read:readFilm});
  paint()
 }
 function shuffle(a,r){const b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[b[j],b[i]]=[b[i],b[j]]}return b}
 function frameData(){
  const s=state,[mode,i]=s.order[s.pos],q=story[i],r=sequence(s.seed+1031*s.pos);
  const {choices,why}=filmOptions(l,i),words=q.full.split(' ');
  const challenge=!!s.variant&&s.pos%4>=2;
  const reverse=mode===0&&challenge;
  const extra=mode===2&&challenge?choices.filter(v=>v!=='Ø'&&!words.some(w=>norm(w)===norm(v))&&v!==q.a).slice(0,1):[];
  let opts=shuffle(mode===0?[0,1,2,3]:mode===1?choices:[...words,...extra],r);
  if(mode===2&&opts.join(' ')===q.full)opts.push(opts.shift());
  return {s,mode,i,q,opts,why,words,reverse,extra}
 }
 function readFilm(){
  const {s,mode,i,q,opts}=frameData();
  if(s.final)return '';
  if(s.won)return q.full;
  if(mode===0)return sounds[frameData().reverse?opts[s.clip??0]:i];
  if(mode===1)return q.q.replace('___',' blank ');
  return s.picked.map(j=>opts[j]).join(' ')||'Build the sentence.'
 }
 function nextLabel(){
  const {s,mode}=frameData();
  if(s.final)return 'К историям';
  if(!s.won)return mode===0?'Слушать':mode===1?'Послушать фразу':'Проверить';
  if(s.pos+1>=s.order.length)return 'Результаты';
  return mode!==s.order[s.pos+1][0]?'Раунд '+(mode+2):'Следующий кадр'
 }
 function forward(){
  const {s,mode,q,words,opts}=frameData();
  if(s.final)return goHome();
  if(s.won){
   P?.stop?.();
   if(s.pos+1===s.order.length){
    s.final=true;saveStore(storage(series[selected]),null,true);
    P?.finish(game,s.right,s.order.length);
   }else{
    s.pos++;Object.assign(s,{wrong:[],picked:[],clip:0,hint:false,text:false,won:false,note:''})
   }
   paint();window.scrollTo(0,0);return
  }
  if(mode!==2)return speak(readFilm());
  if(s.picked.length!==words.length){s.note='Сначала поставь все слова на свои места.';paint();return}
  const bad=s.picked.findIndex((v,i)=>opts[v]!==words[i]);
  if(bad<0)return finishChoice();
  s.picked.splice(bad);
  miss('Вернись к слову № '+(bad+1)+(bad?'. Верное начало осталось.':'. Начни с заглавной буквы.'))
 }
 function miss(note,j){
  const {s,i}=frameData();
  if(!s.hint&&!s.wrong.length)updateReview(id+'/story/'+i);
  if(Number.isInteger(j))s.wrong.push(j);
  s.note=note;s.hint=true;paint()
 }
 function finishChoice(){
  const {s,mode,i,q}=frameData(),ok=!s.hint;
  if(s.won||s.final)return;
  s.won=true;if(ok)s.right++;
  s.log.push({mode,i,ok});s.note=ok?'Верно! +1':'Теперь получилось. Повторим без подсказки.';
  paint();speak(q.full)
 }
 function action(code,arg){
  if(code==='mode'&&selected<0)return playMode(arg);
  if(selected===4)return editCut(code,arg);
  if(!state)return;
  const {s,mode,q,i,opts,why,words}=frameData();
  if(code==='again'&&s.final)return page();
  if(code==='next')return forward();
  if(s.final||s.won)return;
  if(code==='hear')return speak(readFilm());
  if(code==='sample'&&frameData().reverse){s.clip=arg;return speak(sounds[opts[arg]])}
  if(code==='text'&&mode===0){s.text=!s.text;if(s.text)return miss(frameData().reverse?'Прочитай описания. Выбери подходящее.':'Прочитай реплику, затем выбери кадр.');return paint()}
  if(code==='help'){return miss(mode===1?why:mode===2?'Начни так · '+words.slice(0,2).join(' ')+'…':q.ru)}
  if(code==='remove'&&mode===2){s.picked.splice(arg,1);s.note='';return paint()}
  if(code!=='choose'||opts[arg]===undefined||s.wrong.includes(arg))return;
  if(mode===2){if(s.picked.length>=words.length){s.note='Все места заняты. Верни лишнее слово из строки.';return paint()}if(!s.picked.includes(arg))s.picked.push(arg);s.note='';return paint()}
  if(opts[arg]===(mode===0?i:q.a))return finishChoice();
  return miss(mode===1?why:'Сравни действие и предметы. Можно послушать ещё раз.',arg)
 }
 function paint(){
  const {s,mode,i,q,opts,words,why,reverse,extra}=frameData();
  const next=nextLabel(),n=s.order.length;
  P?.setNav({nextLabel:next,prevLabel:'К выбору'});
  const display=()=>s.log.map(r=>r.ok?'✓':'↻').join(' ');
  if(s.final){
   const tough=new Set(s.log.filter(r=>!r.ok).map(r=>r.i));
   root.innerHTML=filmHeader()+'<div class="filmFinal">'+renderTitle()+'<h2>'+s.right+' из '+n+' самостоятельно</h2><p>'+(tough.size?'В Мой повтор добавлены фразы · '+tough.size:'Все реплики получились с первого раза!')+'</p><div class="filmStrip">'+story.map((t,j)=>'<article>'+still(l,j)+'<span>'+(tough.has(j)?'↻ ':'✓ ')+esc(t.full)+'</span>'+audio(t.full)+'</article>').join('')+'</div><div class="row">'+btn('cin:again','Сыграть ещё раз','primary')+'<a class="ghost" href="index.html">Мой повтор</a><a class="ghost" href="'+link(l,23)+'">Озвучить самому</a><a class="ghost" href="?film=all">Все истории →</a></div></div>';return
  }
  saveStore(storage(series[selected]),s,true);
  const headline='<div class="filmHead"><div><div class="over">'+esc(filmTitle(l))+' · '+esc(l.title)+'</div><h2>'+(selected?'':(mode+1)+' / 3 · ')+filmStages[mode]+'</h2></div><div><b>'+(s.pos%4+1)+' / 4</b> <span>★ '+s.right+' / '+n+'</span></div></div>';
  const rail='<div class="filmRail" aria-label="Ход игры">'+s.order.map((v,j)=>'<i class="'+(s.log[j]?s.log[j].ok?'got':'repeat':s.pos===j?'now':'')+'"></i>').join('')+'</div>';
  let field;
  if(reverse){
   field='<div class="filmPuzzle">'+still(l,i)+'<div class="filmChoices"><p>К кадру попали четыре дорожки. Прослушай их и выбери подходящую.</p><div class="filmSoundRows">'+opts.map((v,j)=>'<div class="filmSoundRow">'+
    btn('cin:sample:'+j,'▶ Звук '+(j+1),'voice',s.won)+
    btn('cin:choose:'+j,s.won&&v===i?'Верно':s.wrong.includes(j)?'Мимо':'Выбрать',s.won&&v===i?'correct':'',s.won||s.wrong.includes(j),'aria-label="Выбрать дорожку '+(j+1)+'"')+
    (s.text||s.won?'<p lang="en">'+esc(sounds[v])+'</p>':'')+'</div>').join('')+'</div>'+
    (s.won?'':btn('cin:text',s.text?'Скрыть текст':'Показать текст','quiet'))+'</div></div>'
  }else if(mode===0){
   field='<div class="filmListen">'+(s.won?'':btn('cin:hear','▶ Послушать','primary'))+btn('cin:text',s.text?'Скрыть текст':'Показать текст','quiet',s.won)+'<p>'+(s.text||s.won?'<span lang="en">'+esc(sounds[i])+'</span>':'Послушай и найди один кадр из четырёх.')+'</p></div><div class="filmQuad">'+opts.map((v,j)=>btn('cin:choose:'+j,still(l,v)+'<strong>'+(j+1)+'</strong>',s.won&&v===i?'got':s.wrong.includes(j)?'miss':'',s.won||s.wrong.includes(j))).join('')+'</div>'
  }else{
   const hint=mode===1?id==='articles'?'Если артикль не нужен, выбери Ø.':id==='future'?'Расскажи о концерте с помощью will.':'Выбери пропущенное слово или форму.':extra.length?'В наборе лишняя карточка. Собери фразу из '+words.length+' слов. Чтобы вернуть слово, нажми на него в строке.':'Собери реплику по порядку. Нажми на слово в строке, чтобы вернуть его.';
   let start='<div class="filmChoices"><p>'+hint+'</p><p class="filmTrans">'+esc(q.ru)+'</p>';
   if(mode===1){
    start+='<h2 lang="en">'+esc(q.q).replace('___','<mark>'+(s.won?esc(q.a):'   ')+'</mark>')+'</h2><div class="row">'+opts.map((v,j)=>btn('cin:choose:'+j,esc(v),s.won&&v===q.a?'correct':'',s.won||s.wrong.includes(j))).join('')+'</div>'
   }else{
    start+='<div class="filmRack">'+(s.picked.map((j,m)=>btn('cin:remove:'+m,esc(opts[j]),'',s.won)).join('')||'<span>＋ Нажимай на слова внизу</span>')+'</div><div class="row">'+opts.map((v,j)=>btn('cin:choose:'+j,esc(v),'',s.won||s.picked.includes(j))).join('')+'</div>'
   }
   field='<div class="filmPuzzle">'+still(l,i)+start+'</div></div>'
  }
  const alert=s.won?'<span class="filmWin">'+esc(s.note)+'</span> <b lang="en">'+esc(q.full)+'</b> '+audio(q.full,'Ещё раз'):esc(s.note);
  const controls=s.won?btn('cin:next',next+' →','primary'):btn('cin:help','Подсказка','quiet')+(mode===2?btn('cin:next','Проверить','primary',s.picked.length!==words.length):'');
  root.innerHTML=filmHeader()+'<section class="board filmBoard">'+headline+rail+field+'<div class="filmBottom"><div role="status">'+alert+'</div><div class="row">'+controls+'</div></div></section>'
 }
 page();
 return {action,forward,frameData,readFilm,get:()=>state}
}

let cinema;
function prompt(){
 const {lead,note,img,audio:t,passage,topic}=card;
 const corrected=fixed()&&['proof','caption'].includes(card.type);
 const voice=corrected?card.say:card.voice;
 let clue=corrected?card.say:lead||'';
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

 return (card.filmStill!==undefined?still(lessons.find(v=>v.id===card.reviewLesson),card.filmStill,'reviewStill'):'')+(topic?'<div class="over">'+topic+'</div>':'')+(img!==undefined?'<div class="focusPic">'+pic(img)+'</div>':'')+(passage?'<div class="paragraph" lang="en">'+passage+' '+voiced(passage)+'</div>':'')+
 (clue?'<div class="prompt">'+esc(clue).replace(/___/g,'<mark>•••</mark>')+(voice?' '+voiced(voice):'')+'</div>':'')+
 (note?'<div class="note">'+note+'</div>':'')+
 (t?'<div class="row mid">'+audio(t,'Послушать')+btn('transcript',showText?'Скрыть текст':'Показать текст','quiet')+'</div>'+(showText?'<div class="note">'+esc(card.reveal)+'</div>':''):'')
}
function choices(){
 const isPic=card.type==='pic';
 return '<div class="options '+(isPic?'images':'')+'">'+card.opts.map((v,i)=>btn('pick'+i,isPic?pic(v):'<span>'+esc(v)+(card.subs?'<small>'+esc(card.subs[v])+'</small>':'')+'</span>',fixed()&&v===card.a?'correct':'',fixed(),isPic?'aria-label="Картинка '+(i+1)+'"':'')).join('')+'</div>'
}
function notesBoard(){
 const {pairs,order}=card;
 const left=pairs.map((p,i)=>{
  if(matched.includes(i))return btn('audio','<span lang="en">✓ '+esc(p.full)+' ▶</span>','correct',false,'data-voice="'+esc(p.full)+'" aria-label="Послушать '+esc(p.full)+'"');
  return btn('left'+i,'<span><span lang="en">'+esc(p.a)+' …</span><small style="color:inherit">'+esc(p.cue)+'</small>'+(help?'<small style="color:inherit">'+esc(p.sub)+'</small>':'')+'</span>',first===i?'selected':'',fixed(),'aria-pressed="'+(first===i)+'"')
 }).join('');
 const right=order.map(i=>btn('right'+i,'<span lang="en">'+(matched.includes(i)?'✓ ':'')+esc(pairs[i].b)+'</span>',matched.includes(i)?'paired':'',fixed()||matched.includes(i))).join('');
 return '<div class="over" role="status">Записки · '+matched.length+' / '+pairs.length+'</div><div class="match"><div>'+left+'</div><div>'+right+'</div></div>'
}
function pairBoard(){
 if(k===10)return notesBoard();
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
 case 'caption':
  return revealed&&!fixed()?choices():fixed()?'':'<div class="row mid">'+btn('acceptCaption','Подходит')+btn('fixCaption','Заменить')+'</div>';
 case 'edit':
  return '<p class="prompt" lang="en">'+esc(card.left)+'<mark>'+esc(fixed()?card.a:card.given)+'</mark>'+esc(card.right)+'</p><div class="row mid">'+opts.map((t,i)=>btn('pick'+i,i===0?'Оставить как есть':esc(t),fixed()&&t===card.a?'correct':'',fixed())).join('')+'</div>';
 case 'proof':
  return '<div class="evidence">'+(revealed?'<p>Сравни с дневником. Какое слово должно быть в показании?</p><b lang="en">'+esc(text[card.index].full)+'</b>'+choices():'<div class="over">Строки дневника</div>'+text.map((t,n)=>btn('proof'+n,esc(t.full),'',fixed(),'lang="en"')).join(''))+'</div>';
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
 if(view==='sheet')return;
 const [title,instruction]=practicing?['Мой повтор','']:tasks[k],after=fixed();
 const oldHint=legacy&&card.type==='pick'&&card.opts.includes('Да')?({2:'Подходит ли подпись к картинке?',8:'Верна ли грамматика и совпадает ли смысл с переводом?',20:'Совпадает ли показание с дневником?'})[k]:'';
 const how=card.how||oldHint||(k===27?(card.type==='pic'?'Послушай слово и найди картинку.':card.audio?'Послушай фразу и выбери перевод.':'Вставь нужную форму в пропуск.'):k!==28?instruction:card.type==='pic'?'Послушай слово и найди картинку.':
  card.audio?'Послушай фразу и выбери перевод.':card.letter?'Восстанови пропущенную букву.':
  card.opts.includes('Да')?'Совпадает ли смысл с переводом и верна ли грамматика?':'Вставь подходящее слово.');
 checkpoint();
 const canHelp=k!==28&&(card.tip||card.solution||card.type==='pairs');
 const tip=k===10?'Под началом записки виден перевод всей фразы. Чтобы послушать ещё раз, нажми на неё.':(k===6&&card.spotHint)||card.tip||(card.type==='pairs'?'Начни слева. Затем выбери карточку справа.':card.solution);
 const more=['pick','write','edit'].includes(card.type)&&(card.reviewLesson||l.id)==='articles'?' Знак Ø означает, что артикль не нужен.':'';
 const progress=turn+Number(after);
 const step=order.length;
 const nextLabel=turn<step-1?'Дальше →':phase==='first'&&checks.includes(false)?'К повтору →':'Результат →';
 nav(after?nextLabel.replace(' →',''):'Дальше');
 const status=after?('<div class="feedback solved"><span>'+(feedback||'Верно!')+' '+esc(solution)+'</span>'+(card.say&&![card.audio,card.voice,revealed&&card.model].includes(card.say)?voiced(card.say):'')+'</div>'):feedback?'<div class="feedback">'+esc(feedback)+'</div>':'';
 $('task').innerHTML='<div class="step"><div class="over">'+(phase==='retry'?'Повтор':card.reviewId?(practicing?esc(owner):'Мой повтор · 28'):'Этап '+pad(k+1))+'</div><div class="meter"><div style="width:'+100*progress/step+'%"></div></div><b>'+(turn+1)+' из '+step+'</b></div><h2>'+title+'</h2><p class="how">'+how+more+'</p><div class="challenge">'+(k===23?oralScene():prompt()+question())+'</div><div class="bottom"><div role="status">'+status+'</div>'+
 (help&&canHelp?'<div class="tip">'+esc(tip)+'</div>':'')+'<div class="row ends">'+(canHelp&&!after?btn('help',help?'Скрыть':k===10?'Перевод':'Подсказка','quiet'):'<span></span>')+(after?btn('next',nextLabel,'primary'):'<span class="meterText">'+(oral()?'Самооценка · без балла':'Самостоятельно · '+score()+' / '+rounds.length)+'</span>')+'</div></div>';
}
function wrong(message='Попробуй ещё раз.'){
 recordDifficulty();errors++;
 feedback=message;
 if(errors>=2&&k!==28)help=true;
 render()
}
function solve(ok=true,message=''){
 if(phase==='first'){
  checks[turn]=ok&&errors===0&&(!usedTip||oral());
  if(usedTip&&!oral())assists.push(turn);
  if(!checks[turn])recordDifficulty();
  if(card.reviewId){
   const note=checks[turn]?updateReview(card.reviewId,true):'Ещё потренируемся.';
   message=(message||(ok?'Верно!':'Сравни с примером.'))+' '+note
  }
 }
 view='solved';feedback=message||(ok?'Верно!':'Сравни с примером.');solution=card.solution||'';
 render()
}
function verify(ok,nudge){
 if(ok)return solve();
 if(k===28&&phase==='first')return solve(false,'Запомни верную форму.');
 if(k===28&&errors>=1)return wrong('Правильный вариант · '+card.solution+'. Выбери его.');
 wrong(nudge)
}
// Checkpoint: an editable page with a single first-attempt score and a focused second pass.
function makeSheet(saved){
 const host=$('task'),n=rounds.length;
 let active=0,mode='first';
 const state=rounds.map((q,i)=>{
  const raw=saved?.values?.[i];
  if(q.type==='write')return textOf(raw);
  if(q.type==='tiles')return nums(raw,q.rack.length)&&new Set(raw).size===raw.length?raw:[];
  return Number.isInteger(raw)&&raw>=0&&raw<q.opts.length?raw:null
 });
 const assisted=new Set(nums(saved?.assisted,n)?saved.assisted:[]);
 const openText=new Set(nums(saved?.open,n)?saved.open.filter(i=>rounds[i].audio):[]);
 const validScores=v=>Array.isArray(v)&&v.length===n&&v.every(x=>typeof x==='boolean');
 if(validScores(saved?.checks)){
  checks=saved.checks;assists=[...assisted];reading=[...openText];
  mode=saved.mode==='retry'?'retry':'checked'
 }
 const complete=i=>rounds[i].type==='tiles'?state[i].length===rounds[i].parts.length:rounds[i].type==='write'?!!state[i].trim():state[i]!==null;
 const right=(q,i)=>q.type==='tiles'?state[i].length===q.parts.length&&state[i].every((v,j)=>q.rack[v]===q.parts[j]):
  q.type==='write'?norm(state[i])===norm(q.a)||(q.a==='Ø'&&/^[0∅-]$/.test(state[i].trim())):q.opts[state[i]]===q.a;
 const visible=()=>rounds.map((_,i)=>i).filter(i=>mode!=='retry'||!checks[i]);
 function stash(){
  saveStore(draftKey(),{seed,variant:1,sheet:{values:state,mode,checks,assisted:[...assisted],open:[...openText]}},true)
 }
 function focus(i){
  const node=$('item-'+i);if(!node)return;
  active=i;node.focus({preventScroll:true});node.scrollIntoView({block:'start'})
 }
 function read(){
  const q=rounds[active];
  if(mode==='checked')return q.say;
  return q.audio||q.voice||(!q.letter&&q.lead?q.lead.replace('___',' blank '):'')
 }
 function ticker(){
  const ids=visible(),filled=ids.filter(complete).length;
  $('trailCount').textContent=mode==='checked'?score()+' / '+n:filled+' / '+ids.length;
  for(const i of ids){
   const el=$('jump-'+i);
   el.className=(mode==='checked'?checks[i]:complete(i))?'ready':'';
   el.ariaLabel='Задание '+(i+1)+(mode==='checked'?checks[i]?', верно':', на повтор':complete(i)?', заполнено':', без ответа')
  }
 }
 function rack(q,i){
  return '<div class="drop">'+(state[i].map((j,t)=>btn('sheet:remove:'+i+':'+t,esc(q.rack[j]),'filled',mode==='checked')).join('')||'<span>Сюда попадут слова</span>')+'</div>'+
   (mode!=='checked'?'<div class="row">'+q.rack.map((w,j)=>btn('sheet:add:'+i+':'+j,esc(w),'token',state[i].includes(j))).join('')+'</div>':'')
 }
 function body(q,i){
  const locked=mode==='checked',image=q.img!==undefined,voice=q.audio||q.voice;
  const clue=q.lead?'<p class="sheetPhrase">'+esc(q.lead).replace('___','<mark>•••</mark>')+'</p>':'';
  const sound=voice?'<div class="row">'+audio(voice)+(q.audio&&!locked?btn('sheet:text:'+i,openText.has(i)?'Скрыть текст':'Текст для повтора','quiet'):'')+'</div>'+
   (q.audio&&openText.has(i)?'<p class="sheetText">'+esc(q.reveal)+'</p>':''):'';
  const answer=q.type==='tiles'?'<div id="rack-'+i+'" class="trailRack">'+rack(q,i)+'</div>':
   q.type==='write'?'<input type="text" data-sheet="'+i+'" maxlength="100" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="Ответ '+(i+1)+'" value="'+esc(state[i])+'" '+(locked?'disabled':'')+'>':
   '<div class="sheetChoices '+(q.type==='pic'?'sheetPics':'')+'">'+q.opts.map((v,j)=>
    '<label><input type="radio" name="ans'+i+'" data-sheet="'+i+'" value="'+j+'" '+(j===state[i]?'checked ':'')+(locked?'disabled':'')+
    (q.type==='pic'?' aria-label="Картинка '+(j+1)+'"':'')+'>'+(q.type==='pic'?pic(v):'<span>'+esc(v)+'</span>')+'</label>').join('')+'</div>';
  const badge=locked?checks[i]?'Верно':right(q,i)?'С опорой':'На повтор':'';
  return '<section class="trailItem" id="item-'+i+'" data-index="'+i+'" tabindex="-1" aria-labelledby="question-'+i+'">'+
   '<h3 id="question-'+i+'"><b>'+(i+1)+'</b>'+esc(q.how)+(q.type==='write'&&l.id==='articles'&&q.lead?' Если артикль не нужен, впиши 0.':q.a==='Ø'||l.id==='articles'&&q.opts?.includes('Ø')?' Ø означает «без артикля».':'')+'</h3>'+
   '<div class="sheetBody">'+(image?pic(q.img):'')+'<div>'+clue+(q.note?'<p>'+esc(q.note)+'</p>':'')+sound+answer+'</div></div>'+
   (locked?'<div class="sheetResult '+(checks[i]?'':'missed')+'"><strong>'+badge+'</strong> <span>'+esc(q.solution)+'</span> '+voiced(q.say)+'</div>':'')+'</section>'
 }
 function draw(){
  const ids=visible(),locked=mode==='checked';
  const submit=locked?(checks.includes(false)?'Повторить трудные':'К итогам'):mode==='retry'?'Проверить повтор':'Проверить все ответы';
  nav(submit);
  host.innerHTML='<div class="trailSheet"><div class="over">Этап 29 · '+esc(l.title)+'</div><h2>Контрольная точка</h2><p class="how">'+
   (locked?'Самостоятельно с первой попытки · '+score()+' из '+n+'. Сверь свои ответы с разбором.':mode==='retry'?'Исправь ответы. Балл за первую попытку сохранится.':'Листай вниз или нажми номер задания. До проверки любой ответ можно изменить. Открытый текст, словарь или правило отправят задание на повтор.')+
   '</p><div class="sheetIndex" role="group" aria-label="Номера заданий">'+ids.map(i=>btn('sheet:go:'+i,i+1,'',false,'id="jump-'+i+'"')).join('')+
   '<b id="trailCount"></b></div>'+ids.map(i=>body(rounds[i],i)).join('')+
   '<div class="row ends"><span id="sheetAlert" role="status"></span>'+btn('sheet:check',submit,'primary')+'</div></div>';
  ticker();stash()
 }
 function conclude(){
  if(mode==='retry')phase='retry';
  sheet=null;view='done';done();window.scrollTo(0,0)
 }
 function submit(){
  if(view==='done')return advance();
  if(pop.open||view!=='sheet')return;
  if(mode==='checked'){
   if(!checks.includes(false))return conclude();
   mode='retry';openText.clear();active=checks.indexOf(false);
   for(const i of visible())state[i]=rounds[i].type==='tiles'?[]:rounds[i].type==='write'?'':null;
   draw();focus(active);return
  }
  const i=visible().find(i=>!complete(i));
  if(i!==undefined){focus(i);notice('Заполни задание '+(i+1)+'. Ответы на месте.');return}
  if(mode==='retry'){
   const at=visible().find(i=>!right(rounds[i],i));
   if(at===undefined)return conclude();
   focus(at);notice('Задание '+(at+1)+'. Проверь ответ. Верный пример · '+rounds[at].solution);return
  }
  checks=rounds.map((q,i)=>{
   const ok=right(q,i)&&!assisted.has(i);
   if(!ok){card=q;const id=reviewId();if(id)updateReview(id)}
   return ok
  });
  card=null;assists=[...assisted];reading=[...openText];
  const scores=getScores();scores[k]=[score(),n];saveStore(storageKey(),scores);
  mode='checked';draw();window.scrollTo(0,0);
  notice('Самостоятельно · '+score()+' из '+n)
 }
 function help(){
  if(mode!=='first')return;
  assisted.add(active);stash();notice('Задание '+(active+1)+' с опорой вернётся на повтор.')
 }
 function act(action){
  const [,cmd,a,b]=action.split(':'),i=Number(a),j=Number(b);
  if(cmd==='check')return submit();
  if(cmd==='go')return focus(i);
  if(mode==='checked')return;
  active=i;
  if(cmd==='text'){
   if(openText.has(i))openText.delete(i);else{openText.add(i);if(mode==='first')assisted.add(i)}
   draw();focus(i);return
  }
  if(cmd==='remove')state[i].splice(j,1);
  if(cmd==='add'&&!state[i].includes(j))state[i].push(j);
  $('rack-'+i).innerHTML=rack(rounds[i],i);
  ticker();stash()
 }
 function track(e){
  const node=e.target.closest('.trailItem');if(node)active=Number(node.dataset.index)
 }
 host.addEventListener('focusin',track);
 host.addEventListener('pointerdown',track);
 host.addEventListener('input',e=>{
  if(e.target.dataset.sheet===undefined||view!=='sheet'||mode==='checked')return;
  const i=active=Number(e.target.dataset.sheet);
  state[i]=e.target.type==='radio'?Number(e.target.value):e.target.value;
  ticker();stash()
 });
 active=visible()[0]||0;
 window.SafariPlayer?.start(gameName(),{canSwitchProfile:true,prev:openMap,next:submit,read,prevLabel:'Карта урока',nextLabel:'Проверить все ответы'});
 draw();
 return {act,help}
}

function done(){
 saveResult();
 const right=score(),n=rounds.length;
 if(practicing){
  const nextLabel=reviewBook().todo.size?'Ещё серия':'Все уроки';
  nav(nextLabel);
  $('task').innerHTML='<div class="summary"><div><div class="over">Мой повтор · '+esc(owner)+'</div><h2>'+right+' из '+n+' самостоятельно</h2><p>В счёт идут только первые ответы без подсказок.</p><div class="row">'+btn('reviewHome','Все уроки','quiet')+(reviewBook().todo.size?btn('next',nextLabel+' →','primary'):'')+'</div></div></div>'+reviewBanner(true);
  return
 }
 const nextLabel=k===29?(extras()?'Дополнительные задания':'К карте'):'Следующий этап';
 nav(nextLabel);
 const head=oral()?'Ждёт проверки учителя':right+' из '+n+' самостоятельно';
 const note=oral()?'Устная работа без автоматической оценки. Сверь с учителем смысл и грамматическую форму.':
  (assists.length?'С опорой · '+assists.length+(reading.length?', из них с текстом · '+reading.length:'')+'. ':'')+(phase==='retry'?'Повтор завершён. Счёт показывает первую попытку.':'Все задания пройдены.');
 $('task').innerHTML='<div class="summary">'+pic(l.images[k%6])+'<div><div class="over">Этап '+(k+1)+' завершён</div><h2>'+head+'</h2><p>'+note+'</p>'+(oral()&&typed.trim()?'<p lang="en">'+esc(typed)+'</p>':'')+'<div class="row">'+btn('again','Ещё раз','quiet')+btn('next',nextLabel+' →','primary')+'</div></div></div>'+(reviewBook().todo.size?reviewBanner():'')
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
function parsePractice(rawText){
 const text=rawText.trim().split(/\r?\n/);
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
 return {title,instruction,questions,closing}
}
function plusStart(resume=false){
 const {title,instruction,questions,closing}=parsePractice(extras()[section]);
 if(!questions.length){landing();return}
 const bank=Array.from(new Set(questions.map(q=>q.key==='Ø'?'Ø':q.key.toLowerCase())));
 for(let j=bank.length-1;j>0;j--){
  const at=Math.floor(Math.random()*(j+1));[bank[j],bank[at]]=[bank[at],bank[j]]
 }
 const name=l.title+' · '+extraTitles[section];
 bonus={questions,bank,title,instruction,closing,name,order:questions.map((_,i)=>i),missed:new Set(),index:0,review:false,mode:section==='extra'?'word':'type',solved:false,assisted:new Set(),input:''};
 const d=resume&&readStore(draftKey(),true);
 if(d&&nums(d.missed,questions.length)&&nums(d.assisted,questions.length)&&Number.isInteger(d.index)){
  const order=d.review?d.missed:bonus.order;
  if(order[d.index]!=null){
   Object.assign(bonus,{index:d.index,order,review:!!d.review,solved:!!d.solved,mode:d.mode==='word'?'word':'type',input:textOf(d.input),missed:new Set(d.missed),assisted:new Set(d.assisted)});
   notice('Продолжаем с сохранённого места.')
  }
 }
 const prev=section==='extra'?29:'extra',next=section==='extra'?'home':-1;
 root.innerHTML=header()+'<div class="sectionBar"><a href="'+link(l)+'">← '+l.title+'</a>'+btn('map','Карта урока ▾')+'</div><section class="board"><div id="plusTask"></div></section><div class="navlinks"><a href="'+sectionLink(prev)+'">← '+(prev===29?'Этап 30':extraTitles.extra)+'</a><a href="'+sectionLink(next)+'">'+(next===-1?'К уроку':extraTitles.home)+' →</a></div>'+notes();
 window.SafariPlayer?.start(name,{
  canSwitchProfile:true,prev:openMap,next:advance,prevLabel:'Карта урока',nextLabel:'Дальше',
  read:()=>{const q=bonus.questions[bonus.order[bonus.index]];return !q?'':bonus.solved?q.sentence:(q.left+' blank '+q.right).replace(/\s*\([^)]*\)\s*$/,'')}
 });
 plusRender()
}
function plusRender(){
 const b=bonus,q=b.questions[b.order[b.index]];
 checkpoint();
 const words=b.mode==='word';
 const target=b.solved?'<mark>'+esc(q.key)+'</mark>':words?'<span id="plusDrop">___</span>':'<input id="plusFill" value="'+esc(b.input)+'" aria-label="Пропущенные слова" maxlength="60" autocomplete="off" spellcheck="false" autocapitalize="off" size="10">';
 const controls=words?'<div class="row mid plusRack">'+b.bank.map((value,i)=>btn('plusPick',esc(value),'',false,'lang="en" draggable="true" data-choice="'+i+'"')).join('')+'</div>':'<button type="submit" class="primary">Проверить →</button>';
 const switcher=btn('plusSwitch',words?'Вписать ответ':'Выбрать из слов','quiet');
 const caption=b.instruction.replace(/^(Перетащи ответы в пропуски|Впиши ответы)\.\s*/,'');
 const story=b.questions.slice(0,b.order[b.index]);
 const before=story.length?'<div class="plusStory" lang="en"><span class="over" lang="ru">Начало истории</span><p>'+story.map(r=>esc(r.sentence)).join(' ')+'</p></div>':'';
 const result=b.review?b.questions.length-b.missed.size:b.order.slice(0,b.index).filter(j=>!b.missed.has(j)).length;
 const hint=words?(section==='home'?'Выбор с опорой. Нажми на слово или перетащи его в пропуск.':'Нажми на ответ или перетащи его в пропуск.'):'Впиши ответ по-английски.'+(b.bank.includes('Ø')?' Если артикль не нужен, впиши 0.':'');
 const forward=b.index+1<b.order.length?'Дальше':!b.review&&b.missed.size?'Повторить трудные':'Творческое задание';
 nav(b.solved?forward:'Дальше');
 $('plusTask').innerHTML='<div class="step"><div class="over">'+(b.review?'Повтор':extraTitles[section])+'</div><div class="meter"><div style="width:'+100*(b.index+Number(b.solved))/b.order.length+'%"></div></div><b>'+(b.index+1)+' из '+b.order.length+'</b></div><h2>'+esc(b.title)+'</h2>'+
 '<p class="how">'+esc(caption)+' '+(b.solved?'Послушай фразу и повтори её.':hint)+'</p><div class="plusWork">'+closeup(b)+'<form id="plusForm"><p class="plusPhrase" lang="en">'+esc(q.left)+target+esc(q.right)+'</p>'+
 (b.solved?audio(q.sentence,'Слушать') :controls)+'</form></div><div id="plusMessage" role="status" aria-live="polite">'+(b.solved?'<div class="feedback solved">Верно!</div>':'')+'</div>'+
 '<div class="row ends">'+(b.solved?'<span></span>'+btn('plusNext',forward+' →','primary'):switcher+'<span class="meterText">Самостоятельно · '+result+' / '+b.questions.length+'</span>')+'</div>'+before;
}
function plusCheck(value){
 const b=bonus;
 if(!b||b.over||b.solved||typeof value!=='string')return;
 const i=b.order[b.index],q=b.questions[i];
 if(!value.trim()){$('plusMessage').textContent='Напиши ответ или выбери слово.';return}
 if(norm(value)===norm(q.key)||(q.key==='Ø'&&/^[0∅-]$/.test(value.trim()))){
  if(section==='home'&&!b.review&&b.mode==='word'){b.assisted.add(i);b.missed.add(i);updateReview(l.id+'/'+section+'/'+i)}
  b.solved=true;plusRender();speak(q.sentence);return;
 }
 b.missed.add(i);updateReview(l.id+'/'+section+'/'+i);checkpoint();
 $('plusMessage').innerHTML='<div class="feedback">Попробуй ещё раз. '+(b.mode==='word'?'Сверь ответ с правилом.':'Проверь написание или выбери ответ из списка.')+'</div>';
 if(b.mode==='type')$('plusFill').select()
}
function plusNext(){
 const b=bonus;
 if(!b.solved||b.over)return;
 b.solved=false;b.index++;b.input='';
 if(b.index<b.order.length)return plusRender();
 if(!b.review&&b.missed.size){
  b.review=true;b.order=[...b.missed];b.index=0;if(section==='home')b.mode='type';plusRender();return;
 }
 b.over=true;
 const n=b.questions.length,right=n-b.missed.size;
 const [heading,...lines]=b.closing;
 const nextLabel=section==='extra'?'Домашняя работа':'К уроку';
 nav(nextLabel);
 const forward=btn('plusNext',nextLabel+' →','primary');
 $('plusTask').innerHTML='<div class="over">Пропуски самостоятельно · '+right+' из '+n+(b.assisted.size?' · С опорой '+b.assisted.size:'')+'</div><p>Творческую работу проверяет учитель отдельно.</p><h2>'+esc(heading||'Творческое задание')+'</h2><div class="plusWork">'+closeup(b)+'<div class="plusCreative">'+lines.map(line=>'<p>'+esc(line)+'</p>').join('')+'</div></div><div class="row ends">'+btn('plusAgain','Ещё раз','quiet')+forward+'</div>'+(reviewBook().todo.size?reviewBanner():'');
 saveStore(storageKey()+'.'+section,[right,n]);
 saveStore(draftKey(),null,true);dirty=false;
 window.SafariPlayer?.finish(b.name,right,n)
}
function plusAction(action,el){
 if(action==='plusAgain')return plusStart();
 if(action==='plusNext')return advance();
 if(action==='plusPick')return plusCheck(bonus.bank[Number(el.dataset.choice)]);
 if(action==='plusSwitch'&&!bonus.solved){
  bonus.mode=bonus.mode==='word'?'type':'word';
  if(section==='home'&&!bonus.review&&bonus.mode==='word'){
   const i=bonus.order[bonus.index];bonus.assisted.add(i);bonus.missed.add(i);updateReview(l.id+'/'+section+'/'+i)
  }
  plusRender();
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
 if(action.startsWith('cin:')){
  const [,cmd,n]=action.split(':');return cinema?.action(cmd,Number(n))
 }
 if(action==='sceneLang'&&k===23){work.blind=!work.blind;render();return}
 if(action==='reviewGo')return reviewGo();
 if(action==='reviewHome')return reviewHome();
 if(action.startsWith('plus'))return plusAction(action,el);
 if(sheet&&view==='sheet'&&action.startsWith('sheet:'))return sheet.act(action,el);
 if(el?.dataset.voice)return speak(el.dataset.voice);
 if(action==='close'){pop.close();return}
 if(['dictionary','rule','map'].includes(action)){
  if(action!=='map'&&sheet&&view==='sheet')sheet.help();
  if(action!=='map'&&(k===28||k===27)&&view==='task'){usedTip=true;checkpoint();notice('Ответ с опорой вернётся на повтор.')}
  return openDialog(action)
 }
 if(action==='again'){start();window.scrollTo(0,0);return}
 if(action==='next')return advance();
 if(view==='done')return;
 if(action==='transcript'){
  showText=!showText;
  if(showText&&!fixed()){
   usedTip=true;
   if(phase==='first'&&!reading.includes(turn))reading.push(turn);
   feedback=phase==='first'?'Режим чтения. Ответ с текстом вернётся на повтор.':'Текст открыт для повторения.'
  }
  render();return
 }
 if(fixed())return;
 const [_,a,num]=action.match(/^(\D+)(\d*)$/)||[],i=Number(num);
 const {type,opts,index,pairs,cards,parts,rack,n,path,name}=card;
 switch(a){
 case 'help':help=!help;usedTip=true;break;
 case 'acceptCaption':return verify(card.lead===card.a,'Сравни рисунок и подпись. Выбери замену.');
 case 'fixCaption':
  if(card.lead===card.a)return wrong('Посмотри внимательнее. Подпись менять не нужно.');
  revealed=true;feedback='Что на картинке? Найди новую подпись.';break;
 case 'proof':
  if(i!==index)return wrong('Поищи в дневнике строку о том же событии.');
  revealed=true;feedback='Улика найдена. Проверь показание.';break;
 case 'pick':return verify(opts[i]===card.a);
 case 'part':return verify(i===card.a);
 case 'fact':return verify(card.text[i].fact===card.a);
 case 'fault':if(i!==index)return wrong('Эта часть верна. Найди другую.');revealed=true;feedback='Замени выделенную часть.';break;
 case 'left':
  if(!pairs[i]||matched.includes(i))return;
  first=i;
  if(k===10)speak(pairs[i].full);
  feedback=k===10?'Найди конец этой записки. Чтобы послушать ещё раз, нажми на её начало.':'Теперь найди пару справа.';break;
 case 'right':
  if(first<0){feedback='Сначала выбери карточку слева.';break}
  if(!pairs[i]||matched.includes(i))return;
  if(i!==first){
   if(k===10){
    speak(pairs[first].full);
    return wrong('В этой записке другое окончание. Послушай ещё раз или посмотри на значки.')
   }
   return wrong('Другая пара. Попробуй ещё.')
  }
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
  const bad=Math.max(0,index);recordDifficulty();answers.splice(bad);
  return wrong('Верное начало осталось. Проверь позицию '+(bad+1)+'.')
 }
 case 'keys':
  if(!showKeys){work.draft=typed;typed='';usedTip=true;feedback='Сборка по карточкам. Самостоятельный ответ можно дать на повторе.'}
  else typed=work.draft||'';
  showKeys=!showKeys;answers=[];break;
 case 'key':answers.push(i);typed=answers.map(j=>letters[j]).join(card.dict?' ':'');break;
 case 'clear':answers=[];typed='';break;
 case 'submit':
  if(!typed.trim()){feedback='Введи ответ или выбери карточки.';break}
  if(norm(typed)!==norm(card.a)&&showKeys){typed='';answers=[]}
  return verify(norm(typed)===norm(card.a),'Проверь написание. Можно собрать ответ из карточек.');
 case 'showModel':revealed=true;break;
 case 'yes':return solve(true,'Самооценка сохранена.');
 case 'no':if(k===23&&phase==='first')updateReview(l.id+'/story/'+card.frame);return solve(false,'Вернёмся к этой фразе.');
 }
 render()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');
 if(b&&!b.disabled)handle(b.dataset.action,b)
});
document.addEventListener('input',e=>{
 if(e.target.id==='field'||e.target.id==='notes'){typed=e.target.value;checkpoint()}
 if(e.target.id==='plusFill'&&bonus){bonus.input=e.target.value;checkpoint()}
});
document.addEventListener('submit',e=>{if(e.target.id==='entry'){e.preventDefault();typed=$('field').value;handle('submit')}});
if(filmOn){cinema=startCinema();return}
if(!l)directory();else if(k<0&&Object.hasOwn(extraTitles,section)&&extras())plusStart(true);else if(k<0)landing();else start(true);
})();
