// Injected by build.js --test into a separate local browser test page.
(function(){
 let checks=0,log=[];
 function ok(value,label){if(!value)throw Error(label);checks++}
 function click(a){let b=document.querySelector('[data-act="'+a+'"]');ok(!!b&&!b.disabled,'Button '+a);b.click()}
 function solve(q){
  if(q.type==='choice'||q.type==='logic'){click('answer'+((q.answer+1)%q.options.length));ok(modal==='challenge','Wrong answer recovers');click('answer'+q.answer)}
  else if(q.type==='sequence'){click('step1');ok(modal==='challenge','Wrong sequence recovers');q.steps.forEach((_,i)=>click('step'+i))}
  else if(q.type==='toggle'){click('confirm');ok(modal==='challenge','Wrong circuit recovers');q.on.forEach(i=>click('toggle'+i));click('confirm')}
  else if(q.type==='memory'){let symbols=[...new Set(q.items)];click('symbol'+((symbols.indexOf(q.items[0])+1)%symbols.length));for(let v of q.items)click('symbol'+symbols.indexOf(v))}
  else if(q.type==='chase'){click('catch');click('catch');click('catch')}
 }
 try{
  saveData.settings.sound=false;apply();
  ok(WORLDS.length===16,'Campaign size');
  click('start');ok(modal==='briefing','Briefing');click('enter');
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'d',bubbles:true}));tickPlay(.04);
  document.dispatchEvent(new KeyboardEvent('keyup',{key:'d',bubbles:true}));ok(run.x>45,'Keyboard movement');
  document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}));tickPlay(.04);ok(run.y>0,'Jump');
  pause();ok(modal==='pause','Pause');click('settings');ok(modal==='settings','Settings');click('close');
  hint();ok(modal==='hint','Hint');click('close');
  begin(1);click('enter');
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'d',bubbles:true}));
  for(let j=0;j<150;j++)tickPlay(.04);
  document.dispatchEvent(new KeyboardEvent('keyup',{key:'d',bubbles:true}));
  ok(run.done===0&&run.gateMoves[0]===2&&run.x<=975,'Running gate stops and dodges twice');
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'a',bubbles:true}));
  for(let j=0;j<20;j++)tickPlay(.04);
  document.dispatchEvent(new KeyboardEvent('keyup',{key:'a',bubbles:true}));
  for(let j=0;j<30;j++)tickPlay(.04);
  ok(run.done===1,'Physical plate anchors the gate');
  for(let n=1;n<=16;n++){
   begin(n);click('enter');
   drawWorld(canvas,{world:WORLDS[n-1],time:0,motion:true,camera:0,x:45,y:0,done:0,gateMoves:[0,0,0],platforms:run.platforms});
   for(let i=0;i<3;i++){
    let q=currentLock();
    if(q.type==='logic'){
     let truths=[];
     for(let exit of ['A','B','C']){
      let count=q.options.filter(o=>o.includes('not behind')?exit!==o.at(-1):exit===o.at(-1)).length;
      if(count===1)truths.push(exit);
     }
     ok(truths.length===1&&truths[0]===q.options[q.answer][0],'Unique logic solution '+n);
    }
    if(q.type==='plate'){
     run.x=940+i*1000-220;run.y=0;run.v=0;
     for(let j=0;j<30;j++)tickPlay(.04);
    }else{
     run.x=940+i*1000-112;run.y=0;run.v=0;interact();ok(modal==='challenge','Open challenge '+n+'/'+i);solve(q);
    }
    ok(run.done===i+1,'Clear lock '+n+'/'+i);
   }
   run.x=3150;interact();ok(modal==='challenge','Exit puzzle');solve(punchLock(n-1));
   ok(state==='complete','Finish district '+n);
  }
  ok(saveData.completed.length===16&&saveData.unlocked===16,'Unlocks');
  ok(!!localStorage.getItem('glitchWorldTourV2'),'Storage');
  log.push('PASS · '+checks+' checks · all 16 districts / 64 challenges');
 }catch(e){log.push('FAIL · '+e.message+' · '+(e.stack||''))}
 let pre=document.createElement('pre');pre.id='browser-test-result';pre.textContent=log.join('\n');document.body.append(pre);
 try{
  let ac=new OfflineAudioContext(1,44100,44100);
  let audioDone=false,waits=0;
  function holdForAudio(){
   if(audioDone||waits++>=100)return;
   let sum=0;for(let j=0;j<5000000;j++)sum+=Math.sqrt(j);window.__testWork=sum;
   setTimeout(holdForAudio,10);
  }
  setTimeout(holdForAudio,0);
  ComicAudio.decodeAll(ac).then(async b=>{
   if(!b.ahhh||!b.laugh){pre.textContent+=' · Audio decode FAIL';return}
   let audible=true;
   for(let kind of ['gate','bad','bad','bad','win']){
    let testCtx=new OfflineAudioContext(1,44100,44100);
    ComicAudio.play(testCtx,kind,.4);
    let samples=(await testCtx.startRendering()).getChannelData(0);
    audible=audible&&samples.some(v=>Math.abs(v)>.001);
   }
   pre.textContent+=' · Audio decode/render '+(audible?'PASS':'FAIL');
  }).catch(()=>{pre.textContent+=' · Audio decode/render FAIL'}).finally(()=>{audioDone=true});
 }catch(e){pre.textContent+=' · Audio decode unavailable'}
})();
