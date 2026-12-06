import {rng,alpha,path,line,dot,oval,rect,TAU,withState} from '../../kit/pen.js'
import {nib,stamp,wash} from '../../kit/ink.js'
import {axles,wheel,bb} from '../../rig/pose.js'
import {ink,timber,silk,pale,dark,red,teal,poly,at} from './quay.js'
const coal='#2c271e',green='#33635e',bone='#fbecd0',gold='#cc893e',lapis='#385a65',scarlet='#b43e25'
function rim(c,x,angle){
 withState(c,()=>{
  c.translate(x,-96);c.rotate(angle)
  dot(c,0,0,92,null,coal,8.1);dot(c,0,0,91.5,null,'#896635',4.2)
  dot(c,0,0,88.3,null,'#f2cd87',2);dot(c,0,0,84,null,coal,2.8)
  for(let i=0;i<18;i++){
   const a=i*TAU/18,b=a+(i%2?.22:-.22)
   line(c,8*Math.cos(b),8*Math.sin(b),85*Math.cos(a),85*Math.sin(a),coal,i%3?1.85:2.95)
   if(i%3===0)dot(c,90*Math.cos(a),90*Math.sin(a),3,gold,coal,1.23)
  }
  dot(c,0,0,14.7,green,coal,3.1);dot(c,0,0,9,gold,coal,2)
  for(let i=0;i<5;i++)dot(c,8*Math.cos(i*TAU/5),8*Math.sin(i*TAU/5),2.4,bone)
  dot(c,0,0,4.1,coal)
 })
}
function leg(c,v,front){
 const {hip:h,knee:k,ankle:a,pedal:f,tilt}=v
 line(c,0,bb,f.x,f.y,coal,8.3);line(c,0,bb,f.x,f.y,gold,3)
 let d='M'+h.x+' '+h.y+' L'+k.x+' '+k.y+' L'+a.x+' '+a.y
 path(c,d,null,coal,front?14:11);path(c,d,null,front?'#ca833f':'#966339',front?7.6:5.6)
 dot(c,k.x,k.y,4.7,gold,coal,1.7)
 withState(c,()=>{
  c.translate(f.x,f.y);c.rotate(tilt)
  path(c,'M-24 -10 Q-8 -16 2 -9L23 -10L19 -6L33 -2L-19 1Z',gold,coal,3.9)
  line(c,-21,3,19,3,coal,5)
 })
}
function tubes(c){
 const frame=['M-148 -96 L-46 -208 L0 -91 L-148 -96','M-44 -208 Q25 -199 103 -208L0 -91 M-44 -208L-52 -240','M168 -96 Q121 -139 103 -208L95 -244 Q148 -261 124 -281L87 -280']
 for(let d of frame){
  path(c,d,null,coal,14);path(c,d,null,green,8.4)
  withState(c,()=>{c.translate(-2,-2);path(c,d,null,'#91a882',1.8)})
 }
 path(c,'M-115 -208L-149 -96L-211 -208 M-226 -208H-76',null,coal,4.5)
 // Two tied bolts of cloth on a bamboo carrier.
 path(c,'M-222 -213L-216 -248 Q-158 -259 -102 -251 L-95 -212Z','#b68953',coal,4)
 for(let j=0;j<10;j++)line(c,-211+11*j,-245,-212+11*j,-215,'#6e4a2a',1.7)
 oval(c,-209,-236,14,18,'#efe1bb',ink,2.8);oval(c,-209,-236,8,12,null,ink,2)
 for(let x of [-186,-131]){line(c,x,-253,x+1,-211,coal,7);line(c,x,-253,x+1,-211,pale,2.3)}
 path(c,'M-92 -247Q-54 -251 -16 -245L-25 -233L-76 -232Z','#784229',coal,4)
 path(c,'M-148 -106L-3 -115 A24 24 0 1 1 0 -67L-148 -84',null,coal,3)
 dot(c,0,bb,23.5,null,coal,4.2);dot(c,0,bb,18.5,null,gold,3)
 for(let i=0;i<5;i++)line(c,0,bb,19*Math.cos(i*TAU/5),bb+19*Math.sin(i*TAU/5),coal,2.5)
 for(let i=0;i<3;i++)line(c,75+i*7,-215,76+i*7,-204,gold,3.4)
 path(c,'M121 -283 Q136 -313 151 -282Z','#e0a94a',coal,3.7);dot(c,136,-300,3.8,coal)
}
function bird(c,p,s){
 const a=-s.angle*.69+p.lean,ct=Math.cos(a),st=Math.sin(a),bob=p.bounce
 c.translate(-51,-245+bob);c.rotate(a);c.translate(51,245)
 const body='M-206 -333 Q-166 -312 -120 -337 Q-68 -364 -25 -346 Q13 -329 -7 -397 Q-27 -472 21 -483 L55 -477 Q103 -466 75 -421 Q54 -402 42 -399 Q37 -381 59 -344 Q85 -294 27 -263 Q-33 -217 -117 -265 Q-176 -274 -206 -333Z'
 path(c,'M-125 -289L-231 -310L-202 -301L-223 -284L-121 -263Z',dark,coal,4)
 path(c,body,bone,coal,5)
 withState(c,()=>{
  c.clip(new Path2D(body))
  wash(c,-52,-246,156,48,'#998767',.53,.1)
  wash(c,52,-377,45,119,'#928871',.42,-.21)
  for(let i=0;i<8;i++)path(c,'M'+(-132+19*i)+' '+(-277+i%3*4)+'q8 16 20 9',null,'#66563d',1.53)
  for(let j=0;j<4;j++)stamp(c,3,j,-103+j*16,-309,85,18,.14,.41)
 })
 // Flight feathers, each with a separate shaft and dark tip.
 for(let i=7;i>=0;i--){
  const x=-212+13*i,y=-328+6*i
  path(c,'M-14 -316 Q-76 '+(-279+i*2)+' '+x+' '+y+' Q-118 '+(y-8)+' -25 -340Z',i>3?lapis:'#e9dfc1',coal,2.65)
  path(c,'M'+(x+4)+' '+y+'Q-101 '+(y+19)+' -53 -315',null,i>3?'#ceb888':ink,1.37)
 }
 path(c,'M-172 -317 Q-66 -363 -21 -332 Q-70 -290 -172 -317Z','#eae2c1',coal,2.9)
 for(let i=0;i<17;i++){
  let x=-143+(i%8)*13+(i>7?14:0),y=-323+(i>7?9:0)-5*Math.sin(i*.37)
  path(c,'M'+x+' '+y+' q2 9 10 2',null,ink,1.9)
 }
 const v=Math.sin(s.t*7)*8
 path(c,'M-4 -384Q-51 '+(-401+v)+' -92 -371 Q-142 '+(-343-v)+' -183 -374 Q-150 -327 -90 -352 Q-36 -381 -4 -363Z',scarlet,coal,3.4)
 path(c,'M-8 -378 Q-88 -368 -94 -397 L-114 -412 Q-95 -372 -60 -370Z','#963928',ink,3)
 path(c,'M-11 -393Q9 -380 45 -396L49 -376Q21 -359 -5 -371Z',red,coal,3.4)
 path(c,'M-7 -386Q24 -374 44 -387',null,'#e7ac67',2.4)
 // Transform the handlebar into the bird's counter-rotating shoulder space.
 const x=-51+151*ct+(-34-bob)*st,y=-245-151*st+(-34-bob)*ct
 path(c,'M-39 -342Q-6 -358 23 -320 Q45 '+(y-10)+' '+(x+6)+' '+(y-6)+' L'+(x+3)+' '+(y+6)+' Q'+(x-44)+' '+(y+11)+' -16 -303 Q-40 -313 -39 -342Z',bone,coal,4.5)
 path(c,'M-27 -331 Q12 '+(y-13)+' '+(x-22)+' '+(y+2),null,ink,2.7)
 c.translate(34,-416);c.rotate(-s.angle*.21+p.nod);c.translate(-34,416)
 path(c,'M-5 -417 Q-10 -458 -36 -461 L-6 -464 L-19 -483 Q15 -484 30 -485 Q82 -484 87 -448 Q86 -414 45 -408 L33 -405',bone,coal,4.8)
 path(c,'M75 -442 Q139 -424 285 -407 Q182 -345 130 -365 Q89 -377 75 -442Z','#db9343',coal,4.6)
 path(c,'M87 -418Q123 -339 258 -399Q129 -321 87 -418Z','#ab462b')
 for(let j=0;j<6;j++)path(c,'M'+(89+10*j)+' -420 Q'+(119+j*13)+' '+(-347-j*5)+' 275 -410',null,'#814323',1.68)
 path(c,'M69 -452 Q94 -462 163 -445L287 -422Q311 -419 300 -395L286 -405Q139 -411 79 -426Z','#efb74e',coal,4.8)
 path(c,'M84 -441 Q150 -435 277 -416 L122 -432Z',bone)
 dot(c,50,-449,15,'#d19f4b',coal,3.8)
 withState(c,()=>{c.translate(52,-449);c.scale(1,p.blink);dot(c,0,0,10.3,coal);dot(c,3,-4,2.91,'#fffce6')})
 // Travelling straw hat and silk cord.
 path(c,'M-16 -458 Q-21 -389 46 -400 L73 -465',null,coal,3)
 path(c,'M-76 -474Q-29 -485 16 -514 Q48 -497 119 -476 Q41 -457 -76 -474Z','#cba363',coal,4.3)
 for(let j=0;j<=15;j++){
  const a=-66+11*j
  line(c,16,-508,a,-474+7*Math.sin(j*.22),'#7b5332',1.4)
 }
 path(c,'M-58 -476Q45 -461 108 -477',null,'#ffe8aa',2.8)
 path(c,'M-2 -509L12 -520H22L36 -506Z',red,coal,3)
}
export function cyclist(c,p,s){
 c.save()
 for(const x of axles)wash(c,x,-96,135,128,'#faeac4',.8,0)
 wash(c,2,-172,185,103,'#f4deb2',.66,0)
 for(const x of axles)rim(c,x,p.spin)
 leg(c,p.legs[1],false);tubes(c);leg(c,p.legs[0],true)
 dot(c,0,bb,8.8,coal);dot(c,0,bb,5,gold)
 bird(c,p,s);c.restore()
}
