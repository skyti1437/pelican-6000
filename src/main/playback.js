import {chapters,current,DURATION,clamp} from '../beat/timeline.js'
import {names} from '../scenes/index.js'
import {palette} from '../../audio/score.js'
import {prepare,perform} from '../../audio/engine.js'
import {SR} from '../../audio/voices.js'
export function attachSound(mount){
const ranges={full:[0,DURATION],early:[0,41],world:[41,71],drama:[71,95],screen:[95,125],tape:[106,114],outro:[125,137]}
const $=id=>document.getElementById(id),art=$('art'),play=$('play'),select=$('scene'),scrub=$('scrub')
const pills=Array.from(document.querySelectorAll('[data-cut]'))
for(const [i,[number]] of chapters.entries()){
 let opt=document.createElement('option')
 opt.value=i;opt.textContent=(i&&i<21?number+'　':'')+names[i];select.append(opt)
}
const fmt=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':')
let ctx,master,job,raf,bank,mode='full',a=0,b=137,cursor=0,playing=false,muted=false,volume=.86,generation=0,shown=-1
const rate=60,now=()=>{
 if(!job)return cursor
 const age=ctx.currentTime-job.epoch
 // Web Audio measures time at the render head. Display the sample which
 // has reached the output device, even when a heavy painting misses a frame.
 let dac=ctx.currentTime-Math.min(.27,(ctx.baseLatency||0)+(ctx.outputLatency||0))
 const ts=ctx.getOutputTimestamp?.()
 if(ts?.contextTime>0&&ts.performanceTime>0&&performance.now()-ts.performanceTime<280){
  const stamp=ts.contextTime+Math.max(0,performance.now()-ts.performanceTime)/1000
  if(stamp<=ctx.currentTime+.005&&stamp>=ctx.currentTime-.32)dac=stamp
 }
 return clamp(job.from+Math.max(0,Math.min(age,dac-job.epoch)),a,b)
}
// Centre the nearest exposure on the expected end of this paint. The
// estimate follows the cost of the current plate and never advances a seek.
let drawCost=.008
function paint(force=false){
 const live=playing&&job&&cursor>job.from
 const target=live?Math.round((cursor+drawCost)*rate):Math.floor(cursor*rate+1e-7)
 const frame=Math.min(target,Math.round(b*rate)-1)
 if(shown!==frame||force){
  shown=frame;const i=current(frame/rate)+1,stamp=performance.now()
  window.film.renderAt(frame/rate);select.value=i
  if(live)drawCost=.84*drawCost+.16*clamp((performance.now()-stamp)/1000,.001,.024)
  $('instrument').textContent=palette[i];$('clock').textContent=fmt(frame/rate)
 }
 const local=cursor-a
 $('now').textContent=fmt(local)
 $('frame').textContent=String(Math.floor(local*rate+1e-7)%rate).padStart(2,'0')
 scrub.value=local;scrub.style.setProperty('--pos',local/(b-a)*100+'%')
}
function sound(){
 const off=muted||volume===0
 if(master)master.gain.setTargetAtTime(off?0:volume,ctx.currentTime,.006)
 $('mute').setAttribute('aria-pressed',String(off));$('mute').setAttribute('aria-label',off?'开启声音':'静音')
 $('volume').value=off?0:volume;$('volume').style.setProperty('--pos',(off?0:volume*100)+'%')
}
function state(value){
 playing=value;play.dataset.playing=String(value)
 play.setAttribute('aria-label',value?'暂停':'播放')
 $('soundState').textContent=value?'播放中':'已暂停'
}
function halt(){
 generation++;cancelAnimationFrame(raf);job?.dispose();job=null;state(false)
}
function pause(){if(playing)cursor=now();halt();paint()}
function tick(){
 if(!playing||!job)return
 cursor=Math.max(cursor,now());paint()
 if(cursor>=b){halt();return}
 raf=requestAnimationFrame(tick)
}
async function run(){
 if(!ctx){
  ctx=new AudioContext({sampleRate:SR,latencyHint:'interactive'})
  master=ctx.createGain();master.gain.value=muted?0:volume;master.connect(ctx.destination)
  sound()
 }
 const id=++generation
 state(true)
 try{
  if(ctx.state!=='running')await ctx.resume()
  if(id!==generation)return
  job=perform(ctx,bank,{from:cursor,to:b,epoch:ctx.currentTime+.046,destination:master,rolling:true})
  raf=requestAnimationFrame(tick)
 }catch(err){
  halt();$('soundState').textContent='请点播放以开启声音';console.error(err)
 }
}
function set(t,resume=playing){
 halt();cursor=clamp(t,a,b);paint(true)
 if(resume&&cursor<b)run()
}
function choose(id,t=0,resume=false){
 if(!ranges[id])return
 mode=id;[a,b]=ranges[id];scrub.max=b-a;$('total').textContent=' / '+fmt(b-a)
 for(const pill of pills)pill.setAttribute('aria-pressed',String(pill.dataset.cut===id))
 set(a+t,resume)
}
function toggle(){if(playing)pause();else{if(cursor>=b)set(a,false);run()}}
function jump(d){let i=clamp(current(cursor)+1+d,0,chapters.length-1);choose('full',chapters[i][1],playing)}
play.onclick=toggle;art.onclick=toggle
$('back').onclick=()=>jump(-1);$('next').onclick=()=>jump(1)
$('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('viewer').requestFullscreen()
$('restart').onclick=()=>set(a)
$('mute').onclick=()=>{if(volume===0){volume=.86;muted=false}else muted=!muted;sound()}
$('volume').oninput=e=>{volume=+e.target.value;muted=false;sound()}
select.onchange=()=>choose('full',chapters[+select.value][1],playing)
let dragging=false,replay=false
scrub.onpointerdown=()=>{dragging=true;replay=playing;if(playing)pause()}
scrub.oninput=()=>set(a+Number(scrub.value),dragging?false:playing)
function finishSeek(){if(!dragging)return;dragging=false;if(replay&&cursor<b)run()}
window.addEventListener('pointerup',finishSeek);window.addEventListener('pointercancel',finishSeek)
for(let pill of pills)pill.onclick=()=>choose(pill.dataset.cut,0,true)
document.addEventListener('keydown',e=>{
 if(!window.film||e.target.tagName==='SELECT'||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  if(e.target.id==='volume')return
  e.preventDefault();set((playing?now():cursor)+(e.key==='ArrowRight'?1:-1))
 }
 if(e.key===','||e.key==='.'){
  e.preventDefault();if(playing)pause();set((Math.round(cursor*rate)+(e.key===','?-1:1))/rate,false)
 }
 if(e.key.toLowerCase()==='m')$('mute').click()
})
window.ready=Promise.all([mount(art),prepare()]).then(([film,library])=>{
 bank=library;window.film=film
 window.transport={choose,toggle,pause,set:t=>choose('full',t),get playing(){return playing},get t(){return cursor},
   get mode(){return mode},get context(){return ctx},get bus(){return master},get job(){return job},get frame(){return shown},clock:now}
 choose('full');sound();$('viewer').classList.add('ready');$('waiting').remove();document.querySelector('main').inert=false
 return true
}).catch(e=>{$('waiting').textContent='载入失败，请在支持 Web Audio 的浏览器中打开';throw e})
}
