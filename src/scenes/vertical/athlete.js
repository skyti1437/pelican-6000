// A contemporary cel-painted road cyclist. Every moving part uses the common shank and wheel coordinates.
import {withState,alpha,line,oval,dot,path,rect,TAU} from '../../kit/pen.js'
import {axles,bb,wheel} from '../../rig/pose.js'
import {mix} from '../../beat/timeline.js'
import {ramp} from './bay.js'
const key='#0b324b',cyan='#45eae0',white='#fffef4'
const red='#fa502f',amber='#ffcf49',cream='#ffefb4'
const tube=(c,d,width,shade,bright)=>{
 path(c,d,null,key,width+4);path(c,d,null,shade,width)
 withState(c,()=>{c.translate(-1,-width*.23);path(c,d,null,bright,Math.max(1.2,width*.31))})
}
function ring(c,x,spin,k){
 withState(c,()=>{
  c.translate(x,-wheel);c.rotate(spin+.8*k)
  dot(c,0,0,89.2,null,key,13.6);dot(c,0,0,92,null,'#274a68',2.9)
  dot(c,0,0,84.9,null,'#0b6d83',5);dot(c,0,0,81.6,null,'#e4fbff',1.2)
  for(let j=0;j<16;j++){
   let a=j*TAU/16,b=a+(.5-j%2)*1.48
   line(c,Math.cos(b)*6,Math.sin(b)*6,82*Math.cos(a),82*Math.sin(a),'#15364bc2',1.65)
  }
  for(let j=0;j<3;j++){
   const a=.16+j*TAU/3
   c.beginPath();c.arc(0,0,85.7,a,a+.8);c.strokeStyle='#6effd8';c.lineWidth=5;c.stroke()
   c.beginPath();c.arc(0,0,85.7,a+.87,a+1.02);c.strokeStyle=white;c.lineWidth=5;c.stroke()
   c.beginPath();c.arc(0,0,90,a+.04,a+.6);c.strokeStyle='#fb6f33';c.lineWidth=2.4;c.stroke()
  }
  dot(c,0,0,11,'#396984',key,3);dot(c,0,0,5,white,key,1.6)
  line(c,0,-82,0,-71,key,3)
 })
 // Grounded highlight on the rim does not rotate with the decals.
 c.beginPath();c.arc(x,-wheel,wheel-2,3.85,5.46);c.strokeStyle='#fff0ab9e';c.lineWidth=2;c.stroke()
}
function leg(c,j,near){
 const {hip:h,knee:k,ankle:a,pedal:m,tilt}=j
 const d='M'+h.x+' '+h.y+' L'+k.x+' '+k.y+' L'+a.x+' '+a.y
 line(c,0,bb,m.x,m.y,key,9.4);line(c,0,bb,m.x,m.y,'#c1e9e9',3.8)
 path(c,d,null,key,18);path(c,d,null,near?'#fb852b':'#c4532c',12.5)
 if(near){
  line(c,h.x-2,h.y+2,k.x,k.y-2,amber,4.1)
  line(c,k.x+1,k.y+2,a.x,a.y-3,'#ffc442',4.4)
 }
 dot(c,k.x,k.y,7.1,near?'#fa8326':'#d1662d')
 for(let n=0;n<3;n++){
  let v=.77+n*.07,x=mix(k.x,a.x,v),y=mix(k.y,a.y,v)
  line(c,x-4,y-2,x+3,y+1,near?'#c95e24':'#864a2d',1.3)
 }
 withState(c,()=>{
  c.translate(m.x,m.y);c.rotate(tilt)
  rect(c,-18,-1,42,7,key);rect(c,-11,1,27,2,'#8befdc')
  path(c,'M-23 -7 Q-21 -17 -12 -13 Q-4 -8 10 -12 Q25 -16 31 -9 L25 -6 Q34 -5 36 -1 L20 0 L17 -2 Q12 4 -18 0 Z',near?'#ff8e1f':'#d0572b',key,2.8)
  path(c,'M-12 -8 Q3 -6 26 -7 M-8 -7 L13 -1',null,near?'#ffdc58':'#ab5228',2.3)
 })
}
function bike(c,p){
 for(let j=0;j<2;j++)ring(c,axles[j],p.spin,j)
 leg(c,p.legs[1],false)
 tube(c,'M-148 -96 L-39 -199 L0 -91 L-148 -96',6.4,'#f76531','#ffdb68')
 tube(c,'M-42 -202 L98 -213 L0 -91 L-42 -202',11.8,'#fb522e','#ffaf48')
 tube(c,'M-42 -205 L-54 -243 M97 -219 L92 -243 L124 -260',6.8,'#255b73','#a6f8ef')
 tube(c,'M95 -223 L109 -182 Q133 -121 168 -96',8.3,'#f65331','#ffad38')
 path(c,'M-16 -199 L42 -204 M50 -205 L66 -206',null,cream,4.4)
 path(c,'M76 -184 L39 -138 M33 -130 L29 -125',null,white,4)
 path(c,'M-94 -244 Q-87 -253 -64 -249 Q-35 -246 -17 -248 Q-9 -247 -11 -240 Q-31 -230 -80 -231 Q-91 -230 -94 -244Z',key)
 path(c,'M-87 -243 Q-68 -240 -32 -242',null,cyan,2.6)
 path(c,'M-148 -108 L0 -120 A29 29 0 1 1 0 -62 L-148 -84 A12 12 0 0 1 -148 -108Z',null,key,3.5)
 path(c,'M-148 -108 L0 -120 A29 29 0 1 1 0 -62 L-148 -84 A12 12 0 0 1 -148 -108Z',null,'#d5eeec',1.2)
 dot(c,-148,-96,10.8,'#8cadbc',key,3.5);dot(c,-148,-96,4,key)
 withState(c,()=>{
   c.translate(0,bb);c.rotate(p.legs[0].phi);dot(c,0,0,26.7,null,key,6)
   for(let j=0;j<5;j++){c.rotate(TAU/5);line(c,0,0,25,0,key,5)}
   dot(c,0,0,24,null,'#d5fcdf',1.5)
 })
 path(c,'M103 -276 Q152 -287 154 -259 Q155 -235 136 -235 H122',null,key,11.4)
 path(c,'M103 -277 Q152 -286 154 -259 Q156 -233 133 -234 H122',null,'#318a9a',5.4)
 path(c,'M116 -272 C185 -252 106 -254 106 -195',null,key,2.4)
 line(c,87,-278,111,-278,key,14);line(c,89,-280,110,-280,'#1d7d88',7)
 path(c,'M112 -278 Q112 -299 128 -297 Q138 -295 137 -278Z',amber,key,3)
 line(c,110,-278,139,-278,key,3);dot(c,125,-298,3,key);dot(c,119,-289,3,white)
 leg(c,p.legs[0],true)
 dot(c,0,bb,9.4,'#63d4d9',key,3.9);dot(c,0,bb,3,key)
}
function muffler(c,t){
 const a=Math.cos(t*10.8)*7,b=Math.sin(t*10.8+.18)*9
 const trailing='M29 -370 C-59 '+(-357+a)+' -94 '+(-431+b)+' -175 '+(-389+a)+' Q-197 '+(-383+a)+' -226 '+(-389+b)+' L-208 '+(-378+b)+' L-225 '+(-368+b)+' Q-186 '+(-362+b)+' -150 '+(-374+a)+' C-93 '+(-394+b)+' -51 '+(-340+a)+' 18 -349Z'
 path(c,trailing,'#f64d30',key,3.25)
 path(c,'M-7 -365 C-83 '+(-366+a)+' -93 '+(-416+b)+' -178 '+(-380+a)+' Q-191 '+(-375+b)+' -213 '+(-379+b),null,'#ffcd44',5.6)
 path(c,'M-22 -362 Q-68 '+(-346+a)+' -131 '+(-365+b)+' Q-164 '+(-375+b)+' -187 '+(-353+b)+' Q-174 '+(-350+b)+' -189 '+(-340+b)+' Q-155 '+(-363+b)+' -132 '+(-350+b)+' Q-35 -329 4 -358Z','#e13a2b',key,2)
}
function helmet(c){
 const shell='M-59 -466 Q-49 -495 -15 -508 Q29 -529 66 -510 Q85 -500 93 -473 Q96 -467 80 -465 L43 -464 Q30 -456 12 -452 L-20 -454 L-18 -462Z'
 path(c,shell,ramp(c,0,-517,0,-450,'#56f5df','#0ac9c5','#03789c'),key,4)
 path(c,'M-52 -471 Q-35 -492 5 -501 Q28 -507 47 -500 Q5 -500 -18 -473Z','#004f77')
 path(c,'M-7 -472 Q18 -497 50 -494 Q23 -486 19 -472Z','#073958')
 path(c,'M-26 -498 Q21 -523 53 -511 Q78 -500 86 -481 Q63 -504 42 -504 Q12 -510 -26 -498Z','#bcfff1')
 path(c,'M-48 -468 L-37 -479 L-11 -478 L-20 -468Z M36 -472 Q55 -492 76 -479 L78 -472Z','#ffeb5f')
 path(c,'M-55 -464 C-16 -461 34 -470 70 -469 H110 Q119 -469 109 -463 Q94 -459 68 -460 Q51 -459 43 -457 Q13 -439 -1 -444 L-20 -451Z',key)
 path(c,'M6 -445 L15 -422 L29 -416 L42 -435',null,key,5)
 dot(c,16,-422,4.8,'#087d98',key,2)
}
function head(c,p,s){
 c.save();c.translate(36,-406);c.rotate(p.nod-.036*Math.sin((s.actorU??s.u)*4.5));c.translate(-36,406)
 path(c,'M-5 -418 Q-13 -440 -22 -446 L-37 -452 L-29 -455 L-53 -466 Q-16 -464 10 -481 C37 -496 67 -479 82 -452 L85 -428 Q56 -407 34 -410 L15 -394',white,key,3.4)
 const pouch='M72 -443 Q120 -422 288 -406 Q223 -370 160 -357 C110 -347 86 -379 72 -443Z'
 path(c,pouch,ramp(c,120,-418,135,-353,'#ffc33c','#ffa329','#f7672c'),key,4)
 path(c,'M93 -413 Q121 -351 194 -374 Q153 -355 127 -365 Q102 -374 93 -413Z','#f55735')
 path(c,'M106 -408 Q132 -367 231 -392 Q158 -365 129 -382Z','#ffcb35')
 path(c,'M94 -424 Q139 -390 247 -406 M97 -415 Q133 -380 212 -390',null,'#ea762d',1.7)
 path(c,'M59 -446 Q78 -457 108 -446 C164 -439 243 -438 292 -420 Q306 -416 305 -406 Q302 -394 296 -393 L291 -404 Q176 -418 94 -420 L69 -426Z',ramp(c,154,-447,153,-402,'#fff593','#ffc73a','#ff8b24'),key,3.8)
 path(c,'M91 -445 Q229 -433 276 -421 Q200 -430 103 -435Z',cream)
 path(c,'M279 -424 Q314 -419 299 -393 L291 -404 L273 -407Z','#ff582c',key,2.5)
 path(c,'M97 -430 Q207 -425 284 -412',null,'#e27423',2)
 oval(c,104,-440,5,2.2,'#bd601c')
 // Wraparound mirrored visor. The reflection is a miniature, coast-coloured speed stripe.
 path(c,'M-5 -459 Q29 -462 58 -465 L86 -463 L86 -451 L13 -448Z',key)
 const lens='M23 -456 Q48 -470 83 -462 L97 -453 L91 -436 Q82 -416 53 -421 Q34 -426 23 -456Z'
 path(c,lens,ramp(c,43,-466,59,-420,'#20789a','#68cecf','#b7f3df','#3698b9'),key,4)
 path(c,'M33 -456 L52 -462 L39 -442Z M79 -459 L92 -452 L79 -440Z','#d2fff7bb')
 path(c,'M43 -436 Q65 -424 86 -433 Q76 -416 53 -426Z','#0eaeb9')
 // The transparent visor leaves the same gold iris and forward gaze readable at thumbnail scale.
 withState(c,()=>{
  c.translate(59,-444);c.scale(1,p.blink)
  dot(c,0,0,14.1,'#fff8d8',key,2.8);dot(c,2,.3,10.2,'#ffb028',key,1.65)
  dot(c,4,.3,6.9,key);dot(c,6.2,-2.6,2.7,white);dot(c,2.5,3.4,1.2,cream)
 })
 path(c,'M40 -452 Q46 -465 65 -462 M54 -425 L72 -424',null,key,1.85)
 path(c,'M36 -452 L41 -444 M74 -456 L82 -450',null,'#f8ffedc4',2)
 helmet(c)
 const pulse=Math.max(0,1-Math.abs((s.actorU??s.u)-2.18)*3.4)
 if(pulse>0)withState(c,()=>{
  c.translate(80,-453);c.scale(pulse,pulse);path(c,'M0 -17 L3 -3 L15 0 L3 3 L0 14 L-3 3 L-18 0 L-3 -3Z','#fffbea')
 })
 c.restore()
}
function pelican(c,p,s){
 c.save();c.translate(-45,-243+p.bounce);c.rotate(p.lean*.92);c.translate(45,243)
 const u=s.actorU??s.u
 muffler(c,u)
 path(c,'M-121 -273 L-196 -281 L-174 -286 Q-209 -291 -225 -314 L-195 -309 Q-212 -324 -219 -338 L-130 -316Z',key,key,3)
 path(c,'M-210 -309 L-175 -301 L-186 -297Z M-197 -324 L-151 -306 L-172 -305Z','#456781')
 const body='M-193 -326 C-139 -332 -98 -353 -35 -350 Q-6 -348 0 -374 Q-9 -407 -4 -444 L56 -429 C50 -395 103 -354 69 -306 Q41 -245 -24 -237 Q-93 -237 -126 -265 Q-171 -275 -193 -326Z'
 path(c,body,ramp(c,-21,-383,32,-234,'#fffdf0','#fffef6','#d7f6f3','#8bc5df'),key,4.4)
 path(c,'M26 -414 Q68 -337 36 -304 Q42 -342 20 -369Z','#b7e6ed')
 path(c,'M-152 -278 Q-72 -267 -23 -290 Q49 -289 61 -321 Q54 -292 27 -272 Q-29 -236 -105 -259Z','#a2d6e6')
 path(c,'M-80 -245 Q-9 -228 40 -274 Q-9 -236 -80 -245Z','#5ab1cc')
 // Primary, secondary and covert feathers are designed as broad, lit gouache shapes.
 path(c,'M-201 -331 Q-168 -326 -125 -345 Q-72 -370 -31 -346 Q-4 -327 -27 -305 Q-83 -251 -178 -303Z',white,key,3.8)
 path(c,'M-198 -330 Q-161 -321 -107 -344 Q-150 -307 -109 -302 Q-168 -286 -198 -330Z','#37657d')
 path(c,'M-195 -323 Q-137 -307 -115 -321 L-147 -302Z',key)
 for(let j=0;j<5;j++){
  const x=-174+j*20,y=-319+j*5.3
  path(c,'M'+x+' '+y+' q33 2 66 -22 q-28 32 -43 32 q-13 -1 -23 -10Z',j<2?'#4a8baa':'#c3e6ee')
  path(c,'M'+(x+8)+' '+y+' q30 1 46 -12',null,j<2?'#a9e8f4':'#fffdf0',2.8)
 }
 for(let i=0;i<6;i++){
  const x=-110+(i%3)*19+(i>2?7:0),y=-333+(i>2?14:0)
  path(c,'M'+x+' '+y+' q-14 10 -13 14 q13 1 22 -12',null,'#8cc4d9',2.1)
 }
 head(c,p,s)
 // Scarf knot sits between the neck and the wing, never over the bill.
 path(c,'M-10 -386 Q21 -370 64 -383 L70 -364 Q33 -350 -12 -368Z',red,key,3.2)
 path(c,'M-8 -380 Q27 -365 64 -377',null,'#ffca45',5)
 path(c,'M-16 -380 Q-31 -373 -21 -362 L-9 -363 L0 -380Z','#e43d2a',key,2.6)
 path(c,'M-44 -328 C-39 -350 -19 -351 -2 -343 L49 -307 Q66 -294 101 -287 Q108 -278 101 -274 L94 -275 Q90 -268 78 -274 L71 -273 Q38 -282 -6 -297 Q-40 -302 -44 -328Z',white,key,3.3)
 path(c,'M-33 -320 Q4 -302 49 -295 L72 -282 Q22 -286 -25 -306Z','#b8e6ef')
 path(c,'M20 -315 Q44 -294 88 -284 M-18 -318 Q34 -297 68 -288',null,'#81bcca',2.3)
 c.restore()
}
export function cyclist(c,p,s){
 c.save();c.lineCap='round';c.lineJoin='round'
 oval(c,-17,4,285,12,'#572e3b44');oval(c,-3,1,235,6,'#49354553')
 for(let x of axles)oval(c,x,1,37,4.4,'#172638b8')
 bike(c,p);pelican(c,p,s);c.restore()
}
