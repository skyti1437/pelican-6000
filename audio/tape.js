import {SR,buffer,impulse,note,noise,toneKey} from './voices.js'
import {themes} from './score.js'
import {soft} from '../src/beat/timeline.js'
export const tapeSpec={bpm:151.2,shift:4,rate:.7937,room:4.2,lowpass:4000,wowHz:.48,cents:5.6,loopStart:2.5,loopLength:.25,repetitions:4}
const rawBeat=60/tapeSpec.bpm,ratio=2*rawBeat
function layer(c,b,at,g,pan,out){
 const s=c.createBufferSource(),v=c.createGain(),p=c.createStereoPanner()
 s.buffer=b;v.gain.value=g;p.pan.value=pan;s.connect(v).connect(p).connect(out);s.start(at)
}
async function record(){
 // Write in concert D minor, print the entire master four semitones high.
 const c=new OfflineAudioContext(2,Math.ceil((ratio*6+.28)*SR),SR),cache=new Map()
 const gate=c.createConvolver(),back=c.createGain()
 gate.normalize=false;gate.buffer=impulse(.183,2.25,2018,.51);back.gain.value=.56
 gate.connect(back).connect(c.destination)
 function put(t,v,n,d,g,p=0,bend=0){
  const e={voice:v,n:n+4,d:d*ratio,bend},key=toneKey(e)
  if(!cache.has(key))cache.set(key,buffer(note(e)))
  layer(c,cache.get(key),t*ratio,g,p,c.destination)
  if(v==='gated')layer(c,cache.get(key),t*ratio,g*.96,-.28,gate)
 }
 // Dm9, Fmaj7/A, B-flat major nine, Gm9, C6/9, Dm9.
 const chords=[[50,53,57,60,64],[45,53,57,60,64],[46,53,57,62,65],[43,50,53,58,65],[48,52,55,57,62],[50,53,57,60,64]]
 chords.forEach((ns,j)=>{
  ns.forEach((n,k)=>put(j+.008*k,'ep',n,1.16,.047-.0022*k,-.52+.21*k))
  if(j%2===0)ns.slice(1,4).forEach((n,k)=>put(j+.756+.011*k,'ep',n,.26,.025,.42))
 })
 const bass=[38,45,33,36,34,41,31,38,36,43,38,45]
 bass.forEach((n,i)=>put(i*.5,'fretless',n,i%2?.37:.49,i%2?.079:.111,-.02,i%4===0?-2:0))
 // A lightly swung sax answer. The first accent of bar two's second beat
 // is also the needle-catch: it must survive even when heard alone.
 for(const [bar,id] of [0,5,2].entries())themes[id].forEach(([t,n,d],j)=>{
  let time=t+bar*2+((t%.5===.25)?.019:0)
  put(time,'sax',n,d+.049,j%3?.086:.103,.17,j===0?-1.45:0)
 })
 for(let b=0;b<3;b++){
  const t=2*b
  for(let j=0;j<8;j++)put(t+.25*j+(j%2?.02:0),'hat',79,.13,j%2?.024:.013,.46)
  for(let j of [0,.756,1.25])put(t+j,'kick',34,.42,j===0?.138:.087)
  for(let j of [.5,1.5])put(t+j,'gated',62,.205,.066,-.21)
 }
 return c.startRendering()
}
async function deck(raw){
 const c=new OfflineAudioContext(2,SR*6,SR)
 const filter=c.createBiquadFilter(),spring=c.createConvolver(),wet=c.createGain(),dry=c.createGain()
 filter.type='lowpass';filter.frequency.value=tapeSpec.lowpass;filter.Q.value=-1
 spring.normalize=false;spring.buffer=impulse(tapeSpec.room,5.9,1987,.18)
 dry.gain.value=.76;wet.gain.value=.87
 filter.connect(dry).connect(c.destination);filter.connect(spring).connect(wet).connect(c.destination)
 const wow=c.createOscillator(),wowDepth=c.createGain()
 wow.frequency.value=tapeSpec.wowHz;wowDepth.gain.value=tapeSpec.cents
 wow.connect(wowDepth);wow.start(0)
 // Varispeed is actual buffer transport, not a pitch shifter. Re-cue after
 // the opening slowdown to avoid carrying an onset offset through the bar.
 const play=(t,end,offset,first)=>{
  const s=c.createBufferSource(),amp=c.createGain()
  s.buffer=raw;s.playbackRate.setValueAtTime(first?1:tapeSpec.rate,t)
  if(first)s.playbackRate.exponentialRampToValueAtTime(tapeSpec.rate,.278)
  else{
   s.playbackRate.setValueAtTime(tapeSpec.rate,5.71)
   s.playbackRate.exponentialRampToValueAtTime(1,6)
  }
  wowDepth.connect(s.detune);s.connect(amp).connect(filter)
  amp.gain.setValueAtTime(first?1:0,t)
  if(!first)amp.gain.linearRampToValueAtTime(1,t+.035)
  amp.gain.setValueAtTime(1,end-(first?.026:.009));amp.gain.linearRampToValueAtTime(0,end)
  s.start(t,offset);s.stop(end)
 }
 play(0,.45,0,true);play(.414,6,.414*ratio,false)
 const hiss=c.createBufferSource(),h=c.createGain(),hp=c.createBiquadFilter()
 hiss.buffer=buffer(noise(1642,SR*6));h.gain.value=.0036;hp.type='highpass';hp.frequency.value=1680
 hiss.connect(h).connect(hp).connect(filter);hiss.start()
 return c.startRendering()
}
export async function printTape(){
 const raw=await record(),plain=await deck(raw)
 const music=new AudioBuffer({numberOfChannels:2,sampleRate:SR,length:SR*6})
 // Cut the printed return as well as the dry bus. Crossfade BEFORE each
 // join, then the attack at the cut stays on sample zero of the picture beat.
 const offset=SR*2.5,n=SR/4,xf=228
 for(let ch=0;ch<2;ch++){
  let a=plain.getChannelData(ch),y=music.getChannelData(ch);y.set(a)
  for(let j=0;j<4;j++){
   const pos=offset+j*n
   y.set(a.subarray(offset,offset+n),pos)
   for(let i=0;i<xf;i++){
    const w=soft(0,xf-1,i),right=j===3?offset+4*n:offset
    y[pos+n-xf+i]=a[offset+n-xf+i]*(1-w)+a[right-xf+i]*w
   }
  }
  for(let i=0;i<SR*.024;i++){const k=y.length-1-i;y[k]*=soft(0,.024*SR,i)}
  for(let i=0;i<80;i++)y[i]*=i/80
 }
 return {raw,plain,music,rawBeat,xf}
}
