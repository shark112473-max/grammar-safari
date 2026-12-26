/* Grammar Safari. Каждый набор содержит 270 заданий с выбором и 30 сборок. */
(function(){
'use strict';
const choice=(q,a,d,hint,ru,art)=>({q,a,d,hint,ru,art,type:'choice'});
const order=(a,hint,ru,art)=>({q:a,a,hint,ru,art,type:'order'});
const rows=s=>s.trim().split('\n').map(line=>line.trim().split('|'));
const cap=s=>s[0].toUpperCase()+s.slice(1);
const nword=['two','three','four','five','six'];
const pick=(arr,i)=>arr[i%arr.length];
const article=s=>s.startsWith('uni')||s.startsWith('one ')?'a':/^[aeiou]/i.test(s)?'an':'a';
const np=s=>article(s)+' '+s;
const none='∅';
const apple=rows(`
apple|apples|яблоко|green|🍏
kitten|kittens|котёнок|orange|🐈
orange|oranges|апельсин|big|🍊
umbrella|umbrellas|зонт|red|☂️
book|books|книга|old|📕
ant|ants|муравей|tiny|🐜
elephant|elephants|слон|grey|🐘
kite|kites|воздушный змей|orange|🪁
igloo|igloos|иглу|small|🛖
bus|buses|автобус|empty|🚌
owl|owls|сова|white|🦉
robot|robots|робот|old|🤖
onion|onions|луковица|red|🧅
ball|balls|мяч|orange|🏀
egg|eggs|яйцо|brown|🥚
box|boxes|коробка|empty|📦
island|islands|остров|little|🏝️
pencil|pencils|карандаш|orange|✏️
eagle|eagles|орёл|big|🦅
bag|bags|сумка|empty|👜
octopus|octopuses|осьминог|purple|🐙
house|houses|дом|old|🏠
acorn|acorns|жёлудь|brown|🌰
bike|bikes|велосипед|old|🚲
alligator|alligators|аллигатор|green|🐊
unicorn|unicorns|единорог|orange|🦄
envelope|envelopes|конверт|big|✉️
hat|hats|шляпа|old|🎩
apron|aprons|фартук|blue|👩‍🍳
fox|foxes|лиса|orange|🦊`);
function articles(){
 const set=[];
 const sound=s=>{
  const w=s.split(' ')[0];
  return w==='unicorn'?'У слова unicorn первый звук как у you. Нужен a.':(article(s)==='an'?'В начале слова '+w+' слышен гласный звук. Выбери an.':'В начале слова '+w+' слышен согласный звук. Выбери a.');
 };
 const known='Уже понятно, о ком или о чём речь. Вспомни артикль the.';
 const plural='Речь о множестве в целом, без указания на конкретный предмет. Артикль не нужен.';
 apple.forEach(([n,pl,r,adj,art],i)=>{
  const one=article(n),desc=adj+' '+n,mod=article(desc);
  const a=(q,ans,hint,ru,variants)=>set.push(choice(q,ans,variants||['a','an','the'].filter(x=>x!==ans),hint,ru,art));
  const tag=' ('+n+' = '+r+')';
  a('This is ___ '+n+'.',one,sound(n),'Показываем что-то новое. Подбери a или an.'+tag);
  a('I can draw ___ '+desc+'.',mod,sound(desc),'Назови один предмет впервые. Выбери артикль по звуку в начале прилагательного.');
  a('Is that ___ '+n+'?',one,sound(n),'Спрашиваем впервые. Какой неопределённый артикль подходит?'+tag);
  a('Ben has got ___ '+desc+'.',mod,sound(desc),'Бен впервые рассказывает о находке. Выбери a или an.');
  a('I can see '+np(n)+'. ___ '+n+' is '+adj+'.','The',known,'О том же самом говорим ещё раз.',['A','An']);
  a('Here are two '+pl+'. Look at ___ '+pl+'!','the',known,'Покажи именно эту пару. Если артикль не нужен, выбери ∅.',['a',none]);
  a('Where is ___ '+desc+'?','the',known,'Ищем то, о чём уже говорили.'+tag);
  a('Mia likes ___ '+pl+'.',none,plural,'Мия говорит о своих вкусах в целом. Без артикля = ∅.',['the',one]);
  a('We often draw ___ '+pl+'.',none,plural,'Рисуем любые, без уточнения. Без артикля = ∅.',['the',one]);
  const variants=[
    ['Here is '+np(desc)+'.','Представь что-то новое. Начни с Here.',sound(desc)],
    ['I like '+pl+'.','Скажи, что тебе нравится. Начни с I.',plural],
    ['Find the '+desc+'.','Найди знакомый предмет или животное. Начни с Find.',known],
    ['Has Mia got '+np(n)+'?','Спроси о находке Мии. Начни с Has.',sound(n)],
    ['That is '+np(desc)+'.','Опиши, что видишь вдали. Начни с That.',sound(desc)]
  ];
  const [sentence,task,help]=pick(variants,i);set.push(order(sentence,help,task,art));
 });
 return set
}
const places=rows(`
box|boxes|в коробке|на коробке|под коробкой|за коробкой|перед коробкой|рядом с коробкой|между двумя коробками|над коробкой|возле коробки|📦
bag|bags|в сумке|на сумке|под сумкой|за сумкой|перед сумкой|рядом с сумкой|между двумя сумками|над сумкой|возле сумки|👜
basket|baskets|в корзине|на корзине|под корзиной|за корзиной|перед корзиной|рядом с корзиной|между двумя корзинами|над корзиной|возле корзины|🧺
tent|tents|в палатке|на палатке|под палаткой|за палаткой|перед палаткой|рядом с палаткой|между двумя палатками|над палаткой|возле палатки|⛺
boat|boats|внутри лодки|на перевёрнутой лодке|под лодкой|за лодкой|перед лодкой|рядом с лодкой|между двумя лодками|над лодкой|возле лодки|🛶
car|cars|в машине|на машине|под машиной|за машиной|перед машиной|рядом с машиной|между двумя машинами|над машиной|возле машины|🚗
cup|cups|в чашке|на чашке|под чашкой|за чашкой|перед чашкой|рядом с чашкой|между двумя чашками|над чашкой|возле чашки|☕
house|houses|в доме|на доме|под домом|за домом|перед домом|рядом с домом|между двумя домами|над домом|возле дома|🏠
shoe|shoes|в ботинке|на ботинке|под ботинком|за ботинком|перед ботинком|рядом с ботинком|между двумя ботинками|над ботинком|возле ботинка|👞
hat|hats|в шляпе|на шляпе|под шляпой|за шляпой|перед шляпой|рядом со шляпой|между двумя шляпами|над шляпой|возле шляпы|🎩`);
const tiny=rows(`
mouse|Мышка|🐭
key|Ключ|🔑
frog|Лягушка|🐸
rabbit|Кролик|🐇
towel|Полотенце|🏖️
ball|Мяч|⚽
coin|Монетка|🪙
cat|Кошка|🐱
button|Пуговица|🔘
fly|Муха|🪰
pencil|Карандаш|✏️
ring|Кольцо|💍
apple|Яблоко|🍏
puppy|Щенок|🐶
crab|Краб|🦀
book|Книга|📕
bean|Фасолина|🫘
bird|Птица|🐦
ant|Муравей|🐜
bee|Пчела|🐝
duck|Утка|🦆
sock|Носок|🧦
egg|Яйцо|🥚
toy|Игрушка|🧸
shell|Ракушка|🐚
kite|Воздушный змей|🪁
pea|Горошина|🟢
robot|Робот|🤖
spider|Паук|🕷️
leaf|Листок|🍁`);
const relations=[
 ['in','Внутри, а не снаружи. Вспомни in.',['on','under']],
 ['on','На поверхности, есть опора. Подойдёт on.',['behind','in']],
 ['under','Ищи внизу, под предметом. Вспомни under.',['on','above']],
 ['behind','Сзади, вне поля зрения спереди. Подойдёт behind.',['above','in front of']],
 ['in front of','Спереди, перед предметом. Ищи три слова.',['behind','under']],
 ['next to','Совсем рядом. Нужны два слова, второе из них to.',['in','under']],
 ['between','Два ориентира с разных сторон. Выбирай between.',['in','on']],
 ['above','Выше, без опоры. Вспомни above.',['under','on']],
 ['near','Неподалёку. Ищи короткое слово near.',['in','between']]
];
function place(){
 const set=[];
 tiny.forEach(([item,r,icon],i)=>{
  const [base,pl,...details]=pick(places,i),obj='the '+base;
  relations.forEach(([rel,help,d],j)=>{
   const loc=j===6?'two '+pl:j===1&&base==='boat'?'the upside-down boat':obj,ru=r+' '+details[j]+'. Выбери точный перевод места.';
   const variants=['The '+item+' is ___ '+loc+'.','Can you see '+np(item)+' ___ '+loc+'?','Look! There is '+np(item)+' ___ '+loc+'.','Find the '+item+' ___ '+loc+'.','Is the '+item+' ___ '+loc+'?','Where is the '+item+'? It is ___ '+loc+'.','I can see '+np(item)+' ___ '+loc+'.','Ben sees '+np(item)+' ___ '+loc+'.','Mia can see the '+item+' ___ '+loc+'.'];
   set.push(choice(pick(variants,i+j),rel,d.slice(),help,ru,icon+' · '+details[9]));
  });
  const idx=pick([0,1,2,3,7,8],i),[rel,help]=relations[idx];
  set.push(order('My '+item+' is '+rel+' '+obj+'.',help,'Составь фразу со слова My. '+r+' '+details[idx]+'.',icon+' · '+details[9]));
 });return set
}
function time(){
 const set=[],tokens=[];
 const add=(when,a,ru,hint,art,style='normal')=>tokens.push({when,a,ru,hint,art,style});
 ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].forEach((w,i)=>add(w,'on',['в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу','в воскресенье'][i],'Перед названием дня недели нужен on.','📅'));
 'January February March April May June July August September October November December'.split(' ').forEach((m,i)=>add(m,'in','в '+['январе','феврале','марте','апреле','мае','июне','июле','августе','сентябре','октябре','ноябре','декабре'][i],'Если назван только месяц, выбирай in.',['☃️','❄️','🌱','🌸','🌷','☀️','🏖️','🍉','🎒','🍂','🌧️','🎄'][i]));
 ['spring','summer','autumn','winter'].forEach((s,i)=>add(s,'in',['весной','летом','осенью','зимой'][i],'С временами года используем in.',['🌷','🌞','🍂','⛄'][i]));
 ['the morning','the afternoon','the evening'].forEach((s,i)=>add(s,'in',['утром','днём','вечером'][i],'Для этой части дня нужно in the.',['🌅','🌤️','🌇'][i]));
 add('night','at','по ночам','Для обычных ночных событий запомни сочетание at night.','🌙','night');
 add('noon','at','в полдень','В полдень говорят at noon.','🕛');
 add('midnight','at','в полночь','В полночь говорят at midnight.','🌌','night');
 ['seven','eight','nine','ten','eleven','two','three','four'].forEach((s,i)=>add(s+' o’clock','at','в '+['семь','восемь','девять','десять','одиннадцать','два','три','четыре'][i]+(i<5?' часов':' часа'),'Перед точным временем ставим at.',['🕖','🕗','🕘','🕙','🕚','🕑','🕒','🕓'][i]));
 [['5 May','5 мая'],['1 June','1 июня'],['10 July','10 июля'],['3 April','3 апреля']].forEach(([s,r])=>add(s,'on',r,'Число вместе с месяцем обозначает дату. Нужен on.','🗓️'));
 [['today','сегодня','now'],['tomorrow','завтра','future'],['yesterday','вчера','past'],['last year','в прошлом году','past']].forEach(([s,r,style])=>add(s,none,r,'Перед '+s+' предлог не нужен. Выбери ∅.','🗓️',style));
 const normal=['Our race starts','The bus leaves','Our show begins','The shop opens','The park closes','The train arrives','Our game starts','The boat leaves','The zoo opens','The film ends','The party starts','The match ends'];
 const night=['The owls fly','The train arrives','The foxes hunt','The mice come out','The stars shine','The bats fly','The boat leaves','The cats play'];
 const tense={
  now:['I am happy','Mia is busy','We have a game','They are ready','It is cold','The shop is open'],
  future:['I will swim','Ben will play','The show will start','We will be ready','They will dance','Mia will sing'],
  past:['Ben helped me','Mia played tennis','We were here','The race was fun','They visited us','I saw a lion']
 };
 tokens.forEach(({when,a,ru,hint,art,style},i)=>{
  const frames=style==='normal'?normal:style==='night'?night:tense[style],opts=([a===none?none:'at','in','on']).filter(s=>s!==a);
  for(let j=0;j<6;j++){
   const start=pick(frames,i+j);
   const desc='Передай время события. '+cap(ru)+'.'+(a===none?' Если предлог не нужен, выбери ∅.':'');
   set.push(choice(start+' ___ '+when+'.',a,opts.slice(),hint,desc,art));
  }
  if(i<30){
   const start=style==='night'?'The foxes run':pick(['We play tennis','I visit Ben','Mia reads books','Ben draws cats','We ride bikes','They go swimming'],i);
   set.push(order(start+' '+a+' '+when+'.',hint,'Начни с '+start.split(' ')[0]+'. В конце предложения укажи время события. '+cap(ru)+'.',art));
  }
 });
 return set
}
const objects=rows(`
cat|cats|in the garden|кот|🐈
apple|apples|in the bag|яблоко|🍏
frog|frogs|near the river|лягушка|🐸
book|books|on the desk|книга|📕
pencil|pencils|in the box|карандаш|✏️
mouse|mice|under the bed|мышь|🐭
bird|birds|in the tree|птица|🐦
ball|balls|in the basket|мяч|⚽
banana|bananas|on the plate|банан|🍌
elephant|elephants|near the lake|слон|🐘
chair|chairs|in the room|стул|🪑
egg|eggs|in the fridge|яйцо|🥚
dog|dogs|in the park|собака|🐕
child|children|in the tent|ребёнок|🧒
flower|flowers|in the vase|цветок|🌸
box|boxes|on the floor|коробка|📦
boat|boats|on the river|лодка|🛶
bike|bikes|next to the house|велосипед|🚲
orange|oranges|on the table|апельсин|🍊
goose|geese|near the pond|гусь|🪿
bus|buses|near the school|автобус|🚌
toy|toys|under the chair|игрушка|🧸
computer|computers|in the classroom|компьютер|💻
car|cars|in the street|машина|🚗
rabbit|rabbits|behind the tree|кролик|🐇
owl|owls|on the roof|сова|🦉
hat|hats|on the shelf|шляпа|🎩
umbrella|umbrellas|by the door|зонт|☔
spoon|spoons|in the kitchen|ложка|🥄
bee|bees|on the flower|пчела|🐝`);
function there(){
 const set=[];
 objects.forEach(([n,pl,where,r,art],i)=>{
  const one=np(n)+' '+where,number=pick(nword,i),several=number+' '+pl+' '+where;
  const singleHint='Слово '+n+' стоит в единственном числе. Вспомни there is.';
  const groupHint='Слово '+pl+' обозначает несколько. Вспомни there are.';
  const add=(q,many,task,ask=false)=>{
   const a=many?'are':'is',d=many?['is','am']:['are','am'];
   set.push(choice(q,ask?cap(a):a,ask?d.map(cap):d,(ask?'В вопросе глагол ставим перед there. ':'')+(many?groupHint:singleHint),task+' '+n+' = '+r+'.',art));
  };
  add('There ___ '+one+'.',false,'Скажи, что здесь есть.');
  add('There ___ '+several+'.',true,'Найди число и выбери глагол.');
  add('___ there '+one+'?',false,'Спроси, есть ли здесь хоть один.');
  add('___ there any '+pl+' '+where+'?',true,'Составь вопрос со словом any.');
  add('There ___ not '+one+'.',false,'Скажи, что здесь нет ни одного.');
  add('There ___ no '+pl+' '+where+'.',true,'Верни глагол перед no.');
  add('Is there '+one+'? Yes, there ___.',false,'Дай короткий ответ.');
  add('Are there '+several+'? Yes, there ___.',true,'Закончи короткий ответ во множественном числе.');
  add('Are there any '+pl+' '+where+'? No, there ___ not.',true,'Ответь отрицательно.');
  const ords=[
   ['There is '+one+'.',singleHint,'Начни с There. Скажи об одном.'],
   ['There are '+several+'.',groupHint,'Начни с There. Назови количество.'],
   ['Is there '+one+'?',singleHint,'Задай вопрос об одном.'],
   ['Are there any '+pl+' '+where+'?',groupHint,'Задай вопрос о нескольких.'],
   ['There are no '+pl+' '+where+'.',groupHint,'Начни с There. Составь отрицание.']
  ];
  const [sentence,help,task]=pick(ords,i);set.push(order(sentence,help,task,art));
 });return set
}
const owners=rows(`
I|I|you|я|🙋
You|you|I|ты|👉
He|he|he|он|👦
She|she|she|она|👧
We|we|you|мы|🙌
They|they|they|они|👥
Mia|Mia|she|Мия|👧
Ben|Ben|he|Бен|👦
Leo|Leo|he|Лёва|🦁
Mia and Ben|Mia and Ben|they|Мия и Бен|👧👦
My sister|my sister|she|моя сестра|👱‍♀️
My brother|my brother|he|мой брат|👦
My friends|my friends|they|мои друзья|🧒👧
My parents|my parents|they|мои родители|👨👩
My dad|my dad|he|мой папа|👨
My mum|my mum|she|моя мама|👩
Tom|Tom|he|Том|👦
Anna|Anna|she|Анна|👧
The twins|the twins|they|близнецы|👧👧
The boys|the boys|they|мальчики|👦👦
The girls|the girls|they|девочки|👧👧
The boy|the boy|he|мальчик|🧒
The girl|the girl|she|девочка|👧
The children|the children|they|дети|👧👦
My cousins|my cousins|they|мои двоюродные братья и сёстры|👦👧
My uncle|my uncle|he|мой дядя|👨
My aunt|my aunt|she|моя тётя|👩
Tom and Anna|Tom and Anna|they|Том и Анна|👦👧
My brothers|my brothers|they|мои братья|👦👦
It|it|it|это наш игрушечный робот|🤖`);
const things=rows(`
a blue bag|🎒
a pet rabbit|🐇
a green kite|🪁
an orange pencil|✏️
two bikes|🚲
a new book|📘
a red hat|🎩
a toy car|🚗
a ball|⚽
an umbrella|☂️
a camera|📷
a small box|📦
three apples|🍏
a comic|📖
a yellow scarf|🧣
a teddy bear|🧸
two pens|🖊️
a map|🗺️
a toy boat|⛵
a little dog|🐕
a big tent|⛺
a blue cup|🥤
an egg|🥚
a small drum|🥁
a guitar|🎸
a watch|⌚
a funny mask|🎭
a toy plane|✈️
a red bike|🚲
an old photo|🖼️`);
const robotParts=rows(`
two green eyes|👀
a big head|🤖
two arms|💪
a red nose|🔴
a small camera|📷
blue ears|👂
a red light|💡
two wheels|🛞
a little button|🟢
a yellow hat|🎩`);
function have(){
 const set=[];
 owners.forEach(([s,low,reply,ru,portrait],i)=>{
  const third=['he','she','it'].includes(reply),v=third?'has':'have',other=third?'have':'has';
  const base=(third?'С he, she, it ставим has got.':'С I, you, we, they ставим have got.');
  const subject=i===29?' It обозначает игрушечного робота.':' '+s+' = '+ru+'.';
  const get=j=>i===29?robotParts[j]:pick(things,i+j*7);
  const push=(j,q,a,d,hint,task)=>set.push(choice(q.replace('@',get(j)[0]),a,d,hint,task+(i===29&&j===8?'':subject),portrait+' · '+get(j)[1]));
  push(0,s+' ___ got @.',v,[other,third?'is':'do'],base,'Расскажи, у кого что есть.');
  push(1,s+' ___ not got @.',v,[other,'do'],base+' Поставь not после первого слова пары.','Закончи отрицание.');
  push(2,'___ '+low+' got @?',cap(v),[cap(other),'Do'],base+' В вопросе первое слово пары выходит вперёд.','Поставь нужное слово перед героем.');
  push(3,s+' '+v+' ___ @.','got',['get','gets'],'В паре have got или has got второе слово всегда got.','Выбери вторую часть конструкции.');
  push(4,cap(v)+' '+low+' got @? Yes, '+reply+' ___.',v,[other,'got'],'Короткий ответ повторяет have или has. Слово got не нужно.','Ответь утвердительно.');
  push(5,cap(v)+' '+low+' got @? No, '+reply+' ___ not.',v,[other,'do'],'Перед not в коротком ответе оставь have или has из вопроса.','Ответь отрицательно.');
  push(6,s+' ___ got @.',third?'hasn’t':'haven’t',[third?'haven’t':'hasn’t','don’t'],base+' В коротком отрицании прибавляем n’t.','Скажи, что у героя этого нет. Выбери краткое отрицание.');
  push(7,cap(v)+' '+low+' ___ @?','got',['get','gets'],'В вопросе с have или has после героя поставь got.','Как закончить вопрос о вещи?');
  const alt=i===29?'The toy robot':s;
  push(8,'Look! '+alt+' ___ got @.',v,[other,'am'],base,'Передай новость о находке.');
  const item=get(9)[0];
  const variants=[
    [s+' '+v+' got '+item+'.','Составь утверждение. Начни с '+s+'.'],
    [cap(v)+' '+low+' got '+item+'?','Спроси, есть ли это у героя.'],
    [s+' '+v+' not got '+item+'.','Составь полное отрицание. Начни с '+s+'.']
  ];
  const [sentence,task]=pick(variants,i);set.push(order(sentence,base,task,portrait+' · '+get(9)[1]));
 });
 return set
}
register('articles',articles());
register('place',place());
register('time',time());
register('there',there());
register('have',have());
})();
