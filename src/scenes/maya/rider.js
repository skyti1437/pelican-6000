import {path,oval,dot,line,TAU,alpha} from '../../kit/pen.js'
import {smooth} from '../../beat/timeline.js'
import {axles,wheel,bb} from '../../rig/pose.js'
import {at,form,mark,block,black,char,white,jade,mint,red,vermilion,brown,ochre,pale,bead,flower,spiral} from './marks.js'

function disk(g){
 // Rims cut into the cream of the page. The slightly eccentric outer line is deliberately hand-laid.
 mark(g,'M1 -92 C49 -94 91 -54 92 -1 C94 48 53 92 0 93 C-52 94 -93 52 -92 -2 C-92 -53 -53 -92 1 -92Z',6.2)
 oval(g,0,0,84,84.7,null,red,6.2,.18)
 oval(g,0,0,77.8,78.8,null,black,3)
 for(let i=0;i<8;i++)at(g,0,0,1,i*TAU/8,c=>{
  form(c,'M-7 -19 C-2 -45 -3 -59 -7 -78 L1 -78 Q6 -49 4 -22Z',i%2?red:black,2.15)
  form(c,'M-14 -76 L8 -77 L4 -69 Q-4 -68 -14 -76Z',white,2.8)
  for(let k=0;k<3;k++){
   const a=(k+.4)*.248
   oval(c,84*Math.sin(a),-84*Math.cos(a),k===2?4.6:2.8,2.3,k===2?white:black,null,0,a)
  }
 })
 dot(g,0,0,32,white,black,3.2)
 flower(g,0,0,27.5)
 bead(g,0,0,10,red)
}
function cycle(g){
 function beam(d,w,col){
  mark(g,d,w+6.5);mark(g,d,w,col);mark(g,d,1.9,white)
 }
 mark(g,'M-151 -106 L1 -116 A25 25 0 0 1 3 -67 L-151 -86 Q-165 -94 -151 -106Z',3.5)
 beam('M-147 -96 Q-119 -125 -43 -211 L0 -91 L-148 -96',6,red)
 beam('M-55 -239 L-42 -211 Q17 -175 99 -207 Q65 -172 1 -91',8,red)
 beam('M168 -96 C137 -144 118 -145 99 -207 Q75 -254 104 -276 L127 -279',7,jade)
 form(g,'M-101 -250 Q-89 -237 -41 -244 L-12 -247 C-1 -229 -35 -225 -67 -228 Q-92 -229 -101 -250Z',black,3.9)
 mark(g,'M-87 -240 Q-53 -234 -23 -239',2.4,white)
 form(g,'M85 -257 Q76 -294 113 -289 Q127 -283 130 -270 Q101 -279 85 -257Z',red,3.6)
 bead(g,115,-283,8,jade)
 for(let [x,y] of [[-44,-209],[98,-207]]){
  at(g,x,y,1,-.28,h=>{
   form(h,'M-10 -7 L9 -8 L10 7 L-9 9Z',white,2.55)
   line(h,-10,-1,9,-2,black,4.3)
  })
 }
 bead(g,-148,-96,8,white);bead(g,168,-96,8,white)
}
function legs(c,l,near){
 const {hip:h,knee:k,ankle:a,pedal:v,tilt}=l
 const col=near?ochre:brown
 line(c,0,bb,v.x,v.y,black,9.7);line(c,0,bb,v.x,v.y,white,3.3)
 const d='M'+h.x+' '+h.y+' Q'+(k.x-24)+' '+(k.y-5)+' '+k.x+' '+k.y+' Q'+(k.x-1)+' '+(k.y+13)+' '+a.x+' '+a.y
 mark(c,d,near?20:16);mark(c,d,near?13:10,col)
 dot(c,k.x,k.y,8.6,col,black,2)
 const angle=Math.atan2(a.y-k.y,a.x-k.x)
 at(c,a.x,a.y,1,angle,g=>{
  form(g,'M-35 -9 Q-25 -14 -12 -11 L-12 10 L-36 9Z',near?mint:pale,3.4)
  for(let j=0;j<3;j++)mark(g,'M'+(-32+7*j)+' -9 l1 18',2.7,j%2?black:white)
 })
 at(c,v.x,v.y,1,tilt,g=>{
  form(g,'M-21 -12 Q-15 -18 -8 -10 L13 -11 L24 -16 L20 -9 L31 -10 L24 -5 L33 -1 Q15 5 -19 0Z',near?vermilion:brown,3.35)
  mark(g,'M-10 -5 L20 -10 M-6 -3 L23 -4',1.7)
  line(g,-21,3,17,3,black,6);line(g,-17,3,13,3,white,1.7)
 })
}
function mantle(g){
 // Wind-cut tail, folded shoulder and recurved white neck.
 form(g,'M-133 -292 Q-171 -274 -234 -300 L-209 -284 L-226 -279 Q-208 -263 -164 -266 L-196 -256 Q-156 -238 -110 -261Z',black,4.35)
 mark(g,'M-202 -290 Q-186 -278 -159 -279 M-204 -278 Q-185 -268 -149 -273 M-173 -254 L-135 -268',3,white)
 form(g,'M-186 -313 C-151 -376 -80 -368 -39 -359 Q-12 -352 -15 -382 C-16 -411 -43 -456 4 -476 Q61 -497 75 -451 C74 -431 36 -417 55 -384 C79 -346 87 -326 66 -297 Q47 -269 -7 -248 Q-80 -219 -144 -271Z',white,6)
 form(g,'M-133 -292 C-91 -259 -24 -251 34 -298 Q-18 -226 -100 -257Z',red,3)
 mark(g,'M-129 -274 Q-63 -225 -1 -257 M46 -375 Q19 -346 39 -327 M29 -386 Q9 -352 21 -328',2.8)
 // A woven loop under each feather recalls the folded, notched contours of the glyph cells.
 form(g,'M-22 -358 C-84 -412 -154 -355 -231 -373 Q-208 -327 -171 -313 Q-183 -315 -201 -311 Q-145 -262 -72 -283 Q-6 -293 -22 -358Z',black,4.6)
 for(let i=0;i<5;i++){
  const x=-224+15*i,y=-364+16*i
  form(g,'M'+x+' '+y+' q27 6 86 -6 q39 -4 54 2 q-46 13 -74 17 q-41 5 -66 -13Z',i%2?mint:white,2.2)
  mark(g,'M'+(x+18)+' '+(y+6)+' q29 5 66 -5',2.4)
 }
 form(g,'M-147 -361 Q-76 -397 -33 -367 Q14 -345 -20 -314 Q-57 -277 -131 -293 Q-118 -324 -147 -361Z',jade,4.5)
 for(let j=0;j<4;j++)form(g,'M'+(-136+j*6)+' '+(-356+j*16)+' q35 -20 70 -9 q-14 14 -53 18Z',j%2?white:black,2.6)
 form(g,'M-74 -348 Q-53 -375 -30 -351 Q-2 -323 -37 -307 Q-75 -299 -81 -325Z',white,4.5)
 spiral(g,-53,-329,18,-1,.7,red)
 form(g,'M-1 -398 Q25 -381 52 -393 L60 -380 Q28 -360 -5 -380Z',black,3.6)
 for(let j=0;j<6;j++)bead(g,2+j*10,-388+6*Math.sin(j*.59),6.4,j%2?white:jade)
 form(g,'M-14 -346 Q6 -354 29 -326 L53 -303 Q85 -300 107 -290 L121 -282 Q118 -272 106 -269 Q59 -274 40 -283 Q12 -289 -11 -309 Q-28 -328 -14 -346Z',white,4.55)
 mark(g,'M-8 -333 Q12 -307 48 -295 L82 -286 M-6 -321 Q15 -299 47 -290 L79 -282',2.7)
 form(g,'M73 -299 L88 -296 L81 -274 L66 -278Z',jade,3.5)
 mark(g,'M98 -283 Q107 -286 118 -280 M99 -278 L114 -275',2.4)
}
function skull(g){
 // A ridged gular bag is distinct from the upper bill and curled nail.
 form(g,'M66 -440 Q164 -452 291 -404 C239 -386 211 -355 153 -348 Q88 -341 73 -414Z',white,5.6)
 form(g,'M86 -421 C121 -386 191 -377 276 -401 Q221 -375 163 -356 Q118 -347 86 -392Z',red,3.75)
 for(let k=0;k<8;k++){
  let x=113+k*14.6
  mark(g,'M'+x+' '+(-395+10*Math.sin(k*.36))+' q-7 12 2 '+(24+5*Math.sin(k*.8)-1.95*k),2.5,k%2?white:black)
 }
 form(g,'M-23 -414 Q-3 -428 -33 -453 Q-36 -476 -13 -491 Q14 -509 57 -494 C87 -485 97 -464 95 -445 Q88 -405 43 -403 Q22 -396 -1 -409',white,5.25)
 form(g,'M77 -459 Q108 -468 151 -453 Q213 -433 282 -425 C311 -422 318 -399 298 -383 Q296 -407 267 -404 L105 -418 Q80 -421 77 -459Z',pale,5)
 form(g,'M81 -448 C112 -461 188 -426 275 -419 L294 -413 Q220 -415 91 -434Z',red,3)
 mark(g,'M117 -425 Q165 -423 259 -409',2.6)
 form(g,'M87 -449 Q96 -456 112 -448 L123 -441 Q106 -446 86 -439Z',black,1.95)
 path(g,'M292 -418 Q318 -408 298 -384 Q299 -404 279 -405Z',black)
 form(g,'M-40 -426 C-45 -449 -67 -468 -98 -449 C-79 -487 -42 -475 -27 -460 Q-23 -491 -66 -503 Q-21 -522 8 -487 L12 -448Z',black,3.6)
 mark(g,'M-84 -458 Q-62 -475 -38 -454 M-48 -500 Q-24 -501 -10 -477',2.8,white)
 form(g,'M-8 -474 Q-51 -535 -4 -543 Q32 -554 53 -525 Q64 -514 49 -505 Q51 -525 32 -526 Q8 -527 10 -498 L20 -480Z',jade,4.4)
 spiral(g,5,-523,14.4,1,1,black)
 form(g,'M-22 -468 Q-3 -509 54 -495 Q75 -492 83 -472 Q58 -488 13 -472Z',red,3.2)
 form(g,'M-8 -452 Q4 -484 40 -487 Q79 -487 83 -458 Q65 -477 39 -471 Q14 -467 10 -440Z',black,2.1)
 form(g,'M-12 -460 Q-6 -436 19 -436 L12 -406 L-20 -401Z',white,3.3)
 bead(g,-11,-426,20,jade)
 form(g,'M-25 -412 Q-15 -397 -4 -404 L-16 -383 L-29 -391Z',red,2.9)
 mark(g,'M26 -422 Q57 -412 75 -433 M40 -415 L53 -414',2.9)
}
export function bird(c,p,s){
 c.save();c.lineJoin='round';c.lineCap='round'
 for(const x of axles){
  // Leave a ground of lime slip inside the wheel, as if the scribe had reserved the circle.
  const edge=Math.max(smooth(735,924,s.x+x),1-smooth(32,232,s.x+x))
  alpha(c,.83*edge,()=>dot(c,x,-wheel,94,'#e9ddc3'))
  at(c,x,-wheel,1,p.spin,g=>block(g,'disc',[-99,-99,198,198],disk))
 }
 legs(c,p.legs[1],false)
 block(c,'cycle',[-180,-310,365,264],cycle)
 const a=s.u-Math.floor(s.u)
 alpha(c,s.u>0?.7*(1-smooth(.05,.34,a)):0,()=>dot(c,0,bb,30+29*a,null,red,3))
 dot(c,0,bb,23,white,black,3.4)
 at(c,0,bb,1,p.legs[0].phi,g=>flower(g,0,0,19))
 legs(c,p.legs[0],true)
 bead(c,0,bb,9,red)
 c.translate(-40,-241+p.bounce);c.rotate(p.lean);c.translate(40,241)
 const edge=Math.max(1-smooth(115,420,s.x),smooth(543,788,s.x))
 // The artist leaves a narrow unpainted edge where two figures cross on the leaf.
 alpha(c,edge,()=>{
  mark(c,'M-217 -368 Q-165 -347 -115 -366 Q-62 -395 -30 -370 M-205 -318 Q-175 -281 -101 -285 M-124 -267 Q-37 -220 4 -251 L52 -284',14,'#efe3c6')
  mark(c,'M55 -384 Q93 -340 63 -305 L75 -300',13,'#efe3c6')
 })
 block(c,'mantle-bird',[-243,-510,378,288],mantle)
 c.translate(28,-423);c.rotate(p.nod);c.translate(-28,423)
 alpha(c,edge,()=>{
  mark(c,'M-61 -502 Q-25 -516 -16 -489 M-12 -501 Q-27 -553 13 -543 Q45 -545 53 -520 M80 -466 Q113 -466 151 -453 Q213 -433 282 -425 C311 -422 318 -399 298 -383',14,'#efe3c6')
  mark(c,'M295 -405 C239 -386 211 -355 153 -348 Q88 -341 73 -414',15,'#efe3c6')
 })
 block(c,'skull',[-107,-562,432,228],skull)
 at(c,45,-449,1,-.11,g=>{
  form(g,'M-29 3 Q-16 -27 11 -18 Q25 -15 34 -3 Q27 15 2 17 Q-17 18 -29 3Z',white,4.3)
  dot(g,5,-1,13,black);dot(g,8,-5,3.5,white)
 },p.blink)
 c.restore()
}
