/* Grammar Safari. Fictional objects, teams and places in a classroom game. */
(() => {
  'use strict';
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const an = s => /^[aeiou]/i.test(s) ? 'an' : 'a';
  const exercise = (q,a,d,hint,ru,art) => ({q,a,d,hint,ru,art,type:'choice'});
  const order = (q,hint,ru,art) => ({q,a:q,hint,ru,art,type:'order'});
  const tracks = {comparative:[],superlative:[],degrees:[],demonstratives:[],number:[]};
  const add = (track,...rows) => tracks[track].push(...rows);
  // One fictional comparison scene per line. All adjectives have three distinct forms.
  const scenes = [
    ['big','bigger','biggest','большой','box','boxes','коробки','📦'],
    ['small','smaller','smallest','маленький','button','buttons','пуговицы','🔘'],
    ['long','longer','longest','длинный','scarf','scarves','шарфы','🧣'],
    ['short','shorter','shortest','короткий','pencil','pencils','карандаши','✏️'],
    ['tall','taller','tallest','высокий','tower','towers','башни','🏰'],
    ['high','higher','highest','высокий','hill','hills','холмы','⛰️'],
    ['fast','faster','fastest','быстрый','car','cars','машины','🏎️'],
    ['slow','slower','slowest','медленный','boat','boats','лодки','⛵'],
    ['old','older','oldest','старый','tree','trees','деревья','🌳'],
    ['young','younger','youngest','молодой','puppy','puppies','щенки','🐶'],
    ['warm','warmer','warmest','тёплый','coat','coats','пальто','🧥'],
    ['cold','colder','coldest','холодный','lake','lakes','озёра','🌊'],
    ['hot','hotter','hottest','горячий','drink','drinks','напитки','☕'],
    ['sweet','sweeter','sweetest','сладкий','cake','cakes','торты','🎂'],
    ['heavy','heavier','heaviest','тяжёлый','bag','bags','сумки','🎒'],
    ['light','lighter','lightest','лёгкий','ball','balls','мячи','⚽'],
    ['easy','easier','easiest','лёгкий','puzzle','puzzles','головоломки','🧩'],
    ['funny','funnier','funniest','смешной','clown','clowns','клоуны','🤡'],
    ['happy','happier','happiest','счастливый','kitten','kittens','котята','🐱'],
    ['noisy','noisier','noisiest','шумный','robot','robots','роботы','🤖'],
    ['nice','nicer','nicest','приятный','room','rooms','комнаты','🛋️'],
    ['beautiful','more beautiful','most beautiful','красивый','flower','flowers','цветы','🌷'],
    ['interesting','more interesting','most interesting','интересный','book','books','книги','📚'],
    ['good','better','best','хороший','singer','singers','певцы','🎤'],
    ['bad','worse','worst','плохой','dancer','dancers','танцоры','🕺']
  ];
  // Names in these sentences are team labels, including for living characters.
  const teams = [['red','blue','green'],['green','yellow','purple'],['blue','orange','red'],['yellow','green','blue']];
  scenes.forEach(([base,comp,sup,meaning,noun,pl,ruN,art],i) => {
    const [x,y,z]=teams[i%teams.length];
    const colourOK = !['puppy','kitten','singer','clown','dancer','tree','hill','drink','lake','room'].includes(noun);
    const names = colourOK?[x+' '+noun,y+' '+noun,z+' '+noun]:['first '+noun,'second '+noun,'third '+noun];
    const [A,B,C] = names;
    const vocab = cap(ruN)+' • '+base+' = '+meaning+'.';
    const formHint=base==='good'||base==='bad'?'Это исключение. Формы меняются целиком.':comp.startsWith('more ')?'Здесь перед словом ставим more или most.':/^(big|hot)$/.test(base)?'Удвой последнюю согласную перед окончанием.':base.endsWith('y')?'Замени y на i перед окончанием.':base.endsWith('e')?'Слово уже заканчивается на e. Добавляй r или st.':'Вспомни окончания -er и -est.';
    const h1='Сравниваем два варианта. Ищи than. '+formHint;
    const h2='Выделяем один из всей группы. После the нужна превосходная степень. '+formHint;
    const h3='Между as и as поставь слово без изменения.';
    const train=(q,idx,hint,ru)=>exercise(q,[base,comp,sup][idx],[base,comp,sup].filter((_,j)=>j!==idx),hint,ru+' '+vocab,art);
    const c=(s,r,h=h1)=>train(s,1,h,r);
    const s=(str,r,h=h2)=>train(str,2,h,r+' Нужна превосходная степень.');
    const b=(str,r)=>train(str,0,h3,r);
    const assemble=(str,h,r)=>order(str,h,r+' '+vocab,art);
    add('comparative',
      c('The '+A+' is ___ than the '+B+'.','Сравни пару.'),
      c('My '+noun+' is ___ than yours.','Договори за Мию.'),
      c('Is this '+noun+' ___ than that one?','Задай вопрос.'),
      c('Which '+noun+' is ___, this one or that one?','Уточни, какой из двух.', 'Когда выбираем из двух, нужна сравнительная степень. '+formHint),
      c('Our '+pl+' are ___ than their '+pl+'.','Сравни две группы.'),
      c('Your '+noun+' is not ___ than mine.','Вставь слово после not.'),
      c('Can you find '+an(comp)+' ___ '+noun+' than this one?','Поищи другой вариант.'),
      c('Are these '+pl+' ___ than those?','Спроси про обе группы.'),
      c('This '+noun+' looks ___ than that one.','Передай впечатление.'),
      c('I think the '+C+' is ___ than the '+A+'.','Закончи мнение Бена.'),
      assemble('This '+noun+' is '+comp+' than mine.','Начни с This, закончи словами than mine.','Собери сравнение.'),
      assemble('Is your '+noun+' '+comp+' than ours?','Начни с Is. Слово than поставь перед ours.','Собери вопрос.')
    );
    add('superlative',
      s('This is the ___ '+noun+' of all.','Укажи на победителя сравнения.'),
      s('I think the '+B+' is the ___ of the three.','Выдели один из трёх.'),
      s('Is that the ___ '+noun+' here?','Закончи вопрос Мии.'),
      s('Show me the ___ '+noun+' in the picture.','Покажи один из всех.'),
      s('Which of these five '+pl+' is the ___?','Выбери один из пяти.'),
      s('That is not the ___ '+noun+' of all.','Заполни пропуск в отрицании.'),
      s('Is the '+A+' the ___ of them all?','Задай вопрос про одного из группы.'),
      s('Ben thinks this is the ___ '+noun+' in the game.','Закончи мысль Бена.'),
      s('Find the ___ of these four '+pl+'.','Найди один из четырёх.'),
      s('We can see the ___ '+noun+' in the story.','Опиши иллюстрацию.'),
      assemble('This is the '+sup+' '+noun+' here.','Начни с This is the. В конце поставь here.','Собери подпись.'),
      assemble('Is this the '+sup+' '+noun+'?','Начни с Is this the.','Собери вопрос о рекорде.')
    );
    add('degrees',
      b('This '+noun+' is as ___ as mine.','Признак одинаковый.'),
      c('The '+B+' is ___ than the '+C+'.','Выбери форму для сравнения.'),
      s('The '+C+' is the ___ of all three.','Проверь, сколько предметов в группе.'),
      b('Are these '+pl+' as ___ as ours?','Вставь слово между двумя as.'),
      c('My '+pl+' are ___ than yours.','Закончи фразу.'),
      s('Is this the ___ of the four '+pl+'?','Восстанови вопрос.'),
      b('Our '+noun+' is not as ___ as theirs.','Подбери слово для оборота not as … as.'),
      c('Their '+noun+' is much ___ than ours.','Что поставить после much?'),
      s('Mia points to the ___ '+noun+' of all.','Мия выбирает из всей группы.'),
      b('Is the '+A+' as ___ as the '+C+'?','Спроси, одинаково ли выражен признак.'),
      assemble('Your '+noun+' is '+comp+' than ours.','Начни с Your, закончи ours.','Расставь части сравнения.'),
      assemble('That is the '+sup+' '+noun+'.','Начни с That is, перед признаком поставь the.','Собери подпись к рисунку.')
    );
  });
  // Singular, plural, a spelling trap, two Russian labels, icon, rule category.
  const things=[
    ['cat','cats','cates','кот','коты','🐈','s'],
    ['dog','dogs','doges','собака','собаки','🐕','s'],
    ['book','books','bookes','книга','книги','📕','s'],
    ['ball','balls','balles','мяч','мячи','🏀','s'],
    ['bag','bags','bages','сумка','сумки','👜','s'],
    ['apple','apples','applees','яблоко','яблоки','🍎','s'],
    ['egg','eggs','egges','яйцо','яйца','🥚','s'],
    ['umbrella','umbrellas','umbrellaes','зонт','зонты','☂️','s'],
    ['pencil','pencils','penciles','карандаш','карандаши','✏️','s'],
    ['bird','birds','birdes','птица','птицы','🐦','s'],
    ['toy','toys','toies','игрушка','игрушки','🧸','vowel'],
    ['key','keys','keies','ключ','ключи','🔑','vowel'],
    ['monkey','monkeys','monkies','обезьянка','обезьянки','🐵','vowel'],
    ['box','boxes','boxs','коробка','коробки','📦','es'],
    ['bus','buses','busies','автобус','автобусы','🚌','es'],
    ['watch','watches','watchs','часы на руке','наручные часы, несколько штук','⌚','es'],
    ['dish','dishes','dishs','блюдо','блюда','🍽️','es'],
    ['peach','peaches','peachs','персик','персики','🍑','es'],
    ['tomato','tomatoes','tomatos','помидор','помидоры','🍅','oes'],
    ['baby','babies','babys','малыш','малыши','👶','ies'],
    ['puppy','puppies','puppys','щенок','щенки','🐶','ies'],
    ['cherry','cherries','cherrys','вишенка','вишенки','🍒','ies'],
    ['butterfly','butterflies','butterflys','бабочка','бабочки','🦋','ies'],
    ['leaf','leaves','leafes','лист','листья','🍃','ves'],
    ['wolf','wolves','wolfes','волк','волки','🐺','ves'],
    ['mouse','mice','mouses','мышка из леса','лесные мыши','🐭','irr'],
    ['child','children','childs','ребёнок','дети','🧒','irr'],
    ['foot','feet','foots','ступня','ступни','🦶','irr'],
    ['tooth','teeth','tooths','зуб','зубы','🦷','irr'],
    ['goose','geese','gooses','гусь','гуси','🪿','irr']
  ];
  const pluralHints = {
    s:'Для этого слова достаточно добавить -s.',
    vowel:'Перед y стоит гласная. Сохрани y и добавь -s.',
    es:'После s, x, ch или sh у этих слов добавь -es.',
    oes:'У слова tomato во множественном числе на конце будет -oes.',
    ies:'Перед y стоит согласная. Замени y на -ies.',
    ves:'В этом слове замени конечную f на -ves.',
    irr:'Это исключение. Вспомни особую форму множественного числа.'
  };
  things.forEach(([one,many,trap,ruOne,ruMany,ico,kind],i)=>{
    const vocab = cap(ruOne)+' • '+one+'.';
    const art = ico;
    const hint = pluralHints[kind];
    const hSingle = 'Здесь речь об одном. Ищи начальную форму слова.';
    const hMany = 'Здесь больше одного. '+hint;
    const spell=(q,plural,r,why)=>exercise(q,plural?many:one,[plural?one:many,trap],why||(plural?hMany:hSingle),r,art);
    const verb=(q,plural,r)=>exercise(q,plural?'are':'is',[plural?'is':'are','am'],'Один предмет требует is. Несколько предметов требуют are.',r,art);
    const a=an(one), n=['two','three','four','five'][i%4];
    add('number',
      spell('One '+one+', two ___.',true,'Один и два. '+vocab),
      spell('Three '+many+', one ___.',false,'Вернись к одному. '+cap(ruMany)+'.'),
      spell('I can see '+a+' ___.',false,'Выбери форму слова. '+cap(ruOne)+'.','После '+a+' должно быть слово в единственном числе.'),
      spell('There are '+n+' ___ in the picture.',true,'Посмотри на числительное. '+vocab),
      spell('These ___ are here.',true,'Закончи фразу. '+vocab,'These и are подсказывают, что предметов несколько. '+hint),
      spell('Is that '+a+' ___?',false,'Спроси про один рисунок. '+cap(ruOne)+'.'),
      verb('The '+one+' ___ in this picture.',false,'Подбери глагол. '+cap(ruOne)+'.'),
      verb('Where ___ the '+many+'?',true,'О чём спрашивает Мия? '+cap(ruMany)+'.'),
      spell('How many ___ can you see?',true,'Задай вопрос о количестве. '+vocab,'После How many нужна форма множественного числа. '+hint),
      order('I see '+n+' '+many+'.','Начни с I see. Сначала поставь число, потом название.','Собери фразу. '+cap(ruMany)+'.',art)
    );
    if(i>=25)return;
    const demo=['this','that','these','those'];
    const point=(q,index,r,upper=false)=>{
      let plural=index>1,near=index%2===0;
      const word=demo[index],shape=v=>upper?cap(v):v;
      const h=(near?'Близко. Выбирай между this и these.':'Далеко. Выбирай между that и those.')+(plural?' Предметов несколько.':' Предмет один.');
      return exercise(q,shape(word),demo.filter((v,j)=>j!==index&&(j%2===index%2||(j>1)===plural)).map(shape),h,
        r+' • '+(near?'Рядом со мной':'Вдалеке')+' • '+(plural?ruMany:ruOne)+'.',plural?ico+' '+ico:ico);
    };
    add('demonstratives',
      point('___ is '+a+' '+one+'.',0,'Назови то, что видишь',true),
      point('___ is '+a+' '+one+'.',1,'Посмотри вдаль',true),
      point('___ are '+many+'.',2,'Покажи всю группу',true),
      point('___ are '+many+'.',3,'Посмотри на группу',true),
      point('Is ___ '+a+' '+one+'?',0,'Проверь догадку'),
      point('Is ___ '+a+' '+one+'?',1,'Задай вопрос'),
      point('Are ___ '+many+'?',2,'Уточни, что рядом'),
      point('Are ___ '+many+'?',3,'Спроси про дальнюю группу'),
      point('Look at ___ '+one+'!',1,'Обрати внимание друга'),
      point('Look at ___ '+many+'!',2,'Покажи другу'),
      order('This is '+a+' '+one+'.','Один рядом. Поставь This перед is.','Собери фразу про то, что рядом. '+cap(ruOne)+'.',ico),
      order('Are those '+many+'?','Начни с Are. Для нескольких вдали используй those.','Собери вопрос про то, что вдали. '+cap(ruMany)+'.',ico+' '+ico)
    );
  });
  for(const [key,items] of Object.entries(tracks))register(key,items);
})();
