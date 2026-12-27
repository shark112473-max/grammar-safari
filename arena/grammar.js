/* Grammar Safari | Игры в паре и для одного игрока */
(() => {
'use strict';
const topics=['simple','continuous','mixed','be','past','future','perfect','have','there','time','place','motion','articles','number','demonstratives','comparative','superlative','degrees'];
const esc=str=>String(str).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
const btn=(a,t,cl='',off=false)=>'<button type="button" class="gg-btn '+cl+'" data-a="'+a+'"'+(off?' disabled':'')+'>'+t+'</button>';
const say=t=>'<button type="button" class="gg-voice" aria-label="Послушать фразу" data-say="'+esc(t)+'">🔊</button>';
const range=n=>Array.from({length:n},(_,i)=>i);
const pick=(c,rows)=>rows[c.rnd(rows.length)];
const index=(a,key,n)=>{
 if(typeof a!=='string'||!a.startsWith(key))return -1;
 const x=a.slice(key.length);
 return /^(0|[1-9]\d*)$/.test(x)&&+x<n?+x:-1
};
const turn=(s,c)=>{s.turn=c.duo?1-s.turn:0};
// Очки за действие и результат первого ответа не смешиваются с бонусами поля.
function earn(s,n=1){
 const entry=s.accuracy[s.turn];
 entry.tries++;
 if(!s.assisted){entry.first++;s.score[s.turn]+=n}
 s.assisted=false
}
function accuracy(s,c){
 const lines=s.accuracy.slice(0,c.duo?2:1).map(({first,tries},i)=>(c.duo?(i?'Учитель ':'Ученик '):'')+first+' / '+tries);
 return '<div class="gg-next">Без помощи с первой попытки · '+lines.join(' · ')+'</div>'
}
const tell=(s,text,line='',error=false)=>{s.note=[text,line,error]};
const no=(s,text)=>{s.assisted=true;tell(s,text,'',true)};
const end=(s,text)=>{s.done=true;s.result=text};
function round(s,c,n,text,step,points=1){
 earn(s,points);s.i++;turn(s,c);
 if(s.i===n)end(s,text);else if(step)step(s,c)
}
const row=t=>'<div class="gg-row">'+t+'</div>';
const prompt=(t,spoken=true)=>'<div class="gg-prompt"><span lang="en">'+esc(t)+'</span>'+(spoken?say(t):'')+'</div>';
const label=(t,n='')=>'<div class="gg-label"><span>'+esc(t)+'</span>'+(n?'<b>'+esc(n)+'</b>':'')+'</div>';
const instructions=(s,c,text)=>'<p class="gg-tip">'+text+'</p>';
function mode(id,name,desc,art,opts,init,board,move){
 const def={id,name,desc,art,group:'grammar',
  make(c){const s={turn:0,score:[0,0],done:false,i:0,note:null,assisted:false,accuracy:[{first:0,tries:0},{first:0,tries:0}]};init(s,c);return s},
  view(s,c){
   const note=s.note,feedback=note?'<div role="status" class="gg-note '+(note[2]?'gg-oops':'')+'"><span>'+esc(note[0])+(note[1]?' <b lang="en">'+esc(note[1])+'</b>':'')+'</span>'+(note[1]?say(note[1]):'')+'</div>':'';
   return '<div class="gg gg-'+id+(s.done?' gg-finished':'')+'">'+board(s,c)+feedback+accuracy(s,c)+'</div>'
  },
  act(s,a,c){if(!s.done&&typeof a==='string')move(s,a,c)}
 };
 if(opts)def.topics=opts;
 game(def);
}
const bank=(s,c)=>c.bank[c.topic][s.deck[s.q]];
const complete=r=>r.q.replace('___',r.a==='∅'?'':r.a).replace(/ +/g,' ').replace(/ ([.?!,])/g,'$1').trim();
function deck(s,c,condition){
 s.deck=c.shuffle(c.bank[c.topic].map((r,i)=>condition(r)?i:-1).filter(i=>i!==-1)).slice(0,48);
 s.q=0;s.back=[];s.missed=false
}
function deal(s,c){
 const r=bank(s,c);
 s.answers=c.shuffle([r.a,...(c.difficulty==='easy'?r.d.slice(0,1):r.d)]);s.bad=[];s.unlocked=false
}
function quizStart(s,c){
 deck(s,c,r=>r.type==='choice'&&r.d&&r.d.length&&r.q.includes('___'));
 deal(s,c)
}
function evidence(r,c){
 if(r.podium)return '<div class="gg-stats">'+r.podium.map(([i,actor,value])=>'<div>'+c.pic(i)+'<b>'+esc(actor)+'</b><small>'+esc(value)+'</small></div>').join('')+'</div>';
 if(Number.isInteger(r.img))return '<div class="gg-stats">'+c.pic(r.img)+'</div>';
 return ''
}
function quizView(s,c){
 const r=bank(s,c);
 if(s.unlocked)return '<div class="gg-solved">'+prompt(complete(r))+'</div>';
 return evidence(r,c)+'<div class="gg-card">'+(r.art?'<em>'+esc(r.art)+'</em>':'')+'<div><div class="gg-ru">'+esc(r.ru)+'</div>'+prompt(r.q)+'</div></div>'+
 row(s.answers.map((w,i)=>btn('q'+i,w==='∅'?'Без слова':esc(w),'gg-option',s.bad.includes(i))).join(''))
}
function unlock(s,a,c){
 const i=index(a,'q',s.answers.length);
 if(i<0||s.unlocked||s.bad.includes(i))return false;
 const r=bank(s,c);
 if(s.answers[i]!==r.a){
  s.bad.push(i);no(s,c.difficulty==='hard'?'Сверь форму с подлежащим и смыслом фразы.':r.hint);
  if(!s.missed&&s.q+3<s.deck.length&&!s.back.includes(s.deck[s.q])){
   s.back.push(s.deck[s.q]);s.deck.splice(s.q+3,0,s.deck[s.q])
  }
  s.missed=true;return false
 }
 s.unlocked=true;s.note=null;return true
}
function newCard(s,c){
 s.q++;s.missed=false;deal(s,c)
}
const actions=[
 ['play','plays','playing','football','играть в футбол','⚽'],
 ['write','writes','writing','a letter','писать письмо','✉️'],
 ['ride','rides','riding','a bike','кататься на велосипеде','🚲'],
 ['eat','eats','eating','an apple','есть яблоко','🍎'],
 ['wash','washes','washing','a cup','мыть чашку','☕'],
 ['draw','draws','drawing','a cat','рисовать кошку','🐱'],
 ['run','runs','running','to the park','бежать в парк','🌲'],
 ['make','makes','making','a cake','делать торт','🍰'],
 ['watch','watches','watching','a film','смотреть фильм','🎬'],
 ['fly','flies','flying','a kite','запускать воздушного змея','🪁'],
 ['swim','swims','swimming','in the pool','плавать в бассейне','🏊'],
 ['carry','carries','carrying','a bag','нести сумку','🎒'],
 ['dance','dances','dancing','on stage','танцевать на сцене','💃'],
 ['read','reads','reading','a book','читать книгу','📖'],
 ['feed','feeds','feeding','a rabbit','кормить кролика','🐇'],
 ['sing','sings','singing','a song','петь песню','🎤']
];
const people=[['I','am'],['You','are'],['Ben','is'],['Mia','is'],['He','is'],['She','is'],['We','are'],['They','are']];
const clause=(p,v,now)=>p[0]+' '+(now?p[1]+' '+v[2]:p[1]==='is'?v[1]:v[0])+' '+v[3]+(now?' now.':' every day.');
// Скрытый бонус всегда лежит на правильной доступной полосе.
// Выбираем его после хода, не изменяя последовательность случайных чисел.
function placePearl(s){
 const t=s.track[s.i],open=range(3).filter(i=>Math.abs(s.pos-i)<=1);
 const ok=open.filter(i=>t.lanes[i][2]===t.now);
 if(ok.length===open.length){
  const [decoy]=ok.splice(t.bonus%ok.length,1);
  t.lanes[decoy][2]=1-t.now
 }
 t.bonus=ok[t.bonus%ok.length]
}
// Под парусом. У каждой лодки есть путь даже из крайнего ряда.
mode('streams','Развилка времени','Веди лодку по фразам и собирай жемчуг на развилках.',19,null,
 (s,c)=>{
  s.pos=1;s.track=range(12).map((_,i)=>{
   const now=c.rnd(2),pattern=pick(c,[[1,0,1],[0,1,1],[1,1,0],[0,1,0]]),v=c.shuffle(range(actions.length)).slice(0,3);
   return {now,bonus:c.rnd(3),lanes:v.map((vi,l)=>[vi,c.rnd(people.length),pattern[l]?now:1-now])}
  });placePearl(s)
 },
 (s,c)=>{
  const t=s.track[Math.min(s.i,11)];
  return instructions(s,c,'Иди прямо или сместись на один ряд. Выбери нужное время с первой попытки. За верный ответ получишь очко, за спрятанную жемчужину ещё одно.')+
   label(t.now?'🟠 Сейчас':'🔵 Каждый день',Math.min(12,s.i+1)+' / 12')+
   '<div class="gg-stream">'+t.lanes.map(([vi,pi,now],l)=>{
    const sentence=clause(people[pi],actions[vi],now),text=c.difficulty==='hard'?sentence.replace(/ (?:every day|now)\.$/,'.'):sentence,off=Math.abs(s.pos-l)>1;
    return '<div class="gg-lane"><span>'+(s.pos===l?'⛵':'〰')+'</span>'+btn('s'+l,'<span>'+esc(text)+'</span>','',off)+say(text)+'</div>'
   }).join('')+'</div>'
 },
 (s,a,c)=>{
  const i=index(a,'s',3),t=s.track[s.i];if(i<0||Math.abs(i-s.pos)>1)return;
  const [v,p,now]=t.lanes[i];
  if(now!==t.now)return no(s,c.difficulty==='hard'?'Какое время требуется? Сравни формы глаголов.':t.now?'Ищи am, is или are и действие с -ing. Слово now значит сейчас.':'Ищи every day. Для he и she проверь окончание глагола.');
  s.pos=i;tell(s,(i===t.bonus&&!s.assisted?'🦪 Жемчужина! +1 к очку за фразу. ':'По курсу! ')+actions[v][4]+'.',clause(people[p],actions[v],now));
  round(s,c,12,'Лодка добралась до берега.',placePearl,i===t.bonus?2:1)
 });
// Серия пенальти. Зона удара скрыта от второго игрока до выбора вратаря.
mode('penalty','Серия пенальти','Собери фразу и пробей по воротам. Соперник попробует отбить мяч.',20,topics,
 (s,c)=>{quizStart(s,c);s.shot=-1;s.striker=0;s.last=null},
 (s,c)=>{
  const defending=s.shot>=0,waiting=s.unlocked&&!s.done;
  let board='<div class="gg-goal">'+['Слева','По центру','Справа'].map((t,i)=>{
   const icon=s.last?(s.last[0]===i?'⚽':'')+(s.last[1]===i?'🧤':''):(defending?'🧤':'⚽');
   return btn('z'+i,'<b>'+icon+'</b>'+t,'',!waiting)
  }).join('')+'</div>';
  return label('Удар '+Math.min(s.i+1,10)+' из 10',s.done?'Финал':defending?'Ход вратаря':'Ход нападающего')+
   instructions(s,c,defending?'Соперник выбрал угол. Куда прыгнет вратарь?':s.unlocked?'Нажми на часть ворот. За гол получишь ещё одно очко.':'Очко за верную фразу с первого раза. После исправления тоже можно пробить по воротам.')+
   (s.done?'':quizView(s,c))+board
 },
 (s,a,c)=>{
  if(!s.unlocked){if(unlock(s,a,c)){earn(s);s.last=null}return}
  const i=index(a,'z',3);if(i<0)return;
  if(s.shot<0){
   s.shot=i;
   if(c.duo){turn(s,c);return}
  }
  const goalie=c.duo?i:c.rnd(3),saved=s.shot===goalie;
  if(!saved)s.score[s.striker]++;else if(c.duo)s.score[s.turn]++;
  tell(s,saved?'Вратарь поймал мяч!':'Гол! Мяч в сетке!',complete(bank(s,c)));
  s.last=[s.shot,goalie];s.shot=-1;s.i++;
  s.striker=c.duo?1-s.striker:0;s.turn=s.striker;s.unlocked=false;
  if(s.i===10)end(s,'Серия из десяти ударов завершена.');else newCard(s,c)
 });
mode('express','Поезд вопросов','Прицепляйте по одному слову, чтобы поезд привёз целый вопрос.',20,
 ['simple','continuous','mixed','past','future','perfect','there','have','demonstratives','comparative','superlative'],
 (s,c)=>{deck(s,c,r=>r.type==='order'&&r.a.endsWith('?')&&r.a.split(' ').length<=10);s.deck=s.deck.slice(0,6);train(s,c)},
 (s,c)=>{
  const r=bank(s,c);
  return label('Станция '+(s.q+1)+' из '+s.deck.length,r.art||'')+
   instructions(s,c,'Нажимай на слова по порядку. '+(c.duo?'Соседнее слово добавит напарник. ':'')+'Очко за первый верный выбор без помощи. Последний вагон прицепится сам.')+
   '<p class="gg-ru">'+esc(r.q===r.a?r.ru:r.q)+'</p><div class="gg-train"><strong>🚂</strong>'+
    s.parts.map((w,i)=>'<span class="'+(i===s.picked.length?'gg-wait':'')+'">'+(i<s.picked.length?esc(w):i+1)+'</span>').join('')+'<b>?</b></div>'+
    row(s.tiles.map((w,i)=>btn('w'+i,esc(w),'gg-option',s.picked.includes(i))).join(''))+
    (s.done?'':row(btn('clue','Подсказка','gg-small')))
 },
 (s,a,c)=>{
  const r=bank(s,c);
  if(a==='clue')return no(s,r.hint);
  const x=index(a,'w',s.tiles.length);if(x<0||s.picked.includes(x))return;
  if(s.tiles[x]!==s.parts[s.picked.length]){
   const next=s.parts[s.picked.length];
   if(c.difficulty==='hard')return no(s,'Проверь порядок слов в вопросе. Верные вагоны остались.');
   return no(s,!s.picked.length?'С чего начинается вопрос? Найди слово с заглавной буквы.':
    /^(do|does|did|have|has|is|are|was|were|will)$/i.test(next)?'Здесь нужен глагол-помощник.':'Прочитай начало вопроса и выбери продолжение.')
  }
  s.note=null;s.picked.push(x);earn(s);turn(s,c);
  if(s.picked.length===s.parts.length-1)
   s.picked.push(s.tiles.findIndex((w,i)=>!s.picked.includes(i)));
  if(s.picked.length===s.parts.length){
   tell(s,'Поезд отправляется!',r.a);if(s.q+1===s.deck.length)end(s,'Поезд прошёл все станции.');else{s.q++;train(s,c)}
  }
 });
function train(s,c){
 s.parts=bank(s,c).a.slice(0,-1).split(' ');s.tiles=c.shuffle(s.parts);s.picked=[];
 if(s.tiles.join(' ')===s.parts.join(' '))s.tiles.push(s.tiles.shift())
}

// На дне каждой колонки лежат сыгранные фишки.
function four(cells,id){
 const x=id%6,y=Math.floor(id/6);
 for(const [dx,dy] of [[0,1],[1,0],[1,1],[1,-1]]){
  const line=[id];
  for(const sign of [-1,1])for(let n=1;n<4;n++){
   const a=x+dx*n*sign,b=y+dy*n*sign,z=b*6+a;
   if(a<0||a>=6||b<0||b>=5||cells[z]!==cells[id])break;
   line.push(z)
  }
  if(line.length>=4)return line
 }
 return []
}
function drop(s,j,p){
 let z=j;while(z<24&&!s.cells[z+6])z+=6;
 s.cells[z]=p;return z
}
function blockColumn(s,c){
 const open=range(6).filter(x=>!s.cells[x]);
 // Камень перекрывает ближайшую линию. Проверка не расходует ходы.
 const threats=open.filter(j=>{
  const peek={cells:s.cells.slice()};
  return four(peek.cells,drop(peek,j,1)).length>0
 });
 if(open.length)drop(s,pick(c,threats.length?threats:open),3)
}
mode('gravity','Четыре в ряд','Открой фишку и выбери колонку. Собери линию раньше соперника.',43,topics,
 (s,c)=>{quizStart(s,c);s.cells=range(30).map(()=>0);s.line=[]},
 (s,c)=>{
  return instructions(s,c,'За ответ с первого раза даётся очко. Собери четыре фишки в ряд или по диагонали. '+(c.duo?'За линию получишь три очка.':'Камень закрывает готовую линию. Подготовь два пути к победе.'))+
   label(s.done?'Финал':s.unlocked?'Выбери колонку':'Закончи фразу для хода',s.turn?'🟡 Жёлтые':'🔵 Голубые')+
   (s.done?'':quizView(s,c))+
   '<div class="gg-gravity">'+range(6).map(j=>btn('d'+j,'<small>↓ '+(j+1)+'</small>'+range(5).map(r=>{
    const i=6*r+j;return '<span class="gg-chip gg-chip'+s.cells[i]+(s.line.includes(i)?' gg-ring':'')+'">'+['','','','◆'][s.cells[i]]+'</span>'
   }).join(''),'gg-chute',!s.unlocked||!!s.cells[j])).join('')+'</div>'
 },
 (s,a,c)=>{
  if(!s.unlocked){unlock(s,a,c);return}
  const j=index(a,'d',6);if(j<0||s.cells[j])return;
  const z=drop(s,j,s.turn+1);s.line=four(s.cells,z);earn(s);s.unlocked=false;
  tell(s,'Фишка на месте!',complete(bank(s,c)));
  if(s.line.length){s.score[s.turn]+=3;end(s,'Есть линия из четырёх фишек!');return}
  if(!c.duo)blockColumn(s,c);
  if(s.cells.every(Boolean))end(s,'Поле заполнено.');else{turn(s,c);newCard(s,c)}
 });
function editStart(s,c){
 const r=bank(s,c);
 s.badword=s.valid[s.i]?r.a:pick(c,r.d);
 s.found=false;s.words=r.q.replace(/([.?!,])/g,' $1').split(' ');
 s.target=s.words.indexOf('___');s.words[s.target]=s.badword;
 s.rep=c.shuffle([r.a,...r.d].filter(x=>x!==s.badword))
}
mode('editor','Детектив ошибок','Найди опечатку, замени слово или отправь верную фразу в печать.',17,
 ['simple','continuous','be','past','perfect','future','have','there','number','comparative','superlative'],
 (s,c)=>{
  deck(s,c,r=>r.type==='choice'&&Array.isArray(r.d)&&r.d.length>=2&&/^(.* )?___[ .,?!]/.test(r.q)&&[r.a,...r.d].every(w=>/^[a-zA-Z]+$/.test(w)));
  s.valid=c.shuffle([true,true,true,false,false,false,false,false,false,false]);editStart(s,c)
 },
 (s,c)=>{
  const r=bank(s,c);
  return label('Выпуск '+Math.min(10,s.i+1)+' из 10',r.art||'')+
   instructions(s,c,'Сохрани героя и смысл. Нажми на неверное слово и замени его. Если ошибок нет, отправь фразу в печать.')+
   evidence(r,c)+'<div class="gg-paper"><p>'+esc(r.ru)+'</p>'+row(s.words.map((w,i)=>/^[.?!,]$/.test(w)?'<b>'+w+'</b>':btn('e'+i,esc(w),s.found&&s.target===i?'gg-ink':'',s.found)).join(''))+'</div>'+
   (s.done?'':s.found?row(s.rep.map((w,i)=>btn('r'+i,esc(w))).join('')):row(btn('print','В печать','gg-main')))
 },
 (s,a,c)=>{
  const r=bank(s,c);
  if(!s.found){
   if(a==='print'){if(!s.valid[s.i])return no(s,'В этой фразе есть ошибка. '+r.hint)}
   else{
    const j=index(a,'e',s.words.length);if(j<0||/^[.?!,]$/.test(s.words[j]))return;
    if(s.valid[s.i])return no(s,c.difficulty==='hard'?'Проверь фразу ещё раз.':'Это слово подходит. Ещё раз прочитай всю фразу.');
    if(j!==s.target)return no(s,c.difficulty==='hard'?'Проверь фразу ещё раз.':'Это слово оставь. '+r.hint);
    s.found=true;s.note=null;return
   }
  }else{
   const j=index(a,'r',s.rep.length);if(j<0)return;
   if(r.a!==s.rep[j])return no(s,r.hint);
   s.words[s.target]=r.a;s.found=false
  }
  tell(s,'Готово к печати!',complete(r));
  round(s,c,10,'Газета готова. Все десять фраз проверены.',(s,c)=>{s.q++;editStart(s,c)})
 });
const marks=[
 [0,'🌴','palm tree','пальма'],[3,'🦜','parrot','попугай'],[6,'⛺','tent','палатка'],[9,'🐢','turtle','черепаха'],
 [10,'🪨','rock','камень'],[14,'⛵','boat','лодка'],[17,'🌵','cactus','кактус'],[21,'🌺','flower','цветок'],[24,'🪵','log','бревно']
];
const directions=[[-5,'above','над'],[5,'below','под'],[-1,'to the left of','слева от'],[1,'to the right of','справа от']];
const near=(x,y,n=5)=>Math.abs(x%n-y%n)+Math.abs(Math.floor(x/n)-Math.floor(y/n))===1;
function clue(s){
 const [,m,d]=s.path[Math.min(s.i,s.path.length-1)];
 return ['The coin is just '+directions[d][1]+' the '+marks[m][2]+'.',directions[d][1]+' значит '+directions[d][2]+'. '+marks[m][2]+' • '+marks[m][3]+'.']
}
mode('island','Остров сокровищ','Находи монеты по карте. Ориентируйся по английским подсказкам.',32,null,
 (s,c)=>{
  const possible=[];
  for(let m=0;m<marks.length;m++)for(let d=0;d<4;d++){
   const idx=marks[m][0]+directions[d][0];
   if(idx>=0&&idx<25&&near(idx,marks[m][0])&&!marks.some(t=>t[0]===idx))possible.push([idx,m,d])
  }
  s.path=c.shuffle(possible).filter((t,i,all)=>all.findIndex(v=>v[0]===t[0])===i).slice(0,12);s.coins=[]
 },
 (s,c)=>instructions(s,c,'Нажми на соседнюю с ориентиром клетку. Сверху и снизу считай по вертикали. Диагонали не нужны.')+
  label('Монеты '+s.i+' / '+s.path.length)+prompt(clue(s)[0])+
  '<div class="gg-map">'+range(25).map(i=>{
   const m=marks.find(t=>t[0]===i);
   if(m)return '<span>'+m[1]+'<small>'+m[2]+'</small></span>';
   if(s.coins.includes(i))return '<span class="gg-coin">'+(s.done&&i===s.coins.at(-1)?'🏆':'🪙')+'</span>';
   return btn('x'+i,'<span class="gg-cellnum">'+(i+1)+'</span>')
  }).join('')+'</div>'+row(btn('clue','Подсказка','gg-small')),
 (s,a,c)=>{
  if(a==='clue')return no(s,clue(s)[1]);
  const x=index(a,'x',25);if(x<0||marks.some(m=>m[0]===x)||s.coins.includes(x))return;
  if(x!==s.path[s.i][0])return no(s,c.difficulty==='hard'?'Проверь ориентир и направление. Выбери соседнюю клетку.':clue(s)[1]);
  s.coins.push(x);tell(s,'Монета найдена!',clue(s)[0]);round(s,c,s.path.length,'Все монеты собраны. Остров исследован!')
 });
const items=[['🎒','a bag','рюкзак'],['🍎','an apple','яблоко'],['⚽','a ball','мяч'],['🪁','a kite','воздушный змей'],['📘','a book','книга'],['🌸','a flower','цветок'],['📷','a camera','фотоаппарат'],['🍌','a banana','банан']];
const beasts=[[0,'Лев'],[5,'Слон'],[6,'Мышь'],[7,'Гепард'],[10,'Черепаха'],[11,'Обезьяна'],[12,'Верблюд'],[48,'Лягушка']];
function lineup(s,c){
 s.props=c.shuffle(range(items.length)).slice(0,3);s.masks=c.shuffle(range(8));s.secret=pick(c,s.remaining);s.gone=[];s.cross=[]
}
function itemClue(s){
 const bit=Math.min(s.i%3,2),prop=items[s.props[bit]],has=!!(s.masks[s.secret]&(1<<bit));
 return [has,(s.i%2?'I have ':'It has ')+(has?'':'not ')+'got '+prop[1]+'.',prop[0]+' '+prop[1]+' • '+prop[2]+'. '+(has?'У героя это есть.':'У героя этого нет.')]
}
mode('suspects','Секретный зверь','Сверяй улики и исключай тех, кто не подходит под описание.',58,null,
 (s,c)=>{s.remaining=c.shuffle(range(8));lineup(s,c)},
 (s,c)=>{
  const t=itemClue(s);
  return label('Дело '+Math.min(4,Math.floor(s.i/3)+1)+' из 4',s.done?'Раскрыто':'Улика '+(s.i%3+1)+' / 3')+
   instructions(s,c,'I говорит сам зверь. It говорит о нём ведущий. Зачеркни всех, кто НЕ подходит. Нажми ещё раз, чтобы вернуть карточку. Останется один зверь.')+
   (s.done?'':prompt(t[1]))+
   '<div class="gg-animals">'+beasts.map(([p,n],j)=>btn('v'+j,c.pic(p)+'<b>'+n+'</b><span>'+s.props.map((u,k)=>s.masks[j]&(1<<k)?items[u][0]:'').join('')+(s.masks[j]?'':'Пусто')+'</span>',s.cross.includes(j)?'gg-cross':s.gone.includes(j)?'gg-gone':'',s.gone.includes(j))).join('')+'</div>'+
   (s.done?'':row(btn('clue','Подсказка','gg-small')+btn('test','Проверить','gg-main',!s.cross.length)))
 },
 (s,a,c)=>{
  const [yes,line,hint]=itemClue(s),v=index(a,'v',8);
  if(a==='clue')return no(s,hint);
  if(v>=0&&!s.gone.includes(v)){s.cross=s.cross.includes(v)?s.cross.filter(q=>q!==v):[...s.cross,v];s.note=null;return}
  if(a!=='test'||!s.cross.length)return;
  const out=range(8).filter(j=>!s.gone.includes(j)&&!!(s.masks[j]&(1<<(s.i%3)))!==yes);
  if(s.cross.some(x=>!out.includes(x)))return no(s,'Верни того, кто подходит. '+hint);
  if(s.cross.length!==out.length)return no(s,'Ещё кто-то не подходит. '+hint);
  s.gone.push(...out);s.cross=[];tell(s,s.i%3===2?'Тайный герой найден! '+beasts[s.secret][1]+'.':'Круг поиска стал меньше!',line);
  round(s,c,12,'Вы нашли четырёх секретных зверей.',(s,c)=>{if(s.i%3===0){s.remaining=s.remaining.filter(t=>t!==s.secret);lineup(s,c)}})
 });

// Все предлагаемые слова существуют. Целую фразу показываем только после проверки.
function tune(s,c){
 const v=actions[s.verbs[s.i]],p=people[s.subjects[s.i]],now=s.now[s.i];
 s.target=[now?p[1]:'',now?v[2]:p[1]==='is'?v[1]:v[0],now?'now':'every day'];
 s.dials=[['','am','is','are'],v.slice(0,3),['now','every day']];
 s.at=[-1,-1,-1]
}
function spell(v,now){
 if(now){
  if(v[0]==='run'||v[0]==='swim')return 'Перед -ing последняя согласная удваивается.';
  if(v[0].endsWith('e'))return 'Перед -ing убери немую e.';
  return 'Для действия сейчас нужна форма с -ing.'
 }
 if(v[1].endsWith('ies'))return 'После согласной y меняется на ies.';
 if(v[1]===v[0]+'es')return 'После -sh и -ch здесь добавляем -es.';
 return 'Проверь, нужен ли глаголу суффикс -s.'
}
mode('workshop','Мастерская глаголов','Подбери помощника, форму глагола и время действия.',16,['mixed','simple','continuous'],
 (s,c)=>{
  s.verbs=c.shuffle(range(actions.length)).slice(0,12);
  s.subjects=c.shuffle([0,1,2,2,3,3,4,5,6,7,4,5]);
  s.now=c.topic==='mixed'?c.shuffle(range(12).map(i=>i%2)):range(12).map(()=>Number(c.topic==='continuous'));tune(s,c)
 },
 (s,c)=>{
  const k=Math.min(s.i,11),v=actions[s.verbs[k]],p=people[s.subjects[k]],values=s.dials.map((d,i)=>d[s.at[i]]);
  return label(v[5]+' '+v[0]+' • '+v[4],k+1+' / 12')+
   instructions(s,c,(s.now[k]?'Прямо сейчас. ':'Каждый день. ')+'Настрой три барабана. Выбери ∅, если помощник не нужен. Очко за первую попытку без подсказки.')+
   '<div class="gg-model">'+esc(p[0])+' <mark>1</mark> <mark>2</mark> '+esc(v[3])+' <mark>3</mark>.</div>'+
   '<div class="gg-dials">'+values.map((value,i)=>'<div><small>'+['1 · Помощник','2 · Глагол','3 · Когда'][i]+'</small>'+btn('u'+i,'▲<span class="gg-sr">Назад, барабан '+(i+1)+'</span>')+'<b style="overflow-wrap:anywhere;font-size:clamp(14px,3vw,21px)">'+esc(value===undefined?'?':value||'∅')+'</b>'+btn('d'+i,'▼<span class="gg-sr">Вперёд, барабан '+(i+1)+'</span>')+'</div>').join('')+'</div>'+
   row(btn('test','Проверить','gg-main',s.at.includes(-1))+btn('clue','Подсказка','gg-small'))
 },
 (s,a,c)=>{
  const up=index(a,'u',3),down=index(a,'d',3);
  if(up>=0||down>=0){
   const j=Math.max(up,down),n=s.dials[j].length;
   s.at[j]=s.at[j]<0?(up>=0?n-1:0):(s.at[j]+(up>=0?n-1:1))%n;
   s.note=null;return
  }
  if(!['clue','test'].includes(a)||a==='test'&&s.at.includes(-1))return;
  const p=people[s.subjects[s.i]],v=actions[s.verbs[s.i]],now=s.now[s.i],bad=s.dials.findIndex((d,i)=>d[s.at[i]]!==s.target[i]);
  if(bad>=0)return no(s,[
   now?'Сейчас. Проверь форму be для '+p[0]+'.':'В утверждении о привычке отдельный помощник не нужен.',
   now||p[1]==='is'?spell(v,now):'Для '+p[0]+' в этом предложении нужна начальная форма.',
   'Сверь слова времени с заданием над фразой.'
  ][bad]);
  if(a==='clue')return no(s,'Всё готово. Нажми на проверку.');
  tell(s,'Получилось!',clause(p,v,now));round(s,c,12,'Готовы двенадцать фраз!',tune)
 });
const runners=[['Leo',0],['Ben',4],['Mia',3],['Pip',48],['Tom',11],['Rex',5]];
const trials=[
 ['faster','slower','fastest','быстрее','медленнее','самый быстрый'],
 ['taller','shorter','tallest','выше','ниже','самый высокий'],
 ['older','younger','oldest','старше','младше','самый старший'],
 ['stronger','weaker','strongest','сильнее','слабее','самый сильный']
];
function rankRound(s,c){
 s.rank=c.shuffle(range(runners.length)).slice(0,3);s.pool=c.shuffle(s.rank);s.slots=[];
 const t=trials[s.tests[s.i]],n=s.rank.map(i=>runners[i][0]);
 s.clues=c.shuffle([0,1].map(k=>c.rnd(2)?n[k]+' is '+t[0]+' than '+n[k+1]+'.':n[k+1]+' is '+t[1]+' than '+n[k]+'.'))
}
mode('podium','Звери на пьедестале','Сопоставь две улики, чтобы расставить героев по местам.',7,null,
 (s,c)=>{s.tests=c.shuffle([0,1,2,3,0,1,2,3]);rankRound(s,c)},
 (s,c)=>{
  const t=trials[s.tests[Math.min(7,s.i)]];
  return label('Первое место • '+t[5],Math.min(8,s.i+1)+' / 8')+
   instructions(s,c,'Прочитай две фразы. Нажми на героев от первого места до третьего. Нажми на занятую ступеньку, чтобы снять героя.')+
   s.clues.map(x=>prompt(x)).join('')+
   '<div class="gg-rank">'+[1,0,2].map(n=>{
    const f=runners[s.slots[n]];
    return btn('undo'+n,(f?c.pic(f[1])+f[0]:'<span>?</span>')+'<b>'+(n+1)+'</b>','gg-rank'+n,!f)
   }).join('')+'</div>'+
   row(s.pool.map((p,i)=>btn('pick'+i,c.pic(runners[p][1])+runners[p][0],'gg-face',s.slots.includes(p))).join(''))+
   row(btn('clue','Подсказка','gg-small')+btn('test','Проверить','gg-main',s.slots.length<3))
 },
 (s,a,c)=>{
  const t=trials[s.tests[s.i]],undo=index(a,'undo',s.slots.length),p=index(a,'pick',3);
  if(a==='clue')return no(s,t[0]+' • '+t[3]+', '+t[1]+' • '+t[4]+'. Первым идёт '+t[5]+'.');
  if(undo>=0){s.slots.splice(undo,1);s.note=null;return}
  if(p>=0&&!s.slots.includes(s.pool[p])){s.slots.push(s.pool[p]);s.note=null;return}
  if(a!=='test'||s.slots.length!==3)return;
  const wrong=s.rank.findIndex((v,i)=>v!==s.slots[i]);
  if(wrong!==-1){s.slots.length=wrong;return no(s,'Сравни ещё раз. '+t[0]+' значит '+t[3]+', '+t[1]+' значит '+t[4]+'.')}
  tell(s,'Победитель найден!',runners[s.rank[0]][0]+' is the '+t[2]+'.');round(s,c,8,'Награды вручены!',rankRound)
 });
// Соединённые одинаковые клетки захватываются разом.
const sets={simple:['do','does',"don't","doesn't"],continuous:['am','is','are'],be:['am','is','are'],time:['in','on','at'],have:['has','have','got'],demonstratives:['this','that','these','those'],articles:['a','an','the','∅']};
const touching=(s,j)=>!s.taken[j]&&s.taken.some((v,i)=>v&&near(i,j));
function shore(s,c){
 const frontier=range(25).filter(i=>touching(s,i)),token=s.tiles[pick(c,frontier)];
 const options=c.bank[c.topic].map((r,i)=>r.type==='choice'&&r.a===token?i:-1).filter(i=>i>=0);
 const fresh=options.filter(i=>!s.seen.includes(i));s.id=pick(c,fresh.length?fresh:options);s.seen.push(s.id)
}
mode('lagoon','Лагуна','Расширяй лагуну. Соедини одинаковые клетки и забери всю цепочку.',23,Object.keys(sets),
 (s,c)=>{
  const all=sets[c.topic];s.tiles=c.shuffle(range(25).map(i=>all[i%all.length]));
  s.taken=range(25).map(i=>i===12?3:0);s.seen=[];shore(s,c)
 },
 (s,c)=>{
  const r=c.bank[c.topic][s.id],colors=sets[c.topic];
  return instructions(s,c,'Вставь слово с берега. Выбери клетку в яркой рамке. Соседи с тем же словом тоже станут твоими. Углы не считаются.')+
   label('Открыто '+s.taken.filter(Boolean).length+' / 25')+
   (s.done?'':evidence(r,c)+'<div class="gg-ru">'+esc(r.ru)+'</div>'+prompt(r.q))+
   '<div class="gg-lake">'+s.tiles.map((t,i)=>{
    const held=s.taken[i],open=touching(s,i);
    return btn('l'+i,held?['','●','◆','🏝️'][held]:esc(t),'gg-lake'+(held?'taken'+held:colors.indexOf(t))+(open?' gg-shore':''),!open)
   }).join('')+'</div>'
 },
 (s,a,c)=>{
  const j=index(a,'l',25);if(j<0||!touching(s,j))return;
  const r=c.bank[c.topic][s.id];if(s.tiles[j]!==r.a)return no(s,r.hint);
  const chain=[j];s.taken[j]=s.turn+1;
  for(const z of chain)for(let l=0;l<25;l++)if(near(z,l)&&!s.taken[l]&&s.tiles[l]===r.a){s.taken[l]=s.turn+1;chain.push(l)}
  earn(s,chain.length);tell(s,'Клеток в цепочке • '+chain.length+'.',complete(r));turn(s,c);
  if(s.taken.every(Boolean))end(s,'Лагуна заполнена!');else shore(s,c)
 });
const studio=[
 ['Mia','she',[16,'reads a book','reading a book','читает книгу'],[17,'draws','drawing','рисует'],[18,'eats a sandwich','eating a sandwich','ест бутерброд'],[19,'rides a bike','riding a bike','катается на велосипеде']],
 ['Ben','he',[20,'plays football','playing football','играет в футбол'],[21,'drinks water','drinking water','пьёт воду'],[22,'plays the guitar','playing the guitar','играет на гитаре'],[23,'swims','swimming','плавает']],
 ['Leo','he',[24,'sleeps','sleeping','спит'],[25,'runs','running','бежит'],[26,'jumps','jumping','прыгает'],[27,'brushes his teeth','brushing his teeth','чистит зубы']],
 ['Pip','he',[28,'dances','dancing','танцует'],[29,'sings','singing','поёт'],[30,'flies a kite','flying a kite','запускает воздушного змея'],[31,'cooks soup','cooking soup','варит суп']]
];
function reel(s,c){
 const a=studio[s.reels[s.i]];s.frames=c.shuffle([2,3,4,5]);s.target=c.shuffle([2,3,4,5]).slice(0,2);s.film=[];
 // Во второй истории героя оба действия не должны повторять предыдущую пару.
 const previous=s.takes[s.reels[s.i]];
 if(previous && previous[0]===s.target[0] && previous[1]===s.target[1])
  s.target[1]=s.frames.find(v=>!previous.includes(v));
 s.takes[s.reels[s.i]]=s.target.slice();
 const [x,y]=s.target;
 s.script=c.rnd(2)?a[0]+' usually '+a[x][1]+', but now '+a[1]+' is '+a[y][2]+'.':a[0]+' is '+a[y][2]+' now, but '+a[1]+' usually '+a[x][1]+'.'
}
mode('studio','Фотостудия','Сними два кадра одной истории. Что герой делает обычно и что сейчас?',62,null,
 (s,c)=>{
  s.takes=[];s.reels=[...c.shuffle(range(4)),...c.shuffle(range(4))];
  if(s.reels[3]===s.reels[4])[s.reels[4],s.reels[5]]=[s.reels[5],s.reels[4]];
  reel(s,c)
 },
 (s,c)=>{
  const line=studio[s.reels[Math.min(s.i,7)]];
  return label('Съёмка '+Math.min(s.i+1,8)+' из 8')+
   instructions(s,c,'Подбери два кадра. Сначала покажи привычку, затем действие сейчас. В тексте они могут поменяться местами.')+
   prompt(s.script)+
   '<div class="gg-film">'+['Обычно','Сейчас'].map((l,i)=>'<div class="'+(s.film.length===i?'gg-focus':'')+'">'+(s.film[i]?c.pic(line[s.film[i]][0]):'<span>?</span>')+l+'</div>').join('')+'</div>'+
   '<div class="gg-reel">'+s.frames.map((v,i)=>btn('f'+i,c.pic(line[v][0])+'<b>'+(i+1)+'</b>','',s.film.includes(v))).join('')+'</div>'
 },
 (s,a,c)=>{
  const i=index(a,'f',4);if(i<0||s.film.includes(s.frames[i]))return;
  const n=s.film.length,t=s.target[n],line=studio[s.reels[s.i]];
  if(s.frames[i]!==t)return no(s,c.difficulty==='hard'?'Сопоставь время и действие в нужной части фразы.':(n?'Сейчас • now. ':'Обычно • usually. ')+line[t][n+1]+' • '+line[t][3]+'.');
  s.film.push(t);s.note=null;earn(s);turn(s,c);
  if(s.film.length===2){tell(s,'Оба кадра на месте!',s.script);s.i++;if(s.i===8)end(s,'Восемь историй готовы!');else{turn(s,c);reel(s,c)}}
 });
const bars=range(49).filter(i=>(i%7+Math.floor(i/7))%2===1);
const spaces=range(49).filter(i=>i%7%2&&Math.floor(i/7)%2);
mode('constellations','Созвездия','Соединяй звёзды. Замкни квадрат и получи ещё один ход.',30,topics,
 (s,c)=>{quizStart(s,c);s.lines=range(49).map(()=>0)},
 (s,c)=>instructions(s,c,'За ответ с первого раза получишь очко. Соедини звёзды одной чертой. Последняя сторона квадрата даёт очко и ещё один ход.')+
  label(s.done?'Финал':s.unlocked?'Поставь черту':'Открой ход','Квадраты '+spaces.filter(i=>s.lines[i]).length+' / 9')+
  (s.done?'':quizView(s,c))+
  '<div class="gg-sky">'+range(49).map(i=>{
   const player=s.lines[i];
   if(bars.includes(i))return btn('b'+i,'<span></span><span class="gg-sr">'+(i%7%2?'Горизонталь':'Вертикаль')+' • ряд '+(Math.floor(i/14)+1)+', столбец '+(Math.floor(i%7/2)+1)+'</span>','gg-bar '+(i%7%2?'gg-h':'gg-v')+' gg-p'+player,!!player||!s.unlocked);
   if(spaces.includes(i))return '<span class="gg-box gg-p'+player+'">'+['','●','◆'][player]+'</span>';
   return '<span class="gg-star">✦</span>'
  }).join('')+'</div>',
 (s,a,c)=>{
  if(!s.unlocked){unlock(s,a,c);return}
  const i=index(a,'b',49);if(!bars.includes(i)||s.lines[i])return;
  s.lines[i]=s.turn+1;let gain=0;
  for(const j of spaces)if(!s.lines[j]&&[-1,1,-7,7].every(d=>s.lines[j+d])){gain++;s.lines[j]=s.turn+1}
  earn(s);s.score[s.turn]+=gain;tell(s,gain?'Квадратов замкнуто • '+gain+'.':'Звёзды соединены.',complete(bank(s,c)));
  s.unlocked=false;
  if(spaces.every(j=>s.lines[j]))end(s,'Все девять созвездий готовы!');
  else{if(!gain)turn(s,c);newCard(s,c)}
 });
})();

