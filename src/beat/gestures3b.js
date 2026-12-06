import {soft,GROUND,SPEED,start} from './timeline.js'
import {pose} from '../rig/pose.js'

export const glance=u=>soft(1.988,2.42,u)
export const dip=u=>soft(1.96,2.24,u)*(1-soft(4.04,4.62,u))
// Half a second behind the walkers, the beak becomes an eave.
export const bow=u=>soft(2.46,2.88,u)*(1-soft(4.24,4.95,u))
export function angle(p,u){return p.nod*.44-.054+.224*bow(u)}

export const release=3.95
// Convert the beak tip through its two joints at release. After that, the
// raindrop has its own trajectory and cannot follow the rider's subsequent nod.
export function fall(u){
 const p=pose(60+release,start(10)+release),q=p.lean*.74,a=angle(p,release),d=u-release
 const x=270*Math.cos(a)-24*Math.sin(a)+69,y=270*Math.sin(a)+24*Math.cos(a)-168
 return {x:release*SPEED+x*Math.cos(q)-y*Math.sin(q)-44+54*d,
  y:GROUND-244+p.bounce+x*Math.sin(q)+y*Math.cos(q)+38*d+1760*d*d}
}
// Intersect the trajectory with the same ground used by the bicycle tyres.
export const impact=release+(Math.sqrt(38*38+7040*(GROUND-fall(release).y))-38)/3520
