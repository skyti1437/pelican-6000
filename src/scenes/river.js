import {alpha,path,line,rect,sheet,Song,Serif,text,withState,rng,oval} from '../kit/pen.js'
import {wash,silkOn,initInk,stamp} from '../kit/ink.js'
import {clamp,smooth,soft} from '../beat/timeline.js'
import {bank,at,ink,red,silk,teal} from './river/quay.js'
import {bridge,shopSign} from './river/bridge.js'
import {people,boats,quayPeople} from './river/people.js'
let earth,heading
function title(c){
 const script='"Kaiti SC","STKaiti",'+Song
 wash(c,141,149,342,163,'#f1e3c0',.52)
 text(c,'清明上河图',-31,150,60,script,'#372a22','left','600',5)
 text(c,'Along the River',-25,190,29,Serif,'#493a28','left','italic',.9)
 text(c,'约 1100 年',-24,224,23,Song,'#5b432b','left','600',1.6)
 c.translate(330,118);c.rotate(-.059);rect(c,-22,-22,44,44,red)
 c.strokeStyle='#edd8a1';c.lineWidth=1.2;c.strokeRect(-19,-19,38,38)
 for(let j=0;j<4;j++)text(c,'汴水行記'[j],8-j%2*16,-2+Math.floor(j/2)*17,15,script,'#eed4aa','center','600')
}
export async function init(){
 if(earth)return
 await initInk()
 earth=sheet(2000,1120,1.36,c=>{c.translate(500,60);bank(c);bridge(c)})
 heading=sheet(520,259,1.6,c=>{c.translate(96,0);title(c)})
}
export function paint(c,s){
 c.drawImage(earth,-500,-60,2000,1120)
 alpha(c,s.title*smooth(.32,.84,s.u),()=>c.drawImage(heading,-96,0,520,259))
 boats(c,s);boats(c,s,true);quayPeople(c,s)
 shopSign(c,70,'茶坊',s.t,-1,teal);shopSign(c,930,'酒肆',s.t,1,red)
 people(c,s)
}
export {cyclist as actor} from './river/rider.js'
