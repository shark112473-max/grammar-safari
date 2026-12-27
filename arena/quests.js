(()=>{
'use strict';
const words=[
 ['lion','лев',0],['elephant','слон',5],['mouse','мышь',6],['cheetah','гепард',7],['jeep','джип',8],['tortoise','черепаха',10],['monkey','обезьяна',11],['camel','верблюд',12],['frog','лягушка',48],['fox','лиса',62],
 ['apple','яблоко',40],['orange','апельсин',42],['umbrella','зонт',44],['backpack','рюкзак',46],['ball','мяч',33],['duck','утка',37],['bike','велосипед',19],['book','книга',16],['sandwich','сэндвич',18],['water','вода',21],['guitar','гитара',22],['kite','воздушный змей',30],['soup','суп',31],['drum','барабан',55],['balloon','шарик',59],['scooter','самокат',60],['banana','банан',61],['camera','фотоаппарат',62],['plane','самолёт',63],['box','ящик',32],['flower','цветок',56],['chair','стул',36],
 ['happy','радостный',64],['sad','грустный',1],['tired','уставший',70],['hot','жарко',12],['cold','холодно',13],['hungry','голодный',14],['thirsty','хочется пить',15],['wet','мокрый',48],['dry','сухой',49],['dirty','грязный',50],['clean','чистый',51],
 ['read','читать',16],['draw','рисовать',17],['eat','есть',18],['ride','кататься',19],['play','играть',20],['drink','пить',21],['swim','плавать',23],['sleep','спать',24],['run','бегать',25],['jump','прыгать',26],['dance','танцевать',28],['sing','петь',29],['cook','готовить еду',31],['wash','мыть',52],['throw','бросать',63],['red','красный',8],['blue','синий',9]
];
const pos=i=>'ABCDE'[i%5]+(Math.floor(i/5)+1);
const all=Array.from({length:25},(_,i)=>i);
function fleet(c){
 let boats=[],cells=new Set;
 for(const n of [3,2,2,1]){
 const options=[];
 for(const a of all)for(const d of [1,5]){
 const seq=Array.from({length:n},(_,i)=>a+i*d);
 if(seq[n-1]>24||(d===1&&(a%5+n)>5)||seq.some(k=>cells.has(k)))continue;
 if(seq.some(k=>[...cells].some(o=>Math.abs(k%5-o%5)+Math.abs(Math.floor(k/5)-Math.floor(o/5))===1)))continue;
 options.push(seq);
 }
 if(!options.length)return fleet(c);
 const b=options[c.rnd(options.length)];boats.push(b);b.forEach(i=>cells.add(i));
 }return boats;
}
function strike(s,p,i){
 s.shots[p].push(i);
 const boat=s.fleets[1-p].find(b=>b.includes(i));
 if(boat)s.score[p]++;
 return pos(i)+' • '+(boat?(boat.every(k=>s.shots[p].includes(k))?'корабль затоплен!':'попадание!'):'мимо.');
}
const won=(s,p)=>s.score[p]===8;
function computer(s,c){
 let open=all.filter(i=>!s.shots[1].includes(i));
 const near=s.shots[1].filter(i=>s.fleets[0].some(b=>b.includes(i)&&!b.every(j=>s.shots[1].includes(j))));
 const close=open.filter(i=>near.some(j=>Math.abs(i%5-j%5)+Math.abs(Math.floor(i/5)-Math.floor(j/5))===1));
 if(close.length&&c.rnd(3)===0)open=close;
 if(c.rnd(5)>0)return ' Капитан • '+strike(s,1,open[c.rnd(open.length)]);
 return ' Капитан пропустил ход.';
}
function shipView(s,c){
 const p=c.me,enemy=s.fleets[1-p],mine=s.fleets[p],hits=s.shots[p],their=s.shots[1-p],active=s.turn===p;
 const boardWords=p?s.rival:s.names;
 const b=s.pick===null?null:words[boardWords[s.pick]];
 const button=(i)=>{
   const fired=hits.includes(i),boat=enemy.some(x=>x.includes(i)),hit=fired&&boat;
   return '<button data-a="aim'+i+'" class="'+(hit?'bull':fired?'wash':i===s.pick?'aimed':'')+'" '+(fired||b||s.done?'disabled':'')+'><small>'+pos(i)+'</small>'+(fired?(hit?'✹':'·'):s.done&&boat?'⚓':words[boardWords[i]][0])+'</button>';
 };
 const map=all.map(i=>{const fired=their.includes(i),boat=mine.some(b=>b.includes(i)),show=boat&&(!c.shared||s.done);return '<i class="'+(fired&&boat?'bull':fired?'wash':show?'vessel':'')+'">'+(fired?(boat?'✹':'·'):show?'▰':'')+'</i>'}).join('');
 return '<div class="fleet"><div class="seaSide"><div class="seahead"><b>Поле соперника</b><span>Целей осталось • '+(8-s.score[p])+'</span></div><div class="sea">'+all.map(button).join('')+'</div></div><aside class="radar">'+
 (b&&!s.done?'<div class="seahead"><b>'+pos(s.pick)+'</b><button data-say="'+b[0]+'">▷ Слушать</button></div><h2>'+b[0]+'</h2><p>Как перевести слово? Верный ответ открывает огонь.</p><div class="bullets">'+s.options.map((idx,j)=>'<button data-a="fire'+j+'">'+words[idx][1]+'</button>').join('')+'</div>':
 '<div class="seahead"><b>'+(c.shared?'Выстрелы соперника':'Твой флот')+'</b><span>'+(8-s.score[1-p])+' / 8</span></div><div class="miniSea">'+map+'</div><p>'+(s.done?'Сражение завершено.':active?'Выбери клетку и переведи слово. Найди 4 корабля длиной 3, 2, 2 и 1 клетка. После выстрела ход переходит сопернику.':'Соперник выбирает цель. Пока можешь повторить слова.')+'</p>')+
 '<div class="qNote" role="status">'+(s.note||'✹ попадание &nbsp; · промах')+'</div></aside></div>';
}
game({id:'fleet',name:'Морской бой',desc:'Выбери цель и переведи слово, чтобы открыть огонь.',art:8,group:'special',make(c){
const fleets=[fleet(c),fleet(c)],deck=c.shuffle(words.map((_,i)=>i));
 return {turn:0,score:[0,0],done:false,fleets,shots:[[],[]],pick:null,names:deck.slice(0,25),rival:deck.slice(25,50),options:[],note:''};
},view:shipView,act(s,a,c){
 if(s.done)return;
 if(/^aim\d{1,2}$/.test(a)&&s.pick===null){
 const i=+a.slice(3);if(i>24||s.shots[s.turn].includes(i))return;
 const idx=(s.turn?s.rival:s.names)[i],group=k=>k<32?0:k<43||k>57?1:2;
 s.pick=i;s.options=c.shuffle([idx,...c.shuffle(words.map((_,i)=>i).filter(k=>k!==idx&&group(k)===group(idx))).slice(0,c.difficulty==="easy"?1:c.difficulty==="hard"?3:2)]);s.note='';return
 }
 if(!/^fire[0123]$/.test(a)||s.pick===null||+a[4]>=s.options.length)return;
 const i=s.pick,p=s.turn,idx=(s.turn?s.rival:s.names)[i];
 s.note=(c.duo?(p?'Учитель • ':'Ученик • '):'')+words[idx][0]+' = '+words[idx][1]+'. '+(s.options[+a[4]]===idx?strike(s,p,i):'Выстрел пропущен.');
 s.pick=null;s.options=[];
 if(!c.duo&&!won(s,0))s.note+=computer(s,c);
 s.done=won(s,0)||won(s,1);
 if(s.done)s.result=c.duo?(won(s,0)?'Победа ученика!':'Победа учителя!'):won(s,0)?'Твой флот победил!':'Капитан выиграл этот бой.';
 else if(c.duo)s.turn=1-p;
}});
const cases=[
 ['Сундук','I have a face and two hands, but no arms.','У меня есть циферблат и две стрелки.','clock','mirror','glove','У часов face означает циферблат, hands обозначает стрелки.',-1],
 ['Сундук','Open me when it rains. Hold me above your head.','Открой меня в дождь. Держи над головой.','umbrella','door','backpack','An umbrella защищает от дождя.',44],
 ['Сундук','I am full of words, but I cannot speak. Turn my pages.','Внутри много слов. Листай страницы.','book','radio','computer','A book состоит из страниц.',53],
 ['Сундук','You carry me on your back. I have two straps.','Меня носят на спине. У меня две лямки.','backpack','bag of apples','hat','A backpack носят на спине.',46],
 ['Сундук','I have keys. You can play music on me.','У меня есть клавиши. На мне играют музыку.','piano','drum','door','Keys может означать и ключи, и клавиши.',-1],
 ['Сундук','I can fly in the wind. Hold my string!','Я летаю на ветру. Держи мою нить!','kite','cloud','eagle','A kite держится на нити.',30],
 ['Кто я?','I have a mane. I roar. I am a big cat.','У меня грива. Я рычу. Я большая кошка.','lion','horse','cheetah','A mane означает гриву.',0],
 ['Кто я?','I have a long trunk and two big ears.','У меня длинный хобот и большие уши.','elephant','fox','giraffe','Хобот слона по-английски trunk.',5],
 ['Кто я?','I have a shell. I walk slowly on land. I have four legs.','У меня панцирь и четыре лапы. Я медленно хожу по суше.','tortoise','snail','frog','A tortoise живёт на суше. У улитки нет четырёх лап.',10],
 ['Кто я?','I have a hump. I walk in the desert.','У меня горб. Я хожу по пустыне.','camel','lion','dog','Hump означает горб.',12],
 ['Кто я?','I am green. I can jump and swim. I catch flies.','Я зелёная. Прыгаю, плаваю и ловлю мух.','frog','parrot','tiger','Лягушка умеет прыгать и плавать.',48],
 ['Кто я?','I am a big cat with spots. I am the fastest land animal.','Я большая пятнистая кошка. Быстрее всех бегаю по земле.','cheetah','leopard','lion','Cheetah означает гепард.',7],
 ['Следы','The red jeep is faster than the blue one. Which jeep wins the same race at these speeds?','Красный джип быстрее синего. Они стартуют вместе. Кто первым финиширует?','the red jeep','the blue jeep','both together','Faster than означает быстрее, чем.',8],
 ['Следы','Ben is taller than Mia. Leo is taller than Ben. Who is the shortest?','Бен выше Мии. Лёва выше Бена. Кто ниже всех?','Mia','Leo','Ben','Мия ниже Бена, а Бен ниже Лёвы.',64],
 ['Следы','Three oranges. Mia eats one. How many are left?','Было три апельсина. Мия съела один. Сколько осталось?','two','one','four','Three minus one is two.',-1],
 ['Следы','Mia stands between Ben and Leo. Who is in the middle?','Мия стоит между Беном и Лёвой. Кто в середине?','Mia','Ben','Leo','Between означает между.',3],
 ['Следы','The duck is under the chair. Where is the chair?','Утка под стулом. Где стул?','above the duck','under the duck','behind the duck','Стул выше утки. Above означает над.',36],
 ['Следы','The race starts at ten. It lasts two hours. When does it end?','Гонка начинается в десять и идёт два часа. Когда финиш?','at twelve','at eleven','at eight','Ten plus two is twelve.',-1],
 ['Слова','I am a round fruit. My name is also the colour of a carrot.','Я круглый фрукт. Моё название совпадает с цветом моркови.','orange','banana','lemon','Orange означает апельсин и оранжевый цвет.',42],
 ['Слова','Which word sounds like the number two?','Какое слово звучит так же, как число два?','too','ten','tree','Two и too произносятся одинаково.',-1],
 ['Слова','Which word is hiding inside teacher?','Найди слово внутри слова teacher. Буквы идут подряд.','tea','ear','tree','Первые три буквы в teacher складываются в tea.',-1],
 ['Слова','Change the first letter of cat. What can you wear on your head?','Замени первую букву в cat. Что можно надеть на голову?','hat','mat','bat','Cat превращается в hat.',-1],
 ['Слова','I start with B. I end with E. I have two wheels.','Моё имя начинается на B и заканчивается на E. У меня два колеса.','bike','boat','bus','Bike начинается с B и заканчивается на E.',19],
 ['Слова','Which word means the opposite of cold?','Найди противоположность слову cold.','hot','dry','tired','Cold означает холодный, hot означает горячий.',12],
 ['Время','Mia reads every evening. Is this a habit or an action in progress?','Мия читает каждый вечер. Это привычка или процесс прямо сейчас?','a habit','an action now','a plan for tomorrow','Every evening указывает на привычку.',16],
 ['Время','Leo runs every morning. Look! He is sleeping now. What is he doing now?','Лёва бегает каждое утро. Смотри, сейчас он спит. Что он делает сейчас?','He is sleeping.','He is running.','He is jumping.','Now подсказывает, что нужно описать именно этот момент.',24],
 ['Время','Yesterday Ben played football. Today he is swimming. What did he do yesterday?','Вчера Бен играл в футбол. Сегодня он плавает. Что было вчера?','He played football.','He swam.','He ran.','Yesterday связываем с played.',20],
 ['Время','Mia has already eaten her sandwich. Is it still in her lunch box?','Мия уже съела свой сэндвич. Он ещё в коробке?','No, it isn’t.','Yes, it is.','Yes, she does.','Has already eaten говорит о результате. Сэндвича больше нет.',-1],
 ['Время','What will Ben do tomorrow? Yesterday he ran. Tomorrow he will swim.','Вчера Бен бегал. Завтра он будет плавать. Что он будет делать завтра?','He will swim.','He ran.','He is running.','Tomorrow означает завтра. В ответе нужен will.',23],
 ['Время','Pip is dancing. Ask a question about it.','Пип танцует. Как спросить, так ли это?','Is Pip dancing?','Does Pip dancing?','Pip is dance?','В вопросе ставь is перед именем.',54],
 ['Фото','Two apples are on the table. Which sentence is right?','На столе два яблока. Выбери верное описание.','There are two apples.','There is two apples.','There are an apple.','Два яблока требуют are.',41],
 ['Фото','Look at the ball. Where is it?','Посмотри на мяч. Где он?','between the boxes','in the box','under the box','Between означает между двумя ящиками.',35],
 ['Фото','What is the fox doing?','Что делает лиса?','It is taking a photo.','It is sleeping.','It is eating.','Take a photo означает сделать снимок.',62],
 ['Фото','What has Ben got in his hands?','Что у Бена в руках?','a guitar','a kite','a drum','A guitar означает гитара.',22],
 ['Фото','Is the frog wet or dry?','Лягушка мокрая или сухая?','wet','dry','dirty','Wet означает мокрый.',48],
 ['Фото','What colour is this jeep?','Какого цвета этот джип?','blue','red','green','Blue означает синий.',9]
];
game({id:'club',group:'special',name:'Клуб знатоков',desc:'Крути колесо и разгадывай тайны до шести очков.',art:32,
 make(c){const ids=c.shuffle(Array.from({length:6},(_,i)=>c.shuffle([0,1,2,3,4,5]).slice(0,2).map(j=>i*6+j)).flat());return {turn:0,score:[0,0],done:false,ids,played:[],sector:null,ru:false,pick:null,order:[],enemy:0}},
 view(s,c){
 const i=s.sector,solved=s.pick!==null,x=i===null?null:cases[s.ids[i]];
 const wheel='<div class="wheelBox"><div class="wheel" style="--spin:'+(i===null?0:720-i*30)+'deg">'+s.ids.map((v,k)=>'<b class="'+(k===i?'on':s.played.includes(k)?'spent':'')+'" style="--i:'+k+'">'+(k+1)+'</b>').join('')+'</div></div>';
 return '<div class="club"><div class="clockside"><div class="seahead"><strong>Знатоки '+(s.score[0]+s.score[1])+'</strong><span>Саванна '+s.enemy+'</span></div>'+wheel+'<p>Играем до 6 очков. '+(c.duo?'Отвечайте по очереди за одну команду.':'За ошибку очко получает саванна.')+'</p></div><div class="caseCard">'+(!x?'<h2>Открой сектор</h2><p>Внутри могут быть загадки о животных, секретный сундук, задачи на логику или вопросы по фотографиям.</p><button class="primary" data-a="spin">Крутить колесо</button>':
 '<div class="seahead"><strong>Сектор '+(i+1)+' · '+x[0]+'</strong><button data-say="'+c.esc(x[1])+'">▷ Слушать</button></div>'+((x[0]==='Фото'||solved)&&x[7]!==-1?c.pic(x[7]):'')+'<h2>'+x[1]+'</h2>'+(s.ru?'<p>'+x[2]+'</p>':'<button data-a="ru">Перевод</button>')+
 '<div class="bullets">'+s.order.map((n,k)=>'<button data-a="answer'+k+'" class="'+(solved?(n===3?'good':k===s.pick?'bad':''):'')+'" '+(solved?'disabled':'')+'>'+x[n]+'</button>').join('')+'</div>'+
 (solved?'<div class="qNote">'+(s.order[s.pick]===3?'Верно! ':'Ответ • '+x[3]+'. ')+x[6]+'</div>'+(!s.done?'<button data-a="spin" class="primary">Крутить снова</button>':''):''))+'</div></div>'
 },
 act(s,a,c){
 if(s.done)return;
 if(a==='spin'&&(s.sector===null||s.pick!==null)){const left=s.ids.map((_,i)=>i).filter(k=>!s.played.includes(k));s.sector=left[c.rnd(left.length)];s.ru=false;s.pick=null;s.order=c.shuffle([3,4,5]);return}
 if(s.sector===null)return;
 if(a==='ru'){s.ru=true;return}
 if(!/^answer[012]$/.test(a)||s.pick!==null)return;
 s.pick=+a[6];s.played.push(s.sector);if(s.order[s.pick]===3)s.score[s.turn]++;else s.enemy++;
 if(s.enemy===6||s.score[0]+s.score[1]===6){s.done=true;s.result=s.enemy===6?'Саванна выиграла этот раунд.':'Знатоки выиграли!'}
 else if(c.duo)s.turn=1-s.turn
 }});
})();
