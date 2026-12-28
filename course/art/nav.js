// The original picture prompts are the first speaking task in each lesson.
window.ArtTopics = [
  {"id": "be", "title": "Кастинг", "grammar": "Am, is, are", "prompt": "Заметь, как улыбается лев. Скажи, что он рад. Представь, что ты второй спортсмен. Ты устал?", "model": "The lion is happy. I am tired."},
  {"id": "simple", "title": "Расписание", "grammar": "Present Simple", "prompt": "Лиса рисует карту каждое утро. Что она делает после обеда? Придумай и задай ей вопрос.", "model": "She draws a map every morning. Do you play outside?"},
  {"id": "continuous", "title": "Съёмка", "grammar": "Present Continuous", "prompt": "Покажи, кто сейчас танцует. Скажи, что делает зебра. Покажи другое движение и опиши его.", "model": "The zebra is dancing. I am jumping."},
  {"id": "mixed", "title": "Две камеры", "grammar": "Обычно или сейчас?", "prompt": "Жираф обычно бегает. А что он делает на этом кадре? Найди второго спортсмена.", "model": "He usually runs. Now he is reading."},
  {"id": "past", "title": "Находка", "grammar": "Past Simple", "prompt": "Кто нашёл ключ? Представь, что это случилось вчера. Что герой сделал потом?", "model": "The monkey found a key. Then it opened a door."},
  {"id": "perfect", "title": "Рекорд", "grammar": "Present Perfect", "prompt": "Посмотри на медали. Каким достижением гордится путешественник? Спроси, был ли он в горах.", "model": "He has won a medal. Have you ever climbed a mountain?"},
  {"id": "future", "title": "Прогноз", "grammar": "Future Simple", "prompt": "К лагерю приближается гроза. Что будет с погодой? Что возьмёшь с собой?", "model": "It will rain. I will take an umbrella."},
  {"id": "articles", "title": "Багаж", "grammar": "Артикли", "prompt": "Покажи барабан и зонт. Назови их впервые, затем скажи, какого цвета зонт.", "model": "I can see a drum and an umbrella. The umbrella is yellow."},
  {"id": "number", "title": "Подсчёт", "grammar": "Один или несколько?", "prompt": "Найди один фрукт и группу таких же фруктов. Замени яблоки апельсинами.", "model": "One apple, two apples. One orange, two oranges."},
  {"id": "demonstratives", "title": "Ближе или дальше", "grammar": "This, that, these, those", "prompt": "Покажи ботинки рядом с пантерой, затем далёкие горы. Поменяйся с учителем ролями.", "model": "These are boots. Those are mountains."},
  {"id": "there", "title": "Что есть в лагере?", "grammar": "There is / There are", "prompt": "Найди верёвку и палатки. Начни с одного предмета и продолжи группой предметов.", "model": "There is a rope. There are tents."},
  {"id": "have", "title": "Инвентарь", "grammar": "Have got / Has got", "prompt": "У кого фотоаппарат? Представь, что рюкзак твой. Спроси учителя о гитаре.", "model": "She has got a camera. I have got a backpack. Have you got a guitar?"},
  {"id": "comparative", "title": "Гонки", "grammar": "Сравнительная степень", "prompt": "Сравни скорость двух бегунов. Кто меньше? А кто тяжелее?", "model": "The cheetah is faster than the tortoise."},
  {"id": "superlative", "title": "Награды", "grammar": "Превосходная степень", "prompt": "Среди трёх зверей на пьедестале выбери самого большого и самого маленького.", "model": "The elephant is the biggest. The mouse is the smallest."},
  {"id": "degrees", "title": "Турнир", "grammar": "Степени сравнения", "prompt": "Выбери красную и синюю машины. Сравни их скорость. Придумай третий автомобиль и назови чемпиона.", "model": "The red car is faster than the blue one. The green car is the fastest."},
  {"id": "place", "title": "Тайник", "grammar": "Предлоги места", "prompt": "Посмотри на стол. Где лежит ключ? Спрячь карандаш за книгой и дай устную подсказку.", "model": "The scarf is on the table. The lamp is above the backpack."},
  {"id": "time", "title": "Встреча", "grammar": "Предлоги времени", "prompt": "Сколько времени на часах? Назначь тренировку в субботу в это время. Скажи, в каком месяце.", "model": "We play at ten on Saturday. We train in June."},
  {"id": "motion", "title": "Маршрут", "grammar": "Предлоги движения", "prompt": "Найди мост, реку и воздушного змея. Придумай два шага маршрута с разными предлогами.", "model": "Walk across the bridge. Run along the river."}
];

(() => {
  'use strict';
  const topics = window.ArtTopics;
  const $ = id => document.getElementById(id);
  const gallery = $('artGallery'), stage = $('artScene'), cards = $('artCards');
  const galleryTitle = document.title, modes = {listen:'Аудирование', speak:'Говорение'};
  const {totals} = window.ArtPractice;
  const number = i => String(i + 1).padStart(2, '0');
  const paths = {
    listen:'M3 15v-3a9 9 0 0 1 18 0v3M3 15a2 2 0 0 1 2-2h3v8H6a3 3 0 0 1-3-3zM21 15a2 2 0 0 0-2-2h-3v8h2a3 3 0 0 0 3-3z',
    speak:'M8 6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6',
    left:'M20 12H4 M11 5l-7 7 7 7', right:'M4 12h16 M13 5l7 7-7 7', down:'m6 9 6 6 6-6',
    book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14'
  };
  const icon = key => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + paths[key] + '"/></svg>';
  const lastKey = () => 'safari.art.nav.v1.' + (window.SafariPlayer?.profileKey() || 'guest');
  let active = null, last = '';
  try { last = localStorage.getItem(lastKey()) || ''; } catch {}

  function skillLinks(topic, current = '') {
    return Object.entries(modes).map(([mode, label]) =>
      `<a href="#${topic.id}/${mode}" class="artSkill" data-mode="${mode}"
          ${mode === current ? 'aria-current="page"' : ''}>
        ${icon(mode)}<span>${label}</span><small aria-hidden="true"></small>
      </a>`
    ).join('');
  }

  function options(selected = '') {
    return topics.map((t, i) =>
      `<option value="${t.id}" ${t.id === selected ? 'selected' : ''}>${number(i)} · ${t.title} — ${t.grammar}</option>`
    ).join('');
  }

  $('jumpTopic').innerHTML = '<option value="">Перейти к теме</option>' + options();
  $('jumpTopic').onchange = e => {
    const id = e.target.value;
    if (!id) return;
    e.target.value = '';
    if (location.hash === '#gallery/' + id) focusCard(id);
    else location.hash = 'gallery/' + id;
  };
  const warmup = $('warmupVoice');
  function stopWarmup() {
    warmup.pause();
    if (warmup.readyState) warmup.currentTime = 0;
  }
  $('showExample').onclick = e => {
    const hint = $('example');
    hint.hidden = !hint.hidden;
    e.currentTarget.setAttribute('aria-expanded', String(!hint.hidden));
    if (hint.hidden) stopWarmup();
  };
  warmup.onplay = warmup.onpause = warmup.onended = () => {
    $('playExample').querySelector('span').textContent = warmup.paused || warmup.ended ? 'Послушать' : 'Пауза';
  };
  $('playExample').onclick = async () => {
    if (!warmup.paused) return warmup.pause();
    try { await warmup.play(); }
    catch (error) {
      if (error.name !== 'AbortError' && !gallery.hidden && !$('example').hidden && !document.hidden)
        window.SafariPlayer?.say($('example').querySelector('[lang=en]').textContent);
    }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopWarmup(); });
  addEventListener('pagehide', stopWarmup);
  // Restore the actual card on browser Back, even when the gallery URL was just #gallery.
  gallery.addEventListener('click', e => {
    const link = e.target.closest('.artSkill, .artPicture, #artResume');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
    try { history.replaceState({artReturn:link.hash.slice(1)}, ''); } catch {}
  });

  function galleryCards() {
    cards.innerHTML = topics.map((t, i) =>
      `<article id="scene-${t.id}" class="artCard" aria-labelledby="name-${t.id}">
        <a class="artPicture" href="#${t.id}/listen" aria-label="${t.title}, открыть аудирование">
          <img src="${t.id}.jpg" width="623" height="414" alt="" loading="lazy">
          <span>Урок ${number(i)}</span>
        </a>
        <div class="artCaption">
          <h3 id="name-${t.id}">${t.title}</h3>
          <p>${t.grammar}</p>
          <div class="artActions">${skillLinks(t)}</div>
        </div>
      </article>`
    ).join('');
  }

  function paintProgress(row, topic, progress) {
    for (const link of row.querySelectorAll('.artSkill')) {
      const mode = link.dataset.mode, n = progress[mode];
      link.setAttribute('aria-label', modes[mode] + ' · ' + topic.title + (mode === 'listen' ? ' · верно ' : ' · выполнено устно ') + n + ' из ' + totals[mode]);
      link.querySelector('small').textContent = n === totals[mode] ? '✓' : n + '/' + totals[mode];
    }
  }

  function refresh() {
    if (active) {
      paintProgress($('artSkills'), active.topic, window.ArtPractice.progress(active.topic.id));
      return;
    }
    const progress = topics.map(t => window.ArtPractice.progress(t.id));
    topics.forEach((t, i) => paintProgress($('scene-' + t.id), t, progress[i]));
    const resume = $('artResume');
    resume.hidden = true;
    if (!last && !progress.some(p => p.listen || p.speak)) return;
    // Prefer the last activity, then the other skill, then the next unfinished topic.
    const [id, skill] = last.split('/');
    const start = Math.max(0, topics.findIndex(t => t.id === id));
    for (let offset = 0; offset < topics.length; offset++) {
      const i = (start + offset) % topics.length;
      const order = offset === 0 && skill === 'speak' ? ['speak', 'listen'] : ['listen', 'speak'];
      const next = order.find(m => progress[i][m] < totals[m]);
      if (!next) continue;
      resume.href = '#' + topics[i].id + '/' + next;
      resume.innerHTML = icon(next) + 'Продолжить · ' + topics[i].title;
      resume.hidden = false;
      break;
    }
  }

  function showScene(topic, mode) {
    const i = topics.indexOf(topic), prev = topics[i - 1], next = topics[i + 1];
    document.title = modes[mode] + ' · ' + topic.title + ' · Grammar Safari';
    gallery.hidden = true;
    stage.hidden = false;
    stage.innerHTML = `
      <header class="artHeader">
        <a class="artLink" href="#gallery/${topic.id}">${icon('left')}Все сюжеты</a>
        <a class="artLink" href="../index.html?lesson=${topic.id}">${icon('book')}К уроку ${number(i)}</a>
      </header>
      <div class="artSceneHeading">
        <h1 id="artTitle" tabindex="-1">${topic.title} <small>${topic.grammar}</small></h1>
        <nav id="artSkills" aria-label="Навык">${skillLinks(topic, mode)}</nav>
      </div>
      <div id="practice"></div>
      <nav class="artPager" aria-label="Другие сюжеты">
        <a class="artLink" href="${prev ? '#' + prev.id + '/' + mode : '#cover'}">${icon('left')}${prev ? 'Тема ' + number(i - 1) : 'Разминка'}</a>
        <label class="artPicker">
          <span aria-hidden="true">${i + 1} из ${topics.length}</span>${icon('down')}
          <select id="sceneSwitch" aria-label="Сменить сюжет">${options(topic.id)}</select>
        </label>
        <a class="artLink" href="${next ? '#' + next.id + '/' + mode : '#gallery'}">${next ? 'Тема ' + number(i + 1) : 'К сюжетам'}${icon('right')}</a>
      </nav>`;
    $('sceneSwitch').onchange = e => { location.hash = e.target.value + '/' + mode; };
    active = {topic, mode};
    last = topic.id + '/' + mode;
    try { localStorage.setItem(lastKey(), last); } catch {}
    window.ArtPractice.mount($('practice'), topic, mode);
    refresh();
  }

  function focusCard(id, mode = 'listen') {
    const card = $('scene-' + id);
    card.querySelector('[data-mode="' + mode + '"]').focus({preventScroll:true});
    card.scrollIntoView({block:'center'});
  }

  function route(initial = false) {
    const [id, part] = location.hash.slice(1).split('/');
    const topic = topics.find(t => t.id === id);
    const previous = active;
    if (previous) {
      window.ArtPractice.unmount();
      active = null;
      stage.replaceChildren();
    }
    stopWarmup();
    window.SafariPlayer?.stop();
    if (topic) {
      // Old links such as #be used to open the original speaking prompt.
      showScene(topic, part === 'listen' ? 'listen' : 'speak');
      if (!initial) $('artTitle').focus({preventScroll:true});
      window.scrollTo(0, 0);
      return;
    }
    document.title = galleryTitle;
    stage.hidden = true;
    gallery.hidden = false;
    if (!cards.childElementCount) galleryCards();
    refresh();
    const [backId, backMode] = String(history.state?.artReturn || '').split('/');
    const fromHistory = !initial && topics.find(t => t.id === backId);
    const target = fromHistory || (id === 'gallery' ? topics.find(t => t.id === part) : !id && previous?.topic);
    if (target) {
      focusCard(target.id, fromHistory ? (backMode === 'speak' ? 'speak' : 'listen') : previous?.mode);
    } else if (id === 'gallery') {
      if (!initial) $('topicsTitle').focus({preventScroll:true});
      $('gallery').scrollIntoView();
    } else if (!initial) {
      $('galleryTitle').focus({preventScroll:true});
      window.scrollTo(0, 0);
    }
  }

  addEventListener('art:progress', refresh);
  addEventListener('safari-profile-change', () => {
    last = '';
    try { last = localStorage.getItem(lastKey()) || ''; } catch {}
    if (active) route(true);
    else refresh();
  });
  addEventListener('hashchange', () => route());
  addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  route(true);
})();
