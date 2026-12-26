// Short original formant effects and excerpts from CC0 non-musical recordings.
const ComicAudio=(()=>{
 let buffers={},offsets={},loading=null,count=0,lastReaction=-1,lastContext=null;
 function bytes(base64){let raw=atob(base64),out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out.buffer}
 function decodeAll(ctx){
  if(!loading)loading=Promise.all(Object.entries(REACTION_ASSETS).map(async ([k,v])=>{
   try{
    let b=await ctx.decodeAudioData(bytes(v)),a=b.getChannelData(0),i=0;
    while(i<a.length-128){let peak=0;for(let j=i;j<i+128;j++)peak=Math.max(peak,Math.abs(a[j]));if(peak>.025)break;i+=128}
    buffers[k]=b;offsets[k]=Math.max(0,(i-256)/b.sampleRate);
   }catch(e){}
  })).then(()=>buffers);
  return loading;
 }
 function formant(ctx,kind,volume){
  let t=ctx.currentTime+.01,d=kind==='faa'?.34:.42,amp=Math.max(0,volume)*.11;
  if(!amp)return;
  let env=ctx.createGain();env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(amp,t+.045);env.gain.exponentialRampToValueAtTime(.0001,t+d);env.connect(ctx.destination);
  let osc=ctx.createOscillator();osc.type='sawtooth';osc.frequency.setValueAtTime(kind==='faa'?230:330,t);osc.frequency.linearRampToValueAtTime(kind==='faa'?370:210,t+d*.42);osc.frequency.exponentialRampToValueAtTime(kind==='faa'?160:115,t+d);
  for(let [freq,q,level] of [[kind==='faa'?820:680,4,.6],[kind==='faa'?1250:1120,6,.3]]){
   let f=ctx.createBiquadFilter(),g=ctx.createGain();f.type='bandpass';f.frequency.value=freq;f.Q.value=q;g.gain.value=level;osc.connect(f);f.connect(g);g.connect(env);
  }
  if(kind==='faa'){
   let b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.09),ctx.sampleRate),a=b.getChannelData(0);
   for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);
   let n=ctx.createBufferSource(),f=ctx.createBiquadFilter();n.buffer=b;f.type='highpass';f.frequency.value=1300;n.connect(f);f.connect(env);n.start(t);
  }
  osc.start(t);osc.stop(t+d);
 }
 function clip(ctx,key,volume,rate,duration){
  let b=buffers[key];if(!b)return false;
  let t=ctx.currentTime+.01,src=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter(),offset=offsets[key]||0,d=Math.min(duration,(b.duration-offset)/rate);
  src.buffer=b;src.playbackRate.value=rate;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0001,volume*.16),t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  f.type='lowpass';f.frequency.value=2600;src.connect(f);f.connect(g);g.connect(ctx.destination);src.start(t,offset,d*rate);return true;
 }
 return {decodeAll,play(ctx,kind,volume){
  decodeAll(ctx);if(!volume||(lastContext===ctx&&ctx.currentTime-lastReaction<.18))return;lastReaction=ctx.currentTime;lastContext=ctx;
  count++;
  if(kind==='gate'){formant(ctx,'faa',volume);return}
  if(kind==='win'){if(!clip(ctx,'laugh',volume,1.06,.85))formant(ctx,'faa',volume);return}
  if(count%3===0&&clip(ctx,'ahhh',volume,1.1,.58))return;
  formant(ctx,count%2?'aaag':'faa',volume);
 }};
})();
