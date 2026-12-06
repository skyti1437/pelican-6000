import {soft,clamp,mix} from '../../beat/timeline.js'
import {pose} from '../../rig/pose.js'
import {artwork,pigments} from './model.js'
import {dot,alpha,withState} from '../../kit/pen.js'
// The order in the file is the paint order. Timing is a second ordering so
// the far pedal will pass behind the bike even when it is drawn afterwards.
const cues=[
 [.12,.68,'rear'],[.37,.9,'front'],[.63,1.14,'frame'],[.88,1.25,'carrier','saddle'],
 [1,1.34,'hubs','drive','bell'],[1.18,1.62,'far-leg','far-foot','near-leg','webbing'],
 [1.38,1.86,'tail','mantle'],[1.7,2.12,'primaries','wing','flipper'],
 [1.92,2.25,'crest'],[2.16,2.61,'pouch'],[2.42,2.87,'bill'],[2.77,3,'eye'],
 [3,3.46,'spokes'],[3.35,3.74,'barbs','highlights']
]
const plan=new Map(),measure=()=>document.createElementNS('http://www.w3.org/2000/svg','path')
export function init(){
 if(plan.size)return
 const all=artwork(pose(118,123)),meter=measure()
 for(let [a,b,...names] of cues){
  const items=all.filter(v=>names.includes(v.name))
  let total=0
  for(let r of items){meter.setAttribute('d',r.d);r.len=meter.getTotalLength();total+=r.len}
  let offset=0
  for(let r of items){
   const from=mix(a,b-.075,offset/total);offset+=r.len
   const end=mix(a,b-.075,offset/total)+.075
   plan.set(r.id,{from,end,len:r.len})
  }
 }
 if(plan.size!==all.length)throw Error('Incomplete drawing order')
}
const principal=new Set(['rear-1','front-1','tail-1','frame-1','frame-4','frame-7','mantle-1','crest-1','bill-1','pouch-1','wing-1','flipper-1','near-leg-4','far-leg-4','eye-1','bell-6','drive-1'])
const sourceAt=[[.32,'rear-1'],[.74,'front-1'],[1.12,'frame-4'],[1.4,'drive-1'],[1.63,'webbing-1'],[1.92,'mantle-1'],[2.19,'wing-1'],[2.48,'pouch-1'],[2.84,'bill-1'],[3.1,'eye-1'],[3.45,'spokes-24'],[3.64,'barbs-3'],[Infinity,'highlights-1']]
const cache=new WeakMap()
export function session(p){
 if(!cache.has(p))cache.set(p,artwork(p))
 return cache.get(p)
}
export function excerpt(p,u){
 const all=session(p),n=sourceAt.findIndex(([t])=>u<t),[end,id]=sourceAt[n]
 const t=n?sourceAt[n-1][0]:0,span=(Number.isFinite(end)?end:3.95)-t
 return {r:all.find(r=>r.id===id),progress:clamp((u-t)/span*1.25)}
}
export const source=(p,u)=>excerpt(p,u).r
function pigment(c,id,paints){
 if(id[0]==='#')return id
 if(!paints[id]){
  const [x,y,r,s,...colors]=pigments[id],g=c.createLinearGradient(x,y,r,s)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));paints[id]=g
 }
 return paints[id]
}
function ink(c,d,r,paints){
 if(r.fill){c.fillStyle=pigment(c,r.fill,paints);c.fill(d)}
 if(r.stroke){c.strokeStyle=pigment(c,r.stroke,paints);c.lineWidth=r.w;c.stroke(d)}
}
export function draw(c,p,u){
 init()
 const records=session(p),paints={},glints=[]
 c.save();c.lineCap='round';c.lineJoin='round'
 for(let r of records){
  const {from,end,len}=plan.get(r.id),v=clamp((u-from)/(end-from)),trace=principal.has(r.id)
  if(v===0&&!trace)continue
  const d=new Path2D(r.d)
  c.save()
  if(r.m)c.transform(...r.m)
  if(v<1&&trace){
   let first=1-soft(.1,1.24,u)
   c.strokeStyle='rgba(104,222,236,'+(.43+.47*first)+')';c.lineWidth=1.4+first*1.3
   if(r.fill){c.fillStyle='rgba(40,104,138,'+(.19+first*.39)+')';c.fill(d)}
   c.stroke(d)
  }
  if(v===1)ink(c,d,r,paints)
  else if(v>0){
   if(v>.63)alpha(c,soft(.63,1,v),()=>ink(c,d,r,paints))
   let length=len
   if(trace||len>205){
    const path=measure();path.setAttribute('d',r.d)
    length=path.getTotalLength()
    const pos=path.getPointAtLength(v*length)
    glints.push([r.m,pos.x,pos.y])
   }
   c.setLineDash([v*length,5000]);c.lineWidth=trace?2.8:1.7;c.strokeStyle='#9afefa';c.stroke(d)
  }
  c.restore()
 }
 for(let [m,x,y] of glints.slice(-3))withState(c,()=>{
  if(m)c.transform(...m)
  dot(c,x,y,8,'#4bfce929');dot(c,x,y,4,'#ffc574','#fffde8',1.25)
 })
 c.restore()
}
