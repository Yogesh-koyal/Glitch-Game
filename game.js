const $=s=>document.querySelector(s),main=$('#main'),shade=$('#shade'),dialog=$('#dialog');
const defaults={sound:true,comic:true,volume:.4,motion:true,contrast:false,cinema:false};
let saveData={unlocked:1,completed:[],best:{},awards:[],settings:{...defaults}};
try{let d=JSON.parse(localStorage.getItem('glitchWorldTourV2'));if(d)saveData={...saveData,...d,settings:{...defaults,...d.settings}}}catch(e){}
function save(){try{localStorage.setItem('glitchWorldTourV2',JSON.stringify(saveData))}catch(e){}}
let state='menu',level=1,run=null,session={mistakes:0,hints:0,time:0,points:0},modal='',puzzle=null,progress=0,selected=new Set(),hintLevel=0,chaseCount=0,keys=new Set(),canvas=null,previous=0,noticeTimer,focusBefore=null;
const B=(text,act,cls='',extra='')=>'<button class="'+cls+'" data-act="'+act+'" '+extra+'>'+text+'</button>';
const keycap=s=>'<span class="key">'+s+'</span>';
function say(s){let n=$('#notice');n.textContent=s;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),2200)}
let audio,volume;
function fx(kind='click'){
 if(!saveData.settings.sound||+saveData.settings.volume<=0)return;
 try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio=audio||new AC();if(audio.state==='suspended')audio.resume().catch(()=>{});volume=+saveData.settings.volume;
 let tones={click:[520],good:[520,660,790],bad:[270,195],jump:[340,510],award:[660,830,990],win:[520,660,790,1040],gate:[330,440,550]}[kind]||[520],t=audio.currentTime;
 for(let f of tones){let o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(Math.max(.001,volume*.11),t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.13);t+=.085}
 if(saveData.settings.comic&&['bad','gate','win'].includes(kind))ComicAudio.play(audio,kind,volume);
 }catch(e){}
}
function apply(){let s=saveData.settings;document.body.classList.toggle('reduced',!s.motion);document.body.classList.toggle('contrast',s.contrast);document.body.classList.toggle('cinema',s.cinema);$('#mute').textContent=s.sound?'♫':'♩';$('#mute').setAttribute('aria-label',s.sound?'Mute sound':'Enable sound')}
function award(name){if(!saveData.awards.includes(name)){saveData.awards.push(name);save();say('★ '+name);fx('award')}}
function showDialog(title,body,kind){
 if(!modal)focusBefore=document.activeElement;modal=kind;keys.clear();shade.hidden=false;
 dialog.innerHTML='<div class="eyebrow">GLITCH ARCADE · '+kind.toUpperCase()+'</div><h2>'+title+'</h2>'+body;
 dialog.querySelector('button,input,select')?.focus();
}
function closeDialog(){shade.hidden=true;modal='';puzzle=null;keys.clear();if(state==='play')canvas?.focus();else focusBefore?.focus?.()}
function scene(menu=false){return '<div class="screen '+(menu?'hero':'')+'"><canvas width="1200" height="540" tabindex="0" aria-label="Scrolling cartoon game room"></canvas>'+(menu?'<div class="heroText"><span class="chip">★ WORLD TOUR EDITION</span><h1>THE GAME<br>THAT <em>HATES</em> YOU</h1><p>Trust Nothing. Especially the Game.</p><p style="color:#ffdb82;font-size:clamp(11px,1.2vw,19px)">A game by Yogesh Koyal</p></div>':'')+'</div>'}
function bind(){canvas=main.querySelector('canvas')}
function menu(){state='menu';run=null;keys.clear();closeDialog();main.innerHTML=scene(true)+'<div class="hostStrip"><div><span class="eyebrow">CAMPAIGN</span><div class="quip">16 districts · 64 challenges · 4 host styles</div></div><div class="muted">Progress '+saveData.completed.length+' / 16</div></div><div class="panel below menuButtons">'+B('▶ Start World Tour','start','primary')+(saveData.completed.length?B('↻ Continue','continue','mint'):'')+B('▦ Stage Select','select')+B('? How to Play','help')+B('⚙ Settings','settings')+B('★ Credits','credits')+'</div><p class="muted below">An unofficial, original cartoon tribute. All in-game conversations are fictional.</p>';bind()}
function page(title,body){state='page';canvas=null;main.innerHTML='<div class="panel"><div class="eyebrow">GLITCH ARCADE WORLD TOUR</div><h1>'+title+'</h1>'+body+'<div class="actions">'+B('← Main Menu','menu')+'</div></div>'}
function selectPage(){page('Stage Select','<p class="muted">Complete each district to unlock the next.</p><div class="grid below">'+WORLDS.map((w,i)=>B('<b>'+String(i+1).padStart(2,'0')+' · '+w.name+'</b><small>'+CAST[w.land].name+' · '+(i+1>saveData.unlocked?'Locked':saveData.completed.includes(i+1)?'Completed':'Available')+'</small>','level'+(i+1),'tile',i+1>saveData.unlocked?'disabled':'')).join('')+'</div>')}
function help(){showDialog('How to Play','<p>Explore three connected rooms in each district. Solve the locks, reach the exit and finish its punchline.</p><div class="clue">'+keycap('A / D')+' or '+keycap('← / →')+' Move · '+keycap('Space')+' Jump · '+keycap('E')+' Interact</div><p>'+keycap('H')+' Hint · '+keycap('Esc')+' Pause. Click buttons or use Tab and Enter. Touch controls appear on touch devices.</p><p>Each lock earns 100 points. A striped plate needs one second of standing. Look for the gold clues. Hints are free and mistakes never end a run.</p>'+B('Got it','close','primary'),'guide')}
function credits(){showDialog('Credits','<div class="clue">Developed by Yogesh Koyal</div><p>THE GAME THAT HATES YOU · World Tour Edition</p><p>Game design, development and direction credited to Yogesh Koyal.</p><p>Cartoon tribute hosts reference CarryMinati, Techno Gamerz and Mythpat. “Flet Gamers” is the fourth host name supplied for this edition. The dialogue and illustrations are fictional interpretations. No creator endorsement or participation is implied.</p><h3>Reference desk</h3>'+ARCHIVE.filter(r=>r.url).map(r=>'<p><a href="'+r.url+'" target="_blank" rel="noopener noreferrer">'+r.label+' · '+r.text+'</a></p>').join('')+B('Close','close','primary'),'credits')}
function settings(){let s=saveData.settings;showDialog('Settings',
 [['sound','Sound effects'],['comic','Comic reaction sounds'],['motion','Animation'],['contrast','High contrast'],['cinema','Cinema mode']].map(([k,n])=>'<label class="setting">'+n+'<input type="checkbox" data-setting="'+k+'" '+(s[k]?'checked':'')+'></label>').join('')+
 '<label class="setting">Volume<input type="range" min="0" max="1" step=".05" data-setting="volume" value="'+s.volume+'"></label><div class="actions">'+B('Preview reactions','preview')+B('Fullscreen','fullscreen')+B('Reset progress','reset')+B('Done','close','primary')+'</div>','settings')}
function fullscreen(){try{let p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p?.catch(()=>say('Fullscreen is unavailable.'))}catch(e){say('Fullscreen is unavailable.')}}
function begin(n,fresh=true){
 level=n;state='play';closeDialog();keys.clear();
 if(fresh)session={mistakes:0,hints:0,time:0,points:0};
 let platforms=[];for(let i=0;i<3;i++){let o=i*1000,layout=(n+i)%3;
  let pattern=[[[190,350,150],[370,300,145],[550,345,130]],[[160,365,125],[330,315,160],[520,350,135]],[[210,340,150],[405,295,135],[560,350,140]]][layout];
  for(let [x,y,w] of pattern)platforms.push({x:o+x,y,w});
 }
 run={x:45,y:0,v:0,grounded:true,done:0,charge:0,time:0,mistakes:0,hints:0,points:0,platforms,walk:false,cam:0,hintLevels:[0,0,0,0],gateMoves:[0,0,0],finished:false};
 renderPlay();showDialog('District '+String(n).padStart(2,'0')+' · '+WORLDS[n-1].name,'<div class="clue">'+CAST[WORLDS[n-1].land].name+' · '+CAST[WORLDS[n-1].land].role+'</div><p>Explore three rooms, clear their locks, then solve the exit punchline.</p><p>'+keycap('A / D')+' Move · '+keycap('Space')+' Jump · '+keycap('E')+' Interact · '+keycap('H')+' Hint</p>'+B('Enter district →','enter','primary'),'briefing');
}
function renderPlay(){
 let w=WORLDS[level-1];document.documentElement.style.setProperty('--accent',w.palette[2]);
 main.innerHTML='<div class="stagebar"><div><div class="eyebrow">DISTRICT '+String(level).padStart(2,'0')+' / 16 · '+w.loc.toUpperCase()+'</div><h1>'+w.name+'</h1></div><div class="pips">'+[0,1,2,3].map(i=>'<i id="pip'+i+'"></i>').join('')+'</div></div>'+
 scene()+'<div class="hostStrip"><div><strong>'+CAST[w.land].name+'</strong> <span class="muted">· '+CAST[w.land].role+'</span><div class="quip">'+hostBit(level)+'</div></div><div class="meter"><b id="meterFill" style="width:0%"></b></div><span id="score" class="tag"></span></div>'+
 '<div class="panel below"><div class="row"><span class="chip">OBJECTIVE</span><span id="objective" class="quip"></span></div><div class="controls"><span class="muted">'+keycap('A / D')+' Move · '+keycap('Space')+' Jump · '+keycap('E')+' Interact</span><div class="actions" style="margin:0">'+B('? Hint · H','hint')+B('Ⅱ Pause','pause')+'</div></div><div class="touch below">'+B('◀','left')+B('▶','right')+B('↑ Jump','jump')+B('E','interact')+'</div></div>';
 bind();canvas.focus();updateHud();
}
function updateHud(){
 if(state!=='play'||!run)return;
 for(let i=0;i<4;i++)$('#pip'+i)?.classList.toggle('on',i<run.done);
 let f=$('#meterFill');if(f)f.style.width=Math.min(100,run.x/3240*100)+'%';
 let sc=$('#score');if(sc)sc.textContent=run.points+' PTS · '+run.done+'/4 LOCKS';
 let obj=$('#objective');if(!obj)return;
 let gx=940+run.done*1000,w=WORLDS[level-1],text;
 if(run.done===4)text='District clear.';
 else if(run.done===3)text=run.x>3110?'Press E to finish the exit punchline.':'Walk to the exit trophy.';
 else if(w.locks[run.done].type==='plate')text=run.charge>0?'Holding plate · '+Math.round(run.charge*100)+'%':'Find the striped plate before the next gate.';
 else if(Math.abs(run.x-(gx-112))<115)text='Press E to open '+w.locks[run.done].title+'.';
 else text='Reach lock '+(run.done+1)+' · '+w.locks[run.done].title+'.';
 if(obj.textContent!==text)obj.textContent=text;
}
function currentLock(){return run.done<3?WORLDS[level-1].locks[run.done]:punchLock(level-1)}
function interact(){
 if(state!=='play'||modal||!run||run.finished)return;
 if(run.done===3){if(run.x>=3110){openPuzzle(punchLock(level-1));return}say('Walk to the exit trophy.');return}
 if(run.done>=3)return;
 let gx=940+run.done*1000,lock=currentLock();
 if(lock.type==='plate'){say('Stand on the striped plate before the gate.');return}
 if(Math.abs(run.x-(gx-112))<115&&run.y<70){openPuzzle(lock)}else say('Move close to the next console.');
}
function openPuzzle(lock){puzzle=lock;progress=0;selected=new Set();chaseCount=0;hintLevel=run.hintLevels[run.done];renderPuzzle()}
function renderPuzzle(){
 let q=puzzle;if(!q)return;let ref=archiveFor(level);let html='<p class="muted">Host cue · '+hostBit(level,run.done+1)+'</p><p class="clue">'+(q.line?q.line+'<br>':'')+q.clue+'</p>';
 if(run.done===3)html+='<p class="muted">'+ref.label+' · '+ref.text+'</p>';
 if(q.type==='choice'||q.type==='logic'){
  html+='<div class="dialogGrid">'+q.options.map((o,i)=>B(o,'answer'+i)).join('')+'</div>';
 }else if(q.type==='sequence'){
  let order=q.steps.map((_,i)=>i).sort((a,b)=>((a*3+2)%q.steps.length)-((b*3+2)%q.steps.length));
  if(order.every((v,i)=>v===i))order.reverse();
  html+='<p class="muted">Sequence '+progress+' / '+q.steps.length+'</p><div class="dialogGrid">'+order.map(i=>B(q.steps[i],'step'+i,'',i<progress?'disabled':'')).join('')+'</div>';
 }else if(q.type==='toggle'){
  html+='<div class="dialogGrid">'+q.labels.map((v,i)=>B((selected.has(i)?'✓ ON · ':'○ OFF · ')+v,'toggle'+i,selected.has(i)?'mint':'')).join('')+'</div><div class="actions">'+B('Confirm circuit','confirm','primary')+'</div>';
 }else if(q.type==='memory'){
  let symbols=[...new Set(q.items)];html+='<div class="clue">Signal · '+q.items.join('　')+'</div><p class="muted">Entered '+progress+' / '+q.items.length+'</p><div class="dialogGrid">'+symbols.map((v,i)=>B(v,'symbol'+i)).join('')+'</div>';
 }else if(q.type==='chase'){
  html+='<div style="height:125px;position:relative;border:1px dashed #75648e;border-radius:12px;margin-top:12px"><button data-act="catch" class="primary" style="position:absolute;left:'+([8,53,22][chaseCount])+'%;top:'+([12,57,25][chaseCount])+'%">★ Ticket</button></div><p class="muted">Dodges '+chaseCount+' / 2</p>';
 }
 html+='<div id="feedback" role="status" class="muted"></div><div id="hintBox"></div><div class="actions">'+B('? Hint','hint')+B('Return to room','close')+'</div>';
 showDialog(q.title,html,'challenge');
}
function feedback(s){let f=$('#feedback');if(f)f.textContent=s;else say(s)}
function mistake(s='Wrong cue. Read the gold clue and try again.'){run.mistakes++;fx('bad');feedback(s);if(run.mistakes>=5)award('Persistent Player')}
function clearLock(){
 if(!run||run.finished)return;
 run.done++;run.points+=100;fx('good');closeDialog();run.charge=0;
 if(run.done===4){finishLevel();return}
 say('✓ Lock '+run.done+' cleared');if(run.done===3)award('Gate Keeper');updateHud();
}
function puzzleAction(a){
 let q=puzzle;if(!q||modal!=='challenge')return;
 if(a.startsWith('answer')){if(+a.slice(6)===q.answer)clearLock();else mistake();return}
 if(a.startsWith('step')){let i=+a.slice(4);if(i===progress){progress++;fx('good');if(progress===q.steps.length)clearLock();else renderPuzzle()}else{progress=0;renderPuzzle();mistake('Order reset. Start with the first step.')}return}
 if(a.startsWith('toggle')){let i=+a.slice(6);selected.has(i)?selected.delete(i):selected.add(i);renderPuzzle();return}
 if(a==='confirm'){if(selected.size===q.on.length&&q.on.every(i=>selected.has(i)))clearLock();else mistake('The contacts do not match the clue yet.');return}
 if(a.startsWith('symbol')){let symbols=[...new Set(q.items)],v=symbols[+a.slice(6)];if(v===q.items[progress]){progress++;fx('good');if(progress===q.items.length)clearLock();else renderPuzzle()}else{progress=0;renderPuzzle();mistake('Signal reset. Copy the displayed pattern.')}return}
 if(a==='catch'){if(chaseCount<2){chaseCount++;fx('gate');renderPuzzle()}else clearLock();return}
}
function hint(){
 if(state!=='play'||!run)return;
 let i=Math.min(run.done,3),q=currentLock();run.hints++;run.hintLevels[i]=Math.min(3,run.hintLevels[i]+1);hintLevel=run.hintLevels[i];
 let solution=q.type==='sequence'?q.steps.join(' → '):q.type==='toggle'?q.on.map(k=>q.labels[k]).join(', '):q.type==='memory'?q.items.join(' → '):q.type==='plate'?'Stand on the stripe for one second.':q.type==='chase'?'Click the ticket three times.':q.type==='logic'?'Choose door '+q.options[q.answer][0]:q.options[q.answer];
 let focus=q.type==='logic'?'Test each door as the exit and count the true statements.':q.type==='plate'?'The striped floor plate is just before the gate.':q.type==='chase'?'The ticket moves twice, then stops.':q.type==='sequence'?'Start with the first action named in the clue.':q.type==='toggle'?'Match the named contacts to the switches.':q.type==='memory'?'Copy the symbols from left to right.':'Compare each option with the gold clue.';
 let hints=[q.clue,focus, 'Solution · '+solution],ref=archiveFor(level),body='<div class="muted">'+hostBit(level,i+1)+'</div><div class="clue">Hint '+hintLevel+' / 3 · '+hints[hintLevel-1]+'</div>';
 if(i===3)body+='<p class="muted">'+ref.label+' · '+ref.text+'</p><p class="muted">'+ARCHIVE_FACTS[WORLDS[level-1].land]+'</p>';
 if(run.hints>=3)award('Hint Hunter');
 if(modal==='challenge'){let h=$('#hintBox');if(h)h.innerHTML=body;return}
 showDialog('District hint',body+B('Back to room','close','primary')+B('Next hint','hint','',hintLevel===3?'disabled':''),'hint');
 if(run.hints>=3)award('Hint Hunter');
}
function pause(){if(state!=='play'||modal)return;showDialog('Paused','<p class="muted">The room and its timers are frozen.</p><div class="actions">'+B('Resume','close','primary')+B('Restart district','restart')+B('Settings','settings')+B('Main Menu','menu')+'</div>','pause')}
function finishLevel(){
 if(run.finished)return;run.finished=true;state='complete';
 session.mistakes+=run.mistakes;session.hints+=run.hints;session.time+=run.time;session.points+=run.points;
 let fresh=!saveData.completed.includes(level);if(fresh)saveData.completed.push(level);
 saveData.unlocked=Math.max(saveData.unlocked,Math.min(16,level+1));
 saveData.best[level]=Math.min(saveData.best[level]||Infinity,Math.round(run.time));save();award(CAST[WORLDS[level-1].land].role+' Survivor');
 if(level===16)award('Certified Troll Survivor');fx('win');closeDialog();canvas=null;
 let finale=level===16;
 let confetti=finale?'<div class="confetti" aria-hidden="true">'+Array.from({length:32},(_,i)=>'<i style="left:'+((i*37)%100)+'%;background:'+['#ffcf62','#69e5d2','#ff79b2'][i%3]+';animation-delay:'+(i%7)*.12+'s"></i>').join('')+'</div>':'';
 main.innerHTML='<div class="panel celebrate">'+confetti+'<div class="eyebrow">'+(finale?'WORLD TOUR COMPLETE':'DISTRICT CLEARED · '+level+' / 16')+'</div><h1>'+ (finale?'YOU ESCAPED THE GAME':WORLDS[level-1].name)+'</h1><div class="clue">'+(finale?'Official title · Certified Troll Survivor':'Four locks cleared. The next district awaits.')+'</div><p class="quip">'+hostBit(level,2)+'</p><div class="stat">'+[['Points',session.points],['Mistakes',session.mistakes],['Hints',session.hints],['Time',Math.floor(session.time/60)+'m '+Math.floor(session.time%60)+'s'],['Districts',saveData.completed.length+'/16'],['Awards',saveData.awards.length]].map(([k,v])=>'<div><span class="muted">'+k+'</span><b>'+v+'</b></div>').join('')+'</div><p class="muted">Developed by Yogesh Koyal</p><div class="actions">'+(finale?B('Play Again','start','primary'):B('Next District →','next','primary'))+B('Replay District','replay')+B('Stage Select','select')+B('Main Menu','menu')+'</div></div>';
}
function tickPlay(dt){
 if(!run||run.finished)return;
 run.time+=dt;
 let dir=(keys.has('d')||keys.has('arrowright')||keys.has('right')?1:0)-(keys.has('a')||keys.has('arrowleft')||keys.has('left')?1:0);
 run.walk=!!dir;
 let nx=Math.max(25,Math.min(3275,run.x+dir*285*dt));
 for(let i=run.done;i<3;i++){
  let base=940+i*1000,offset=[0,80,35][run.gateMoves[i]],gate=base+offset;
  if(WORLDS[level-1].locks[i].type==='plate'&&run.gateMoves[i]<2&&nx>=gate-90&&run.x<gate-35){
   run.gateMoves[i]++;gate=base+[0,80,35][run.gateMoves[i]];fx('gate');say('Gate dodged · hold the floor plate to anchor it.');
  }
  if(run.x<=gate-35&&nx>gate-35)nx=gate-35;
 }
 let old=run.y;run.x=nx;run.v-=1450*dt;let ny=run.y+run.v*dt,land=0;
 if(run.v<=0){for(let p of run.platforms){let h=430-p.y;if(run.x>=p.x-10&&run.x<=p.x+p.w+10&&old>=h&&ny<=h)land=Math.max(land,h)}}
 if(ny<=land&&run.v<=0){run.y=land;run.v=0;run.grounded=true}else{run.y=Math.max(0,ny);run.grounded=false}
 if(run.done<3&&currentLock().type==='plate'){
  let gx=940+run.done*1000;
  if(run.x>=gx-278&&run.x<=gx-163&&run.y<5){run.charge=Math.min(1,run.charge+dt);if(run.charge>=1){run.gateMoves[run.done]=0;clearLock()}}else run.charge=0;
 }
 let target=Math.max(0,Math.min(2100,run.x-330));
 run.cam=saveData.settings.motion?run.cam+(target-run.cam)*Math.min(1,dt*7):target;
}
function jump(){if(state==='play'&&!modal&&run?.grounded){run.v=650;run.grounded=false;fx('jump')}}
function action(a){
 fx();
 if(a==='close'){closeDialog();return}
 if(a==='menu'){menu();return}
 if(a==='start'){begin(1);return}
 if(a==='continue'){begin(saveData.unlocked);return}
 if(a==='select'){closeDialog();selectPage();return}
 if(a==='help'){help();return}if(a==='credits'){credits();return}
 if(a==='settings'){settings();return}if(a==='fullscreen'){fullscreen();return}
 if(a==='preview'){
  if(!saveData.settings.sound||!saveData.settings.comic||!+saveData.settings.volume){say('Enable sound and comic reactions first.');return}
  fx('gate');setTimeout(()=>fx('bad'),500);setTimeout(()=>fx('win'),1050);return
 }
 if(a==='reset'){showDialog('Reset progress?','<p>This removes World Tour unlocks, records and awards from this browser.</p>'+B('Reset','confirmreset','primary')+B('Cancel','close'),'reset');return}
 if(a==='confirmreset'){saveData={unlocked:1,completed:[],best:{},awards:[],settings:{...defaults}};save();apply();menu();say('Progress reset.');return}
 if(a==='enter'){closeDialog();return}
 if(a==='next'){begin(Math.min(16,level+1),false);return}
 if(a==='replay'){begin(level);return}
 if(/^level\d+$/.test(a)){let n=+a.slice(5);if(n>=1&&n<=saveData.unlocked){closeDialog();begin(n)}return}
 if(a==='pause'){pause();return}
 if(a==='restart'){begin(level,false);return}
 if(a==='hint'){hint();return}
 if(a==='jump'){jump();return}if(a==='interact'){interact();return}
 if(a==='left'||a==='right')return;
 if(modal==='challenge')puzzleAction(a);
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b&&!b.disabled)action(b.dataset.act)});
document.addEventListener('input',e=>{let k=e.target.dataset.setting;if(!k)return;saveData.settings[k]=e.target.type==='checkbox'?e.target.checked:+e.target.value;save();apply()});
$('#mute').onclick=()=>{saveData.settings.sound=!saveData.settings.sound;save();apply();fx()};
$('#full').onclick=fullscreen;$('#pause').onclick=pause;
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();if(modal)closeDialog();else if(state==='play')pause();else menu();return}
 if(modal){
  if(e.key.toLowerCase()==='h'&&modal==='challenge'&&!e.repeat){e.preventDefault();hint()}
  if(e.key==='Tab'){let f=[...dialog.querySelectorAll('button:not(:disabled),input,select')];if(f.length&&e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(f.length&&!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}
  return;
 }
 if(state!=='play')return;
 let k=e.key.toLowerCase();
 if(['a','d','arrowleft','arrowright',' '].includes(k)){
  if(k===' '&&document.activeElement?.tagName==='BUTTON')return;
  e.preventDefault();keys.add(k);if(k===' '&&!e.repeat)jump();return;
 }
 if(k==='e'&&!e.repeat){e.preventDefault();interact()}
 if(k==='h'&&!e.repeat){e.preventDefault();hint()}
});
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>keys.clear());
document.addEventListener('pointerdown',e=>{let a=e.target.closest('[data-act]')?.dataset.act;if(a==='left'||a==='right'){e.preventDefault();keys.add(a);e.target.setPointerCapture?.(e.pointerId)}});
for(let ev of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(ev,()=>{keys.delete('left');keys.delete('right')});
let hudClock=0;
function frame(now){
 let dt=Math.min(.04,(now-(previous||now))/1000);previous=now;
 if(state==='play'&&!modal){tickPlay(dt);hudClock+=dt;if(hudClock>.1){updateHud();hudClock=0}}
 if(canvas&&canvas.isConnected&&(state==='play'||state==='menu')){
  let menuView=state==='menu',w=menuView?WORLDS[0]:WORLDS[level-1];
  drawWorld(canvas,{menu:menuView,world:w,time:now,motion:!saveData.settings.motion||!!modal||matchMedia('(prefers-reduced-motion: reduce)').matches,camera:run?.cam||0,x:run?.x||45,y:run?.y||0,walk:run?.walk,done:run?.done||0,gateMoves:run?.gateMoves||[],platforms:menuView?[]:run?.platforms||[]});
 }
 requestAnimationFrame(frame);
}
apply();menu();requestAnimationFrame(frame);
