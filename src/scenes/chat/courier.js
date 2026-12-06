// A tiny mail carrier in a large world. Its cutout has binary transparency,
// as an indexed animation would. Spin, legs and contact points use the film rig.
import {path,line,oval,dot,rect,withState,TAU} from '../../kit/pen.js'
import {start} from '../../beat/timeline.js'
import {axles,bb,wheel} from '../../rig/pose.js'
import {grad,place,stamp,indexed} from './codec.js'
const night='#151f3e',pearl='#fffdf0',foam='#c0e3f0',sea='#257890',spray='#60d7cd',navy='#294968'
const amber='#ffce70',heel='#f67544',bright='#ffec9c',ruby='#e74b43',wine='#923d52'
let cel
function rim(c,x,t){
 place(c,x,-wheel,1,()=>{
  dot(c,0,0,88.5,null,night,15);dot(c,0,0,85,null,bright,6)
  dot(c,0,0,79,null,night,5)
  for(let i=0;i<16;i++){
   c.rotate(TAU/16)
   line(c,3*(i%2?1:-1),0,0,-79,navy,2.5)
   if(i%4===0)line(c,0,-81,0,-89,ruby,6)
   if(i%8===0){line(c,0,-65,0,-47,night,9);line(c,0,-64,0,-48,amber,4)}
  }
  dot(c,0,0,11,pearl,night,5);dot(c,0,0,4,sea)
 },t)
}
function leg(c,l,near){
 const {hip:h,knee:k,ankle:a,pedal:q}=l
 line(c,0,bb,q.x,q.y,night,13);line(c,0,bb,q.x,q.y,foam,5)
 const d='M'+h.x+' '+h.y+' L'+k.x+' '+k.y+' '+a.x+' '+a.y
 path(c,d,null,night,24);path(c,d,null,near?heel:wine,14)
 if(near)line(c,k.x-1,k.y+4,a.x-1,a.y-2,amber,6)
 place(c,q.x,q.y,1,()=>{
  path(c,'M-23 -12 Q-16 -24 -6 -15 Q0 -11 12 -13 Q31 -17 34 -10 L27 -6 36 -3 32 1 -17 1 Q-25 -1 -23 -12Z',near?amber:heel,night,5)
  path(c,'M-12 -11 L19 -7 M0 -8 L18 -3',null,heel,3)
  rect(c,-21,0,44,9,night);rect(c,-16,3,30,3,bright)
 },l.tilt)
}
function bicycle(c,p){
 oval(c,4,2,259,10,'#9e5158')
 for(const x of axles)rim(c,x,p.spin)
 leg(c,p.legs[1],false)
 const tube=(d,w,a=ruby,b='#ff905c')=>{
  path(c,d,null,night,w+10);path(c,d,null,a,w)
  withState(c,()=>{c.translate(-1.7,-2);path(c,d,null,b,.33*w)})
 }
 for(const x of axles){
  const d='M'+(x-88)+' -152 a104 104 0 0 1 161 -17'
  tube(d,6,foam,pearl)
 }
 tube('M-148 -96 L-45 -208 L0 -91Z',7)
 tube('M-45 -208 L98 -208 Q69 -142 0 -91Z',13)
 tube('M94 -230 L111 -176 Q130 -120 168 -96',9)
 tube('M-45 -207 L-55 -239 M94 -224 L89 -247 119 -259',7,foam,pearl)
 tube('M118 -259 Q138 -278 117 -284 L87 -284',9,navy,foam)
 path(c,'M-90 -252 Q-61 -256 -20 -248 Q-8 -244 -19 -237 L-74 -232 Q-92 -233 -90 -252Z',wine,night,5)
 path(c,'M-83 -245 L-39 -243 M-31 -208 H-12 M65 -208 H81',null,bright,5)
 path(c,'M114 -250 Q172 -251 145 -198 M-222 -212 H-83 M-211 -210 L-148 -96 -111 -206',null,night,5)
 rect(c,-224,-211,14,15,night);rect(c,-221,-207,8,8,ruby)
 const guard='M-149 -111 L-4 -119 A28 28 0 1 1 -2 -63 L-149 -81 A15 15 0 0 1 -149 -111Z'
 path(c,guard,sea,night,5);path(c,'M-133 -102 L-32 -108',null,spray,4)
 for(const x of axles){dot(c,x,-96,9,foam,night,4);dot(c,x,-96,3,navy)}
 dot(c,0,bb,25,foam,night,6)
 place(c,0,bb,1,()=>{for(let i=0;i<5;i++){c.rotate(TAU/5);dot(c,15,0,4.3,sea)}},p.legs[0].phi)
 leg(c,p.legs[0],true)
 dot(c,0,bb,8.2,pearl,night,4)
 path(c,'M108 -225 L134 -230 Q146 -221 137 -208 L110 -209Z',amber,night,5)
 oval(c,134,-219,5,9,pearl,night,3)
 path(c,'M111 -282 Q111 -305 130 -304 Q146 -303 144 -282Z',amber,night,5)
 line(c,109,-281,146,-281,night,5);dot(c,128,-305,4,night);dot(c,123,-294,4,pearl)
 // The image gives one tiny chime while the host window shakes three times.
 const v=p.t-start(16)-3
 if(v>=0&&v<.5){
  const r=Math.floor(v*8)
  for(let j=0;j<3;j++){
   const a=-1.36+j*.57,k=22+r*5,m=k+16-r*3
   const x=128+Math.cos(a)*k,y=-294+Math.sin(a)*k,X=128+Math.cos(a)*m,Y=-294+Math.sin(a)*m
   line(c,x,y,X,Y,night,9);line(c,x,y,X,Y,bright,4)
  }
 }
}
function head(c,p){
 place(c,36,-416,1,()=>{
  c.translate(-36,416)
  path(c,'M-2 -412 Q-23 -441 -52 -436 L-31 -450 -62 -457 Q-39 -478 -7 -471 C10 -495 72 -503 92 -469 Q102 -445 86 -424 Q77 -400 38 -405',pearl,night,7)
  path(c,'M-45 -457 Q-18 -468 -4 -449 L-11 -420 -28 -436 -14 -438Z M41 -421 Q61 -411 79 -424 Q54 -391 34 -417Z',foam)
  // Teal peak, brass badge and a pair of little envelope wings.
  path(c,'M-13 -476 Q-40 -504 -4 -518 Q29 -529 74 -517 Q101 -511 90 -480 L68 -469 -4 -465Z',grad(c,-521,58,spray,sea,navy),night,7)
  path(c,'M-9 -473 Q19 -490 78 -485 L86 -475 Q17 -475 -7 -462Z',night)
  path(c,'M51 -477 Q86 -489 117 -479 Q104 -465 75 -465Z',sea,night,6)
  path(c,'M-20 -501 Q-8 -514 13 -513 L1 -506Z',pearl)
  dot(c,51,-502,14,amber,night,4);path(c,'M44 -506 L51 -500 59 -506',null,wine,3.1)
  // The gular pouch opens in a bright curve well below the narrow mandible.
  path(c,'M77 -433 L290 -404 Q233 -360 165 -350 Q103 -337 89 -380Z',grad(c,-430,90,bright,amber,heel,ruby),night,7)
  path(c,'M100 -412 C111 -356 146 -356 226 -383 Q178 -354 134 -359 Q110 -360 100 -412Z',heel)
  path(c,'M124 -383 Q157 -362 215 -390 M224 -393 L243 -398',null,bright,5)
  path(c,'M75 -446 Q90 -459 109 -453 C155 -445 241 -443 291 -422 Q314 -416 304 -395 L297 -388 287 -402 Q160 -414 80 -420Z',amber,night,7)
  path(c,'M91 -445 Q123 -446 259 -423 L181 -431 99 -437Z',pearl)
  path(c,'M284 -424 Q318 -417 299 -391 L288 -404 272 -406Z',ruby,night,4.5)
  oval(c,110,-443,7,3.1,wine)
  oval(c,18,-427,15,7,'#ff967d')
  place(c,46,-443,1,()=>{
   c.scale(1,Math.max(.11,p.blink))
   dot(c,0,0,20,pearl,night,5);oval(c,5,0,12.4,15.4,night)
   dot(c,1,-7,6,pearl);dot(c,10,5,3.3,spray)
  })
  path(c,'M24 -468 Q34 -476 50 -471',null,night,4.5)
 },p.nod)
}
function courier(c,p){
 const b=Math.sin(p.phase*TAU)
 path(c,'M-110 -300 L-225 -319 -204 -303 -233 -305 Q-216 -279 -148 -265Z',navy,night,7)
 path(c,'M-211 -296 L-185 -289 M-194 -304 L-163 -295',null,foam,4.5)
 path(c,'M-203 -327 Q-185 -317 -118 -342 Q-70 -357 -13 -355 Q5 -364 -7 -413 Q-22 -464 32 -475 Q79 -484 61 -403 Q88 -338 65 -291 Q30 -233 -37 -235 Q-119 -229 -171 -288Z',pearl,night,7)
 path(c,'M-197 -319 Q-131 -299 -80 -277 Q-17 -247 50 -286 Q-19 -205 -139 -274Z M36 -409 Q30 -378 55 -351 Q42 -330 0 -330 Q31 -339 23 -362 L20 -404Z',foam)
 path(c,'M-196 -322 Q-154 -321 -84 -348 Q-24 -368 -22 -322 Q-38 -275 -132 -286Z',foam,night,6)
 path(c,'M-181 -317 Q-133 -316 -114 -331 L-128 -307 -103 -319 Q-118 -278 -181 -317Z',navy)
 head(c,p)
 // Two independent wind tails behind a polka-dot neckerchief.
 place(c,-4,-381,1,()=>{
  path(c,'M6 -6 C-65 -5 -97 -60 -171 -37 L-158 -22 -189 -9 Q-114 -23 -72 -3 Q-19 18 6 11Z',ruby,night,6)
  path(c,'M-10 -10 C-49 -41 -82 -49 -142 -53 L-120 -35 -136 -31 Q-65 -34 -19 -2Z',heel,night,5)
  for(let i=0;i<4;i++)dot(c,-46-i*27,-5-i*5,3.6,pearl)
 },b*.078)
 path(c,'M-12 -396 Q22 -378 73 -396 L78 -371 Q43 -349 -15 -374Z',ruby,night,6)
 path(c,'M12 -376 Q41 -369 62 -381',null,'#ff9b61',4)
 path(c,'M0 -359 L-93 -278',null,night,18);path(c,'M0 -359 L-93 -278',null,sea,9)
 place(c,-100,-301,1,()=>{
  path(c,'M-54 -31 H52 Q59 -30 59 -23 V37 Q57 45 50 45 H-48 Q-56 45 -56 37 V-24Z',sea,night,7)
  path(c,'M-56 -22 V8 L2 24 58 8 V-22Z',spray,night,4)
  path(c,'M-28 -14 H30 V20 H-28Z',pearl,night,4);path(c,'M-26 -11 L2 7 29 -11',null,navy,4)
  dot(c,2,6,5.7,ruby)
 },-.15-.045*b)
 path(c,'M-34 -344 Q-10 -365 30 -326 Q47 -300 98 -294 Q116 -287 102 -274 Q94 -270 86 -276 Q79 -268 69 -275 Q17 -277 -27 -303 Q-45 -317 -34 -344Z',pearl,night,6)
 path(c,'M-30 -328 Q-12 -300 71 -286 L86 -278 Q-20 -284 -30 -328Z',foam)
 path(c,'M6 -304 Q43 -286 72 -286 M57 -296 L84 -287',null,sea,3.7)
}
function sprite(c,p){
 c.scale(.5,.5);c.translate(282,552)
 bicycle(c,p)
 c.translate(-48,-243+p.bounce);c.rotate(p.lean);c.translate(48,243)
 courier(c,p)
}
export function initBird(){cel??=indexed(316,286,sprite)}
export function actor(c,p){
 stamp(c,cel(p.phase+'|'+p.spin+'|'+p.t,p),-282,-552,632,572)
}
