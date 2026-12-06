// 12 · A nocturne with two gears. All brushwork is generated here.
import {rng,sheet,alpha,text,Song,Serif} from '../kit/pen.js'
import {milk,moon,lemon,dab,rinse} from './starry/oil.js'
import {mixSky,sky,vortexAngle} from './starry/sky.js'
import {paintValley} from './starry/village.js'
import {mixRider,rider} from './starry/rider.js'
export {vortexAngle}
let valley,caption
export function init(){
 if(valley)return
 mixSky()
 valley=sheet(2000,877,1.15,paintValley)
 mixRider()
 caption=sheet(366,195,1.35,g=>{
  const r=rng(360)
  g.shadowColor='#041a41';g.shadowBlur=8
  text(g,'星月夜',34,84,65,Song,milk,'left','700',7.3)
  text(g,'The Starry Night',38,125,32,Serif,moon,'left','italic',.4)
  text(g,'1889 年',39,161,25,Song,milk,'left','600',1.8)
  g.shadowBlur=0
  for(let i=0;i<12;i++)dab(g,r,164+8*i,151-4*Math.sin(i*.37),-.1+.28*r(),14+r()*8,2+r()*3,i%2?lemon:moon)
 })
 rinse()
}
export function paint(c,s){
 init()
 sky(c,s)
 c.drawImage(valley,-500,193,2000,877)
 alpha(c,s.title??1,()=>c.drawImage(caption,7,48,366,195))
}
export function actor(c,p,s){rider(c,p,s)}
