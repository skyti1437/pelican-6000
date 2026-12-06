import {start,smooth,soft} from '../beat/timeline.js'
import {withState,alpha,rect,line} from '../kit/pen.js'
import {vectorBird} from '../scenes/scope/beam.js'
import {shadow} from '../rig/trace.js'

const pair=new Set([13,14])
export function ignition(c,{s,regions,x,y,scale}){
 const u=s.t-start(14)
 if(u<-.49||u>1.55)return null
 const wall=regions.find(a=>a.j===13)
 if(wall){
  const w=wall.right
  // Flare at the aperture. The old wall is visible underneath the dying arc.
  if(u>=0){
   const a=soft(0,.21,u)
   alpha(c,.72*a,()=>{
    const g=c.createLinearGradient(w-858,0,w,0)
    g.addColorStop(0,'#1129240c');g.addColorStop(1,'#00130ff7')
    rect(c,0,0,w,1080,g)
   })
   alpha(c,(1-smooth(.035,.26,u)),()=>{
    const g=c.createLinearGradient(w-83,0,w+83,0)
    for(let [v,t] of [[0,'#42ff9600'],[.45,'#7cffaa2c'],[.5,'#b0ffdcae'],[.55,'#68ff9d39'],[1,'#70ff9900']])g.addColorStop(v,t)
    rect(c,w-83,0,166,1080,g);line(c,w,0,w,1080,'#d7fff0',3)
   })
  }
 }
 // Expose the entire bird once, across the binding, including the wheel
 // on the outgoing wall. No secondary outline is composited at the seam.
 withState(c,()=>{
  c.translate(x,y);c.scale(scale,scale)
  if(u<0)shadow(c,s.p)
  else vectorBird(c,s.p,s)
 })
 return pair
}
