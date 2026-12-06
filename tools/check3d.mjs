import {browser,result} from './env.mjs'
import {page} from './page.mjs'
import {start,clock} from '../src/beat/timeline.js'
import {modes,duration,originalTime} from '../src/beat/cuts3d.js'
import {bridgeY,muralTime} from '../src/beat/stage3.js'
import {wayangTime} from '../src/beat/stage3b.js'
import {scopeCentre} from '../src/beat/stage3c.js'
import {story as original,gap,shake,jump,tapeTime} from '../src/beat/stage3d.js'
import {story as finished,edgeZoom} from '../src/beat/final.js'
const finalCut=process.argv.includes('--final'),story=finalCut?finished:original
import {artwork,svgAt} from '../src/scenes/code/model.js'
import {coins} from '../src/scenes/arcade.js'
import {vortexAngle} from '../src/scenes/starry/sky.js'
import {shock,wobble,bell} from '../src/scenes/scream/traveller.js'
import {traceFrame} from '../src/rig/trace.js'
import {fault,grip,dial,illuminate,exposure} from '../src/beat/oscillator.js'
import {tally} from '../src/scenes/maya/scribe.js'
import {bow,dip,fall,impact,glance} from '../src/beat/gestures3b.js'
import {axles,wheel} from '../src/rig/pose.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir=result+(finalCut?'/final':'/stage-3d'),dest=dir+'/review'
fs.mkdirSync(dest,{recursive:true})
process.env.PELICAN_HTML=dir+'/放映页.html'
const qa={motion:[],cuts:[],errors:[],external:[]}
if(finalCut){
 let top=-Infinity,bottom=Infinity,frames=0
 for(let f=0;f<125*60;f++){
  const t=f/60,i=Math.max(0,Math.floor((t-5)/6)),s=story(i,t-start(i))
  if(s.l>=1920)continue
  frames++;top=Math.max(top,s.ay);bottom=Math.min(bottom,s.ay+(1000+(s.bleed||0))*s.k)
 }
 assert(top<=1e-6&&bottom>=1080-1e-6)
 const frame=story(0,0)
 assert(Math.abs(frame.l-960)<1e-6&&Math.abs(frame.ay+805*frame.k-540-305*edgeZoom)<1e-6)
 qa.coverage={top,bottom,frames,firstBinding:{time:5,x:frame.l,y:frame.ay+805*frame.k}}
}
for(let i=0;i<20;i++){
 const edges=[]
 for(let u of [0,6]){
  const s=story(i,u),z=clock(start(i)+u)
  const row={u,x:s.ax+s.x*s.k,y:s.ay+s.y*s.k,phase:s.p.phase}
  const level=finalCut?540+305*edgeZoom:z.road
  assert(Math.abs(row.x-z.center)<.0001&&Math.abs(row.y-level)<.0001&&Math.abs(row.phase-z.phase)<.0001)
  assert.equal(s.scale,1);assert.equal(s.angle,0);edges.push(row)
 }
 let last=0,speed=0,min=1e9,max=0,peakAngle=0,contactError=0,prev
 for(let j=0;j<=360;j++){
  const s=story(i,j/60),x=s.ax+s.k*s.x,y=s.ay+s.k*s.y,k=s.k*s.scale
  if(prev)speed=Math.max(speed,Math.hypot(x-prev[0],y-prev[1]))
  prev=[x,y]
  peakAngle=Math.max(peakAngle,Math.abs(s.angle-last));last=s.angle
  min=Math.min(min,k);max=Math.max(max,k)
  assert(Number.isFinite(x+y+k)&&k>0)
  if(i===5){
   // An independent fine sampling of both tyre arcs tests the numerical solver.
   for(const ax of axles){
    const r=wheel*s.scale,X=s.x+s.scale*ax*Math.cos(s.angle)+r*Math.sin(s.angle)
    const Y=s.y+s.scale*ax*Math.sin(s.angle)-r*Math.cos(s.angle)
    let gap=Infinity
    for(let a=-90;a<=90;a+=.25){
     const theta=a*Math.PI/180
     gap=Math.min(gap,bridgeY(X+r*Math.sin(theta))-Y-r*Math.cos(theta))
    }
    contactError=Math.max(contactError,Math.abs(gap))
   }
  }
 }
 const limit=({9:18.8,15:55,16:22,17:45})[i]??18
 assert(speed<limit,'chapter '+(i+1)+' position delta '+speed);assert(peakAngle<.04);assert(contactError<.01)
 qa.motion.push({chapter:i+1,edges,smallestScale:min,largestScale:max,maxProjectedPxPerFrame:speed,maxRotationPerFrame:peakAngle,...(i===5?{contactError}:{} )})
}
const still=story(1,2.60)
for(let k=260;k<=348;k++){
 const s=story(1,k/100);assert.equal(s.x,still.x);assert.deepEqual(s.p,still.p)
}
let previous=0
for(let k=0;k<=600;k++){const t=muralTime(k/100);assert(t>=previous);previous=t}
qa.still={chapter:2,from:13.6,until:14.48,checks:89}
if(!finalCut)for(const [key,ranges] of Object.entries(modes)){
 const length=duration(ranges)
 assert.equal(length,key==='full'?137:key==='reel'?33:9)
 for(let j=0;j<length*60;j++)assert(Math.abs(originalTime(ranges,j/60)-ranges[0][0]-j/60)<.00001)
 qa.cuts.push({key,length})
}
// Every chapter shares the same contact points and crank at the exact binding.
qa.bindings=[]
for(let i=1;i<=20;i++){
 const left=story(i-1,6),right=story(i,0)
 const compare=s=>[s.x*s.k+s.ax,s.y*s.k+s.ay,s.p.spin,s.p.phase,s.k,s.angle,s.scale,
 ...s.p.legs.flatMap(({pedal,ankle,knee})=>[pedal.x,pedal.y,ankle.x,ankle.y,knee.x,knee.y])]
 const a=compare(left),b=compare(right),delta=Math.max(...a.map((v,j)=>Math.abs(v-b[j])))
 const edge=Math.abs(left.r-right.l)
 assert(delta<1e-7&&edge<1e-7)
 qa.bindings.push({t:start(i),maxDelta:delta,openingGap:edge})
}
const exposures=new Set(),cameraSteps=new Set(),sceneFrame=t=>story(9,t)
for(let n=0;n<360;n++){
 let t=n/60,s=sceneFrame(t),expected=Math.floor(n/6)/10
 assert.equal(wayangTime(t),expected)
 assert.deepEqual(s.p,sceneFrame(expected).p)
 assert.equal(tally(t),Math.floor(t))
 exposures.add(s.actorU);cameraSteps.add(s.ax.toFixed(9))
}
assert.equal(tally(6),6)
assert.equal(exposures.size,60);assert.equal(cameraSteps.size,360)
assert(dip(2.3)===1&&bow(2.3)===0&&bow(2.9)===1)
const hit=Array.from({length:50},(_,i)=>i/60+3.95).find(t=>fall(t).y>=805)
assert(hit>=4.3&&hit<4.5&&Math.abs(fall(impact).y-805)<1e-6)
assert(glance(1.98)===0&&glance(2.5)===1&&glance(6)===1)
qa.gags={marks:[0,1,2,3,4,5,6].map(tally),wayangPoses:exposures.size,wayangCamera:cameraSteps.size,firstImpact:hit}
// Test the painting's phase against the mechanical wheel, independently of the title clock.
let phaseError=0,satelliteError=0
for(let j=120;j<=240;j++){
 const u=j/60,spin=story(11,u).p.spin
 phaseError=Math.max(phaseError,Math.abs(vortexAngle(u)-spin))
 satelliteError=Math.max(satelliteError,Math.abs(vortexAngle(u,true)-spin+Math.PI/2))
}
assert(phaseError<1e-8&&satelliteError<1e-8)
assert.equal(bell(2),1);assert.equal(shock(2.04),0);assert.equal(shock(2.42),1)
assert(wobble(2.125)>.95&&wobble(2.375)<-.7&&wobble(3.9)===0)
assert.equal(fault(2),0);assert.equal(fault(2.25),1);assert.equal(fault(2.5),0)
assert(grip(2.25)===1&&dial(2.25)>dial(1.97))
assert(exposure(-1/60,0)===0&&exposure(0,0)===1&&exposure(0,400)===0&&exposure(.19,493)===1)
assert.deepEqual(traceFrame(story(13,6).p),traceFrame(story(14,0).p))
let largest=0,count=0
for(let j=96;j<=252;j++){
 const s=story(14,j/60),paths=traceFrame(s.p)
 if(j===150)assert.deepEqual(illuminate(paths,s.u,false),paths)
 for(const {pts} of illuminate(paths,s.u)){
  for(const [x,y] of pts){
   const r=Math.hypot(s.x+s.scale*x-scopeCentre.x,s.y+s.scale*y-scopeCentre.y)
   assert(Number.isFinite(r)&&r<scopeCentre.r,'clipped trace '+r)
   largest=Math.max(r,largest);count++
  }
 }
}
qa.performance={phaseError,satelliteError,phaseSamples:121,ring:bell(2),surprise:shock(2.42),reset:2.5,
 identicalAtBinding:true,scope:{checkedPoints:count,maximumRadius:largest,glassRadius:scopeCentre.r}}

// The animation cels may be held. The camera and the page retain 60 Hz.
qa.cels=[]
for(let [i,fps] of [[15,12],[16,8]]){
 const phases=new Set(),camera=new Set()
 for(let n=0;n<360;n++){
  const t=n/60,s=story(i,t),v=Math.floor(n*fps/60)/fps
  assert.equal(s.actorU,v)
  assert.deepEqual(s.p,story(i,v).p)
  phases.add(s.actorU);camera.add(s.ax.toFixed(9))
 }
 assert.equal(phases.size,6*fps);assert.equal(camera.size,360)
 qa.cels.push({chapter:i+1,exposures:phases.size,camera:camera.size})
}
const game=[]
for(let n=0;n<=72;n++){
 const u=n/12,s=story(15,u),h=jump(u),pit=gap(u)
 assert.equal(coins(u),u>=3?1:0)
 assert.equal(s.y,805-h)
 if(h===0)for(const x of axles)assert(s.x+x<=pit.left||s.x+x>=pit.right,'wheel over water')
 else game.push({t:u,aboveRoad:h,coins:coins(u)})
}
assert.equal(jump(3),151);assert.equal(jump(2.5)+jump(3.5),0);qa.jump=game
const sweeps=Array.from({length:37},(_,j)=>shake(3+j/60))
assert.equal(sweeps.filter((s,i)=>i>0&&s.x>1&&sweeps[i-1].x<=1).length,3)
assert.deepEqual(shake(2.99),{x:0,y:0});assert.deepEqual(shake(3.6),{x:0,y:0})
qa.nudges=sweeps
for(let k=0;k<15;k++){
 const a=story(17,2.5+k/60)
 for(let j=1;j<4;j++){
  const z=story(17,2.5+(k+15*j)/60)
  assert.equal(z.actorU,a.actorU);assert.equal(z.x,a.x);assert.deepEqual(z.p,a.p)
  assert.notEqual(z.ax,a.ax)
 }
}
assert.equal(tapeTime(5.6),5.6);qa.vapor={repeats:4,frames:15,returnAt:5.6}
const hero=story(19,3.95),svg=svgAt(hero.p),paths=artwork(hero.p)
assert.equal(new Set(paths.map(v=>v.id)).size,paths.length)
for(let i=0;i<=360;i++){
 const a=artwork(story(19,i/60).p)
 assert.equal(a.length,paths.length)
 assert(a.every((r,k)=>r.id===paths[k].id&&!/NaN|Infinity|undefined/.test(r.d)&&(!r.m||r.m.every(Number.isFinite))))
}
assert(story(19,4.6).x>story(19,4).x+50)

const b=await browser()
try{
 const p=await page(b)
 p.on('pageerror',e=>qa.errors.push(e.message))
 p.on('request',r=>{if(/^https?:/i.test(r.url()))qa.external.push(r.url())})
 qa.svg=await p.evaluate(async svg=>{
  const doc=new DOMParser().parseFromString(svg,'image/svg+xml')
  if(doc.querySelector('parsererror,script,image,foreignObject'))throw Error('Invalid SVG')
  const elem=Array.from(doc.querySelectorAll('path')),lens=elem.map(el=>el.getTotalLength())
  if(!lens.every(x=>x>0&&Number.isFinite(x)))throw Error('Empty SVG contour')
  const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  await img.decode()
  const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height
  const g=cv.getContext('2d');g.drawImage(img,0,0)
  const d=g.getImageData(0,0,cv.width,cv.height).data
  let area=0,border=0
  for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(d[(y*cv.width+x)*4+3]>32){
   area++
   if(!x||!y||x+1===cv.width||y+1===cv.height)border++
  }
  return {paths:elem.length,gradients:doc.querySelectorAll('linearGradient').length,width:img.width,height:img.height,area,border}
 },svg)
 assert.equal(qa.svg.paths,paths.length);assert.equal(qa.svg.border,0);assert(qa.svg.area>180000)
 qa.repeated=await p.evaluate(async()=>{
  const frames=[0,1.75,5,8,13.65,14.2,20,26.14,31.1,32.62,38.06,41,44.2,47,50.1,55.42,61.67,68.93,69.5,
   ...[71,77,83,89,95,101,107,113,119,125].flatMap(t=>[-.72,-.18,-1/60,0,1/60,.4,.95,1.55,1.99,2,2.125,2.37,2.5,3.05,3.81,4.33,5.54].map(z=>t+z)),
   ...Array.from({length:25},(_,j)=>89+(j-12)/60),91.26666666666667,96.5,98.15,104.1,110.15,113,116.13,119,122.95,123.85,125,125.84,126.5,128.3,134.4,136.4,137]
  if(document.title.includes('完整版')){
   frames.push(.3,.55,1.42,1.61,1.8,1.97,2.21,2.39,2.57,2.66,2.75,2.98,3.15,3.41,3.68,3.86,4.6)
   for(let j=0;j<21;j++)frames.push(5+6*j-1/60,5+6*j,5+6*j+1/60)
   for(let j=0;j<=30;j++)frames.push(125+j*.4)
  }
  const unique=[...new Set(frames)].sort((a,b)=>a-b)
  const run=async t=>{
   const f=window.film;f.renderAt(t)
   const raw=f.canvas.getContext('2d').getImageData(0,0,1920,1080).data
   const h=new Uint8Array(await crypto.subtle.digest('SHA-256',raw))
   return Array.from(h,b=>b.toString(16).padStart(2,'0')).join('')
  }
  const results=[]
  for(const t of unique)results.push({t,sha256:await run(t)})
  for(const j of results.slice().reverse())j.identical=await run(j.t)===j.sha256
  return results
 })
 const bad=qa.repeated.filter(x=>!x.identical);assert.equal(bad.length,0,JSON.stringify(bad))
 qa.aperture=await p.evaluate(()=>{
  const f=window.film;f.renderAt(116.1)
  return [32,344,558,790,1045].map(y=>{
   const d=f.canvas.getContext('2d').getImageData(0,y,1920,1).data
   let cols=[]
   for(let j=0;j<1920;j++)if(d[j*4]+d[j*4+1]+d[j*4+2]>12)cols.push(j)
   return {y,left:cols[0],right:cols.at(-1),width:cols.at(-1)-cols[0]+1}
  })
 })
 for(const x of qa.aperture)assert(Math.abs(x.width-607.5)<=1.5&&x.left===1920-x.right-1)
 if(!finalCut){
 qa.controls=await p.evaluate(async()=>{
  const $=id=>document.getElementById(id),tr=window.transport
  const rows=[]
  for(const pill of document.querySelectorAll('[data-cut]')){
   pill.click()
   const autoplay=tr.playing
   $('play').click()
   rows.push({id:pill.dataset.cut,autoplay,paused:!tr.playing,t:tr.t,duration:+$('scrub').max})
  }
  $('scene').value='5';$('scene').dispatchEvent(new Event('change'))
  const jump=tr.t
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'.'}))
  const step=tr.t
  $('scrub').value='116.125';$('scrub').dispatchEvent(new Event('input'))
  const seek=tr.t
  tr.choose('reel',5.999);const end1=tr.t
  tr.choose('reel',6);const start2=tr.t
  tr.choose('reel',12);const start3=tr.t
  tr.choose('reel',32.995,true)
  await new Promise(resolve=>setTimeout(resolve,200))
  return {rows,jump,step,seek,end1,start2,start3,ended:!tr.playing,t:tr.t}
 })
 let x=qa.controls
 assert(x.rows.every(r=>r.autoplay&&r.paused&&r.duration===duration(modes[r.id])&&r.t===modes[r.id][0][0]))
 // Right endpoints are exclusive. A paused viewer holds the last encoded frame.
 assert(x.jump===29&&x.step===29+1/60&&x.seek===116.125&&x.ended&&x.start2===99.5&&x.start3===105.5,JSON.stringify(x))
 assert.equal(x.t,modes.reel[0][1]-1/60)
 qa.layout=[]
 for(const [width,height] of [[1440,900],[390,844],[320,655]]){
  await p.setViewport({width,height,deviceScaleFactor:1})
  await p.evaluate(()=>window.transport.choose('reel',4.55))
  const info=await p.evaluate(()=>{
   const box=document.querySelector('main').getBoundingClientRect(),nav=document.querySelector('nav')
   return {screen:innerWidth,page:document.documentElement.scrollWidth,overflow:nav.scrollWidth-nav.clientWidth,player:Math.round(box.width),height:document.documentElement.scrollHeight,clock:document.getElementById('clock').getBoundingClientRect().width>0}
  })
  qa.layout.push(info)
  if(width>390||width===390)await p.screenshot({path:dest+'/放映页-'+width+'.jpg',quality:90})
  assert(info.page<=width&&info.overflow<=1&&info.clock,JSON.stringify(info))
 }
 }
 assert.deepEqual(qa.errors,[]);assert.deepEqual(qa.external,[])
 fs.writeFileSync(dest+'/放映与动作验证.json',JSON.stringify(qa,null,2))
 console.log('PASS',qa.repeated.length,'reverse seeks',JSON.stringify(qa.aperture),JSON.stringify(qa.layout??qa.coverage))
}finally{await b.close()}
process.exit(0)
