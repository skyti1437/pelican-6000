import {alpha,line,dot,oval,rect,path,sheet,TAU,withState} from '../../kit/pen.js'
import {wheel,axles,bb,pose} from '../../rig/pose.js'
import {smooth,clamp,mix} from '../../beat/timeline.js'
import {place,draw,etch,punch,carve,seq,scallops,boss,flower,leaf,cut,ebony,ink,ox,clay,red,green,teal,brass,gold,shine} from './leather.js'
function rosette(c){
 dot(c,0,0,90,null,ebony,12)
 dot(c,0,0,91,null,brass,4.5)
 dot(c,0,0,87.5,null,red,2.3)
 dot(c,0,0,79.5,null,ebony,7.5)
 dot(c,0,0,80.5,null,gold,1.75)
 seq(c,8,(g,i)=>{
  const h=i%2?clay:green
  draw(g,'M0 -7 C-4 -21 -23 -42 -17 -54 Q-14 -63 0 -82 Q19 -58 19 -47 C17 -32 7 -21 0 -7Z',h,4.4,ebony)
  etch(g,'M0 -13 C-8 -35 -29 -39 0 -76 Q27 -47 0 -13Z',gold,2)
  carve(g,'M0 -23 Q-15 -42 -10 -50 Q-8 -55 -1 -61 Q-4 -48 0 -23Z M3 -30 Q15 -45 8 -54 L2 -64 Q5 -50 3 -30Z',1.05)
  etch(g,'M-14 -56 Q-32 -64 -31 -73 M13 -57 Q31 -64 31 -73',ebony,5)
  etch(g,'M-14 -56 Q-30 -68 -30 -70 M13 -57 Q26 -64 30 -70',brass,1.9)
  boss(g,0,-70,4.7)
  path(g,'M-2 -83 L-6 -88 L0 -95 L6 -88 L2 -83Z',i?ebony:shine)
  dot(g,0,-89,2.15,i?gold:clay)
 })
 scallops(c,0,0,90.3,64,1.44)
 dot(c,0,0,21,ebony)
 flower(c,0,0,.9,8,red)
}
function cycle(c){
 // Inlaid frame with a hooked end to the steering post.
 for(const d of ['M-148 -96 L-47 -208 L-1 -91 L-148 -96','M-47 -208 Q17 -198 102 -208 L0 -91','M-47 -208 L-57 -245','M168 -96 Q127 -135 102 -208 L95 -243 Q86 -274 122 -274 L133 -280']){
   etch(c,d,ebony,15);etch(c,d,brass,8.2);etch(c,d,ox,4.7);etch(c,d,gold,1.55)
 }
 draw(c,'M-102 -256 Q-86 -247 -58 -250 L-18 -251 Q-18 -238 -42 -234 L-79 -234 Q-96 -238 -102 -256Z',clay,4)
 etch(c,'M-93 -247 Q-67 -241 -27 -246',gold,2.6)
 draw(c,'M-148 -108 L-7 -117 A27 27 0 1 1 -4 -64 L-148 -83 A13 13 0 0 1 -148 -108Z',ox,2.5)
 carve(c,'M-131 -100 L-31 -107 L-23 -99 L-32 -85 L-132 -91Z',1.3)
 for(let x=-130;x< -30;x+=11){
   etch(c,'M'+x+' -102 l9 13',ebony,4)
   dot(c,x,-104,1.7,shine)
 }
 draw(c,'M-111 -198 Q-91 -171 -56 -198 Q-57 -172 -70 -161 Q-83 -153 -90 -169 Q-77 -158 -72 -175 Q-97 -168 -111 -198Z',ox,1.7,brass)
 draw(c,'M90 -230 Q85 -188 70 -180 Q35 -198 59 -187 Q72 -201 62 -214 Q81 -209 66 -190 Q84 -196 84 -230Z',green,2.4)
 for(const [x,y,r] of [[-47,-208,11],[102,-208,12],[168,-96,12],[-148,-96,12],[96,-247,7]])boss(c,x,y,r)
 flower(c,0,bb,1.14,9,green)
 draw(c,'M91 -246 C59 -273 103 -300 127 -285 Q145 -302 129 -311 Q160 -304 144 -280 Q140 -272 110 -269 Q98 -269 98 -252Z',clay,3.2)
 carve(c,'M86 -261 Q73 -280 104 -281 Q91 -275 86 -261Z M125 -280 Q146 -290 139 -300 Q153 -293 140 -281Z')
 boss(c,119,-278,8)
}
function link(c,a,b,r,col){
 const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)
 place(c,a.x,a.y,1,g=>{
  const s='M0 '+(-r)+' Q'+(.58*len)+' '+(-r*1.17)+' '+len+' '+(-r*.57)+' V'+(r*.57)+' Q'+(.37*len)+' '+(r*.48)+' 0 '+r+'Z'
  draw(g,s,col,3.3)
  line(g,1,-r*.24,len-1,-r*.2,brass,2.15)
  const n=Math.max(3,Math.floor(len/8))
  for(let j=1;j<n;j++)dot(g,len*j/n,r*.27,1.28,shine)
  for(let x of [8,13,len-12])line(g,x,-r*.75,x,r*.6,ebony,2.8)
 },Math.atan2(dy,dx))
}
function leg(c,l,far){
 const {pedal:v,ankle:a,hip:h,knee:k,tilt}=l
 line(c,0,bb,v.x,v.y,ebony,10);line(c,0,bb,v.x,v.y,brass,3)
 link(c,h,k,11,far?ink:clay);link(c,k,a,8,far?ox:green)
 boss(c,k.x,k.y,12);boss(c,a.x,a.y,8)
 place(c,v.x,v.y,1,g=>{
  draw(g,'M-22 -12 Q-17 -19 -4 -12 Q10 -11 28 -15 L20 -7 L34 -5 L26 0 L-20 0Z',far?ox:clay,3.3)
  etch(g,'M-12 -9 L21 -7 M-10 -6 L14 -3',gold,1.7)
  line(g,-20,3,19,3,ebony,6);line(g,-16,3,17,3,brass,2)
 },tilt)
}
function body(c){
 // The tail is a fan of three separately tooled vanes.
 for(let i=0;i<3;i++)place(c,-124,-297,1,g=>{
   draw(g,'M24 8 C-36 16 -87 10 -145 -44 Q-85 -28 -40 -41 Q-8 -39 24 8Z',i===1?green:clay,4)
   etch(g,'M-133 -38 Q-44 6 6 0 Q-29 -45 -76 -32',gold,2.3)
   carve(g,'M-109 -29 Q-66 -29 -42 -15 Q-74 -13 -109 -29Z M-63 -32 Q-32 -38 -19 -15 Q-30 -24 -63 -32Z',1.35)
   for(let j=0;j<6;j++)dot(g,-80+8*j,-10+2.2*j,1.8,ebony)
 },.21-i*.22)
 // Folded white-pelican neck with a long black channel down the throat.
 draw(c,'M-168 -314 Q-139 -362 -69 -360 C-43 -358 -21 -336 -3 -357 Q-27 -406 -16 -442 Q-9 -477 28 -480 L79 -448 L49 -419 Q41 -402 62 -371 C100 -308 42 -241 -44 -240 Q-135 -243 -168 -314Z',ink,4.6)
 draw(c,'M-109 -274 Q-12 -278 18 -342 Q-22 -421 6 -455 L44 -432 Q27 -403 55 -369 Q95 -299 -7 -258 Q-65 -238 -109 -274Z',clay,2.3,gold)
 carve(c,'M6 -435 Q-5 -400 19 -371 Q12 -409 27 -434Z M29 -364 Q49 -334 16 -297 Q61 -327 29 -364Z M-48 -262 Q7 -275 23 -290 Q5 -260 -48 -262Z',1.24)
 for(let i=0;i<13;i++){
   const x=53-1.1*i-i*i*.37,y=-356+7.29*i-i*i*.083
   punch(c,g=>oval(g,x,y,2,3.1,ink,null,0,i*.094))
 }
 // A turned up wing tipped in concentric scales and pierced feathers.
 draw(c,'M-18 -322 C-67 -396 -133 -313 -214 -381 Q-185 -322 -149 -298 Q-139 -282 -115 -277 Q-78 -256 -33 -285Z',green,4.9)
 etch(c,'M-198 -363 Q-138 -334 -117 -345 Q-58 -357 -29 -319 Q-54 -286 -94 -284 Q-149 -288 -198 -363Z',gold,2.1)
 for(let j=0;j<6;j++){
   place(c,-169+j*15,-348+j*4.05,1,g=>{
     carve(g,'M0 0 Q15 4 32 31 Q9 25 0 0Z',1.32)
     etch(g,'M5 5 Q11 19 28 27',ebony,2.3)
   },.07*j-.1)
 }
 draw(c,'M-186 -343 C-132 -366 -108 -340 -88 -366 Q-55 -390 -29 -361 Q-74 -359 -88 -337 Q-114 -317 -186 -343Z',ox,2.6)
 for(let j=0;j<8;j++){
  let x=-155+11*j,y=-347+3*Math.sin(j*.66)
  carve(c,'M'+x+' '+y+' q8 -5 8 4 q0 9 -8 3Z',.85)
 }
 flower(c,-61,-319,1.67,9)
 // Gilded collar, counterweight and rosette around the shoulder hinge.
 draw(c,'M-2 -381 Q26 -370 55 -395 L62 -373 Q30 -348 2 -358Z',green,2.5)
 etch(c,'M1 -374 Q24 -364 55 -387 M6 -360 Q29 -353 60 -377',gold,2)
 for(let j=0;j<7;j++){
   let x=6+j*7.6,y=-367+.7*j-j*j*.4
   punch(c,g=>dot(g,x,y,2.25,ebony))
 }
 flower(c,-11,-342,1.18,8)
 // Undercut the back of the neck so the eye can see the screen in profile.
 punch(c,g=>oval(g,48,-454,39,22,ink))
}
function crown(c){
 // Backward swept curls, the crest of a leather bird rather than a textile hat.
 draw(c,'M-14 -411 C-43 -443 -43 -476 -101 -466 Q-110 -511 -49 -506 Q-109 -526 -118 -562 C-66 -528 -37 -555 -2 -527 Q-12 -550 -44 -562 Q11 -574 47 -530 Q59 -520 79 -490 L75 -453Z',ox,4.5)
 draw(c,'M-98 -546 Q-46 -528 -22 -530 Q12 -526 23 -487 Q-28 -476 -76 -495 C-105 -502 -97 -476 -99 -475 Q-115 -515 -52 -511 Q-88 -517 -98 -546Z',green,2.8,gold)
 carve(c,'M-84 -539 C-52 -520 -29 -539 -5 -508 C-31 -521 -38 -500 -84 -539Z M-35 -510 Q-8 -516 11 -491 Q-9 -489 -35 -510Z M-25 -552 Q9 -562 33 -525 Q19 -531 -25 -552Z',1.36)
 for(let i=0;i<8;i++)carve(c,'M'+(-76+i*9)+' '+(-504+3*Math.sin(i*.67))+' q-3 6 5 8 l2 -7Z',.84)
 etch(c,'M-92 -478 Q-63 -495 -31 -476 Q-27 -456 -11 -450 M-12 -537 Q27 -540 53 -492',gold,2.5)
 flower(c,-44,-481,1.32,8,red)
 for(let i=0;i<6;i++)place(c,22+i*9,-497+i*i*.81,.37,g=>leaf(g,0,0,1,0,i%2?red:teal),-.6+i*.32)
}
function face(c){
 crown(c)
 draw(c,'M-34 -434 Q-18 -479 12 -490 Q46 -505 79 -473 Q106 -460 94 -435 Q72 -410 29 -408 Q8 -403 -34 -434Z',ink,3.5)
 draw(c,'M-13 -443 Q4 -475 28 -478 Q60 -482 86 -452 Q62 -411 11 -424Z',clay,2.1,gold)
 carve(c,'M9 -453 C31 -469 52 -474 74 -454 C57 -430 30 -428 9 -453Z',1.8)
 draw(c,'M1 -462 Q32 -497 78 -464 Q55 -472 44 -470 Q11 -467 1 -462Z',ebony,1.4,brass)
 etch(c,'M5 -447 Q31 -412 69 -432 M-1 -439 Q20 -418 40 -419',gold,1.7)
 flower(c,-7,-441,.83)
 draw(c,'M-18 -447 Q-54 -438 -62 -409 Q-41 -422 -27 -407 L-10 -420Z',green,2.4)
 carve(c,'M-45 -422 Q-35 -436 -23 -437 L-31 -419Z',1.4)
 boss(c,-19,-419,13,1)
}
function pouch(c){
 draw(c,'M73 -445 L294 -417 Q231 -370 170 -362 Q120 -353 93 -395 Q79 -416 73 -445Z',ox,4)
 draw(c,'M86 -434 L275 -412 Q194 -365 146 -372 Q107 -374 86 -434Z',clay,2.2,brass)
 etch(c,'M92 -427 Q118 -356 194 -381 Q228 -392 265 -411',ebony,3.3)
 // Broad, sinuous scrolls preserve the volume of a throat pouch. The holes
 // run along the ornamental vine, distinct from the unbeaded edge of the bill.
 draw(c,'M103 -418 Q170 -391 258 -410 Q194 -370 142 -381 Q120 -388 103 -418Z',ox,1.55,brass)
 carve(c,'M107 -416 C117 -417 142 -407 145 -397 C150 -385 134 -389 136 -397 Q124 -393 125 -403 Q113 -403 107 -416Z M151 -400 Q185 -410 199 -398 Q168 -390 151 -400Z M170 -390 Q193 -400 217 -400 Q197 -385 170 -390Z M209 -390 Q227 -406 249 -405 Q237 -395 209 -390Z',1.02)
 flower(c,153,-392,.62,6,green)
 etch(c,'M98 -399 Q140 -334 269 -405 M114 -420 Q159 -403 257 -411',gold,1.7)
 for(let j=0;j<14;j++){
   let u=j/13,x=117+132*u,y=-382+13*Math.sin(u*Math.PI)-16*u
   punch(c,g=>dot(g,x,y,1.46,ebony))
 }
}
function bill(c){
 draw(c,'M66 -452 Q78 -469 117 -454 Q162 -444 243 -437 L295 -427 Q322 -420 299 -391 L290 -405 Q193 -411 99 -423 Q79 -428 66 -452Z',ink,3.6)
 draw(c,'M82 -450 Q98 -455 123 -447 L291 -423 L299 -414 Q201 -419 97 -433Z',brass,1.9,shine)
 carve(c,'M111 -443 L274 -423 Q190 -427 115 -436Z',.84,ox)
 for(let i=0;i<17;i++)punch(c,g=>dot(g,112+9.8*i,-429+1.08*i,1.65,ink))
 oval(c,93,-445,6.2,2.5,ebony)
 boss(c,78,-443,9.5)
}
function rod(c,x,y,bottom,thick=6){
 const len=Math.hypot(bottom-x,252-y)
 place(c,x,y,1,g=>{
  draw(g,'M-2.6 0 L'+(-thick*.72)+' '+len+' H'+(thick*.72)+' L2.6 0Z',ink,1.4,ebony)
  line(g,.6,2,thick*.23,len,brass,1.18)
  for(const z of [26,34,len-92,len-86,len-80])line(g,-3.6,z,3.6,z,gold,2.2)
  rect(g,-thick*.93,len-71,thick*1.86,71,ebony)
 },Math.atan2(x-bottom,252-y))
}
function swivel(x,y,ox,oy,angle){
 const s=Math.sin(angle),c=Math.cos(angle)
 return {x:ox+c*(x-ox)-s*(y-oy),y:oy+s*(x-ox)+c*(y-oy)}
}
function parts(c,p,u){
 const q=smooth(1.85,2.49,u)*(1-smooth(3.8,4.32,u))
 const look=.11*q*Math.cos((u-2.70)*Math.PI*2)+p.nod-.033
 const angle=p.lean-.032*q
 const z=p.bounce+4*Math.cos(2*TAU*u)
 const shoulder=swivel(-11,-342,-51,-243,angle);shoulder.y+=z
 const pin=swivel(-19,-419,7,-426,look),pin2=swivel(pin.x,pin.y,-51,-243,angle);pin2.y+=z
 const elbow={x:42+5*Math.sin(TAU*u),y:-287-12*Math.sin(TAU*u-.15)-q*12}
 const wrist={x:107,y:-279},tail={x:-147,y:-96}
 // The central horn support is behind the torso. Two hand rods diverge below the road.
 rod(c,pin2.x,pin2.y,-94+10*Math.sin(TAU*u),8.2)
 rod(c,tail.x,tail.y,-263-28*Math.cos(TAU*u+.67),5.4)
 const tap=Math.max(0,1-Math.abs(u-2.4)*7)+Math.max(0,1-Math.abs(u-3.4)*7)
 rod(c,wrist.x,wrist.y,309+20*Math.sin(TAU*u+.15)+26*q*Math.sin(u*TAU)-58*tap,5.2)
 for(let x of axles)place(c,x,-wheel,1,g=>cut(g,'spokes',[-100,-100,200,200],rosette,1.86),p.spin)
 leg(c,p.legs[1],true)
 cut(c,'bicycle',[-164,-319,355,270],cycle,1.75)
 leg(c,p.legs[0],false)
 boss(c,0,bb,9)
 c.save();c.translate(-51,-243+z);c.rotate(angle);c.translate(51,243)
 cut(c,'shell',[-278,-491,367,282],body,1.7)
 c.translate(7,-426);c.rotate(look);c.translate(-7,426)
 cut(c,'gaze',[-134,-577,241,188],face,1.8)
 const blink=Math.min(p.blink,1-.98*Math.max(0,1-Math.abs(u-3.5)*9))
 if(blink<.72){
  draw(c,'M10 -453 Q40 -484 74 -454 Q41 -414 10 -453Z',clay,1.4)
  etch(c,'M14 -453 Q42 -429 74 -454',ebony,4)
 }else{
  const eyeX=49+6*Math.cos((u-1.25)*2.29)-9*q
  dot(c,eyeX,-452,11.1,ebony);dot(c,eyeX,-452,7.9,brass);dot(c,eyeX,-452,5.6,ebony)
  dot(c,eyeX-2.6,-455.5,2.25,shine)
 }
 place(c,78,-443,1,g=>{
  g.translate(-78,443)
  cut(g,'throat',[66,-451,240,110],pouch,1.8)
 },q*.047*Math.max(0,Math.sin((u-2.4)*TAU)))
 cut(c,'bill',[58,-474,269,99],bill,1.8)
 c.restore()
 link(c,shoulder,elbow,13,green)
 link(c,elbow,wrist,10,clay)
 boss(c,shoulder.x,shoulder.y,14)
 boss(c,elbow.x,elbow.y,12,1)
 boss(c,wrist.x,wrist.y,9.4)
}
let skin,ghost,last=''
export function puppet(c,p,s){
 const key=p.phase+'_'+p.t+'_'+s.actorU
 if(!skin){skin=sheet(706,821,1.52,()=>{});ghost=sheet(706,821,.68,()=>{})}
 if(last!==key){
  const g=skin.getContext('2d')
  g.clearRect(0,0,706,821);g.save();g.translate(314,606);parts(g,p,s.actorU);g.restore()
  const h=ghost.getContext('2d')
  h.clearRect(0,0,706,821);h.save();h.drawImage(skin,0,0,706,821)
  h.globalCompositeOperation='source-in';rect(h,0,0,706,821,'#4a160a');h.restore()
  last=key
 }
 c.save();c.globalAlpha*=.26
 c.drawImage(ghost,-304,-596,706,821)
 c.globalAlpha*=.36;c.drawImage(ghost,-299,-590,706,821);c.restore()
 c.drawImage(skin,-314,-606,706,821)
}
export function prime(){puppet(sheet(1,1,1,()=>{}).getContext('2d'),pose(57,62),{actorU:3})}
