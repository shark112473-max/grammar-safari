/* Each row has six nouns, three verbs and three adjectives.
   Existing positions are stable IDs for shared sets. Keep rows in order. */
(function(host){
'use strict';
const themes=['Ёлка и подарки','Снег и погода','Угощения','Зимние забавы','Город и дорога','Дома и в гостях','Праздники и традиции','Действия на каждый день'];
const levels=['A1','A2','B1','B2'],positions=['noun','verb','adj'];
const captions={noun:'Существительные',verb:'Глаголы',adj:'Прилагательные'};
const rows=[
'Christmas tree|рождественская ёлка|star|звезда|present|подарок|bell|колокольчик|card|открытка|box|коробка|give|дарить|open|открывать|make|делать|red|красный|green|зелёный|big|большой',
'snow|снег|snowman|снеговик|winter|зима|ice|лёд|sky|небо|wind|ветер|fall|падать|look|смотреть|see|видеть|cold|холодный|white|белый|wet|мокрый',
'hot chocolate|горячий шоколад|cake|торт|apple|яблоко|orange|апельсин|milk|молоко|cup|чашка|eat|есть|drink|пить|cook|готовить еду|hot|горячий|sweet|сладкий|hungry|голодный',
'hat|шапка|scarf|шарф|coat|пальто|boots|сапоги|ball|мяч|game|игра|play|играть|run|бегать|jump|прыгать|fast|быстрый|slow|медленный|happy|счастливый',
'town|городок|street|улица|train|поезд|park|парк|shop|магазин|clock|часы|go|идти|walk|гулять|stop|останавливаться|long|длинный|short|короткий|new|новый',
'family|семья|friend|друг|house|дом|door|дверь|window|окно|song|песня|sing|петь|dance|танцевать|help|помогать|warm|тёплый|small|маленький|good|хороший',
'stocking|рождественский носок|ribbon|лента|envelope|конверт|letter|письмо|light|огонёк|candle|свеча|wrap|заворачивать подарок|decorate|украшать|send|отправлять|bright|яркий|silver|серебряный|round|круглый',
'snowflake|снежинка|cloud|облако|forest|лес|hill|холм|moon|луна|storm|буря|melt|таять|blow|дуть|shine|светить|snowy|снежный|icy|ледяной|windy|ветреный',
'candy cane|леденец-трость|biscuit|печенье|pie|пирог|nut|орех|honey|мёд|mug|кружка|bake|выпекать|cut|резать|share|делиться|tasty|вкусный|soft|мягкий|full|сытый',
'mittens|варежки|snowball|снежок|skis|лыжи|skates|коньки|race|гонка|gloves|перчатки|skate|кататься на коньках|throw|бросать|catch|ловить|strong|сильный|tired|уставший|exciting|захватывающий',
'reindeer|северный олень|sleigh|сани|square|площадь|bridge|мост|market|рынок|path|тропинка|carry|нести|pull|тянуть|arrive|прибывать|busy|оживлённый|quiet|тихий|dark|тёмный',
'party|вечеринка|guest|гость|neighbour|сосед|midnight|полночь|fireworks|фейерверк|wish|желание|invite|приглашать|thank|благодарить|visit|навещать|special|особенный|friendly|дружелюбный|ready|готовый',
'wreath|венок|ornament|ёлочное украшение|garland|гирлянда|parcel|посылка|wrapping paper|обёрточная бумага|bow|бант|unwrap|разворачивать подарок|hang|вешать|tie|завязывать|shiny|блестящий|colourful|разноцветный|handmade|сделанный вручную',
'frost|мороз|snowfall|снегопад|blizzard|метель|icicle|сосулька|snowdrift|сугроб|northern lights|северное сияние|freeze|замерзать|sparkle|сверкать|cover|покрывать|chilly|прохладный|slippery|скользкий|frozen|замёрзший',
'gingerbread man|имбирный человечек|cinnamon|корица|recipe|рецепт|dough|тесто|flour|мука|pudding|пудинг|pour|наливать|stir|помешивать|serve|подавать на стол|crispy|хрустящий|spicy|пряный|homemade|домашнего приготовления',
'ice rink|каток|helmet|шлем|snowboard|сноуборд|slope|склон|competition|соревнование|snow fort|снежная крепость|slide|скользить|cheer|болеть за команду|compete|соревноваться|brave|смелый|careful|осторожный|proud|гордый',
'lantern|фонарь|journey|путешествие|footprint|след ноги|chimney|дымоход|cabin|домик в горах|post office|почта|deliver|доставлять|explore|исследовать|follow|следовать за кем-то|crowded|многолюдный|narrow|узкий|peaceful|спокойный',
'tradition|традиция|celebration|празднование|countdown|обратный отсчёт|fireplace|камин|carol|рождественская песня|resolution|новогоднее обещание|celebrate|праздновать|greet|приветствовать|prepare|подготавливать|generous|щедрый|grateful|благодарный|cosy|уютный'
];
const pictures=['Christmas tree','star','present','stocking','snowman','reindeer','sleigh','bell','gingerbread man','candy cane','snowflake','mittens','clock','hot chocolate','wreath','envelope'];
const list=[];
rows.forEach((s,i)=>{
 const parts=s.split('|');
 if(parts.length!==24)throw new Error('Invalid vocabulary row '+i);
 for(let j=0;j<12;j++){
  const en=parts[2*j],ru=parts[2*j+1],id=list.length;
  list.push({id,en,ru,level:levels[Math.floor(i/6)],pos:positions[j<6?0:j<9?1:2],theme:themes[i%6],pic:pictures.indexOf(en)});
 }
});
// Fixed examples keep each selected item in context. The star marks the target.
const lines=[
'Our * is very tall.|Put a * on top.|This * is for you.|Ring the little *.|I made a * for Mum.|The * is under the tree.|We * presents at Christmas.|Can I * my box?|Let us * a paper star.|My hat is *.|The tree is *.|What a * present!',
'There is * on the roof.|Our * has a carrot nose.|I love * in the mountains.|The lake is full of *.|The * is blue.|I can hear the *.|Snowflakes * from the sky.|Please * at the stars.|I can * the moon.|My hands are *.|The snow is *.|My boots are *.',
'We drink * after skating.|We have a chocolate *.|I want a red *.|Would you like an *?|I drink * for breakfast.|There is tea in my *.|We * dinner at six.|I want to * some water.|Dad and I * dinner.|Be careful! The tea is *.|This cake is very *.|I am * after the walk.',
'My * is on my head.|Put a * around your neck.|My * has two pockets.|I wear * in the snow.|Catch the red *.|This * is fun.|We * outside in winter.|Can you * in the snow?|Can you * over the box?|That train is *.|The old bus is very *.|My friends are * today.',
'We live in a small *.|Our * has lots of lights.|The * stops here.|We make snowmen in the *.|I buy cards at the *.|Look at the * on the wall.|We * to school on foot.|We * in the park.|Please * at the red light.|The road is *.|Winter days are *.|I have a * bike.',
'My * is at home.|This is my * Ben.|Our * has a red roof.|Please close the *.|Look out of the *.|I like this Christmas *.|We * together at school.|Can you * to this song?|Can you * me?|Inside the house it is *.|Our cat is *.|Have a * day!',
'There is a toy in my *.|Tie a * around the box.|Put the card in an *.|I am writing a * to my friend.|Look at the tiny * on the tree.|Can you see the * on the table?|Please * the box in gold paper.|We * the tree together.|I want to * this card to Ben.|The lights are very *.|The star is * and the bell is gold.|The ball is *.',
'One * lands on my nose.|I see a grey * above us.|We walk through the *.|The children run down the *.|The * is high in the sky.|A * is coming.|Snow can * in the sun.|The wind can * my hat away.|The stars * at night.|It is a * morning.|The road is very *.|It is too * to fly a kite.',
'I found a * in my stocking.|Can I have one *?|We made an apple *.|A squirrel has a *.|I like * in my tea.|My * has a big handle.|We * biscuits at home.|Please * the cake into six pieces.|We * our sweets with friends.|This pie is *.|The bread is fresh and *.|No more cake. I am *.',
'My * keep my hands warm.|Ben is making a *.|Where are my *?|My * have silver blades.|Who won the *?|These * have five fingers.|We * on the ice.|Can you * a snowball?|Try to * the ball.|Our team is *.|We are * after the race.|It is an * game.',
'A * pulls the sleigh.|The presents are in the *.|The tree is in the town *.|We cross the river on a *.|We buy gifts at the *.|Follow the * through the snow.|Can you * this box?|The dogs * the sled.|What time will we *?|The shops are * today.|The street is very * at night.|It gets * early in winter.',
'We are having a * on Friday.|Our first * is here.|Our * lives next door.|We stay up until *.|Look at the * in the sky!|Make a * and close your eyes.|Let us * our friends.|I want to * you for the gift.|We * Grandma every winter.|This is a * day.|Our neighbours are *.|Are you * for the party?',
'We hung a * on the front door.|This glass * looks like a tiny bird.|We made a * from paper stars.|The postman delivered a *.|We need more * for this box.|The ribbon is tied in a *.|May I * my present now?|We * stockings by the fire.|Can you * this ribbon?|The bells look * in the light.|Our windows are full of * lights.|Each card is *.',
'A thin layer of * covers the grass.|The first * was in November.|We stayed indoors during the *.|A long * hangs from the roof.|The gate is hidden behind a *.|We saw the * above the mountains.|Water can * overnight.|Tiny ice crystals * in the sun.|Snow will * the garden.|The air feels * this evening.|Take small steps on the * path.|We took photos of the * lake.',
'I added two eyes to my *.|I sprinkle * on my hot chocolate.|Grandma shared her secret *.|Roll out the * and cut out stars.|We need two cups of *.|The Christmas * is ready.|Carefully * the milk into the bowl.|Use a spoon to * the soup.|We * dinner at seven.|These biscuits are thin and *.|The ginger tea smells *.|I love your * bread.',
'Meet us at the * after lunch.|You should wear a * on the slope.|My * has a picture of a dragon.|The * is too steep for beginners.|Our team won the winter *.|We built a * in the garden.|The children * down the hill.|We * for our school team.|Three teams will * in the final.|The little skier was very *.|Be * on the ice.|I am * of my team.',
'A * lights the path to the cabin.|Our * took three hours.|I noticed a * in the snow.|Smoke rises from the *.|We stayed in a wooden *.|Take this parcel to the *.|Can you * the gifts before noon?|We want to * the old town.|Please * the footprints.|The square is * on Christmas Eve.|Only one car can fit on this * road.|The snowy village looks *.',
'Making biscuits together is a family *.|Our New Year * starts at eight.|The * starts at ten and ends at zero.|We put our stockings by the *.|My sister sings a Christmas *.|My New Year’s * is to read more books.|How do you * New Year?|We * our guests at the door.|We need to * for the party.|It was * of you to share.|I am * for your help.|The room feels warm and *.'
].flatMap(row=>row.split('|'));
for(const w of list){
 w.cloze=lines[w.id];
 w.sample=w.cloze.replace('*',w.en)
}
const past={
 give:['gave','given'],make:['made','made'],fall:['fell','fallen'],see:['saw','seen'],eat:['ate','eaten'],drink:['drank','drunk'],run:['ran','run'],go:['went','gone'],sing:['sang','sung'],send:['sent','sent'],blow:['blew','blown'],shine:['shone','shone'],cut:['cut','cut'],throw:['threw','thrown'],catch:['caught','caught'],hang:['hung','hung'],freeze:['froze','frozen'],slide:['slid','slid']
};
for(const w of list)if(w.pos==='verb'&&past[w.en])w.forms=[w.en,...past[w.en]];
// Only append after the legacy 216. Earlier shared links use their ordinal IDs.
const oldIcons=`🎄 ⭐ 🎁 🔔 💌 📦 🤲🎁 📭 🛠️🧩 🔴 🟢 🐘
🌨️ ⛄ 🗓️❄️ 🧊 🌤️ 💨 🍂⬇️ 👀🔍 👁️🌙 🥶 ⚪ 🌧️💧
☕🍫 🎂 🍎 🍊 🥛 🍵 🍽️😋 🥤💧 👨‍🍳🔥 ♨️ 🍭 🤤
🧢 🧣 🧥 🥾 ⚽ 🎲 🎮 🏃 🤾 💨🐆 🐌 😄
🏘️ 🏙️ 🚆 🌳🪑 🏪 🕰️ 🚶➡️ 🚶🌳 🛑 📏↔️ 📏🤏 🆕
👪 🧑‍🤝‍🧑 🏠 🚪 🪟 🎶 🎤🎵 💃 🆘🤲 ♨️🧣 🐭 👍
🧦🎄 🎀 ✉️ 📝💌 💡 🕯️ 📦🎀 🎄✨ 📤 ☀️✨ 🥈 ⭕
❄️ ☁️ 🌲🌳 ⛰️ 🌕 ⛈️ 🧊💧 🌬️🍃 ☀️💫 🌨️🏠 🛣️🧊 🍃💨
🍭🎄 🍪 🥧 🥜 🍯 ☕ 🧑‍🍳🍪 🔪🥧 🤲🍬 😋 ☁️🧸 😌🍽️
🧤❄️ ⚪❄️ 🎿 ⛸️ 🏁 🧤 🧍⛸️ 🤾⚪ 🧤⚾ 💪 🥱 🤩
🦌 🛷 🏛️🌲 🌉 🎪🛍️ 🥾🐾 💪📦 🐕🛷 📍🏁 🚕🚙 🤫 🌑
🎉 🙋🚪 🏡🏠 🕛 🎆 🌠 📨🎉 🙏 🎁🏠 💎 😊🤝 ✅
🌿🎀 🔴🎄 💡🌈 📦🪢 🗞️🎁 🎀📦 🎁✂️ 🪝🧦 🪢 🌟 🌈 👐🪡
❄️🌿 🌨️❄️ 🌬️🌨️ 🧊🔻 🏔️🌨️ 🌌💚 💧🧊 ✨ ❄️🏘️ 🌡️⬇️ ⚠️🧊 🧊🏞️
🍪🧍 🪵☕ 📜🍳 🍞👐 🌾🥣 🍮 🫗 🥄🥣 🧑‍🍳🍽️ 🥨💥 🌶️ 🏠🍞
⛸️🏟️ 🪖 🏂 ⛰️🎿 🏅🏁 🏰❄️ 🛝 📣👏 🏃🏁 🦁 ⚠️👀 😎🏅
🏮 🧳🗺️ 👣 🏠💨 🛖🏔️ 🏤 🚚📦 🗺️🔎 👣🔎 👥👥 ↔️🤏 🕊️
👪🎄 🥳🎊 3️⃣2️⃣ 🪵🔥 🎄🎶 📋🎯 🎉🥳 👋😊 📋🛠️ 🎁🤲 🥰🙏 🛋️🔥`.split(/\s+/);
list.forEach(w=>{w.icon=oldIcons[w.id]});
const additions=`keepsake|памятная вещь|📷💎|I kept the tiny bell as a *.
souvenir|сувенир|🗼🛍️|This * reminds me of the winter fair.
bargain|выгодная покупка|🏷️⬇️|That wooden train was a real *.
donation|пожертвование|💰🤲|Each visitor made a small *.
craftsmanship|мастерство|🛠️🏆|We admired the * of the wooden toys.
contribution|вклад|🤝🧩|Every handmade gift was a valuable *.
exchange|обмениваться|🎁🔄|We * gifts at midnight.
personalise|делать именным|🏷️✍️|You can * the stocking with your name.
conceal|скрывать|🫥📦|We used a blanket to * the surprise.
precious|драгоценный|💍✨|This watch is very * to me.
fragile|хрупкий|⚠️🍷|Handle the glass star carefully because it is *.
thoughtful|заботливый|💝🤗|That was a very * gift.
visibility|видимость|🌫️👀|Heavy snow reduced * on the road.
temperature|температура|🌡️❄️|The * dropped below zero.
avalanche|лавина|🏔️⬇️|The rescue team warned us about an *.
shelter|укрытие|⛺🌨️|The cabin offered * from the wind.
forecast|прогноз погоды|📺🌦️|The weather * predicts snow.
wilderness|дикая местность|🌲🐾|They explored the snowy * on foot.
approach|приближаться|👣🎯|We watched the dark clouds *.
surround|окружать|🌲🏡|Tall trees * the cabin.
vanish|исчезать|👻💨|We watched the footprints * under fresh snow.
severe|суровый|🌪️⚠️|This region has * winters.
unpredictable|непредсказуемый|🎲🌦️|Mountain weather is *.
breathtaking|потрясающий|😍🏔️|The view from the summit was *.
ingredient|ингредиент|🥣🍋|Ginger is the main * in these biscuits.
texture|текстура|🥐🔎|The cake has a smooth *.
flavour|вкус|👅🍋|The tea has a strong lemon *.
portion|порция|🍽️🥧|Would you like another * of pie?
feast|пир|🍗🍇|The festival ended with a *.
leftovers|остатки еды|🥘📦|We kept the * for lunch.
sprinkle|посыпать|🤏🧂|Please * sugar over the stars.
combine|соединять ингредиенты|🥚🥣|First * the flour and sugar.
whisk|взбивать|🥣💨|Use a fork to * the eggs.
savoury|несладкий|🥨🧂|I prefer * snacks to sweets.
delicate|нежный|🍰🪶|The cake has a * orange flavour.
rich|насыщенный|🍫🏔️|The soup has a * flavour.
endurance|выносливость|🏃⌛|Long races test your *.
balance|равновесие|⚖️⛸️|Try to keep your * on the ice.
tournament|турнир|🏆🏟️|Our school hosted a skating *.
opponent|соперник|🆚🏂|My * was very quick.
achievement|достижение|🎖️📈|Finishing the race was a great *.
equipment|снаряжение|🎿🎒|The club provides all the *.
overtake|обгонять|🏎️💨|He managed to * the leader.
maintain|сохранять|📏🟰|Try to * a steady speed.
attempt|пытаться|💪🎯|Only experienced skaters should * this jump.
competitive|нацеленный на победу|🥇🎯|Our team is extremely *.
exhausted|измотанный|😵‍💫🏃|I felt * after the final race.
determined|решительно настроенный|😤🎯|She was * to finish the race.
destination|пункт назначения|📍🗺️|Our final * is a village near the lake.
shortcut|короткий путь|🗺️⚡|We took a * through the forest.
pedestrian|пешеход|🚶🚦|A * waited at the crossing.
landmark|достопримечательность|🗽📸|The old tower is a famous *.
departure|отправление|🛫🕒|Snow delayed our *.
route|маршрут|🗺️📌|We planned a safe * home.
navigate|ориентироваться|🧭🗺️|Can you * using the stars?
postpone|откладывать|📅➡️|We had to * our trip.
locate|определять местоположение|📡📍|Can you * the cabin on the map?
remote|отдалённый|🏔️📍|They live in a * village.
accessible|доступный|♿🚪|The hall is * by lift.
deserted|безлюдный|🛣️🌙|The streets were * after midnight.
reunion|встреча после разлуки|👪🤗|We planned a family *.
hospitality|гостеприимство|🤲🏡|We thanked our hosts for their *.
gratitude|признательность|🙏💌|I wrote a card to express my *.
anticipation|предвкушение|🤩⏳|The children waited in *.
atmosphere|атмосфера|🎶🕯️|The candles created a warm *.
occasion|особый случай|📆⭐|We saved this cake for a special *.
appreciate|ценить|💖🙏|We * your help with the dinner.
gather|собираться вместе|👨‍👩‍👧‍👦🪵|We * around the fireplace.
entertain|развлекать|🎭😄|The musicians * the guests.
memorable|запоминающийся|🧠✨|It was a * evening.
festive|праздничный|🎉🎄|The town looks * in December.
delighted|очень довольный|😁🌟|I was * to see my cousins.
Christmas|Рождество|🎅🎄|We sing songs at *.
New Year|Новый год|🎆🗓️|We wish you a happy *!
December|декабрь|🗓️🎄|Christmas is in *.
January|январь|🗓️⛄|School starts again in *.
toy|игрушка|🧸|This * is for my sister.
bag|сумка|👜|My * is blue.
smile|улыбаться|😊📸|Please * for the photo.
paint|рисовать красками|🎨🖌️|We * stars on the cards.
start|начинать (игру)|▶️🎮|Let us * the game.
blue|синий|🔵|I have a * scarf.
funny|смешной|😂|The elf is very *.
nice|милый|🙂💗|What a * card!
elf|эльф|🧝‍♂️|An * makes toys.
angel|ангел|👼|We put an * on top of the tree.
snow globe|снежный шар|🔮❄️|Look inside the *.
gift shop|сувенирный магазин|🏪🎁|We visit the * after lunch.
costume|костюм|🎭🧥|My * is green and gold.
calendar|календарь|📆|Mark the date on the *.
pack|упаковывать вещи|🧳👕|Can you * your bag?
collect|собирать коллекцию|🗂️⭐|I * winter postcards.
perform|выступать|🎤🎭|We * at the school concert.
magic|волшебный|🪄|This is a * key.
golden|золотой|🥇✨|The angel has * wings.
lucky|удачливый|🍀|I feel * today.
Christmas Eve|канун Рождества|🌙🎄|We bake biscuits on *.
New Year’s Eve|канун Нового года|🎉🕛|We watch fireworks on *.
mistletoe|омела|🌿⚪|We hang * above the door.
holly|остролист|🌿🔴|The wreath is made of *.
parade|парад|🥁🚩|The * starts at noon.
charity|благотворительная организация|🤝❤️|We gave our toys to a local *.
donate|жертвовать|🧸📦|We * gifts to a charity.
rehearse|репетировать|🎬🔁|We * the show after school.
applaud|аплодировать|👏🎭|People * at the end of the show.
traditional|традиционный|🕰️🎄|We have a * family meal.
joyful|радостный|😆🎉|The music sounds *.
unexpected|неожиданный|😮🎁|An * visitor arrived at midnight.
craft fair|ярмарка изделий ручной работы|🪡🎪|We sold our ornaments at a *.
workshop|мастерская|🛠️🏠|The toys are made in a *.
display|выставка|🖼️🏛️|The museum has a winter *.
fundraiser|мероприятие по сбору средств|🎟️💰|We organised a * for the animal shelter.
volunteer|волонтёр|🙋❤️|A * helped us find our seats.
performance|представление|🎭🌟|The audience loved the *.
participate|участвовать|🙋🏟️|Anyone can * in the parade.
transform|преображать|🪄🏙️|Thousands of lights * the square.
distribute|раздавать|🎁👥|We * gifts to families.
spectacular|зрелищный|🎇🤩|The light show was *.
outstanding|выдающийся|🌟🏅|The choir gave an * performance.
sustainable|экологичный|🌱♻️|Our gift bags are *.`;
additions.split('\n').forEach((line,i)=>{
 const [en,ru,icon,cloze]=line.split('|');
 const n=i%12,theme=themes[i<72?Math.floor(i/12):6];
 const item={id:list.length,en,ru,icon,theme,cloze,sample:cloze.replace('*',en),level:i<72?'B2':levels[Math.floor((i-72)/12)],pos:n<6?'noun':n<9?'verb':'adj',pic:-1};
 if(en==='overtake')item.forms=['overtake','overtook','overtaken'];
 list.push(item)
});
const verbs=`A1|be|was / were|been|быть|🪪⭐|I want to * a skater.
A1|begin|began|begun|начинать|🏁▶️|Let us * the show.
A1|break|broke|broken|ломать|💥🪵|Do not * the toy.
A1|bring|brought|brought|приносить|🙋📦|Can you * me a blanket?
A1|build|built|built|строить|🏗️🧱|We * a snow fort.
A1|buy|bought|bought|покупать|🛒💵|We * fruit at the market.
A1|come|came|come|приходить|🚪👋|Please * to our party.
A1|do|did|done|делать задание|📝✔️|I * my homework after dinner.
A1|draw|drew|drawn|рисовать|✏️🖼️|Can you * a snowman?
A1|drive|drove|driven|вести машину|🚙🛞|We * to town on Fridays.
A1|feel|felt|felt|чувствовать|💗🤗|I * happy today.
A1|find|found|found|находить|🔍🗝️|Can you * my gloves?
A1|fly|flew|flown|летать|🕊️☁️|Birds * over the park.
A1|get|got|got|получать|📬🎁|We * cards in December.
A1|have|had|had|иметь|🙋🎒|I * two hats.
A1|hear|heard|heard|слышать|👂🔔|Can you * the bells?
A1|know|knew|known|знать|🧠💡|I * this song.
A1|leave|left|left|уходить|🚪👣|We * home at eight.
A1|meet|met|met|встречаться|🤝📍|Let us * at the station.
A1|put|put|put|класть|👇📦|Please * the scarf in the box.
A1|read|read|read|читать|📖👀|We * a winter story every night.
A1|ride|rode|ridden|ездить верхом|🏇🌲|I can * a pony.
A1|say|said|said|сказать|💬👄|Can you * hello?
A1|sit|sat|sat|сидеть|🪑🙋|Please * by the fire.
A1|sleep|slept|slept|спать|🛏️💤|I * in a warm bed.
A1|speak|spoke|spoken|говорить|🗣️🇬🇧|We * English at school.
A1|stand|stood|stood|стоять|🧍🧍‍♀️|We * near the tree.
A1|swim|swam|swum|плавать|🏊🌊|Can you * in the pool?
A1|take|took|taken|брать|🤏🎫|Please * one card.
A1|tell|told|told|рассказывать|🗣️📚|Can you * us a story?
A1|think|thought|thought|думать|🤔💭|I * it will snow.
A1|wear|wore|worn|носить одежду|🧥👔|We * scarves in winter.
A1|win|won|won|побеждать|🥇🏆|Our team can * the race.
A1|write|wrote|written|писать|🖊️📄|Please * your name.
A2|become|became|become|становиться|🐛🦋|The days * longer in spring.
A2|choose|chose|chosen|выбирать|🤔🍎|You can * one present.
A2|cost|cost|cost|стоить|🏷️💰|How much does this hat *?
A2|feed|fed|fed|кормить|🤲🐦|We * the birds in winter.
A2|fight|fought|fought|драться|🥊💥|Please do not * over a toy.
A2|forget|forgot|forgotten|забывать|🧠❓|Do not * your mittens.
A2|grow|grew|grown|расти|🌱🌳|Pine trees * slowly.
A2|hide|hid|hidden|прятать|🫣🎁|Where can I * the present?
A2|hit|hit|hit|ударять|🏏⚾|Can you * the ball?
A2|hold|held|held|держать|✊🎈|Can you * my bag?
A2|hurt|hurt|hurt|причинять боль|🩹🤕|These boots * my feet.
A2|keep|kept|kept|хранить|🗄️🔐|I * my cards in a box.
A2|lend|lent|lent|давать взаймы|🤲📕|Can you * me your book?
A2|let|let|let|позволять|👍🚲|My parents * me skate here.
A2|lose|lost|lost|терять|🧤❓|Do not * your ticket.
A2|mean|meant|meant|означать|💬❓|What does this sign *?
A2|pay|paid|paid|платить|💳🧾|I can * for the tickets.
A2|ring|rang|rung|звонить в колокольчик|🔔🎵|Please * the golden bell.
A2|sell|sold|sold|продавать|🏪🏷️|They * hot drinks here.
A2|show|showed|shown|показывать|👉🖼️|Can you * me your photo?
A2|shut|shut|shut|закрывать|🚪🔒|Please * the window.
A2|spend|spent|spent|тратить|💸🛒|How much can we * on gifts?
A2|teach|taught|taught|учить кого-то|🧑‍🏫📘|Can you * me to ski?
A2|understand|understood|understood|понимать|💡👌|I * the rules now.
A2|wake|woke|woken|будить|⏰😴|Please * me at seven.
B1|beat|beat|beaten|обыгрывать|🏆🥈|Can we * the other team?
B1|bend|bent|bent|сгибать|🤸🦵|Remember to * your knees on the slope.
B1|bite|bit|bitten|кусать|🦷🍎|Do not * the hard sweets.
B1|learn|learnt|learnt|изучать|🧑‍🎓📚|We can * a new song together.
B1|dream|dreamt|dreamt|мечтать|💭🌠|I * of visiting the Arctic.
B1|burn|burnt|burnt|гореть|🔥🪵|Logs * slowly in the fireplace.
B1|dig|dug|dug|копать|⛏️🕳️|We can * a tunnel through the snow.
B1|lead|led|led|вести за собой|🧭🚶|Will you * us to the cabin?
B1|lie|lay|lain|лежать|🛋️💤|The dogs * by the fire.
B1|lay|laid|laid|накрывать на стол|🍽️🧺|We * the table before the guests arrive.
B1|rise|rose|risen|подниматься|🌅⬆️|We watch the sun * over the hills.
B1|shake|shook|shaken|трясти|🤝💦|Please do not * the box.
B1|set|set|set|устанавливать|⏰🛠️|Can you * the alarm for seven?
B1|spell|spelt|spelt|произносить по буквам|🔤🗣️|Can you * the word reindeer?
B1|spread|spread|spread|намазывать|🧈🍞|We * butter on warm bread.
B1|steal|stole|stolen|красть|🥷🍪|Did the fox * a biscuit?
B1|stick|stuck|stuck|приклеивать|🧴📌|Please * a star on the envelope.
B1|sweep|swept|swept|подметать|🧹🍂|We * the steps after the storm.
B1|tear|tore|torn|разрывать|📄💥|Try not to * the wrapping paper.
B2|arise|arose|arisen|возникать|⚠️❓|Problems may * if the road freezes.
B2|seek|sought|sought|искать|🔦👀|The hikers * shelter from the storm.
B2|sink|sank|sunk|тонуть|⛵⬇️|A heavy stone will * in the pond.
B2|split|split|split|разделять|🍰↔️|Let us * the prize equally.
B2|strike|struck|struck|бить (о часах)|🕛🔔|The village clock will * twelve soon.
B2|withdraw|withdrew|withdrawn|снимать деньги|🏧💷|I need to * some money before the fair.`;
for(const line of verbs.split('\n')){
 const [level,en,past,participle,ru,icon,cloze]=line.split('|');
 list.push({id:list.length,en,ru,level,icon,cloze,sample:cloze.replace('*',en),forms:[en,past,participle],pos:'verb',theme:themes[7],pic:-1})
}
// British pronunciation, listed separately for homographs such as read.
const ipa=Object.fromEntries(`give|ɡɪv|ɡeɪv|ˈɡɪvən
make|meɪk|meɪd|meɪd
fall|fɔːl|fel|ˈfɔːlən
see|siː|sɔː|siːn
eat|iːt|et, eɪt|ˈiːtən
drink|drɪŋk|dræŋk|drʌŋk
run|rʌn|ræn|rʌn
go|ɡəʊ|went|ɡɒn
sing|sɪŋ|sæŋ|sʌŋ
send|send|sent|sent
blow|bləʊ|bluː|bləʊn
shine|ʃaɪn|ʃɒn|ʃɒn
cut|kʌt|kʌt|kʌt
throw|θrəʊ|θruː|θrəʊn
catch|kætʃ|kɔːt|kɔːt
hang|hæŋ|hʌŋ|hʌŋ
freeze|friːz|frəʊz|ˈfrəʊzən
slide|slaɪd|slɪd|slɪd
overtake|ˌəʊvəˈteɪk|ˌəʊvəˈtʊk|ˌəʊvəˈteɪkən
be|biː|wɒz, wɜː|biːn
begin|bɪˈɡɪn|bɪˈɡæn|bɪˈɡʌn
break|breɪk|brəʊk|ˈbrəʊkən
bring|brɪŋ|brɔːt|brɔːt
build|bɪld|bɪlt|bɪlt
buy|baɪ|bɔːt|bɔːt
come|kʌm|keɪm|kʌm
do|duː|dɪd|dʌn
draw|drɔː|druː|drɔːn
drive|draɪv|drəʊv|ˈdrɪvən
feel|fiːl|felt|felt
find|faɪnd|faʊnd|faʊnd
fly|flaɪ|fluː|fləʊn
get|ɡet|ɡɒt|ɡɒt
have|hæv|hæd|hæd
hear|hɪə|hɜːd|hɜːd
know|nəʊ|njuː|nəʊn
leave|liːv|left|left
meet|miːt|met|met
put|pʊt|pʊt|pʊt
read|riːd|red|red
ride|raɪd|rəʊd|ˈrɪdən
say|seɪ|sed|sed
sit|sɪt|sæt|sæt
sleep|sliːp|slept|slept
speak|spiːk|spəʊk|ˈspəʊkən
stand|stænd|stʊd|stʊd
swim|swɪm|swæm|swʌm
take|teɪk|tʊk|ˈteɪkən
tell|tel|təʊld|təʊld
think|θɪŋk|θɔːt|θɔːt
wear|weə|wɔː|wɔːn
win|wɪn|wʌn|wʌn
write|raɪt|rəʊt|ˈrɪtən
become|bɪˈkʌm|bɪˈkeɪm|bɪˈkʌm
choose|tʃuːz|tʃəʊz|ˈtʃəʊzən
cost|kɒst|kɒst|kɒst
feed|fiːd|fed|fed
fight|faɪt|fɔːt|fɔːt
forget|fəˈɡet|fəˈɡɒt|fəˈɡɒtən
grow|ɡrəʊ|ɡruː|ɡrəʊn
hide|haɪd|hɪd|ˈhɪdən
hit|hɪt|hɪt|hɪt
hold|həʊld|held|held
hurt|hɜːt|hɜːt|hɜːt
keep|kiːp|kept|kept
lend|lend|lent|lent
let|let|let|let
lose|luːz|lɒst|lɒst
mean|miːn|ment|ment
pay|peɪ|peɪd|peɪd
ring|rɪŋ|ræŋ|rʌŋ
sell|sel|səʊld|səʊld
show|ʃəʊ|ʃəʊd|ʃəʊn
shut|ʃʌt|ʃʌt|ʃʌt
spend|spend|spent|spent
teach|tiːtʃ|tɔːt|tɔːt
understand|ˌʌndəˈstænd|ˌʌndəˈstʊd|ˌʌndəˈstʊd
wake|weɪk|wəʊk|ˈweɪkən
beat|biːt|biːt|ˈbiːtən
bend|bend|bent|bent
bite|baɪt|bɪt|ˈbɪtən
learn|lɜːn|lɜːnt|lɜːnt
dream|driːm|dremt|dremt
burn|bɜːn|bɜːnt|bɜːnt
dig|dɪɡ|dʌɡ|dʌɡ
lead|liːd|led|led
lie|laɪ|leɪ|leɪn
lay|leɪ|leɪd|leɪd
rise|raɪz|rəʊz|ˈrɪzən
shake|ʃeɪk|ʃʊk|ˈʃeɪkən
set|set|set|set
spell|spel|spelt|spelt
spread|spred|spred|spred
steal|stiːl|stəʊl|ˈstəʊlən
stick|stɪk|stʌk|stʌk
sweep|swiːp|swept|swept
tear|teə|tɔː|tɔːn
arise|əˈraɪz|əˈrəʊz|əˈrɪzən
seek|siːk|sɔːt|sɔːt
sink|sɪŋk|sæŋk|sʌŋk
split|splɪt|splɪt|splɪt
strike|straɪk|strʌk|strʌk
withdraw|wɪðˈdrɔː|wɪðˈdruː|wɪðˈdrɔːn`.split('\n').map(s=>{const [key,...v]=s.split('|');return [key,v]}));
for(const w of list)if(w.forms)w.ipa=ipa[w.en];
function voice(w,i=0){
 if(w.en==='read')return i?'red':'reed';
 if(w.en==='lead'&&!i)return 'leed';
 if(w.en==='tear'&&!i)return 'tare';
 return (w.forms?.[i]||w.en).replace(' / ',', ')
}
function picture(w){
 if(!w)return '';
 const img=host.frostPicture?.(w);if(img)return img;
 if(w.pic>=0)return '<span aria-hidden="true" style="display:block;width:100%;aspect-ratio:1;background:url(snow.webp) '+w.pic%4*100/3+'% '+Math.floor(w.pic/4)*100/3+'% / 400% 400%;border-radius:inherit"></span>';
 const colors=['#255777','#28536a','#483d77','#215663','#594453','#22496b','#534a83','#13616d'];
 const mood=colors[themes.indexOf(w.theme)];
 const single=Array.from(w.icon).filter(c=>c!=='️').length<2;
 return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 100 100" style="width:100%;height:auto;display:block;border-radius:inherit"><rect width="100" height="100" rx="14" fill="'+mood+'"/><circle cx="21" cy="12" r="52" fill="#ffffff0b"/><circle cx="81" cy="80" r="37" fill="#070e291f"/><text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif" font-size="'+(single?62:42)+'">'+w.icon+'</text></svg>'
}
const key='gs.winter.words.v1';
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const count=Math.ceil(list.length/6);
function encode(ids){
 const bits=Array(count).fill(0);
 for(const id of ids)if(Number.isInteger(id)&&id>=0&&id<list.length)bits[Math.floor(id/6)]|=1<<(id%6);
 return '2'+bits.map(n=>alphabet[n]).join('');
}
function decode(code){
 if(typeof code!=='string'||!/^([12])[A-Za-z0-9_-]+$/.test(code))return null;
 const n=code[0]==='1'?216:list.length;
 if(code.length!==1+Math.ceil(n/6))return null;
 const ids=[];
 for(let i=0;i<n;i++)if(alphabet.indexOf(code[1+Math.floor(i/6)])&(1<<(i%6)))ids.push(i);
 return ids;
}
let current=null,stored=true;
function save(ids){
 const token=encode(ids);
 if(shared&&token===encode(shared))return token;
 shared=null;current=decode(token);
 try{host.localStorage.setItem(key,token);stored=true}catch{stored=false}
 return token
}
function selected(){return current.map(id=>list[id])}
const read=()=>{try{return decode(host.localStorage.getItem(key))}catch{stored=false;return null}};
let shared=null;
try{shared=decode(new URLSearchParams(host.location.search).get('set'))}catch{}
// Opening a pupil link should not overwrite this device's own saved word list.
if(shared){current=shared;stored=false}
else current=read()??list.filter(w=>w.level==='A1').map(w=>w.id);
host.SnowWords={list,picture,voice,selected,save,token:()=>encode(current),encode,decode,levels,themes,positions,captions,stored:()=>stored};
})(typeof window==='object'?window:globalThis);

