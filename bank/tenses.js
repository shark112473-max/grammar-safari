/* Grammar Safari • формы глагола в пяти временах */
(() => {
'use strict';
const rows = s => s.trim().split('\n').map(line=>line.split('|'));
const verbs=rows(`
play|plays|playing|played|played|football|играть в футбол|⚽
wash|washes|washing|washed|washed|a cup|мыть чашку|☕
carry|carries|carrying|carried|carried|a bag|нести сумку|👜
make|makes|making|made|made|a cake|делать торт|🎂
write|writes|writing|wrote|written|a note|писать записку|📝
draw|draws|drawing|drew|drawn|a star|рисовать звезду|⭐
ride|rides|riding|rode|ridden|a bike|кататься на велосипеде|🚲
take|takes|taking|took|taken|a photo|делать снимок|📸
eat|eats|eating|ate|eaten|an apple|есть яблоко|🍎
drink|drinks|drinking|drank|drunk|milk|пить молоко|🥛
open|opens|opening|opened|opened|a box|открывать коробку|📦
close|closes|closing|closed|closed|the gate|закрывать ворота|🚧
clean|cleans|cleaning|cleaned|cleaned|the board|вытирать доску|🧽
watch|watches|watching|watched|watched|a cartoon|смотреть мультфильм|📺
feed|feeds|feeding|fed|fed|a rabbit|кормить кролика|🐇
pick|picks|picking|picked|picked|a flower|срывать цветок|🌸
paint|paints|painting|painted|painted|a boat|красить лодку|⛵
plant|plants|planting|planted|planted|a tree|сажать дерево|🌳
fly|flies|flying|flew|flown|a kite|запускать воздушного змея|🪁
build|builds|building|built|built|a tower|строить башню|🏰
throw|throws|throwing|threw|thrown|a red ball|бросать красный мяч|🔴
kick|kicks|kicking|kicked|kicked|the ball|бить по мячу ногой|⚽
bake|bakes|baking|baked|baked|bread|печь хлеб|🍞
catch|catches|catching|caught|caught|a blue ball|ловить синий мяч|🔵
push|pushes|pushing|pushed|pushed|a trolley|толкать тележку|🛒
pull|pulls|pulling|pulled|pulled|a rope|тянуть верёвку|🪢
pack|packs|packing|packed|packed|a backpack|собирать рюкзак|🎒
fix|fixes|fixing|fixed|fixed|a toy|чинить игрушку|🧸
mend|mends|mending|mended|mended|a sock|зашивать носок|🧦
tie|ties|tying|tied|tied|a knot|завязывать узел|🪢
wrap|wraps|wrapping|wrapped|wrapped|a gift|заворачивать подарок|🎁
lay|lays|laying|laid|laid|the table|накрывать на стол|🍽️
send|sends|sending|sent|sent|a letter|отправлять письмо|✉️
buy|buys|buying|bought|bought|a ticket|покупать билет|🎟️
sweep|sweeps|sweeping|swept|swept|the floor|подметать пол|🧹
water|waters|watering|watered|watered|the plants|поливать растения|🪴
sing|sings|singing|sang|sung|a song|петь песню|🎤
climb|climbs|climbing|climbed|climbed|a tall tree|залезать на высокое дерево|🌲
jump|jumps|jumping|jumped|jumped|over a log|прыгать через бревно|🪵
run|runs|running|ran|run|to the gate|бежать к воротам|🏃
swim|swims|swimming|swam|swum|across the pool|переплывать бассейн|🏊
dance|dances|dancing|danced|danced|on stage|танцевать на сцене|💃
cook|cooks|cooking|cooked|cooked|lunch|готовить обед|🥗
go|goes|going|went|gone|to the park|идти в парк|🏞️
walk|walks|walking|walked|walked|to school|идти в школу пешком|🏫
bring|brings|bringing|brought|brought|a basket|приносить корзину|🧺
show|shows|showing|showed|shown|a card|показывать карточку|🃏
collect|collects|collecting|collected|collected|shells|собирать ракушки|🐚
count|counts|counting|counted|counted|the stars|считать звёзды|🌌
sell|sells|selling|sold|sold|apples|продавать яблоки|🍏
hide|hides|hiding|hid|hidden|a key|прятать ключ|🔑
choose|chooses|choosing|chose|chosen|a book|выбирать книгу|📚
add|adds|adding|added|added|water|добавлять воду|🚰
bounce|bounces|bouncing|bounced|bounced|a ball|отбивать мяч от пола|🏀
cross|crosses|crossing|crossed|crossed|the bridge|переходить мост|🌉
solve|solves|solving|solved|solved|a puzzle|решать головоломку|🧩
mix|mixes|mixing|mixed|mixed|the colours|смешивать цвета|🎨
study|studies|studying|studied|studied|English|учить английский|📖
cut|cuts|cutting|cut|cut|paper|резать бумагу|✂️
drive|drives|driving|drove|driven|a toy car|управлять игрушечной машинкой|🚗
`);
const names=rows(`
Mia|Мия|she
Ben|Бен|he
Leo|Лёва|he
Anna|Анна|she
Sam|Сэм|he
Lucy|Люси|she
Tom|Том|he
Ella|Элла|she
`);
const groups=rows(`
Ben and Mia|Бен и Мия|they
Leo and Pip|Лёва и Пип|they
the twins|близнецы|they
the children|дети|they
my friends|мои друзья|they
the girls|девочки|they
the boys|мальчики|they
Mia and Anna|Мия и Анна|they
`);
const freq=rows(`
always|всегда
usually|обычно
often|часто
sometimes|иногда
never|никогда
`);
const subjects=[['I','я','am'],['you','ты','are'],['we','мы','are'],['they','они','are'],['she','она','is'],['he','он','is']];
const ps=['every day','on Mondays','every week','on Fridays','on Tuesdays','on Thursdays','on Wednesdays'];
const ptime=['yesterday','last week','last Tuesday','two days ago','last Friday','a week ago'];
const ftime=['tomorrow','next week','next Tuesday','in two days','next Friday','next Monday'];
const take=(a,i)=>a[i%a.length];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const result={simple:[],continuous:[],past:[],perfect:[],future:[]};
const formNote=(v,s)=>{
 if(v.endsWith('y')&&s.endsWith('ies'))return 'Согласная перед y. Замени y на ies.';
 if(s===v+'es')return 'К '+v+' добавь -es.';
 return 'Присоедини -s к слову '+v+'.'
};
const ingNote=(v,ing)=>{
 if(v.endsWith('ie'))return 'Окончание ie меняется на y перед -ing.';
 if(ing===v+'ing')return 'Добавь к '+v+' окончание -ing.';
 if(v.endsWith('e'))return 'Убери последнюю e и добавь -ing.';
 return 'Удвой последнюю согласную и добавь -ing.'
};
const pastNote=(v,p)=>{
 if(v+'ed'===p)return 'У правильного глагола появляется -ed.';
 if(v+'d'===p)return 'У глагола уже есть e. Добавь только -d.';
 if(p.endsWith('ied'))return 'Замени y после согласной на -ied.';
 if(p===v+v.slice(-1)+'ed')return 'Удвой последнюю согласную перед -ed.';
 return 'Запомни пару '+v+' и '+p+'.'
};
const blank='___';
const alt=(set,i)=>take(set,i+2);
for(const [i,[v,s,ing,past,part,obj,meaning,art]] of verbs.entries()){
 const [one,nru,pro]=take(names,i);
 const [two,gru]=take(groups,i*3+2);
 const [friend]=take(names,i+3);
 const [sub,sru,aux]=take(subjects,i);
 const [freq1,rf]=take(freq,i);
 const time=take(ps,i),y=take(ptime,i),f=take(ftime,i);
 const plural=i%2===0,who=plural?two:one,noun=cap(who);
 const every='Речь о привычке. ',ongoing='Действие происходит прямо сейчас. ';
 const def=cap(meaning)+'. ';
 const base=v+' '+obj,does=s+' '+obj,progress=ing+' '+obj,done=part+' '+obj;
 const isS=one+' можно заменить на '+pro+'. ',isP=cap(two)+' можно заменить на they. ';
 const aux2=cap(two)+' • это группа. ';
 const inf='Выбери форму глагола '+v+'.';
 const combo=cap(sub)+' '+aux+' ';
 const ingHint=ingNote(v,ing),sHint=formNote(v,s);
 const baseHint='Глагол остаётся в начальной форме.';
 const forOrder=(q,a,ru,hint)=>({q,a,ru,art,hint,type:'order'});
 let rowsOut;
 function use(k){rowsOut=result[k]}
 function item(q,a,d,hint,ru){
  if(new Set([a,...d]).size!==3||!q.includes(blank))throw Error('Invalid item '+q);
  rowsOut.push({q,a,d,hint,ru,art,type:'choice'})
 }
 function order(q,a,ru,hint){rowsOut.push(forOrder(q,a,ru,hint))}
 use('simple');
 item(one+' ___ '+obj+' '+time+'.',s,[v,ing],isS+sHint,every+inf);
 item(cap(two)+' ___ '+obj+' '+alt(ps,i)+'.',v,[s,ing],isP+baseHint,def+'Подбери действие для нескольких героев.');
 item(one+' ___ '+base+' '+alt(ps,i+2)+'.',"doesn't",["don't","isn't"],isS+'В отрицании с глаголом действия поставь does и not.','Скажи, что '+nru+' этого не делает.');
 item('We do not ___ '+obj+' '+time+'.',v,[s,ing],'После do not глагол идёт без окончаний.','Мы этого не делаем. '+inf);
 item('___ '+one+' '+base+' '+time+'?','Does',['Do','Is'],'Начни с Does. После имени останется '+v+'.','Спроси о привычке. Имя в вопросе • '+nru+'.');
 item('Do '+two+' ___ '+obj+' '+alt(ps,i)+'?',v,[s,ing],'Слово do уже стоит в начале вопроса. '+baseHint,def+'Закончи вопрос.');
 item('Does '+one+' '+base+'? '+(plural?'Yes, ':'No, ')+pro+' ___.',plural?'does':"doesn't",plural?['do',"doesn't"]:["don't",'does'],'Повтори does из вопроса. После No добавь not.','Подбери короткий ответ.');
 item(cap(two)+' ___ '+base+'.',freq1,[alt(freq,i)[0],take(freq,i+3)[0]],'Слово частоты ставим перед действием. '+freq1+' значит '+rf+'.','Найди слово со значением '+rf+'.');
 item('How often ___ '+two+' '+base+'?','do',['does','are'],isP+'Вопрос о привычке требует do.','Узнай, как часто это делают '+gru+'.');
 item('What ___ '+one+' do '+time+'? '+cap(pro)+' '+does+'.','does',['do','is'],'После What и перед именем нужен помощник does.','Как спросить, что делает '+nru+'?');
 item('I '+base+'. '+friend+' ___ '+obj+' too.',s,[v,ing],'После имени нужна форма как для he или she. '+sHint,'Измени фразу, чтобы рассказать про друга.');
 item('Do '+two+' '+base+'? '+(plural?'No, ':'Yes, ')+'they ___.',plural?"don't":'do',plural?['do',"doesn't"]:["don't",'does'],'Вопрос начинается с Do. С they подходит do или do not.','Закончи короткий ответ.');
 item('I ___ '+obj+' '+alt(ps,i)+'.',v,[s,'am '+ing],'Подлежащее I. Для обычного действия нужен глагол без -s и без am.',def+'Подчеркни, что это привычка в Present Simple.');
 order('Собери утвердительное предложение. Действие • '+meaning+'.',one+' '+freq1+' '+does+'.','Начни с имени '+nru+'. Слово частоты поставь прямо перед действием.','Имя, слово частоты, глагол с окончанием, остальные слова.');
 order('Составь вопрос о привычке. Действие • '+meaning+'.','Do '+two+' '+base+' '+time+'?','Начни с Do '+two+'. Время поставь в конец.','За Do поставь сразу всю группу, затем действие и время.');
 order('Собери отрицание. Действие • '+meaning+'.',one+' does not '+base+' '+time+'.','Начни с имени '+nru+'. Время поставь в конец.','Имя, затем does not, действие без окончания и время.');
 use('continuous');
 item(one+' ___ '+progress+' now.','is',['am','are'],isS+'Для he и she бери is.',ongoing+'Выбери слово перед глаголом.');
 item(cap(two)+' are ___ '+obj+' now.',ing,[v,s],ingHint,ongoing+inf);
 item('I ___ not '+progress+'.','am',['is','are'],'В отрицательной форме после I поставь am, затем not.','Скажи про себя, что сейчас этого не делаешь.');
 item('___ '+two+' '+progress+' now?','Are',['Is','Do'],isP+'Вынеси are перед всей группой.',def+'Спроси, что происходит сейчас.');
 item('Is '+one+' '+progress+'? '+(plural?'Yes, ':'No, ')+pro+' ___.',plural?'is':"isn't",plural?['does',"isn't"]:["doesn't",'is'],'В вопросе уже есть is. Сохрани его и добавь not в отрицательном ответе.','Дай короткий ответ без повторения действия.');
 item('Why ___ '+one+' '+progress+'?','is',['are','does'],'Сначала Why, потом is, имя и действие с -ing.','Спроси о причине. '+def);
 item('They are not ___ '+obj+' right now.',ing,[v,s],'После are not здесь нужна форма на -ing. '+ingHint,def+'Подбери действие для отрицания.');
 item(cap(two)+' ___ '+progress+' at the moment.','are',['am','is'],aux2+'С ней нужна форма are.','Вставь форму to be для группы.');
 item(cap(sub)+' ___ '+progress+' right now.',aux,['am','is','are'].filter(w=>w!==aux),'Запомни пару '+sub+' '+aux+'.',cap(sru)+' в центре кадра. Подбери форму to be.');
 item('Are '+two+' '+progress+'? '+(plural?'No, ':'Yes, ')+'they ___.',plural?"aren't":'are',plural?['are',"isn't"]:["aren't",'do'],'Возьми are из вопроса и учти Yes или No.','Ответь за всю группу.');
 item(friend+' is ___ '+obj+' at the moment.',ing,[v,s],ingHint,'Выбери форму на -ing. '+def);
 item(one+' '+does+' '+time+'. Right now '+pro+' ___ '+obj+'.','is '+ing,[s,'are '+ing],'В первой части привычка, во второй идёт действие. С '+pro+' поставь is и форму на -ing.','Продолжи в Present Continuous.');
 item('Is '+one+' ___ '+obj+' now?',ing,[s,v],ingHint,'Закончи вопрос о действии в момент речи. '+def);
 order('Собери описание кадра. Действие • '+meaning+'.',combo+progress+' now.','Поставь '+cap(sub)+' в начало, now в конец.','Подлежащее, форма to be, действие с -ing, затем остальные слова.');
 order('Задай вопрос о происходящем. Действие • '+meaning+'.','Is '+one+' '+progress+' now?','Начни с Is. Слово now поставь в конец.','После Is поставь имя '+nru+' и действие с -ing.');
 order('Собери отрицание о том, что происходит сейчас. Действие • '+meaning+'.',cap(two)+' are not '+progress+'.','Начни с группы. Это '+gru+'.','Группа, затем are not и глагол с -ing.');
 use('past');
 item(noun+' ___ '+obj+' '+y+'.',past,[s,ing],pastNote(v,past),'Событие уже закончилось. '+inf);
 item('Did '+one+' ___ '+obj+' '+y+'?',v,[s,ing],'Помощник Did уже показывает прошлое. '+baseHint,'Задай вопрос о прошлом. '+def);
 item(cap(two)+' did not ___ '+obj+' '+alt(ptime,i)+'.',v,[s,ing],'После did not бери начальную форму.','Скажи, что герои этого не делали.');
 item('___ '+two+' '+base+' '+y+'?','Did',['Do','Does'],'Вынеси Did в начало вопроса. Смотри на время в конце.','Начни вопрос о прошлом.');
 item('Did '+one+' '+base+'? '+(plural?'No, ':'Yes, ')+pro+' ___.',plural?"didn't":'did',plural?['did',"doesn't"]:['does',"didn't"],'В ответе повтори did. Для No добавь not.','Ответь одним словом после местоимения.');
 item('I '+base+' '+time+'. Yesterday I ___ '+obj+'.',past,[ing,s],'Yesterday показывает, что действие уже в прошлом. '+pastNote(v,past),'Сравни привычку и то, что было вчера.');
 if(i%3===0)order('Собери рассказ о прошлом. Действие • '+meaning+'.',one+' '+past+' '+obj+' '+y+'.','Начни с имени '+nru+'. Указание времени поставь в конец.','В утверждении нужен глагол в прошедшем времени.');
 else if(i%3===1)order('Собери вопрос о прошлом. Действие • '+meaning+'.','Did '+two+' '+base+' '+y+'?','Начни с Did '+two+'. Время поставь в конец.','После Did укажи действующих лиц, затем начальную форму действия.');
 else order('Собери отрицание в прошедшем времени. Действие • '+meaning+'.',one+' did not '+base+' '+y+'.','Первое слово • '+one+'. Указание времени поставь в конец.','Между именем и глаголом действия поставь did not.');
 use('perfect');
 const helper=plural?'have':'has';
 const pHint=part===past&&past!==v?'Вторая и третья формы совпадают. '+pastNote(v,past):'Три формы глагола • '+[v,past,part].join(', ')+'. Нужна третья.';
 item(one+' ___ already '+done+'.','has',['have','is'],isS+'Для he и she используй has.','Результат уже есть. Вставь помощника Present Perfect.');
 item(cap(two)+' have just ___ '+obj+'.',part,[ing,s],pHint,'Это случилось только что. Нужна форма глагола '+v+'.');
 item('___ '+who+' ever '+done+'?',cap(helper),[plural?'Has':'Have','Does'],(plural?isP:isS)+'Вынеси '+helper+' в начало.','Спроси, случалось ли это когда-нибудь.');
 item('I have not ___ '+obj+' yet.',part,[s,ing],'После have not нужна третья форма. '+pHint,'Действие ещё не выполнено. '+inf);
 item('Has '+one+' '+done+'? '+(plural?'Yes, ':'No, ')+pro+' ___.',plural?'has':"hasn't",plural?["hasn't",'have']:['has',"haven't"],'Повтори has из вопроса. Если ответ отрицательный, добавь not.','Ответь кратко в Present Perfect.');
 item('We ___ '+done+' before.','have',['has','are'],'После we нужен помощник have.','Такое уже случалось. Выбери вспомогательный глагол Present Perfect.');
 if(i%3===0)order('Собери фразу о результате. Действие • '+meaning+'.',one+' has already '+done+'.','Начни с имени. Поставь already между двумя глаголами.','После имени идут has, already и третья форма глагола.');
 else if(i%3===1)order('Спроси об опыте. Действие • '+meaning+'.','Have '+two+' ever '+done+'?','Начни с Have '+two+'. После группы поставь ever.','После Have назови группу, затем ever и третью форму.');
 else order('Собери отрицание в Present Perfect. Действие • '+meaning+'.','I have not '+done+' yet.','Первое слово • I. Последнее • yet.','После I поставь have not и третью форму действия.');
 use('future');
 item(noun+' ___ '+base+' '+f+'.','will',['did','does'],'Для прогноза в будущем всем подходит will.',def+'Сделай прогноз в Future Simple.');
 item('We will ___ '+obj+' '+f+'.',v,[s,ing],'После will глагол ставим без окончаний.','Выбери действие в будущем. '+inf);
 item(one+' will not ___ '+obj+' '+alt(ftime,i)+'.',v,[ing,s],'После will not используй начальную форму глагола.','Закончи отрицание. '+def);
 item('___ '+two+' '+base+' '+alt(ftime,i+1)+'?','Will',['Did','Does'],'Сначала Will, потом вся группа, затем глагол без окончаний.','Задай вопрос в Future Simple.');
 item('Will '+one+' '+base+'? '+(plural?'No, ':'Yes, ')+pro+' ___.',plural?"won't":'will',plural?['will',"didn't"]:["won't",'does'],'В кратком ответе нужны will для Yes и won’t для No.','Дай короткий ответ о будущем.');
 item('Yesterday I '+past+' '+obj+'. Tomorrow I ___ '+obj+'.','will '+v,[past,'will '+s],'После Tomorrow опиши будущее. Возьми will и начальную форму.','Сравни вчера и завтра. Используй Future Simple во второй фразе.');
 if(i%3===0)order('Сделай прогноз. Действие • '+meaning+'.',one+' will '+base+' '+f+'.','Начни с имени '+nru+'. Время поставь в конец.','За именем поставь will и действие.');
 else if(i%3===1)order('Спроси о будущем. Действие • '+meaning+'.','Will '+two+' '+base+' '+f+'?','Начни с Will '+two+'. Время поставь в конец.','Назови группу сразу после Will и поставь глагол без окончаний.');
 else order('Собери отрицательное предложение о будущем. Действие • '+meaning+'.',one+' will not '+base+' '+f+'.','Первое слово • '+one+'. Время поставь в конец.','После имени поставь will not и действие без окончания.');
}
// Меняем сюжет и героя между заданиями, даже если интерфейс выдаёт их по порядку.
for(const [topic,records] of Object.entries(result)){
 const n=records.length/verbs.length;
 const final=records.map((_,j)=>records[(((j%n)*7+Math.floor(j/n))%verbs.length)*n+(j%n)]);
 register(topic,final);
}
})();
