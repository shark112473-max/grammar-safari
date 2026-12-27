(()=>{
'use strict';
const $=id=>document.getElementById(id),root=$('mission'),dialog=$('hunt-dialog');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rank=['A1','A2','B1','B2'],M={
 gifts:['Поиск подарков',5,'Отыщи шесть свёртков по английским запискам. Чтобы открыть подарок, ответь на вопрос.','Поиск и вопросы'],
 detective:['Дело о трёх посылках',2,'Сверь показания друзей и выясни, кто куда ходил и что принёс.','Логика и чтение'],
 safe:['Сейф часовщика',13,'Считай предметы, выполняй команды и подбирай код к замку.','Числа и логика'],
 editor:['Мастерская открыток',1,'Верни слова на место и восстанови праздничные открытки.','Порядок слов'],
 verbs:['Ледяная машина времени',8,'Подбери недостающую форму неправильного глагола.','Три формы глагола'],
 prep:['Секреты маршрута',3,'Ищи предметы на полках и уточняй время встреч.','Предлоги места и времени'],
 test:['Рождественские тесты',15,'Выбери один из пяти вариантов. Ответы и объяснения появятся после сдачи.','20 тестов · по 12 вопросов']
};
const kinds=Object.keys(M),params=new URLSearchParams(location.search);
function shuffle(a,rng=Math.random){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function seeded(seed){let n=seed;return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
const pic=(i,s='story')=>'<span class="pic" aria-hidden="true" style="--sheet:url('+s+'.webp);--x:'+i%4*100/3+'%;--y:'+Math.floor(i/4)*100/3+'%"></span>';
const btn=(a,t,c='',off=false,attrs='')=>'<button type="button" class="'+c+'" data-act="'+a+'" '+(off?'disabled ':'')+attrs+'>'+t+'</button>';
const say=t=>'<button type="button" class="say slim" data-sound="'+esc(t)+'"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM15 8q5 4 0 8M18 5q8 7 0 14"/></svg>Слушать</button>';
const levelIndex=x=>Math.max(0,rank.indexOf(x));
const range=n=>Array.from({length:n},(_,i)=>i);
const collect=s=>s.trim().split('\n').map(l=>l.trim().split('|'));
const str=(q,a,wrong,why,i)=>({text:q,answer:a,options:[a,...wrong],why,img:i});
const grammar=[[],[],[],[]];
function group(l,tip,rows){
 const x=collect(rows);
 if(x.length!==5)throw Error('Проверь пятёрку: '+tip);
 grammar[l].push(x.map(([i,q,a,b,c])=>str(q,a,[b,c],tip,+i)))
}
const g=(tip,s)=>group(0,tip,s),m=(tip,s)=>group(1,tip,s),h=(tip,s)=>group(2,tip,s);
g('С I выбирай am, с he, she, it ставь is, с we, they, you ставь are.',`
2|Ben ___ happy.|is|are|am
5|The stockings ___ red.|are|am|is
8|I ___ on the ice.|am|is|are
3|The sleigh ___ full.|is|are|am
15|We ___ in the square.|are|is|am`);
g('После he, she или одного имени в Present Simple у глагола появляется -s или -es.',`
8|Mia ___ every winter.|skates|skate|skating
9|Ben ___ snowmen every year.|makes|make|making
10|Leo ___ hot chocolate.|likes|like|liking
1|Mia often ___ letters.|writes|write|writing
11|Pip usually ___ the tree.|decorates|decorate|decorating`);
g('После I, we, you и they в Present Simple выбирай начальную форму.',`
14|We ___ the tree every year.|decorate|decorates|decorating
0|They ___ letters in December.|send|sends|sending
15|I ___ fireworks every year.|watch|watches|watching
10|We ___ cocoa after school.|drink|drinks|drinking
4|You often ___ in this cabin.|stay|stays|staying`);
g('Действие происходит сейчас. Ищи am, is или are и глагол с -ing.',`
1|Mia is ___ a letter now.|writing|write|writes
2|Ben is ___ a box now.|carrying|carries|carry
9|Look! He is ___ a snowman.|making|makes|make
8|Look! Mia is ___ now.|skating|skates|skate
10|Leo is ___ cocoa right now.|drinking|drink|drinks`);
g('Для одного предмета нужно there is, для нескольких предметов нужно there are.',`
0|There ___ a red postbox here.|is|are|am
5|There ___ three stockings above the fire.|are|am|is
7|There ___ a star on the tree.|is|are|am
3|There ___ presents in the sleigh.|are|is|am
13|There ___ a clock on the tower.|is|am|are`);
g('Выбирай a перед согласным звуком, an перед гласным.',`
2|Ben has got ___ orange coat.|an|a|two
9|Ben has got ___ carrot.|a|an|two
1|Mia needs ___ envelope.|an|a|two
3|I can see ___ sleigh.|a|an|two
8|Mia can see ___ ice rink.|an|a|two`);
g('Для одного предмета вблизи используй this, для нескольких используй these.',`
5|___ stockings here are red.|These|This|It
6|___ box here is for Ben.|This|These|They
7|___ star here is bright.|This|These|They
3|___ presents here are heavy.|These|This|It
14|___ lights here are lovely.|These|This|It`);
g('С he и she ставим has got. С I, you, we, they ставим have got.',`
1|Mia ___ got a pen.|has|have|is
2|I ___ got a red present.|have|has|am
9|The snowman ___ got a scarf.|has|have|are
3|We ___ got a sleigh.|have|has|are
11|They ___ got a red ball.|have|has|is`);
g('После can ставим глагол без to и без окончаний.',`
8|Mia can ___ fast.|skate|skates|to skate
13|Can you ___ the clock?|see|sees|seeing
2|Ben can ___ the present.|carry|carries|carrying
11|Pip can ___ the tree.|climb|climbs|to climb
4|We can ___ in the cabin.|sleep|sleeps|sleeping`);
g('Under значит под, on значит на, in значит в. Сверь ответ с картинкой.',`
6|The present is ___ the tree.|under|on top of|inside
7|The star is ___ top of the tree.|on|under|in
3|The presents are ___ the sleigh.|in|under|above
4|There is snow ___ the roof.|on|under|inside
9|The hat is ___ the snowman’s head.|on|under|inside`);
g('Перед временем на часах ставь at, перед днями on, перед месяцами и сезонами in.',`
13|We meet ___ midnight.|at|in|on
8|Mia skates ___ winter.|in|at|on
1|Mia writes to Ben ___ Monday.|on|at|in
14|We put up lights ___ December.|in|on|at
15|The show starts ___ ten o’clock.|at|in|on`);
g('С he или she вопрос начинаем с does. С we, you или they нужен do.',`
9|___ Ben like snow?|Does|Do|Is
8|___ you like skating?|Do|Does|Are
10|___ Leo drink cocoa?|Does|Do|Is
1|___ they send cards?|Do|Does|Are
2|___ we need a box?|Do|Does|Are`);
m('В утвердительной фразе о завершённом прошлом нужна вторая форма глагола.',`
1|Mia ___ this letter yesterday.|wrote|written|write
9|Ben ___ a snowman last night.|made|make|makes
3|They ___ the sleigh yesterday.|saw|seen|see
10|Leo ___ cocoa an hour ago.|drank|drunk|drink
13|The clock ___ twelve last night.|struck|strike|strikes`);
m('После did и didn’t глагол остаётся в начальной форме.',`
0|Did Ben ___ the card yesterday?|send|sent|sends
8|Mia didn’t ___ on Tuesday.|skate|skates|skated
6|Where did you ___ the present?|hide|hid|hidden
2|Did Ben ___ the parcel home?|take|taken|took
4|They didn’t ___ the cabin.|find|found|finding`);
m('Пока шёл процесс в прошлом, случилось короткое событие. Для процесса нужен was или were и форма с -ing.',`
1|Mia ___ a letter when Ben called.|was writing|is writing|were writing
8|The children ___ when it started to snow.|were skating|was skating|are skating
10|Leo ___ cocoa when the bell rang.|was drinking|were drinking|is drinking
9|We ___ a snowman when it got dark.|were making|was making|are making
2|Ben ___ the parcel when he slipped.|was carrying|were carrying|is carrying`);
m('После have или has для результата к настоящему моменту ставь третью форму.',`
11|Pip has just ___ a ball on the tree.|hung|hang|hanging
1|I have already ___ the card.|written|wrote|write
0|Have you ever ___ a letter abroad?|sent|send|sending
4|We have never ___ to that cabin.|been|went|go
7|Ben has just ___ the star.|found|find|finding`);
m('После will или won’t нужна начальная форма без to.',`
15|Will you ___ the fireworks tomorrow?|watch|watching|watched
3|The sleigh will ___ at six.|arrive|arrives|arriving
14|We won’t ___ the lights tonight.|forget|forgot|forgetting
13|The clock will ___ soon.|ring|rang|rung
4|I will ___ by the fire.|sit|sat|sitting`);
m('Than показывает сравнение двух предметов. К короткому прилагательному добавь -er, перед длинным поставь more.',`
6|My box is ___ than yours.|heavier|heaviest|heavy
4|The cabin is ___ than the tent.|warmer|warmest|warm
15|Fireworks are ___ than bells.|louder|loudest|loud
8|Skating is ___ than walking for Mia.|more exciting|most exciting|exciting
14|This tree is ___ than that one.|taller|tallest|tall`);
m('Выбираем одного из всей группы. Нужна превосходная степень, например the tallest.',`
13|Of all five towers, this one is the ___.|oldest|older|old
10|Of all the drinks on the menu, this is the ___.|best|better|good
5|Of these three stockings, that one is the ___.|longest|longer|long
3|Of all the sleighs in town, this one is the ___.|fastest|faster|fast
7|Of all the stars in the shop, this one is the ___.|most beautiful|more beautiful|beautiful`);
m('После числа больше одного нужно множественное число. Помни о формах children, feet и snowmen.',`
6|There are two red ___ by the door.|boxes|box|boxs
9|Ben made three ___ last year.|snowmen|snowman|snowmans
8|Six ___ are skating together.|children|child|childs
12|My ___ are cold in the snow.|feet|foot|foots
4|There are two ___ on the shelf.|knives|knife|knifes`);
m('С исчисляемыми предметами выбирай how many, с веществами и массой выбирай how much.',`
10|How ___ milk does Leo need?|much|many|any
11|How ___ balls are on the tree?|many|much|any
4|How ___ snow is on the roof?|much|many|any
1|How ___ cards did Mia write?|many|much|any
5|How ___ sugar is in the cup?|much|many|any`);
m('Выбирай направление по смыслу. Into значит внутрь, out of значит из, across значит на другую сторону, past значит мимо, towards значит по направлению к.',`
0|Ben went ___ the post office and waited inside.|into|out of|away from
4|Mia came ___ the cabin and stood outside.|out of|into|along
8|We skated ___ the lake to the other side.|across|into|between
13|We walked ___ the tower without going inside.|past|through|into
3|The sleigh moved ___ us, getting closer.|towards|away from|between`);
m('Usually и every year называют привычку. Now, look и right now указывают на действие в этот момент.',`
9|Look! Ben ___ a carrot on the snowman right now.|is putting|is put|putting
1|Mia usually ___ cards on Sundays.|writes|is write|writing
8|Mia ___ on the pond right now.|is skating|skate|skating
3|Every year Ben ___ gifts to the village.|takes|take|taking
11|Look! Pip ___ the tree.|is decorating|decorating|decorate`);
m('Вопросительное слово подскажет, о чём спрашивают. Сверь его с ответом.',`
5|___ stocking is this? It’s Mia’s.|Whose|When|Who
13|___ will we meet? At midnight.|When|Where|Whose
4|___ is the cabin? In the mountains.|Where|Who|How often
8|___ does Mia skate? Twice a week.|How often|How many|How much
2|___ is Ben smiling? Because it’s a gift for him.|Why|Whose|Where`);
h('Since отмечает точку отсчёта, for показывает длительность.',`
4|We’ve stayed here ___ three nights.|for|since|from
13|That clock has been broken ___ Monday.|since|for|during
0|Mia has worked here ___ the start of last winter.|since|for|at
8|Ben has been skating ___ two hours.|for|since|at
10|Leo hasn’t had cocoa ___ last Friday.|since|for|on`);
h('Завершённое прошлое с конкретным временем требует Past Simple. Для периода до настоящего момента используй Present Perfect.',`
6|I ___ the gift two hours ago.|hid|have hidden|hide
4|We ___ this cabin three times so far.|have visited|have visit|has visited
8|She ___ her first race last winter.|won|has won|wins
1|Mia ___ four letters so far today.|has written|has wrote|have written
14|The lights ___ out at nine last night.|went|have gone|go`);
h('Более раннее из двух прошлых событий можно выделить с помощью had и третьей формы.',`
13|By the time we arrived, the clock ___ already struck twelve.|had|has|will
3|The sleigh ___ already left when Ben got there.|had|has|is
4|Before that winter, I ___ never seen snow.|had|have|am
2|Ben was worried because he ___ lost the parcel.|had|has|is
0|When I got to the post office, it ___ already closed for the day.|had|has|will`);
h('Для реального будущего события после if ставим Present Simple, в главной части можно поставить will.',`
8|If the lake ___ tonight, we’ll skate tomorrow.|freezes|will freeze|would freeze
3|We’ll miss the sleigh if we ___ now.|don’t leave|won’t leave|didn’t leave
15|If the sky clears, we ___ the fireworks tonight.|will see|saw|would have seen
1|If Ben ___ back, Mia will be happy.|writes|will write|wrote
4|I’ll put another log on the fire if you ___ cold.|feel|will feel|felt`);
h('Для воображаемой ситуации в настоящем после if используем Past Simple, а в главной части would и глагол.',`
3|If I owned a sleigh, I ___ around the world.|would travel|will travel|am travelling
4|I’d stay longer if I ___ more time.|had|have|will have
10|If Leo ran a café, he ___ free cocoa.|would serve|will serve|serves
8|If Mia lived near the lake, she ___ daily.|would skate|will skate|skates
2|I would help Ben if I ___ there now.|were|am|will be`);
h('После enjoy, avoid, keep, finish и mind нужен глагол с окончанием -ing.',`
1|Mia enjoys ___ Christmas cards.|making|make|to make
8|Avoid ___ on thin ice.|skating|to skate|skate
13|The clock kept ___ all night.|ticking|tick|to tick
11|Pip finished ___ the tree.|decorating|decorate|to decorate
6|Would you mind ___ the box?|moving|move|to move`);
h('После decide, promise, hope, agree и plan в этих фразах выбирай инфинитив с to.',`
3|They decided ___ by sleigh.|to travel|travel|travelling
2|Ben promised ___ the present.|to deliver|delivering|deliver
8|Mia hopes ___ the race.|to win|winning|win
4|We agreed ___ the cabin.|to share|share|sharing
14|We plan ___ the lights tonight.|to switch on|switching on|switch on`);
h('Who относится к человеку, which к предмету, where к месту, whose показывает принадлежность.',`
2|Ben is the boy ___ brought the gift.|who|where|whose
4|This is the cabin ___ we met.|where|which|who
6|The box ___ has a gold bow is mine.|which|who|where
8|Mia is the skater ___ scarf went missing.|whose|who|which
13|The tower ___ stands in the square is old.|which|where|whose`);
h('Too ставим перед прилагательным, enough после него. В as … as нужна обычная форма прилагательного.',`
8|The ice isn’t thick ___ for skating.|enough|too|very
6|This box is ___ heavy for me to lift.|too|enough|as
14|The new tree is as ___ as the old one.|tall|taller|tallest
4|The cabin is warm ___ for us to stay.|enough|too|so
10|The cocoa is ___ hot to drink yet.|too|enough|as`);
h('Запомни сочетания look forward to, depend on, good at, proud of, interested in.',`
15|We’re looking forward ___ the fireworks.|to|for|at
3|Our trip depends ___ the weather.|on|in|of
8|Mia is good ___ skating.|at|on|of
9|Ben is proud ___ his snowman.|of|to|on
13|I’m interested ___ old clocks.|in|to|at`);
h('После утверждения нужен отрицательный короткий вопрос. Выбери вспомогательный глагол в том же времени.',`
1|Mia wrote the letter, ___ she?|didn’t|hasn’t|doesn’t
2|Ben has found the parcel, ___ he?|hasn’t|doesn’t|didn’t
3|You can drive the sleigh, ___ you?|can’t|won’t|aren’t
5|The stockings are red, ___ they?|aren’t|don’t|weren’t
11|Pip likes decorating, ___ he?|doesn’t|isn’t|didn’t`);
h('В косвенном вопросе сначала ставим подлежащее, затем глагол. Убираем вспомогательные do, does и did для вопроса.',`
0|Can you tell me where ___?|the post office is|is the post office|the post office are
3|Do you know when ___?|the sleigh leaves|does the sleigh leave|leaves the sleigh
6|Could you tell me where ___?|you hid the box|did you hide the box|hid you the box
13|Do you know what time ___?|it is|is it|it are
1|I wonder why ___.|Mia is writing|is Mia writing|does Mia write`);

const advanced=(tip,rows)=>group(3,tip,rows);
advanced('Представь другой исход в прошлом. После if нужно had и третья форма, а в результате would have и третья форма.',`
0|If I ___ the card earlier, it would have arrived by Christmas.|had posted|would post|have posted
3|We would have missed the sleigh if Jo ___ us up.|had not woken|would not wake|has not woken
4|If we had packed the matches, we ___ a fire last night.|could have lit|can light|had lit
8|If Dan ___ his skates at home, he could have joined us yesterday.|had not left|would not leave|has not left
5|They would have opened the right box if I ___ the labels.|had checked|have checked|would check`);
advanced('Свяжи прошлое с настоящим. Если прошлое изменить уже нельзя, после if поставь Past Perfect. Для результата сейчас нужен would и начальная форма.',`
9|If we had kept the snowball indoors, it ___ gone by now.|would be|will be|has been
3|If I had taken that bus, I ___ at the festival now.|would be|had been|will have been
0|If we ___ the map yesterday, we would know the route now.|had studied|would study|have studied
10|If I ___ my pocket money last week, I could buy a mug now.|had saved|would have saved|have saved
5|If she had kept the receipt, she ___ exchange the gloves now.|could|can|had to`);
advanced('После wish или if only поставь had и третью форму, когда жалеешь о прошлом.',`
13|I wish I ___ the alarm last night. We missed the lights.|had set|have set|would set
2|If only we ___ the gift on the train yesterday!|had not left|have not left|do not leave
14|I wish I ___ the tree before the wind blew it down.|had photographed|would photograph|have photographed
1|If only I ___ her name correctly on that card yesterday!|had written|write|have written
10|I wish I ___ all the biscuits before the guests arrived.|had not eaten|have not eaten|will not eat`);
advanced('Действие завершится к указанному моменту в будущем. Выбери will have и третью форму.',`
0|By noon tomorrow the post team ___ all 400 cards.|will have sorted|will sorting|has sorted
2|By the time the children wake up tomorrow, we ___ every present.|will have wrapped|will have wrap|had wrapped
15|By this time next week the winter fair ___ its final day.|will have reached|will reaching|had reached
8|By next Christmas Ella ___ on every rink in our town.|will have skated|will have skate|was skating
4|By Friday our guests ___ a whole week in the cabin.|will have spent|will have spend|had spent`);
advanced('Важен процесс до момента в прошлом. Подсказка о длительности помогает выбрать had been и форму с -ing.',`
8|Our legs ached because we ___ for two hours before lunch yesterday.|had been skating|have been skating|will be skating
1|Her hands were covered in ink. She ___ cards all morning before I arrived.|had been writing|has been writing|had been write
10|By the time the fair opened yesterday, we ___ cocoa for an hour.|had been making|have been making|had been make
13|He was shivering when I arrived. He ___ outside since dawn.|had been waiting|has been waiting|had been wait
4|When we got to the cabin, our boots were wet. We ___ through snow for hours.|had been walking|have been walking|were walk`);
advanced('После отрицательного выражения в начале предложения вспомогательный глагол ставим перед подлежащим.',`
15|Never before ___ such bright fireworks.|had I seen|I had seen|I saw
5|Only after we opened the box ___ the note.|did we notice|we noticed|we did notice
3|Hardly ___ the station when the sleigh arrived.|had we reached|we had reached|we reached
8|Not until I reached the rink ___ I had forgotten my skates.|did I realise|I realised|I did realise
13|No sooner ___ midnight than the bells rang.|had the clock struck|the clock had struck|the clock struck`);
advanced('Для уверенного вывода о прошлом используй must have или can’t have и третью форму. Выбери по смыслу.',`
2|The only key was with me. It was impossible for Ben to get in. He ___ the presents inside.|can’t have hidden|must have hidden|can’t hiding
0|Only Jo knew the secret address. The writer knew it too. Jo ___ the note.|must have written|can’t have written|must writing
9|I saw Lee in London all day. He ___ this snowman in Tokyo that morning.|can’t have built|must have built|can’t building
10|I was the only person here and I ate nothing. The cat was the only other creature. It ___ the fish.|must have eaten|can’t have eaten|must eating
3|The last train left at six. We arrived at seven. We ___ it.|can’t have caught|must have caught|can’t catching`);
advanced('В be used to и get used to слово to является предлогом. После него подходит существительное или форма с -ing.',`
8|It took me a month to get used to ___ on outdoor ice.|skating|skate|have skated
0|Our postman is used to ___ heavy bags in the snow.|carrying|carry|be carried
4|At first we could not get used to ___ in such a quiet cabin.|sleeping|sleep|slept
13|Are you used to ___ up before sunrise in December?|getting|get|got
3|The reindeer are used to ___ the sleigh up steep hills.|pulling|pull|have pulled`);
advanced('Если называешь исполнителя после would rather, используй Past Simple для пожелания о настоящем или будущем.',`
2|I would rather you ___ my gift until tomorrow.|did not open|not to open|will not open
4|Mia would rather we ___ at the cabin tonight.|stayed|to stay|will stay
8|Would you rather I ___ your skates back tomorrow?|brought|to bring|will bring
0|We would rather he ___ the letter himself this evening.|posted|to post|will post
13|I would rather they ___ the music down now.|turned|to turn|will turn`);
advanced('Предлог перед относительным местоимением помогает его выбрать. Для людей бери whom, для предметов which.',`
3|The sleigh in ___ we travelled had silver bells.|which|that|whom
1|The friend to ___ I sent the card lives in Leeds.|whom|which|that
4|The cabin outside ___ we met is now a café.|which|that|whom
10|The baker from ___ we bought the cake won a prize.|whom|which|that
15|The bridge from ___ we watched the lights is closed today.|which|what|whom`);
advanced('После despite и in spite of подходит существительное или форма с -ing. После although нужна часть предложения с подлежащим и глаголом.',`
8|___ the thick fog, the skating race went ahead.|Despite|Although|Even though
3|___ the sleigh was heavy, the team reached the village.|Although|Despite|In spite of
10|___ spilling some milk, I managed to finish the cocoa.|In spite of|Even though|Although
4|We stayed outside ___ it was getting dark.|even though|despite|in spite of
0|The parcel arrived on time ___ the heavy snowfall.|despite|although|even though`);
advanced('Сочетай фразовый глагол со смыслом. Вспомни, что произошло с запасами, планами или найденной вещью.',`
10|There is no sugar left. We have ___ sugar.|run out of|looked up to|caught up with
15|The show will take place next week instead. They have ___ the show until Friday.|put off|taken after|worn out
4|We found an old snow globe by chance. We ___ it while cleaning the attic.|came across|looked up to|ran out of
3|The runners were far ahead. We sped up to ___ them.|catch up with|run out of|put up with
2|I admire my older sister for making all these gifts. I really ___ her.|look up to|run out of|put off`);

const parcels=[
 [22,76,'Find the gift on the armchair.','Take the parcel on the seat, next to the blanket.','Look for the box resting on the piece of furniture you can sit on.','На сиденье кресла.'],
 [65,84,'Find the gift on the table.','Find the parcel on the low wooden table.','The parcel you need is on a low surface where you might put a cup.','На деревянном столике.'],
 [89,70,'Find the gift under the tree.','Take the gift below the branches of the Christmas tree.','Look for the box sheltered by the lowest branches of the tree.','Под нижними ветками ёлки.'],
 [15,34,'Find the gift on the shelf above the fire.','Find the parcel on the shelf to the left of the stockings.','Look above the fireplace, to the left of all three stockings.','На полке слева от носков.'],
 [62,44,'Find the gift by the window.','Look by the window, between the tree and the fireplace.','Find the box between the fireplace and the tree, next to the glass.','На окне между ёлкой и камином.'],
 [45,93,'Find the gift on the floor.','Which present is on the rug in front of the fire?','Look down. The hiding place is on the rug, in front of the fireplace.','На ковре перед камином.']
];
const cast=['Mia','Ben','Leo'],portraits=[1,2,10];
const evidence=[
 ['the bell','the star','the clock','What did','carry','Колокольчик, звезда и часы'],
 ['the skates','the mittens','the scarf','What did','lose','Коньки, варежки и шарф'],
 ['the post office','the rink','the cabin','Which place did','visit','Почта, каток и домик'],
 ['the cookie','the cake','the pie','What did','bake','Печенье, торт и пирог'],
 ['the snowman','the tree','the sleigh','What did','draw','Снеговик, ёлка и сани'],
 ['the red box','the blue box','the green box','What did','open','Три цветные коробки'],
 ['the letter','the card','the poem','What did','write','Письмо, открытка и стихотворение'],
 ['the hat','the jacket','the sweater','What did','buy','Шапка, куртка и свитер']
];
const actions={carry:'carried',lose:'lost',visit:'visited',bake:'baked',draw:'drew',open:'opened',write:'wrote',buy:'bought'};
function detective(l,k,rng){
 const [a,b,c]=shuffle(cast,rng),row=evidence[k],opts=row.slice(0,3),[x,y,z]=shuffle(opts,rng),base=row[4],past=actions[base];
 const whom=l===0?a:l===1?b:c,answer=l===0?x:l===1?y:z;
 if(k===1||k===4||k===6){
  const events={1:['the skating race','Финиш на катке'],4:['the snowball contest','Турнир снежков'],6:['the winter quiz','Зимняя викторина']};
  const noun=events[k],j=[1,4,6].indexOf(k),places=['first','second','third'];
  const names=[a,b,c],who=names[j],when=l===0?shuffle([0,1,2].filter(i=>i!==j).map(i=>names[i]+' came '+places[i]+'.'),rng):l===1?[c+' finished after '+b+'.',a+' finished before '+b+'.']:[a+' was not last.',c+' finished after '+a+'.',b+' was neither first nor last.'];
  return {text:'Who came '+places[j]+' in '+noun[0]+'?',answer:who,options:cast,why:'1. '+a+' · 2. '+b+' · 3. '+c,clues:when,brief:'У каждого своё место. First значит первое, second второе, third третье.',objects:noun[1]}
 }
 if((k===3||k===7)&&l===2){
  const task=k===3?'opened the safe':'took the key';
  const lines=[a+': '+b+' '+task+'.',b+': I did not '+(k===3?'open the safe':'take the key')+'.',c+': '+a+' did not '+(k===3?'open the safe':'take the key')+'.'];
  return {text:'Who '+task+'?',answer:a,options:cast,why:a+' '+task+'. '+b+' told the truth.',clues:shuffle(lines,rng),brief:'Правду говорит ровно один свидетель. Два других ошибаются.',objects:k===3?'Сейф открыт':'Исчез ключ'}
 }
 let clues=l===0?[b+' '+past+' '+y+'.',c+' '+past+' '+z+'.']:
 l===1?[a+' '+past+' '+x+'.',b+' did not '+base+' '+z+'.']:
 [a+' did not '+base+' '+y+'.',b+' did not '+base+' '+z+'.',c+' did not '+base+' '+x+'.',a+' did not '+base+' '+z+'.'];
 const q=row[3]+' '+whom+' '+base+'?';
 return {text:q,answer,options:opts,why:a+' '+past+' '+x+'. '+b+' '+past+' '+y+'. '+c+' '+past+' '+z+'.',clues:shuffle(clues,rng),objects:row[5]}
}
const nouns=['tree','star','present','stocking','snowman','reindeer','sleigh','bell','gingerbread man','candy cane','snowflake','mittens','clock','mug','wreath','envelope'];
const plurals=['trees','stars','presents','stockings','snowmen','reindeer','sleighs','bells','gingerbread men','candy canes','snowflakes','mittens','clocks','mugs','wreaths','envelopes'];
function safe(l,k,rng){
 const [a,b,c,d]=shuffle([0,1,2,3,4,5,6,7,8,9,10,12,13,14,15],rng),[n,m,p,r]=shuffle(k%2?[1,1,3,4]:[1,2,3,3],rng);
 const grid=shuffle([...Array(n).fill(a),...Array(m).fill(b),...Array(p).fill(c),...Array(r).fill(d)],rng);
 const A=plurals[a],B=plurals[b],C=plurals[c],D=plurals[d];
 const hints=l===0?['Count the '+A+'.','Count the '+B+'.','Count the '+C+'.']:l===1?
 ['Count the '+A+' and '+B+' together.','Count the '+C+'. Add one.','Count the '+D+'. Take away one.']:
 ['Double the number of '+A+'.','Find the difference between the numbers of '+B+' and '+C+'.','Count all the objects except the '+D+'.','Add the numbers of '+A+' and '+D+'.'];
 const nums=l===0?[n,m,p]:l===1?[n+m,p+1,r-1]:[2*n,Math.abs(m-p),9-r,n+r];
 return {text:hints.join(' '),hints,answer:nums.join(''),why:[A+' = '+n,B+' = '+m,C+' = '+p,D+' = '+r].join(' · '),grid};
}
const cards=[
 collect(`
1|Мия пишет письмо.|Mia/is/writing/a letter.
10|Лёва любит горячий шоколад.|Leo/likes/hot/chocolate.
2|У Бена красная коробка.|Ben/has got/a red/box.
8|Мия умеет кататься на коньках.|Mia/can/skate.
6|Подарок под ёлкой.|The present/is/under/the tree.
9|У снеговика есть нос?|Has/the snowman/got/a nose?
14|На площади есть ёлка.|There/is/a tree/in the square.
11|Пип сейчас украшает ёлку.|Pip/is/decorating/the tree now.
3|Олень тянет сани.|The reindeer/is/pulling/the sleigh.
15|Я вижу фейерверк.|I/can/see/fireworks.
5|На камине три носка.|There/are/three stockings/on the fireplace.
0|Это почта?|Is/this/the post office?`),
 collect(`
1|Вчера Мия написала открытку.|Mia/wrote/a card/yesterday.
2|Бен уже нашёл подарок.|Ben/has/already/found/the present.
14|Это самая высокая ёлка в городе.|This/is/the tallest/tree/in town.
10|Сколько молока нужно Лёве?|How much/milk/does/Leo/need?
3|Где ты видел сани?|Where/did/you/see/the sleigh?
9|Мы не лепили снеговика.|We/did not/make/a snowman.
8|Мия будет кататься завтра?|Will/Mia/skate/tomorrow?
11|Пип ещё не украсил ёлку.|Pip/has not/decorated/the tree/yet.
13|Когда пробьют часы?|When/will/the clock/strike?
4|В домике теплее, чем снаружи.|The cabin/is/warmer/than/it is outside.
15|Они смотрели салют, когда я пришёл.|They/were/watching/the fireworks/when I arrived.
5|Мы повесили носки над камином.|We/hung/the stockings/above the fireplace.`),
 collect(`
1|Ты знаешь, кому пишет Мия?|Do/you/know/who/Mia/is writing to?
4|Мы здесь с прошлой пятницы.|We/have/been/here/since last Friday.
10|Лёва был бы счастлив, если бы у него была своя кофейня.|Leo/would/be/happy/if he had/his own café.
9|Бен гордится своим снеговиком.|Ben/is/proud/of/his snowman.
3|Когда мы прибыли, сани уже уехали.|The sleigh/had/already/left/when we arrived.
6|Коробка слишком тяжёлая, чтобы её поднять.|The box/is/too/heavy/to lift.
11|Пип закончил украшать ёлку.|Pip/has/finished/decorating/the tree.
8|Ты знаешь, где Мия обычно катается?|Do you/know/where/Mia/usually/skates?
14|Это ёлка, которую выбрал Бен.|This/is/the tree/that/Ben/chose.
13|Эти часы идут с ноября.|This clock/has/been/ticking/since November.
15|Я с нетерпением жду салют.|I/am/looking/forward/to/the fireworks.
7|Если найдёшь звезду, мы зажжём ёлку.|If/you find/the star,/we/will/light up/the tree.`)
];
const verbPool=collect(`
1|write|wrote|written|писать
2|give|gave|given|дарить
9|make|made|made|делать
10|drink|drank|drunk|пить
3|go|went|gone|идти
0|send|sent|sent|отправлять
6|find|found|found|находить
15|see|saw|seen|видеть
8|come|came|come|приходить
5|sit|sat|sat|сидеть
14|put|put|put|класть
2|take|took|taken|брать
9|build|built|built|строить
1|tell|told|told|рассказывать
4|buy|bought|bought|покупать
6|hide|hid|hidden|прятать
8|fall|fell|fallen|падать
0|bring|brought|brought|приносить
8|win|won|won|побеждать
11|hang|hung|hung|вешать
3|leave|left|left|уезжать
1|draw|drew|drawn|рисовать
10|eat|ate|eaten|есть
13|ring|rang|rung|звонить
14|choose|chose|chosen|выбирать
13|strike|struck|struck|бить (о часах)
3|ride|rode|ridden|ехать верхом
2|forget|forgot|forgotten|забывать
4|freeze|froze|frozen|замерзать
7|break|broke|broken|ломать
9|throw|threw|thrown|бросать
4|keep|kept|kept|хранить
1|tear|tore|torn|рвать
12|grow|grew|grown|расти
8|wear|wore|worn|носить одежду
2|sell|sold|sold|продавать`);
function verb(l,k,rng){
 const row=verbPool[k],v=row.slice(1,4),i=l===0?1:l===1?(k%2?2:1):Math.floor(rng()*3),answer=v[i];
 const wrong=shuffle([...new Set([...v,verbPool[(k+5)%36][i+1],verbPool[(k+12)%36][i+1],verbPool[(k+19)%36][i+1]])].filter(w=>w!==answer),rng).slice(0,2);
 const shown=v.map((w,j)=>j===i?'?':w===answer?'•••':w);
 return {...str(row[4],answer,wrong,v.join(' · '),+row[0]),forms:shown,allForms:v,slot:i,voice:shown.map(w=>w==='?'||w==='•••'?'blank':w).join(', ')};
}
const times=[
 [['sunrise','at'],['Christmas Day','on'],['December','in'],['Monday morning','on'],['five o’clock','at'],['New Year’s Day','on'],['winter','in'],['night','at'],['the evening','in']],
 [['the end of December','at'],['New Year’s Eve','on'],['the morning of 1 January','on'],['half past eight','at'],['the afternoon','in'],['noon','at'],['the first day of winter','on'],['the middle of the night','in'],['2030','in']],
 [['We’ve lived here ___ 2020.','since','Since показывает, с какого момента длится действие.'],['I’ve been waiting ___ an hour.','for','For показывает, как долго длится действие.'],['The town is quiet ___ night.','at','Запомни сочетание at night.'],['Mia was born ___ 2014.','in','С годом ставим in.'],['We met ___ Christmas Eve.','on','С конкретным днём ставим on.'],['The show lasts ___ two hours.','for','For показывает, как долго длится действие.'],['We haven’t seen him ___ last year.','since','Since показывает, с какого момента длится действие.'],['I’ll be back ___ five minutes.','in','Через пять минут.'],['The clock rang ___ midnight.','at','В конкретный момент.']]
];
function direction(l,k,rng,v=1){
 const grid=shuffle([0,1,2,3,4,5,6,7,8,9,10,12,13,14,15],rng).slice(0,9);
 if(k%2){
  const [phrase,answer,why]=times[l][(Math.floor(k/2)+v-1)%times[l].length];
  const opts=l===2?['in','at','on','for','since']:['in','on','at'];
  const wrong=shuffle(opts.filter(w=>w!==answer&&!(phrase.startsWith('I’ll be back')&&w==='for')),rng).slice(0,2);
  return str(l===2?phrase:'___ '+phrase,answer,wrong,why||'At перед точным временем, on перед днём, in перед месяцем, сезоном или годом.',13)
 }
 const direction=['above','below','to the left of','to the right of'];
 const offsets=[-3,3,-1,1],words=['над','под','слева от','справа от'];
 const j=(k/2+(l===2?v-1:0))%4,center=4,locus=center+offsets[j],left=l===0?center:locus,right=l===0?locus:center;
 const target=l===0?j:direction.indexOf(direction[[1,0,3,2][j]]);
 const object=nouns[grid[right]],ref=nouns[grid[left]];
 if(l===2&&(k===0||k===10)){
  const t=k===0?[3,5]:[1,7];
  return {...str('The '+nouns[grid[4]]+' is ___ the '+nouns[grid[t[0]]]+' and the '+nouns[grid[t[1]]]+'.','between',['behind','outside'],'Between значит между. Проверь оба края ряда.',5),grid};
 }
 return {...str('The '+object+' is ___ the '+ref+'.',direction[target],direction.filter((x,i)=>i!==target),direction[target]+' значит '+words[target]+'.',5),grid}
}

const SW=()=>window.SnowWords?.selected?.()||[];
function series(id,l,v,useWords){
 const rand=seeded((kinds.indexOf(id)+1)*671+l*8701+v*17317);
 const mix=a=>shuffle(a,rand),qpick=q=>({...q,options:q.options?mix(q.options):undefined});
 switch(id){
  case 'test':return mix(grammar[l].map(row=>qpick(row[v-1])));
  case 'gifts':{
   const chosen=useWords?mix(SW()):[],pool=mix(grammar[l].map(row=>row[Math.floor(rand()*5)]));
   return mix(range(6)).map((place,k)=>{
    let q=pool[k];
    if(useWords&&chosen.length>=3){
     const w=chosen[k%chosen.length],wrong=mix([...new Set(chosen.map(t=>t.ru))].filter(t=>t!==w.ru)).slice(0,2);
     if(wrong.length===2)q={...str(w.en,w.ru,wrong,w.en+' · '+w.ru,5),translation:true,word:w}
    }
    return {...qpick(q),place,clue:l===3?['Look for a parcel tucked into the seat where a reader might curl up with a blanket.','Find the gift on the low wooden surface where you might set down your mug.','Choose the package almost concealed by the lowest evergreen branches.','Check the ledge above the flames, beyond the stockings on the left.','Search the narrow space beside the glass between the hearth and the fir tree.','Spot the parcel lying on the soft floor covering directly in front of the hearth.'][place]:parcels[place][l+2],hint:parcels[place][5]}
   })
  }
  case 'detective':return mix(range(8)).map(i=>qpick(detective(l,i,rand)));
  case 'safe':return range(6).map(i=>safe(l,i,rand));
  case 'editor':return mix(cards[l]).map(([img,ru,words])=>{
   const chunks=words.split('/'),ids=range(chunks.length),order=mix(ids);
   if(order.every((x,j)=>j===x))order.push(order.shift());
   return {img:+img,text:ru,answer:chunks.join(' '),chunks,order,why:'Послушай фразу и проверь порядок слов.'}
  });
  case 'verbs':return mix(range(12)).map(i=>qpick(verb(l,i+12*l,rand)));
  case 'prep':return mix(range(16)).map(i=>qpick(direction(l,i,rand,v)));
 }
}
let mode=kinds.includes(params.get('game'))?params.get('game'):'',l=levelIndex(params.get('level')),v=[1,2,3,4,5].includes(+params.get('v'))?+params.get('v'):1;
const timeslots=[0,60,120,180,300,600];
let seconds=timeslots.includes(+params.get('time'))?+params.get('time'):0,useWords=params.get('words')==='1'&&new Set(SW().map(w=>w.ru)).size>=3;
let session=null,clock=null,notice=0;
const state=()=>session.progress[session.index],item=()=>session.questions[session.index];

const summary=()=>session.progress.reduce((s,p)=>s+(p.ok?1:0),0);
const completed=()=>session.progress.filter(p=>p.done).length;
function url(id=mode){
 const path=new URL(location.href);
 ['game','level','v','time','words','set'].forEach(k=>path.searchParams.delete(k));path.hash='';
 if(id){
  path.searchParams.set('game',id);path.searchParams.set('level',rank[Math.min(l,levelFor(id).length-1)]);
  path.searchParams.set('v',v);
  if(seconds)path.searchParams.set('time',seconds);
  if(id==='gifts'&&useWords){path.searchParams.set('words','1');path.searchParams.set('set',window.SnowWords.token())}
 }
 return path.href
}
function sync(){try{history.replaceState(null,'',url())}catch{}}
function message(text){const box=$('hunt-toast');box.hidden=false;box.textContent=text;clearTimeout(notice);notice=setTimeout(()=>box.hidden=true,3200)}
const line=q=>q.forms?q.allForms.join(', '):q.chunks?q.answer:q.hints?q.text:q.translation?q.text:q.text.replace('___',q.answer);
function sentence(q){return q.forms?q.voice:q.clues?q.clues.join(' ')+' '+q.text:q.chunks?q.order.map(i=>q.chunks[i]).join(', '):q.text.replace('___',' blank ')}
function speak(t){
 try{
 if(window.SafariPlayer?.say){window.SafariPlayer.say(t);return}
 const a=new SpeechSynthesisUtterance(t);a.lang='en-GB';a.rate=.8;
 speechSynthesis.cancel();speechSynthesis.speak(a)
 }catch{message('Озвучка недоступна на этом устройстве.')}
}
function resetVoice(){try{window.speechSynthesis?.cancel()}catch{}}
function clockText(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function toTop(){if(root.getBoundingClientRect().top<-10)root.scrollIntoView({block:'start',behavior:'instant'})}
function park(){window.SafariPlayer?.hide?.();clearInterval(clock);session=null;resetVoice()}
function dashboard(){
 if(l===3)l=2;
 document.title='Бюро зимних тайн · Grammar Safari';
 root.innerHTML='<section class="paper"><div class="left"><div class="tag">Снежный город · Зимние задания</div><h1>Бюро зимних тайн</h1><p class="subtitle">Найди спрятанные свёртки, открой сейф или проверь показания свидетелей. Можно играть без таймера.</p><div class="row">'+btn('config:gifts','Искать подарки →','primary')+btn('config:test','Открыть тесты','bare')+'<a class="bare" href="?game=test&amp;level=B2">B2 · 5 вариантов →</a>'+'</div></div><div class="cover">'+pic(5)+'</div></section><div class="bar"><h2>Выбери дело</h2><div class="tools">'+rank.slice(0,3).map((s,i)=>btn('level:'+i,s,(i===l?'active ':'')+'slim',false,'aria-pressed="'+(l===i)+'"')).join('')+'</div></div><section class="tiles">'+kinds.map(id=>{
 const [name,img,desc,caption]=M[id];
 return '<a class="tile" href="'+esc(url(id))+'">'+pic(img)+'<div class="txt"><h3>'+name+'</h3><p>'+desc+'</p><div class="spread">'+caption+'<b>→</b></div></div></a>'
 }).join('')+'</section><div class="row"><a href="./index.html">← К другим зимним играм</a></div>';
}
const options=(id,title,choices,val)=>'<label>'+title+'<select id="'+id+'">'+choices.map(([i,t])=>'<option value="'+i+'" '+(String(i)===String(val)?'selected':'')+'>'+t+'</option>').join('')+'</select></label>';
const lessons={
 gifts:['Отгадай по короткой подсказке, где подарок. Затем открой его.','Найди подарок по описанию, затем реши задачу внутри.','Читай косвенные подсказки. В каждом свёртке спрятан вопрос.'],
 detective:['Два свидетеля уже всё рассказали. Вычисли третьего.','Узнай правду по двум уликам. Обрати внимание на not.','Сопоставь четыре отрицания и исключи невозможные варианты.'],
 safe:['Посчитай предметы трёх видов. Каждый ответ даёт цифру.','Сложи или вычти числа. Каждая строка даёт одну цифру.','Удвой, найди разницу, исключи лишнее. В коде четыре цифры.'],
 editor:['Простые фразы с am, is, are, can и have got.','Повтори прошедшее время, сравнения и вопросы.','Собери условные предложения и косвенные вопросы.'],
 verbs:['Восстанови вторую форму. Она нужна в Past Simple.','Выбирай между второй и третьей формами.','В каждой строке пропадает одна из трёх форм.'],
 prep:['Находи предметы и выбирай in, on, at.','Сравни расположение предметов и уточняй время.','Тренируй between, for, since и другие предлоги.'],
 test:['Базовые вопросы, формы глагола, артикли и предлоги.','Времена, вопросы, степени сравнения и предлоги.','Условные предложения, времена, герундий, инфинитив и вопросы.']
};
const size={gifts:6,detective:8,safe:6,editor:12,verbs:12,prep:16,test:12};
const back=()=>btn('menu','← Все дела','bare slim');
lessons.test.push('Инверсия, смешанные условия, модальные выводы, фразовые глаголы и времена Perfect.');
lessons.gifts.push('Разгадай шесть описаний и выбери подходящую форму по контексту.');
function levelFor(id){return id==='test'||id==='gifts'?rank:rank.slice(0,3)}
function config(){
 l=Math.min(l,levelFor(mode).length-1);
 const [name,img,desc]=M[mode],words=SW(),canWords=new Set(words.map(w=>w.ru)).size>=3;
 if(!canWords)useWords=false;
 document.title=name+' · Бюро зимних тайн';sync();
 const vocab=mode==='gifts'?'<div class="stack"><div class="form">'+options('hunt-bank','Вопросы в подарках',canWords?[[0,'Грамматика'],[1,'Мой словарь · '+words.length]]:[[0,'Грамматика']],+useWords)+'</div><p class="hint"><a class="gold" href="vocab.html">Выбрать слова →</a> '+(canWords?(useWords?'Уровень меняет только подсказки. Слова берём из твоего набора.':'Можно заменить вопросы словами из своего списка.'):'Отметь слова хотя бы с тремя разными переводами.')+'</p></div>':'';
 root.innerHTML='<div class="bar">'+back()+btn('share','Ссылка на этот вариант','bare slim')+'</div><section class="panel config">'+pic(img)+'<div class="stack"><div class="tag">'+size[mode]+' '+(mode==='prep'||mode==='test'||mode==='editor'||mode==='verbs'?'заданий':mode==='detective'?'расследований':mode==='safe'?'замков':'подарков')+' · '+rank[l]+'</div><h1>'+name+'</h1><p class="subtitle">'+desc+'</p><div class="form">'+options('hunt-level','Уровень',levelFor(mode).map((s,i)=>[i,s]),l)+options('hunt-variant','Вариант',range(5).map(i=>[i+1,'№ '+(i+1)]),v)+options('hunt-time','На всю игру',timeslots.map(s=>[s,s?s/60+' мин':'Без таймера']),seconds)+'</div>'+vocab+'<div class="notice">'+lessons[mode][l]+(seconds?' По сигналу игра завершится, ответы сохранятся в разборе.':'')+'</div><div class="row">'+btn('begin',mode==='test'?'Начать тест →':'Начать игру →','primary big')+'<span class="hint">'+(mode==='test'?'Ответ можно изменить до сдачи.':'Балл за ответ с первой попытки.')+'</span></div></div></section>'
}
function label(){return M[mode][0]+' · '+rank[l]+' · '+v+(mode==='gifts'&&useWords?' · Слова':'')+(seconds?' · '+seconds/60+' мин':'')}
function readCurrent(){
 if(!session||session.finished)return '';
 const q=item(),p=state();
 if(p.done&&mode!=='test')return q.clues?q.why:line(q);
 if(mode==='gifts'&&!p.opened)return q.clue;
 if(q.chunks&&p.order.length)return p.order.map(i=>q.chunks[i]).join(' ');
 return sentence(q)
}
function forward(){
 if(!session||dialog.open)return;
 if(session.finished)return route('nextgame');
 const p=state(),q=item();
 if(mode==='test'||p.done)return route('next');
 if(mode==='safe'&&p.code.length===q.hints.length||mode==='editor'&&p.order.length===q.chunks.length)return message('Проверь собранный ответ кнопкой под заданием.');
 message(mode==='gifts'&&!p.opened?'Сначала найди свёрток на картинке.':'Выполни задание, чтобы идти дальше.')
}
function begin(revisit=false){
 const questions=revisit?session.questions.filter((q,i)=>!session.progress[i].ok):series(mode,l,v,useWords);
 clearInterval(clock);resetVoice();
 session={questions,index:0,review:revisit,progress:questions.map(()=>({attempted:false,done:false,ok:false,choice:null,opened:false,nope:null,order:[],code:'',bad:[],feedback:'',hint:false})),finished:false,start:Date.now(),end:Date.now()+1000*seconds};
 if(!revisit)window.SafariPlayer?.start?.(label(),{read:readCurrent,next:forward,prev:()=>{if(session&&!dialog.open)route(session.finished?'leave':session.index?'prev':'exit')}});
 draw();toTop();
 if(seconds&&!revisit)clock=setInterval(tick,250)
}
const timed=()=>seconds>0&&!session.review;
function tick(){
 if(!session||session.finished||!timed())return;
 const left=Math.max(0,Math.ceil((session.end-Date.now())/1000)),elem=$('hunt-counter');
 if(elem){elem.textContent=clockText(left);elem.classList.toggle('urgent',left<16)}
 if(!left)end(true)
}
const color=['#1b958e','#b4435d','#2275ab','#804caa','#b83632','#1c8563'];
function parcel(j){
 const c=color[j];
 return '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M32 20C-4 9 23-5 32 20C42-7 69 11 32 20Z" stroke="#ffe2a1" stroke-width="4"/><path d="M7 27H57V57H7Z" fill="'+c+'" stroke="#ffe7bc" stroke-width="2"/><path d="M7 29H57V34H7Z" fill="#12153855"/><path d="M4 17H60V29H4Z" fill="'+c+'" stroke="#ffedd1" stroke-width="2"/><path d="M27 17H37V57H27Z" fill="#ffce71"/><path d="M27 18V57" stroke="#fff4ba" stroke-width="2"/><path d="M13 44H21M17 40V48M44 44H52M48 40V48" stroke="#ffdeb4" stroke-width="2"/></svg>'
}
function room(q,p){
 const found=session.progress.map((x,i)=>x.done?session.questions[i].place:-1);
 return '<div class="scene">'+pic(5)+parcels.map(([x,y,clue],j)=>{
 const done=found.includes(j),chosen=p.opened&&q.place===j;
 return btn('parcel:'+j,done?'✓':parcel(j),'parcel'+(done?' found':chosen?' chosen':p.nope===j?' nope':''),done||p.opened,'style="--xx:'+x+'%;--yy:'+y+'%" aria-label="Подарок '+(j+1)+'"')
 }).join('')+'</div>'
}
function prettyGrid(grid){return '<div class="objects">'+grid.map(i=>pic(i,'snow')).join('')+'</div>'}
function ledger(clues){return '<div class="ledger">'+clues.map((x,i)=>'<div><i>'+(i+1)+'</i>'+esc(x)+'</div>').join('')+'</div>'}
function answerButtons(q,p){
 return '<div class="answers">'+q.options.map((x,j)=>{
 let c=mode==='test'?p.choice===j?'active':'':p.done&&q.answer===x?'correct':p.bad.includes(j)?'incorrect':'';
 return btn('answer:'+j,esc(x),c,mode!=='test'&&(p.done||p.bad.includes(j)),'aria-pressed="'+(p.choice===j)+'"')
 }).join('')+'</div>'
}
function challenge(q,p){
 const voice=p.done&&mode!=='test'?'':say(readCurrent());
 let right='',left=pic(q.img??5);
 
 if(mode==='gifts'){
  left=p.opened?(q.word?window.SnowWords?.picture?.(q.word)||pic(q.img??5):pic(q.img??5)):room(q,p);
  right=!p.opened?'<div class="tag">Найди свёрток · '+(session.index+1)+'</div><h2 lang="en">'+esc(q.clue)+'</h2><p>Нажми на нужный свёрток в комнате.</p><div class="row">'+say(q.clue)+btn('hint','Подсказка','bare slim')+'</div>'+(p.hint?'<p>'+q.hint+'</p>':''):'<div class="tag">Свёрток найден</div>'+'<p>'+(q.translation?'Выбери перевод.':'Вставь пропущенное слово.')+'</p><h2 lang="en">'+esc(q.text)+'</h2><div>'+voice+'</div>'+answerButtons(q,p)
 }
 if(mode==='test')right='<div class="tag">Вариант '+v+' · Вопрос '+(session.index+1)+'</div><h2 lang="en">'+esc(q.text)+'</h2><div>'+voice+'</div>'+answerButtons(q,p)+'<p class="hint">Можно вернуться к любому номеру и исправить ответ.</p>';
 if(mode==='detective'){
  left='<div class="stack"><div class="evidence">'+cast.map((x,i)=>'<figure>'+pic(portraits[i])+'<figcaption>'+x+'</figcaption></figure>').join('')+'</div>'+ledger(q.clues)+'</div>';
  right='<div class="tag">'+q.objects+'</div><p>'+(q.brief||'У каждого только один ответ. Все три ответа разные.')+'</p><h2 lang="en">'+q.text+'</h2><div>'+voice+'</div>'+answerButtons(q,p)
 }
 if(mode==='safe'){
  left=prettyGrid(q.grid);
  right='<div class="spread"><h2>Введи код</h2>'+voice+'</div>'+ledger(q.hints)+'<div class="digits">'+q.hints.map((_,j)=>'<span class="'+(p.code.length===j?'next':'')+'">'+(p.code[j]??'·')+'</span>').join('')+'</div>';
  if(!p.done)right+='<div class="keys">'+range(10).map(i=>btn('digit:'+i,i,'',p.code.length>=q.hints.length)).join('')+'</div><div class="row">'+btn('erase','Стереть','bare slim',!p.code)+btn('check','Открыть замок','primary',p.code.length!==q.hints.length)+'</div>'
 }
 if(mode==='editor'){
  right='<div class="tag">Восстанови открытку</div><h2>'+q.text+'</h2><p>Нажимай на слова по порядку. Повторный клик вернёт слово.</p><div class="words">'+(p.order.length?p.order.map((i,j)=>btn('remove:'+j,esc(q.chunks[i]),'',p.done)).join(''):'Собери английскую фразу')+'</div>';
  if(!p.done)right+='<div class="row">'+q.order.map(i=>btn('chunk:'+i,esc(q.chunks[i]),'',p.order.includes(i))).join('')+'</div><div class="row">'+voice+btn('reset','Очистить','bare slim',!p.order.length)+btn('check','Проверить','primary',p.order.length!==q.chunks.length)+'</div>'
 }
 if(mode==='verbs'){
  right='<div class="tag">Восстанови форму глагола</div><h2>'+q.text+'</h2><div class="strip">'+q.forms.map((x,i)=>'<span class="'+(i===q.slot?'missing':'')+'"><small>'+['Глагол','Past Simple','Причастие'][i]+'</small>'+esc(p.done?q.allForms[i]:x)+'</span>').join('')+'</div>'+(!p.done?'<div>'+voice+'</div>':'')+answerButtons(q,p)
 }
 if(mode==='prep'){
  if(q.grid)left=prettyGrid(q.grid);
  right='<div class="tag">'+(q.grid?'Сверь полки':'Выбери предлог времени')+'</div><h2 lang="en">'+esc(q.text)+'</h2><div>'+voice+'</div>'+answerButtons(q,p)
 }
 if(p.done&&mode!=='test')right+='<div class="notice good" role="status"><b>'+(p.ok?'Верно с первой попытки!':'Теперь верно!')+'</b><br>'+esc(q.why)+'</div><div class="row">'+say(q.clues?q.why:line(q))+'<span class="hint">Повтори вслух</span></div>';
 else if(p.feedback)right+='<div class="notice bad" role="status">'+esc(p.feedback)+'</div>';
 return '<section class="panel puzzle">'+left+'<div class="stack">'+right+'</div></section>'
}
function draw(){
 const {questions,index,review}=session,q=item(),p=state(),count=questions.length,isTest=mode==='test',last=index===count-1;
 window.SafariPlayer?.setNav?.({prevLabel:index===0?'Настройки':'Назад',nextLabel:last?isTest?'Сдать тест':'К результату':'Дальше'});
 const meter='<div class="meter">'+session.progress.map((x,i)=>'<span class="'+(i===index?'current':x.done&&!isTest?(x.ok?'pass':'fail'):'')+'"'+(isTest&&x.done&&i!==index?' style="background:#91bad6"':'')+'></span>').join('')+'</div>';
 const bar='<div class="bar"><h2>'+M[mode][0]+'</h2><div class="tools"><span class="stat">'+(review?'Повтор':rank[l])+' · '+(index+1)+' / '+count+' · '+(isTest?'Ответов '+completed():'Баллы '+summary())+'</span>'+(timed()?'<b id="hunt-counter" class="digit">'+clockText(Math.max(0,Math.ceil((session.end-Date.now())/1000)))+'</b>':'')+btn('exit','К настройкам','bare slim')+'</div></div>';
 const numbers=isTest?'<div class="row">'+session.progress.map((x,i)=>btn('jump:'+i,(i+1)+(x.done?' •':''),'slim '+(i===index?'primary':'bare'))).join('')+'</div>':'';
 const left=btn('prev','← Назад','bare',index===0);
 root.innerHTML=bar+meter+challenge(q,p)+'<div class="foot">'+left+btn('next',last?isTest?'Сдать тест →':'К результату →':'Дальше →','primary',!isTest&&!p.done)+'</div>'+numbers;
}

function mark(correct,tip){
 const p=state();
 if(correct){p.done=true;p.ok=!p.attempted;p.feedback=''}
 else {p.attempted=true;p.feedback=tip}
}
function play(a,n){
 const p=state(),q=item();
 if(p.done&&mode!=='test')return;
 if(mode==='gifts'&&!p.opened){
  if(a==='hint')p.hint=true;
  if(a==='parcel'&&parcels[n]){
   if(n===q.place){p.opened=true;p.feedback='';p.nope=null}
   else{p.nope=n;p.searchMiss=true;p.feedback='Здесь другой свёрток. '+q.hint}
  }
  return
 }
 if(a==='answer'&&q.options&&q.options[n]!==undefined){
  p.choice=n;
  if(mode==='test'){p.ok=q.answer===q.options[n];p.done=true;return}
  if(q.answer===q.options[n])mark(true);
  else{
   p.bad.push(n);
   mark(false,q.clues?'Сверь свой ответ с каждой уликой по очереди.':q.translation?'Попробуй другой перевод.':q.forms?'Повтори три формы по порядку. '+q.why:q.why);
  }
  return
 }
 if(mode==='safe'){
  if(a==='digit'&&Number.isInteger(n)&&n>=0&&n<=9&&p.code.length<q.hints.length){p.code+=n;p.feedback=''}
  if(a==='erase'){p.code=p.code.slice(0,-1);p.feedback=''}
  if(a==='check'&&p.code.length===q.hints.length){
   const j=range(p.code.length).find(i=>q.answer[i]!==p.code[i]);
   if(j===undefined)mark(true);
   else{mark(false,'Проверь цифру № '+(j+1)+'. Пересчитай нужные предметы на полках.');p.code=p.code.slice(0,j)}
  }
 }
 if(mode==='editor'){
  if(a==='chunk'&&q.chunks[n]&&!p.order.includes(n)){p.order.push(n);p.feedback=''}
  if(a==='remove'&&p.order[n]!==undefined){p.order.splice(n,1);p.feedback=''}
  if(a==='reset'){p.order=[];p.feedback=''}
  if(a==='check'&&p.order.length===q.chunks.length){
   const j=p.order.findIndex((i,k)=>q.chunks[i]!==q.chunks[k]);
   if(j<0)mark(true);
   else{mark(false,'Проверь фрагмент № '+(j+1)+'. Верное начало осталось на месте.');p.order=p.order.slice(0,j)}
  }
 }
}
function ask(title,help,button){
 dialog.innerHTML='<h2>'+esc(title)+'</h2><p>'+esc(help)+'</p><div class="row">'+btn('close','Вернуться','bare')+button+'</div>';dialog.showModal()
}
function end(timeup=false){
 if(!session||session.finished)return;
 clearInterval(clock);session.finished=true;resetVoice();if(dialog.open)dialog.close();
 window.SafariPlayer?.setNav?.({prevLabel:'Настройки',nextLabel:'Следующая игра'});
 const n=session.questions.length,total=summary(),miss=n-total,elapsed=Math.min(timed()?seconds:Infinity,Math.max(1,Math.floor((Date.now()-session.start)/1000)));
 if(!session.review)window.SafariPlayer?.finish?.(label(),total,n);
 const list=session.questions.map((q,i)=>{
  const p=session.progress[i],exact=q.clues?q.answer:q.forms?q.allForms.join(' · '):q.chunks?q.answer:q.hints?'Код '+q.answer:q.translation?q.text+' · '+q.answer:q.text.replace('___',q.answer);
  const review=mode==='test'&&p.choice!==null?'Твой ответ: '+esc(q.options[p.choice]):p.done?(p.ok?'С первой попытки':'С повтором'):'Нет ответа';
  const search=mode==='gifts'?(p.opened?(p.searchMiss||p.hint?' · Свёрток с помощью':' · Свёрток самостоятельно'):' · Свёрток не найден'):'';
  return '<section><div><span class="'+(p.ok?'':'bad')+'">'+(i+1)+'. '+(p.ok?'✓ ':'')+review+search+'</span><b>'+esc(exact)+'</b><p>'+esc(q.why)+'</p></div>'+say(q.clues?q.why:line(q))+'</section>'
 }).join('');
 const step=kinds.indexOf(mode)+1,next=step<kinds.length?kinds[step]:kinds[0];
 const title=timeup?'Время вышло':miss?'Дело завершено':mode==='gifts'?'Все подарки открыты!':mode==='safe'?'Все сейфы открыты!':'Все ответы верны!';
 root.innerHTML='<section class="panel result">'+pic(miss?14:15)+'<div class="stack"><div class="tag">'+(session.review?'Повтор · Без нового места в рейтинге':esc(label()))+'</div><h1>'+title+'</h1><h2 class="gold">'+total+' из '+n+' · '+clockText(elapsed)+'</h2><p>'+(mode==='test'?'В разборе видно, как исправить ответ.':'Засчитаны ответы с первой попытки.')+'</p><div class="row">'+(miss?btn('review','Повторить ошибки →','primary'):'')+btn('nextgame',M[next][0]+' →',miss?'':'primary')+btn('again','Ещё вариант','bare')+back()+'</div></div></section><div class="line" style="margin-top:22px"><h2>Разбор ответов</h2></div><div class="checklist">'+list+'</div>';
 toTop()
}
function route(a,n){
 resetVoice();
 if(a==='close'){dialog.close();return}
 if(a==='end'){end();return}
 if(a==='leave'||a==='again'||a==='nextgame'||a==='config'||a==='menu'){
  if(dialog.open)dialog.close();
  park();
  if(a==='menu'){mode='';sync();dashboard()}
  else{
   if(a==='again')v=v%5+1;
   if(a==='nextgame')mode=kinds[(kinds.indexOf(mode)+1)%kinds.length];
   if(a==='config')mode=n;
   config()
  }
  toTop();return
 }
 if(a==='level'){l=+n;dashboard();return}
 if(a==='share'){
  const path=url();
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(path).then(()=>message('Ссылка на этот вариант скопирована.')).catch(()=>shareFallback(path));
  else shareFallback(path);return
 }
 if(a==='begin'||a==='review'){begin(a==='review');return}
 if(!session||session.finished)return;
 if(timed()&&Date.now()>=session.end){end(true);return}
 const p=state(),isTest=mode==='test';
 if(a==='exit'){ask('Вернуться к настройкам?','Этот раунд завершится без сохранения баллов.',btn('leave','Выйти','primary'));return}
 if(a==='next'&&(p.done||isTest)){
  if(session.index===session.questions.length-1){
   if(isTest&&completed()<session.questions.length)ask('Сдать тест с пропусками?','Без ответа осталось '+(session.questions.length-completed())+'. Пропуски не дадут баллов.',btn('end','Сдать тест','primary'));
   else end();
   return
  }
  session.index++;draw();toTop();return
 }
 if(a==='prev'||isTest&&a==='jump'){
  const index=a==='prev'?session.index-1:+n;
  if(session.questions[index])session.index=index;draw();toTop();return
 }
 play(a,+n);draw();
}
function shareFallback(path){
 dialog.innerHTML='<h2>Ссылка на вариант</h2><p>Выдели и скопируй ссылку.</p><input readonly style="width:100%;padding:12px;margin-bottom:12px" value="'+esc(path)+'">'+btn('close','Готово','primary');
 dialog.showModal();dialog.querySelector('input').select()
}
$('hunt').addEventListener('change',e=>{
 const id=e.target.id,val=+e.target.value;
 if(id==='hunt-level')l=val;
 else if(id==='hunt-variant')v=val;
 else if(id==='hunt-time')seconds=val;
 else if(id==='hunt-bank')useWords=!!val;
 else return;
 config();
});
$('hunt').addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 if(b.dataset.sound){speak(b.dataset.sound);return}
 if(!b.dataset.act)return;
 const [a,n]=b.dataset.act.split(':');route(a,n)
});
window.addEventListener('pagehide',resetVoice);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
if(mode)config();else dashboard();
})();


