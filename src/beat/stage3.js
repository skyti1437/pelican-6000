import {story as base,viewClip,curtains,drawScene as draw2} from './stage2.js'
import {smooth,soft,clamp,mix,start,SPEED,GROUND} from './timeline.js'
import {pose,axles,wheel} from '../rig/pose.js'
export {viewClip,curtains}
export const chapterIds={sahara:0,egypt:1,han:2,tang:3,song:4,river:5,vertical:18}
export const edition3=[1,2,3,5]
function cubic(u,a,b,x,y,m,n){
 const v=clamp((u-a)/(b-a)),w=1-v
 return x*w*w*(1+2*v)+y*v*v*(1+2*w)+(b-a)*v*w*(w*m-v*n)
}
export function muralTime(u){
 if(u<1.15||u>5.25)return u
 if(u<2.60)return cubic(u,1.15,2.60,1.15,2.92,1,0)
 if(u<=3.48)return 2.92
 return cubic(u,3.48,5.25,2.92,5.25,0,1)
}
// The bridge is a continuous road. Outside the elevated span, the two long
// landings provide flat contact for a full-size bicycle at either binding.
export function bridgeY(x){
 const d=(x-500)/320
 return GROUND-172*Math.pow(Math.max(0,1-d*d),1.84)
}
// Find the upper envelope of the terrain offset by each tyre radius. At a
// given axle x, the first point of contact need not lie vertically under it.
export function wheelY(x,r){
 const height=z=>bridgeY(x+r*z)-r*Math.sqrt(1-z*z)
 let z0=0
 for(let i=-12;i<=12;i++)if(height(i/13)<height(z0))z0=i/13
 let lo=Math.max(-.999,z0-.1),hi=Math.min(.999,z0+.1)
 for(let k=0;k<19;k++){
  const a=(lo*2+hi)/3,b=(hi*2+lo)/3
  if(height(a)<height(b))hi=b;else lo=a
 }
 return height((lo+hi)*.5)
}
export function bridgePose(x,scale){
 const r=wheel*scale
 let a=0,b=0,theta=0
 for(let j=0;j<10;j++){
  const off=r*Math.sin(theta),step=scale*Math.cos(theta)
  a=wheelY(x+off+axles[0]*step,r)
  b=wheelY(x+off+axles[1]*step,r)
  theta=Math.atan2(b-a,(axles[1]-axles[0])*step)
 }
 const y=(a+b)*.5+r*Math.cos(theta)-(axles[1]+axles[0])*.5*scale*Math.sin(theta)
 return {y,angle:theta}
}
export function story(i,u,freeze=false){
 const s=base(i,u,freeze)
 s.angle=0
 if(i===1){
  const v=s.actorU=muralTime(u)
  s.x=v*SPEED
  s.p=pose(6*i+v,start(i)+v)
  if(!freeze)s.ax+=(u-v)*SPEED*s.k*.19*s.focus
 }
 if(i===5&&u>0&&u<6){
  const m=soft(.04,1.76,u)*soft(.04,1.76,6-u)
  s.scale=mix(1,.475,m)
  Object.assign(s,bridgePose(s.x,s.scale))
 }
 return s
}
export function drawScene(c,art,s,mode='all'){
 if(mode==='all'||mode==='paint')draw2(c,art,s,'paint')
 if(mode==='all'||mode==='actor'){
  c.save();c.translate(s.x,s.y);c.rotate(s.angle||0);c.scale(s.scale,s.scale)
  art.actor(c,s.p,s);c.restore()
 }
 if(mode==='all'||mode==='overlay')draw2(c,art,s,'overlay')
}
