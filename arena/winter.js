(()=>{
'use strict';
const all=frost.map((_,i)=>i),name=i=>frost[i][0],list=(c,n)=>c.shuffle(all).slice(0,n);
const icon=(i,story=false)=>'<span class="icicle" aria-hidden="true" style="--sprite:url(../winter/'+(story?'story':'snow')+'.webp);--sx:'+i%4*100/3+'%;--sy:'+Math.floor(i/4)*100/3+'%"></span>';
const btn=(a,t,cl='',attrs='')=>'<button class="'+cl+'" data-a="'+a+'" '+attrs+'>'+t+'</button>';
const say=t=>'<button class="hearSnow" data-say="'+t+'">▶ Послушать</button>';
const progress=s=>'<div class="snowTrack" aria-label="Прогресс">'+s.rounds.map((_,j)=>'<i class="'+(j<s.n?s.results[j]?'right':'miss':j===s.n?'now':'')+'"></i>').join('')+'</div>';
function common(rounds){return {turn:0,score:[0,0],n:0,done:false,rounds,feedback:'',results:[],used:false,review:[]}}
function challenge(c,rounds,id,n=4){return c.shuffle([id,...c.shuffle(rounds.filter(x=>x!==id)).slice(0,n-1)])}
function step(s,c){s.feedback='';s.used=false;s.n++;if(c.duo)s.turn=1-s.turn}
function finish(s,c,ok,text,review,points=1){
 s.results.push(ok&&(!s.melt||s.melt===0));s.feedback=(ok?'✓ Верно! ':'Посмотри ещё раз. ')+text;
 s.score[s.turn]+=ok?points:0;
 if(!ok||s.melt>0)s.review.push(review);
 if(s.n===s.rounds.length-1){
 s.done=true;s.n++;
 const score=s.score[0]+s.score[1],a=s.score[0],b=s.score[1];
 s.result=(c.duo?(a===b?'Ничья!':a>b?'Победил ученик!':'Победил учитель!'):s.results.every(Boolean)?'Все ответы верны!':s.results.some(Boolean)?'Разберём трудные вопросы.':'Попробуем с подсказками.')+' С первого раза без помощи · '+s.results.filter(Boolean).length+' из '+s.n+'.'
 }
}
const result=s=>'<div class="frostNote" role="status"><h2>'+s.feedback+'</h2>'+(s.done?(s.review.length?'<p>Повтори ещё раз</p>'+s.review.map(x=>'<div class="frostLine">'+x+'</div>').join(''):'<p>Все ответы верны с первой попытки!</p>'):btn('next','Дальше →','primary'))+'</div>';
const title=(s,h,desc)=>progress(s)+'<h2>'+h+'</h2><p>'+desc+'</p>';
const frame=x=>'<div class="frostGame">'+x+'</div>';
const review=i=>icon(i)+'<b>'+name(i)+'</b> · '+frost[i][1]+' '+say(name(i));
game({id:'snowlotto',group:'winter',name:'Снежное лото',desc:'Слушай английские слова и закрывай льдинки. Собери всё поле.',
 make(c){let grid=list(c,12);return {...common(c.shuffle(grid)),grid,found:[],show:false}},
 view(s){
  if(s.done)return frame(result(s));
  let i=s.rounds[s.n];
  return frame(progress(s)+'<div class="frostPair"><div class="frostGrid">'+s.grid.map(j=>s.found.includes(j)?'<span class="solved">'+icon(j)+'<b>✓</b></span>':btn('p'+j,icon(j),'snowSquare','aria-label="'+frost[j][1]+'"')).join('')+'</div><div class="lottoSide"><h2>Что прозвучало?</h2><p>Послушай слово и найди картинку.</p>'+say(name(i))+(s.show?'<h2>'+name(i)+'</h2><p>Тренируем чтение. За эту карточку очко не начисляется.</p>':btn('show','Показать слово · с помощью'))+'<p role="status">'+(s.feedback||'Закрыто '+s.n+' из 12')+'</p></div></div>')
 },
 act(s,a,c){if(a==='show'){s.show=true;s.used=true;return}
  let j=+a.slice(1),i=s.rounds[s.n];
  if(i!==j){s.used=true;s.feedback='Это '+name(j)+'. Выбери другую картинку.';s.show=true;s.used=true;return}
  s.found.push(i);finish(s,c,!s.used,name(i)+' · '+frost[i][1],review(i));
  if(!s.done){step(s,c);s.feedback='✓ '+name(i)+' · '+frost[i][1];s.show=false}
 }
});
game({id:'sack',group:'winter',name:'Что пропало?',desc:'Запомни подарки. Один исчезнет из мешка. Назови его по-английски.',
 make(c){return {...common(list(c,8).map((id,j)=>{let board=challenge(c,all,id,4+Math.floor(j/3));return {id,board,opts:challenge(c,all.filter(j=>!board.includes(j)||j===id),id)}})),hidden:false}},
 view(s){
  if(s.feedback)return frame(result(s));
  const {id,board,opts}=s.rounds[s.n];
  return frame(title(s,s.hidden?'Чего не хватает?':'Запомни все картинки',s.hidden?'Выбери пропавшее слово.':'Нажми на предмет, чтобы услышать его название.')+'<div class="frostSeries">'+board.map(j=>s.hidden?(id===j?'<span class="missing">?</span>':icon(j)):'<button data-say="'+name(j)+'">'+icon(j)+name(j)+'</button>').join('')+'</div>'+(s.hidden?'<div class="frostAnswers">'+opts.map(j=>btn('p'+j,name(j))).join('')+'</div>':btn('hide','Я запомнил!','primary')))
 },
 act(s,a,c){if(a==='next'){s.hidden=false;return step(s,c)}
  if(a==='hide'){s.hidden=true;return}
  const i=s.rounds[s.n].id;
  finish(s,c,+a.slice(1)===i,icon(i)+name(i)+' · '+frost[i][1]+say(name(i)),review(i))
 }
});
game({id:'frost',group:'winter',name:'Ледяное окно',desc:'Разгадай загадку. Каждая подсказка открывает часть картинки и снимает одно очко. После третьей можно продолжить тренировку без очков.',
 make(c){return {...common(list(c,8).map(id=>({id,opts:challenge(c,all,id),ice:c.shuffle(Array.from({length:9},(_,i)=>i))}))),melt:0}},
 view(s){
  if(s.feedback)return frame(result(s));
  const {id,opts,ice}=s.rounds[s.n];
  return frame(progress(s)+'<div class="frostPair"><div class="frostWindow">'+icon(id)+'<div>'+ice.map((j)=>'<span class="'+(j<s.melt?'melt':'')+'">✧</span>').join('')+'</div></div><div><h2 lang="en">'+frost[id][2]+'</h2><p>'+say(frost[id][2])+'</p><div class="frostAnswers">'+opts.map(j=>btn('p'+j,name(j))).join('')+'</div><p>'+(s.melt<9?btn('hint','Растопить льдинку'):'Всё окно открыто!')+'<br>За ответ · '+(3-Math.min(s.melt,3))+' из 3</p></div></div>')
 },
 act(s,a,c){if(a==='next'){s.melt=0;return step(s,c)}if(a==='hint'){s.melt++;return}
  const i=s.rounds[s.n].id;
  finish(s,c,+a.slice(1)===i,icon(i)+name(i)+' · '+frost[i][1]+say(name(i)),review(i),3-Math.min(s.melt,3))
 }
});
const bridges=[
[
 [1,'Mia ___ a letter now.','is writing','write','writes','Now говорит о том, что происходит сейчас. С Mia ставим is и writing.'],
 [2,'Look! Ben ___ a present.','is carrying','carry','are carrying','Ben можно заменить на he. Сейчас он несёт подарок.'],
 [8,'Mia ___ skating now.','is','am','are','Mia = she. Перед skating нужно is.'],
 [9,'Ben is ___ a snowman.','making','makes','make','После is для действия сейчас нужна форма с -ing.'],
 [10,'Leo ___ a red scarf.','has got','have got','are','Leo = he. У него есть шарф, поэтому has got.'],
 [11,'The monkey ___ in the tree.','is','are','am','Одна обезьянка, поэтому is.'],
 [3,'The sleigh ___ red.','is','are','am','Сани по-английски могут быть одним предметом. A sleigh = it.'],
 [15,'The fireworks ___ beautiful!','are','is','am','Fireworks во множественном числе. С ними ставим are.']
],[
 [0,'There ___ a red postbox here.','is','are','am','Один почтовый ящик. Говорим there is.'],
 [5,'There ___ three stockings above the fire.','are','is','am','Три носка. Для нескольких предметов нужно there are.'],
 [6,'The red present is ___ the tree.','under','on top of','above','Коробка под ветками. Под предметом будет under.'],
 [7,'The star is ___ the tree.','on top of','under','behind','Звезда на самой верхушке. Говорим on top of.'],
 [4,'There ___ snow on the roof.','is','are','am','Snow обозначает снег как вещество. С ним ставим is.'],
 [13,'Look! There is ___ clock on the tower.','a','an','two','Clock начинается с согласного звука. Перед ним ставим a.'],
 [14,'There ___ lots of lights on the tree.','are','is','am','Lights во множественном числе. Выбери are.'],
 [3,'The reindeer is ___ the sleigh.','in front of','inside','under','Олень тянет сани и находится впереди.']
],[
 [1,'Mia ___ a letter every December.','writes','write','writing','Каждый декабрь. В Present Simple с she добавляем -s.'],
 [8,'___ Mia skate every winter?','Does','Do','Is','Вопрос о привычке. С Mia используем does, затем skate.'],
 [2,'Ben usually ___ the presents.','carries','carry','carrying','Usually указывает на привычку. С he меняем carry на carries.'],
 [9,'Ben does not ___ a snowman every day.','make','makes','making','После does not глагол идёт без окончания.'],
 [10,'Leo usually ___ hot chocolate in winter.','drinks','drink','drinking','Речь о привычке. Leo = he, значит drinks.'],
 [11,'Look! The monkey ___ a red ball on the tree.','is putting','put','are putting','Одна обезьянка действует сейчас. Выбери is putting.'],
 [14,'We ___ the tree every year.','decorate','decorates','decorating','Повторяется каждый год. С we окончание -s не нужно.'],
 [15,'___ you watch the fireworks every year?','Do','Does','Are','Вопрос о привычке. Перед you нужен глагол do.']
]];
game({id:'icebridge',group:'winter',name:'Мост к ёлке',desc:'Выбери прочную льдинку в каждом ряду. На другом берегу зажгутся огни.',
 make(c){return common(bridges.flatMap(block=>c.shuffle(block).slice(0,4).map(q=>({q,opts:c.shuffle(q.slice(2,5))}))))},
 view(s){
  if(s.feedback)return frame(progress(s)+(s.done&&s.results.every(Boolean)?'<div class="wonFrost">'+icon(15,true)+'</div>':'')+result(s));
  const {q,opts}=s.rounds[s.n];
  return frame(progress(s)+'<div class="frostPair"><div>'+icon(q[0],true)+'</div><div><p>Переход '+(1+s.n)+' из 12 · Выбери льдинку</p><h2 lang="en">'+q[1]+'</h2><div class="icySteps">'+opts.map((t,i)=>btn('p'+i,t)).join('')+'</div></div></div>')
 },
 act(s,a,c){if(a==='next')return step(s,c);
 const {q,opts}=s.rounds[s.n],phrase=q[1].replace('___',q[2]);
 finish(s,c,opts[+a.slice(1)]===q[2],'<br>'+phrase+say(phrase)+'<small>'+q[5]+'</small>',phrase+' '+say(phrase))
 }
});
})();
