// Each pair follows the artwork order: -extra.jpg, then -home.jpg.
window.ArtSpeaking = {
  be: [
    {
      alt: 'Волк в жёлтом плаще и грязных ботинках снимает фильм под дождём.',
      title: 'Съёмка под дождём',
      prompt: 'Опиши волка после ливня. Какого цвета его плащ? В каком состоянии ботинки?',
      support: 'The wolf is … His coat is … His boots are …',
      model: 'The wolf is wet. His coat is yellow. His boots are dirty.',
      checks: ['Описываю волка и его плащ с is', 'Говорю о ботинках с are']
    },
    {
      alt: 'Улыбающийся робот на колёсах весь в мыльной пене. Сверху льётся вода.',
      title: 'Интервью в пене',
      prompt: 'Спроси робота, мокрый ли он. Ответь за него и скажи, как он себя чувствует.',
      support: 'Are you …? Yes, I am. / No, I am not. I am …',
      model: 'Are you wet? Yes, I am. I am happy!',
      checks: ['Начинаю вопрос с Are you', 'Отвечаю за робота с I am']
    }
  ],
  simple: [
    {
      alt: 'Зелёный дракон пинает футбольный мяч возле замка. В озере плавают утки.',
      title: 'Тренировка у замка',
      prompt: 'Расскажи, во что дракон играет каждое утро и что в это время обычно делают утки.',
      support: 'Every morning the dragon … The ducks usually …',
      model: 'Every morning the dragon plays football. The ducks usually swim in the lake.',
      checks: ['Добавляю -s к действию дракона', 'Говорю об утках без -s у глагола']
    },
    {
      alt: 'Тюлень в красном жилете держит зелёный мяч на носу перед зрителями в цирке.',
      title: 'Звезда цирка',
      prompt: 'Спроси тренера, каждый ли день тюлень занимается с мячом. Ответь за тренера и назови выходной тюленя.',
      support: 'Does the seal … every day? No, … On Sundays he …',
      model: 'Does the seal play with a ball every day? No, he doesn’t. On Sundays he sleeps.',
      checks: ['После Does говорю play без -s', 'Называю занятие в выходной']
    }
  ],
  continuous: [
    {
      alt: 'Козлёнок едет на велосипеде по гостиной. На диване два кота пьют чай.',
      title: 'Велосипед в гостиной',
      prompt: 'Ты ведёшь репортаж из гостиной. Скажи, что прямо сейчас делают козлёнок и два кота.',
      support: 'Look! The goat is … The cats are …',
      model: 'Look! The goat is riding a bike. The cats are drinking tea.',
      checks: ['Выбираю is для козлёнка и are для котов', 'У обоих действий есть -ing']
    },
    {
      alt: 'Лиса пьёт воду из бутылки на крыше. Рядом с жёлтой звездой стоят краска и кисть.',
      title: 'Перерыв на крыше',
      prompt: 'Позвони лисе и спроси, рисует ли она сейчас звезду. Ответь за лису и объясни, чем она занята.',
      support: 'Are you …? No, I’m not. I’m …',
      model: 'Are you painting a star? No, I’m not. I’m drinking water.',
      checks: ['Задаю вопрос с Are you и действием на -ing', 'Отвечаю от имени лисы']
    }
  ],
  mixed: [
    {
      alt: 'На скамейке два друга. У героя в синем шарфе суп, у героя в красном мороженое.',
      title: 'Необычный обед',
      prompt: 'Обычно оба друга едят на обед суп. Посмотри на шарфы и расскажи, что каждый ест сегодня.',
      support: 'They usually … Now the one in blue is … The one in red is …',
      model: 'They usually eat soup. Now the one in blue is eating soup. The one in red is eating ice cream.',
      checks: ['Рассказываю о привычке с usually', 'Описываю обед каждого с is eating']
    },
    {
      alt: 'Сова в очках сидит на ветке с раскрытой книгой на рассвете.',
      title: 'Алло, сова!',
      prompt: 'Спроси сову, чем она обычно занята утром. Ответь за неё и расскажи, что сегодня пошло иначе.',
      support: 'What do you usually …? I usually … but now I’m …',
      model: 'What do you usually do in the morning? I usually sleep, but now I’m reading a book.',
      checks: ['Спрашиваю о привычке с do', 'Различаю usually и now в ответе']
    }
  ],
  past: [
    {
      alt: 'Обезьянка фотографирует мышку, которая проезжает мимо на самокате.',
      title: 'Один удачный снимок',
      prompt: 'Ты фотограф. Расскажи, кого ты вчера увидел на улице, на чём ехал герой и что ты сделал.',
      support: 'Yesterday I saw … The mouse rode … I took …',
      model: 'Yesterday I saw a mouse. The mouse rode past me on a scooter. I took a photo.',
      checks: ['Говорю о вчерашнем дне', 'Использую формы saw, rode и took']
    },
    {
      alt: 'Мышка бежит по песчаному пляжу. Рядом со следами лежит ракушка.',
      title: 'Секрет ракушки',
      prompt: 'Спроси мышку, нашла ли она ракушку на пляже. Ответь за неё и придумай, кому она её подарила.',
      support: 'Did you find …? Yes, I … I gave it to …',
      model: 'Did you find a shell on the beach? Yes, I did. I gave it to my friend.',
      checks: ['После Did говорю find', 'Называю получателя подарка с gave']
    }
  ],
  perfect: [
    {
      alt: 'У костра музыкант играет на гитаре. С дерева слушает обезьянка.',
      title: 'Премьера у костра',
      prompt: 'Представь, что музыкант только что сыграл новую песню. Скажи, что он сделал и кто уже услышал песню.',
      support: 'The musician has just … The monkey has already …',
      model: 'The musician has just played a new song. The monkey has already heard it.',
      checks: ['Сообщаю новость с has just', 'Говорю о слушателе с has already heard']
    },
    {
      alt: 'Енот в мастерской рассматривает зелёную модель самолёта. Рядом краска и кисточка.',
      title: 'Самолёт енота',
      prompt: 'Узнай у енота, строил ли он когда-нибудь модель самолёта. Ответь за него и скажи, в какой цвет он уже покрасил модель.',
      support: 'Have you ever built …? Yes, I … I’ve already …',
      model: 'Have you ever built a model plane? Yes, I have. I’ve already painted it green.',
      checks: ['Задаю вопрос с Have you ever', 'Рассказываю о результате с I’ve и painted']
    }
  ],
  future: [
    {
      alt: 'Волк у палатки с трудом удерживает красный зонт на сильном ветру.',
      title: 'Спасаем палатку',
      prompt: 'Ветер усиливается. Предскажи, что случится с красным зонтом. Предложи волку помощь с палаткой.',
      support: 'I think the umbrella will … I will help you …',
      model: 'I think the umbrella will fly away. I will help you with the tent.',
      checks: ['Делаю прогноз с will', 'Предлагаю помощь с I will help']
    },
    {
      alt: 'Лиса под зонтом протягивает лапу к разноцветным конфетам, падающим с неба.',
      title: 'Конфетный дождь',
      prompt: 'Спроси лису, что она сделает с конфетами. Придумай за неё одно обещание и скажи, чего она точно не сделает.',
      support: 'What will you …? I will … I won’t …',
      model: 'What will you do with the sweets? I will share them with my friends. I won’t eat them all.',
      checks: ['В вопросе ставлю will перед you', 'Даю два обещания с will и won’t']
    }
  ],
  articles: [
    {
      alt: 'В раскрытом чемодане лежат барабан, зонт, красное яблоко и апельсин.',
      title: 'Перекус в чемодане',
      prompt: 'Назови два фрукта в чемодане. Потом скажи, какого цвета яблоко и какого цвета барабан.',
      support: 'I can see an … and an … The apple is … There is a …',
      model: 'I can see an apple and an orange. The apple is red. There is a red drum, too.',
      checks: ['Перед каждым фруктом говорю an', 'При повторе говорю the apple']
    },
    {
      alt: 'Кролик в костюме фокусника держит зонт. Под зонтом в воздухе парит яблоко.',
      title: 'Фокус с зонтом',
      prompt: 'Ты фокусник. Представь зрителям зонт и яблоко. Скажи, где теперь летает яблоко.',
      support: 'Here is an … Here is an … Look! The … is under the …',
      model: 'Here is an umbrella. Here is an apple. Look! The apple is under the umbrella!',
      checks: ['Представляю оба предмета с an', 'При повторе ставлю the перед обоими']
    }
  ],
  number: [
    {
      alt: 'Красные яблоки и апельсины едут по ленте под лучами сканера на кассе.',
      title: 'На кассе',
      prompt: 'Выбери с ленты одно яблоко и два апельсина. Назови покупку. Добавь ещё апельсин. Сколько их теперь?',
      support: 'I want one … and two … Now I have three …',
      model: 'I want one apple and two oranges. Now I have three oranges.',
      checks: ['После one называю фрукт без -s', 'После two и three говорю oranges']
    },
    {
      alt: 'Три мышки выбегают из опрокинутой корзины, вокруг фрукты и коробки.',
      title: 'Побег из корзины',
      prompt: 'Ты сыщик. Спроси, сколько мышек убежало. Ответь за свидетеля, который сначала заметил одну, а потом увидел всех.',
      support: 'How many mice …? First I saw one … Then I saw …',
      model: 'How many mice ran away? First I saw one mouse. Then I saw three mice.',
      checks: ['Для одной мышки говорю mouse', 'Для трёх мышек говорю mice']
    }
  ],
  demonstratives: [
    {
      alt: 'Возле пантеры зелёное яблоко. Вдали на деревьях растут красные яблоки.',
      title: 'Через подзорную трубу',
      prompt: 'Встань на место пантеры. Покажи яблоко рядом и яблоки на дальних деревьях. Назови их цвета.',
      support: 'This apple is … Those apples are …',
      model: 'This apple is green. Those apples are red.',
      checks: ['Показываю один близкий фрукт с this', 'Называю далёкие фрукты с those']
    },
    {
      alt: 'На ближнем берегу стоит жёлтый зонт, за рекой видны три фиолетовых зонта.',
      title: 'На другом берегу',
      prompt: 'Представь, что ты у жёлтого зонта. Спроси друга, его ли это зонт. Пусть друг покажет свои зонты за рекой.',
      support: 'Is this …? No, … Those … are mine.',
      model: 'Is this your umbrella? No, it isn’t. Those purple umbrellas are mine.',
      checks: ['Спрашиваю о зонте рядом с this', 'Отвечаю про дальние зонты с those']
    }
  ],
  there: [
    {
      alt: 'В купе поезда слева сидит утка, справа лежат три апельсина.',
      title: 'Пассажир с клювом',
      prompt: 'Загляни в купе поезда. Опиши, кто сидит слева и что лежит справа. Посчитай фрукты.',
      support: 'There is … on the left. There are … on the right.',
      model: 'There is a duck on the left. There are three oranges on the right.',
      checks: ['Для одного пассажира говорю There is', 'Для трёх фруктов говорю There are']
    },
    {
      alt: 'Два утёнка стоят на красном барабане в купе поезда.',
      title: 'Шум в вагоне',
      prompt: 'Проводник слышит стук. Спроси от его лица, есть ли в купе барабан. Ответь как пассажир и сообщи, кто стоит на барабане.',
      support: 'Is there …? Yes, there … There are … on it.',
      model: 'Is there a drum in here? Yes, there is. There are two ducklings on it.',
      checks: ['Начинаю вопрос с Is there', 'Называю обоих утят с There are']
    }
  ],
  have: [
    {
      alt: 'На фестивале выдра играет на гитаре, а гепард на барабане.',
      title: 'Дуэт на фестивале',
      prompt: 'Представь музыкантов. Назови инструмент каждого. Затем представь, что ты в их группе, и скажи, какой инструмент есть у тебя.',
      support: 'The otter has got … The cheetah has got … I have got …',
      model: 'The otter has got a guitar. The cheetah has got a drum. I have got a piano.',
      checks: ['Рассказываю о каждом с has got', 'Говорю о себе с have got']
    },
    {
      alt: 'Лиса с фотоаппаратом бежит за собакой. У собаки в зубах ниточка красного шарика.',
      title: 'За красным шариком',
      prompt: 'Спроси лису, есть ли у неё фотоаппарат. Ответь за неё и добавь, что есть у собаки.',
      support: 'Have you got …? Yes, I … The dog has got …',
      model: 'Have you got a camera? Yes, I have. The dog has got a red balloon.',
      checks: ['Спрашиваю с Have you got', 'Называю вещь собаки с has got']
    }
  ],
  comparative: [
    {
      alt: 'Слон в жёлтом шлеме едет на красном самокате, мышка в синем шлеме на маленьком синем самокате.',
      title: 'Шлемы на старте',
      prompt: 'Сравни размеры шлемов слона и мышки. Затем скажи, какой самокат меньше.',
      support: 'The yellow helmet is … than … The blue scooter is … than …',
      model: 'The yellow helmet is bigger than the blue one. The blue scooter is smaller than the red one.',
      checks: ['Сравниваю шлемы с bigger than', 'Сравниваю самокаты с smaller than']
    },
    {
      alt: 'Волк мчится по ночной трассе. Яркая фара самоката освещает дорогу.',
      title: 'Ночной заезд',
      prompt: 'Спроси волка, темнее ли трасса ночью, чем днём. Пусть он ответит и сравнит яркость новой и старой фары.',
      support: 'Is the track … at night than …? Yes, … My new light is … than …',
      model: 'Is the track darker at night than during the day? Yes, it is. My new light is brighter than my old one.',
      checks: ['Сравниваю день и ночь с darker', 'Сравниваю две фары с brighter than']
    }
  ],
  superlative: [
    {
      alt: 'На пьедестале мышонок с огромной золотой медалью. Рядом аплодирует лев.',
      title: 'Маленький чемпион',
      prompt: 'Мышонок обогнал всю команду. Объяви, кто в команде самый маленький и кто бежит быстрее всех.',
      support: 'The mouse is the … in the team. He is also the … runner.',
      model: 'The mouse is the smallest in the team. He is also the fastest runner.',
      checks: ['Говорю the smallest', 'Называю самого быстрого с the fastest']
    },
    {
      alt: 'Лев в высокой шляпе стоит в гримёрной рядом с черепахой, которая играет на барабане.',
      title: 'Призы за кулисами',
      prompt: 'Ты в жюри цирка. Присуди льву приз за самый высокий головной убор, а черепахе за самую громкую игру на барабане.',
      support: 'The lion has the … hat. The tortoise is the … drummer.',
      model: 'The lion has the tallest hat. The tortoise is the loudest drummer.',
      checks: ['Выбираю the tallest для шляпы', 'Использую the loudest для барабанщика']
    }
  ],
  degrees: [
    {
      alt: 'На площадке в ряд стоят красный, синий и зелёный самокаты.',
      title: 'Прокат самокатов',
      prompt: 'Красный и синий самокаты стоят по пять монет, зелёный стоит три. Сравни цены первых двух и назови самый дешёвый самокат.',
      support: 'The red scooter is as … as … The green one is the …',
      model: 'The red scooter is as expensive as the blue one. The green one is the cheapest.',
      checks: ['Показываю равенство с as … as', 'Выбираю из трёх с the cheapest']
    },
    {
      alt: 'Лиса в шлеме высоко прыгает на самокате перед трибунами стадиона.',
      title: 'Рекорд лисы',
      prompt: 'Ты комментатор. Мышка прыгнула на 2 метра, волк на 3, а лиса на 4. Сравни волка с мышкой. Назови победителя.',
      support: 'The wolf jumped … than … The fox made the … jump.',
      model: 'The wolf jumped further than the mouse. The fox made the longest jump.',
      checks: ['Сравниваю двух участников с than', 'Называю самый длинный прыжок с the longest']
    }
  ],
  place: [
    {
      alt: 'На столе стоит сумка с картой, рядом лампа. Под столешницей виден ключ.',
      title: 'Записка для сыщика',
      prompt: 'Дай сыщику три подсказки. Где карта? Что стоит рядом с сумкой? Где спрятан ключ?',
      support: 'The map is in … The lamp is next to … The key is under …',
      model: 'The map is in the bag. The lamp is next to the bag. The key is under the desk.',
      checks: ['Различаю in и under', 'Называю соседний предмет с next to']
    },
    {
      alt: 'Мышка выглядывает из коробки на полке, рядом лежит сыр. Снизу смотрит кот.',
      title: 'Шёпот на полке',
      prompt: 'Ты мышка в коробке. Шепни другу, где ты прячешься, где сыр и где поджидает кот.',
      support: 'I’m in … The cheese is … The cat is …',
      model: 'I’m in the box. The cheese is next to the box. The cat is under the shelf.',
      checks: ['Описываю укрытие от лица мышки', 'Объясняю, где сыр и кот, разными предлогами']
    }
  ],
  time: [
    {
      alt: 'Зебры играют в футбол на зелёной поляне среди весенних цветов.',
      title: 'Весенняя лига',
      prompt: 'Объяви расписание футбольной команды зебр. Сезон начинается весной. Игры проходят по воскресеньям в полдень.',
      support: 'The season starts … spring. We play … Sundays … noon.',
      model: 'The season starts in spring. We play on Sundays at noon.',
      checks: ['Называю время года с in', 'Ставлю on перед днём и at перед noon']
    },
    {
      alt: 'Заснеженный парк аттракционов ночью. За воротами светятся карусель и колесо обозрения.',
      title: 'Билеты в луна-парк',
      prompt: 'Позови друга в зимний парк в пятницу вечером. Пусть он уточнит время. Договоритесь встретиться у ворот в семь.',
      support: 'Let’s go … Friday evening. What time? Let’s meet … seven.',
      model: 'Let’s go to the park on Friday evening. What time? Let’s meet at the gate at seven.',
      checks: ['Называю вечер пятницы с on', 'Договариваюсь о времени с at']
    }
  ],
  motion: [
    {
      alt: 'Лиса перепрыгивает бревно на пляже и спешит к самолёту.',
      title: 'Успеть на самолёт',
      prompt: 'Проследи путь лисы. Сначала она перепрыгивает бревно, потом бежит через пляж и забирается в самолёт. Расскажи об этом по-английски.',
      support: 'The fox jumps … the log. Then she runs … and gets …',
      model: 'The fox jumps over the log. Then she runs across the beach and gets into the plane.',
      checks: ['Различаю over и across', 'Завершаю маршрут с into']
    },
    {
      alt: 'Бумажный самолётик пролетает сквозь кольцо. Слева палатка, справа открытая коробка.',
      title: 'Бумажный пилот',
      prompt: 'Управляй бумажным самолётиком голосом. Прикажи ему пролететь сквозь кольцо, облететь палатку и залететь в коробку.',
      support: 'Fly through … Fly around … Now fly into …',
      model: 'Fly through the ring! Fly around the tent! Now fly into the box!',
      checks: ['Веду самолётик сквозь кольцо и вокруг палатки', 'Отправляю его внутрь коробки с into']
    }
  ]
}
