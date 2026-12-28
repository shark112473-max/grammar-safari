// Mini-dialogues, radio reports and deduction tasks. The text of a form is stable across reloads.
const Workshop = (() => {
  const conversations = {
    be:[
      ['Are you the guide?', 'Yes, I am. Follow me!'], ['Is Tom tired?', 'No, he is full of energy.'],
      ['Where are the monkeys?', 'They are up in the tree.'], ['Why is Mia sad?', 'Her kite is broken.'],
      ['What colour is your tent?', 'It is bright orange.'], ['Who is your partner?', 'My little sister.']
    ],
    simple:[
      ['When do you train?', 'Every Friday.'], ['Where does your team meet?', 'At the old bridge.'],
      ['How does Kim get to school?', 'She rides her bike.'], ['What does the fox eat?', 'Berries and eggs.'],
      ['Who feeds the birds?', 'My dad does.'], ['Why do you wear boots?', 'Because the path is wet.']
    ],
    continuous:[
      ['Who is taking photos?', 'The girl in blue.'], ['What are you building?', 'A tree house.'],
      ['Where is Leo hiding?', 'Behind the boat.'], ['Why are you running?', 'We are late!'],
      ['What is the band playing?', 'A new song.'], ['Is the baby sleeping?', 'No, she is wide awake.']
    ],
    mixed:[
      ['What do you usually have for lunch?', 'Soup and bread.'], ['What are you drinking now?', 'Cold milk.'],
      ['How often do you swim?', 'Twice a week.'], ['Where are the kids swimming today?', 'In the lake.'],
      ['Why is Ben wearing a coat?', 'It is cold outside.'], ['Who usually helps Ben?', 'His big brother.']
    ],
    past:[
      ['Where did you find the shell?', 'On the beach.'], ['When did you leave?', 'At sunrise.'],
      ['Who won the race?', 'A boy from our class.'], ['What did you buy?', 'A wooden drum.'],
      ['How did you get home?', 'By train.'], ['Why did you stop?', 'We heard a strange noise.']
    ],
    perfect:[
      ['Have you ever flown a kite?', 'Yes, many times.'], ['Where has Max gone?', 'To the river.'],
      ['What has Anna painted?', 'A picture of our camp.'], ['How many photos have you taken?', 'Only three.'],
      ['Who has eaten my cake?', 'The little monkey has!'], ['Why is your coat wet?', 'I have just washed it.']
    ],
    future:[
      ['Who will lead the team?', 'Our new captain.'], ['When will you be back?', 'At five.'],
      ['Where will we sleep?', 'In a tent.'], ['How will you cross the river?', 'By boat.'],
      ['What will you take for lunch?', 'Two sandwiches.'], ['Will it rain tomorrow?', 'No, it will be sunny.']
    ],
    articles:[
      ['I can hear a dog.', 'The dog is barking.'], ['I have an umbrella.', 'The umbrella is wet.'],
      ['Look! A little boat!', 'The boat has a red sail.'], ['I found an egg.', 'The egg is still warm.'],
      ['Here is a letter.', 'The letter is from Kim.'], ['I drew an elephant.', 'The elephant has big ears.']
    ],
    number:[
      ['One tooth', 'two teeth'], ['One mouse', 'three mice'], ['One child','four children'],
      ['One leaf','five leaves'], ['One foot','two feet'], ['One goose','six geese']
    ],
    demonstratives:[
      ['Мой рюкзак у меня в руках.','This is my bag.'], ['Те деревья за рекой.','Those are trees.'],
      ['Эти монеты на ладони.','These are coins.'], ['Вон та башня на горе.','That is a tower.'],
      ['Этот шарф на мне.','This is my scarf.'], ['Те ботинки у дальней стены.','Those are boots.']
    ],
    there:[
      ['Is there a lion here?', 'No, there is only a tiger.'], ['How many ducks are there?', 'There are six.'],
      ['What is there in the sky?', 'A big rainbow.'], ['Where is there a free seat?', 'Next to Mia.'],
      ['Are there any apples left?', 'No, just pears.'], ['Is there a clock on the wall?', 'Yes, it says ten.']
    ],
    have:[
      ['Who has got the map?', 'Our guide has.'], ['What has Kim got on her head?', 'A green hat.'],
      ['How many brothers have you got?', 'Only one.'], ['Has the bike got a bell?', 'Yes, it rings loudly.'],
      ['Have we got any milk?', 'No, just water.'], ['Why have you got a torch?', 'It is dark in the cave.']
    ],
    comparative:[
      ['The bus is slower than the train.', 'The train is faster.'], ['Max is taller than Ben.', 'Ben is shorter.'],
      ['My bag is heavier than yours.', 'Your bag is lighter.'], ['Our room is colder than theirs.', 'Their room is warmer.'],
      ['The red kite is cheaper than the blue one.', 'The blue kite costs more.'], ['Mia is older than Ann.', 'Ann is younger.']
    ],
    superlative:[
      ['Who is the fastest?', 'The runner in first place.'], ['Which box is the heaviest?', 'The one that weighs the most.'],
      ['Which tree is the tallest?', 'The tree above all the others.'], ['Who is the youngest?', 'The baby in the family.'],
      ['Which ticket is the cheapest?', 'The one that costs the least.'], ['Which trip is the longest?', 'The trip that lasts all day.']
    ],
    degrees:[
      ['as fast as','такой же быстрый'],['slower than','медленнее'],['the safest','самый безопасный'],
      ['not as heavy as','не такой тяжёлый'],['more interesting than','интереснее'],['the best','лучший']
    ],
    place:[
      ['Where is my sock?', 'On your foot.'], ['Where is the moon?', 'Above the clouds.'],
      ['Where is my hat?', 'On your head.'], ['Where is the fish?', 'In the pond.'],
      ['Where is the ring?', 'On your finger.'], ['Where is the bird’s egg?', 'In the nest.']
    ],
    time:[
      ['When is breakfast?', 'At eight in the morning.'], ['Which day is our race?', 'On Friday.'],
      ['What month is the trip?', 'In June.'], ['What season is the lake frozen?', 'In winter.'],
      ['When do we see the stars?', 'At night.'], ['What year was the camp built?', 'In 2015.']
    ],
    motion:[
      ['Пересечь реку','swim across the river'],['Идти вдоль реки','walk along the river'],
      ['Выйти из пещеры','come out of the cave'],['Вбежать в пещеру','run into the cave'],
      ['Пролететь над лесом','fly over the forest'],['Обойти озеро','walk around the lake']
    ]
  };
  // Each statement has an explicit basis in its own recording. A false detail must be contradicted.
  const reports = {
    be:[['Kim is the captain.','The team is green.','Max is a guide.','His boots are wet.'],['Kim is the guide.','The team is blue.','Max is sad.','His boots are dry.']],
    simple:[['The fox swims every morning.','She draws after lunch.','She draws birds.','She sings on Fridays.'],['The fox swims in the sea.','She draws before lunch.','She draws fish in her book.','She sings alone at camp.']],
    continuous:[['The zebra is washing a jeep.','Two monkeys are painting.','A mouse is waving.','The speaker has a camera.'],['The zebra is driving the jeep.','Three monkeys are painting.','The mouse is asleep.','The monkeys are painting a boat.']],
    mixed:[['The giraffe usually eats leaves.','Today he is eating apples.','The zebra is with him.','They are flying a kite now.'],['He usually eats apples for lunch.','Today he is eating soup.','He is eating alone.','They are asleep now.']],
    past:[['Max found a camera.','He found it by the river.','He took a photo of a duck.','Kim got the camera back.'],['Max found a key.','He found the camera at school.','He took a photo of a frog.','He kept the camera.']],
    perfect:[['The book is about a safari.','Kim has drawn six animals.','Max has written a song.','The book has no title yet.'],['The book is about space.','Kim has drawn ten animals.','The song is about a mouse.','They have chosen a title.']],
    future:[['It will be cold.','The blanket is red.','Max will make hot soup.','They will play in the tent.'],['It will be hot.','The blanket is green.','Max will make cold soup.','The children will swim.']],
    articles:[['The bag is on a bus.','The backpack is purple.','There is an orange in it.','There is a tiger on the umbrella.'],['The bag is on a train.','The backpack is yellow.','The umbrella is in a car.','The tiger is on a hat.']],
    number:[['Two children open a box.','Three mice jump out.','Each mouse has an apple.','There are four oranges.'],['One child opens the box.','Two mice jump out.','The mice have no fruit.','There are five oranges.']],
    demonstratives:[['The small drum is near.','The big drum is Kim’s.','The red flags are in a hand.','Max’s flags are blue.'],['The little drum is far away.','Max owns the big drum.','The blue flags are in a hand.','The flags on the hill are red.']],
    there:[['The ducks are in a tent.','Three little ducks are in a bed.','A big duck is by the door.','Max’s bed has no ducks.'],['The surprise is in a boat.','There are five little ducks.','The big duck is on the bed.','Max has a duck in his bed.']],
    have:[['Kim has a guitar.','Max has two drums.','The speaker has a bell.','The bell is red.'],['Kim has no guitar.','Max has just one drum.','The speaker has a drum.','The bell is tiny.']],
    comparative:[['There are two scooters.','The yellow one is faster.','The blue one is lighter.','Kim takes the blue one.'],['There are three scooters.','The blue one is faster.','The yellow one is lighter.','Kim takes the yellow one.']],
    superlative:[['Three animals win prizes.','The monkey dances best.','The lion has the loudest voice.','The mouse tells the funniest story.'],['Only two animals win.','The mouse dances best.','The monkey has the loudest voice.','The lion tells the funniest story.']],
    degrees:[['There are three races.','Max and Kim run at the same speed.','Max swims faster than Kim.','The zebra wins the bike race.'],['There are two races.','Kim runs faster than Max.','Max swims slower than Kim.','Kim wins the bike race.']],
    place:[['The map is under a hat.','The key is between books.','The tent is green.','The treasure is in a red box.'],['The map is on a hat.','The key is between two bags.','The tent is yellow.','The treasure is in a big blue box.']],
    time:[['Camp opens in July.','They meet on Monday.','They play football in the afternoon.','They watch the stars at night.'],['Camp opens in June.','They meet on Friday.','The meeting starts at ten.','They play football in the morning.']],
    motion:[['The monkey goes through a tunnel.','She jumps over a log.','She swims across a river.','She gets into a blue boat.'],['She runs around the tunnel.','She crawls under the log.','She walks across a bridge.','The boat is red.']]
  };
  // Two independent clues narrow a square of four possible profiles to one.
  // Change the evidence as well as the target when the learner switches form.
  const cases={
    be:['Кто прислал открытку?', ['guide','cook'],['tired','happy'],['I am a guide.','I am a cook.'],['I am tired.','I am happy.']],
    simple:['Кто ведёт дневник?', ['runs','swims'],['Monday','Friday'],['I run every week.','I swim every week.'],['I train on Mondays.','I train on Fridays.']],
    continuous:['Кто сейчас на связи?', ['drawing','reading'],['garden','tent'],['I am drawing.','I am reading.'],['I am in the garden.','I am in the tent.']],
    mixed:['Сопоставь привычку и занятие сейчас.', ['usually · swims','usually · runs'],['now · dancing','now · cooking'],['I usually swim.','I usually run.'],['Today I am dancing.','Today I am cooking.']],
    past:['Кто оставил записку о вчерашнем дне?', ['park','zoo'],['by bus','by bike'],['I visited the park.','I went to the zoo.'],['I took a bus.','I rode my bike.']],
    perfect:['Кто уже выполнил эти дела?', ['made a cake','made a kite'],['read a book','drawn a map'],['I have made a cake.','I have made a kite.'],['I have read a book.','I have drawn a map.']],
    future:['Чьи это планы на каникулы?', ['sea','mountains'],['July','May'],['I will go to the sea.','I will go to the mountains.'],['I will travel in July.','I will travel in May.']],
    articles:['Чья сумка нашлась?', ['apple','banana'],['blue pen','red pen'],['I have an apple.','I have a banana.'],['The pen in my bag is blue.','The pen in my bag is red.']],
    number:['Кто так описывает свой зоопарк?', ['1 mouse','2 mice'],['1 goose','3 geese'],['I have one mouse.','I have two mice.'],['I have one goose.','I have three geese.']],
    demonstratives:['Кто показывает свои вещи?', ['рядом · keys','рядом · maps'],['вдали · boat','вдали · tent'],['These are my keys.','These are my maps.'],['That is my boat.','That is my tent.']],
    there:['Кто описывает свою комнату?', ['1 desk','2 desks'],['1 lamp','3 lamps'],['There is one desk.','There are two desks.'],['There is one lamp.','There are three lamps.']],
    have:['Кто рассказывает о своём рюкзаке?', ['camera','compass'],['drum','bell'],['I have got a camera.','I have got a compass.'],['I have got a drum, too.','I have got a bell, too.']],
    comparative:['Найди велосипедиста по скорости и массе велосипеда.', ['9 km/h','14 km/h'],['7 kg','11 kg'],['I am slower than a 10 km/h runner.','I am faster than a 10 km/h runner.'],['My bike is lighter than 9 kg.','My bike is heavier than 9 kg.']],
    superlative:['Кто выбрал такой маршрут? Сравни длину и цену.', ['2 km','6 km'],['$3','$8'],['I chose the shortest route.','I chose the longest route.'],['I bought the cheapest ticket.','I bought the most expensive ticket.']],
    degrees:['Сравни две башни с образцом высотой 5 м.', ['red · 5 m','red · 8 m'],['blue · 4 m','blue · 5 m'],['My red tower is as tall as the model.','My red tower is taller than the model.'],['My blue tower is shorter than the model.','My blue tower is as tall as the model.']],
    place:['Кто оставил записку о тайнике?', ['key · под книгой','key · в коробке'],['map · за лампой','map · на столе'],['My key is under a book.','My key is in a box.'],['My map is behind the lamp.','My map is on the table.']],
    time:['Кто зовёт тебя на тренировку?', ['Saturday','Sunday'],['9:00','12:00'],['We train on Saturday.','We train on Sunday.'],['We meet at nine.','We meet at noon.']],
    motion:['Какой следопыт прислал маршрут?', ['через реку','вдоль реки'],['к пещере','мимо пещеры'],['I go across the river.','I walk along the river.'],['Then I walk towards the cave.','Then I walk past the cave.']]
  };
  function mystery(id,v,random){
    const [ru,a,b,clue,other]=cases[id];
    const people=exams.shuffle(['Mia','Tom','Pip','Kim','Sam','Ben','Leo','Zoe','Max'],random);
    const i=v%2,j=(v>>1)%2;
    const cards=exams.range(4).map(n=>({name:people[n],left:a[n%2],right:b[n>>1]}));
    // The final forms require reasoning about an unreliable message.
    const extra=v===3?' В первом предложении ошибка, второе верно.':v===4?' Обе детали перепутаны. Найди карточку, где ни одна из них не совпадает.':'';
    const clues=[clue[v>=3?1-i:i],other[v===4?1-j:j]];
    if(v===1&&id!=='motion')clues.reverse();
    const q=clues.join(' ');
    const target=cards[i+j*2];
    return {type:'case',ru:ru+extra,q,cards,a:target.name,d:cards.filter(c=>c!==target).map(c=>c.name),
      hint:(v>=3?'После исправления остаётся только ':'Обе подсказки подходят только ')+target.name+' ('+target.left+' · '+target.right+').'};
  }
  function pairs(id,v,random){
    const lines=conversations[id], subset=[0,1,3].map(n=>lines[(n+v)%6]);
    const ru=id==='articles'?'Соедини находку и продолжение рассказа.':
      ['comparative','number','motion','degrees','demonstratives'].includes(id)?'Найди пару для каждой строки.':'Подбери ответы на три реплики.';
    const matches=exams.shuffle(subset,random);
    return {type:'pairs',ru:ru+' Используй каждую карточку один раз.',q:matches.map(x=>x[0]).join(' '),
      matches,a:matches.map(x=>x.join(' → ')).join(' · '),hint:'Сверь каждую пару отдельно. Все три пары дают один балл.'};
  }
  function radio(id,v,random) {
    const [yes,no]=reports[id];
    const slots=[[0,1],[2,3],[0,2],[1,3],[1,2]];
    const truths=slots[v].map(i=>yes[i]),errors=[0,1,2,3].filter(i=>!slots[v].includes(i)).map(i=>no[i]);
    const pickTrue=v%2===0;
    const keys=pickTrue?truths:errors;
    const script=window.ArtListening[id].script;
    return {type:'radio',ru:pickTrue?'Послушай рассказ. Отметь два верных сообщения.':'Репортёр перепутал детали. Отметь два неверных сообщения.',
      q:script,source:'../course/art/audio/'+id+'.mp3',variants:[...truths,...errors],keys,a:keys.join(' '),
      hint:'Сравни сообщения с записью. '+script};
  }
  const shortWord=s=>/^[a-z]{1,14}$/i.test(s);
  function context(x){
    return x.ru.replace(/Выбери глагол\. |Выбери пропущенный предлог\.?|Если артикль не нужен, выбери ∅\.|Выбери точный перевод места\.|Подбери направление\.|Как передать движение\?|Подбери a или an\.|Передай время события\. /g,'')
      .replace(/Выбери форму глагола (\w+)\./,'Глагол $1.').replace(/Вставь слово между двумя as\. /,'').replace(/Заполни пропуск в отрицании\. /,'').trim();
  }
  function repair(x,random){
    const wrong=exams.shuffle(x.d.filter(shortWord),random)[0];
    const sentence=exams.fill(x,wrong);
    const tokens=sentence.split(/\s+/), at=x.q.split(/\s+/).findIndex(w=>w.includes('___'));
    return {...x,type:'repair',q:sentence,tokens,at,sourceRow:x,
      ru:'Найди и замени одно слово. '+context(x),
      a:exams.fill(x),hint:wrong+' → '+x.a+'. '+x.hint};
  }
  function spelling(x,random){
    const letters=x.a.toLowerCase().split('');
    const extras=exams.shuffle([...new Set((x.d.join('')+'aeioustnmpr').toLowerCase())].filter(c=>/[a-z]/.test(c)&&!letters.includes(c)),random).slice(0,2);
    return {...x,type:'spell',letters:[...letters,...extras],a:x.a.toLowerCase(),
      ru:`Собери слово из букв. Две буквы лишние. ${context(x)}`,hint:exams.fill(x)+' '+x.hint};
  }
  function build(id,version,source){
    const v=version-1;
    let seed=[...id].reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,version*29);
    const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
    const pool=source.filter(x=>x.img==null&&x.type==='choice');
    const words=pool.filter(x=>shortWord(x.a)&&x.d.some(shortWord)&&x.q.includes('___'));
    const usable=x=>!x.ru.toLowerCase().split(/[^a-z]+/).includes(x.a.toLowerCase());
    const spell=words.filter(x=>usable(x)&&x.a.length>1).sort((a,b)=>b.a.length-a.a.length)[0];
    const fix=words.find(x=>x!==spell&&x.a.toLowerCase()!==spell.a.toLowerCase())||words.find(x=>x!==spell);
    // Keep pictures and both original sentence builds. Favour different answers among the cloze items that stay.
    const extra=pool.filter(x=>x!==spell&&x!==fix);
    const remaining=[];
    const forms=new Set([spell.a.toLowerCase(),fix.a.toLowerCase()]);
    while(remaining.length<pool.length-5) {
      let i=extra.findIndex(x=>!forms.has(x.a.toLowerCase()));
      const next=extra.splice(Math.max(i,0),1)[0];remaining.push(next);forms.add(next.a.toLowerCase());
    }
    const preserved=source.filter(x=>!pool.includes(x));
    const orders=preserved.filter(x=>x.type==='order');
    const display=preserved.filter(x=>x.type!=='order');
    // Space out the picture prompts, including charts in comparative forms.
    remaining.forEach((row,n)=>display.splice(1+n*2,0,row));
    const special=[pairs(id,v,random),repair(fix,random),radio(id,v,random),spelling(spell,random),mystery(id,v,random)];
    const slots=[[1,3,6,8,11],[0,2,5,7,10],[1,4,6,9,11],[0,3,5,8,10],[1,3,6,9,11]][v];
    return exams.range(12).map(i=>{
      const at=slots.indexOf(i);
      if(at>=0)return special[(at+v)%5];
      // Every adjacent pair of free slots gets one sentence build.
      if((!slots.includes(i+1)&&i<11&&(v+i)%2===0)||
         (i>0&&!slots.includes(i-1)&&(v+i)%2===0))return orders.shift();
      return display.shift();
    });
  }
  return {build};
})();
