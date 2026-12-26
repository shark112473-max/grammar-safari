/* Сравниваем привычку с тем, что видно на картинке или происходит в момент разговора. */
(() => {
'use strict';
const rows=s=>s.trim().split('\n').map(l=>l.split('|'));
const scenes=rows(`
play|plays|playing|tennis|play|plays|playing|football|играть в теннис|играть в футбол|🎾
ride|rides|riding|a bike|ride|rides|riding|a scooter|кататься на велосипеде|кататься на самокате|🛴
drink|drinks|drinking|milk|drink|drinks|drinking|juice|пить молоко|пить сок|🧃
eat|eats|eating|an apple|eat|eats|eating|a pear|есть яблоко|есть грушу|🍐
wear|wears|wearing|a blue cap|wear|wears|wearing|a red hat|носить синюю кепку|носить красную шляпу|🧢
draw|draws|drawing|a cat|draw|draws|drawing|a panda|рисовать кошку|рисовать панду|🐼
read|reads|reading|a book|read|reads|reading|a comic|читать книгу|читать комикс|📚
watch|watches|watching|cartoons|watch|watches|watching|a film|смотреть мультфильмы|смотреть фильм|🎬
wash|washes|washing|the cups|dry|dries|drying|the plates|мыть чашки|вытирать тарелки|🍽️
feed|feeds|feeding|the ducks|feed|feeds|feeding|the rabbits|кормить уток|кормить кроликов|🐇
carry|carries|carrying|a backpack|carry|carries|carrying|a basket|носить рюкзак|нести корзину|🧺
go|goes|going|to the park|go|goes|going|to the zoo|ходить в парк|идти в зоопарк|🐘
walk|walks|walking|to school|wait|waits|waiting|for the bus|ходить в школу пешком|ждать автобус|🚌
bake|bakes|baking|bread|make|makes|making|a pizza|печь хлеб|готовить пиццу|🍕
make|makes|making|a sandwich|cook|cooks|cooking|soup|делать бутерброд|варить суп|🥣
swim|swims|swimming|in the pool|run|runs|running|on the beach|плавать в бассейне|бежать по пляжу|🏖️
clean|cleans|cleaning|the board|open|opens|opening|the window|вытирать доску|открывать окно|🪟
build|builds|building|a tower|build|builds|building|a bridge|строить башню|строить мост|🌉
play|plays|playing|the piano|play|plays|playing|the drums|играть на пианино|играть на барабанах|🥁
sing|sings|singing|in the choir|dance|dances|dancing|on stage|петь в хоре|танцевать на сцене|🎤
write|writes|writing|a story|write|writes|writing|a poem|писать рассказ|писать стихотворение|✍️
listen|listens|listening|to music|listen|listens|listening|to a story|слушать музыку|слушать рассказ|🎧
water|waters|watering|the flowers|plant|plants|planting|seeds|поливать цветы|сажать семена|🌱
sell|sells|selling|apples|sell|sells|selling|oranges|продавать яблоки|продавать апельсины|🍊
buy|buys|buying|a ticket|buy|buys|buying|a map|покупать билет|покупать карту|🗺️
pack|packs|packing|the bags|sort|sorts|sorting|the toys|собирать сумки|сортировать игрушки|🧸
help|helps|helping|Grandma|help|helps|helping|Grandpa|помогать бабушке|помогать дедушке|🤝
take|takes|taking|photos|paint|paints|painting|a picture|фотографировать|писать картину красками|🎨
collect|collects|collecting|shells|look|looks|looking|for stones|собирать ракушки|искать камешки|🐚
study|studies|studying|English|study|studies|studying|French|учить английский|учить французский|📖
fly|flies|flying|a kite|throw|throws|throwing|a frisbee|запускать воздушного змея|бросать фрисби|🥏
sit|sits|sitting|by the door|sit|sits|sitting|by the window|сидеть у двери|сидеть у окна|🪑
send|sends|sending|a postcard|send|sends|sending|a message|отправлять открытку|отправлять сообщение|📨
wash|washes|washing|the car|fix|fixes|fixing|a bike|мыть машину|чинить велосипед|🚲
visit|visits|visiting|the farm|visit|visits|visiting|the museum|ходить на ферму|посещать музей|🏛️
play|plays|playing|chess|solve|solves|solving|a puzzle|играть в шахматы|решать головоломку|🧩
`);
const people=rows(`
Mia|she
Ben|he
Leo|he
Anna|she
Jack|he
Emma|she
Dan|he
Kate|she
`);
const groups=['my friends','the children','the twins','the boys','the girls','the players'];
const days=['on Saturdays','on Sundays','every Friday','every Monday','on Tuesdays','every week'];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const all=[],more=[];
const add=(q,a,d,hint,ru,art)=>all.push({q,a,d,hint,ru,art,type:'choice'});
const line=(q,a,hint,ru,art)=>all.push({q,a,hint,ru,art,type:'order'});
for(const [i,[v,s,ing,x,w,t,wing,y,usual,live,art]] of scenes.entries()){
 const [name,pro]=people[i%people.length],group=groups[i%groups.length],day=days[i%days.length];
 const v0=v+' '+x,v1=s+' '+x,v2=ing+' '+x,w0=w+' '+y,w1=t+' '+y,w2=wing+' '+y;
 const routine='Usually значит обычно. Выбери Present Simple. С '+pro+' нужна форма '+s+'.';
 const video='Событие происходит прямо сейчас. После '+pro+' ставим is и действие с -ing.';
 const positive=i%2===0;
 add(name+' usually '+v1+', but now '+pro+' ___ '+y+'.','is '+wing,[t,'are '+wing],video,'Что видно на видео прямо сейчас? Действие • '+live+'.',art);
 add(name+' is '+w2+' now. Usually '+pro+' ___ '+x+'.',s,['is '+ing,v],routine,'Закончи рассказ о постоянной привычке. Действие • '+usual+'.',art);
 add('Look! '+cap(group)+' ___ '+y+'.','are '+wing,[w,'is '+wing],'Look! означает, что действие можно увидеть. Для нескольких героев подходят are и форма на -ing.','Опиши, чем группа занята в момент речи. Действие • '+live+'.',art);
 add('We ___ '+x+' '+day+'.',v,['are '+ing,s],'По расписанию это происходит регулярно. С we берём глагол без -s.','Расскажи о привычке, которая сохраняется из года в год. Действие • '+usual+'.',art);
 add('___ '+name+' usually '+v0+'?','Does',['Is','Do'],'Для вопроса о привычке одного героя нужен Does, за ним имя и начальная форма глагола.','Как спросить, что обычно делает герой?',art);
 add('___ '+group+' '+w2+' right now?','Are',['Do','Is'],'Right now означает прямо сейчас. Действие стоит с -ing. Перед группой нужно Are.','Спроси, что происходит в этот момент.',art);
 if(positive){
  add('Do you often '+v0+'? Yes, I ___.','do',['am','does'],'Вопрос начинается с Do. В кратком ответе оставь do.','Ответь о привычке.',art);
  add(name+' ___ '+y+' now. '+cap(pro)+' is '+v2+'.',"isn't "+wing,["doesn't "+w,"aren't "+wing],'Чтобы отрицать действие в кадре, поставь is not и форму с -ing.','В кадре герой занят другим делом. Отрицай действие • '+live+'.',art)
 }else{
  add('Are you '+w2+' at the moment? No, I ___.','am not',["don't","isn't"],'Вопрос о процессе. В ответе про себя используй I am not.','Дай короткий ответ о том, что происходит сейчас.',art);
  add('I usually ___ '+x+', but I am '+v2+' now.',"don't "+v,['am not '+ing,"doesn't "+v],'Речь о постоянной привычке. С I в отрицании подходят do not и начальная форма.','Обычно я этого не делаю. Подбери отрицание для привычки.',art)
 }
 if(positive){
  line('Собери фразу для фото. Действие • '+live+'.',name+' is '+w2+' right now.','После имени поставь is и форму с -ing.','Начни с имени '+name+'. Поставь right now в конец.',art);
  line('Спроси о привычке. Действие • '+usual+'.','Do you often '+v0+'?','За Do you поставь often и глагол без окончаний.','Начни с Do you. Слово often поставь перед действием.',art)
 }else{
  line('Собери фразу для расписания. Действие • '+usual+'.',name+' usually '+v1+'.','После usually не забудь окончание глагола для he или she.','Начни с имени '+name+'. Поставь usually перед действием.',art);
  line('Спроси о том, что видно сейчас. Действие • '+live+'.','Are you '+w2+' right now?','За Are you ставим форму на -ing.','Начни с Are you. Слова right now поставь в конец.',art)
 }
}
// Глаголы состояния и действий. Сравнение в пределах одного маленького сюжета.
const states=rows(`
like|likes|liking|oranges|eat|eats|eating|an orange|любить апельсины|есть апельсин|🍊
want|wants|wanting|a new bike|ride|rides|riding|an old bike|хотеть новый велосипед|кататься на старом велосипеде|🚲
know|knows|knowing|this song|sing|sings|singing|it|знать эту песню|петь её|🎵
need|needs|needing|a pencil|look|looks|looking|for one|нуждаться в карандаше|искать карандаш|✏️
love|loves|loving|dogs|walk|walks|walking|a dog|любить собак|гулять с собакой|🐕
have|has|having|a red ball|throw|throws|throwing|it|иметь красный мяч|бросать его|🔴
understand|understands|understanding|the game|play|plays|playing|it|понимать игру|играть в неё|🎲
remember|remembers|remembering|the story|tell|tells|telling|it|помнить историю|рассказывать её|📚
like|likes|liking|music|play|plays|playing|the guitar|любить музыку|играть на гитаре|🎸
know|knows|knowing|the answer|write|writes|writing|it down|знать ответ|записывать его|📝
want|wants|wanting|some soup|cook|cooks|cooking|it|хотеть супа|готовить его|🍜
have|has|having|a camera|take|takes|taking|a photo|иметь фотоаппарат|делать снимок|📸
`);
for(const [i,[v,s,ing,x,w,t,wing,y,stat,live,art]] of states.entries()){
 const [name,pro]=people[(i+2)%people.length];
 const hint='Здесь '+v+' описывает состояние или то, что у кого-то есть. Используй Present Simple.';
 more.push({q:name+' ___ '+x+'. '+cap(pro)+' is '+wing+' '+y+' now.',a:s,d:[v,'is '+ing],hint,ru:'Сначала назови состояние или факт. Значение • '+stat+'.',art,type:'choice'});
 more.push({q:'I '+v+' '+x+'. I ___ '+y+' right now.',a:'am '+wing,d:[w,'is '+wing],hint:'Right now указывает на процесс. Для I подойдут am и глагол с -ing.',ru:'Выбери действие, которое идёт сейчас. Значение • '+live+'.',art,type:'choice'});
 more.push({q:'___ you '+v+' '+x+'?',a:'Do',d:['Are','Does'],hint,ru:'Спроси о факте. Значение • '+stat+'.',art,type:'choice'})
}
const mixed=[];
for(let i=0;i<36;i++){
 for(let j=0;j<10;j++)mixed.push(all[((i+7*j)%36)*10+j]);
 mixed.push(more[(i*7)%36])
}
register('mixed',mixed);
})();
