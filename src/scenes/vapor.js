// 18 · Four glances in an empty atrium. There are no photographs, logos or imported meshes.
import {alpha,withState,oval} from '../kit/pen.js'
import {smooth} from '../beat/timeline.js'
import {atrium,mall,finish} from './vapor/atrium.js'
import {marble,bust} from './vapor/marble.js'
import {prepareRider,mirrorRide} from './vapor/rider.js'
import {stone,neon,cyan,pink,pearl,glow} from './vapor/glass.js'
let ready=false
export function init(){
 if(ready)return
 marble();mall();prepareRider();ready=true
}
function dais(c,t){
 stone(c,-5,491,140,17)
 stone(c,-5,470,125,21)
 stone(c,-5,407,108,70)
 stone(c,-5,403,117,16)
 for(let [y,R,col] of [[489,125,cyan],[424,110,pink]]){
  c.beginPath();c.ellipse(-5,y,R,R*.15,0,0,Math.PI);c.strokeStyle=col;c.lineWidth=3.9;c.stroke()
  c.lineWidth=1.4;c.strokeStyle=pearl;c.stroke()
 }
 bust(c,t)
}
export function paint(c,s){
 init()
 const t=s.actorU
 atrium(c,s)
 const X=s.freeze?851:927,Y=s.freeze?192:153,z=s.freeze?.798:1.06
 const base=Y+z*523
 glow(c,X,base,235,31,cyan,.45)
 oval(c,X+8,base,186,24,'#1b19538f')
 alpha(c,.25,()=>{
  c.translate(X,base);c.scale(z,-.65*z);c.translate(0,-521);dais(c,t)
 })
 withState(c,()=>{
  c.translate(X,Y);c.scale(z,z);dais(c,t)
 })
}
export function actor(c,p,s){mirrorRide(c,p,s)}
export function overlay(c,s){
 const t=s.actorU
 const close=smooth(5.14,6.03,t)
 if(close>0){
  for(let sign of [-1,1]){
   let x=500+sign*(1050-685*close)
   glow(c,x,480,134,850,'#7cecff',.27*close)
   neon(c,x,-70,x,1070,3.6,sign<0?pink:cyan,.51*close)
  }
 }
 finish(c)
}
