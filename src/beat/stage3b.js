import {story as prior,chapterIds as previous} from './stage3.js'
import {SPEED,start} from './timeline.js'
import {pose} from '../rig/pose.js'
export {drawScene,viewClip,curtains} from './stage3.js'

export const chapterIds={...previous,maya:6,mughal:7,bada:8,wayang:9,ukiyo:10}
export const edition3b=[6,7,8,9,10]
// Only the puppet is exposed on sixes. The aperture, lamp and camera continue
// to move at projection speed, including the two sides of each binding.
export const wayangTime=u=>Math.floor(10*u+1e-7)/10
export function story(i,u,freeze=false){
 const s=prior(i,u,freeze)
 if(i===9){
  const v=s.actorU=wayangTime(u)
  s.x=v*SPEED
  s.p=pose(i*6+v,start(i)+v)
 }
 return s
}
