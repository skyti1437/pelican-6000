// A white pelican in court dress. Pearl rims, a brocade saddle, a small enamel
// collar and the gilt chain are separate from the shared crank and wheel motion.
import {alpha,withState,path,oval,dot,line,rect,TAU} from '../../kit/pen.js'
import {wheel,axles,bb} from '../../rig/pose.js'
import {at,cut,tone,gild,jewel,leaf,flower,lamp,ink,plum,rose,pink,ivory,chalk,brass,gold,leafGold,lapis,night,blue,sea,jade,pine,fern,sage} from './pigment.js'
const iron='#251c28',flame='#e86535',honey='#ffbe48',snow='#fffbdf'
function pearlRim(c){
 dot(c,0,0,85.4,'#efd7a145')
 dot(c,0,0,89.8,null,iron,12.8);dot(c,0,0,90.7,null,lapis,7.7)
 dot(c,0,0,93,null,gold,2.52);dot(c,0,0,85,null,leafGold,3.2);dot(c,0,0,82,null,iron,1.8)
 for(let j=0;j<14;j++){
  at(c,0,0,1,()=>{
   path(c,'M2 -12 L-3 -80 M-2 -14 L4 -80',null,night,2.88)
   path(c,'M2 -12 L-3 -80 M-2 -14 L4 -80',null,leafGold,1.05)
   path(c,'M0 -56 Q-11 -73 -5 -81 Q0 -74 6 -81 Q11 -74 0 -56Z',jade,iron,1.48)
   path(c,'M0 -59 L-3 -75 Q3 -72 4 -76Z',leafGold)
   if(j%2)jewel(c,0,-88.7,3.5)
   else oval(c,0,-89,5.1,2.6,leafGold)
   for(let q of [-1,1])dot(c,10*q,-88.8,1.68,ivory)
  },TAU*j/14)
 }
 for(let j=0;j<7;j++)at(c,0,0,1,()=>{
  path(c,'M-3 -10 Q-13 -21 1 -34 Q14 -23 3 -10Z',rose,iron,1.61)
  path(c,'M0 -11 Q-7 -22 1 -28 Q6 -20 0 -11Z',gold)
 },TAU*j/7)
 dot(c,0,0,14,lapis,iron,2.75);jewel(c,0,0,10,jade);dot(c,0,0,4.8,ivory,iron,1.85)
}
function hardware(c){
 const tube=(d,w)=>{
  path(c,d,null,iron,w+5.4);path(c,d,null,gold,w+2.3);path(c,d,null,rose,w-1)
  withState(c,()=>{c.translate(-1.7,-1.64);path(c,d,null,'#ffae6d',1.2)})
 }
 tube('M-148 -96 L-42 -205 L0 -91Z',6.3)
 tube('M-42 -205 Q28 -205 98 -211 L0 -91 L-42 -205',10)
 tube('M96 -228 L109 -177 Q131 -122 168 -96',7.3)
 tube('M-42 -205 L-54 -242 M96 -225 L92 -246 Q91 -250 112 -256',4.14)
 for(let n=0;n<8;n++){
  const x=-29+n*16.4,y=-205-n*.64
  path(c,'M'+x+' '+y+' l5 -2.2 5 2 -4 2.5Z',leafGold)
 }
 for(let j=0;j<6;j++)dot(c,17+13.5*j,-111-16.2*j,2.32,leafGold)
 for(let [x,y] of [[96,-213],[-42,-205],[168,-96],[-148,-96]])jewel(c,x,y,6.64,jade)
 // A folded saddle textile with a scalloped hem, pearl fringe and embroidered tulips.
 path(c,'M-96 -244 Q-51 -252 -10 -247 L-21 -232 Q-70 -223 -91 -229Z',plum,iron,3.16)
 path(c,'M-101 -238 Q-69 -231 -32 -239 L-40 -213 Q-44 -205 -57 -210 Q-69 -197 -80 -211 Q-96 -206 -99 -214Z',lapis,iron,2.8)
 path(c,'M-97 -232 Q-67 -226 -39 -233 M-95 -218 Q-86 -212 -79 -219 Q-65 -205 -56 -218 Q-46 -212 -42 -220',null,leafGold,2.09)
 for(let j=0;j<4;j++)flower(c,-89+j*13.59,-223,5.3,0)
 for(let j=0;j<5;j++){
  const x=-94+11.62*j,y=-214+Math.sin(j*.75)*5
  line(c,x,y,x,y+10,gold,1.8);dot(c,x,y+11,2.7,ivory,iron,.9)
 }
 const loop='M-149 -108 L0 -119 A28 28 0 1 1 0 -63 L-149 -84 A12 12 0 0 1 -149 -108Z'
 path(c,loop,null,iron,5.2);path(c,loop,null,gold,1.97)
 for(let j=0;j<15;j++)dot(c,-140+j*9.5,-108.6-j*.72,1.26,ivory)
 jewel(c,-148,-96,8.4,jade);dot(c,-148,-96,3.3,iron)
 path(c,'M109 -255 C151 -265 134 -289 120 -283 L86 -281',null,iron,9.8)
 path(c,'M109 -255 C151 -265 134 -289 120 -283 L86 -281',null,leafGold,4.59)
 path(c,'M111 -284 Q112 -302 127 -301 Q142 -299 143 -283Z',gold,iron,2.59)
 path(c,'M115 -288 Q121 -301 131 -296 M113 -284 L142 -284',null,ivory,2.06)
 jewel(c,126,-301,3.82)
 path(c,'M133 -274 Q167 -251 147 -222 M139 -272 Q171 -246 153 -216',null,iron,1.76)
 jewel(c,151,-221,5.22,jade)
}
function leg(c,j,near){
 const {hip:h,knee:k,ankle:a,pedal:m,tilt}=j
 line(c,0,bb,m.x,m.y,iron,9.4);line(c,0,bb,m.x,m.y,gold,4.57)
 const d='M'+h.x+' '+h.y+' L'+k.x+' '+k.y+' L'+a.x+' '+a.y
 path(c,d,null,iron,17.8);path(c,d,null,near?'#f18739':'#a3472d',11.4)
 line(c,h.x+2,h.y,k.x+2,k.y,near?leafGold:honey,2.75)
 line(c,k.x+2,k.y,a.x+1,a.y,near?leafGold:honey,2.4)
 dot(c,k.x,k.y,5.83,near?'#f29136':'#a84d2e');dot(c,k.x-2,k.y-2.5,1.92,ivory)
 at(c,a.x,a.y,1,()=>{
  for(let j=0;j<4;j++){
   line(c,-5,-j*4.25,5,-j*4.25,j===2?lapis:brass,2.19)
   if(j===2)dot(c,0,-j*4.25,2.7,jade,leafGold,1.6)
  }
 },Math.atan2(k.y-a.y,k.x-a.x)+Math.PI*.5)
 at(c,m.x,m.y,1,()=>{
  rect(c,-18,-1,42,8,iron);rect(c,-13,1.4,30,2.23,leafGold)
  path(c,'M-22 -8 Q-21 -17 -10 -12 Q-2 -8 12 -12 Q30 -17 34 -10 L25 -7 Q33 -7 35 -3 L22 -2 Q27 2 23 2 Q5 -1 -12 1 Q-23 2 -22 -8Z',near?'#ff9936':'#bf5c2c',iron,2.5)
  path(c,'M-13 -9 Q2 -5 24 -8 M-9 -7 Q0 -2 20 -3',null,near?leafGold:honey,1.76)
 },tilt)
}
function cycle(c,p){
 for(let x of axles)at(c,x,-wheel,1,()=>cut(c,'rim',[-101,-101,202,202],1.69,pearlRim),p.spin)
 leg(c,p.legs[1],false);cut(c,'hardware',[-175,-312,361,270],1.52,hardware)
 at(c,0,bb,1,()=>{dot(c,0,0,25.2,lapis,iron,2.5);flower(c,0,0,23,1)},p.legs[0].phi)
 leg(c,p.legs[0],true);jewel(c,0,bb,7.3,jade)
}
function coverts(c){
 path(c,'M-169 -308 L-238 -325 Q-225 -304 -189 -288 L-210 -288 Q-195 -267 -148 -265 L-179 -253 Q-133 -249 -91 -267Z',lapis,iron,3.42)
 path(c,'M-228 -318 Q-182 -289 -132 -290 M-201 -284 Q-161 -273 -130 -282 M-160 -259 Q-141 -263 -121 -271',null,leafGold,1.75)
 const breast='M-205 -324 Q-179 -317 -144 -334 Q-102 -351 -38 -354 Q-2 -356 -4 -385 C-9 -414 -17 -439 6 -461 Q31 -486 64 -466 L61 -423 Q48 -403 65 -374 C97 -319 59 -255 -12 -242 Q-69 -228 -106 -254 Q-165 -255 -205 -324Z'
 path(c,breast,tone(c,-18,-336,-4,-235,chalk,'#fff6d9','#d8dbbb','#8fafa2'),iron,4.4)
 path(c,'M27 -418 Q15 -385 45 -349 Q67 -317 48 -288 Q13 -263 -44 -267 Q-7 -265 28 -255 C88 -286 91 -340 59 -376 Q39 -404 49 -414Z','#bdd2b8')
 path(c,'M-2 -429 Q0 -403 6 -391 M8 -436 Q10 -413 13 -399 M19 -428 Q20 -411 26 -402 M50 -370 Q70 -344 60 -323 M-100 -255 Q-57 -239 -26 -248 M-53 -249 Q-7 -243 23 -268',null,'#8f9780',1.26)
 // A second row of tiny contour feathers follows the curve of the breast.
 for(let j=0;j<6;j++)at(c,-63+18*j,-257-12*Math.sin(j*.43),.82,()=>{
  path(c,'M-7 -2 Q-4 7 6 3 M-3 -7 Q1 -2 8 -5',null,'#899b79',1.05)
 },-.15-.036*j)
 // Each flight feather is a separate scalloped ivory blade over a dark tip.
 path(c,'M-204 -321 C-150 -323 -91 -373 -36 -343 Q-2 -328 -32 -300 C-70 -260 -154 -281 -204 -321Z','#fbf4d3',iron,3.14)
 for(let j=0;j<7;j++)at(c,-189+j*14.3,-321+5.69*j,1-j*.044,()=>{
  path(c,'M-12 -3 C8 1 29 -3 72 -19 Q97 -26 93 -17 Q53 18 -12 -3Z',j<3?'#e7dfbb':ivory,'#485955',1.32)
  path(c,'M-12 -3 Q6 0 30 -5 L20 4 Q-1 4 -12 -3Z',j<4?'#285670':'#82aaa1')
  path(c,'M-8 -2 Q26 4 78 -16',null,brass,1.02)
  for(let i=0;i<4;i++)line(c,20+i*9,-.2-i*.95,28+i*9,-6-i*1.67,'#9fa785',.91)
 },-.05*j)
 for(let k=0;k<3;k++)for(let j=0;j<5-k;j++){
  const x=-109+15.83*j+6*k,y=-333+12*k-3.39*j
  at(c,x,y,1,()=>{
   path(c,'M-10 1 Q-20 13 -17 13 Q-5 18 9 -4',snow,'#7f8d76',1.55)
   path(c,'M-13 11 Q-6 9 2 0',null,gold,1.03)
  })
 }
}
function face(c){
 path(c,'M12 -424 Q-6 -447 -48 -451 L-29 -461 Q-57 -466 -64 -482 Q-22 -472 17 -487 Q70 -498 91 -464 C103 -444 91 -412 55 -407 Q32 -403 12 -424Z',snow,iron,3.44)
 path(c,'M-43 -474 Q-22 -469 14 -474 M-33 -456 Q-16 -458 10 -450 M-22 -465 Q-2 -464 17 -453 M-2 -449 Q17 -444 18 -427 M21 -449 Q24 -433 39 -424',null,'#9a9977',1.24)
 const sac='M74 -438 Q139 -426 290 -406 C249 -382 212 -366 164 -358 Q111 -348 93 -386 Q83 -403 74 -438Z'
 path(c,sac,tone(c,163,-420,150,-355,'#ffda69','#ffb344','#ed7832','#cc4130'),iron,3.72)
 path(c,'M88 -423 Q113 -343 220 -379 Q117 -334 88 -416Z','#df572a')
 for(let i=0;i<7;i++){
  const x=92+i*4,y=-421+i*.5
  path(c,'M'+x+' '+y+' Q'+(107+i*10)+' '+(-351-i*7)+' '+(257-i*6)+' '+(-395-i),null,i%2?'#fce086':'#bc532f',1.05)
 }
 path(c,'M65 -447 Q81 -458 105 -451 C163 -440 247 -436 291 -421 Q310 -415 305 -400 L298 -391 L292 -404 Q210 -412 109 -420 Q82 -421 72 -430Z',tone(c,139,-446,136,-401,'#ffed96','#ffc654','#e88c34'),iron,3.39)
 path(c,'M93 -446 Q203 -436 283 -420 L147 -434Z',chalk)
 path(c,'M94 -432 Q213 -421 289 -411 M101 -429 Q149 -424 182 -423',null,'#b24e27',1.43)
 path(c,'M284 -422 Q315 -415 298 -391 Q290 -405 274 -407Z',flame,iron,1.96)
 oval(c,107,-441,5.6,1.96,brass)
 path(c,'M32 -457 Q41 -469 66 -469 Q80 -464 81 -442 L70 -428 Q51 -430 40 -438Z',gold,ink,2.13)
 path(c,'M41 -432 Q54 -422 74 -426 M39 -465 Q54 -476 70 -467',null,ink,1.71)
 // A scarlet, gold-banded court cap with a white egret plume.
 path(c,'M-27 -460 C-46 -496 -9 -512 11 -513 Q58 -525 82 -490 L73 -475 Q26 -485 -27 -460Z',rose,ink,3.6)
 path(c,'M-19 -482 C-5 -507 45 -510 70 -490 Q42 -497 -19 -482Z','#e26051')
 path(c,'M-25 -484 Q10 -511 56 -500 M-30 -476 Q14 -500 75 -484 M-2 -505 Q11 -494 32 -491',null,gold,2.22)
 path(c,'M-35 -463 Q26 -498 86 -486 L85 -475 Q28 -485 -27 -450Z',lapis,ink,2.19)
 path(c,'M-31 -463 Q18 -494 84 -483 M-27 -454 Q18 -483 86 -477',null,leafGold,1.83)
 for(let i=0;i<11;i++)dot(c,-20+i*9.37,-462-17.5*Math.sin(i*.159)-i*.23,2.13,ivory,brass,.95)
 path(c,'M48 -483 C20 -500 -20 -541 -65 -517 Q-47 -553 4 -530 Q47 -518 48 -483Z',ivory,ink,2.32)
 path(c,'M-54 -523 Q5 -539 44 -488 M-36 -526 Q-22 -530 -12 -534 M-12 -524 Q4 -524 18 -515',null,'#af9962',1.64)
 jewel(c,48,-484,11.8,jade)
}
function reach(c){
 path(c,'M-12 -379 Q31 -354 66 -385 L72 -365 Q36 -337 -7 -362Z',rose,ink,2.85)
 path(c,'M-7 -376 Q26 -352 69 -380 M-2 -363 Q30 -346 69 -373',null,leafGold,2.35)
 for(let j=0;j<8;j++)dot(c,-1+j*9.43,-362+8.1*Math.sin(j*.49),3.42,ivory,brass,.8)
 jewel(c,36,-353,7.16,jade)
 path(c,'M-39 -331 Q-31 -359 -5 -345 Q25 -328 46 -306 Q66 -292 99 -289 Q111 -284 103 -277 Q97 -269 90 -275 Q86 -269 78 -274 Q71 -270 64 -277 C16 -279 -37 -306 -39 -331Z',snow,iron,3.12)
 path(c,'M-24 -317 Q23 -290 77 -282 Q32 -275 -24 -311Z','#a7c5b2')
 path(c,'M-18 -321 Q4 -302 36 -301 Q57 -287 98 -282 M-10 -303 Q36 -285 69 -282 L79 -275 M17 -309 Q52 -291 77 -289',null,'#838a72',1.34)
 for(let j=0;j<4;j++)at(c,-25+j*9,-330+j*7,1,()=>path(c,'M1 -7 Q-3 0 12 5 M6 -4 Q6 -1 12 1',null,'#a8ab86',1.25))
}
export function regalia(c,p,s){
 withState(c,()=>{
  c.lineJoin='round';c.lineCap='round'
  oval(c,-5,5,262,9,'#6f322e42')
  for(let x of axles)oval(c,x,2.1,47,4.3,'#44243091')
  cycle(c,p)
  at(c,-44,-241+p.bounce,1,()=>{
   c.translate(44,241)
   cut(c,'whiteBreast',[-248,-495,361,280],1.63,coverts)
   at(c,39,-420,1,()=>{
    c.translate(-39,420)
    cut(c,'gular',[-77,-569,397,230],1.66,face)
    at(c,57,-451,1,()=>{
     dot(c,0,0,13.1,chalk,ink,2.48);dot(c,1,0,9.9,honey,ink,1.46)
     dot(c,3,-.44,7.24,ink);dot(c,5,-3.61,2.51,chalk);dot(c,1,3.2,1.24,ivory)
    },0,p.blink)
    if(!s.reflected)alpha(c,Math.max(0,Math.sin(5.1*s.u-.08))**9,()=>lamp(c,53,-489,1.08,.2))
   },p.nod)
   cut(c,'wrist',[-55,-402,187,150],1.61,reach)
  },p.lean)
 })
}
