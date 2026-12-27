'use strict';
const PhotoMissions=[
 ['Кто поднял большой палец?','a lion','a tiger','a wolf','Как выглядит лев?','happy','sad','angry','The lion and his friend ___ at the stadium.','are','am','is','Представь, что ты второй спортсмен. Скажи, как ты себя чувствуешь.','I am tired.'],
 ['Кто сидит за столом?','a fox','a zebra','a bear','Что лежит на столе перед героиней?','a map','a cake','a phone','Every morning the fox ___ a new route.','draws','draw','drawing','Спроси лису, каждый ли день она рисует карты.','Do you draw maps every day?'],
 ['Кого снимает камера?','a zebra','a lion','a mouse','Что делает герой?','dancing','sleeping','reading','Look! The zebra ___ on stage.','is dancing','are dancing','is dance','Покажи другое действие. Друг комментирует твой прямой эфир.','You are jumping.'],
 ['Кто бежит?','a cheetah','a giraffe','a rabbit','Что раскрыто перед жирафом?','a book','a ball','a key','The giraffe usually runs, but right now he ___.','is reading','reads','reading','Опиши привычку одного героя и занятие другого прямо сейчас.','The giraffe often reads. The cheetah is running now.'],
 ['Кто сделал находку?','a monkey','a bird','a fox','Что светится в руке героя?','a key','a lamp','a coin','Yesterday the monkey ___ a golden key.','found','finds','find','Придумай, что открыл ключ. Используй opened.','The monkey opened a box.'],
 ['Что висит на шее героя?','medals','keys','glasses','За чем следит путешественник?','a paper plane','a kite','a helicopter','The explorer has already ___ a medal.','won','win','winning','Спроси героя, летал ли он когда-нибудь на самолёте.','Have you ever flown on a plane?'],
 ['Что защищает героя от дождя?','an umbrella','a newspaper','a roof','Какого цвета зонт?','yellow','pink','green','It is going to rain. I will ___ my umbrella.','take','takes','taking','Скажи, что возьмёшь в поход. Попроси друга добавить вещь.','I will take a warm coat.'],
 ['Какой инструмент у енота?','a drum','a piano','a guitar','Что жёлтого цвета?','an umbrella','a backpack','a plane','I can see ___ umbrella. The umbrella is yellow.','an','a','two','Назови барабан впервые. Во второй фразе укажи его цвет.','I can see a drum. The drum is red.'],
 ['Где герой?','at a market','at school','at the zoo','Какие фрукты справа от зрителя в ящике?','oranges','bananas','pears','One apple, two ___.','apples','apple','appleses','Покажи один фрукт и группу таких же фруктов. Назови их.','One orange, three oranges.'],
 ['На что показывает пантера?','boots','a camera','a plane','Что видно в небе над горами?','balloons','stars','birds','The boots are right here. ___ are my boots.','These','This','Those','Укажи на далёкие горы и скажи, что они высокие.','Those mountains are high.'],
 ['Что герой держит в руке?','a rope','a guitar','a bag of apples','Где можно спать в лагере?','in a tent','in a car','in a boat','There ___ tents behind the guide.','are','is','am','Найди один предмет. Составь фразу с There is.','There is a lamp.'],
 ['Что в руках у путешественницы?','a camera','a phone','a book','Какой инструмент видно рядом?','a guitar','a drum','a violin','She ___ got a purple backpack.','has','have','is','Спроси друга, есть ли у него фотоаппарат.','Have you got a camera?'],
 ['Кто гонится рядом с гепардом?','a tortoise','a horse','a lion','Что у черепахи на спине?','a shell','a backpack','a hat','A cheetah is usually ___ than a tortoise.','faster','fastest','fast','Придумай сравнение со словом smaller.','The tortoise is smaller than the cheetah.'],
 ['Кто поднял кубок?','an elephant','a lion','a mouse','Кто стоит справа от слона для зрителя?','a mouse','a zebra','a monkey','Of the three animals, the elephant is the ___.','biggest','bigger','big','Назови самое маленькое животное и скажи, где оно стоит.','The mouse is the smallest. It is on the right.'],
 ['Какого цвета машина слева для зрителя?','red','green','black','Что на головах у гонщиков?','helmets','crowns','caps','Red takes 10 seconds. Blue takes 12. Red is ___ than blue.','faster','fastest','fast','Добавь зелёную машину. Она проходит круг за 8 секунд. Назови чемпиона.','The green car is the fastest.'],
 ['Чем пользуется сыщик?','a magnifying glass','a camera','a phone','Что лежит перед рюкзаком?','a scarf','a ring','a watch','The scarf is ___ the table.','on','under','behind','Спрячь карандаш за книгой. Скажи, где искать.','The pencil is behind the book.'],
 ['Кто показывает на часы?','a zebra','a tiger','a fox','Какой мяч виден на поле?','a football','a tennis ball','a basketball','The minute hand points to twelve. The game starts ___ ten.','at','in','on','Назначь тренировку на субботу в десять утра.','We train at ten on Saturday.'],
 ['Какую игрушку запускает герой?','a kite','a boat','a plane','Что видно над рекой?','a bridge','a train','a tower','Get to the other side. Run ___ the bridge.','across','into','out of','Составь короткий маршрут. Перейди мост и иди вдоль реки.','Walk across the bridge. Go along the river.']
];
function runPhotoLesson(i,holder){
 const r=PhotoMissions[i],h=document.getElementById(holder);if(!h||!r)return;
 const correct=[],errors=new Set;
 let step=0;
 function row(){
  const o=step*4,done=step===3,phrase=r[8].replace('___',r[9]);
  h.innerHTML='<div class="frameCopy"><div class="over">📸 В кадре · '+(done?'Скажи сам':(step+1)+' / 3')+'</div><h2>'+(done?r[12]:r[o])+'</h2><div class="row" id="photoPick"></div><div role="status" id="photoTip"></div></div>';
  const list=h.querySelector('#photoPick'),note=h.querySelector('#photoTip');
  function add(text,f,primary=false){const el=document.createElement('button');el.type='button';el.textContent=text;el.onclick=f;if(primary)el.className='primary';list.append(el);return el}
  if(done){
   note.textContent='С первой попытки · '+correct.filter(Boolean).length+' из 3';
   add('Слушать пример',()=>{note.textContent=r[13];window.SafariPlayer?.say(r[13])});
   add('Ещё раз',()=>{step=0;correct.length=0;errors.clear();row()});
   return
  }
  const opts=[1,2,3];for(let j=2;j>0;j--){const k=Math.floor(Math.random()*(j+1));[opts[j],opts[k]]=[opts[k],opts[j]]}
  for(const n of opts){
   const b=add(r[o+n],()=>{
    if(n!==1){errors.add(step);b.disabled=true;note.textContent=step===2?'Вспомни правило и попробуй ещё раз.':'Посмотри на детали кадра. Попробуй ещё раз.';return}
    correct.push(!errors.has(step));list.replaceChildren();note.textContent='Верно! '+(step===2?phrase:r[o+1]);
    add('▶ Слушать',()=>window.SafariPlayer?.say(step===2?phrase:r[o+1]));
    add(step===2?'Скажи сам →':'Дальше →',()=>{step++;row()},true);
   })
  }
 }
 row()
}
