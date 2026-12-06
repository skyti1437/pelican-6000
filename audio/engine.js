import {SR,note,buffer,toneKey,impulse} from './voices.js'
import {score} from './score.js'
import {printTape} from './tape.js'
import {DURATION,clamp,soft} from '../src/beat/timeline.js'
import {mix} from './mix.js'

// Construct the instrument bank once. The browser schedules the individual
// notes live. Only the mall tape is printed in advance for varispeed playback.
let preparation
export function prepare(yielding=true){
 return preparation??=(async()=>{
  const events=score(),samples=new Map(),job=printTape()
  let time=performance.now()
  for(let e of events){
   if(e.voice==='tape')continue
   const key=toneKey(e)
   if(!samples.has(key))samples.set(key,buffer(note(e)))
   if(yielding&&performance.now()-time>32){
    await new Promise(resolve=>setTimeout(resolve,0));time=performance.now()
   }
  }
  const tape=await job
  const ir=impulse(1.36,5.3,6000,.265)
  let size=0;for(let a of samples.values())size+=a.length*4
  return {events,samples,ir,tape,size}
 })()
}
function curve(){
 const a=new Float32Array(32769)
 for(let i=0;i<a.length;i++){
  const x=(2*i/(a.length-1)-1)*mix.gain
  a[i]=.86*Math.tanh(x/.86)
 }
 return a
}
const shaping=curve()
export function perform(c,bank,{from=0,to=DURATION,epoch=0,destination=c.destination,rolling=false}={}){
 const sum=c.createGain(),room=c.createConvolver(),tone=c.createBiquadFilter(),shaper=c.createWaveShaper(),out=c.createGain(),send=c.createGain()
 const tail=c.createGain(),all=new Set(),stopAt=epoch+to-from
 tone.type='highpass';tone.frequency.value=27;tone.Q.value=-3
 room.normalize=false;room.buffer=bank.ir
 send.connect(room).connect(tail).connect(sum)
 shaper.curve=shaping
 sum.connect(tone).connect(shaper).connect(out).connect(destination)
 // Keep the chip plate dry and the chair silent after the third shutter.
 for(let [a,b,g,h] of [[94.76,95,1,0],[100.99,101.06,0,1],[133.24,133.75,1,0]]){
  if(a>=to)break
  const start=epoch+Math.max(a-from,0),end=epoch+Math.max(0,b-from)
  if(b<=from){tail.gain.value=h;continue}
  tail.gain.setValueAtTime(g+(h-g)*clamp((from-a)/(b-a)),start);tail.gain.linearRampToValueAtTime(h,end)
 }
 if(rolling&&from>0){
  out.gain.setValueAtTime(0,epoch)
  out.gain.linearRampToValueAtTime(1,epoch+.0045)
 }
 if(to<DURATION){
  out.gain.setValueAtTime(1,Math.max(epoch,stopAt-.018))
  out.gain.linearRampToValueAtTime(0,stopAt)
 }
 let cursor=0,disposed=false,scheduled=0
 function fill(t){
  if(disposed)return
  for(;cursor<bank.events.length;cursor++){
   const e=bank.events[cursor]
   if(e.at>=to||e.at>t)break
   if(e.at+e.d<=from)continue
   const abs=Math.max(e.at,from),when=epoch+abs-from
   const late=rolling?Math.max(0,c.currentTime-when):0
   const offset=abs-e.at+late
   if(offset>=e.d)continue
   const src=c.createBufferSource(),vol=c.createGain()
   src.buffer=e.voice==='tape'?bank.tape.music:bank.samples.get(toneKey(e))
   if(!src.buffer)throw Error('Missing instrument '+e.voice)
   const ensemble=e.scene===21&&!['flash','lastBell'].includes(e.tag)
   const dim=ensemble?1-.9*soft(129.5,133.12,abs):1
   vol.gain.value=e.g*mix.levels[e.scene]*dim
   if(ensemble&&e.at+e.d>129.5){
    vol.gain.setValueAtTime(vol.gain.value,when)
    vol.gain.linearRampToValueAtTime(e.g*mix.levels[21]*(1-.97*soft(129.5,133.12,e.at+e.d)),when+e.d-offset)
   }
   src.connect(vol)
   let p=vol
   if(src.buffer.numberOfChannels===1){
    p=c.createStereoPanner();p.pan.value=e.pan;vol.connect(p)
   }
   p.connect(sum)
   if(e.wet){
    const aux=c.createGain();aux.gain.value=e.wet;p.connect(aux).connect(send)
   }
   src.start(when+late,offset);src.stop(Math.min(stopAt,when+e.d-(abs-e.at)))
   if(rolling){all.add(src);src.onended=()=>all.delete(src)}
   scheduled++
  }
 }
 fill(rolling?from+1.45:to)
 let timer=rolling?setInterval(()=>fill(from+c.currentTime-epoch+1.45),175):0
 return {out,epoch,from,to,get scheduled(){return scheduled},dispose(){
  if(disposed)return
  disposed=true;clearInterval(timer)
  const now=c.currentTime
  out.gain.cancelScheduledValues(now);out.gain.setTargetAtTime(0,now,.0022)
  for(let src of all){src.onended=null;src.stop(now+.014)}
  all.clear();setTimeout(()=>{out.disconnect();send.disconnect();sum.disconnect();room.disconnect()},46)
 }}
}
export async function render(bank,from=0,to=DURATION){
 const c=new OfflineAudioContext(2,Math.round(SR*(to-from)),SR)
 perform(c,bank,{from,to})
 return c.startRendering()
}
