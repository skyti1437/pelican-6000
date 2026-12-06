import {rng,sheet,alpha,path,line,rect,oval,dot,withState,text,Serif,Song,TAU} from '../kit/pen.js'
import {nib,stamp,wash,through,black,cream,noise,rough,silkOn,initInk} from '../kit/ink.js'
import {clamp,mix,smooth} from '../beat/timeline.js'
import {landscape} from './song/landscape.js'
import {foreground,title,pathAt} from './song/valley.js'
import {travellers,inkRider} from './song/caravan.js'
let panorama,detail,heading
function paintBase(g){
 landscape(g);foreground(g)
}
export async function init(){
 if(panorama)return
 await initInk()
 panorama=sheet(2000,1140,1.56,g=>{g.translate(500,70);paintBase(g)})
 heading=sheet(316,492,1.65,g=>{g.translate(112,0);title(g)})
 detail=sheet(458,262,5.58,g=>{
   g.translate(-283,-558)
   paintBase(g)
 })
}
export function paint(c,s){
 c.drawImage(panorama,-500,-70,2000,1140)
 if(s.close>.56)alpha(c,smooth(.56,.9,s.close),()=>c.drawImage(detail,283,558,458,262))
 alpha(c,s.title*smooth(.54,.98,s.u),()=>c.drawImage(heading,-112,0,316,492))
 for(let j=0;j<8;j++)wash(c,44+j*173+35*Math.sin(.43*s.t+j*2),535+28*Math.sin(j*345+.3*s.u),126+j*8,24+18*Math.cos(j), '#f5ebd0',.38,Math.sin(j)*.09)
 for(let j=0;j<24;j++){
   let dx=689+(j*7)%13,dy=319+(j*18.7+s.t*(28+j%3*8))%194
   line(c,dx,dy,dx+.35,dy+4+j%6,'#fffae39e',.74)
 }
 for(let j=0;j<14;j++){
  let dx=396+(j*143)%305+7*Math.sin(s.t*1.14+j),y=869+(j*47)%66
  stamp(c,3,j,dx,y,33+8*Math.sin(j),3.7,.08,.24+.18*Math.sin(j+s.t))
 }
 travellers(c,s)
}
export function actor(c,p,s){inkRider(c,p,s)}
