// Three-card scoreboards. All values belong to the game, including animal races.
(() => {
  'use strict';
  const tasks = {comparative: [], superlative: [], degrees: []};
  const cap = s => s[0].toUpperCase()+s.slice(1);
  // Opposite meanings in each row. Larger numbers are on the left.
  const scales = {
    speed: [['fast','faster','fastest','быстрый'],['slow','slower','slowest','медленный']],
    height: [['high','higher','highest','высокий'],['low','lower','lowest','низкий']],
    length: [['long','longer','longest','длинный'],['short','shorter','shortest','короткий']],
    weight: [['heavy','heavier','heaviest','тяжёлый'],['light','lighter','lightest','лёгкий']],
    price: [['expensive','more expensive','most expensive','дорогой'],['cheap','cheaper','cheapest','дешёвый']],
    age: [['old','older','oldest','старый'],['young','younger','youngest','молодой']],
    heat: [['warm','warmer','warmest','тёплый'],['cold','colder','coldest','холодный']],
    size: [['big','bigger','biggest','большой'],['small','smaller','smallest','маленький']],
    rating: [['good','better','best','хороший'],['bad','worse','worst','плохой']]
  };
  // Each set is ordered by its own measurement from low to high.
  // Optional English description (for example a jump) can differ from its label.
  const events = [
    ['speed','Бег по тропе. Сравни скорости в игре.','км/ч',
      [[71,'Ben',7],[25,'Leo',11],[67,'Mia',14]]],
    ['weight','Взвесь предметы из сундука.','г',
      [[42,'the orange',95],[40,'the apple',120],[44,'the umbrella',230]]],
    ['height','Турнир прыгунов. На какую высоту они прыгнули в игре?','см',
      [[54,'Pip',24,"Pip's jump"],[28,'the frog',32,"the frog's jump"],[26,'Leo',45,"Leo's jump"]]],
    ['price','Лавка в лагере. Сравни цены в игровых монетах.','мон.',
      [[44,'the umbrella',8],[46,'the bag',12],[19,'the bike',30]]],
    ['length','Три маршрута на карте. Сравни длину троп.','км',
      [[3,'Mia',2,"Mia's path"],[4,'Ben',4,"Ben's path"],[0,'Leo',7,"Leo's path"]]],
    ['heat','Игра в синоптиков. Сравни температуру в трёх лагерях.','°C',
      [[13,'Snow Camp',2],[15,'Lake Camp',16],[12,'Sun Camp',27]]],
    ['rating','Концерт в лагере. Чем больше баллов за выступление, тем лучше результат.','из 10',
      [[29,'the frog',6,"the frog's score"],[55,'Pip',8,"Pip's score"],[22,'Ben',10,"Ben's score"]]],
    ['size','Шарик и два фрукта. Сравни их по диаметру.','см',
      [[40,'the apple',6],[42,'the orange',9],[59,'the balloon',21]]],
    ['speed','Гонка в игре. Сравни скорость лисы, Мии и гепарда.','км/ч',
      [[60,'the fox',9],[19,'Mia',15],[7,'the cheetah',22]]],
    ['age','Персонажи настольной игры. Сравни возраст на их игровых карточках.','лет',
      [[6,'the mouse',5],[10,'the tortoise',7],[5,'the elephant',9]]],
    ['length','Прыжки в длину. Сравни, сколько сантиметров пролетел каждый герой в игре.','см',
      [[11,'Pip',42,"Pip's jump"],[26,'Leo',57,"Leo's jump"],[7,'the cheetah',63,"the cheetah's jump"]]],
    ['weight','Погрузка в багажный вагон. Что показали весы?','кг',
      [[36,'the chair',2],[46,'the bag',3],[33,'the box',6]]],
    ['rating','Фотоконкурс. Больше баллов за снимок означает лучший результат.','из 10',
      [[8,'Red Jeep',4,'the red jeep photo'],[60,'Scooter',7,'the scooter photo'],[9,'Blue Jeep',9,'the blue jeep photo']]],
    ['price','Купи что-нибудь для пикника в игровой лавке. На карточках указаны цены.','мон.',
      [[40,'the apple',2],[42,'the orange',3],[20,'the ball',9]]],
    ['height','Воздушная трасса. Сравни высоту полёта в игре.','м',
      [[63,'the plane',3],[59,'the balloon',5],[30,'the kite',8]]],
    ['size','Мастерская игрушек. Сравни размер фигурок по высоте.','см',
      [[10,'the tortoise',4],[0,'the lion',7],[5,'the elephant',12]]]
  ];
  const layouts = [[2,0,1],[0,2,1],[1,2,0],[1,0,2],[0,1,2],[2,1,0]];
  const pronoun = name => name==='Mia'?'she':['Ben','Pip','Leo'].includes(name)?'he':'it';
  const grammar = [
    'В обороте not as … as нужна начальная форма.',
    'Сравни два числа. Перед than нужна сравнительная степень.',
    'Выделяем одного из трёх. После the нужна превосходная степень.'
  ];
  events.forEach(([scale,intro,unit,rows],i) => {
    const [more,less] = scales[scale];
    const label = n => rows[n][3] || rows[n][1];
    const lead = n => cap(label(n));
    const numbers = [0,1,2].map(n => [rows[n][0],cap(rows[n][1]),rows[n][2]+' '+unit]);
    // hi has the strongest quality of X and lo has the strongest quality of Y.
    const hi = (i%4===0 || i%4===3) ? 2 : 0, mid = 1, lo = 2-hi;
    const [X,Y] = hi===2 ? [more,less] : [less,more];
    const vocabulary = ' '+X[0]+' = '+X[3]+', '+Y[0]+' = '+Y[3]+'.';
    const guide = (word,degree) => {
      const highest = word===more;
      const clue = degree===2 ? (highest?'Ищи наибольшее число.':'Ищи наименьшее число.')
        : (highest?'Большее число указывает на этот признак.':'Меньшее число указывает на этот признак.');
      return clue+' '+grammar[degree];
    };
    let slot = 0;
    const add = (topic,q,a,d,ru,hint) => {
      const layout = layouts[(i+slot++)%layouts.length];
      const podium = layout.map(n => numbers[n].slice());
      tasks[topic].push({q,ru:intro+' '+ru+vocabulary,a,d,hint,type:'choice',img:podium[0][0],podium});
    };
    const who = (topic,q,n,ru,hint) => add(topic,q,lead(n),[0,1,2].filter(v=>v!==n).map(lead),ru,hint);
    const check = (topic,q,n,yes,ru,hint) => {
      const p=pronoun(label(n));
      const agree='Yes, '+p+' is.', deny='No, '+p+" isn't.";
      add(topic,q+' ___',yes?agree:deny,[yes?deny:agree,'Yes, '+p+' does.'],ru,hint+' В ответе на Is оставь is или isn’t.');
    };
    const versus = (n,m) => label(n)+' = '+numbers[n][2]+', '+label(m)+' = '+numbers[m][2]+'.';
    add('comparative',lead(mid)+' is ___ than '+label(lo)+'.',X[1],[Y[1],X[2]],
      'Подбери верное сравнение.',versus(mid,lo)+' '+grammar[1]);
    who('comparative','___ is '+Y[1]+' than '+label(mid)+'.',lo,
      'Найди подходящее начало.',guide(Y,1));
    const cmpYes = i%2===0;
    check('comparative','Is '+label(hi)+' '+(cmpYes?X:Y)[1]+' than '+label(lo)+'?',hi,cmpYes,
      'Проверь сравнение по числам.',versus(hi,lo));

    who('superlative','___ is the '+X[2]+(i<8?' of the three.':'.'),hi,
      'Какая карточка подходит?',guide(X,2));
    add('superlative',lead(lo)+' is the ___'+(i%3===0?'.':' of all three.'),Y[2],[X[2],Y[1]],
      'Опиши рекорд по карточкам.',label(lo)+' = '+numbers[lo][2]+'. '+grammar[2]);
    const supYes = i%4===1 || i%4===2;
    const suspect = supYes ? hi : mid;
    check('superlative','Is '+label(suspect)+' the '+X[2]+'?',suspect,supYes,
      'Это правда? Проверь все три карточки.',guide(X,2));

    add('degrees',lead(mid)+' is not as ___ as '+label(hi)+'.',X[0],[Y[0],X[1]],
      'Сравни двух участников или два предмета.',versus(mid,hi)+' '+grammar[0]);
    add('degrees',lead(mid)+' is ___ than '+label(hi)+', but '+label(lo)+' is the '+Y[2]+'.',Y[1],[X[1],Y[2]],
      'Сначала сравни два результата, затем проверь третий.',versus(mid,hi)+' '+grammar[1]);
    who('degrees',lead(mid)+' is '+X[1]+' than '+label(lo)+'. ___ is the '+X[2]+'.',hi,
      'Найди пропущенное название во второй фразе.',guide(X,2));
  });
  for (const [topic,rows] of Object.entries(tasks)) register(topic,rows);
})();
