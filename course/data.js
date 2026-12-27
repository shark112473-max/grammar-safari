'use strict';
const TrailData = (()=>{
const terms={
0:'lion|лев',1:'sad|грустный',2:'tired|уставший',3:'girl|девочка',4:'boy|мальчик',5:'elephant|слон',6:'mouse|мышь',7:'cheetah|гепард',8:'red|красный',9:'blue|синий',10:'tortoise|сухопутная черепаха',11:'monkey|обезьяна',12:'hot|жарко',13:'cold|холодно',14:'camel|верблюд',15:'thirsty|хочется пить',
16:'read|читать',17:'draw|рисовать',18:'eat|есть',19:'ride|ехать верхом или на велосипеде',20:'kick|пинать',21:'drink|пить',22:'guitar|гитара',23:'swim|плавать',24:'sleep|спать',25:'run|бегать',26:'jump|прыгать',27:'teeth|зубы',28:'dance|танцевать',29:'sing|петь',30:'kite|воздушный змей',31:'soup|суп',
32:'in|внутри',33:'on|на поверхности',34:'next to|рядом с',35:'between|между',36:'under|под',37:'duck|утка',38:'in front of|перед',39:'behind|позади',40:'apple|яблоко',41:'two apples|два яблока',42:'orange|апельсин',43:'three oranges|три апельсина',44:'umbrella|зонт',45:'two umbrellas|два зонта',46:'backpack|рюкзак',47:'three backpacks|три рюкзака',
48:'wet|мокрый',49:'dry|сухой',50:'dirty|грязный',51:'clean|чистый',52:'wash|мыть',53:'book|книга',54:'monkey|обезьяна',55:'drum|барабан',56:'paint|рисовать красками',57:'flowers|цветы',58:'sleep|спать',59:'balloon|воздушный шарик',60:'scooter|самокат',61:'banana|банан',62:'camera|фотоаппарат',63:'plane|самолёт',
64:'happy|радостная',65:'sad|грустная',66:'tired|уставшая',67:'girl|девочка',68:'happy|радостный',69:'sad|грустный',70:'tired|уставший',71:'boy|мальчик',72:'friends|друзья',73:'jeep|джип',74:'tired|уставшие',75:'sad|грустные',76:'animals|животные'
};
const rows=[
['be','Am, is, are','Кастинг в команду','Представь себя и опиши настроение команды.',[64,65,66,48,50,51],'I am. He, she, it + is. You, we, they + are. Для вопроса перенеси am, is или are в начало.','I am the team captain.','Покажите на героя, потом на группу. Попросите заменить имя на he или she, а два имени на they.'],
['simple','Present Simple','Тайное расписание','Расскажи о привычках и задай вопрос о распорядке дня.',[16,17,20,23,27,29],'После he, she, it добавляй к действию -s или -es. В вопросе с does и после does not верни глагол без окончания.','Kim draws maps every Tuesday.','Раздайте роли Kim и её друзья. Назовите действие, меняйте героя и слушайте, появляется ли окончание.'],
['continuous','Present Continuous','Прямой эфир','Опиши, чем занят герой прямо сейчас.',[19,21,26,28,52,56],'Для действия сейчас нужны две части. Выбери am, is или are, затем добавь глагол с -ing.','Look! The team is dancing.','Покажите действие без слов. Поднимите два пальца как напоминание о двух частях формы.'],
['mixed','Обычно или сейчас?','Две камеры','Отличи привычку от действия в момент речи.',[18,24,25,30,31,53],'Every week и usually часто говорят о привычке. С now и Look! здесь нужно am, is или are и действие с -ing.','We usually read, but now we are running.','Нарисуйте календарь и камеру. Пусть ученик сначала укажет на один из значков, затем построит фразу.'],
['past','Past Simple','Вчерашняя находка','Восстанови события вчерашнего дня.',[6,11,16,25,60,62],'Для прошедшего времени добавь -ed или возьми особую форму, например see → saw. После did и did not ставь начальную форму.','We found a key yesterday.','Выделите вчера на линии времени. Сравните saw и did not see, дайте ребёнку озвучить обе фразы.'],
['perfect','Present Perfect','Коллекция достижений','Расскажи об опыте и о том, что уже готово.',[11,22,23,53,56,63],'I, we, you, they + have. He, she, it + has. Затем нужна третья форма, например seen, made, done. Ever спрашивает об опыте.','I have just made a paper plane.','Положите на стол три жетона опыта. За каждую фразу с have или has и третьей формой выдайте жетон.'],
['future','Future Simple','Прогноз для лагеря','Предскажи, что случится, и предложи помощь.',[8,9,13,44,46,57],'После will и will not идёт глагол без окончаний. В вопросе will ставим перед героем.','I will carry the blue bag.','Разыграйте роль помощника. Покажите тяжёлый рюкзак, попросите предложить помощь с I will.'],
['articles','Артикли','Потерянный багаж','Различи первое упоминание, знакомую вещь и общее значение.',[40,42,44,46,55,61],'A и an нужны для одного нового предмета. Выбирай по первому звуку. The указывает на уже понятный предмет. Знак Ø означает пропуск артикля.','I see a drum. The drum is red.','Покажите вещь впервые, спрячьте и спросите про неё. Сравните a drum и the drum. Про бананы вообще скажите I like bananas.'],
['number','Один или несколько?','Бюро подсчёта','Назови один предмет и целую группу.',[40,41,42,43,44,45],'Чаще всего добавляем -s. После x, ch, sh обычно -es. Есть особые формы, например mouse → mice, child → children.','One box, two boxes.','Меняйте количество пальцами. Отдельно сыграйте с формами mouse и mice без подсказки на доске.'],
['demonstratives','This, that, these, those','Здесь и на горизонте','Покажи один или несколько предметов рядом и вдали.',[40,41,44,45,46,47],'Один рядом → this, один далеко → that. Несколько рядом → these, несколько далеко → those.','These are my boots here.','Подвиньте к камере один карандаш и два карандаша. Отодвиньте их и попросите поменять указательное слово.'],
['there','There is / There are','Склад экспедиции','Скажи, что находится в комнате и чего там нет.',[37,43,45,46,47,55],'There is указывает на один предмет или вещество. There are указывает на несколько. Для вопроса начни с Is there или Are there.','There are two tents by the lake.','Дайте ученику десять секунд рассмотреть полку. Скройте картинку и попросите назвать две вещи по памяти.'],
['have','Have got / Has got','Чей рюкзак?','Выясни, у кого что есть.',[22,30,46,55,59,62],'I, you, we, they + have got. He, she, it + has got. Для вопроса перенеси have или has в начало.','My sister has got a camera.','У каждого игрока своя скрытая вещь. Предложите угадать её вопросом Have you got …?'],
['comparative','Сравнительная степень','Гонки по саванне','Сравни пару участников, их размер и скорость.',[5,6,7,10,19,60],'Чтобы сравнить двух, используй faster than или more careful than. Big → bigger. Good → better.','A horse is faster than a snail.','Дайте конкретные числа, например 8 и 5 очков. Попросите поменять героев местами и подобрать обратный признак.'],
['superlative','Превосходная степень','Лига рекордов','Найди рекордсмена среди трёх и более участников.',[0,5,6,7,10,14],'Для рекорда в группе обычно нужны the и -est или the most. Good → the best. Big → the biggest.','The green tent is the smallest of the three.','Запишите три результата. Просите произносить the вместе с формой прилагательного.'],
['degrees','Степени сравнения','Спортивный турнир','Сравни двух, выбери рекордсмена или укажи равенство.',[8,9,19,25,26,60],'С than сравниваем двух. В группе выбираем the fastest. Если результаты равны, используй as fast as.','The red car is as fast as the blue car.','Чередуйте две, три и две равные цифры. Пусть ученик объяснит выбор than, the или as … as.'],
['place','Предлоги места','Где тайник?','Определи положение вещи относительно других предметов.',[32,33,34,35,36,39],'In значит внутри, on значит на поверхности, under значит под. Behind указывает на место сзади, between на положение между предметами.','The scarf is between two bags.','Переставляйте ручку относительно книги. После трёх ходов отдайте ученику роль ведущего.'],
['time','Предлоги времени','Календарь событий','Назначь встречу в нужный час, день и месяц.',[13,16,20,23,24,57],'At ставим перед точным временем, on перед днём или датой, in перед месяцем, сезоном или частью дня. Запомни at night.','The race starts at ten on Friday.','Запишите три строки с часом, днём и месяцем. Ученик выбирает предлог до того, как произнесёт всю фразу.'],
['motion','Предлоги движения','Карта маршрута','Расскажи, куда движется герой и что он преодолевает.',[19,23,25,26,60,63],'Into означает внутрь, out of означает наружу, across ведёт на другую сторону, through ведёт сквозь что-то. Over значит через препятствие сверху.','The kite flies over a wall.','Перемещайте фишку по нарисованной карте. Разведите across для открытого места и through для тоннеля.']
];
const lessons=rows.map(([id,title,story,goal,images,rule,example,teacher])=>({id,title,story,goal,images,rule,example,teacher,vocab:images.map(i=>terms[i].split('|'))}));
const lines={
be:`I [am|is|are] a new guide. / Я новый проводник.
Our helmets [are|am|is] green. / Наши шлемы зелёные.
Zoe [is|are|am] very happy. / Зои очень рада.
My shoes [are|is|am] wet. / Мои ботинки мокрые.
The little tent [is|am|are] clean. / Маленькая палатка чистая.
[Are|Is|Am] we late for the show? / Мы опоздали на представление?
I [am|are|is] not sad about the rain. / Мне не грустно из-за дождя.
[Is|Are|Am] your bike dirty? / Твой велосипед грязный?
You [are|is|am] my partner. / Ты мой напарник.
Our coach [is|are|am] not tired. / Наш тренер не устал.
[Am|Are|Is] I on your team? / Я в твоей команде?
Sam and I [are|is|am] ready to go. / Мы с Сэмом готовы идти.`,
simple:`Kim [draws|draw|drawing] maps after school. / Ким рисует карты после школы.
The twins [read|reads|reading] comics on Fridays. / Близнецы читают комиксы по пятницам.
I [swim|swims|swimming] before breakfast. / Я плаваю перед завтраком.
Our team [meets|meeting|is meet] at noon. / Наша команда встречается в полдень.
My cat [watches|watch|watchs] birds every morning. / Мой кот каждое утро наблюдает за птицами.
[Does|Do|Is] Ruby sing at school? / Руби поёт в школе?
We do not [kick|kicks|kicking] the ball inside. / Мы не пинаем мяч в помещении.
[Do|Does|Are] you clean your boots? / Ты чистишь ботинки?
Max [brushes|brush|brushs] his teeth twice a day. / Макс чистит зубы дважды в день.
My brother [does not|do not|is not] collect coins. / Мой брат не собирает монеты.
Does he [carry|carries|carrying] a bag? / Он носит сумку?
Ivy and Bea [play|plays|playing] chess on Sundays. / Айви и Беа играют в шахматы по воскресеньям.`,
continuous:`I [am|is|are] washing a cup now. / Сейчас я мою чашку.
Look! Zoe is [riding|rideing|rides] a pony. / Смотри! Зои едет на пони.
The twins [are|am|is] painting a gate. / Близнецы сейчас красят ворота.
Our dog is [jumping|jump|jumps] now. / Наша собака сейчас прыгает.
The ducks are [drinking|drink|drinks] water. / Утки сейчас пьют воду.
[Is|Does|Are] Dad dancing now? / Папа сейчас танцует?
We are not [running|runing|run] at the moment. / В данный момент мы не бежим.
[Are|Do|Is] the kids making a tent? / Дети сейчас ставят палатку?
My friend is [sitting|siting|sit] on a log. / Мой друг сейчас сидит на бревне.
I [am not|do not|is not] sleeping. / Я сейчас не сплю.
What [are|do|is] you drawing? / Что ты сейчас рисуешь?
Tom and I are [writing|writeing|write] a song. / Мы с Томом сейчас пишем песню.`,
mixed:`Max usually [runs|is running|run] before school. / Обычно Макс бегает перед школой.
Look! He [is flying|flies|fly] a kite. / Смотри! Сейчас он запускает змея.
I [eat|am eating|eats] soup every Friday. / Я ем суп каждую пятницу.
Be quiet! The cat [is sleeping|sleeps|sleep] now. / Тише! Кот сейчас спит.
My sisters always [read|reads|are reading] before bed. / У моих сестёр привычка читать перед сном.
[Are|Do|Does] you eating now? / Ты сейчас ешь?
We [do not|are not|does not] cook on Mondays. / Мы не готовим по понедельникам.
[Does|Is|Do] Nora play chess every week? / Нора играет в шахматы каждую неделю?
Listen! Someone [is singing|sings|sing] outside. / Слушай! Кто-то сейчас поёт на улице.
My dog [is not|does not|do not] barking right now. / Моя собака сейчас не лает.
What [do|are|does] you usually drink? / Что ты обычно пьёшь?
Today we are camping, but we usually [stay|are staying|stays] at home. / Сегодня мы в походе, но обычно остаёмся дома.`,
past:`We [found|find|finding] a photo yesterday. / Вчера мы нашли фотографию.
Rita [rode|rides|ridden] her scooter on Sunday. / В прошлое воскресенье Рита каталась на самокате.
I [saw|see|seen] a mouse last night. / Прошлой ночью я увидел мышку.
Two monkeys [jumped|jump|jumps] over a bag yesterday. / Вчера две обезьянки перепрыгнули через сумку.
Felix [ran|run|runs] to the gate an hour ago. / Час назад Феликс побежал к воротам.
[Did|Do|Does] you call the guide yesterday? / Ты вчера позвонил проводнику?
I did not [take|took|taken] the camera. / Я не взял фотоаппарат.
Where did the mouse [go|went|gone]? / Куда побежала мышка?
My boots [were|was|are] wet yesterday. / Вчера мои ботинки были мокрыми.
The film [was|were|is] not long last night. / Вчера вечером фильм был недолгим.
Did Maya [open|opened|opens] the box? / Майя открыла коробку?
After lunch yesterday, we [wrote|write|written] a note. / Вчера после обеда мы написали записку.`,
perfect:`I [have|has|am] just built a tower. / Я только что построил башню.
Zac has [made|make|making] a paper plane. / Зак уже сделал бумажный самолёт.
The girls [have|has|are] already painted the wall. / Девочки уже покрасили стену.
My uncle has [seen|saw|see] a wild monkey. / Мой дядя видел дикую обезьяну.
We have never [swum|swam|swim] in a lake. / Мы никогда не плавали в озере.
[Has|Have|Is] your brother ever played the guitar? / Твой брат когда-нибудь играл на гитаре?
I have not [written|wrote|write] the last page yet. / Я ещё не написал последнюю страницу.
[Have|Has|Do] you ever met a pilot? / Ты когда-нибудь встречал лётчика?
My cat has [eaten|ate|eat] my sandwich! / Мой кот съел мой бутерброд!
Ella [has not|have not|does not] finished her book yet. / Элла ещё не закончила книгу.
Has Oli [taken|took|take] a photo yet? / Оли уже сделал фотографию?
We have just [won|win|winning] a prize. / Мы только что выиграли приз.`,
future:`I [will|am|do] carry your backpack. / Я понесу твой рюкзак.
The sky is dark. It will [rain|rains|raining] soon. / Небо тёмное. Скоро пойдёт дождь.
Our guide [will|is|does] bring a red flag tomorrow. / Завтра проводник принесёт красный флаг.
You will [need|needs|needing] an umbrella. / Тебе понадобится зонт.
I think our flowers [will|are|do] grow fast. / Думаю, наши цветы будут быстро расти.
[Will|Is|Does] Leo help us tomorrow? / Лёва поможет нам завтра?
We will not [forget|forgets|forgot] the blue tent. / Мы не забудем синюю палатку.
Where will the team [stay|stays|stayed]? / Где остановится команда?
It will [be|is|are] cold tonight. / Сегодня вечером будет холодно.
I promise I [will not|am not|does not] tell anyone. / Обещаю, я никому не расскажу.
Will these boots [fit|fits|fitting] me? / Эти ботинки будут мне впору?
Maybe my friends will [come|comes|came] too. / Может быть, мои друзья тоже придут.`,
articles:`I see [an|a|Ø] empty boat. / Я впервые вижу какую-то пустую лодку.
A bell rings. [The|An|Ø] bell is loud. / Звонит колокольчик. Этот колокольчик громкий.
I like [Ø|a|an] bananas. / Я люблю бананы вообще.
She finds [a|an|Ø] red umbrella. / Она находит какой-то красный зонт.
He needs [an|a|Ø] orange backpack. / Ему нужен какой-нибудь оранжевый рюкзак.
Is it [a|an|Ø] drum? / Это барабан?
We do not drink [Ø|a|an] milk. / Мы вообще не пьём молоко.
Where is [the|an|Ø] key to this one door? / Где тот самый ключ от этой двери?
Here is [an|a|Ø] apple for you. / Вот тебе одно яблоко.
I have a dog. [The|An|Ø] dog is not big. / У меня есть собака. Эта собака небольшая.
Do you play [Ø|a|an] tennis? / Ты играешь в теннис?
An owl sits by a lamp. [The|Ø|A] owl is white. / У лампы сидит сова. Эта сова белая.`,
number:`I can see three [foxes|fox|foxs]. / Я вижу трёх лис.
There is one [orange|oranges|orangs] left. / Остался один апельсин.
The cat sees two [mice|mouse|mouses]. / Кот видит двух мышек.
I pack five [apples|apple|appls]. / Я складываю пять яблок.
Our coach has two [watches|watchs|watch]. / У тренера двое часов.
Are these your [boxes|boxs|box]? / Это твои коробки?
We have only one [umbrella|umbrellas|umbrellaes]. / У нас всего один зонт.
How many [children|childs|child] are here? / Сколько здесь детей?
I have two little [puppies|puppys|puppy]. / У меня два маленьких щенка.
There are no [buses|bus|buss] today. / Сегодня нет автобусов.
Is that a shark [tooth|teeth|tooths]? / Это зуб акулы?
My [feet|foot|foots] are cold. / У меня замёрзли ноги.`,
demonstratives:`[This|These|Those] apple here is mine. / Вот это яблоко рядом моё.
[Those|That|This] tents over there are ours. / Вон те палатки вдали наши.
[That|These|Those] hill in the distance is high. / Вон тот холм вдали высокий.
[These|This|That] maps here are new. / Вот эти карты рядом новые.
Look at [those|that|this] birds far away. / Посмотри на тех птиц вдалеке.
Is [this|these|those] your pen here in my hand? / Эта ручка у меня в руке твоя?
[That|Those|These] backpack over there is not mine. / Вон тот рюкзак не мой.
Are [these|this|that] your keys here? / Эти ключи здесь твои?
I like [this|these|those] umbrella here. / Мне нравится вот этот зонт рядом.
[Those|That|This] boots across the river are not wet. / Вон те ботинки за рекой не мокрые.
What is [that|these|those] light far away? / Что за огонёк там вдали?
Take [these|this|that] two apples here. / Возьми эти два яблока рядом.`,
there:`There [is|are|am] a drum in the tent. / В палатке есть барабан.
There [are|is|am] four ducks in the pond. / В пруду четыре утки.
There [is|are|be] some juice in the bottle. / В бутылке есть немного сока.
There [are|is|am] two umbrellas by the stairs. / У лестницы два зонта.
There [is|are|be] a little hole in my backpack. / В моём рюкзаке маленькая дырка.
[Are|Is|Am] there any oranges in the bowl? / В миске есть апельсины?
There [are|is|am] no tickets left. / Билетов больше нет.
[Is|Are|Am] there a playground nearby? / Поблизости есть площадка?
There [is|are|am] a blue cup next to the sink. / Рядом с раковиной синяя чашка.
There [is|are|be] not much snow here. / Здесь мало снега.
How many tents [are|is|am] there? / Сколько тут палаток?
There [are|is|be] three backpacks on the floor. / На полу три рюкзака.`,
have:`We [have|has|are] got a new map. / У нас есть новая карта.
My aunt [has|have|is] got a yellow camera. / У моей тёти есть жёлтый фотоаппарат.
I [have|has|am] got a silver kite. / У меня есть серебристый воздушный змей.
Their rabbit [has|have|is] got long ears. / У их кролика длинные уши.
The twins [have|has|are] got a guitar. / У близнецов есть гитара.
[Has|Have|Does] Eva got a drum? / У Евы есть барабан?
My dog [has not|have not|is not] got a ball. / У моей собаки нет мяча.
[Have|Has|Do] you got my ticket? / У тебя мой билет?
The bus [has|have|is] got a green door. / У автобуса зелёная дверь.
We [have not|has not|are not] got a balloon. / У нас нет воздушного шарика.
What [has|have|does] your sister got in her bag? / Что у твоей сестры в сумке?
You and I [have|has|are] got the same backpack. / У нас с тобой одинаковые рюкзаки.`,
comparative:`A cheetah is [faster|fast|fastest] than a mouse. / Гепард быстрее мышки.
My scooter is [newer|new|newest] than yours. / Мой самокат новее твоего.
This elephant is [bigger|biggest|big] than that horse. / Этот слон крупнее той лошади.
Blue Hill is [higher|high|highest] than Red Hill. / Синий холм выше Красного.
The second ride is [more exciting|most exciting|exciting] than the first. / Вторая поездка интереснее первой.
Is a tortoise [slower|slow|slowest] than a rabbit? / Черепаха медленнее кролика?
This game is not [easier|easy|easiest] than that one. / Эта игра не легче той.
Which bag is [heavier|heavy|heaviest] than mine? / Какая сумка тяжелее моей?
The new track is [better|good|best] than the old one. / Новая трасса лучше старой.
The green bike is [less expensive|least expensive|cheap] than the red one. / Зелёный велосипед дешевле красного.
Is Kim [taller|tallest|tall] than her brother? / Ким выше своего брата?
This path is [worse|bad|worst] than the first. / Эта тропа хуже первой.`,
superlative:`Pip is the [smallest|smaller|more small] of the four monkeys. / Пип самый маленький из четырёх обезьян.
This is the [best|better|most good] photo in the album. / Это лучшая фотография в альбоме.
Uma has the [longest|longer|most long] tail of all. / У Умы самый длинный хвост из всех.
Our cheetah is the [fastest|faster|most fast] in the park. / Наш гепард самый быстрый в парке.
Zoe is the [most careful|more careful|carefulest] of the three guides. / Зои самая осторожная из трёх проводников.
Which is the [biggest|bigger|bigest] animal here? / Какое животное здесь самое крупное?
That camel is not the [tallest|taller|most tall] in the group. / Тот верблюд не самый высокий в группе.
Who is the [funniest|funnier|funnyest] player on our team? / Кто самый смешной игрок в нашей команде?
June is the [hottest|hotter|hotest] month here. / Здесь июнь самый жаркий месяц.
This is the [worst|worse|baddest] day of the trip. / Это худший день поездки.
Is this the [most beautiful|more beautiful|beautifulest] shell on the beach? / Это самая красивая ракушка на пляже?
Ben has the [heaviest|heavier|heavyest] bag in the class. / У Бена самая тяжёлая сумка в классе.`,
degrees:`Max runs [faster|fastest|fast] than his dad. / Макс бегает быстрее папы.
The blue bike is the [newest|newer|more new] of the three. / Синий велосипед самый новый из трёх.
My scooter is as [old|older|oldest] as yours. / Мой самокат такой же старый, как твой.
The red car is [more expensive|most expensive|expensiver] than the blue one. / Красная машина дороже синей.
Ann is the [best|better|most good] jumper on the team. / Энн лучше всех в команде прыгает.
Is this wall as [high|higher|highest] as that one? / Эта стена такая же высокая, как та?
My bike is not as [heavy|heavier|heaviest] as his. / Мой велосипед не такой тяжёлый, как его.
Which track is [shorter|shortest|short] than ours? / Какая трасса короче нашей?
This is the [most difficult|more difficult|difficulter] race of all. / Это самая трудная из всех гонок.
Finn is [younger|youngest|young] than Mia. / Финн младше Мии.
Who is the [strongest|stronger|most strong] in the club? / Кто самый сильный в клубе?
Our teams are as [good|better|best] as theirs. / Наши команды так же хороши, как их команды.`,
place:`My ticket is [in|on|under] my pocket. / Мой билет внутри кармана.
A red cap is [on|in|behind] the bench. / Красная кепка лежит на скамейке.
The drum is [under|on|between] the table. / Барабан под столом.
Two frogs sit [next to|in|above] the pond. / Две лягушки сидят рядом с прудом.
A lamp hangs [above|under|in] the map. / Лампа висит над картой.
Is the tent [behind|between|on] the bus? / Палатка позади автобуса?
My shoes are not [in front of|under|behind] the door. / Мои ботинки не перед дверью.
Is the key [between|in|under] the two cups? / Ключ между двумя чашками?
Your phone is [next to|inside|behind] the book. / Твой телефон рядом с книгой.
The mouse is hiding [behind|on|above] a boot. / Мышка прячется за ботинком.
Are the apples [in|behind|under] the basket? / Яблоки внутри корзины?
The blue bag is [between|above|behind] the bed and the desk. / Синяя сумка между кроватью и столом.`,
time:`We start [at|on|in] seven. / Мы начинаем в семь.
Nora swims [on|in|at] Wednesday. / Нора плавает в среду.
The flowers open [in|at|on] spring. / Цветы раскрываются весной.
I read [in|on|at] the evening. / Я читаю вечером.
They play football [on|in|at] Friday morning. / Они играют в футбол в пятницу утром.
Does the club meet [at|in|on] noon? / Клуб собирается в полдень?
Bats do not sleep [at|in|on] night. / Летучие мыши не спят ночью.
Is your birthday [in|at|on] July? / Твой день рождения в июле?
Our party is [on|in|at] 12 May. / Наша вечеринка 12 мая.
I drink tea [in|at|on] the afternoon. / Я пью чай после обеда.
Can you come [at|in|on] half past two? / Ты можешь прийти в половине третьего?
It was cold [in|on|at] December. / В декабре было холодно.`,
motion:`We walk [through|along|over] a dark tunnel. / Мы проходим сквозь тёмный тоннель.
The fox jumps [over|into|along] the fence. / Лиса перепрыгивает через забор.
I ride [along|across|into] the river. / Я еду вдоль реки.
A frog jumps [into|out of|past] the pool. / Лягушка прыгает в бассейн.
The pilot flies [from|to|through] London to Rome. / Пилот летит из Лондона в Рим.
Can you swim [across|along|into] the lake? / Можешь переплыть озеро с одного берега на другой?
Do not run [out of|into|towards] the classroom. / Не выбегай из класса.
Does the bus go [past|up|into] our school? / Автобус проезжает мимо нашей школы?
The baby crawls [towards|out of|through] the ball. / Малыш ползёт к мячу.
A squirrel runs [up|down|under] the tree. / Белка бежит вверх по дереву.
Can we go [down|up|past] the hill on our scooters? / Можно нам съехать с горки на самокатах?
The runners go [around|through|into] the pond. / Бегуны огибают пруд.`
};
const stories={
be:`I [am] a {pilot}. / What is my job? / cook / Я пилот.
My name [is] {Meg}. / What is my name? / May / Меня зовут Мэг.
My two friends [are] {twins}. / Who are my friends? / cousins / Мои подруги близнецы.
We [are] ready for a {flight}. / What are we ready for? / race / Мы готовы к полёту.`,
simple:`Lena [lives] near a {forest}. / Where does Lena live? / beach / Лена живёт у леса.
She [draws] a {bird} every day. / What does she draw? / fish / Каждый день она рисует птицу.
Her friends [make] a {book} from the pictures. / What do her friends make? / poster / Друзья делают из рисунков книгу.
They [give] it to their {teacher}. / Who gets the book? / coach / Они дарят её учителю.`,
continuous:`Nico [is] making a {cake}. / What is Nico making? / pizza / Нико сейчас готовит торт.
His sisters are [cutting] {apples}. / What are they cutting? / pears / Его сёстры режут яблоки.
Mum and Dad [are] decorating the {kitchen}. / What are they decorating? / garden / Мама с папой украшают кухню.
I am [writing] a card for {Gran}. / Who is the card for? / Max / Я пишу открытку бабушке.`,
mixed:`Tess usually [walks] to {school}. / Where does Tess walk? / camp / Тесс обычно ходит в школу пешком.
Today she [is riding] a {bike}. / What is she riding today? / scooter / Сегодня она едет на велосипеде.
Her friends usually [take] the {bus}. / What do her friends usually take? / train / Друзья обычно едут на автобусе.
Now they [are waiting] at the {gate}. / Where are they waiting now? / bridge / Сейчас они ждут у ворот.`,
past:`Yesterday we [went] to the {beach}. / Where did we go? / zoo / Вчера мы отправились на пляж.
A wave [carried] a {bottle} to us. / What did the wave bring? / shell / Волна принесла нам бутылку.
I [found] a {map} inside. / What did I find? / key / Внутри я нашёл карту.
We [followed] it to a {cave}. / Where did the map lead us? / house / Мы пошли по карте к пещере.`,
perfect:`Our class [has] just opened a {museum}. / What has our class opened? / shop / Наш класс только что открыл музей.
Bo and Eva [have] painted a giant {whale}. / What have Bo and Eva painted? / shark / Бо и Ева нарисовали огромного кита.
I have [made] a model of a {ship}. / What have I made a model of? / plane / Я сделал модель корабля.
We have already [sold] {ten} tickets. / How many tickets have we sold? / six / Мы уже продали десять билетов.`,
future:`I [will] organise a {show}. / What will I organise? / picnic / Я организую представление.
Max will [bring] his {drum}. / What will Max bring? / guitar / Макс принесёт барабан.
The twins will [sing] a song about {stars}. / What will the song be about? / cars / Близнецы споют песню о звёздах.
Our guests will [sit] in the {garden}. / Where will the guests sit? / hall / Гости будут сидеть в саду.`,
articles:`I find [a] {bag} at the station. / What do I find? / box / На станции я нахожу сумку.
[The] bag is {yellow}. / What colour is it? / pink / Сумка жёлтая.
Inside there is [an] old {ticket}. / What is inside? / map / Внутри старый билет.
It is for [a] {circus} in town. / What is the ticket for? / concert / Это билет в городской цирк.`,
number:`At the farm we see {two} [ponies]. / How many ponies do we see? / five / На ферме мы видим двух пони.
One [child] feeds them {carrots}. / What do the ponies eat? / apples / Один ребёнок кормит их морковкой.
Three [mice] run into a {hole}. / Where do the mice run? / box / Три мышки забегают в норку.
Two [geese] swim in the {pond}. / Where do the geese swim? / lake / Два гуся плавают в пруду.`,
demonstratives:`[This] hat here is {mine}. / Whose hat is here? / yours / Вот эта шапка моя.
[These] boots here are {red}. / What colour are the boots here? / blue / Эти сапоги красные.
[That] boat over there is {empty}. / What is the boat like? / full / Вон та лодка пустая.
[Those] bags over there belong to {Finn}. / Who owns the bags over there? / Mo / Вон те сумки принадлежат Финну.`,
there:`There [is] a {tree} near our school. / What is near the school? / tower / Возле нашей школы стоит дерево.
There [are] two {nests} in it. / What is in the tree? / kites / На нём два гнезда.
There [are] {six} eggs in one nest. / How many eggs are in one nest? / four / В одном гнезде шесть яиц.
There [is] a {feather} under the tree. / What is under the tree? / stone / Под деревом лежит перо.`,
have:`My cousins [have] got a {tent}. / What have my cousins got? / boat / У моего двоюродного брата и моей двоюродной сестры есть палатка.
Kai [has] got a {torch}. / What has Kai got? / rope / У Кая есть фонарик.
I [have] got a box of {biscuits}. / What is in my box? / grapes / У меня коробка печенья.
Our dog [has] got a blanket and a {toy}. / What has the dog got with the blanket? / ball / У нашей собаки есть одеяло и игрушка.`,
comparative:`The {red} boat is [bigger] than the blue boat. / What colour is the bigger boat? / blue / Красная лодка больше синей.
The blue boat is [faster] than the {green} boat. / Which boat is slower than the blue boat? / yellow / Синяя лодка быстрее зелёной.
Our {car} is [older] than all three boats. / What is older than the boats? / bike / Наша машина старше всех трёх лодок.
The boats are [more colourful] than our {bus}. / What is less colourful than the boats? / van / Лодки ярче нашего автобуса.`,
superlative:`In our band {Lily} is the [youngest]. / Who is the youngest? / Alex / В нашей группе Лили младше всех.
{Aron} has the [biggest] guitar. / Who has the biggest guitar? / Jen / У Арона самая большая гитара.
The [loudest] instrument is the {drum}. / Which instrument is the loudest? / flute / Самый громкий инструмент - барабан.
Our [best] song is about {rain}. / What is our best song about? / snow / Наша лучшая песня о дожде.`,
degrees:`At camp my {tent} is [bigger] than your tent. / What is bigger than yours? / bag / В лагере моя палатка больше твоей.
Our bags are as [heavy] as two {rocks}. / What are the bags as heavy as? / feathers / Наши сумки такие же тяжёлые, как два камня.
{Ada} is the [strongest] of us all. / Who is the strongest? / Lily / Ада самая сильная из нас.
She is [faster] than me on a {bike}. / What does she ride faster than me? / horse / Она быстрее меня ездит на велосипеде.`,
place:`A clue is [under] the {rug}. / What is the clue under? / bed / Под ковриком подсказка.
A key is [behind] the {clock}. / What is the key behind? / sofa / Ключ за часами.
A box is [between] two {chairs}. / What is the box between? / beds / Коробка между двумя стульями.
A ticket is [in] the {box}. / What is the ticket in? / bag / Билет в коробке.`,
time:`Our camp opens [in] {June}. / Which month does camp open? / July / Лагерь открывается в июне.
We arrive [on] {Monday}. / Which day do we arrive? / Friday / Мы приезжаем в понедельник.
Our first game is [at] {ten}. / What time is our first game? / nine / Наша первая игра в десять.
We tell stories [in] the {evening}. / When do we tell stories? / afternoon / Мы рассказываем истории вечером.`,
motion:`Walk [along] the {river}. / What do you walk along? / road / Иди вдоль реки.
Go [through] the {forest}. / What do you go through? / tunnel / Пройди сквозь лес.
Jump [over] a {log}. / What do you jump over? / wall / Перепрыгни через бревно.
Run [into] the {castle}. / Where do you run at the end? / cave / Забеги в замок.`
};
const targets=['am, is или are','форму глагола для привычки или вопроса','часть формы для действия сейчас','глагол или его часть','показатель прошлого времени','часть формы Present Perfect','will или действие после will','артикль','существительное в нужном числе','указательное слово','форму глагола be','have или has, иногда вместе с not','форму для сравнения двух','форму для рекорда','прилагательное или наречие сравнения','предлог места','предлог времени','предлог движения'];
const creative=[
'Представь себя капитаном. Назови двух друзей и опиши ваше настроение.|I am a captain. Jo and Sam are my friends. We are happy.',
'Назови свою привычку и привычку друга. Задай ему вопрос.|I read at night. My friend reads in the morning. Do you read comics?',
'Стань ведущим. Расскажи, что делают двое друзей и ты.|Ava is reading. Rob is running. I am drawing.',
'Скажи, чем ты обычно занят дома и чем занят сейчас.|I usually play chess at home. Now I am learning English.',
'Опиши два события вчерашнего дня и одно дело, которое ты не сделал.|I made a cake. I called my cousin. I did not go out.',
'Собери две медали опыта и спроси про опыт друга.|I have seen a lion. I have ridden a horse. Have you ever flown a kite?',
'Предложи помощь другу и дай два обещания.|I will help you. I will carry the tent. I will not drop it.',
'Назови новую вещь, опиши её. Добавь, какие вещи тебе нравятся вообще.|I have an umbrella. The umbrella is blue. I like umbrellas.',
'Открой магазин. Назови один предмет и две группы вещей.|I have one bag, two watches and three boxes.',
'Покажи одну вещь у камеры, затем две вещи вдали.|This is my toy. Those are my books.',
'Опиши полку с одной игрушкой и несколькими книгами. Задай вопрос.|There is a toy on the shelf. There are four books. Is there a key?',
'Скажи, что у тебя и что у друга. Спроси про ещё одну вещь.|I have got a camera. Alex has got a bike. Have you got a kite?',
'Сравни двух животных по росту и скорости.|A giraffe is taller than a dog. A dog is faster than a tortoise.',
'Придумай два рекорда команды. Кто быстрее всех? Кто выше всех?|Nia is the fastest on our team. Dan is the tallest.',
'Сравни три самоката. Красный и синий одинаково быстрые, зелёный быстрее обоих.|The red scooter is as fast as the blue one. The green scooter is the fastest.',
'Спрячь две вещи. Дай по одной подсказке для каждой.|The key is under the book. The coin is behind the cup.',
'Назови месяц поездки, день встречи и точное время.|We travel in May. We meet on Tuesday at eight.',
'Проведи героя к маяку. Назови три шага маршрута.|Go through the gate. Walk along the beach. Go into the lighthouse.'
];
const clean=s=>s.replace(/Ø/g,'').replace(/ +/g,' ').replace(/ +([.?!])/g,'$1').trim();
const parse=line=>{
 const [body,ru]=line.split(' / '), [mark,a,...bad]=body.match(/\[([^|]+)\|([^|]+)\|([^\]]+)\]/);
 const [left,right]=body.split(mark);
 return {left,right,ru,a,bad,full:clean(left+a+right),q:left+'___'+right};
};
lessons.forEach((l,n)=>{
 l.rows=lines[l.id].split('\n').map(parse);l.target=targets[n];
 l.text=stories[l.id].split('\n').map(line=>{
 const [body,ask,lie,ru]=line.split(' / '),a=body.match(/\[(.+?)\]/)[1],fact=body.match(/\{(.+?)\}/)[1];
 const full=body.replace(/[\[\]{}]/g,'');
 return {full,ask,lie,ru,a,fact,falseText:body.replace('{'+fact+'}',lie).replace(/[\[\]]/g,''),q:body.replace('['+a+']','___').replace(/[{}]/g,'')};
 });
 [l.task,l.model]=creative[n].split('|');
 l.words=l.vocab.map(([en,ru],i)=>({en,ru,img:l.images[i]}));
});
return {lessons,clean};
})();
