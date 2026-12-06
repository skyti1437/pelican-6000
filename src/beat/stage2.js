import {clock,start,mix,clamp,smooth,soft,SPEED,GROUND,STEP} from './timeline.js'
import {pose} from '../rig/pose.js'
export const chapters2=[{i:0,id:'sahara',hero:3.04},{i:4,id:'song',hero:2.1},{i:18,id:'vertical',hero:3.12}]
export const windowAt=(u,a,b,c,d)=>soft(a,b,u)*(1-soft(c,d,u))
export function actTime(u){
 if(u<2.18)return u
 if(u<2.58)return 2.18
 if(u<3.55)return 2.18+(u-2.58)*.55
 return mix(2.18+(u-2.58)*.55,u,soft(3.55,4.70,u))
}
export function lane(u){
 let depth=windowAt(u,.52,1.97,4.12,5.53)
 let x=500+(u-3)*mix(SPEED,24,depth),y=805-57*depth
 return {x,y,depth,scale:1-.865*depth}
}
export function story(i,u,freeze=false){
 const t=start(i)+u,vertical=i===18,song=i===4,z=clock(t)
 const focus=freeze?1:vertical?windowAt(u,0,.55,5.45,6):windowAt(u,.035,1.77,4.31,5.965)
 const actorU=vertical?actTime(u):u
 let {x,y,scale,depth}=song?lane(u):{x:vertical?mix(u*SPEED,481,focus):u*SPEED,y:vertical?mix(GROUND,727,focus):GROUND,scale:vertical?mix(1,.74,focus):1,depth:0}
 const close=song&&!freeze?windowAt(u,2.35,3.42,3.94,4.96):0
 const title=freeze?1:smooth(-.76,.35,u)*(1-smooth(5.13,6.35,u))
 const baseScale=mix(z.zoom,vertical?1.08:song?1.094:1.128,focus),k=baseScale*Math.exp(Math.log(5.08)*close)
 const fixed=vertical?500:song?500:500+.19*(x-500)
 let ax=mix(z.center-(z.x-i*1000)*z.zoom,960-fixed*baseScale,focus),ay=mix(z.road-GROUND*z.zoom,540-500*baseScale,focus)
 // Interpolate the projected subject, preserving the moving frame on the way out.
 if(close>0){
  ax=mix(ax+x*baseScale,845,close)-x*k
  ay=mix(ay+y*baseScale,774,close)-y*k
 }
 const bleed=vertical?0:485*focus
 let l=ax-bleed*k,r=ax+(1000+bleed)*k
 if(focus===0)x=z.x-i*STEP
 const phase=focus===0?z.phase:i*6+actorU,dist=phase*SPEED
 const p=pose(phase,start(i)+actorU,dist)
 return {t,u,x,y,i,scale,title,focus,actorU,freeze,close,depth,p,k,ax,ay,l,r,z}
}
export const viewClip=(c,x,y,w,h)=>{c.beginPath();c.rect(x,y,w,h);c.clip()}
export function drawScene(c,art,s,mode='all'){
 if(mode==='paint'||mode==='all'){
  c.save();art.paint(c,s);c.restore()
 }
 if(mode==='actor'||mode==='all'){
  c.save();c.translate(s.x,s.y);c.scale(s.scale,s.scale);art.actor(c,s.p,s);c.restore()
 }
 if(mode==='overlay'||mode==='all'){
  c.save();art.overlay?.(c,s);c.restore()
 }
}
export function curtains(c,s){
 if(s.i!==18||s.focus===0)return
 const m=656.25*s.focus
 c.fillStyle='#000';c.fillRect(0,0,m,1080);c.fillRect(1920-m,0,m,1080)
}
