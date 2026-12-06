import {axles,bb} from '../rig/pose.js'
import {smooth,soft,mix} from '../beat/timeline.js'
import {glance} from '../beat/gestures3b.js'
import {alpha,withState,sheet,rng,path} from '../kit/pen.js'
import {initInk,wash,stamp} from '../kit/ink.js'
import {backdrop,inscription} from './bada/lotus.js'
import {soot,rice,smoke,pale,drag,pool,scatter,wheelPlate} from './bada/brush.js'

let paper,rim,body,cycle
export async function init(){
 await initInk()
 paper??=backdrop()
 rim??=wheelPlate()
 body??=sheet(605,330,2.4,c=>{c.translate(262,537);bird(c)})
 cycle??=sheet(400,240,2.2,c=>{c.translate(187,311);frame(c)})
}
function frame(c){
 const grey='#494638'
 for(const [i,v] of [
  [[-144,-95,1],[-103,-149,3.1],[-44,-211,2]],
  [[-152,-95,4],[-82,-94,2.3],[3,-91,.5]],
  [[-57,-242,8],[-37,-190,6],[2,-86,2]],
  [[-43,-208,3],[27,-207,6.5],[102,-206,2.1]],
  [[-3,-88,1.5],[48,-144,7],[103,-212,2]],
  [[167,-95,3],[127,-146,5.8],[99,-213,7],[91,-249,2.3],[119,-261,4],[124,-281,3],[100,-283,.3]]
 ].entries())drag(c,v,i===0||i===1?grey:soot,1280+i,.55)
 drag(c,[[-92,-245,3],[-62,-240,15],[-22,-243,5],[-14,-244,.25]],soot,323,.41)
 drag(c,[[82,-283,3],[96,-282,9],[114,-282,2]],soot,121,.34)
 drag(c,[[111,-267,.22],[142,-244,1.6],[149,-210,.43]],smoke,252,.4)
 pool(c,119,-288,6,5,56)
 path(c,'M-147-105 L-2-116 A25 25 0 1 1 -1-66 L-149-87',null,'#343126ac',1.55)
}
function leg(c,L,front){
 const {hip:h,knee:k,ankle:a,pedal:p,tilt}=L,col=front?soot:'#797565'
 drag(c,[[0,bb,3],[p.x*.51,(bb+p.y)*.5,5.2],[p.x,p.y,3.4]],col,725)
 drag(c,[[h.x,h.y,9],[k.x*.37+h.x*.63,h.y*.58+k.y*.42,11.3],[k.x,k.y,5.1]],col,306,.46)
 drag(c,[[k.x+2,k.y-1,6],[a.x*.55+k.x*.45,a.y*.55+k.y*.45,4.2],[a.x,a.y,3.2]],col,7,.34)
 pool(c,k.x,k.y,4.7,4,184,front?.98:.41)
 withState(c,()=>{
  c.translate(p.x,p.y);c.rotate(tilt)
  drag(c,[[-19,-10,4],[-11,-6,13],[8,-6,9],[31,-7,.3]],col,124,.5)
  drag(c,[[-12,-6,2],[12,-3,3],[26,0,.4]],col,246,.54)
  drag(c,[[-22,1,2],[-9,2,4],[18,1,1.2]],col,921,.29)
 })
}
function bird(c){
 // Most of the outline is unprinted rice paper. The shoulder is one long,
 // loaded brush stroke running back into the primaries.
 path(c,'M-202-325 Q-98-375 -34-356 C-20-377 -23-444 6-469 Q53-502 85-461 L72-424 Q44-402 53-341 C59-263 -5-240 -52-243 Q-118-250 -202-325',rice)
 stamp(c,0,2,-34,-375,74,162,.12,.3)
 wash(c,-81,-302,126,57,'#333831',.34,.25)
 drag(c,[[-162,-305,1.1],[-109,-267,4.3],[-62,-247,1.4],[-38,-243,2.9],[-13,-244,.12]],smoke,17,.41)
 drag(c,[[1,-249,1.5],[40,-277,3.3],[56,-328,4.4],[48,-389,2.3],[69,-425,.4]],soot,24,.44)
 drag(c,[[-109,-338,5],[-42,-354,9],[-18,-389,6],[-8,-441,11],[7,-468,4],[35,-482,5],[65,-476,2],[86,-459,4]],soot,935,.47)
 drag(c,[[-38,-354,3],[-11,-401,16],[-9,-443,3.1]],'#61625691',312,.62)
 drag(c,[[-4,-447,12],[-13,-459,16],[-37,-467,6],[-47,-472,.2]],'#3e3d34b2',122,.57)
 drag(c,[[36,-482,1],[-9,-481,8],[-42,-490,1]],soot,719,.61)
 // The folded wing spills into splayed, broken tips.
 for(let i=0;i<5;i++)drag(c,[[-23,-327,15],[-99,-311-i*6,33-i*1.4],[-175,-304-i*9,12],[-238+i*6,-323-i*9,.3]],i%2?'#24241ebf':'#171915f7',505+i,.6)
 const wing=drag(c,[[-13,-335,18],[-54,-322,77],[-123,-318,61],[-191,-334,19],[-233,-347,.11]],'#212420',75,.44)
 c.save();c.clip(wing)
 for(let i=0;i<17;i++)stamp(c,1,i,-42-i*9,-310,102,98,-.21,.7)
 wash(c,-59,-333,71,38,'#8c8c78',.46,-.44)
 const r=rng(915)
 for(let j=0;j<36;j++){
  const y=-351+r()*67,x=-10-r()*136
  drag(c,[[x,y,.1],[x-24,y+4,1.1*r()],[x-41-r()*32,y-3,.16]],j%3?'#efe6d13b':'#eedfcc86',500+j,.31)
 }
 c.restore()
 drag(c,[[-15,-340,2],[-73,-331,4],[-137,-333,.28]],'#e4dec48a',778,.74)
 drag(c,[[-23,-306,1],[-64,-297,2],[-151,-317,.25]],'#f7f0da9e',740,.55)
 drag(c,[[-47,-314,16],[-2,-301,22],[31,-290,11],[96,-282,4]],'#27271fee',443,.5)
 drag(c,[[-13,-291,.54],[40,-279,3.4],[78,-276,.54]],smoke,978,.43)
 scatter(c,-179,-339,48,27,271,12)
 // The ochre is concentrated near the hinge, fading across the long pouch.
 const pouch=path(c,'M75-458 C147-448 276-431 300-408 Q301-400 293-394 L287-406 C238-388 139-332 104-370 Q86-385 67-427',rice)
 c.save();c.clip(pouch)
 wash(c,138,-411,192,66,'#b68845',.59,.16)
 wash(c,242,-424,120,21,'#916023',.39,.16)
 stamp(c,0,3,119,-375,120,53,.26,.25);c.restore()
 drag(c,[[70,-459,3],[128,-450,3],[222,-432,2.1],[289,-416,3.8],[300,-405,6.1],[295,-395,.73]],soot,224,.37)
 drag(c,[[67,-431,6],[147,-420,2.6],[223,-417,1.19],[292,-406,2.34]],soot,228,.29)
 drag(c,[[77,-422,2.1],[111,-366,4.4],[164,-362,1.5],[238,-388,3],[291,-405,.42]],soot,382,.49)
 drag(c,[[90,-405,3],[119,-372,6.4],[158,-369,.12]],'#75582c75',871,.69)
 pool(c,100,-446,5.8,1.99,63,.97,.25)
}

export function eye(c,u){
 const up=glance(u),x=mix(5.6,-3,up),y=mix(.5,-17,up)-2.6*Math.sin(Math.PI*up)
 c.save();c.translate(52,-450);c.rotate(-.08)
 let socket=path(c,'M-20-5 Q-18-17 -3-17 Q13-18 19-10 Q21 8 7 14 Q-6 19 -15 8 Q-21 2 -20-5Z','#fffbeb')
 c.save();c.clip(socket)
 pool(c,x,y,10.5,10.4,741,1,-.3)
 c.restore()
 drag(c,[[-21,-3,1.2],[-15,-14,4.7],[-2,-17,4.3],[12,-15,3.8],[19,-10,2.7],[20,0,.4]],soot,137,.28)
 drag(c,[[-20,-6,1.8],[-17,6,2.4],[-6,15,3.1],[9,13,1.8],[17,6,.4]],soot,38,.23)
 c.restore()
}
export function paint(c,s){
 c.drawImage(paper,-500,0,2000,1000)
 inscription(c,s.title)
}
export function actor(c,p,s){
 for(const x of axles)withState(c,()=>{
  c.translate(x,-96);c.rotate(p.spin+(x<0?.39:0));c.drawImage(rim,-107,-107,214,214)
 })
 leg(c,p.legs[1],false)
 c.drawImage(cycle,-187,-311,400,240)
 leg(c,p.legs[0],true)
 pool(c,0,bb,7,7,32)
 withState(c,()=>{
  c.translate(-40,-242+p.bounce*.54);c.rotate(p.lean*.58);c.translate(40,242)
  c.drawImage(body,-262,-537,605,330);eye(c,s.u)
 })
}
export function overlay(c,s){
 const u=s.u,e=soft(1.68,1.99,u)
 if(u<2.11&&u>1.04){
  const k=soft(1.04,1.62,u)*(1-smooth(1.985,2.11,u))
  pool(c,385,301+e*19+4*k,4.1*k,6.3*k,487,.8)
 }
 if(u>=1.99&&u<2.23)alpha(c,1-smooth(2,2.22,u),()=>{
  for(let j=0;j<3;j++)pool(c,383+(j-1)*68*(u-1.98),324-76*Math.sin(12*(u-1.99))*(.18+.06*j),1.6,2.8,88+j,.76,j-1)
 })
}
