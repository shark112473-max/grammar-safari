/* Grammar Safari • 15 направлений, 75 маршрутов, 300 упражнений */
(() => {
  'use strict';
  const routes = [
    ['to','Цель пути указана точно. Назови место, куда идут, с помощью to.',['from','past','around'],[
      ['the zoo','в зоопарк','🦓','walk'],
      ['the bus stop','к автобусной остановке','🚏','walk'],
      ['the island','до острова','🏝️','water'],
      ['the castle','к замку','🏰','ride'],
      ['the nest','к гнезду','🪺','air']
    ]],
    ['from','Показано место старта. Перед ним поставь from.',['to','past','towards'],[
      ['the farm','от фермы','🚜','walk'],
      ['the beach','от пляжа','🏖️','ride'],
      ['the tree','от дерева','🌳','air'],
      ['the rock','от скалы','🪨','water'],
      ['the shop','от магазина','🏪','walk']
    ]],
    ['into','Сначала снаружи, потом внутри. Это движение внутрь. Нужен into.',['out of','past','around'],[
      ['the tent','внутрь палатки','⛺','tiny'],
      ['the classroom','из коридора в класс','🏫','walk'],
      ['the cave','внутрь пещеры','🦇','walk'],
      ['the box','внутрь коробки','📦','tiny'],
      ['the garden','в сад через вход','🌷','air']
    ]],
    ['out of','Движение изнутри наружу обозначают два слова out of.',['into','past','towards'],[
      ['the house','из дома наружу','🏠','walk'],
      ['the bag','из сумки наружу','👜','tiny'],
      ['the tunnel','из тоннеля наружу','🚇','ride'],
      ['the barn','из сарая наружу','🏚️','air'],
      ['the basket','из корзины наружу','🧺','tiny']
    ]],
    ['across','Нужно пересечь открытое пространство с одной стороны на другую. Подойдёт across.',['along','around','towards'],[
      ['the river','через реку на другой берег','🏞️','water'],
      ['the field','поперёк поля до другого края','🌾','walk'],
      ['the lake','через озеро на другой берег','🌊','water'],
      ['the square','через площадь на другую сторону','⛲','walk'],
      ['the pool','от одного края бассейна к противоположному','🏊','water']
    ]],
    ['through','Путь проходит внутри чего-то от входа до выхода. Выбери through.',['around','past','towards'],[
      ['the forest','сквозь лес','🌲','walk'],
      ['the tunnel','по тоннелю от входа до выхода','🚇','ride'],
      ['the open window','через открытое окно','🪟','air'],
      ['the gate','через ворота','🚪','walk'],
      ['the long pipe','через длинную трубу','🔧','tiny']
    ]],
    ['along','Путь идёт вдоль линии, а не с одного края на другой. Выбирай along.',['across','under','away from'],[
      ['the path','вдоль тропинки','🌱','walk'],
      ['the beach','вдоль пляжа','🏖️','walk'],
      ['the river','вдоль реки по берегу','🏞️','ride'],
      ['the wall','вдоль стены','🧱','tiny'],
      ['the fence','вдоль забора','🏡','walk']
    ]],
    ['over','Путь проходит выше препятствия, с одной стороны на другую. Вспомни over.',['under','through','towards'],[
      ['the log','через бревно, не касаясь его','🪵','jump'],
      ['the wall','над стеной на другую сторону','🧱','air'],
      ['the rope','через верёвку сверху','➰','jump'],
      ['the roofs','над крышами домов','🏘️','air'],
      ['the puddle','через лужу, не касаясь воды','💦','jump']
    ]],
    ['under','Путь проходит под предметом. Выбери under.',['over','around','past'],[
      ['the bridge','под мостом','🌉','water'],
      ['the table','под столом','🍽️','tiny'],
      ['the bed','под кроватью','🛏️','tiny'],
      ['the boat','под лодкой','⛵','water'],
      ['the chair','под стулом','🪑','tiny']
    ]],
    ['around','Путь делает круг вокруг предмета. Нужен around.',['through','towards','under'],[
      ['the fountain','вокруг фонтана по кругу','⛲','walk'],
      ['the island','вокруг острова по кругу','🏝️','water'],
      ['the tower','вокруг башни по кругу','🏰','air'],
      ['the pond','вокруг пруда по кругу','🦆','ride'],
      ['the plate','вокруг тарелки по кругу','🍽️','tiny']
    ]],
    ['past','Ориентир остаётся позади. Движение мимо него обозначает past.',['into','towards','under'],[
      ['the station','мимо вокзала без остановки','🚉','ride'],
      ['the school','мимо школы без остановки','🏫','walk'],
      ['the lighthouse','мимо маяка и дальше','🌊','air'],
      ['the park','мимо парка без остановки','🌳','ride'],
      ['the café','мимо кафе и дальше','☕','walk']
    ]],
    ['up','Путь ведёт снизу вверх. Выбирай up.',['down','under','away from'],[
      ['the hill','вверх по холму','⛰️','walk'],
      ['the stairs','вверх по лестнице','🪜','walk'],
      ['the tree','вверх по стволу дерева','🌳','climb'],
      ['the slope','вверх по склону','🏔️','ride'],
      ['the wall','вверх по стене','🧱','climb']
    ]],
    ['down','Движение сверху вниз обозначает down.',['up','around','towards'],[
      ['the stairs','вниз по лестнице','🪜','walk'],
      ['the mountain','вниз по склону горы','⛰️','walk'],
      ['the tree','вниз по стволу дерева','🌳','climb'],
      ['the hill','вниз по холму','🏞️','ride'],
      ['the rope','вниз по канату','➰','climb']
    ]],
    ['towards','Показано направление к цели. До неё ещё не дошли. Выбирай towards.',['away from','past','around'],[
      ['the lake','в сторону озера','🌊','walk'],
      ['the boat','в сторону лодки','🛶','water'],
      ['the trees','в сторону деревьев','🌳','air'],
      ['the village','в сторону деревни','🏘️','ride'],
      ['the light','в сторону света','💡','tiny']
    ]],
    ['away from','Расстояние до ориентира растёт. Используй два слова away from.',['towards','into','around'],[
      ['the tent','прочь от палатки','⛺','walk'],
      ['the shore','подальше от берега','🏖️','water'],
      ['the tower','прочь от башни','🏰','air'],
      ['the gate','прочь от ворот','🚪','ride'],
      ['the cat','подальше от кошки','🐱','tiny']
    ]]
  ];
  // Имена и животные согласованы с видом движения.
  const movers = {
    walk:[
      ['Ben walks','Бен идёт','👦'],['Mia is walking','Мия идёт','👧'],
      ['The children run','Дети бегут','🧒👧'],['We can walk','Мы можем пойти','👣'],
      ['Leo runs','Лёва бежит','🦁'],['I am walking','Я иду','🚶'],
      ['The girls are running','Девочки бегут','👧👧'],['Tom and Ben walk','Том и Бен идут','👦👦']
    ],
    tiny:[
      ['The mouse runs','Мышка бежит','🐭'],['An ant is crawling','Муравей ползёт','🐜'],
      ['The spiders crawl','Пауки ползут','🕷️'],['A beetle crawls','Жук ползёт','🪲'],
      ['The little mouse is running','Мышонок бежит','🐁'],['The ants march','Муравьи шагают','🐜🐜'],
      ['A little spider crawls','Паучок ползёт','🕷️'],['The mice are running','Мыши бегут','🐭🐭']
    ],
    air:[
      ['The bird flies','Птица летит','🐦'],['A bee is flying','Пчела летит','🐝'],
      ['The birds fly','Птицы летят','🐦🐦'],['The little bird flies','Птенец летит','🐥'],
      ['A butterfly flies','Бабочка летит','🦋'],['The bees are flying','Пчёлы летят','🐝🐝'],
      ['The blue bird is flying','Синяя птица летит','🐦'],['Two butterflies fly','Две бабочки летят','🦋🦋']
    ],
    water:[
      ['The fish swims','Рыбка плывёт','🐟'],['A duck is swimming','Утка плывёт','🦆'],
      ['The ducks swim','Утки плывут','🦆🦆'],['The little fish is swimming','Маленькая рыбка плывёт','🐠'],
      ['A turtle swims','Черепаха плывёт','🐢'],['Two fish are swimming','Две рыбки плывут','🐟🐟'],
      ['The frog is swimming','Лягушка плывёт','🐸'],['The turtles swim','Черепахи плывут','🐢🐢']
    ],
    ride:[
      ['Ben rides his bike','Бен едет на велосипеде','🚴'],['Mia is cycling','Мия едет на велосипеде','🚴‍♀️'],
      ['The children cycle','Дети едут на велосипедах','🚲'],['We ride our bikes','Мы едем на велосипедах','🚲🚲'],
      ['Tom is riding his bike','Том едет на велосипеде','🚴'],['I am cycling','Я еду на велосипеде','🚲'],
      ['The boys are cycling','Мальчики едут на велосипедах','🚴‍♂️'],['Anna rides her bike','Анна едет на велосипеде','🚴‍♀️']
    ],
    climb:[
      ['The monkey climbs','Обезьянка лезет','🐒'],['A spider is climbing','Паук ползёт','🕷️'],
      ['The monkeys climb','Обезьянки лезут','🐒🐒'],['A little ant climbs','Муравьишка ползёт','🐜'],
      ['The squirrel climbs','Белка лезет','🐿️'],['A lizard is climbing','Ящерица ползёт','🦎'],
      ['The ants are climbing','Муравьи ползут','🐜🐜'],['Pip climbs','Пип лезет','🐵']
    ],
    jump:[
      ['The frog jumps','Лягушка прыгает','🐸'],['Leo is jumping','Лёва прыгает','🦁'],
      ['The rabbits jump','Кролики прыгают','🐇🐇'],['Ben can jump','Бен может прыгнуть','👦'],
      ['Mia jumps','Мия прыгает','👧'],['A rabbit is jumping','Кролик прыгает','🐰'],
      ['The dogs are jumping','Собаки прыгают','🐕🐕'],['My puppy jumps','Мой щенок прыгает','🐶']
    ]
  };
  const prompts=['Подбери направление.','Выбери пропущенный предлог.','Восстанови маршрут.','Как передать движение?'];
  const tasks=[];
  routes.forEach(([answer,hint,wrong,scenes],r)=>{
    scenes.forEach(([place,way,marker,kind],s)=>{
      const source=movers[kind];
      for(let j=0;j<4;j++){
        const [start,who,character]=source[(r+s*3+j*5)%source.length];
        const words=who+' '+way+'.';
        const art=character+' · '+marker;
        if(j===3&&(s===1||s===3)){
          const a=start+' '+answer+' '+place+'.';
          tasks.push({q:a,a,hint,ru:words+' Собери предложение.',art,type:'order'});
        } else {
          const d=[wrong[(s+j)%3],wrong[(s+j+1)%3]];
          tasks.push({q:start+' ___ '+place+'.',a:answer,d,hint,ru:words+' '+prompts[(r+s+j)%prompts.length],art,type:'choice'});
        }
      }
    });
  });
  register('motion',tasks);
})();
