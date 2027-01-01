'use strict';
const $=selector=>document.querySelector(selector);
const $$=selector=>[...document.querySelectorAll(selector)];
const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const games=[
  {
    key:'seven-stars-below',legacy:'guihang',title:'Seven Stars Below',zh:'七星',de:'Sieben Sterne in der Tiefe',kind:'Open-world adventure',scene:'tomb',icon:'play',action:'Watch gameplay',time:'1:23',
    alt:'An expedition beneath the bronze star dial',
    lead:'Follow a mountain trail into a buried world where seven coffins mirror the stars above a gate.',
    heading:'A constellation under the mountain',
    text:[
      'I wanted the player to look up before looking for a key. The bronze chart above the gate maps the seven coffins on the floor. Moving between the two views turns the room itself into the puzzle.',
      'I designed the open world around 32 regions and 51 routes. I directed AI coding agents to check the routes with Python. In Unity, I reviewed each fixed camera angle and adjusted the lighting so players could spot the exits.'
    ],
    meta:['Unity / C#','Blender','World design'],
    shots:[["tomb", "The seven coffins and the bronze star dial"], ["bell", "The expedition beneath the bronze bell"], ["cranes", "Two bronze cranes guard the offering table"]]
  },
  {
    key:'neon',title:'NEON DRIFT',kind:'Isometric action roguelite',scene:'station',icon:'windows',action:'Download demo',
    alt:'The Drain King and a lone player exchanging fire at Pump Station 4',
    lead:'Shoot your way through the flooded district. When the mech opens the sluices, turn the water against it.',
    heading:'Fighting with the room',
    text:[
      'I designed the first chapter around a change of distance. Gunfire keeps a crowd back, but melee kills restore ammo. Every empty magazine gives the player a reason to close in.',
      'At Pump Station 4, the floor floods during the boss fight. I placed the transformer away from the safest firing position. Hacking it at the right moment lets players electrify the water under the Drain King.'
    ],
    meta:['Unity / C#','Combat design','Windows x64'],
    shots:[["station", "A firefight with the Drain King at Pump Station 4"]]
  },
  {
    key:'behind-the-falls',legacy:'tunshuiting',title:'Behind the Falls',zh:'飞瀑',de:'Hinter dem Wasserfall',kind:'Puzzle platformer',scene:'buddha',icon:'gamepad',action:'Play in browser',
    alt:'A reclining stone Buddha below a waterfall in the forest',
    lead:'Trace the flow of water through a mountain ruin. A turn of the wheel reveals a path behind the falls.',
    heading:'A waterfall becomes a doorway',
    text:[
      'I designed a side-scrolling ruin with 100 rooms for three explorers. I drew attention to interactive objects with warm bronze against the cooler stone and water.',
      'At the western falls, the wheel changes the flow from a carved mask. The player can see the new ledge from the controls, then walk straight into the space the water occupied.'
    ],
    meta:['JavaScript','Canvas','Puzzle design'],
    shots:[["buddha", "The reclining Buddha and the distant falls"], ["falls", "The diversion wheel beneath the bronze mask"]]
  }
];
const modal=$('#modal'), panel=$('#panel'), trigger=$('#mainAction');
let current=0, slide=0, controller, activeUrl;
function textOf(selector,value){$(selector).textContent=value}
function photo(index) {
  slide=index;
  const shots=games[current].shots, [name,desc]=shots[slide];
  $('#frame').src='media/'+name+'.webp?v=125'; $('#frame').alt=games[current].title+' — '+desc;
  textOf('#caption',desc);textOf('#galleryDots',(slide+1)+' / '+shots.length);
  $$('#strip button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  if(modal.open && modal.dataset.view==='photo'){
    $('#panel .zoom').src=$('#frame').src;$('#panel .zoom').alt=games[current].title+' — '+desc;
    textOf('#modalTitle',desc);
  }
}
function select(index){
  current=index;
  const g=games[index];document.body.dataset.current=g.key;
  $$('.tiles button').forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
  $('#scene').src='media/'+g.scene+'.webp?v=125';$('#scene').alt=g.alt+' in '+g.title;
  textOf('#tagline',g.kind);textOf('#gameTitle',g.title);textOf('#lead',g.lead);
  trigger.innerHTML=svg(g.icon)+g.action+(g.time?'<span class="time">'+g.time+'</span>':'');
  $('#story').innerHTML='<p class="eyebrow">'+g.title+' / Design notes</p>'+(g.zh?'<div class="otherNames"><span lang="zh-Hans">'+g.zh+'</span><span aria-hidden="true"> / </span><span lang="de">'+g.de+'</span></div>':'')+'<h2>'+g.heading+'</h2>'+g.text.map(t=>'<p>'+t+'</p>').join('')+'<div class="metaRow">'+g.meta.map(t=>'<span>'+t+'</span>').join('')+'</div><button class="primary">'+svg(g.icon)+g.action+'</button>';
  const watch=$('#neonWatch');
  watch.hidden=g.key!=='neon';
  $('#story button').onclick=action;
  if(!watch.hidden){
    const row=document.createElement('div'), replay=watch.cloneNode(true);
    row.className='actions neonActions';
    replay.removeAttribute('id');
    replay.onclick=()=>showReel('neon');
    row.append($('#story button'),replay);
    $('#story').append(row);
  }
  $('#strip').replaceChildren();
  $('#strip').style.display=g.shots.length>1?'':'none';
  $('#galleryDots').hidden=g.shots.length<2;
  g.shots.forEach(([name,desc],i)=>{
    const b=document.createElement('button');b.setAttribute('aria-label',desc);
    b.innerHTML='<img loading="lazy" src="media/'+name+'.webp?v=125" alt="">';b.onclick=()=>photo(i);
    $('#strip').append(b);
  });
  photo(0);
}
function topScroll(){window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function readHash(){
  const key=location.hash.slice(1).toLowerCase(), index=games.findIndex(g=>g.key===key||g.legacy===key);
  if(index>=0){if(games[index].legacy===key)history.replaceState(null,'','#'+games[index].key);select(index);topScroll()}
  else if(key==='home'||!key){select(0);topScroll()}
}
function menu(open){
  $('header').classList.toggle('open',open);$('#menuButton').setAttribute('aria-expanded',String(open));
  $('#menuButton').innerHTML=svg(open?'close':'menu');
}
$('#menuButton').onclick=()=>menu(!$('header').classList.contains('open'));
document.addEventListener('click',e=>{if($('header').classList.contains('open')&&!e.composedPath().includes($('#menuButton'))) menu(false)});
$$('.tiles button').forEach((b,i)=>b.onclick=()=>{
  history.pushState(null,'','#'+games[i].key);
  select(i);trigger.focus({preventScroll:true});topScroll();
});
window.addEventListener('hashchange',readHash);
select(0);if(location.hash) readHash();
function openPanel(type,title,contents){
  modal.dataset.view=type;textOf('#modalTitle',title);
  panel.innerHTML=contents;$('#full').hidden=type!=='play';
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function closePanel(){modal.close()}
$('#exit').onclick=closePanel;
modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()
});
modal.addEventListener('close',()=>{
  controller?.abort();controller=null;
  panel.querySelector('video')?.pause();panel.replaceChildren();
  const url=activeUrl;activeUrl=null;
  if(url)setTimeout(()=>URL.revokeObjectURL(url),60000);
});
function changePhoto(delta){const n=games[current].shots.length; photo((slide+delta+n)%n)}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false);
  if(modal.open&&modal.dataset.view==='photo'){
    if(e.key==='ArrowRight')changePhoto(1);
    if(e.key==='ArrowLeft')changePhoto(-1);
  }
});
$('#viewer').onclick=()=>{
  openPanel('photo',$('#caption').textContent,'<img class="zoom" alt=""><div class="toolbar"><button>Previous</button><button>Next</button></div>');
  photo(slide);
  if(games[current].shots.length===1){$('#panel .toolbar').style.display='none';return}
  $('#panel button:first-child').onclick=()=>changePhoto(-1);
  $('#panel button:last-child').onclick=()=>changePhoto(1);
};
const reels={
  seven:{
    title:'Seven Stars Below',poster:'tomb',url:'media/guihang.mp4?v=121',
    filename:'Seven-Stars-Below-Gameplay-720p.mp4',
    chapters:[['Mountain pass',0],['East Well',17.4],['Seven coffins',40.4],['Serpent',60.4],['Return',69.4]],
    note:'In-engine footage from several development builds, captured with scripted inputs. English notes are embedded in the video.'
  },
  neon:{
    title:'NEON DRIFT',poster:'station',url:'media/neon-drift-1.0.3.mp4',
    filename:'NEON-DRIFT-1.0.3-Gameplay-720p.mp4',
    chapters:[['Street fight',0],['Protocol',15.35],['Pump station',22.12],['Flood & shock',30.7]],
    note:'Watch the sluices open. Hacking the transformer sends a shock through the water. Captured in one 1.0.3 playtest with scripted inputs. No audio.'
  }
};
const reelUrls=new Map();
$('#neonWatch').onclick=()=>showReel('neon');
async function showReel(key='seven'){
  const {title,poster,url,filename,chapters,note}=reels[key];
  openPanel('video',title+' · Gameplay reel',
    '<div class="cinema"><video playsinline poster="media/'+poster+'.webp?v=125" aria-label="'+title+' gameplay"></video>'+
    '<div class="loadFilm"><span role="status">Loading gameplay…</span><progress aria-label="Gameplay loading"></progress></div></div>'+
    '<div class="toolbar" role="group" aria-label="Video chapters">'+chapters.map(([name])=>'<button>'+name+'</button>').join('')+
    '<a href="'+url+'" download="'+filename+'">Save MP4</a></div><p class="explain">'+note+'</p>');
  const v=panel.querySelector('video'), buttons=$$('#panel button'), load=$('#panel .loadFilm'), meter=load.querySelector('progress');
  const label=load.querySelector('span');
  let chosen=0;
  function mark(i){ buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j))) }
  function play(){v.currentTime=chapters[chosen][1];v.play().catch(()=>{})}
  mark(0);
  buttons.forEach((b,i)=>b.onclick=()=>{
    chosen=i;mark(i);
    if(v.readyState>=1)play();
    else label.textContent='Loading '+chapters[i][0]+'…';
  });
  controller=new AbortController();
  const signal=controller.signal;
  try{
    // This host returns a whole file to byte-range requests. A local media URL makes every chapter seekable.
    if(!reelUrls.has(key)){
      const response=await fetch(url,{signal});
      if(!response.ok)throw Error('Missing reel');
      const reader=response.body.getReader(), chunks=[];
      const total=Number(response.headers.get('Content-Length'));
      let done=0;
      if(total>0){meter.max=total;meter.value=0}
      for(;;){
        const {value,done:end}=await reader.read();
        if(end)break;
        chunks.push(value);done+=value.byteLength;
        if(total>0)meter.value=done;
      }
      if(signal.aborted)return;
      if(total>0&&done!==total)throw Error('Incomplete file');
      reelUrls.set(key,URL.createObjectURL(new Blob(chunks,{type:'video/mp4'})));
    }
    const reelUrl=reelUrls.get(key);
    if(key==='neon')v.muted=true;
    v.onloadedmetadata=()=>{
      if(signal.aborted)return;
      v.controls=true;load.hidden=true;play();
      v.ontimeupdate=()=>{let index=0;for(let i=1;i<chapters.length;i++)if(v.currentTime>=chapters[i][1])index=i;mark(index)};
    };
    v.onerror=()=>{load.hidden=false;meter.hidden=true;label.textContent='Try Save MP4 to watch the reel on your device.'};
    $('#panel .toolbar a').href=reelUrl;
    v.src=reelUrl;
  }catch(e){
    if(signal.aborted)return;
    meter.hidden=true;label.textContent='Could not load the video. Try Save MP4 or reopen the reel.';
  }
}
async function bundle(key,signal){
  const read=async file=>{
    const r=await fetch('play/'+file+(key==='falls'?'?v=133':'?v=135'),{signal});
    if(!r.ok)throw Error(file+' returned HTTP '+r.status);return r;
  };
  const manifest=await(await read(key+'.json')).json();
  const bytes=new Uint8Array(manifest.bytes);
  const meter=panel.querySelector('progress'),out=panel.querySelector('output');
  const labels=key==='falls'?fallsWords[fallsLang()]:null;
  meter.max=manifest.bytes;
  let next=0,done=0;
  async function worker(){
    while(next<manifest.parts.length){
      const i=next++;
      const part=manifest.parts[i];
      if(!/^(neon|falls)-[0-9]+\.bin$/.test(part))throw Error('Invalid filename');
      let offset=i*12*1024*1024;
      const r=await read(part);const reader=r.body.getReader();
      for(;;){
        const {done:end,value}=await reader.read();
        if(end)break;
        bytes.set(value,offset);offset+=value.byteLength;done+=value.byteLength;meter.value=done;
        const mb=(done/1e6).toFixed(1),total=(manifest.bytes/1e6).toFixed(1);
        out.textContent=labels?labels.loading+' '+mb+' / '+total+' MB':'Loading '+mb+' of '+total+' MB';
      }
      if(offset!==Math.min((i+1)*12*1024*1024,manifest.bytes))throw Error(part+' returned an incomplete response ('+offset+' cumulative bytes)');
    }
  }
  await Promise.all([worker(),worker(),worker()]);
  if(done!==manifest.bytes)throw Error('Wrong file size');
  if(crypto.subtle){
    out.textContent=labels?labels.verifying:'Verifying download…';
    const hash=await crypto.subtle.digest('SHA-256',bytes);
    if(Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')!==manifest.sha256)throw Error(key+' failed SHA-256 integrity verification');
  }
  return bytes;
}
let playable,gameTimer,gameListener;
const directGame='play/direct/index.html?v=133';
function endGameWatch(){
  clearTimeout(gameTimer);
  if(gameListener)window.removeEventListener('message',gameListener);
  gameListener=null;
}
modal.addEventListener('close',endGameWatch);
function demoFallback(err,step){
  endGameWatch();
  console.error('[Behind the Falls] '+step,err);
  if(!modal.open)return;
  if(playable!==directGame){
    if(playable?.startsWith('blob:')) URL.revokeObjectURL(playable);
    playable=directGame;
    browserGame(windowStage);
    return;
  }
  playable=null;
  resetFallsLabels();
  openPanel('preview','Behind the Falls · Gameplay preview','<img class="demoStill" src="media/falls.webp?v=125" alt="Behind the Falls, the water wheel and the bronze mask"><p class="explain" role="alert">The interactive demo couldn’t start. This is the West Falls puzzle in the game. Turn the wheel to reveal the ledge.</p><div class="toolbar"><button id="stillToggle">Show the hidden ledge</button><button id="again">Try again</button></div>');
  const still=$('.demoStill');
  $('#stillToggle').onclick=()=>{
    const reveal=still.src.includes('falls.webp');
    still.src=reveal?'media/ledge.webp':'media/falls.webp?v=125';
    still.alt=reveal?'The exposed ledge after the water is diverted':'Water pouring from the bronze mask';
    $('#stillToggle').textContent=reveal?'Show the waterfall':'Show the hidden ledge';
  };
  $('#again').onclick=()=>startDemo(false);
}
let windowStage=0;
const fallsStages=['westfalls','mistwalk','sluice','bough','spring'];
const fallsWords={
  en:{
    scenes:['West Falls','Mist Walk','Sluice','The Trunk','Root Hall'],
    title:'Behind the Falls · Browser demo',
    turn:'Rotate your phone',
    detail:'Landscape gives you more room for the controls. The game starts automatically when you turn your phone.',
    portrait:'Play in portrait',
    help:'Use A / D or the arrow keys to move, E to interact and Space to jump. Switching scenes restarts the selected scene.',
    touch:'Move on the left. Tap “Use” on the right. Each scene starts fresh.',
    intro:'At the water wheel, press E or tap “Use” to turn it.',
    languages:'The game follows your browser language. Choose English, German or Chinese in the game.',
    loading:'Loading',verifying:'Verifying download…',
    opening:'Starting the game…',alternate:'Opening the alternate game page…',
    close:'Close dialog',full:'Toggle fullscreen'
  },
  de:{
    scenes:['Westfall','Nebelsteg','Schleuse','Stamm','Wurzelhalle'],
    title:'Hinter dem Wasserfall · Browserdemo',
    turn:'Handy quer halten',
    detail:'Im Querformat hast du mehr Platz für die Steuerung. Sobald du dein Handy drehst, startet das Spiel.',
    portrait:'Im Hochformat spielen',
    help:'Mit A / D oder den Pfeiltasten bewegen, mit E interagieren und mit der Leertaste springen. Beim Wechsel startet die gewählte Szene von vorne.',
    touch:'Links bewegen, rechts auf „Aktion“ tippen. Jede Szene beginnt von vorn.',
    intro:'Drücke am Wasserrad E oder tippe auf „Aktion“, um das Rad zu drehen.',
    languages:'Das Spiel nutzt die Sprache deines Browsers. Im Spiel kannst du zwischen Deutsch, Englisch und Chinesisch wählen.',
    loading:'Wird geladen',verifying:'Download wird überprüft…',
    opening:'Spiel wird gestartet…',alternate:'Alternative Spielseite wird geöffnet…',
    close:'Schließen',full:'Vollbild umschalten'
  },
  zh:{
    scenes:['西瀑','雾栈','水闸','树干','根厅'],
    title:'飞瀑 · 网页试玩',
    turn:'请把手机横过来',
    detail:'横屏时，两侧的按键有更多空间。转到横屏后，游戏会自动开始。',
    portrait:'继续竖屏试玩',
    help:'A / D 或方向键移动，E 互动，空格跳跃。切换场景会从该段起点重新开始。',
    touch:'左侧移动，右侧点「查」互动。切换场景会从该段起点重新开始。',
    intro:'在分水轮旁按 E 或点「查」，转动分水轮。',
    languages:'游戏默认跟随浏览器语言。你可以在游戏中切换中文、英文和德文。',
    loading:'正在加载',verifying:'正在校验游戏文件…',
    opening:'正在启动游戏…',alternate:'正在打开备用游戏页面…',
    close:'关闭',full:'切换全屏'
  }
};
function fallsLang(){
  const auto=[navigator.language,...(navigator.languages||[])].map(tag=>tag?.toLowerCase().split(/[-_]/)[0]).find(s=>['zh','en','de'].includes(s))||'en';
  return fallsPref==='auto'?auto:fallsPref;
}
function fallsLabels(){
  const view=modal.dataset.view;
  if(!modal.open||(!['rotate','play'].includes(view)&&!panel.querySelector('.fallsLoading')))return;
  const lang=fallsLang(), words=fallsWords[lang];
  modal.lang=lang;
  textOf('#modalTitle',words.title);
  $('#exit').setAttribute('aria-label',words.close);
  $('#full').setAttribute('aria-label',words.full);
  if(view==='download'){
    textOf('.fallsLoading h3',words.scenes[0]);
    textOf('.fallsLoading p',words.intro);
    textOf('.fallsLoading small',words.languages);
    $('.fallsLoading progress').setAttribute('aria-label',words.loading);
    return;
  }
  if(view==='rotate'){
    textOf('#rotateTitle',words.turn);
    textOf('#rotateDetail',words.detail);
    textOf('#playPortrait',words.portrait);
    return;
  }
  panel.querySelectorAll('.toolbar button').forEach((el,i)=>{el.textContent=words.scenes[i];el.lang=lang});
  const help=panel.querySelector('.explain');
  if(help){help.textContent=matchMedia('(pointer:coarse)').matches?words.touch:words.help;help.lang=lang}
  const iframe=panel.querySelector('iframe');
  if(iframe)iframe.title=words.title;
}
function resetFallsLabels(){
  if(!modal.hasAttribute('lang'))return;
  modal.removeAttribute('lang');
  $('#exit').setAttribute('aria-label','Close dialog');
  $('#full').setAttribute('aria-label','Toggle fullscreen');
}
modal.addEventListener('close',resetFallsLabels);
window.addEventListener('languagechange',fallsLabels);

const fallsPrefKey='behind-the-falls.ui.v1';
let fallsPref='auto';
const validFallsLang=lang=>['zh','en','de','auto'].includes(lang);
try{
  const saved=localStorage.getItem(fallsPrefKey);
  if(validFallsLang(saved))fallsPref=saved;
}catch{}
window.addEventListener('message',e=>{
  const frame=panel.querySelector('iframe[data-ready=true]');
  if(!modal.open||!frame||frame.contentWindow!==e.source)return;
  if(e.data?.kind==='falls-language'&&validFallsLang(e.data.lang)){
    fallsPref=e.data.lang;fallsLabels();
    try{localStorage.setItem(fallsPrefKey,fallsPref)}catch{}
  }
  if(e.data?.kind==='falls-next'&&windowStage<fallsStages.length-1&&e.data.from===fallsStages[windowStage]){
    panel.querySelectorAll('.toolbar button')[windowStage+1]?.click();
  }
});
function browserGame(initialStage=0){
  const words=fallsWords[fallsLang()];
  openPanel('play',words.title,'<iframe title="Behind the Falls game" sandbox="allow-scripts" allow="fullscreen; autoplay"></iframe><div class="toolbar">'+fallsStages.map((id,i)=>'<button data-stage="'+id+'">'+words.scenes[i]+'</button>').join('')+'</div><p class="explain"></p>');
  const frame=$('#panel iframe');
  const buttons=$$('#panel button');
  function loadStage(i){
    endGameWatch();
    windowStage=i;
    const fresh=frame.cloneNode(false);
    fresh.name='falls-lang:'+fallsPref;
    const source=playable===directGame?'direct page':'compressed game';
    fresh.dataset.route=playable===directGame?'direct':'compressed';
    const progress=$('#gameProgress');
    progress.hidden=false;
    const labels=fallsWords[fallsLang()];
    progress.textContent=playable===directGame?labels.alternate:labels.opening;
    gameListener=e=>{
      if(e.source!==fresh.contentWindow || !modal.open || !fresh.isConnected)return;
      if(e.data?.kind==='falls-ready' && e.data.stage==='#'+fallsStages[i]){
        progress.hidden=true;fresh.dataset.ready='true';fresh.focus();endGameWatch();
      }else if(e.data?.kind==='falls-error')demoFallback(new Error(String(e.data.reason).slice(0,200)),source+' initialization failed');
    };
    window.addEventListener('message',gameListener);
    gameTimer=setTimeout(()=>demoFallback(new Error('No ready message from the scene within 50 seconds'),source+' timeout'),50000);
    fresh.onerror=()=>{if(fresh.isConnected)demoFallback(new Error('Browser blocked the game frame'),source);};
    fresh.onload=()=>{if(fresh.isConnected)fresh.focus()};
    fresh.src=playable+'#'+fallsStages[i];
    $('#panel iframe').replaceWith(fresh);fallsLabels();modal.scrollTop=0;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  }
  buttons.forEach((b,i)=>b.onclick=()=>loadStage(i));
  $('#full').hidden=!document.fullscreenEnabled;
  $('#full').onclick=async()=>{const f=$('#panel iframe');await f.requestFullscreen();f.focus()};
  const progress=document.createElement('p');progress.id='gameProgress';progress.setAttribute('role','status');
  panel.insertBefore(progress,frame);
  loadStage(initialStage);
}
function suggestLandscape(){
  // Only watch the prompt. Rotation during play must preserve the live frame.
  controller?.abort();
  controller=new AbortController();
  const {signal}=controller;
  const enter=()=>{
    if(signal.aborted||!modal.open||modal.dataset.view!=='rotate')return;
    controller.abort();
    startDemo(false,true);
  };
  openPanel('rotate',fallsWords[fallsLang()].title,`
    <section class="rotateCard" aria-labelledby="rotateTitle">
      <img src="media/falls.webp?v=125" alt="" width="1920" height="1080">
      <div class="rotateCopy">
        <svg viewBox="0 0 84 54" aria-hidden="true">
          <g opacity=".65"><rect x="4" y="6" width="23" height="42" rx="4"/><path d="M13 43h5"/></g>
          <path d="M33 8q18 0 22 13m-7-4 7 4 4-7"/>
          <rect x="37" y="27" width="43" height="23" rx="4"/><path d="M75 36v5"/>
        </svg>
        <h3 id="rotateTitle"></h3>
        <p id="rotateDetail"></p>
        <button id="playPortrait" aria-describedby="rotateDetail"></button>
      </div>
    </section>`);
  fallsLabels();
  $('#playPortrait').onclick=enter;
  window.addEventListener('resize',()=>{if(innerWidth>innerHeight)enter()},{signal});
}
async function startDemo(isWindows,portraitAccepted=false){
  if(!isWindows&&!portraitAccepted&&navigator.maxTouchPoints>0&&
    matchMedia('(pointer:coarse) and (hover:none) and (orientation:portrait) and (max-width:760px)').matches){
    suggestLandscape();
    return;
  }
  if(!isWindows){windowStage=0;if(playable){browserGame();return}}
  controller?.abort();controller=new AbortController();
  const signal=controller.signal;
  const title=isWindows?'NEON DRIFT 1.0.3 · Windows x64':fallsWords[fallsLang()].title;
  const heading=isWindows?'Chapter One · Flooded District':'';
  const note=isWindows?'Extract the whole ZIP, then run <strong>NeonDrift.exe</strong> inside the NeonDrift folder. Choose English or Chinese in Settings.':'';
  openPanel('download',title,'<div class="dl"><h3>'+heading+'</h3><p>'+note+'</p><div id="status"><progress value="0" max="1" aria-label="Download progress"></progress><output>Preparing files…</output></div><small>'+(isWindows?'WASD to move, mouse to aim, left click to shoot, right click for melee. Space to dash, R to reload, F to hack, E to interact.':'')+'</small></div>');
  if(!isWindows){
    $('#panel .dl').classList.add('fallsLoading');
    fallsLabels();
    textOf('#status output',fallsWords[fallsLang()].loading+'…');
  }
  try{
    if(!isWindows && typeof DecompressionStream!=='function')throw new Error('DecompressionStream is unavailable in this browser');
    const data=await bundle(isWindows?'neon':'falls',signal);
    if(signal.aborted)return;
    if(isWindows){
      activeUrl=URL.createObjectURL(new Blob([data],{type:'application/zip'}));
      $('#status').innerHTML='<p>Your download is ready. If it did not start, use the button below.</p><a class="primary" download="Neon-Drift-Demo-1.0.3-Windows-x64.zip">'+svg('windows')+'Save ZIP · '+Math.round(data.length/1e6)+' MB</a>';
      const a=$('#status a');a.href=activeUrl;a.click();
    }else{
      $('#status output').textContent=fallsWords[fallsLang()].opening;
      const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
      const html=await new Response(stream).blob();if(signal.aborted)return;
      if(!html.size)throw new Error('Gzip decompression produced an empty page');
      playable=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));browserGame();
    }
  }catch(e){
    if(signal.aborted)return;
    controller?.abort();
    if(!isWindows){demoFallback(e,'Download, verification or decompression failed, using direct page');return}
    console.error('[NEON DRIFT] Download failed',e);
    $('#status').innerHTML='<p role="alert">The files could not be loaded. Check your connection or try a current desktop browser.</p><button class="primary">Try again</button>';
    $('#status button').onclick=()=>startDemo(isWindows);
  }
}
function action(){if(!current)showReel();else startDemo(current===1)}
trigger.addEventListener('click',action);

