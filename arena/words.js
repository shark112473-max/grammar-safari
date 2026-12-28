(()=>{
'use strict';
// Each picture number is a cell on one of the shared safari sheets.
const words={},groups=[];
[
 'lion|лев|0,mouse|мышь|6,frog|лягушка|48,camel|верблюд|12,monkey|обезьяна|11,elephant|слон|5,fox|лиса|62,cheetah|гепард|7,tortoise|сухопутная черепаха|10',
 'bag|рюкзак|46,umbrella|зонт|44,kite|воздушный змей|30,chair|стул|37,book|книга|16,ball|мяч|32,jeep|джип|8,drum|барабан|55,guitar|гитара|22',
 'read|читать|16,draw|рисовать|17,eat|есть|18,ride|ехать верхом или на велосипеде|19,drink|пить|21,run|бегать|25,jump|прыгать|26,sleep|спать|24,dance|танцевать|28,sing|петь|29,cook|готовить еду|31,wash|мыть|52,swim|плавать|23',
 'happy|радостный|0,sad|грустный|1,tired|уставший|2,fast|быстрый|7,blue|синий|9,red|красный|8,wet|мокрый|48,dry|сухой|49,dirty|грязный|50,clean|чистый|51,hot|жаркий|12,cold|холодный|13,apple|яблоко|40,orange|апельсин|42'
].forEach(row=>groups.push(row.split(',').map(data=>{
 const [key,ru,id]=data.split('|'),w=key.toUpperCase();
 words[w]={ru,img:+id};return w
})));
const all=Object.keys(words),short=all.filter(w=>w.length<=5),abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const seq=n=>Array.from({length:n},(_,i)=>i),chars=s=>Array.from(s),unique=s=>[...new Set(s)];
const take=(c,list,n)=>c.shuffle(list).slice(0,n),ru=w=>words[w].ru,pic=(c,w)=>c.pic(words[w].img);
const play=(word,label='Слушать',index=null)=>'<button type="button" class="wx-say" data-say="'+word.toLowerCase()+'" '+(index===null?'':'data-cross-voice="'+index+'" ')+'aria-label="Послушать '+(index===null?word:'слово '+(index+1)+' · '+ru(word))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14"/></svg>'+label+'</button>';
const btn=(a,html,cl='',off=false,label='')=>'<button type="button" data-a="'+a+'" class="wx-btn '+cl+'"'+(off?' disabled':'')+(label?' aria-label="'+label+'"':'')+'>'+html+'</button>';
const field=(n,body,cl='')=>'<div class="wx-grid '+cl+'" style="--wx-n:'+n+'">'+body+'</div>';
const page=(s,help,body)=>'<div class="wx-root"><p class="wx-help">'+help+'</p>'+body+'<div class="wx-msg '+(s.bad?'wx-err':'')+'" role="status">'+(s.msg||'')+'</div></div>';
const duo=(a,b)=>'<div class="wx-duo"><div>'+a+'</div><div class="wx-side">'+b+'</div></div>';
const card=(c,w,meta='',sound=true)=>'<div class="wx-card">'+pic(c,w)+'<div>'+meta+'<b>'+ru(w)+'</b>'+(sound?play(w):'')+'</div></div>';
const tag=t=>'<small class="wx-tag">'+t+'</small>';
const strip=(str,hi=-1)=>'<div class="wx-strip">'+chars(str).map((l,i)=>'<span class="'+(hi===i?'wx-focus':l==='_'?'':'wx-have')+'">'+(l==='_'?'·':l)+'</span>').join('')+'</div>';
const keys=(letters,prefix='k',used='')=>'<div class="wx-keys">'+chars(letters).map(l=>btn(prefix+l,l,'wx-key',used.includes(l))).join('')+'</div>';
function choose(a,prefix,list){
 if(typeof a!=='string'||!a.startsWith(prefix)||!/^(0|[1-9]\d*)$/.test(a.slice(prefix.length)))return -1;
 const i=+a.slice(prefix.length);
 return i<list.length?i:-1
}
function model(extra){return Object.assign({turn:0,score:[0,0],done:false,msg:'',bad:false},extra)}
function note(s,text,bad=false){s.msg=text;s.bad=bad}
function swap(s,c){s.turn=c.duo?1-s.turn:0}
function fail(s,c,text){note(s,text,true);swap(s,c)}
function win(s,c,text,n=1){s.score[s.turn]+=n;note(s,text);swap(s,c)}
function finish(s,result){s.done=true;s.result=result}
function mode(id,name,desc,art,make,view,act){
 game({id,name,desc,art,group:'words',make,view,act(s,a,c){if(!s.done&&typeof a==='string')act(s,a,c)}})
}
function tray(c,w){
 const letters=unique(w);
 return c.shuffle(letters.concat(take(c,chars(abc).filter(l=>!w.includes(l)),c.difficulty==="easy"?0:c.difficulty==="hard"?7:3)))
}
// Across and down share actual cells. Side words are separated by an empty column.
function crossword(c){
 const centres=c.shuffle(short.filter(w=>w.length===5)),pool=short.filter(w=>w.length>=3);
 for(const w of centres){
  const target=c.practiceWord;
  if(target&&![0,2,4].some(x=>target.includes(w[x])))continue;
  const used=[w],paths=[];
  for(const x of [0,2,4]){
   const choices=pool.filter(t=>!used.includes(t)&&t.includes(w[x]));
   if(!choices.length)break;
   const t=target&&choices.includes(target)?target:take(c,choices,1)[0],y=-t.indexOf(w[x]);
   paths.push({x,y,w:t});used.push(t)
  }
  if(paths.length!==3)continue;
  const top=Math.min(...paths.map(p=>p.y));
  paths.unshift({x:0,y:0,w});
  const cells={};
  paths.forEach((p,i)=>{
   p.cells=chars(p.w).map((l,j)=>{
    const key=(p.y-top)*5+p.x+j*(i?5:1);
    cells[key]=l;return key
   });
   p.bank=tray(c,p.w)
  });
  return model({paths,cells,len:5*(1+Math.floor(Math.max(...Object.keys(cells).map(Number))/5)),fill:{},selected:target?paths.findIndex(p=>p.w===target):0})
 }
}
const missing=(s,p)=>p.cells.find(n=>!s.fill[n]);
mode('crossword','Кроссворд','Открой общие буквы слов по рисункам и подсказкам.',17,crossword,(s,c)=>{
 const p=s.paths[s.selected],next=missing(s,p);
 const board=field(5,seq(s.len).map(n=>{
  if(!s.cells[n])return '<i></i>';
  const labels=s.paths.flatMap((t,j)=>t.cells[0]===n?[j+1]:[]);
  return btn('z'+n,(labels.length?'<sup>'+labels.join('/')+'</sup>':'')+(s.fill[n]||''),'wx-cell '+(next===n?'wx-focus':s.fill[n]?'wx-have':p.cells.includes(n)?'wx-active':''),s.done,'Клетка '+(n+1)+(s.fill[n]?' '+s.fill[n]:''))
 }).join(''),'wx-cross');
 const clues='<div class="wx-list">'+s.paths.map((t,i)=>'<div class="wx-spoken-clue">'+btn('w'+i,(i+1)+(i?' ↓ ':' → ')+ru(t.w)+(missing(s,t)==null?' ✓':''),i===s.selected?'wx-focus':'',missing(s,t)==null)+play(t.w,'',i)+'</div>').join('')+'</div>';
 const side=clues+card(c,p.w,tag('Слово '+(s.selected+1)+(p.helped?' · с подсказкой':'')))+(s.done?'':keys(p.bank)+btn('tip','Открыть букву · без балла за слово','wx-link'));
 return page(s,'Нажми на перевод или клетку, чтобы услышать слово. Введи букву в золотую клетку. На пересечении нажми ещё раз для смены слова.',duo(board,side))
},(s,a,c)=>{
 const z=choose(a,'z',{length:s.len}),w=choose(a,'w',s.paths);
 if(z>=0||w>=0){
  const group=s.paths.map((p,i)=>i).filter(i=>missing(s,s.paths[i])!=null&&(w===i||s.paths[i].cells.includes(z)));
  if(!group.length)return;
  // The first tap on a crossing keeps the selected direction. A second tap switches.
  s.selected=group.includes(s.selected)&&z>=0&&s.crossTap!==z?s.selected:group[(group.indexOf(s.selected)+1)%group.length];
  s.crossTap=z>=0?z:null;note(s,'');return
 }
 s.crossTap=null;
 const p=s.paths[s.selected],pos=missing(s,p);
 if(a==='tip'){
  p.helped=true;
  // No bonus if the revealed letter also supplies the last empty cell of another entry.
  const second=s.paths.find(t=>t!==p&&missing(s,t)===pos&&t.cells.every(k=>k===pos||s.fill[k]));
  if(second)second.helped=true;
  note(s,'Нужна буква '+s.cells[pos]+'. '+(second?'За оба слова':'За это слово')+' без балла.');return
 }
 if(!/^k[A-Z]$/.test(a)||!p.bank.includes(a[1]))return;
 if(a[1]!==s.cells[pos]){fail(s,c,'В этой клетке другая буква. Послушай слово.');return}
 const open=s.paths.filter(t=>missing(s,t)!=null);
 s.fill[pos]=a[1];
 const completed=open.filter(t=>missing(s,t)==null);
 if(!completed.length){note(s,'Верно. Ищи следующую букву.');return}
 win(s,c,completed.map(t=>t.w+' · '+ru(t.w)+(t.helped?' · с подсказкой':'')).join(' / '),completed.filter(t=>!t.helped).length);
 const fresh=s.paths.findIndex(t=>missing(s,t)!=null);
 if(fresh<0)finish(s,'Все пересечения совпали! '+s.paths.map(t=>t.w).join(' · ')+(s.paths.some(t=>t.helped)?'. Без подсказки · '+s.paths.filter(t=>!t.helped).length+' из '+s.paths.length:''));
 else if(missing(s,p)==null)s.selected=fresh
});
function balloon(misses){
 return '<svg class="wx-sky" viewBox="0 0 310 300" role="img" aria-label="Запас высоты '+(6-misses)+' из 6"><defs><linearGradient id="wx-air" x2="0" y2="1"><stop stop-color="#2598ba"/><stop offset="1" stop-color="#f8efc3"/></linearGradient></defs><rect width="310" height="300" fill="url(#wx-air)"/><g fill="#f3fffe" opacity=".8"><path d="M22 75q-10-19 10-19 14-35 42-9 24-1 26 17Q99 75 82 75Z"/><path d="M215 133q-4-10 11-12 9-27 28-11 20-10 29 22z"/></g><circle cx="238" cy="45" r="25" fill="#ffda78"/><path fill="#559584" d="M0 209 83 145l53 60 49-41 91 56 34-32v112H0Z"/><path fill="#12555b" d="M0 207q61-7 130 58L247 191l63 12v97H0Z"/><path fill="#6ba35c" d="M0 248q100 26 143 7 125-45 167-27v72H0Z"/><path fill="#f9ce79" d="m0 275 310-20v45H0Z"/><ellipse cx="145" cy="280" rx="38" ry="6" fill="#ab8547"/><g style="transform:translate(145px,'+(13+misses*23)+'px)"><path d="M-25 76l16 35h18l16-35M-9 77l5 38h8l6-40" fill="none" stroke="#483425" stroke-width="2"/><path d="M-18 91C-76 35-41 0 0 0S76 35 18 91Z" fill="#bc382f"/><path d="M-11 91C-48 38-25 0 0 0S48 38 11 91Z" fill="#ffdd77"/><path d="M-4 91Q-16 0 0 0T4 91Z" fill="#ef593c"/><path d="M-14 109h28l-3 17h-22Z" fill="#af632c" stroke="#63391f" stroke-width="2"/><path d="M-15 110h30" stroke="#ffcf77" stroke-width="5"/></g>'+seq(6).map(i=>'<rect x="14" y="'+(205-29*i)+'" width="12" height="21" rx="4" fill="'+(i<6-misses?'#fffbd7':'#195767')+'"/>').join('')+'</svg>'
}
mode('hangman','Виселица. Спаси шар','Угадай слово до того, как шар потеряет высоту.',59,c=>model({list:take(c,short.filter(w=>w.length>=4),4),i:0,used:'',miss:0,rescued:0,over:false}),(s,c)=>{
 const w=s.list[s.i],mask=chars(w).map(l=>s.over||s.used.includes(l)?l:'_').join('');
 const panel=card(c,w,tag('Полёт '+(s.i+1)+' из 4'))+strip(mask)+tag('Запас высоты '+(6-s.miss)+' из 6')+(s.over?(s.done?'':btn('next','Следующий полёт','wx-focus')):keys(abc,'k',s.used));
 return page(s,'Нажми букву. Все её копии откроются. За промах шар опустится на одну отметку. У тебя шесть попыток.',duo(balloon(s.miss),panel))
},(s,a,c)=>{
 if(s.over){
  if(a!=='next'||s.i>=3)return;
  s.i++;s.used='';s.miss=0;s.over=false;note(s,'');return
 }
 const w=s.list[s.i];
 if(!/^k[A-Z]$/.test(a)||s.used.includes(a[1]))return;
 const ch=a[1];s.used+=ch;
 if(w.includes(ch))win(s,c,'Есть буква '+ch+'!');
 else{s.miss++;fail(s,c,'Буквы '+ch+' здесь нет. Посмотри на картинку.')}
 const saved=chars(w).every(l=>s.used.includes(l));
 if(saved||s.miss===6){
  s.over=true;if(saved)s.rescued++;
  note(s,(saved?'Полёт спасён! ':'Шар мягко сел. ')+w+' · '+ru(w),!saved);
  if(s.i===3)finish(s,'Успешных полётов '+s.rescued+' из 4. '+w+' · '+ru(w))
 }
});
function searchMake(c){
 const set=take(c,short,6),blank=Array(64).fill(''),spots=[];
 // Non-overlapping lanes guarantee room for every word, including repeats.
 const rows=take(c,seq(8),3),cols=take(c,[5,6,7],3);
 set.forEach((w,i)=>{
  const base=i<3?8*rows[i]+c.rnd(6-w.length):cols[i-3]+8*c.rnd(9-w.length);
  spots.push(base);chars(w).forEach((l,j)=>blank[base+(i<3?1:8)*j]=l)
 });
 return model({set,spots,grid:blank.map(l=>l||abc[c.rnd(26)]),found:[],marks:[],start:-1,clue:-1})
}
mode('wordsearch','Поиск слов','Ищи слова в зарослях букв по горизонтали и вертикали.',4,searchMake,(s,c)=>{
 const panel=s.set.map((w,i)=>'<div class="wx-find '+(s.found.includes(w)?'wx-picked':'')+'">'+play(w,w)+'<span>'+ru(w)+'</span>'+(s.found.includes(w)?'✓':btn('h'+i,'?','wx-dot',false,'Где начинается '+w+'?'))+'</div>').join('');
 const grid=field(8,s.grid.map((l,i)=>btn('p'+i,l,'wx-cell '+(i===s.start?'wx-focus':i===s.clue?'wx-hint':s.marks.includes(i)?'wx-have':''),s.done)).join(''));
 return page(s,'Нажми первую и последнюю буквы слова. Читай вправо или вниз. Кнопка ? покажет начало.',duo(grid,panel))
},(s,a,c)=>{
 const i=choose(a,'p',s.grid),h=choose(a,'h',s.set);
 if(h>=0&&!s.found.includes(s.set[h])){s.clue=s.spots[h];s.start=-1;note(s,'Ищи выделенную клетку.');return}
 if(i<0)return;
 if(s.start<0||i===s.start){s.start=s.start<0?i:-1;note(s,s.start<0?'':'Теперь нажми последнюю букву.');return}
 const j=s.start;s.start=-1;s.clue=-1;
 const step=i%8===j%8?8:Math.floor(i/8)===Math.floor(j/8)?1:0;
 if(!step){note(s,'Выбери один ряд или один столбик.',true);return}
 const path=seq(1+Math.abs(i-j)/step).map(k=>Math.min(i,j)+k*step);
 const w=path.map(k=>s.grid[k]).join('');
 if(s.found.includes(w)){note(s,'Это слово уже найдено.');return}
 if(!s.set.includes(w)){fail(s,c,'Прочитай буквы подряд. Попробуй другое начало.');return}
 s.found.push(w);s.marks=unique([...s.marks,...path]);win(s,c,w+' · '+ru(w));
 if(s.found.length===s.set.length)finish(s,'Все слова найдены. '+s.set.join(' · '))
});
const symbols=['●','★','◆','▲','☀','♥','✿','☂','☾','♣','✚','☁','✦','⬟','✈','⚑'];
function cipherRound(c){
 const list=take(c,short,3),letters=unique(list.join('')),code=take(c,symbols,letters.length);
 return {list,letters,code,order:c.shuffle(seq(letters.length)),tray:c.shuffle(letters),known:[],pick:0}
}
mode('cipher','Тайный шифр','Найди ключ к знакам и раскрой сразу несколько слов.',53,c=>model({i:0,...cipherRound(c)}),(s,c)=>{
 const decoded=s.known.length===s.letters.length;
 const clues=s.order.map(k=>'<span class="'+(s.known.includes(k)?'wx-dim':'')+'">'+s.code[k]+' <b>'+s.letters[k]+'</b></span>').join('');
 const code=s.list.map(w=>'<div class="wx-code">'+pic(c,w)+'<div>'+tag(ru(w))+'<div>'+chars(w).map(l=>{
  const k=s.letters.indexOf(l),unlocked=s.known.includes(k);
  return btn('z'+k,unlocked?l:s.code[k],unlocked?'wx-have':k===s.pick?'wx-focus':'',unlocked)
 }).join('')+'</div></div>'+play(w,'')+'</div>').join('');
 return page(s,'Выбери знак в сообщении. Найди его в ключе и нажми букву. Она откроется во всех словах.',duo(code,tag('Ключ · сообщение '+(s.i+1)+' из 3')+'<div class="wx-codekey">'+clues+'</div>'+(decoded?(s.done?'':btn('next','Новое сообщение','wx-focus')):keys(s.tray,'k',s.known.map(k=>s.letters[k])))))
},(s,a,c)=>{
 if(s.known.length===s.letters.length){
  if(a==='next'){Object.assign(s,cipherRound(c));s.i++;note(s,'')}return
 }
 const i=choose(a,'z',s.letters);
 if(i>=0&&!s.known.includes(i)){s.pick=i;note(s,'');return}
 if(!/^k[A-Z]$/.test(a)||!s.letters.includes(a[1])||s.known.includes(s.letters.indexOf(a[1])))return;
 if(a[1]!==s.letters[s.pick]){fail(s,c,'Сверь знак '+s.code[s.pick]+' с ключом справа или внизу.');return}
 s.known.push(s.pick);s.pick=s.letters.findIndex((_,j)=>!s.known.includes(j));win(s,c,'Буква '+a[1]+' на месте.');
 if(s.pick===-1){
  note(s,'Расшифровано! '+s.list.join(' · '));
  if(s.i===2)finish(s,'Все сообщения прочитаны. '+s.list.join(' · '))
 }
});
function near(u,v){
 return (Math.abs(u-v)===1&&Math.floor(u/7)===Math.floor(v/7))||Math.abs(u-v)===7
}
function newMaze(c,w){
 const rooms=[0,2,4,6,14,16,18,20,28,30,32,34,42,44,46,48];
 const trails={0:[0]},stack=[0],open=[0];
 while(stack.length){
  const n=stack[stack.length-1];
  const options=rooms.filter(m=>!trails[m]&&Math.abs(m%7-n%7)+Math.abs(Math.floor(m/7)-Math.floor(n/7))===2);
  if(!options.length){stack.pop();continue}
  const next=options[c.rnd(options.length)],bridge=(n+next)/2;
  trails[next]=trails[n].concat(bridge,next);open.push(bridge,next);stack.push(next)
 }
 const candidates=Object.values(trails).filter(t=>t.length>=w.length*2+1&&t.length<=w.length*2+7);
 const path=candidates[c.rnd(candidates.length)],markers={};
 chars(w).forEach((l,i)=>{markers[path[2*Math.floor((i+1)*(path.length-1)/2/w.length)]]=l});
 return {open,markers,order:path.filter(n=>markers[n]),pos:0,walked:[0],text:'',tip:-1}
}
function mazeTip(s){
 const target=s.order[s.text.length];
 const q=[[s.pos]],seen=[s.pos];
 while(q.length){
  const path=q.shift(),u=path[path.length-1];if(u===target)return path[1];
  s.open.filter(v=>near(v,u)&&!seen.includes(v)).forEach(v=>{seen.push(v);q.push([...path,v])})
 }
 return -1
}
mode('maze','Лабиринт','Проложи маршрут и собери слово по пути.',11,c=>{
 const list=take(c,short.filter(w=>w.length>=4),3);
 return model({list,i:0,...newMaze(c,list[0])})
},(s,c)=>{
 const w=s.list[s.i],over=w===s.text;
 const cells=seq(49).map(n=>{
  if(!s.open.includes(n))return '<i class="wx-wall"></i>';
  const move=near(n,s.pos)&&!over;
  const cl=n===s.pos?'wx-focus':n===s.tip?'wx-hint':move?'wx-walk':s.walked.includes(n)?'wx-visited':'';
  return btn('p'+n,n===s.pos?'◆':s.markers[n]||(move?'•':''),'wx-cell '+cl,!move,'Клетка '+(n+1)+' '+(s.markers[n]||''))
 }).join('');
 const panel=card(c,w,tag('Путь '+(s.i+1)+' из 3'))+strip(s.text+'_'.repeat(w.length-s.text.length))+(over?(s.done?'':btn('next','Следующий лабиринт','wx-focus')):btn('tip','Показать шаг','wx-link'));
 return page(s,'Ты на золотом ромбе. Нажимай соседние светлые клетки. Собирай буквы по пути. Из тупика можно вернуться.',duo(field(7,cells,'wx-maze'),panel))
},(s,a,c)=>{
 const w=s.list[s.i];
 if(s.text===w){
  if(a==='next'){s.i++;Object.assign(s,newMaze(c,s.list[s.i]));note(s,'')}return
 }
 if(a==='tip'){s.tip=mazeTip(s);note(s,'Сделай шаг к клетке с обводкой.');return}
 const n=choose(a,'p',{length:49});
 if(!s.open.includes(n)||!near(s.pos,n))return;
 s.pos=n;s.tip=-1;if(!s.walked.includes(n))s.walked.push(n);
 if(!s.markers[n]){note(s,s.open.filter(v=>near(v,n)).length===1?'Тупик. Сделай шаг назад.':'');return}
 s.text+=s.markers[n];delete s.markers[n];win(s,c,'Собрано '+s.text);
 if(s.text===w){note(s,w+' · '+ru(w));if(s.i===2)finish(s,'Все пути пройдены! '+s.list.join(' · '))}
});
function memoryRound(c){
 const set=take(c,[...groups[0],...groups[1].filter(w=>['BAG','UMBRELLA','BALL','JEEP','DRUM'].includes(w)),'APPLE','ORANGE'],6);
 return {set,deck:c.shuffle(seq(12)),face:[],found:[]}
}
mode('memory','Фотопары','Запомни расположение картинок и слов под закрытыми картами.',62,c=>model({i:0,...memoryRound(c)}),(s,c)=>{
 const tiles=s.deck.map((v,i)=>{
  const w=s.set[v%6],hit=s.found.includes(w),up=hit||s.face.includes(i);
  return btn('m'+i,up?(v<6?pic(c,w):'<span>'+w.toLowerCase()+'</span>'):'<b>'+(i+1)+'</b>','wx-memory '+(up?'wx-up':'')+(hit?' wx-hit':''),up||s.face.length===2,up?(v<6?ru(w):w):'Открыть карту '+(i+1))
 }).join('');
 return page(s,'Открой две карты. Найди картинку и английское слово. Запоминай, где лежат карты.',field(4,tiles,'wx-deck')+'<div class="wx-line">'+tag('Альбом '+(s.i+1)+' из 2 · пар '+s.found.length+' из 6')+(s.face.length===2?btn('hide','Закрыть карты','wx-focus'):s.found.length===6&&!s.done?btn('next','Новый альбом','wx-focus'):'')+(s.voice?play(s.voice,s.voice):'')+'</div>')
},(s,a,c)=>{
 if(s.found.length===6){if(a==='next'){s.i++;Object.assign(s,memoryRound(c));s.voice='';note(s,'')}return}
 if(s.face.length===2){if(a==='hide'){s.face=[];s.voice='';note(s,'')}return}
 const n=choose(a,'m',s.deck);if(n<0||s.face.includes(n)||s.found.includes(s.set[s.deck[n]%6]))return;
 s.face.push(n);s.voice=s.deck[n]>=6?s.set[s.deck[n]%6]:'';
 if(s.face.length===1){note(s,'Открой вторую карту.');return}
 const [x,y]=s.face.map(i=>s.set[s.deck[i]%6]);
 if(x!==y){fail(s,c,'Разные карты. Запомни их места и закрой.');return}
 s.face=[];s.found.push(x);s.voice=x;win(s,c,x+' · '+ru(x));
 if(s.found.length===6&&s.i===1)finish(s,'Оба альбома собраны!')
});
const fixtures=['LION','MOUSE','FROG','CAMEL','MONKEY','ELEPHANT','FOX','CHEETAH','BAG','UMBRELLA','BALL','JEEP','APPLE','ORANGE'];
const lastNode=(s,i)=>s.cycle[(i+1)%s.cycle.length];
mode('domino','Домино','Присоединяй картинки и слова к любому концу цепочки.',34,c=>model({cycle:take(c,fixtures,10),rack:c.shuffle(seq(9).map(i=>i+1)),chain:[0],help:false}),(s,c)=>{
 const left=s.cycle[s.chain[0]],right=lastNode(s,s.chain[s.chain.length-1]);
 const endpoints='<div class="wx-ends"><div>'+tag('Слева')+pic(c,left)+(s.help?play(left,left.toLowerCase()):'')+'</div><div class="wx-joined">'+s.chain.length+' / 10<div>'+s.chain.map(()=>'<i></i>').join('')+'</div></div><div>'+tag('Справа')+play(right,right.toLowerCase())+(s.help?ru(right):'')+'</div></div>';
 const tiles=s.rack.map(i=>btn('d'+i,pic(c,s.cycle[i])+'<span>'+lastNode(s,i).toLowerCase()+'</span>','wx-bone',false,ru(s.cycle[i])+' и '+lastNode(s,i))).join('');
 return page(s,'Нажми костяшку. Её слово должно подойти к картинке слева или её картинка к слову справа. Замкни цепочку!',endpoints+field(3,tiles,'wx-rack')+(s.done?'':btn('tip','Подсказка к краям','wx-link')))
},(s,a,c)=>{
 if(a==='tip'){s.help=!s.help;return}
 const i=choose(a,'d',s.cycle);
 if(!s.rack.includes(i))return;
 const left=s.cycle[s.chain[0]],right=lastNode(s,s.chain[s.chain.length-1]);
 let joined;
 if(s.cycle[i]===right){s.chain.push(i);joined=right}
 else if(lastNode(s,i)===left){s.chain.unshift(i);joined=left}
 else{fail(s,c,'Оба края не подходят. Проверь картинку и слово на концах.');return}
 s.rack.splice(s.rack.indexOf(i),1);s.help=false;win(s,c,joined+' · '+ru(joined));
 if(!s.rack.length)finish(s,'Круг замкнулся! Все костяшки на месте.')
});
const wagons=['Животные','Предметы','Действия'];
function cargo(c){return {list:c.shuffle(groups.slice(0,3).flatMap(g=>take(c,g,3))),loaded:[[],[],[]],pick:-1,help:false}}
// The three live orders are independent. Choose which queue to advance.
const deliveries=[
 ['UMBRELLA','Open me in the rain.','Раскрой меня под дождём.'],
 ['BOOK','Read my pages.','Прочитай мои страницы.'],
 ['CHAIR','Sit on me at your desk.','Сядь на меня за партой.'],
 ['KITE','Fly me on a string.','Запусти меня на верёвочке.'],
 ['GUITAR','I have six strings.','У меня шесть струн.'],
 ['DRUM','Play me with two sticks.','Играй на мне двумя палочками.'],
 ['BALL','Kick me into the goal.','Забей меня в ворота.'],
 ['BAG','Put your books in me.','Положи в меня учебники.'],
 ['ELEPHANT','My nose is very long.','У меня очень длинный нос.'],
 ['FROG','I jump and say ribbit.','Я прыгаю и квакаю.'],
 ['LION','I have a mane and I roar.','У меня есть грива, и я рычу.'],
 ['CAMEL','I have a hump on my back.','У меня на спине горб.'],
 ['MOUSE','I am small and I squeak.','Я маленькая и пищу.'],
 ['TORTOISE','I carry my house on my back.','Я ношу свой дом на спине.'],
 ['MONKEY','I swing from tree to tree.','Я раскачиваюсь на ветках деревьев.']
];
function dispatch(c){
 const orders=take(c,deliveries,9);
 return {orders,list:c.shuffle(orders.map(o=>o[0])),loaded:[[],[],[]],pick:-1,help:false}
}
mode('sort','Грузовой поезд','Разложи груз по темам, затем расшифруй заказы трёх станций.',46,c=>model({i:0,...cargo(c)}),(s,c)=>{
 const w=s.list[s.pick],loaded=s.loaded.flat();
 const stations=['A','B','C'];
 const orders=s.orders?'<div class="wx-orders">'+stations.map((letter,j)=>{
  const left=s.loaded[j].length<3,order=s.orders[j*3+s.loaded[j].length];
  return '<div><b>'+letter+'</b>'+(left?'<span lang="en">'+order[1]+(s.help||c.difficulty==='easy'?'<small lang="ru">'+order[2]+'</small>':'')+'</span>'+play(order[1],''):'Вагон полон ✓')+'</div>'
 }).join('')+'</div>':'';
 const train=(s.orders?stations:wagons).map((t,i)=>btn('v'+i,'<b>'+t+'</b><span>'+s.loaded[i].map(w=>'<small>'+w.toLowerCase()+'</small>').join('')+'</span><i></i><i></i>','wx-wagon wx-v'+i,!w||s.loaded[i].length===3)).join('');
 const crates=s.list.map((t,i)=>loaded.includes(t)?'<div class="wx-unpacked">✓</div>':btn('p'+i,t.toLowerCase(),'wx-crate '+(s.pick===i?'wx-focus':''))).join('');
 const inspect=w?'<div class="wx-line">'+play(w,w.toLowerCase())+(s.help?pic(c,w)+ru(w):btn('tip','Посмотреть картинку','wx-link'))+'</div>':'';
 return page(s,s.orders?'Найди слово по описанию, нажми на него и выбери вагон с той же буквой, что и у заказа. Начни с любого заказа.':'Нажми слово и выбери для него вагон. Можно послушать слово и заглянуть в ящик.',tag('Рейс '+(s.i+1)+' из 2')+orders+field(3,train,'wx-train')+field(3,crates,'wx-crates')+inspect+(loaded.length===9&&!s.done?btn('next','Следующий рейс','wx-focus'):''))
},(s,a,c)=>{
 if(s.loaded.flat().length===9){
  if(a==='next'){s.i++;Object.assign(s,c.legacy?cargo(c):dispatch(c));note(s,'')}return
 }
 const i=choose(a,'p',s.list);
 if(i>=0&&!s.loaded.flat().includes(s.list[i])){s.pick=i;s.help=false;note(s,'Теперь нажми на вагон.');return}
 if(s.pick<0)return;
 if(a==='tip'){s.help=true;return}
 const j=choose(a,'v',wagons),w=s.list[s.pick];if(j<0||s.loaded[j].length===3)return;
 if(s.orders&&s.orders[j*3+s.loaded[j].length][0]!==w){
  s.help=c.difficulty!=='hard';s.pick=-1;
  fail(s,c,'Для этого заказа '+w.toLowerCase()+' не подходит. Проверь другие описания или отложи ящик.');return
 }
 if(!s.orders&&!groups[j].includes(w)){s.help=true;fail(s,c,w+' · '+ru(w)+'. Выбери другой вагон.');return}
 s.loaded[j].push(w);s.pick=-1;s.help=false;win(s,c,w+' · '+ru(w));
 if(s.loaded.flat().length===9&&s.i===1)finish(s,'Все ящики загружены. Поезд отправляется!')
});
function scrambled(c,w){
 let mix=c.shuffle(chars(w));
 if(mix.join('')===w)mix.push(mix.shift());
 return {mix,pick:-1,tip:-1}
}
mode('anagram','Перепутанные буквы','Меняй буквы местами, чтобы починить вывески.',1,c=>{
 const list=[...take(c,short.filter(w=>w.length<=4),2),...take(c,all.filter(w=>w.length===5),2),...take(c,all.filter(w=>w.length>=6&&w.length<=8),2)];
 return model({list,i:0,...scrambled(c,list[0])})
},(s,c)=>{
 const w=s.list[s.i],ready=s.mix.join('')===w;
 const row=s.mix.map((l,i)=>btn('x'+i,l,l===w[i]?'wx-have':s.pick===i?'wx-focus':i===s.tip?'wx-hint':'',l===w[i])).join('');
 return page(s,'Нажми две буквы, чтобы поменять их местами. Поставь хотя бы одну на своё место. Зелёные буквы уже верны.',duo('<div class="wx-poster">'+pic(c,w)+'</div>',tag('Вывеска '+(s.i+1)+' из 6')+'<b class="wx-label">'+ru(w)+'</b>'+play(w)+field(w.length,row,'wx-sign')+(ready?(s.done?'':btn('next','Другая вывеска','wx-focus')):btn('tip','Где начать?','wx-link'))))
},(s,a,c)=>{
 const w=s.list[s.i];
 if(s.mix.join('')===w){if(a==='next'){s.i++;Object.assign(s,scrambled(c,s.list[s.i]));note(s,'')}return}
 if(a==='tip'){s.pick=-1;s.tip=s.mix.findIndex((l,i)=>l!==w[i]);note(s,'В клетке с обводкой нужна буква '+w[s.tip]+'.');return}
 const n=choose(a,'x',s.mix);if(n<0||s.mix[n]===w[n])return;
 if(s.pick===n||s.pick<0){s.pick=s.pick===n?-1:n;note(s,s.pick<0?'':'Выбери вторую букву.');return}
 const j=s.pick;s.pick=-1;s.tip=-1;
 const fixed=Number(s.mix[n]===w[j])+Number(s.mix[j]===w[n]);
 if(!fixed){fail(s,c,'Обе буквы оказались не на месте. Попробуй другую пару.');return}
 [s.mix[n],s.mix[j]]=[s.mix[j],s.mix[n]];win(s,c,'На месте ещё '+fixed+'.',fixed);
 if(s.mix.join('')===w){note(s,w+' · '+ru(w));if(s.i===s.list.length-1)finish(s,'Вывески готовы! '+s.list.join(' · '))}
});
const ladders=[
 'cat кот|hat шляпа|hot горячий|dot точка|dog собака|log бревно|leg нога',
 'sun солнце|fun веселье|run бегать|rug коврик|bug жучок|bag сумка|bat летучая мышь',
 'pig свинья|big большой|bag сумка|bat летучая мышь|cat кот|car автомобиль|far далеко',
 'ten десять|pen ручка|pet питомец|jet реактивный самолёт|wet мокрый|net сетка|nut орех',
 'fox лиса|box коробка|boy мальчик|toy игрушка|top верхушка|hop прыгать на одной ноге|hot горячий'
].map(line=>line.split('|').map(p=>[p.slice(0,3).toUpperCase(),p.slice(4)]));
mode('ladder','Лестница слов','Замени одну букву и поднимись на ступеньку выше.',26,c=>{
 const path=take(c,ladders,1)[0].slice();if(c.rnd(2))path.reverse();
 return model({path,i:0,pick:-1,banks:path.map(p=>tray(c,p[0]))})
},(s,c)=>{
 const [old]=s.path[s.i],next=s.path[s.i+1];
 const tower='<div class="wx-stairs">'+s.path.map(([w,t],i)=>'<div class="'+(i===s.i?'wx-current':i<s.i?'wx-past':'')+'" style="--wx-step:'+i+'"><small>'+(i+1)+'</small>'+(i<=s.i?play(w,w):'<b>· · ·</b>')+'<span>'+(i<=s.i+1?t:'')+'</span></div>').reverse().join('')+'</div>';
 const panel=next?tag('Следующая ступень')+'<b class="wx-label">'+next[1]+'</b>'+play(next[0])+field(3,chars(old).map((l,i)=>btn('p'+i,l,i===s.pick?'wx-focus':'')).join(''),'wx-rung')+(s.pick>=0?keys(s.banks[s.i+1],'k',old[s.pick]):'')+btn('tip','Подсказка','wx-link'):tag('Вершина!')+strip(old);
 return page(s,'В каждом слове меняется только одна буква. Нажми её, затем выбери замену. Дойди до вершины.',duo(tower,panel))
},(s,a,c)=>{
 const [old]=s.path[s.i],[next,meaning]=s.path[s.i+1],pos=chars(old).findIndex((l,i)=>l!==next[i]);
 if(a==='tip'){s.pick=pos;note(s,'Замени букву '+old[pos]+'. Новое слово начинается с '+next[0]+'.');return}
 const n=choose(a,'p',old);
 if(n>=0){s.pick=n;note(s,'Какой буквой заменим '+old[n]+'?');return}
 if(s.pick<0||!/^k[A-Z]$/.test(a)||!s.banks[s.i+1].includes(a[1])||old[s.pick]===a[1])return;
 if(s.pick!==pos||next[pos]!==a[1]){fail(s,c,s.pick===pos?'Место выбрано верно. Послушай новое слово.':'Эта буква остаётся на месте. Выбери другую.');s.pick=-1;return}
 s.pick=-1;s.i++;win(s,c,next+' · '+meaning);
 if(s.i===s.path.length-1)finish(s,'Вершина! '+s.path.map(p=>p[0]).join(' → '))
});
})();

