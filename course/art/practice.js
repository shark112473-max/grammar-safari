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
  const indices = [0,1,2];
  function load(id) {
    const k=key(id);
    if(memory.has(k))return memory.get(k);
    let s;
    try {s=JSON.parse(localStorage.getItem(k))} catch {}
    // Selections and the last open step survive refresh even on an unfinished topic.
    const state = {
      answers:indices.map(i=>indices.includes(s?.answers?.[i])?s.answers[i]:null),
      marked:indices.map(i=>s?.marked?.[i]===true),
      checks:indices.map(i=>[0,1].map(n=>s?.checks?.[i]?.[n]===true)),
      listen:indices.includes(s?.listen)?s.listen:0,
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
    return mode==='listen'?s.marked[i]&&s.answers[i]===ArtListening[id].questions[i].correct:s.checks[i].every(Boolean);
  }
  const count = (id,mode) => indices.filter(i=>done(id,mode,i)).length;
  const progress = id => ({listen:count(id,'listen'),speak:count(id,'speak')});
  let dispose=()=>{};
  function unmount(){ dispose();dispose=()=>{};window.SafariPlayer?.stop() }

  function levels(id,mode,index) {
    const type=mode==='listen'?'Вопрос':'Кадр';
    return `<div class="pr-steps"><strong>${type} ${index+1} из 3</strong>
      <div role="group" aria-label="${mode==='listen'?'Вопросы':'Кадры'}">${indices.map(i=>{
        const complete=done(id,mode,i);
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
    root.innerHTML=`<div class="pr-layout pr-listen">
      <div class="pr-media">
        ${picture(id,ArtFirst[id].alt,false)}
        ${audioPanel(id,true)}
        <details class="pr-script"><summary>Текст рассказа</summary><p lang="en">${esc(story.script)}</p></details>
      </div><div class="pr-task"></div></div>`;
    const task=root.querySelector('.pr-task');
    const disposePlayer=wirePlayer(root.querySelector('.pr-player'),story.script,true);
    function draw(i,focus=false) {
      const q=story.questions[i], correct=done(id,'listen',i);
      const marked=state.marked[i], answer=state.answers[i];
      const next=[1,2].map(n=>(i+n)%3).find(n=>!done(id,'listen',n));
      const finished=correct&&next===undefined;
      const feedback=correct?
        `<div class="pr-feedback pr-good">${icon('tick')}<div><strong>${finished?'Все три ответа верны!':'Верно!'}</strong> ${esc(q.explanation)}</div></div>`:
        marked?`<div class="pr-feedback pr-retry"><div><strong>Попробуй ещё раз.</strong> Послушай рассказ и выбери другой ответ.
          <details><summary>Разобрать ответ</summary>${esc(q.explanation)}</details></div></div>`:'';
      task.innerHTML=`${levels(id,'listen',i)}
        <h2 tabindex="-1">${esc(q.prompt)}</h2>
        <p class="pr-note">Выбери ответ по записи.</p>
        <div class="pr-answers" role="radiogroup" aria-label="Варианты ответа">
          ${q.options.map((o,n)=>`<label class="pr-answer ${marked&&answer===n?(correct?'pr-good':'pr-retry'):''}">
            <input type="radio" name="choice" value="${n}" ${answer===n?'checked':''} ${correct?'disabled':''}>
            <span lang="en">${esc(o)}</span></label>`).join('')}
        </div>
        <div class="pr-response" role="status">${feedback}</div>
        <div class="pr-row">${finished?`<a class="pr-primary" href="#${id}/speak">К говорению</a><button type="button" class="pr-link" data-reset>Пройти ещё раз</button>`:
          `<button type="button" class="pr-primary" data-confirm ${!correct&&(answer===null||marked)?'disabled':''}>${correct?'Следующий вопрос':'Проверить'}</button>`}</div>`;
      task.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>jump(+b.dataset.step));
      task.querySelectorAll('input').forEach(input=>input.onchange=()=>{
        state.answers[i]=Number(input.value);
        state.marked[i]=false;
        task.querySelector('.pr-response').replaceChildren();
        task.querySelector('.pr-retry')?.classList.remove('pr-retry');
        task.querySelector('[data-confirm]').disabled=false;
        save(id);
      });
      const confirm=task.querySelector('[data-confirm]');
      if(confirm)confirm.onclick=()=>{
        if(correct){jump(next);return}
        state.marked[i]=true;
        save(id);
        draw(i);
        const box=task.querySelector('.pr-feedback');
        box.tabIndex=-1;
        box.focus({preventScroll:true});
        box.scrollIntoView({block:'nearest'});
      };
      const reset=task.querySelector('[data-reset]');
      if(reset)reset.onclick=()=>{
        state.answers.fill(null);state.marked.fill(false);
        root.querySelector('details').open=false;
        const a=root.querySelector('audio');a.pause();a.currentTime=0;
        jump(0);
      };
      if(focus)task.querySelector('h2').focus();
    }
    function jump(i){state.listen=i;save(id);draw(i,true)}
    draw(state.listen);
    return disposePlayer;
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
          ${levels(id,'speak',i)}
          <h2 tabindex="-1">${i===0?'Опиши картинку':esc(card.title)}</h2>
          <p class="pr-instruction">${esc(card.prompt)}</p>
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
          const link=count(id,'listen')<3?['#'+id+'/listen','К аудированию']:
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
        steps.outerHTML=levels(id,'speak',i);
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
  window.ArtPractice={mount,unmount,progress};
  const pauseMedia=()=>document.querySelectorAll('#practice audio').forEach(a=>a.pause());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseMedia()});
  window.addEventListener('pagehide',unmount);
  window.addEventListener('pageshow',e=>{if(e.persisted)window.dispatchEvent(new Event('hashchange'))});
})();
