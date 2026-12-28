/* The fourth listening task uses the same recording. Each picture has its own optional speaking twist. */
window.ArtExtras = (() => {
  const sequence=(pieces,extra)=>({kind:'sequence',pieces:[...pieces,extra]});
  const phrase=(pieces,extra)=>({kind:'phrase',pieces:[...pieces,extra]});
  const pairs=(labels,pieces,extra)=>({kind:'pairs',labels,pieces:[...pieces,extra]});
  return {
    be: {
      game:phrase(['His boots','are wet,','but he','is happy.'],'is tired.'),
      twist:['Теперь вы команда. Объедини себя и льва в одном предложении с We are.','Плащ высох, а ботинки всё ещё грязные. Скажи об этом с but.','Робот перепутал happy и sad. Задай ему вопрос с Are you и ответь за робота с No.']
    },
    simple: {
      game:pairs(['Every morning','After lunch','On Fridays'],['swims','draws','sings'],'reads'),
      twist:['Ты ведущий интервью. Спроси ещё и про воскресенье, затем ответь за лису.','Представь, что утки присоединились к дракону. Замени the dragon на they и измени глагол.','Расскажи о привычке тюленя, которой нет у тебя. Начни с He, продолжи с I don’t.']
    },
    continuous: {
      game:sequence(['a jeep','a sign','the camera'],'a bike'),
      twist:['Позови зебру повторить твой танец. Что вы делаете вместе? Начни с We are.','Котам принесли сок вместо чая. Скажи, что они пьют и чего сейчас не пьют.','Поменяйся с лисой ролями. Пусть она угадает, что ты сейчас делаешь. Ответь целой фразой.']
    },
    mixed: {
      game:phrase(['They usually','sleep after lunch,','but now',"they’re flying a kite."],"they’re swimming."),
      twist:['Камера снимает тебя. Назови привычное дело и то, что делаешь вместо него сейчас.','Представь, что мороженое закончилось. Что обычно ест герой в красном и что он ест теперь?','Придумай странное утро. Расскажи, что обычно делаешь после завтрака и что делаешь сегодня.']
    },
    past: {
      game:sequence(['found','took','gave'],'lost'),
      twist:['Ключ не подошёл. Скажи об этом с didn’t и придумай другой конец истории.','Ты потерял снимок. Объясни другу, кого видел и что случилось с фото потом.','Придумай, куда друг положил ракушку. Спроси его об этом с Did и ответь за него.']
    },
    perfect: {
      game:pairs(['Kim','Max','We'],['has drawn six animals','has written a song','have made a book'],'has picked a name'),
      twist:['Ты берёшь интервью после награждения. Спроси о новом рекорде с Have you ever и ответь за чемпиона.','Зритель опоздал. Расскажи, что он уже пропустил и чего ещё не слышал. Используй already и yet.','Самолёт почти готов. Расскажи, что уже сделал и чего ещё не успел сделать.']
    },
    future: {
      game:phrase(["We won’t",'swim,','but we’ll','play games in the tent.'],'sleep in the tent.'),
      twist:['Зонт сломался. Пообещай помочь другу и назови вещь, которую возьмёшь вместо зонта.','Ветер стихнет через минуту. Назови одно новое предсказание с will и одно с won’t.','Друг отказался от конфет. Спроси, что он выберет вместо них. Ответь за него.']
    },
    articles: {
      game:pairs(['The backpack','The orange','The umbrella'],['is purple','is in the backpack','has a tiger on it'],'is under the bus'),
      twist:['Добавь в багаж предмет на гласный звук. Назови его с an, а потом опиши с the.','Фокусник спрятал один фрукт. Назови его с an, а затем расскажи с the, где он теперь.','Начни новую историю с зонта и яблока. Представь, что они поменялись местами. Используй the при повторе.']
    },
    number: {
      game:sequence(['two children','three mice','four oranges'],'five bananas'),
      twist:['Представь, что одного яблока больше нет. Сосчитай фрукты заново и скажи, сколько осталось.','Теперь у тебя гость. Удвой заказ и назови новое количество каждого фрукта.','Две мышки убежали. Скажи, сколько мышек было и сколько осталось. Вспомни mouse и mice.']
    },
    demonstratives: {
      game:phrase(['Those blue flags','on the hill','are for',"Max’s team."],"Kim’s team."),
      twist:['Горы далеко. Представь, что ты уже там, а ботинки остались внизу. Поменяй these и those местами.','Тебе передали красные яблоки. Покажи, что теперь близко, а что далеко.','Издалека виден только один зонт. Задай тот же вопрос с that и ответь за хозяина.']
    },
    there: {
      game:pairs(['In my bed','By the door',"In Max’s bed"],['three little ducks','a big duck','no ducks'],'two big ducks'),
      twist:['В лагере осталась одна палатка. Назови палатку с There is и ещё две вещи в лагере с There are.','Утка спрятала один апельсин. Скажи, что теперь слева и справа.','С барабана спрыгнул один утёнок. Спроси, кто остался, и ответь с There is.']
    },
    have: {
      game:sequence(['a guitar','two little drums','a big red bell'],'a flute'),
      twist:['Ты отдал рюкзак другу. Расскажи, что теперь у него и чего у тебя больше нет.','Выдра и гепард поменялись инструментами. Объяви новый состав группы.','Шарик улетел. Скажи, чего у собаки теперь нет, и предложи свой подарок с I’ve got.']
    },
    comparative: {
      game:phrase(['The blue one','is lighter','and easier','to carry.'],'is heavier'),
      twist:['Представь гонку в воде. Кто теперь быстрее? Сравни победителя с соперником через than.','Опиши те же шлемы наоборот. Начни с меньшего и используй smaller.','Свет погас. Сравни трассу сейчас и минуту назад с darker than.']
    },
    superlative: {
      game:pairs(['The monkey','The lion','The mouse'],['the best dancer','the loudest voice','the funniest story'],'the longest tail'),
      twist:['Придумай четвёртую награду. Объяви самого смешного участника и объясни свой выбор.','Дай самую необычную награду медленному участнику. Начни с the best.','Пусть зрители вручат приз за самую смешную шляпу. Назови победителя с the funniest.']
    },
    degrees: {
      game:sequence(['runs','swims','the bike race'],'the boat race'),
      twist:['Две машины пришли одновременно. Сравни их с as fast as и объяви победителя следующего заезда.','Зелёный самокат подорожал. Сравни две цены с more expensive и назови самый дешёвый.','Мышка получила вторую попытку. Сравни её прыжок с прыжком волка и назови нового чемпиона.']
    },
    place: {
      game:phrase(['The key','is between','two books.'],'is behind'),
      twist:['Переложи карандаш так, чтобы никто не видел. Дай две подсказки с разными предлогами.','Представь, что поменял ключ и карту местами. Подскажи, где они теперь.','Кот заметил коробку. Придумай мышке тайник и объясни, где она и где сыр.']
    },
    time: {
      game:pairs(['Camp opens','We meet at the lake','We look at the stars'],['in July','on Monday at nine','at night'],'on Tuesday at noon'),
      twist:['Партнёр занят. Перенеси встречу на другой день и на час позже. Используй on и at.','Сезон перенесли на осень. Объяви новый месяц, день недели и время с in, on и at.','Друг опоздает на час. Подтверди день встречи и назови новое время у ворот.']
    },
    motion: {
      game:sequence(['through a tunnel','over a log','across the river'],'around the lake'),
      twist:['Мост закрыт. Придумай обход из двух команд без слова bridge.','Самолёт улетел. Придумай лисе другой транспорт и последнюю команду с into.','Теперь ты пилот. Дай три команды для обратного пути. Начни с out of the box.']
    }
  };
})();
