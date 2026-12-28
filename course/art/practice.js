/* Grammar Safari · picture and audio practice. Progress stays on the device. Voice recordings are temporary. */
(() => {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const paths = {
    play:'M7 4v16l13-8Z', stop:'M5 5h14v14H5Z', pause:'M6 4h3v16H6zM15 4h3v16h-3z',
    mic:'M8 6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6',
    back:'M3 5v6h6M3 11a9 9 0 1 1 2 7', tick:'m4 12 5 5L20 6',
    down:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
    trash:'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7',
  };
  const icon = k => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"${['play','pause','stop'].includes(k)?' fill="currentColor"':''}/></svg>`;
  const time = s => Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2,'0');
  const memory = new Map();
  const key = id => 'safari.art.v1.' + (window.SafariPlayer?.profileKey() || 'guest') + '.' + id;
  const indices = [0,1,2], listeningItems=[...indices,3];
  const totals={listen:listeningItems.length,speak:indices.length};
  function newRack(id){
    const rack=ArtExtras[id].game.pieces.map((_,n)=>n);
    for(let i=rack.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [rack[i],rack[j]]=[rack[j],rack[i]];
    }
    const answer=rack.filter(n=>n<rack.length-1);
    if(answer.every((n,i)=>n===i))[rack[0],rack[2]]=[rack[2],rack[0]];
    return rack;
  }
  function load(id) {
    const k=key(id);
    if(memory.has(k))return memory.get(k);
    let s;
    try {s=JSON.parse(localStorage.getItem(k))} catch {}
    // Selections and the last open step survive refresh even on an unfinished topic.
    const game=ArtExtras[id].game, size=game.pieces.length-1;
    const valid=n=>Number.isInteger(n)&&n>=0&&n<=size;
    const parts=Array.isArray(s?.parts)?s.parts:[];
    const state = {
      rack:Array.isArray(s?.rack)&&s.rack.length===size+1&&new Set(s.rack).size===size+1&&s.rack.every(valid)?s.rack:newRack(id),
      parts:game.kind==='pairs'?indices.map(i=>valid(parts[i])?parts[i]:null):
        parts.length<=size&&new Set(parts).size===parts.length&&parts.every(valid)?parts:[],
      answers:indices.map(i=>indices.includes(s?.answers?.[i])?s.answers[i]:null),
      marked:listeningItems.map(i=>s?.marked?.[i]===true),
      checks:indices.map(i=>[0,1].map(n=>s?.checks?.[i]?.[n]===true)),
      speak:indices.includes(s?.speak)?s.speak:0
    };
    memory.set(k,state);
    return state;
  }
  function save(id) {
    try {localStorage.setItem(key(id),JSON.stringify(load(id)))}catch{}
    window.dispatchEvent(new Event('art:progress'));
  }
  function done(id,mode,i) {
    const s=load(id);
    if(mode==='listen'&&i===3)return s.marked[3]&&s.parts.length===ArtExtras[id].game.pieces.length-1&&s.parts.every((n,j)=>n===j);
    return mode==='listen'?s.marked[i]&&s.answers[i]===ArtListening[id].questions[i].correct:s.checks[i].every(Boolean);
  }
  const count = (id,mode) => (mode==='listen'?listeningItems:indices).filter(i=>done(id,mode,i)).length;
  const progress = id => ({listen:count(id,'listen'),speak:count(id,'speak')});
  let dispose=()=>{};
  function unmount(){ dispose();dispose=()=>{};window.SafariPlayer?.stop() }

  function levels(id,index) {
    const type='Кадр';
    return `<div class="pr-steps"><strong>${type} ${index+1} из 3</strong>
      <div role="group" aria-label="Кадры">${indices.map(i=>{
        const complete=done(id,'speak',i);
        return `<button type="button" class="pr-step ${complete?'pr-pass':''}" data-step="${i}"
          aria-label="${type} ${i+1}${complete?', выполнено':''}" ${index===i?'aria-current="step"':''}>${i+1}${complete?icon('tick'):''}</button>`;
      }).join('')}</div></div>`;
  }
  function picture(src,alt,canDownload) {
    return `<div class="pr-photo"><a href="${src}.jpg" target="_blank" rel="noopener" aria-label="Открыть картинку целиком в новой вкладке">
      <img src="${src}.jpg" alt="${esc(alt)}"><span>${icon('full')}</span></a>
      ${canDownload?`<a href="${src}.jpg" download="safari-${src}.jpg" aria-label="Скачать картинку" title="Скачать картинку">${icon('down')}</a>`:''}</div>`;
  }
  function audioPanel(src, isStory) {
    return `<div class="pr-player">
        <audio preload="${isStory?'metadata':'none'}" src="audio/${src}.mp3"></audio>
        <div class="pr-buttons">
          <button type="button" class="pr-play"></button>
          <button type="button" class="pr-rewind" title="Сначала" aria-label="Слушать сначала">${icon('back')}</button>
          <button type="button" class="pr-rate" aria-pressed="false">Медленнее</button>
        </div>
        <div class="pr-timeline"><span>0:00</span><input aria-label="Позиция в записи" type="range" min="0" max="1" value="0" step="0.05"><span>–:––</span></div>
        <div class="pr-notice" role="status"></div>
      </div>`;
  }
  function wirePlayer(box, text, isStory) {
    const audio=box.querySelector('audio'), play=box.querySelector('.pr-play'), speed=box.querySelector('.pr-rate');
    const seek=box.querySelector('input'), note=box.querySelector('.pr-notice');
    let disposed=false,slow=false;
    const label=()=>{
      const stopped=audio.paused||audio.ended;
      play.innerHTML=stopped?icon('play')+(audio.ended?'Ещё раз':isStory?'Послушать рассказ':'Послушать пример'):icon('pause')+'Пауза';
    };
    const position=()=>{
      if(!Number.isFinite(audio.duration))return;
      seek.max=audio.duration;
      seek.value=audio.currentTime;
      seek.previousElementSibling.textContent=time(audio.currentTime);
      seek.nextElementSibling.textContent=time(audio.duration);
      seek.setAttribute('aria-valuetext',time(audio.currentTime)+' из '+time(audio.duration));
    };
    const start=async()=>{
      window.SafariPlayer?.stop();
      box.closest('#practice').querySelectorAll('audio').forEach(el=>{if(el!==audio)el.pause()});
      note.textContent='';
      try {
        if(audio.ended)audio.currentTime=0;
        audio.playbackRate=slow ? 0.8 : 1;
        await audio.play();
      } catch(err) {
        if(disposed||err.name==='AbortError')return;
        note.textContent='Запись не загрузилась. Попробуем голос браузера.';
        window.SafariPlayer?.say(text,slow,true);
      }
    };
    play.onclick=()=>audio.paused?start():audio.pause();
    box.querySelector('.pr-rewind').onclick=()=>{audio.currentTime=0;start()};
    speed.onclick=()=>{
      slow=!slow;
      speed.setAttribute('aria-pressed',String(slow));
      speed.textContent=slow?'Медленно · 0,8×':'Медленнее';
      audio.defaultPlaybackRate=audio.playbackRate=slow ? 0.8 : 1;
    };
    audio.onplay=audio.onpause=audio.onended=label;
    audio.ontimeupdate=audio.onloadedmetadata=position;
    seek.oninput=()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(seek.value)};
    label();position();
    return ()=>{disposed=true;audio.pause();audio.removeAttribute('src');audio.load()};
  }

  function listening(root, topic) {
    const {id}=topic, story=ArtListening[id], state=load(id);
    const {kind,pieces,labels}=ArtExtras[id].game;
    const pair=kind==='pairs', size=pieces.length-1, all=listeningItems;
    const text=kind==='sequence'?['По порядку','Нажми на три карточки в том порядке, в котором слышишь их в записи. Одна карточка лишняя.']:
      pair?['Найди пары','Подбери к каждой строке одну карточку по смыслу рассказа. Одна карточка лишняя.']:
      ['Верни реплику','Собери фразу точно как в записи. Один фрагмент лишний.'];
    const right=()=>count(id,'listen');
    const full=()=>right()===totals.listen;
    const completed=i=>done(id,'listen',i);
    const filled=i=>i===3?state.parts.length===size&&state.parts.every(Number.isInteger):state.answers[i]!==null;
    const focus=node=>{
      node.focus({preventScroll:true});
      node.scrollIntoView({block:'start'});
    };
    root.innerHTML=`<div class="pr-layout pr-listen">
      <div class="pr-media">
        ${picture(id,ArtFirst[id].alt,false)}
        ${audioPanel(id,true)}
        <details class="pr-script"><summary>Текст рассказа</summary><p lang="en">${esc(story.script)}</p></details>
      </div>
      <div class="pr-task pr-sheet">
        <div class="pr-steps"><strong></strong><div role="group" aria-label="Перейти к заданию">${all.map(i=>
          `<button type="button" class="pr-step" data-go="${i}">${i+1}</button>`).join('')}</div></div>
        <p class="pr-note pr-intro">Ищи ответы в записи и листай вниз. До общей проверки ответы можно менять. Картинка пригодится для говорения.</p>
        ${all.map(i=>`<section class="pr-item" aria-labelledby="pr-q${i}">
          <div class="pr-item-head"><span>Задание ${i+1}</span><button type="button" data-hear>${icon('play')}Слушать</button></div>
          <h2 tabindex="-1" id="pr-q${i}">${esc(i===3?text[0]:story.questions[i].prompt)}</h2>
          ${i===3?`<p class="pr-note">${text[1]}${pair?'':' Чтобы вернуть карточку, нажми на неё в ответе.'}</p><div class="pr-game"></div>`:
          `<div class="pr-answers" role="radiogroup" aria-labelledby="pr-q${i}">${story.questions[i].options.map((o,n)=>
              `<label class="pr-answer"><input type="radio" name="choice${i}" value="${n}" ${state.answers[i]===n?'checked':''}>
              <span lang="en">${esc(o)}</span></label>`).join('')}</div>`}
          <div class="pr-response"></div></section>`).join('')}
        <p class="pr-result" role="status" tabindex="-1"></p>
        <div class="pr-row"></div>
      </div></div>`;
    const task=root.querySelector('.pr-task'), items=[...task.querySelectorAll('.pr-item')];
    const game=task.querySelector('.pr-game'), status=task.querySelector('.pr-result');
    const disposePlayer=wirePlayer(root.querySelector('.pr-player'),story.script,true);
    const playAudio=root.querySelector('.pr-play');
    const track=root.querySelector('audio');
    const move=i=>focus(items[i].querySelector('h2'));
    const buttons=[...task.querySelectorAll('[data-go]')];
    buttons.forEach((b,i)=>b.onclick=()=>move(i));
    const replays=task.querySelectorAll('[data-hear]');
    replays.forEach(b=>b.onclick=()=>playAudio.click());
    function playback(){
      const playing=!track.paused&&!track.ended;
      replays.forEach(b=>b.innerHTML=playing?icon('pause')+'Пауза':icon('play')+(track.ended?'Ещё раз':track.currentTime?'Продолжить':'Слушать'));
    }
    for(const event of ['play','pause','ended','seeked'])track.addEventListener(event,playback);
    function update(){
      buttons.forEach((b,i)=>{
        const ok=completed(i), checked=state.marked[i], chosen=filled(i);
        b.className='pr-step '+(ok?'pr-pass':checked?'pr-retry':chosen?'pr-ready':'');
        b.setAttribute('aria-label','Задание '+(i+1)+(ok?', верно':checked?', исправь':chosen?', заполнено':', без ответа'));
        b.innerHTML=(i+1)+(ok?icon('tick'):'');
      });
      task.querySelector('.pr-steps strong').textContent=state.marked.every(Boolean)?'Верно '+right()+' из 4':'Готово '+all.filter(filled).length+' из 4';
      const row=task.querySelector('.pr-row');
      row.innerHTML=full()?`<a class="pr-primary" href="#${id}/speak">К говорению</a><button type="button" class="pr-link" data-reset>Пройти ещё раз</button>`:
        `<button type="button" class="pr-primary" data-confirm>${right()?'Проверить оставшиеся':'Проверить все ответы'}</button>`;
      row.querySelector('button').onclick=full()?reset:submit;
    }
    function feedback(i){
      const box=items[i], correct=completed(i), marked=state.marked[i];
      box.querySelectorAll('input').forEach(el=>{
        el.disabled=correct;
        el.closest('label').classList.toggle('pr-retry',el.checked&&marked&&!correct);
      });
      const solution=i<3?story.questions[i].explanation:pieces.slice(0,size).map((w,j)=>pair?labels[j]+' — '+w:w).join(kind==='phrase'?' ':' · ');
      const clue=i<3?'Переслушай нужное место.':pair?'Проверь, к какой строке подходит каждый ответ.':'Верни лишние карточки из ответа и проверь порядок.';
      box.querySelector('.pr-response').innerHTML=!marked?'':correct?
        `<div class="pr-feedback pr-good">${icon('tick')}<div><strong>Верно!</strong> ${esc(solution)}</div></div>`:
        `<div class="pr-feedback pr-retry"><div><strong>Нужно исправить.</strong> ${clue}
          <details><summary>Разобрать ответ</summary>${esc(solution)}</details></div></div>`;
    }
    function change(i){
      state.marked[i]=false;status.textContent='';
      save(id);feedback(i);update();
    }
    function drawGame(){
      const locked=completed(3), values=state.parts;
      if(pair){
        game.innerHTML=labels.map((v,i)=>`<label class="pr-pair"><span lang="en">${esc(v)}</span>
          <select ${locked?'disabled':''}><option value="">Выбери пару</option>${state.rack.map(n=>
            `<option lang="en" value="${n}" ${values[i]===n?'selected':''}>${esc(pieces[n])}</option>`).join('')}</select></label>`).join('');
        game.querySelectorAll('select').forEach((el,i)=>el.onchange=()=>{
          values[i]=el.value===''?null:Number(el.value);
          change(3);
        });
        return;
      }
      const chip=(n,i,picked)=>`<button type="button" lang="en" class="pr-piece" ${picked?'data-pop':'data-add'}="${i}"
        ${locked||!picked&&(values.includes(n)||values.length===size)?'disabled':''}>${picked?`<b>${i+1}</b>`:''}${esc(pieces[n])}</button>`;
      game.innerHTML=`<div class="pr-picked" role="group" aria-label="Твой ответ">${values.map((n,i)=>chip(n,i,true)).join('')||
        `<span class="pr-note">Выбери ${size} карточки</span>`}</div>
        ${locked?'':`<div class="pr-pool">${state.rack.map(n=>chip(n,n,false)).join('')}</div>`}`;
      game.querySelectorAll('button').forEach(el=>el.onclick=()=>{
        const remove=el.hasAttribute('data-pop');
        if(remove)values.splice(Number(el.dataset.pop),1);
        else values.push(Number(el.dataset.add));
        change(3);drawGame();
        const next=game.querySelector('[data-add]:not(:disabled)')||game.querySelector('[data-pop]');
        next?.focus({preventScroll:true});
      });
    }
    function submit(){
      const missing=all.find(i=>!filled(i));
      if(missing!==undefined){
        status.textContent='Осталось задание '+(missing+1)+'. Ответы сохранены.';
        items[missing].querySelector('.pr-response').textContent='Закончи это задание для общей проверки.';
        move(missing);return;
      }
      state.marked.fill(true);save(id);
      all.forEach(feedback);drawGame();update();
      status.textContent=full()?'Все четыре задания выполнены!':'Верно '+right()+' из 4. Исправь ответы и проверь ещё раз.';
      if(full())focus(status);
      else move(all.find(i=>!completed(i)));
    }
    function reset(){
      state.answers.fill(null);state.marked.fill(false);
      state.parts=pair?[null,null,null]:[];state.rack=newRack(id);
      task.querySelectorAll('input').forEach(el=>el.checked=false);
      root.querySelector('details').open=false;
      window.SafariPlayer?.stop();track.pause();track.currentTime=0;
      status.textContent='';save(id);drawGame();all.forEach(feedback);update();
      root.scrollIntoView({block:'start'});root.querySelector('.pr-play').focus({preventScroll:true});
    }
    indices.forEach(i=>items[i].querySelectorAll('input').forEach(el=>el.onchange=()=>{
      state.answers[i]=Number(el.value);change(i);
    }));
    drawGame();all.forEach(feedback);update();
    if(full())status.textContent='Все четыре задания выполнены!';
    return ()=>{
      for(const event of ['play','pause','ended','seeked'])track.removeEventListener(event,playback);
      disposePlayer();
    };
  }

  // A take lives in this panel only. Stop tracks even if permission resolves after navigation.
  function recorder(box) {
    const button=box.querySelector('.pr-record'), message=box.querySelector('.pr-notice');
    const take=box.querySelector('.pr-take'), replay=take.querySelector('audio');
    let session=null, url='', closed=false;
    const available=!!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
    const stopTracks=stream=>stream?.getTracks().forEach(t=>t.stop());
    function clearTake() {
      take.hidden=true;
      replay.pause();replay.removeAttribute('src');replay.load();
      if(url)URL.revokeObjectURL(url);
      url='';
    }
    function ready() {
      button.disabled=false;
      button.innerHTML=icon('mic')+(url?'Перезаписать':'Записать ответ');
      button.classList.remove('pr-live');
    }
    function finish(s, abort=false) {
      if(!s)return;
      if(abort)session=null;
      clearInterval(s.timer);
      if(s.recorder?.state==='recording')s.recorder.stop();
      stopTracks(s.stream);
      if(!abort)button.disabled=true;
    }
    async function record() {
      if(session){finish(session);return}
      box.closest('#practice').querySelectorAll('audio').forEach(el=>el.pause());
      window.SafariPlayer?.stop();
      const s=session={chunks:[]};
      button.disabled=true;
      message.textContent='Разреши доступ к микрофону, чтобы записать ответ.';
      try {
        s.stream=await navigator.mediaDevices.getUserMedia({audio:true});
        if(closed||session!==s||document.hidden){stopTracks(s.stream);if(session===s){session=null;ready();message.textContent=''}return}
        const rec=s.recorder=new MediaRecorder(s.stream);
        rec.ondataavailable=event=>{if(event.data.size)s.chunks.push(event.data)};
        rec.onerror=()=>{
          if(session!==s)return;
          finish(s,true);ready();take.hidden=!url;
          message.textContent='Запись прервалась. Можешь ответить вслух.';
        };
        rec.onstop=()=>{
          clearInterval(s.timer);stopTracks(s.stream);
          if(closed||session!==s)return;
          session=null;
          if(s.chunks.length){
            clearTake();
            url=URL.createObjectURL(new Blob(s.chunks,{type:rec.mimeType||s.chunks[0].type}));
            replay.src=url;
            take.hidden=false;
            message.textContent='Послушай себя и сравни с примером.';
          }else {take.hidden=!url;message.textContent='Голос не записался. Попробуй ещё раз.'}
          ready();
        };
        rec.start();
        const started=Date.now();
        button.disabled=false;
        button.classList.add('pr-live');
        button.innerHTML=icon('stop')+'Завершить <span>0:00</span>';
        message.textContent='Идёт запись. Говори по-английски.';
        take.hidden=true;
        s.timer=setInterval(()=>{
          const seconds=Math.floor((Date.now()-started)/1000);
          button.querySelector('span').textContent=time(seconds);
          if(seconds>=60)finish(s);
        },250);
      }catch{
        if(session!==s)return;
        finish(s,true);ready();take.hidden=!url;
        message.textContent='Микрофон недоступен. Ответь вслух и отметь, что получилось.';
      }
    }
    if(!available){
      box.innerHTML='<p class="pr-note">Здесь нет записи с микрофона. Ответь вслух и сверься с примером.</p>';
      return ()=>{};
    }
    button.onclick=record;
    take.querySelector('button').onclick=()=>{clearTake();ready();message.textContent='Запись удалена.'};
    const pauseOnHide=()=>{if(document.hidden&&session?.recorder)finish(session)};
    document.addEventListener('visibilitychange',pauseOnHide);
    const protect=event=>{
      if(event.target!==replay && session?.recorder)finish(session);
      box.closest('#practice')?.querySelectorAll('audio').forEach(el=>{if(el!==event.target)el.pause()});
    };
    const parent=box.closest('#practice');
    parent.addEventListener('play',protect,true);
    ready();
    return ()=>{
      closed=true;finish(session,true);clearTake();
      parent.removeEventListener('play',protect,true);
      document.removeEventListener('visibilitychange',pauseOnHide);
    };
  }

  function speaking(root,topic) {
    const {id}=topic,state=load(id);
    const frames=[{...topic,...ArtFirst[id]},...ArtSpeaking[id]];
    let teardown=()=>{};
    function draw(i,focus=false) {
      teardown();
      const card=frames[i], shot=id+['','-extra','-home'][i];
      root.innerHTML=`<div class="pr-layout pr-speak">
        <div class="pr-media">
          ${picture(shot,card.alt,true)}
          <div class="pr-recorder">
            <button type="button" class="pr-record"></button>
            <p class="pr-note">Можно без записи. Она длится до минуты и удаляется при смене задания.</p>
            <div class="pr-notice" role="status"></div>
            <div class="pr-take" hidden><audio controls aria-label="Твой ответ"></audio>
              <button type="button" title="Удалить запись" aria-label="Удалить запись">${icon('trash')}</button>
            </div>
          </div>
        </div>
        <div class="pr-task">
          ${levels(id,i)}
          <h2 tabindex="-1">${i===0?'Опиши картинку':esc(card.title)}</h2>
          <p class="pr-instruction">${esc(card.prompt)}</p>
          <details class="pr-secret"><summary>Секретное условие · по желанию</summary><p>${esc(ArtExtras[id].twist[i])}</p></details>
          <details class="pr-hint"><summary>Как начать</summary><p lang="en">${esc(card.support)}</p></details>
          <details class="pr-example"><summary>Пример ответа</summary><p lang="en">${esc(card.model)}</p>
            ${audioPanel(id+'-'+(i+1),false)}</details>
          <fieldset class="pr-check"><legend>Что получилось?</legend>
            ${card.checks.map((text,n)=>`<label><input type="checkbox" ${state.checks[i][n]?'checked':''}><span>${esc(text)}</span></label>`).join('')}
          </fieldset>
          <div class="pr-response" role="status"></div>
          <div class="pr-row"></div>
        </div>
      </div>`;
      const example=root.querySelector('.pr-example');
      example.ontoggle=()=>{if(!example.open)example.querySelector('audio').pause()};
      const cleanPlayer=wirePlayer(root.querySelector('.pr-player'),card.model,false);
      const mic=root.querySelector('.pr-recorder');
      const narrow=window.matchMedia('(max-width:850px)');
      const placeMic=()=>{
        if(narrow.matches)root.querySelector('.pr-instruction').after(mic);
        else root.querySelector('.pr-media').append(mic);
      };
      placeMic();
      narrow.addEventListener?.('change',placeMic);
      const cleanMic=recorder(mic);
      teardown=()=>{narrow.removeEventListener?.('change',placeMic);cleanMic();cleanPlayer();window.SafariPlayer?.stop()};
      function go(n){
        state.speak=n;save(id);draw(n,true);
      }
      function update() {
        const complete=done(id,'speak',i);
        const next=[1,2].map(n=>(i+n)%3).find(n=>!done(id,'speak',n));
        const full=count(id,'speak')===3;
        const feedback=root.querySelector('.pr-response');
        feedback.textContent=full?'Все три кадра готовы!':complete?'Отлично! Оба пункта отмечены.':'';
        const row=root.querySelector('.pr-row');
        if(full){
          const nextTopic=ArtTopics[ArtTopics.indexOf(topic)+1];
          const link=count(id,'listen')<totals.listen?['#'+id+'/listen','К аудированию']:
            nextTopic?['#'+nextTopic.id+'/listen','Следующая тема']:['#gallery','Все сюжеты'];
          row.innerHTML=`<a class="pr-primary" href="${link[0]}">${link[1]}</a>
            <button type="button" class="pr-link" data-reset>Повторить кадры</button>`;
          row.querySelector('button').onclick=()=>{state.checks=indices.map(()=>[false,false]);go(0)};
        }else if(next===undefined){
          row.innerHTML='<span class="pr-note">Отметь оба пункта, когда справишься.</span>';
        }else{
          row.innerHTML=`<button type="button" class="pr-primary">${next>i?'Следующий кадр':'К кадру '+(next+1)}</button>`;
          row.querySelector('button').onclick=()=>go(next);
        }
      }
      root.querySelectorAll('.pr-check input').forEach((el,n)=>el.onchange=()=>{
        state.checks[i][n]=el.checked;
        save(id);
        const steps=root.querySelector('.pr-steps');
        steps.outerHTML=levels(id,i);
        linkSteps();update();
      });
      function linkSteps(){
        root.querySelectorAll('[data-step]').forEach(el=>el.onclick=()=>go(+el.dataset.step));
      }
      linkSteps();update();
      if(focus){
        root.querySelector('h2').focus({preventScroll:true});
        root.scrollIntoView({block:'start'});
      }
    }
    draw(state.speak);
    return ()=>teardown();
  }

  function mount(el,topic,mode) {
    unmount();
    dispose=mode==='listen'?listening(el,topic):speaking(el,topic);
  }
  window.ArtPractice={mount,unmount,progress,totals};
  const pauseMedia=()=>document.querySelectorAll('#practice audio').forEach(a=>a.pause());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseMedia()});
  window.addEventListener('pagehide',unmount);
  window.addEventListener('pageshow',e=>{if(e.persisted)window.dispatchEvent(new Event('hashchange'))});
})();
