(()=>{
const scenes=[
['Mia','reads a book','reading a book','read a book','read a book','read a book','читать книгу'],
['Mia','draws a picture','drawing a picture','drew a picture','drawn a picture','draw a picture','рисовать'],
['Mia','eats a sandwich','eating a sandwich','ate a sandwich','eaten a sandwich','eat a sandwich','есть сэндвич'],
['Mia','rides a bike','riding a bike','rode a bike','ridden a bike','ride a bike','ехать на велосипеде'],
['Ben','plays football','playing football','played football','played football','play football','играть в футбол'],
['Ben','drinks water','drinking water','drank water','drunk water','drink water','пить воду'],
['Ben','plays the guitar','playing the guitar','played the guitar','played the guitar','play the guitar','играть на гитаре'],
['Ben','swims','swimming','swam','swum','swim','плавать'],
['Leo','sleeps','sleeping','slept','slept','sleep','спать'],
['Leo','runs','running','ran','run','run','бегать'],
['Leo','jumps over a log','jumping over a log','jumped over a log','jumped over a log','jump over a log','прыгать через бревно'],
['Leo','brushes his teeth','brushing his teeth','brushed his teeth','brushed his teeth','brush his teeth','чистить зубы'],
['The frog','dances','dancing','danced','danced','dance','танцевать'],
['The frog','sings','singing','sang','sung','sing','петь'],
['The frog','flies a kite','flying a kite','flew a kite','flown a kite','fly a kite','запускать воздушного змея'],
['The frog','cooks soup','cooking soup','cooked soup','cooked soup','cook soup','готовить суп'],
['Pip','washes his hands','washing his hands','washed his hands','washed his hands','wash his hands','мыть руки'],
['Pip','reads a book','reading a book','read a book','read a book','read a book','читать книгу'],
['Pip','dances','dancing','danced','danced','dance','танцевать'],
['Pip','plays the drum','playing the drum','played the drum','played the drum','play the drum','играть на барабане'],
['The elephant','paints a flower','painting a flower','painted a flower','painted a flower','paint a flower','рисовать цветок'],
['The elephant','waters the flowers','watering the flowers','watered the flowers','watered the flowers','water the flowers','поливать цветы'],
['The elephant','sleeps','sleeping','slept','slept','sleep','спать'],
['The elephant','holds a balloon','holding a balloon','held a balloon','held a balloon','hold a balloon','держать шарик'],
['The fox','rides a scooter','riding a scooter','rode a scooter','ridden a scooter','ride a scooter','кататься на самокате'],
['The fox','eats a banana','eating a banana','ate a banana','eaten a banana','eat a banana','есть банан'],
['The fox','takes a photo','taking a photo','took a photo','taken a photo','take a photo','делать снимок'],
['The fox','throws a paper plane','throwing a paper plane','threw a paper plane','thrown a paper plane','throw a paper plane','бросать бумажный самолётик']];
const photo=i=>i<16?i+16:i+36, next=(i,n)=>i-i%4+(i+n)%4;
const all={};const add=(k,x)=>(all[k]??=[]).push(x);
const pic=(topic,img,q,a,d,ru,hint)=>add(topic,{img,q,a,d,ru,hint,type:'choice'});
const find=(topic,img,q,imgs,ru,hint)=>add(topic,{img,q,imgs,ru,hint,type:'find',a:q});
for(let i=0;i<scenes.length;i++){
 const [s,v,ing,past,pp,base,gloss]=scenes[i],img=photo(i),z=scenes[next(i,1)],w=scenes[next(i,2)],imgs=[img,photo(next(i,1)),photo(next(i,2))];
 for(const [key,verb,t,c,beg,end,tip] of [
 ['simple',v,1,'Привычка героя','Every day ','','Герой один. В Present Simple у его действия есть окончание -s или -es.'],
 ['continuous',ing,2,'Прямо сейчас','',' now','Сейчас действие длится. После is нужна форма с -ing.'],
 ['past',past,3,'Что было вчера?','Yesterday ','','Для вчерашнего события нужна форма Past Simple.'],
 ['perfect',pp,4,'Герой это уже сделал','','','После has already нужна третья форма глагола.'],
 ['future',base,5,'План на завтра','',' tomorrow','После will возьми глагол без окончаний.']]){
 const lead=key==='continuous'?' is':key==='perfect'?' has already':key==='future'?' will':'',sn=s.startsWith('The ')&&beg?s.toLowerCase():s;
 const q=beg+sn+lead+' ___'+end+'.',full=q.replace('___',verb);
 find(key,img,full,imgs,'Выбери картинку к фразе.',gloss[0].toUpperCase()+gloss.slice(1)+' • '+base);
 pic(key,img,q,verb,[z[t],w[t]],c+' • Найди действие на картинке.',gloss+' → '+base+'. '+tip);
 const d=[...new Set([ing,base,v,past,pp])].filter(x=>x!==verb).slice(0,2);
 pic(key,img,q,verb,d,'Подбери форму глагола. '+base+' • '+gloss,tip);
 }
 const answer=s+' is '+ing+'.';
 add('continuous',{type:'order',q:'',a:answer,img,ru:'Собери подпись к кадру. Начни с героя.',hint:'Сначала назови героя, затем добавь is и действие с -ing.'});
 add('simple',{type:'order',q:'',a:s+' '+v+' every day.',img,ru:'Назови привычку. Поставь every day в конце.',hint:'Начни с героя. Для одного героя к глаголу добавь -s или -es.'});
 for(const [key,question,truth,fake] of [['simple','Does ',base,z[5]],['continuous','Is ',ing,z[2]]]){
 const start=question+(s.startsWith('The ')?s.toLowerCase():s)+' ',end=key==='simple'?' every day?':' now?',aux=key==='simple'?'does':'is',pro=s==='Mia'?'she':['Leo','Ben','Pip'].includes(s)?'he':'it',yes='Yes, '+pro+' '+aux+'.',no='No, '+pro+' '+aux+' not.';
 for(const right of [true,false])pic(key,img,start+(right?truth:fake)+end,right?yes:no,[right?no:yes],key==='simple'?'На фото привычка героя. Ответь по картинке.':'Совпадают ли вопрос и картинка?',base+' • '+gloss+'. Смотри на действие.');
 }
}
const spots=[['ball','in','the box'],['ball','on','the box'],['ball','next to','the box'],['ball','between','the boxes'],['duck','under','the chair'],['duck','on','the chair'],['duck','in front of','the backpack'],['duck','behind','the backpack']];
spots.forEach(([noun,prep,ref],i)=>{
 const img=i+32, sentence='The '+noun+' is '+prep+' '+ref+'.',q='The '+noun+' is ___ '+ref+'.',d=(i<4?['in','on','next to','between']:['under','on','behind','in front of']).filter(x=>x!==prep).slice(0,2);
 pic('place',img,q,prep,d,'Где предмет? Выбери предлог по картинке.',['Внутри','Сверху','Рядом','Между','Под','На поверхности','Перед','За'][i]+' • '+prep);
 find('place',img,sentence,[img,32+next(i,1),32+next(i,2)],'Где спрятался предмет?','Посмотри на '+prep+'.');
 add('place',{type:'order',q:'',a:sentence,img,ru:'Собери подпись. Начни с The '+noun+'.',hint:'Сначала назови предмет, потом добавь is и место.'});
});
const counts=[['an apple','two apples'],['an orange','three oranges'],['an umbrella','two umbrellas'],['a backpack','three backpacks']];
for(let i=0;i<8;i++){
 const img=40+i,j=i%2,[one,many]=counts[i>>1],name=j?many:one;
 const imgs=[img,40+(i^1),40+(i+2)%8];
 find('number',img,name,imgs,'Выбери правильную картинку.','Проверь и предмет, и количество.');
 pic('there',img,'There ___ '+name+'.',j?'are':'is',[j?'is':'are'],'Что есть на картинке?',j?'Предметов несколько.':'Предмет один.');
 find('there',img,'There '+(j?'are ':'is ')+name+'.',imgs,'Найди кадр по описанию.','Сосчитай предметы.');
 pic('number',img,'I can see ___.',name,[j?one:many,counts[((i>>1)+1)%4][j]],'Посмотри и выбери точное описание.','Сосчитай предметы и проверь окончание.');
 find('have',img,'I have got '+name+'.',imgs,'Что у тебя есть?','Ищи подходящее количество.');
 for(const near of [true,false])pic('demonstratives',img,'___ '+(j?'are ':'is ')+name+'.',near?(j?'These':'This'):(j?'Those':'That'),near?(j?['This','Those']:['These','That']):(j?['That','These']:['Those','This']),near?'Предметы прямо у тебя в руках.':'Покажи на то, что далеко.',j?'Несколько объектов. Выбери these или those.':'Один объект. Выбери this или that.');
}
const cap=s=>s[0].toUpperCase()+s.slice(1);
const beForms=['am','is','are'];
const pronouns=['I','You','He','She','It','We','They','Mia','Ben','Leo','Pip','Mia and Ben','Leo and Pip'];
const traits=[['happy','радость','😊'],['sad','грусть','😢'],['tired','усталость','🥱'],['fast','быстрый','⚡'],['slow','медленный','🐢'],['ready','готов','🏁'],['hungry','хочется есть','🥪'],['thirsty','хочется пить','💧'],['cold','холодно','❄️'],['hot','жарко','☀️'],['wet','мокрый','💦'],['dry','сухой','🌤️']];
pronouns.forEach((s,i)=>traits.forEach(([adj,gloss,art],j)=>{
 const f=i===0?'am':[1,5,6,11,12].includes(i)?'are':'is',ds=beForms.filter(x=>x!==f),hint=s+' + '+f+'. '+adj+' • '+gloss+'.';
 const you=i>0&&i<7?s.toLowerCase():s;
 const choice=(q,a,d,ru)=>add('be',{q,a,d,ru:ru+' '+adj+' • '+gloss,art,type:'choice',hint});
 choice(s+' ___ '+adj+'.',f,ds,'Выбери глагол.');
 if((i+j)%3===0)add('be',{q:'',a:s+' '+f+' not '+adj+'.',ru:'Собери отрицание. Начни с '+s+'. '+adj+' • '+gloss,art,type:'order',hint:hint+' Поставь not после глагола.'});
 else if((i+j)%3===1)choice(s+' ___ not '+adj+'.',f,ds,'Найди слово перед not.');
 else choice('___ '+you+' '+adj+'?',cap(f),ds.map(cap),'Задай вопрос.');
}));
function item(k,img,q,a,d,ru,hint){pic(k,img,q,a,d,ru,hint)}
const tags=['happy','sad','tired','Mia','Ben','big','small','fast','red','blue','slow','Pip','hot','cold','hungry','thirsty'];
function set(k,ids,lead,ru,verb,others,tip){
 ids.forEach((img,i)=>{
  const v=img>=48?['wet','dry','dirty','clean'][img-48]:tags[img],sentence=lead+' '+verb+' '+v+'.',resolve=num=>ids[(i+num)%ids.length],alt=num=>resolve(num)>=48?['wet','dry','dirty','clean'][resolve(num)-48]:tags[resolve(num)];
  const side=[resolve(1),resolve(2)];
  const clue=tip+' '+(img<3?['Лёва улыбается.','Лёва грустит.','Лёва зевает.'][img]:'');
  if(ids.length>=3)find(k,img,sentence,[img,...side],ru+' Найди верный кадр.',clue);
  item(k,img,lead+' '+verb+' ___.',v,ids.length>2?[alt(1),alt(2)]:[alt(1)],ru+' Договори по картинке.',clue);
  item(k,img,lead+' ___ '+v+'.',verb,others,ru+' Верни глагол.',clue);
  add(k,{img,q:'',a:sentence,ru:ru+' Собери фразу. Начни с '+lead+'.',hint:tip,type:'order'});
 })
}
set('l1',[0,1,2],'I','Ты в роли Лёвы.','am',['are'],'О себе говори I am.');
set('l1',[0,1,2],'You','Обратись к Лёве.','are',['am'],'Обратись к другу со словами You are.');
for(const [img,person] of [[3,'Mia'],[0,'Leo']])for(const [s,v] of [['I','am'],['You','are']]){
 item('l1',img,'___ '+v+' '+person+'.',s,[s==='I'?'You':'I'],s==='I'?'Герой представляется.':'Назови того, кого видишь.','I am • я. You are • ты.');
}
set('l2',[5,6],'It','Опиши размер животного.','is',['am','are'],'It is • так можно сказать об одном животном.');
for(const [img,s,n,ru] of [[3,'She','Mia','Мия'],[4,'He','Ben','Бен']]){
 item('l2',img,'___ is '+n+'.',s,['It',s==='He'?'She':'He'],'Представь героя по имени.',ru+'. '+s+' is '+n+'.');
 item('l2',img,s+' ___ '+n+'.','is',['are','am'],'Представь героя по имени.','He и she дружат с is.');
 find('l2',img,s+' is '+n+'.',[img,img===3?4:3,5],'Найди героя.',s+' • '+ru+'.');
 add('l2',{img,q:'',a:s+' is '+n+'.',ru:'Собери фразу про героя. Начни с местоимения.',hint:ru+' • '+s+'.',type:'order'});
}
for(const [img,tag,gloss,other] of [[5,'big','большой',6],[6,'small','маленький',5],[7,'fast','быстрый',10],[10,'slow','медленный',7]]){
 find('l2',img,'It is '+tag+'.',[img,other],'Выбери животное по описанию.',tag+' • '+gloss+'.');
 item('l2',img,'___ is '+tag+'.','It',['You','I'],'Опиши одно животное.','Подойдёт It is. '+tag+' • '+gloss+'.');
}
set('l3',[8,9],'It','Назови цвет джипа.','is',['are','am'],'Один джип • It is.');
for(const [img,names,other] of [[8,'Мия и Бен','Лёва и Пип'],[9,'Лёва и Пип','Мия и Бен']]){
 for(const [s,ru] of [['We','Вы едете в этом джипе. Скажи о себе и друге.'],['They','Ты смотришь на другую команду. Скажи о ней.']]){
 for(const [adj,g] of [['ready','готовы'],['fast','быстрые'],['happy','рады'],['tired','устали'],['slow','медленные']]){
  const say=names+' '+g+'. '+ru,tip='We • мы. They • они. С обоими словами нужен глагол are.';
  if((img+adj.length)%2) item('l3',img,'___ are '+adj+'.',s,[s==='We'?'They':'We','He'],say,tip);
  else item('l3',img,s+' ___ '+adj+'.','are',['am','is'],say,tip);
  add('l3',{q:'',img,type:'order',a:s+' are '+adj+'.',ru:say+' Составь фразу.',hint:tip});
 }
 }
 find('l3',img,'It is '+tags[img]+'.',[img,img===8?9:8],'Найди нужный джип.','Red • красный. Blue • синий.');
}
set('be',[12,13,14,15],'It','Посмотри на верблюда.','is',['am','are'],'Для одного животного подходит It is.');
set('be',[48,49,50,51],'It','Посмотри на лягушку.','is',['am','are'],'Про лягушку можно сказать It is.');
const things=[[5,'elephant'],[6,'mouse'],[7,'cheetah'],[8,'red jeep'],[9,'blue jeep'],[10,'tortoise'],[11,'monkey'],[12,'camel'],[40,'apple'],[42,'orange'],[44,'umbrella'],[46,'backpack'],[48,'frog'],[60,'fox'],[56,'elephant with a brush']];
for(const [img,noun] of things){
 const ind=/^[aeiou]/.test(noun)?'an':'a',note=ind==='a'?'Первый звук согласный.':'Первый звук гласный.';
 pic('articles',img,'Look! I can see ___ '+noun+'.',ind,[ind==='a'?'an':'a','∅'],'Назови предмет или животное впервые.',note);
 pic('articles',img,'I can see '+ind+' '+noun+'. ___ '+cap(noun).toLowerCase()+' is in my photo.','The',['A','An','∅'],'Говорим о том же герое или предмете.','Уже знаем, о ком или о чём идёт речь.');
 pic('have',img,'Mia ___ got a photo of '+ind+' '+noun+'.','has',['have','is'],'Фотография у Мии.','Об одном человеке говорим has got.');
 pic('there',img,'There ___ '+ind+' '+noun+' in this photo.','is',['are','am'],'Что попало в кадр?','Назван один герой или предмет.');
}
for(let i=0;i<scenes.length;i++){
 const [s,v,ing,past,pp,base,gloss]=scenes[i],img=photo(i);
 pic('mixed',img,s+' ___ every morning.',v,['is '+ing,base],'Опиши утреннюю привычку. '+gloss+'.','Every morning • каждое утро. Выбирай Present Simple.');
 pic('mixed',img,'Look! '+s+' ___ now.','is '+ing,[v,base],'Что происходит в кадре? '+gloss+'.','Now • сейчас. Подходит is + действие с -ing.');
 for(const [p,t] of [['on','Saturdays'],['in','the morning'],['at','five o’clock']])pic('time',img,s+' '+v+' ___ '+t+'.',p,['on','in','at'].filter(f=>f!==p),'Когда герой это делает? '+gloss+'.',p==='on'?'Перед днём недели ставь on.':p==='in'?'Запомни in the morning.':'Перед точным временем нужно at.');
}
for(const [i,s,n] of [[64,'She','Мия'],[68,'He','Бен']]){
 for(const [j,adj] of ['happy','sad','tired','fast'].entries()){
  const img=i+j,phrase=s+' is '+adj+'.',tip=(s==='She'?'She • она.':'He • он.')+' '+adj+' • '+['радость','грусть','усталость','быстрый бег'][j]+'.';
  find('l2',img,phrase,[img,i+(j+1)%4,(i===64?68:64)+j],'Найди героя и его настроение или действие.',tip);
  pic('l2',img,'___ is '+adj+'.',s,[s==='She'?'He':'She','It'],'Опиши героя по картинке.',tip);
  pic('l2',img,s+' is ___.',adj,['happy','sad','tired','fast'].filter(t=>t!==adj).slice(0,2),'Посмотри, как выглядит '+n+'.',tip);
  add('l2',{img,q:'',a:phrase,type:'order',ru:'Составь подпись к фотографии. Начни с местоимения.',hint:tip});
  if(i===64&&j<3)for(const [pronoun,verb,role] of [['I','am','Ты в роли Мии.'],['You','are','Обратись к Мии.']]){
    find('l1',img,pronoun+' '+verb+' '+adj+'.',[img,64+(j+1)%3,64+(j+2)%3],role+' Найди верное настроение.',tip.split(". ")[1]);
    pic('l1',img,pronoun+' ___ '+adj+'.',verb,[verb==='am'?'are':'am'],role+' Подбери глагол.',pronoun+' + '+verb+'.');
    pic('l1',img,'___ '+verb+' '+adj+'.',pronoun,[pronoun==='I'?'You':'I'],role+' Выбери начало.',pronoun+' + '+verb+'.');
  }
 }
}
for(const [i,team] of [[72,'Мия и Бен'],[76,'Лёва и Пип']]){
 for(const [j,adj] of ['ready','fast','tired','sad'].entries()){
  const img=i+j,tip=adj+' • '+['готовы','быстро едут','устали','грустят'][j]+'.';
  for(const [s,r] of [['We','Ты в команде. Скажи о вас.'],['They','Ты зритель. Скажи о них.']]){
   const phrase=s+' are '+adj+'.';
   find('l3',img,phrase,[img,i+(j+1)%4,i+(j+2)%4],team+'. '+r+' Выбери кадр.',tip);
   pic('l3',img,s+' are ___.',adj,['ready','fast','tired','sad'].filter(t=>t!==adj).slice(0,2),r+' Посмотри на команду.',tip);
   pic('l3',img,'___ are '+adj+'.',s,[s==='We'?'They':'We','She'],r,'We • мы. They • они.');
  }
 }
}
for(const [key,rows] of Object.entries(all))register(key,rows);
})();
