/* Each row has six nouns, three verbs and three adjectives.
   Existing positions are stable IDs for shared sets. Keep rows in order. */
(function(host){
'use strict';
const themes=['Ёлка и подарки','Снег и погода','Угощения','Зимние забавы','Город и дорога','Дома и в гостях'];
const levels=['A1','A2','B1'],positions=['noun','verb','adj'];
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
'We live in a small *.|Our * has lots of lights.|The * stops here.|We make snowmen in the *.|I buy cards at the *.|Look at the * on the wall.|We * to school by bus.|We * in the park.|Please * at the red light.|The road is *.|Winter days are *.|I have a * bike.',
'My * is at home.|This is my * Ben.|Our * has a red roof.|Please close the *.|Look out of the *.|I like this Christmas *.|We * together at school.|Can you * to this song?|Can you * me?|Inside the house it is *.|Our cat is *.|Have a * day!',
'There is a toy in my *.|Tie a * around the box.|Put the card in an *.|I am writing a * to my friend.|Look at the tiny * on the tree.|Can you see the * on the table?|Please * the box in gold paper.|We * the tree together.|I want to * this card to Ben.|The lights are very *.|This star is made of *.|The ball is *.',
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
const key='gs.winter.words.v1';
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const count=Math.ceil(list.length/6);
function encode(ids){
 const bits=Array(count).fill(0);
 for(const id of ids)if(Number.isInteger(id)&&id>=0&&id<list.length)bits[Math.floor(id/6)]|=1<<(id%6);
 return '1'+bits.map(n=>alphabet[n]).join('');
}
function decode(code){
 if(typeof code!=='string'||code.length!==count+1||!/^1[A-Za-z0-9_-]+$/.test(code))return null;
 const ids=[];
 for(let i=0;i<list.length;i++)if(alphabet.indexOf(code[1+Math.floor(i/6)])&(1<<(i%6)))ids.push(i);
 return ids;
}
let current=null,stored=true;
function save(ids){
 const token=encode(ids);
 current=decode(token);
 try{host.localStorage.setItem(key,token);stored=true}catch{stored=false}
 return token
}
function selected(){return current.map(id=>list[id])}
const read=()=>{try{return decode(host.localStorage.getItem(key))}catch{stored=false;return null}};
let shared=null;
try{shared=decode(new URLSearchParams(host.location.search).get('set'))}catch{}
if(shared)save(shared);
else current=read()??list.filter(w=>w.level==='A1').map(w=>w.id);
host.SnowWords={list,selected,save,token:()=>encode(current),encode,decode,levels,themes,positions,captions,stored:()=>stored};
})(typeof window==='object'?window:globalThis);
