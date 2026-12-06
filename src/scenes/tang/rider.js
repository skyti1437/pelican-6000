// The saddle sash and the long flying sash follow different gusts.
// Neither inherits the nod of the head, the blink or the pedal vibration.
import {withState,alpha,line,dot,oval,path,TAU} from '../../kit/pen.js'
import {axles,wheel,bb} from '../../rig/pose.js'
import {mix,soft,smooth} from '../../beat/timeline.js'
import {ink,press,soot,umber,pale,paper,edge,at,bloom,silk} from './quill.js'
function ribbons(c,t){
 const gust=soft(.08,1.52,t),wave=Math.sin(t*3.7)*18,sign=Math.cos(t*4.07+.8)*15
 const reach=soft(1.47,2.95,t)*(1-soft(3.77,5.06,t)),release=soft(4.14,5.68,t)
 const settle=soft(5.46,6.98,t)
 const bow=soft(.14,1.37,t)*(1-soft(4.57,5.82,t))
 // The chase begins behind the saddle. Lift comes before extension to keep the
 // entire ribbon above the crest as it flies past the rider's bill.
 const lift=soft(1.68,2.61,t)*(1-soft(4.27,5.2,t))
 const base=[[-40,-300],[-155,-325+wave],[-244,-316+sign],[-295,-372+wave],
 [-276,-428-wave],[-207,-427+sign],[-181,-390+sign],[-216,-356+sign],
 [-292,-376+wave],[-346,-411+sign],[-411,-433-wave],[-469,-420-sign],
 [-505,-372+wave],[-496,-324+sign],[-452,-302-wave],[-392,-314-sign],
 [-377,-364+wave],[-416,-397+sign],[-477,-384+sign],[-520,-341-wave],
 [-563,-269-wave],[-629,-265+wave]]
 const sky=[[-40,-300],[-166,-330+sign],[-253,-352+wave*.5],[-286,-417+sign],
 [-252,-480-wave*.4],[-190,-473+sign],[-170,-423+sign],[-212,-394+wave*.25],
 [-277,-417+sign],[-294,-484+sign],[-244,-540+wave],[-133,-566-wave],
 [-12,-594+sign],[106,-666+wave],[237,-689+sign],[317,-641+sign],
 [310,-582+wave*.64],[257,-574+sign],[235,-623+wave*.6],[272,-665+sign],
 [359,-673+wave*.72],[475,-655-wave]]
 const knots=base.map(([x,y],i)=>{
  const a=i<9?bow:reach,b=i<9?bow:lift
  const dx=mix(x,sky[i][0],a),dy=mix(y,sky[i][1],b),end=smooth(11,21,i)
  const flatten=release*end
  const tx=dx*(.68+.32*gust)-flatten*66+settle*end*155
  const ty=dy+flatten*(230+sign)+settle*end*24
  // The raised fabric sweeps under the colophon, then climbs over the crest.
  const fx=tx+t*1000/6
  const ceiling=-458-323*smooth(168,347,fx)
  const softFold=ceiling+Math.log1p(Math.exp((ty-ceiling)*.022))/.022
  return [tx-smooth(19,21,i)*reach*Math.max(0,fx-1013),softFold]
 })
 silk(c,knots,35,t*.85)
 const low=1+Math.sin(3*t)*.08
 const second=[[-53,-251],[-122,-244+sign*.5],[-220,-276+wave],[-282,-266-wave],[-335,-212+sign],[-392,-223-wave],[-414,-292*low],[-355,-316-wave],[-344,-251+sign],[-403,-228+wave],[-494,-280+sign]]
 const returnFold=soft(4.37,5.36,t)
 silk(c,second.map(([x,y],i)=>[mix(x,-53-37*i,returnFold),mix(y,-251-Math.sin(i*.76+wave*.014)*26+i*2.7,returnFold)]),15,t-.6,umber,true)
}
function tyre(c,x,p){
 at(c,x,-wheel,1,()=>{
  dot(c,0,0,91.8,paper)
  for(let j=0;j<3;j++){
   const r=[94.24,89.6,84.6][j]
   for(let q=0;q<2;q++){
    const pts=[]
    for(let k=0;k<=62;k++){
     let a=(k/62+q)*Math.PI+.1*j-.52
     const rad=r+.38*Math.sin(a*7+j*2)+.25*Math.cos(a*13+j*.4)
     pts.push([rad*Math.cos(a),rad*Math.sin(a)])
    }
    press(c,pts,[3.35,1.55,2.25][j])
   }
  }
  for(let j=0;j<12;j++){
   at(c,0,0,1,()=>{
    ink(c,'M-1 -12 Q-5 -35 -.5 -84 M-1 -54 Q2 -77 0 -84',1.08,umber)
    ink(c,'M-1 -13 C-6 -21 -6 -27 0 -36 C5 -28 4 -18 -1 -13Z',1.26)
    if(!(j%3))ink(c,'M-4 -93 Q-2 -85 4 -85 L9 -91 M5 -90 Q8 -86 10 -85',1.33)
    if(j%3===1)ink(c,'M-3 -72 Q-2 -78 0 -83 Q3 -81 4 -75 M-16 -82 Q-8 -77 -1 -82',.94,umber)
   },j*TAU/12)
  }
  dot(c,0,0,16,paper,soot,1.65);bloom(c,0,0,14.4,7);dot(c,0,0,3.5,soot)
 },p.spin)
}
function joint(c,a,b,w=11){
 const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
 at(c,a.x,a.y,1,()=>{
  const s=w*.5
  const shape='M0 '+(-s)+' Q'+d*.3+' '+(-s*.72)+' '+d+' '+(-s*.94)+' L'+d+' '+s+' Q'+d*.42+' '+(s*.68)+' 0 '+s+'Z'
  path(c,shape,paper,soot,2.56)
  press(c,[[1,-s*.47],[.38*d,-s*.5],[d-3,-s*.61]],.84,pale)
  for(let j=0;j<5;j++){
   const x=d*(.58+j*.068)
   press(c,[[x+.76,-s*.82],[x-.66,.1],[x+.8,s*.68]],.92,umber)
  }
 },Math.atan2(dy,dx))
}
function leg(c,j){
 const {hip:h,knee:k,ankle:a,pedal:m}=j
 line(c,0,bb,m.x,m.y,soot,8.6);line(c,0,bb,m.x,m.y,paper,4.17)
 joint(c,h,k,13.15);joint(c,k,a,10.68)
 dot(c,k.x,k.y,7,paper,soot,1.86)
 at(c,k.x,k.y,1,()=>ink(c,'M-4 -3 Q1 -7 5 -1 M-5 2 Q-2 4 3 4',1.09))
 at(c,m.x,m.y,1,()=>{
  edge(c,'M-17 -1 Q2 -4 22 -1 L22 6 Q0 8 -17 5Z',2.45)
  ink(c,'M-15 2 L15 3',1.18)
  edge(c,'M-21 -11 Q-15 -16 -6 -11 Q4 -10 17 -15 Q26 -17 31 -12 L24 -9 Q35 -9 35 -5 Q27 -4 20 -2 Q28 -2 30 1 Q20 3 13 0 Q0 3 -18 0 Q-23 -3 -21 -11Z',2.61)
  ink(c,'M-14 -8 Q0 -5 24 -9 M-9 -6 Q4 -3 19 -3 M-6 -6 Q-4 -2 8 0 M19 -14 Q22 -11 25 -11',1.23,umber)
 },j.tilt)
}
function frame(c,p){
 for(const x of axles)tyre(c,x,p)
 leg(c,p.legs[1])
 // Hollow bamboo-like tubing and a scalloped saddle. A thin inner contour
 // keeps the direction of the brush visible without a grey metal wash.
 const tube=(ds,w)=>{
  path(c,ds,null,soot,w+4.86);path(c,ds,null,paper,w)
  withState(c,()=>{c.translate(-1.35,-.8);ink(c,ds,1.08,umber)})
 }
 tube('M-148 -96 Q-79 -96 0 -91 L-43 -204 L-148 -96',4.86)
 tube('M-54 -239 L-43 -204 Q20 -199 98 -206 Q46 -138 0 -91 L-43 -204',8.15)
 tube('M103 -252 Q84 -239 95 -223 Q122 -148 168 -96',6.98)
 edge(c,'M-94 -239 C-85 -257 -73 -248 -56 -246 Q-34 -245 -13 -246 Q-7 -240 -20 -237 C-45 -237 -44 -222 -69 -230 Q-71 -235 -94 -239Z',2.72)
 ink(c,'M-85 -239 Q-57 -241 -51 -234 Q-35 -237 -26 -241 M-85 -238 Q-66 -226 -57 -229',1.26)
 ink(c,'M-39 -196 Q-33 -201 -28 -199 M-34 -196 Q-31 -198 -28 -197 M81 -202 L82 -209 M85 -201 L87 -209 M18 -105 Q11 -106 8 -111 M21 -110 Q16 -111 11 -116 M97 -222 L102 -225 M102 -214 L106 -218',1.76)
 path(c,'M-149 -107 L1 -119 A28 28 0 1 1 -1 -63 L-149 -85 A11 11 0 0 1 -149 -107Z',null,soot,3)
 path(c,'M-149 -107 L1 -119 A28 28 0 1 1 -1 -63 L-149 -85 A11 11 0 0 1 -149 -107Z',null,paper,1.1)
 at(c,0,bb,1,()=>{
  dot(c,0,0,26,paper,soot,2.2);bloom(c,0,0,23,8)
 },p.legs[0].phi)
 dot(c,-148,-96,9,paper,soot,2.28);dot(c,-148,-96,3.8,soot)
 leg(c,p.legs[0]);dot(c,0,bb,6,paper,soot,2.25);dot(c,0,bb,2,soot)
 tube('M101 -252 C145 -263 134 -291 115 -282 L88 -280',4.4)
 edge(c,'M110 -282 Q112 -303 128 -300 Q138 -299 143 -282 Q131 -277 110 -282Z',2.1)
 ink(c,'M109 -285 Q125 -283 143 -285 M113 -286 Q117 -298 125 -297 M129 -300 Q128 -306 124 -305 Q119 -302 121 -300',1.62)
 ink(c,'M132 -276 Q161 -260 147 -230 Q138 -208 155 -198 M139 -267 Q161 -245 150 -219',1.24,umber)
}
function plume(c,t){
 // The crest continues the wind gesture half a beat after the free end of the silk.
 const v=Math.sin(5.28*(t-.25)),w=Math.cos(3.33*(t-.25))
 for(let j=0;j<4;j++)at(c,9,-466,1-j*.09,()=>{
  edge(c,'M5 -12 C-28 -39 -90 6 -145 -26 Q-100 18 -19 1 L3 6Z',2.14)
  ink(c,'M-3 -9 C-47 -19 -98 4 -138 -22 M-43 -1 Q-71 5 -88 -3 M-31 -8 Q-57 -8 -76 -9',1.06,umber)
 },.127-.12*j+v*.05+w*.078-.148*(1-smooth(1.51,2.28,t)))
}
function face(c,p,t){
 at(c,41,-421,1,()=>{c.translate(-41,421)
  plume(c,t)
  edge(c,'M-2 -418 C-21 -443 -8 -470 20 -481 C50 -496 78 -480 86 -463 Q103 -435 82 -418 Q66 -404 44 -408 L31 -399',3.3)
  ink(c,'M-6 -454 Q-23 -462 -44 -457 Q-22 -471 2 -466 M-1 -463 Q17 -475 26 -475 M-19 -463 Q-2 -467 18 -473 M-1 -441 Q-6 -450 17 -467 M3 -432 Q-4 -443 16 -457 M10 -430 Q7 -441 15 -447 M17 -432 Q12 -438 19 -445 M41 -479 Q70 -477 75 -465',1.66)
  // Fan-shaped throat pouch. Traces of its folds converge toward the hooked tip.
  edge(c,'M75 -438 C107 -428 240 -421 291 -405 C246 -380 210 -368 173 -360 Q119 -347 100 -373 Q86 -394 75 -438Z',3.26)
  ink(c,'M86 -425 Q95 -384 117 -373 Q153 -353 228 -384 M88 -421 Q111 -374 160 -376 Q222 -382 265 -401 M99 -417 Q141 -366 253 -398 M102 -416 Q143 -388 186 -392 M107 -420 Q145 -397 185 -399 M112 -373 Q130 -359 166 -363 Q206 -368 244 -389',1.29,umber)
  ink(c,'M96 -416 Q103 -380 135 -372 M102 -404 Q121 -378 153 -377 M137 -386 Q163 -377 189 -385 M224 -381 Q248 -391 268 -400',.97,pale)
  edge(c,'M68 -448 Q83 -459 99 -450 C147 -443 246 -436 288 -421 Q308 -415 305 -402 Q303 -394 298 -391 L292 -404 Q214 -412 108 -420 Q83 -422 73 -431Z',3.07)
  ink(c,'M80 -445 Q98 -449 138 -440 C173 -435 262 -429 284 -419 M85 -435 C166 -423 239 -424 289 -408 M87 -432 Q129 -427 174 -426 M206 -419 Q264 -416 286 -410 M110 -442 Q115 -445 130 -440 M285 -420 Q281 -411 275 -408 M292 -416 Q302 -409 299 -396',1.54)
  path(c,'M287 -420 Q307 -417 304 -400 Q302 -394 298 -392 Q304 -413 287 -420Z',soot)
  oval(c,106,-441,6.5,1.9,soot)
  ink(c,'M37 -455 Q47 -475 66 -468 Q80 -462 85 -445 M39 -451 Q38 -431 65 -426 Q79 -426 84 -431 M46 -437 Q53 -431 70 -429 M54 -422 Q66 -417 78 -423',1.75)
  at(c,58,-450,1,()=>{
   dot(c,0,0,13.45,paper,soot,2.3);dot(c,1,0,9.63,paper,soot,1.52)
   dot(c,3.5,-.3,7.9,soot);dot(c,5.7,-3.6,2.55,paper);dot(c,1.8,3.5,1.1,paper)
   ink(c,'M-15 -1 Q-11 -16 4 -14 Q13 -14 16 -3',2.55)
  },0,p.blink)
  ink(c,'M37 -465 Q48 -478 65 -470 M27 -453 Q27 -433 42 -425 M31 -444 Q38 -425 51 -424',1.53)
 },p.nod)
}
function plumage(c,t){
 const wave=.11*Math.sin(4.28*(t-.25))+.035*Math.sin(8.27*t)
 for(let j=0;j<5;j++){
  at(c,-90,-283+j*3,1-j*.077,()=>{
   edge(c,'M8 -18 Q-43 -31 -80 -23 Q-117 -16 -159 -43 C-100 7 -36 5 7 3Z',2.46)
   ink(c,'M-140 -34 Q-96 -8 -51 -14 M-127 -21 Q-83 -1 -20 -8 M-95 -21 Q-69 -19 -42 -23 M-130 -26 Q-108 -8 -80 -8',1.4)
  },.21-j*.13+wave)
 }
}
function bird(c,p,t){
 withState(c,()=>{
  c.translate(-46,-240+p.bounce);c.rotate(p.lean);c.translate(46,240)
  plumage(c,t)
  edge(c,'M-193 -317 C-159 -342 -80 -347 -30 -352 C-1 -359 0 -370 -6 -405 Q-15 -442 8 -466 Q30 -485 58 -474 L65 -427 Q49 -401 65 -377 C95 -326 77 -286 27 -257 Q-27 -223 -83 -245 C-109 -253 -163 -259 -193 -317Z',3.32)
  ink(c,'M3 -437 C-11 -405 23 -383 -14 -354 M9 -432 Q-1 -417 10 -391 M12 -423 Q27 -409 19 -381 M26 -419 C24 -396 49 -372 44 -348 M35 -411 Q36 -383 63 -358 M55 -375 Q80 -335 61 -311 M50 -373 Q68 -347 59 -324 M-98 -259 Q-85 -248 -64 -252 M-80 -254 Q-61 -248 -46 -254 M-57 -247 Q-21 -237 -5 -252 M-38 -251 Q-6 -247 30 -269',1.5,umber)
  edge(c,'M-205 -323 Q-176 -309 -143 -331 C-107 -348 -43 -371 -24 -336 Q-5 -293 -48 -283 Q-113 -262 -205 -323Z',2.67)
  // Layered primary feathers, a hollow line along each shaft and short down.
  for(let i=0;i<6;i++)at(c,-184+i*14.7,-319+i*6,1-i*.046,()=>{
   edge(c,'M-15 -5 C20 -3 52 -17 81 -24 Q87 -12 68 -6 Q16 14 -15 -5Z',1.46)
   ink(c,'M-10 -3 Q32 3 76 -19 M5 1 Q25 7 52 -3',1.08,umber)
  },-.069*i)
  for(let k=0;k<3;k++)for(let j=0;j<4-k;j++)at(c,-106+17*j+k*8,-335+13*k,1-k*.05,()=>{
   edge(c,'M-10 1 Q-22 12 -16 12 Q-3 14 8 -4',1.44,umber)
   ink(c,'M-13 11 Q-5 8 -3 4',.92,umber)
  },.072*j)
  face(c,p,t)
  edge(c,'M-13 -389 Q32 -363 62 -389 Q72 -385 73 -375 Q42 -350 0 -369 Q-14 -374 -13 -389Z',2.04)
  ink(c,'M-9 -381 Q27 -359 71 -381 M-1 -373 Q36 -358 71 -376',1.14)
  bloom(c,-9,-372,10,6)
  edge(c,'M-42 -329 C-33 -362 -4 -349 30 -319 Q61 -293 98 -290 C105 -289 109 -277 102 -275 Q97 -270 91 -274 Q85 -268 80 -273 Q73 -269 62 -275 Q-31 -287 -42 -329Z',3.1)
  ink(c,'M-32 -328 Q3 -303 19 -302 C59 -287 77 -276 98 -283 M-29 -311 Q-1 -294 19 -294 Q60 -285 80 -274 M8 -291 Q52 -276 69 -277 M32 -306 Q57 -287 82 -287 M91 -288 Q99 -287 100 -281',1.33)
  for(let j=0;j<4;j++)at(c,-22+11*j,-331+8*j,.8,()=>ink(c,'M-3 -8 Q-5 5 12 7 M0 -3 Q3 0 9 2',1.39,umber))
 })
}
export function rider(c,p,s){
 withState(c,()=>{
  c.lineCap='round';c.lineJoin='round'
  for(let x of axles)at(c,x,0,1,()=>ink(c,'M-58 2 Q-5 -1 42 1 M-32 5 Q-13 3 20 5',1.58,umber))
  if(s.u<7.8)alpha(c,1-smooth(6.35,7.75,s.u),()=>ribbons(c,s.u))
  frame(c,p);bird(c,p,s.u)
 })
}
