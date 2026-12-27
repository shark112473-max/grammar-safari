(() => {
'use strict';
if(!globalThis.document?.createElement||!globalThis.document?.body?.append||!globalThis.Element?.prototype.attachShadow)return;
if(window.SafariPlayer)return;
const endpoint='';
const animals=['Лис','Кит','Тигр','Рысь','Ворон','Сова','Волк','Ястреб','Дельфин','Ирбис'];
const marks=['🦊','🐋','🐯','🐾','🐦‍⬛','🦉','🐺','🦅','🐬','🐆'];
const validAlias=s=>typeof s==='string'&&animals.includes(s.split(' ')[0])&&/^[А-Яа-яё]+ [1-9]\d{0,3}$/.test(s);
const memory=new Map();
const key='safari.player.v1.';
function save(k,v){
 memory.set(k,v);
 try{localStorage.setItem(key+k,JSON.stringify(v))}catch{}
}
function load(k,fb){
 try{return JSON.parse(localStorage.getItem(key+k))??memory.get(k)??fb}catch{return memory.get(k)??fb}
}
function random(){
 const bytes=new Uint8Array(8);
 if(window.crypto?.getRandomValues)window.crypto.getRandomValues(bytes);
 else for(let i=0;i<8;i++)bytes[i]=Math.floor(Math.random()*256);
 return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
}
function nickname(){
 const n=parseInt(random().slice(0,10),16);
 return animals[n%animals.length]+' '+(1+Math.floor(n/animals.length)%9999)
}
function readAlias(){
 try{const id=sessionStorage.getItem(key+'profile');if(validAlias(id))return id}catch{}
 return load('alias')
}
function rememberAlias(){
 try{sessionStorage.setItem(key+'profile',alias)}catch{}
}
let alias=readAlias(),muted=!!load('muted',false),local=!!load('private',false);
if(!validAlias(alias)){alias=nickname();save('alias',alias)}
rememberAlias();
const online=()=>!!endpoint&&!local;
const titleOf=s=>String(s||'Grammar Safari').replace(/[\x00-\x1f\x7f\s]+/g,' ').trim().slice(0,100).trim()||'Grammar Safari';
const host=document.createElement('safari-player');
host.lang='ru';
const ui=host.attachShadow({mode:'open'});
const $=id=>ui.getElementById(id);
const icon=d=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
const horn='M3 9h4l5-4v14l-5-4H3z';
const speaker=icon(horn+' M16 9a4 4 0 010 6 M19 6a8 8 0 010 12');
ui.innerHTML=`
<style>
:host{all:initial;display:block;position:sticky;top:0;z-index:9;isolation:isolate;color-scheme:light;line-height:1.28;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px;color:#edfcff}
*{box-sizing:border-box}
[hidden]{display:none!important}
button,input,select{font:inherit;color:inherit}
button,select{cursor:pointer}
button{border:0;border-radius:13px;font-weight:720;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:7px 12px;color:#123046;background:#e8f1f6;line-height:1.2;touch-action:manipulation;white-space:nowrap}
button:active{transform:translateY(1px)}
button:hover{filter:brightness(.95)}
:focus-visible{outline:3px solid #ec8c10;outline-offset:1px}
.shell{background:linear-gradient(112deg,#12324b,#104156 67%,#0a3846);box-shadow:0 2px 6px #0002}
.bar{margin:auto;max-width:1180px;padding:7px clamp(6px,2vw,22px);display:flex;align-items:center;gap:7px}
button svg{flex:none}
#next,.go{background:#74efc4;color:#063b3d}
#prev,#speak,#slow,#mute,#profile{background:#ffffff18;color:#f5fdff;box-shadow:0 0 0 1px #ffffff20 inset}
#prev:hover,#speak:hover,#slow:hover,#mute:hover,#profile:hover{background:#ffffff2b}
#leaders{background:#ffdf80;color:#412d0f}
#mute{width:40px;padding:0}
#slow{min-width:40px;padding:6px 9px;font-size:13px;font-variant-numeric:tabular-nums}
#slow[aria-pressed=true]{background:#74efc4;color:#063b3d}
#speak[data-speaking=true]{box-shadow:0 0 0 2px #74efc4 inset}
#mute[aria-pressed=false]{background:#662f37}
#profile{margin-left:auto;max-width:230px}
#name,.label{min-width:0;overflow:hidden;text-overflow:ellipsis}
#mark{font-size:20px;line-height:1}
#note,#status{padding:0 8px 6px;font-size:12px;line-height:1.3;text-align:center;color:#d9ecee}
#status{color:#ffebae;font-weight:700;font-size:14px}
#note:empty,#status:empty{display:none}
dialog{border:0;border-radius:24px;padding:20px;background:#fcfdfc;color:#153245;box-shadow:0 24px 70px #001c3d55;width:min(470px,calc(100vw - 20px));max-height:88vh;max-height:88dvh;overflow:auto;overscroll-behavior:contain;margin:auto}
dialog::backdrop{background:#021e32a6;backdrop-filter:blur(3px)}
.head,.line{display:flex;align-items:center;justify-content:space-between;gap:8px}
h2{font-size:23px;margin:0;font-weight:800;letter-spacing:-.7px}
p{margin:12px 0;line-height:1.4}
#game{font-weight:730;font-size:17px;overflow-wrap:anywhere}
#close{padding:8px;width:40px;border-radius:50%}
.line>*{flex:1}
.line button[aria-pressed=true]{color:white;background:#136267}
small,#info{font-size:13px;line-height:1.45;color:#416175}
label{display:block;font-weight:700}
select,input[type=number]{background:white;width:100%;border:1.5px solid #a6c1cb;border-radius:11px;padding:10px 6px;margin-top:5px;font-size:16px}
#permission{display:flex;align-items:flex-start;gap:8px;margin:14px 0;font-weight:500;line-height:1.35}
input[type=checkbox]{flex-shrink:0;margin:0;width:19px;height:19px;accent-color:#14666d}
#preview{font-size:24px;font-weight:800;text-align:center;background:#e3faf0;border-radius:15px;margin:13px 0;padding:16px}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;font-size:14px}
th,td{padding:9px 5px;text-align:right;border-bottom:1px solid #d6e5ed;white-space:nowrap}
th{font-size:12px;color:#4a6779}
td:nth-child(2),th:nth-child(2){text-align:left}
tbody tr:nth-child(-n+3){font-weight:760}
td:first-child{color:#116263;text-align:center}
tbody tr:first-child td:first-child{background:#ffe5a0;border-radius:9px}
tr.me{background:#d7f8ec;color:#11565a}
#copyPart,#importPart{margin:15px 0;padding:13px 15px;border-radius:15px;background:#edf8f7}
#copyPart p,#importPart p{font-size:14px;line-height:1.35;margin:5px 0 9px}
#copyPart b{word-break:break-word}
#copyPart button{min-height:38px}
#shareNow{display:block;color:#093549;background:#a4f6dd;margin:auto;font-size:13px;padding:5px 13px;min-height:29px}
#shareBar{padding:0 6px 6px}
#paste,#manualCopy{display:block;font:inherit;width:100%;margin:9px 0;padding:9px;resize:vertical;border-radius:8px;color:#14384e;background:white;border:1px solid #37746e}
#importPart summary{font-weight:770;cursor:pointer}
#copyFeedback,#importFeedback{color:#17665a;overflow-wrap:anywhere}
#refresh{margin:12px auto 0;display:flex}
@media(max-width:850px){.bar{gap:5px}button{padding:7px 9px}#speak span,#leaders span{display:none}}
@media(max-width:640px){.label{display:none}.bar{gap:5px;padding:6px 7px}.bar button{padding:7px 9px;min-width:39px}#profile{min-width:0;gap:5px}#prev,#next{flex-grow:.14}#name{font-size:13px}}
@media(max-width:420px){dialog{padding:14px}table{font-size:12px}th,td{padding:9px 3px}.line button{padding:7px;font-size:13px}.bar{gap:4px;padding:5px}#mark{display:none}.bar button{padding:7px;min-width:38px}#profile{flex:1}#name{font-size:12px}#note,#status{font-size:11.5px}}
@media(max-width:640px){
 .bar{display:grid;grid-template-columns:40px 40px 40px minmax(0,1fr) 40px;gap:4px 6px}
 .bar button{height:auto;min-height:36px;font-size:13px}
 #prev,#next{grid-row:2;min-width:0;white-space:normal;line-height:1.13}
 #prev{grid-column:1/3}#next{grid-column:3/6}#slow{padding:3px;font-size:12px}
 .label{display:block;white-space:normal;overflow:visible}
 #profile{margin:0;max-width:none}#prev svg,#next svg{width:16px}
 #prev{padding:4px;gap:2px}#prev .label{font-size:12px}
 #status:not(:empty){padding:3px 8px 6px}
}
@media(max-height:440px){:host{position:relative}.bar{padding-block:3px}}
#speak[hidden],#slow[hidden]{display:none!important}
:host{font-family:var(--sf-font,system-ui)}
.shell{background:linear-gradient(115deg,#0d3338,#125550 73%,#0b3a43);box-shadow:0 2px 9px #0f393326}
#speak[data-speaking=true]{background:#90f4c9;color:#083e3a;box-shadow:0 0 0 2px #e0ff9870}
#next{background:#ffcf47;color:#282914;box-shadow:inset 0 -3px 0 #c88630}
#mute[aria-pressed=false]{background:#ffe5bd;color:#772b1d}
@media(max-width:640px){.bar:has(#speak[hidden]){grid-template-columns:40px 1fr 1fr 1fr 40px}.bar:has(#speak[hidden]) #profile{grid-column:2/5}}
</style>
<div class="shell">
<div class="bar" role="toolbar" aria-label="Управление игрой">
<button id="prev">${icon('M20 12H4 M11 5l-7 7 7 7')}<span class="label" id="back"></span></button>
<button id="next"><span class="label" id="ahead"></span>${icon('M4 12h16 M13 5l7 7-7 7')}</button>
<button id="speak" hidden title="Послушать · Alt + L" aria-label="Послушать по-английски" aria-keyshortcuts="Alt+L">${icon('M4 15v-4a8 8 0 0116 0v4 M4 13h4v7H6a2 2 0 01-2-2z M20 13h-4v7h2a2 2 0 002-2z')}<span>Слушать</span></button>
<button id="slow" hidden aria-keyshortcuts="Alt+Shift+L"></button>
<button id="mute" aria-keyshortcuts="Alt+M"></button>
<button id="profile" aria-haspopup="dialog"><span id="mark" aria-hidden="true"></span><span id="name"></span></button>
<button id="leaders" aria-haspopup="dialog" title="Таблица победителей" aria-label="Таблица победителей">${icon('M7 3h10v6a5 5 0 01-10 0z M7 5H3v2a5 5 0 005 5 M17 5h4v2a5 5 0 01-5 5 M12 14v6 M8 21h8')}<span>Победители</span></button>
</div>
<div id="status" role="status"></div><div id="shareBar" hidden><button type="button" id="shareNow">Результат учителю ↗</button></div><div id="note"></div>
</div>
<dialog id="dialog" aria-labelledby="heading">
<div class="head"><h2 id="heading"></h2><button id="close" aria-label="Закрыть">${icon('M6 6l12 12M6 18L18 6')}</button></div>
<section id="editor">
<p>Придумай игровой позывной. Настоящее имя указывать не нужно.</p>
<div id="preview"></div>
<form id="settings">
<div class="line"><label>Животное<select id="animal">${animals.map((a,i)=>'<option value="'+a+'">'+marks[i]+' '+a+'</option>').join('')}</select></label><label>Номер<input type="number" id="number" min="1" max="9999" step="1" inputmode="numeric" required></label></div>
<p><small>Выбери номер от 1 до 9999. Если у кого-то такое же имя и номер, в таблице останется лучший результат.</small></p>
<label id="permission"><input type="checkbox" id="share"><span>Участвовать в общем рейтинге. Игровое имя, баллы и время увидят другие игроки. Учитель сможет получить результат по почте.</span></label>
<div class="line"><button type="button" id="roll">🎲 Случайно</button><button type="submit" class="go">Сохранить</button></div>
</form>
</section>
<section id="board">
<p id="game"></p>
<div id="copyPart" hidden><b id="reportScore"></b>
<p>Скопируй результат и отправь учителю в чат. Можно открыть почту и указать адрес учителя.</p>
<div class="line"><button class="go" id="copyResult">Скопировать</button><button id="mailResult">Открыть почту</button></div>
<textarea id="manualCopy" aria-label="Текст результата" rows="4" readonly hidden></textarea>
<div role="status" id="copyFeedback"></div></div>
<div class="line" id="tabs"><button id="everyone">Общий</button><button id="device">На устройстве</button></div>
<p id="info" role="status"></p>
<table id="table"><thead><tr><th>№</th><th>Игрок</th><th>Баллы</th><th>Время</th></tr></thead><tbody id="rows"></tbody></table>
<button id="refresh">Обновить</button>
<details id="importPart"><summary>Учителю · собрать результаты</summary>
<p>Вставь один или несколько отчётов из чата. Добавятся только результаты этой игры с такими же настройками. Ручные записи сохраняются на этом устройстве. Проверь присланные баллы перед добавлением.</p>
<textarea rows="4" id="paste" maxlength="24000" aria-label="Результаты из чата" placeholder="Вставь отчёт целиком"></textarea>
<button id="addReports">Добавить в таблицу</button>
<div role="status" id="importFeedback"></div></details>
<p><small>До 50 лучших игроков. Сначала сравниваем долю верных ответов, затем баллы и скорость. У каждого игрока учитывается лучшая попытка.</small></p>
</section>
</dialog>`;
let current,ctx,feedbackTimer,viewSequence=0,all=false,utterance;
let slowMode=!!load('slowVoice',false),speechNotice,noticeTimer,voiceWatch;
const dialog=$('dialog');
const previousPadding=document.documentElement.style.scrollPaddingTop;
function measure(){
 if(host.isConnected)document.documentElement.style.scrollPaddingTop=(host.offsetHeight+8)+'px'
}
if(window.ResizeObserver)new ResizeObserver(measure).observe(host);
function labelled(id,text){
 $(id).title=text;$(id).setAttribute('aria-label',text)
}
function displayUser(){
 $('mark').textContent=marks[animals.indexOf(alias.split(' ')[0])];
 $('name').textContent=alias;
 labelled('profile','Сменить игровое имя · '+alias);
 $('mute').innerHTML=muted?icon(horn+' M16 9l6 6 M16 15l6-6'):speaker;
 $('mute').setAttribute('aria-pressed',String(!muted));
 labelled('mute',(muted?'Включить звук':'Выключить звук')+' · Alt + M');
 $('slow').textContent=slowMode?'0,8×':'1×';
 $('slow').setAttribute('aria-pressed',String(slowMode));
 labelled('slow',(slowMode?'Вернуть обычную скорость':'Слушать медленнее')+' · Alt + Shift + L');
 $('note').textContent=online()?'Игровое имя, баллы и время попадут в общий рейтинг и могут прийти учителю по почте.':endpoint?'Результаты только на этом устройстве.':''
}
function status(){
 clearTimeout(feedbackTimer);
 $('status').textContent=current?.message||''
}
function hint(text){
 clearTimeout(feedbackTimer);
 $('status').textContent=text;
 feedbackTimer=setTimeout(status,3400)
}
function clickSound(){
 if(muted)return;
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;
  ctx=ctx||new Audio();
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  const t=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type='sine';osc.frequency.setValueAtTime(740,t);osc.frequency.exponentialRampToValueAtTime(290,t+.052);
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.05,t+.005);gain.gain.exponentialRampToValueAtTime(.0001,t+.055);
  osc.connect(gain);gain.connect(ctx.destination);
  osc.onended=()=>{osc.disconnect();gain.disconnect()};
  osc.start(t);osc.stop(t+.06)
 }catch{}
}
document.addEventListener('click',e=>{
 const path=e.composedPath?.()||[];
 const pressed=path.find(el=>el.matches?.('button:not(:disabled),[role=button],a[href],input[type=checkbox],input[type=radio]'));
 if(!pressed)return;
 // Stop a previous task's recording before a local game changes its question.
 if(utterance&&pressed!==$('speak')&&pressed!==$('slow'))stop();
 if(pressed!==$('mute')&&pressed.id!=='mute'&&pressed.id!=='sound'&&e.isTrusted)clickSound()
},true);
function stop(){
 const u=utterance;utterance=null;
 if(u?.clip){
  const a=u.clip;a.onended=a.onerror=a.onplaying=null;
  try{a.pause()}catch{}
 }
 clearTimeout(voiceWatch);
 $('speak').setAttribute('data-speaking','false');
 try{const synth=window.speechSynthesis;if(u||synth?.speaking||synth?.pending)synth?.cancel()}catch{}
}
function dismissNotice(){
 clearTimeout(noticeTimer);speechNotice?.remove();speechNotice=null
}
function voiceHint(message,replay){
 // A dictionary can be open before a game starts or inside a modal over the toolbar.
 const modal=document.querySelector?.('dialog[open]');
 if(host.isConnected&&!modal)return hint(message);
 dismissNotice();
 const node=document.createElement(replay?'button':'div');
 speechNotice=node;
 node.textContent=message;
 node.style.cssText='position:fixed;bottom:1rem;left:50%;transform:translateX(-50%);z-index:2147483640;padding:12px 18px;font:600 15px/1.35 system-ui;color:#fff;border:0;border-radius:16px;background:#133e56;box-shadow:0 5px 24px #132f5144;max-width:min(90vw,540px);width:max-content;white-space:normal;text-align:center';
 if(replay){
  node.type='button';node.style.cursor='pointer';
  node.onclick=e=>{e.preventDefault();e.stopPropagation();dismissNotice();setMuted(false);replay()}
 }else node.setAttribute('role','status');
 (modal||document.body).append(node);
 noticeTimer=setTimeout(dismissNotice,5400)
}
function setMuted(next){
 const changed=muted!==!!next;
 muted=!!next;save('muted',muted);
 dismissNotice();if(muted)stop();else if(changed)clickSound();
 displayUser();status();
 if(changed)window.dispatchEvent(new Event('safari-sound-change'))
}
function say(text,slow=false,nativeOnly=false){
 if(!text)return;
 const t=String(text).replace(/_+|▢+|□+/g,' blank ').replace(/\s+/g,' ').trim().slice(0,1200);
 if(!t)return;
 if(muted){
  const toolbar=host.isConnected&&!document.querySelector?.('dialog[open]');
  return voiceHint(toolbar?'Звук выключен. Нажми на динамик или Alt + M.':'Звук выключен. Включить и послушать',()=>say(t,slow))
 }
 dismissNotice();
 const unavailable=()=>voiceHint('Не удалось запустить английский голос. Проверь озвучку браузера или попроси учителя прочитать фразу.');
 // Start a packaged audio clip on this very click. No fetch or voice discovery first.
 const key=t.toLowerCase().replace(/[.,?!…]+$/,'').trim();
 const take=window.SafariClips?.[key];
 if(!nativeOnly&&typeof take==='string'&&typeof window.Audio==='function'){
  stop();
  try{
   const a=new window.Audio(),u=utterance={text:t,clip:a};
   const failed=()=>{if(utterance!==u)return;stop();say(t,slow,true)};
   a.onended=()=>{if(utterance===u)stop()};
   a.onerror=failed;
   a.onplaying=()=>{if(utterance===u){clearTimeout(voiceWatch);$('speak').setAttribute('data-speaking','true')}};
   a.src='data:audio/mpeg;base64,'+take;
   a.playbackRate=(slow||slowMode)?0.8:1;
   voiceWatch=setTimeout(()=>{if(utterance===u&&!(a.currentTime>0))failed()},2500);
   a.play()?.catch(failed);
   return
  }catch{stop()}
 }
 try{
  const s=window.speechSynthesis;
  if(!s||!window.SpeechSynthesisUtterance)return unavailable();
  stop();
  if(s.paused)s.resume?.();
  const u=new SpeechSynthesisUtterance(t);
  const voices=s.getVoices?.()||[],english=voices.filter(v=>/^en(?:[-_]|$)/i.test(v.lang));
  const british=v=>/^en[-_]GB(?:[-_]|$)/i.test(v.lang);
  const v=english.find(v=>v.localService&&british(v))||english.find(v=>v.localService)||english.find(british)||english[0];
  u.lang=v?.lang?.replace(/_/g,'-')||'en-GB';u.rate=(slow||slowMode) ? .68 : .85;
  if(v)u.voice=v;
  utterance=u;
  u.onstart=()=>{if(utterance===u){clearTimeout(voiceWatch);$('speak').setAttribute('data-speaking','true')}};
  const release=()=>{if(utterance!==u)return false;clearTimeout(voiceWatch);utterance=null;$('speak').setAttribute('data-speaking','false');return true};
  u.onend=release;
  u.onerror=e=>{if(release()&&!['interrupted','canceled','cancelled'].includes(e.error))unavailable()};
  voiceWatch=setTimeout(()=>{if(utterance===u&&!s.speaking){stop();unavailable()}},5000);
  s.speak(u)
 }catch{stop();unavailable()}
}
function autoQuestion(){
 const el=document.querySelector('#task [data-voice], .vPlay [data-say], [data-question] [data-voice], .challenge [data-voice]');
 if(el)return el.dataset.voice||el.dataset.say;
 const q=document.querySelector('#task [lang=en], .vPlay [lang=en], .question, .prompt, [data-question], main [lang=en]');
 return q?.textContent?.replace(/[^a-zA-Z0-9_’'.,!? -]/g,' ').trim()
}
// No command, stale answer, or unrelated fallback in place of a listening task.
const commands=/^(?:round complete|self check|good job|choose a (?:card|lane|square)|spin the wheel|find the matching card|turn over a card|try to remember the word|build the sentence|choose a word|select a card|choose a pair|find a pair|well done)[. !]*$/i;
function voiceTarget(){
 if(!current||current.done)return '';
 try{
  const read=current.options?.read;
  const line=typeof read==='function'?read():read??autoQuestion();
  const t=typeof line==='string'?line.trim():'';
  return /[a-z]/i.test(t)&&!commands.test(t)?t:''
 }catch{return ''}
}
function syncVoice(){
 const hide=!voiceTarget();
 if($('speak').hidden!==hide){
  $('speak').hidden=$('slow').hidden=hide;
  if(host.isConnected)measure()
 }
}
function readCurrent(){
 const t=voiceTarget();
 if(t)say(t);else syncVoice()
}
if(typeof MutationObserver!=='undefined'){
 const observer=new MutationObserver(()=>{if(current&&host.isConnected)syncVoice()});
 observer.observe(document.body||document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-say','data-voice','aria-selected','data-word','hidden','aria-pressed']})
}
$('speak').onclick=readCurrent;
$('mute').onclick=()=>setMuted(!muted);
$('slow').onclick=()=>{
 slowMode=!slowMode;save('slowVoice',slowMode);displayUser();
 const t=utterance?.text;
 if(!t)hint(slowMode?'Медленнее · нажми Слушать.':'Обычная скорость · нажми Слушать.');
 else say(t)
};
window.addEventListener('pagehide',()=>{dismissNotice();stop()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){dismissNotice();stop()}});
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.isComposing||e.repeat||dialog.open||document.querySelector?.('dialog[open]'))return;
 if(e.key==='Escape'){if(utterance)stop();dismissNotice();return}
 if(!host.isConnected||!e.altKey||e.ctrlKey||e.metaKey||!['KeyL','KeyM'].includes(e.code))return;
 if((e.composedPath?.()||[e.target]).some(a=>a?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/i.test(a?.tagName)))return;
 if(e.shiftKey&&e.code==='KeyM'||e.code==='KeyL'&&!voiceTarget())return;
 e.preventDefault();e.stopPropagation();
 if(e.code==='KeyM')setMuted(!muted);
 else if(e.shiftKey)$('slow').onclick();
 else readCurrent()
},true);
function move(direction){
 const act=current?.options[direction];
 stop();
 if(typeof act==='function')return act();
 const next=direction==='next';
 const button=document.querySelector(next?'#task [data-action=next]:not(:disabled), .navlinks a:last-child, button[data-next]:not(:disabled)':' .navlinks a:first-child, button[data-prev]:not(:disabled)');
 if(button)return button.click();
 hint('Сначала выполни задание.')
}
$('prev').onclick=()=>move('prev');
$('next').onclick=()=>move('next');
function open(edit){
 $('heading').textContent=edit?'Игровое имя':'Победители';
 $('editor').hidden=!edit;$('board').hidden=edit;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0
}
function preview(){
 const n=Number($('number').value);
 const a=$('animal').value;
 $('preview').textContent=marks[animals.indexOf(a)]+' '+a+' '+(Number.isInteger(n)&&n>=1&&n<=9999?n:'…')
}
function setAlias(s){
 const [a,n]=s.split(' ');
 $('animal').value=a;$('number').value=n;preview()
}
$('profile').onclick=()=>{
 setAlias(alias);
 $('permission').hidden=!endpoint;$('share').checked=online();open(true)
};
$('roll').onclick=()=>setAlias(nickname());
$('animal').onchange=preview;$('number').oninput=preview;
$('settings').onsubmit=e=>{
 e.preventDefault();
 const name=$('animal').value+' '+Number($('number').value);
 if(!validAlias(name))return;
 const changed=name!==alias, before=current;
 if(changed&&before&&!before.done&&!before.options?.canSwitchProfile&&!location.pathname.includes('/course/')){
  if(!confirm('Сменить игрока и открыть задание сначала? Незавершённая попытка может быть потеряна.'))return
 }
 alias=name;rememberAlias();local=!!endpoint&&!$('share').checked;
 save('alias',alias);save('private',local);displayUser();dialog.close();
 if(changed){
  stop();
  window.dispatchEvent(new Event('safari-profile-change'));
  if(current&&before===current){
   if(current.done){
    current.result=null;current.message='';$('shareBar').hidden=true
   }else if(!before.options?.canSwitchProfile){
    location.reload();return
   }
  }
 }
 hint(current?.done?'Имя для следующей игры · '+alias:'Ты играешь как '+alias)
};
$('close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>viewSequence++);
for(const type of ['keydown','keyup','click','pointerdown','pointerup'])ui.addEventListener(type,e=>e.stopPropagation());
const int=n=>Number.isInteger(n)&&n>=0&&n<=100000;
const validRow=r=>r&&validAlias(r.alias)&&[r.score,r.max,r.seconds].every(int)&&(!r.max||r.score<=r.max);
const rowsOf=rs=>Array.isArray(rs)?rs.filter(validRow).slice(0,50):[];
const getList=g=>rowsOf(load('scores.'+g,[]));
const compare=(a,b)=>b.score/(b.max||1)-a.score/(a.max||1)||b.score-a.score||a.seconds-b.seconds;
const scoreText=r=>r.score+(r.max?'/'+r.max:'');
const timeText=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
function addLocal(game,row){
 const rows=getList(game),old=rows.find(x=>x.alias===row.alias);
 if(old&&compare(row,old)<0)rows.splice(rows.indexOf(old),1);
 if(!old||compare(row,old)<0)rows.push(row);
 rows.sort(compare);
 save('scores.'+game,rows.slice(0,50));
 return rows.findIndex(x=>x.alias===row.alias)+1||51
}
async function request(game,body){
 const ctrl=new AbortController();
 const timeout=setTimeout(()=>ctrl.abort(),16000);
 try{
  const url=body?endpoint:endpoint+'?game='+encodeURIComponent(game);
  const post=body?{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body),keepalive:true}:{cache:'no-store'};
  const res=await fetch(url,{...post,credentials:'omit',referrerPolicy:'no-referrer',redirect:'follow',signal:ctrl.signal});
  if(!res.ok)throw Error('no response');
  const data=await res.json();
  if(!data.ok||!Array.isArray(data.rows))throw Error('invalid response');
  return data
 }finally{clearTimeout(timeout)}
}
function getReport(){
 if(!current)return null;
 const x=current.result||!current.options?.viewOnly&&load('report.'+current.game+'.'+alias,null);
 if(!x||!validRow(x)||(!current.result&&x.alias!==alias))return null;
 const text=x.alias+' · '+scoreText(x)+' · '+timeText(x.seconds);
 const rank=getList(current.game).findIndex(z=>z.alias===x.alias)+1;
 const best=getList(current.game)[rank-1];
 const top=best?'Рекорд на устройстве · '+scoreText(best)+' за '+timeText(best.seconds)+' · '+rank+' место':'За пределами 50 мест';
 const message=['🎯 '+current.game,text,top,'[Safari] '+JSON.stringify([current.game,x.alias,x.score,x.max,x.seconds])].join('\n');
 return {text,message}
}
function setReport(){
 const r=getReport();
 $('copyPart').hidden=!r;
 $('reportScore').textContent=r?.text||'';
 $('manualCopy').hidden=true;$('copyFeedback').textContent='';
 $('importPart').hidden=all;
}
function importReports(text,game){
 let accepted=0,other=0,invalid=0;
 const matches=String(text).slice(0,24000).split('[Safari] ').slice(1,101);
 for(let line of matches){
  try{
   const data=JSON.parse(line.split(/\r?\n/)[0].trim());
   if(!Array.isArray(data)||data.length!==5)throw 0;
   const [label,alias,score,max,seconds]=data,row={alias,score,max,seconds};
   if(!validRow(row)||seconds<1)throw 0;
   if(label!==game){other++;continue}
   addLocal(game,row);accepted++
  }catch{invalid++}
 }
 return {accepted,other,invalid}
}
$('copyResult').onclick=async()=>{
 const r=getReport();if(!r)return;
 try{await navigator.clipboard.writeText(r.message);$('copyFeedback').textContent='Готово! Вставь в сообщение учителю.'}
 catch{$('manualCopy').value=r.message;$('manualCopy').hidden=false;$('manualCopy').select();$('copyFeedback').textContent='Скопируй выделенный текст.'}
};
$('mailResult').onclick=()=>{
 const r=getReport();if(!r)return;
 location.href='mailto:?subject='+encodeURIComponent('Результат · '+current.game)+'&body='+encodeURIComponent(r.message);
 $('copyFeedback').textContent='Укажи адрес учителя и отправь письмо. Если почта не открылась, скопируй результат.'
};
$('addReports').onclick=()=>{
 const t=$('paste').value;
 const {accepted,other,invalid}=importReports(t,current.game);
 if(accepted){drawRows(getList(current.game),'На этом устройстве');if(!invalid&&!other)$('paste').value=''}
 $('importFeedback').textContent=accepted+other+invalid?'Принято отчётов · '+accepted+(other?' · Для другой игры или настроек · '+other:'')+(invalid?' · Повреждено · '+invalid:''):'Вставь весь отчёт, включая последнюю строку с [Safari].';
};
$('shareNow').onclick=()=>{open(false);leaderboard(false)};
function drawRows(list,place){
 $('rows').replaceChildren();$('table').hidden=!list.length;
 $('info').textContent=place+(list.length?' · Участников в таблице '+list.length:'. Пока нет результатов.');
 list.forEach((row,i)=>{
  const tr=document.createElement('tr');
  if(row.alias===alias)tr.className='me';
  for(const text of [i+1,row.alias,scoreText(row),timeText(row.seconds)]){
   const td=document.createElement('td');td.textContent=text;tr.append(td)
  }
  $('rows').append(tr)
 })
}
async function leaderboard(remote){
 const ticket=++viewSequence,g=current.game;
 all=remote&&online();
 $('game').textContent=g;setReport();
 $('tabs').hidden=!online();
 $('refresh').hidden=!online();
 $('everyone').setAttribute('aria-pressed',String(all));
 $('device').setAttribute('aria-pressed',String(!all));
 if(!all)return drawRows(getList(g),'На этом устройстве');
 $('table').hidden=true;$('info').textContent='Загружаем общий рейтинг…';
 try{
  const data=await request(g);
  if(ticket===viewSequence)drawRows(rowsOf(data.rows),'Общий рейтинг')
 }catch{
  if(ticket===viewSequence)drawRows(getList(g),'Нет связи. Показаны результаты с этого устройства')
 }
}
$('everyone').onclick=()=>leaderboard(true);
$('device').onclick=()=>leaderboard(false);
$('refresh').onclick=()=>leaderboard(all);
$('leaders').onclick=()=>{open(false);leaderboard(true)};
function start(title,options={}){
 const game=titleOf(title);
 dismissNotice();
 if(dialog.open)dialog.close();
 stop();
 if(!host.isConnected)document.body.prepend(host);
 $('shareBar').hidden=true;$('importFeedback').textContent='';$('paste').value='';$('importPart').open=false;
 current={game,alias,options:options||{},start:Date.now(),run:random(),done:false,message:''};
 for(const [id,label,span] of [['prev',options?.prevLabel||'Назад','back'],['next',options?.nextLabel||'Дальше','ahead']]){
  $(span).textContent=label;labelled(id,label)
 }
 if(options?.viewOnly){
  current.done=true;
  const row=load('report.'+game+'.'+alias,null);
  if(row&&validRow(row)&&row.alias===alias&&row.score===options.viewOnly.score&&row.max===options.viewOnly.max){
   current.result=row;current.message=alias+' · '+scoreText(row)+' · Разбор';$('shareBar').hidden=false
  }
 }
 displayUser();status();syncVoice();measure()
}
function setNav({prevLabel,nextLabel}={}){
 if(!current)return;
 for(const [id,label,span] of [['prev',prevLabel,'back'],['next',nextLabel,'ahead']]){
  if(typeof label!=='string'||!label.trim()||$(span).textContent===label)continue;
  $(span).textContent=label;labelled(id,label)
 }
 syncVoice();measure()
}
function finish(title,score,max=0,activeSeconds=null){
 const game=titleOf(title);
 if(!current)start(game);
 const run=current;
 if(run.game!==game||run.done||!int(score)||!int(max)||(max&&score>max))return;
 run.done=true;syncVoice();
 const elapsed=Math.max(0,Date.now()-run.start);
 const alias=run.alias;
 const duration=Number.isInteger(activeSeconds)&&activeSeconds>=0?activeSeconds:Math.round(elapsed/1000);
 const row={alias,score,max,seconds:Math.min(100000,Math.max(1,duration))};
 run.result=row;save('report.'+game+'.'+alias,row);$('shareBar').hidden=false;
 const show=(rank,label)=>{
  const best=getList(game).find(x=>x.alias===row.alias),different=best&&compare(best,row)<0;
  const place=rank>50?'вне первых 50':rank+' место';
  const record=rank>50?place:different?'Рекорд '+scoreText(best)+' за '+timeText(best.seconds)+' · '+place:place;
  run.message=row.alias+' · Сейчас '+scoreText(row)+' за '+timeText(row.seconds)+' · '+record+' · '+label;
  if(current===run){status();measure()}
 };
 // A restored completed stage can render its finish screen immediately on entry.
 const last=load('last.'+game,{}),signature=[alias,score,max].join('|');
 if(elapsed<900&&last?.signature===signature){
  const rank=getList(game).findIndex(r=>r.alias===alias)+1;
  show(rank||51,'на устройстве');return
 }
 const rank=addLocal(game,row);
 save('last.'+game,{signature});
 const send=online();
 show(rank,send?'на устройстве · Отправляем…':'на устройстве');
 if(dialog.open&&!$('board').hidden&&!all)leaderboard(false);
 if(!send)return;
 return request(game,{game,...row,run:run.run}).then(data=>{
  if(!int(data.rank)||!data.rank||data.rank>51)throw Error('rank');
  show(data.rank,data.mailed===true?'в общем рейтинге · Письмо учителю отправлено':'в общем рейтинге · Без письма');
  if(current===run&&dialog.open&&!$('board').hidden&&all){
   viewSequence++;drawRows(rowsOf(data.rows),'Общий рейтинг')
  }
 }).catch(()=>show(rank,'на устройстве · Отправка не подтверждена'))
}
function hide(){
 if(dialog.open)dialog.close();
 current=null;stop();dismissNotice();clearTimeout(feedbackTimer);host.remove();
 document.documentElement.style.scrollPaddingTop=previousPadding
}
window.SafariPlayer={start,finish,say,stop,isPlaying:()=>!!utterance,isMuted:()=>muted,setMuted,hide,setNav,profileKey:()=>alias,hint}
})();
