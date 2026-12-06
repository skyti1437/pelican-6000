import {story as prior,chapterIds as previous} from './stage3b.js'
import {SPEED,GROUND,soft,mix} from './timeline.js'
export {drawScene,viewClip,curtains} from './stage3b.js'
export const chapterIds={...previous,starry:11,scream:12,nosferatu:13,scope:14}
export const edition3c=[11,12,13,14]
export const scopeCentre={x:337,y:501,r:397}
// The gallery uses the inner square of each painting. Frame the secondary
// performer and the elongated wall projection inside that smaller aperture.
export function album(c,s){
 if(s.i===12)s.x=375
 if(s.i===13)s.x=423
 if(s.i===14)c.translate(500-scopeCentre.x,0)
}
export function tubePosition(u){
 const inTube=soft(.09,1.62,u)*(1-soft(4.21,5.96,u))
 return {x:mix(u*SPEED,scopeCentre.x-24+(u-3)*17,inTube),y:mix(GROUND,765,inTube),
  scale:mix(1,1.034,inTube),inTube}
}
export function story(i,u,freeze=false){
 const s=prior(i,u,freeze)
 if(i===14){
  const v=tubePosition(u)
  if(u>0&&u<6)Object.assign(s,v)
  else s.inTube=0
 }
 return s
}
