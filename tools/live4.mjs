import {browser,result} from './env.mjs'
import {page} from './page.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {SR} from '../audio/voices.js'
const dir=result+(process.argv.includes('--final')?'/final':'/stage-4'),wav=fs.readFileSync(dir+'/六千年鹈鹕-立体声配乐.wav')
process.env.PELICAN_HTML=dir+'/放映页.html'
const browserInstance=await browser()
const coin=process.argv.includes('--coin'),quick=process.argv.includes('--quick')
// Starting two seconds earlier lets the convolver and filter settle.
const scene=coin?95:quick?106:0,seconds=coin?6:quick?8:137
const label=coin?'金币实录':quick?'磁带实录':'实时全片对照'
try{
 const p=await page(browserInstance),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.click('#play');await p.waitForFunction(()=>window.transport.job!=null)
 await p.evaluate(async()=>{
  const tr=window.transport,c=tr.context
  tr.pause()
  const v=document.getElementById('volume');v.value=1;v.dispatchEvent(new Event('input'))
  const worklet=`class Tap extends AudioWorkletProcessor{
   constructor(){super();this.n=0;this.a=new Float32Array(4096)}
   process(inputs){
    const y=inputs[0][0];if(!y)return true
    if(!this.n)this.start=currentFrame
    this.a.set(y,this.n);this.n+=y.length
    if(this.n===4096){this.port.postMessage({start:this.start,x:this.a});this.n=0}
    return true
   }
  } registerProcessor('probe',Tap)`
  await c.audioWorklet.addModule('data:text/javascript;charset=utf-8,'+encodeURIComponent(worklet))
  const tap=new AudioWorkletNode(c,'probe')
  tr.bus.connect(tap);tap.connect(c.destination)
  const length=139*c.sampleRate
  let start=-1,last=0
  const x=new Float32Array(length)
  tap.port.onmessage=({data:d})=>{
   if(start<0)start=d.start
   const dst=d.start-start
   if(dst>=0&&dst+d.x.length<=length)x.set(d.x,dst)
   last=d.start+d.x.length
  }
  window.capture={x,get start(){return start},get last(){return last},tap}
 })
 const test=await p.evaluate(scene=>{
  const tr=window.transport
  tr.choose('full',scene?scene-2:0,true)
  const first=Math.round((tr.job.epoch+(scene?2:0))*tr.context.sampleRate)
  const clock=window.displayLog=[]
  let last=-1
  function note(){
   const t=tr.clock(),pos=tr.frame
   if(t-last>=.095){clock.push([t,pos/60]);last=t}
   if(tr.playing)requestAnimationFrame(note)
  }
  requestAnimationFrame(note)
  return {first,rate:tr.context.sampleRate,scene}
 },scene)
 console.log('Capturing actual live graph',test)
 assert.equal(test.rate,SR)
 await p.waitForFunction(({scene,seconds})=>scene?window.transport.t>scene+seconds-.07:!window.transport.playing&&window.transport.t>=136.99,{timeout:185000,polling:250},{scene,seconds})
 await new Promise(resolve=>setTimeout(resolve,230))
 const capture=await p.evaluate(({first,seconds})=>{
  const t=window.transport,cap=window.capture
  const at=first-cap.start,sec=seconds,frames=[]
  for(let i=0;i<sec*2;i++){
   const index=at+i*24000
   let s='',bytes=new Uint8Array(cap.x.buffer,index*4,4096*4)
   s=String.fromCharCode(...bytes)
   frames.push(btoa(s))
  }
  const flags=[cap.start,cap.last,t.t,t.playing]
  t.pause()
  return {frames,flags,clock:window.displayLog}
 },{...test,seconds})
 const rows=[]
 for(let [j,src] of capture.frames.entries()){
  const t=j*.5+test.scene,a=Buffer.from(src,'base64'),index=Math.round(t*SR)
  let x2=0,y2=0,xy=0,err=0,max=0
  for(let k=0;k<4096;k++){
   let x=a.readFloatLE(k*4),y=wav.readIntLE(44+6*(k+index),3)/8388607
   x2+=x*x;y2+=y*y;xy+=x*y;err+=(x-y)**2;max=Math.max(max,Math.abs(x-y))
  }
  const corr=y2>1e-8?xy/Math.sqrt(x2*y2):1
  rows.push({t,correlation:corr,liveRMS:Math.sqrt(x2/4096),offlineRMS:Math.sqrt(y2/4096),error:Math.sqrt(err/4096),max})
 }
 const offsets=capture.clock.filter(([t])=>t>test.scene+.16&&t<136.94).map(([t,x])=>Math.abs(t-x)).sort((a,b)=>a-b)
 const summary={rate:test.rate,seconds,blocks:rows.length,samplesPerBlock:4096,clockProbes:offsets.length,
  medianFrameErrorMs:offsets[Math.floor(offsets.length*.5)]*1000,p95FrameErrorMs:offsets[Math.floor(offsets.length*.95)]*1000,worstFrameErrorMs:offsets.at(-1)*1000,
  minCorrelation:Math.min(...rows.map(x=>x.correlation)),maxRMSError:Math.max(...rows.map(x=>x.error)),errors}
 const report={summary,rows,clock:capture.clock}
 fs.writeFileSync(dir+'/review/'+label+'.json',JSON.stringify(report,null,2))
 console.log(summary,'worst',rows.sort((a,b)=>b.error-a.error).slice(0,2),capture.flags)
 assert(!errors.length)
 assert(summary.minCorrelation>.98&&summary.maxRMSError<.008)
 assert(summary.p95FrameErrorMs<62)
}finally{await browserInstance.close()}
// All files have been flushed and browser children have closed.
process.exit(0)
