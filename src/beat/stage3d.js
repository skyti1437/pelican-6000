import {story as prior,chapterIds as previous,album as older} from './stage3c.js'
import {SPEED,GROUND,TAU,soft,mix,start} from './timeline.js'
import {pose} from '../rig/pose.js'
export {drawScene,viewClip,curtains} from './stage3c.js'
export const chapterIds={...previous,arcade:15,chat:16,vapor:17,code:19}
export const edition3d=[15,16,17,19]
export const stepTime=(u,fps)=>Math.floor(fps*u+1e-7)/fps
export function gap(u){
 const center=510-(u-3)*390
 return {left:center-72,right:center+72,center}
}
export const jump=u=>Math.max(0,1-4*(u-3)**2)*151
export function shake(u){
 const t=u-3
 if(t<0||t>=.6)return {x:0,y:0}
 const a=TAU*t*5,k=1-soft(.18,.6,t)
 return {x:22*Math.sin(a)*k,y:-7*Math.sin(a*2)*k}
}
// Four exposures of the same half-beat, then a smooth return to the reel.
export function tapeTime(u){
 if(u<2.5||u>=5.6)return u
 if(u<3.5)return 2.5+Math.round(((u-2.5+1e-10)%.25)*1e9)/1e9
 return u-.75*(1-soft(3.5,5.6,u))
}
export function album(c,s){
 older(c,s)
 if(s.i===19){s.x=484;s.y=815;s.scale=1.43}
}
export function story(i,u,freeze=false){
 const s=prior(i,u,freeze)
 if(i>=15&&i<=17){
  const v=s.actorU=i===15?stepTime(u,12):i===16?stepTime(u,8):tapeTime(u)
  s.p=pose(6*i+v,start(i)+v)
  s.x=v*SPEED
  if(i===15)s.y=GROUND-jump(v)
  if(i===16){
   const k=soft(.1,1.55,u)*(1-soft(4.55,5.92,u))
   s.shake=freeze?{x:0,y:0}:shake(u)
   s.x=mix(s.x,480,k)+s.shake.x
   s.y=mix(GROUND,749,k)+s.shake.y
   s.scale=mix(1,.78,k)
  }
 }
 if(i===19){
  const k=soft(.1,1.76,u)*(1-soft(4.57,5.97,u))
  // He gets a head start on the editor's closing tag.
  const launch=93*soft(3.98,4.88,u)*(1-soft(4.91,5.975,u))
  s.x=mix(s.x,829+(u-3)*11,k)+launch
  s.y=mix(GROUND,837,k);s.scale=mix(1,1.25,k)
 }
 return s
}
