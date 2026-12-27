/* Each line is a row of tiles, left to right. Keys are independent of list order. */
(function(host){
'use strict';
const tiles=new Map();
const src=host.document?.currentScript?.src;
function sheet(file,n,rows){
 const path=src?new URL(file,src).href.replace(/[()'"\s]/g,c=>'%'+c.charCodeAt(0).toString(16)):file;
 // A 1% inset at each edge keeps adjacent cells out at fractional display scales.
 const size=n*102;
 const at=i=>((102*(i+.5)-50)*100/(size-100)).toFixed(4)+'%';
 rows.trim().split('\n').forEach((line,y)=>line.split('|').forEach((word,x)=>{
  if(!word)return;
  tiles.set(word.toLowerCase(),'<span class="frostPicture" aria-hidden="true" style="display:block;width:100%;aspect-ratio:1/1;border-radius:inherit;background:url('+path+') '+at(x)+' '+at(y)+' / '+size+'% '+size+'% no-repeat"></span>')
 }))
}
sheet('snow.webp',4,`Christmas tree|star|present|stocking
snowman|reindeer|sleigh|bell
gingerbread man|candy cane|snowflake|mittens
clock|hot chocolate|wreath|envelope`);
sheet('pics/1.webp',5,`card|box|ribbon|letter|light
candle|ornament|garland|parcel|wrapping paper
bow|hat|scarf|coat|boots
ball|game|snowball|skis|skates
gloves|helmet|snowboard|lantern|fireplace`);
sheet('pics/2.webp',5,`cake|milk|cup|biscuit|pie
nut|honey|mug|cinnamon|recipe
dough|flour|pudding|sweet|hungry
cook|bake|cut|pour|stir
serve|share|crispy|spicy|homemade`);
sheet('pics/3.webp',5,`snow|winter|ice|sky|wind
cloud|forest|hill|moon|storm
frost|snowfall|blizzard|icicle|snowdrift
northern lights|ice rink|slope|snow fort|footprint
melt|blow|shine|freeze|sparkle`);
sheet('pics/4.webp',5,`town|street|train|park|shop
house|door|window|square|bridge
market|path|chimney|cabin|post office
family|song|party|guest|neighbour
midnight|fireworks|wish|journey|carol`);
sheet('pics/5.webp',5,`race|competition|celebration|countdown|resolution
give|open|make|fall|look
play|walk|stop|help|wrap
decorate|send|skate|throw|catch
carry|pull|arrive|invite|thank`);
sheet('pics/6.webp',5,`visit|unwrap|hang|tie|cover
slide|cheer|compete|deliver|explore
follow|celebrate|greet|prepare|tradition
toy|bag|elf|angel|snow globe
gift shop|costume|calendar|mistletoe|holly`);
sheet('../bank/1.webp',4,`|||
|||fast
red|blue|slow|
|cold||`);
sheet('../bank/2.webp',4,`read|draw|eat|ride
|drink||swim
sleep|run|jump|
dance|sing||`);
sheet('../bank/3.webp',4,`|||
|||
apple||orange|`);
sheet('../bank/4.webp',4,`wet|||
|||
paint|||`);
sheet('../bank/5.webp',4,`happy||tired|
smile|||
friend||exhausted|`);
sheet('pics/7.webp',5,`keepsake|souvenir|donation|craftsmanship|temperature
avalanche|shelter|forecast|wilderness|ingredient
portion|feast|leftovers|balance|equipment
achievement|destination|pedestrian|landmark|route
craft fair|workshop|display|volunteer|performance`);
sheet('pics/8.webp',5,`exchange|conceal|surround|vanish|sprinkle
combine|whisk|overtake|navigate|locate
gather|entertain|distribute|sink|withdraw
applaud|bend|bite|dream|burn
dig|lie|rise|sweep|tear`);
sheet('pics/9.webp',5,`see|go|break|bring|build
buy|come|do|drive|find
fly|get|hear|leave|meet
put|sit|speak|stand|take
tell|think|wear|win|write`);
sheet('pics/10.webp',5,`pack|collect|perform|choose|feed
grow|hide|hit|hold|pay
ring|sell|show|shut|teach
wake|shake|spread|stick|lay
parade|Christmas|New Year|Christmas Eve|New Year’s Eve`);
sheet('pics/11.webp',5,`remote|accessible|deserted|reunion|hospitality
gratitude|anticipation|atmosphere|occasion|appreciate
memorable|festive|delighted|December|January
start|funny|nice|magic|golden
lucky|charity|donate|rehearse|traditional`);
sheet('pics/12.webp',5,`joyful|unexpected|fundraiser|participate|transform
spectacular|outstanding|sustainable|be|begin
feel|have|know|say|become
cost|fight|forget|hurt|keep
lend|let|lose|mean|spend`);
sheet('pics/13.webp',5,`understand|beat|learn|lead|set
spell|steal|arise|seek|split
strike|green|big|white|hot
long|short|new|warm|small
good|bright|silver|round|snowy`);
sheet('pics/14.webp',5,`icy|windy|tasty|soft|full
strong|exciting|busy|quiet|dark
special|friendly|ready|shiny|colourful
handmade|chilly|slippery|frozen|brave
careful|proud|crowded|narrow|peaceful`);
sheet('pics/15.webp',5,`generous|grateful|cosy|bargain|contribution
personalise|precious|fragile|thoughtful|visibility
approach|severe|unpredictable|breathtaking|texture
flavour|savoury|delicate|rich|endurance
tournament|opponent|maintain|attempt|competitive`);
sheet('pics/16.webp',2,`determined|shortcut
departure|postpone`);

host.frostPicture=word=>{
 const en=typeof word==='string'?word:word?.en;
 return typeof en==='string'?tiles.get(en.trim().toLowerCase())||'':''
};
})(typeof window==='object'?window:globalThis);
