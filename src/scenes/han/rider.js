import {rng,alpha,withState,line,oval,dot,path,rect,TAU} from '../../kit/pen.js'
import {nib,stamp} from '../../kit/ink.js'
import {axles,wheel,bb} from '../../rig/pose.js'
import {at,blade,carved,cut,braid,nick,black,bone,white,grey,soot,ash} from './stone.js'
export function disk(c,x,y,r,a,cart=false){
 const key=cart?'cartwheel':'bridle'
 at(c,x,y,r/96,()=>cut(c,key,[-101,-101,202,202],g=>{
  let n=cart?24:16
  dot(g,0,0,92,null,white,8.2)
  dot(g,0,0,84,null,grey,2.2)
  for(let j=0;j<n;j++){
   g.save();g.rotate(j*TAU/n)
   let z=cart?2:1.7
   path(g,'M-2 -9 L'+(-z)+' -80 L-5 -86 H5 L'+z+' -80 L2 -9Z',j%3?bone:white)
   if(!(j%2))path(g,'M-3 -89 L0 -95 L3 -89Z',black)
   if(j%4===0)line(g,-.5,-48,.5,-48,black,3.2)
   g.restore()
  }
  dot(g,0,0,17,white,soot,3.3)
  dot(g,0,0,11,black)
  path(g,'M0 -8 L8 0 L0 8 L-8 0Z',white)
  dot(g,0,0,3,soot)
 },.92,1.73),a)
}
function frame(c){
 const rig='M-148 -96 L-48 -210 L0 -91 L-148 -96 M-48 -210 L102 -210 L0 -91 M-48 -210 L-57 -242 M168 -96 Q130 -128 102 -210 L96 -253 Q92 -261 114 -268 L120 -283'
 braid(c,rig,10,white)
 blade(c,'M-143 -96 L-49 -205 L0 -91 M-42 -210 L97 -210 M159 -105 Q123 -151 104 -210',black,2.1)
 // Openwork finial and the stamped teeth of a belt guard.
 path(c,'M-94 -253 L-12 -246 Q-29 -228 -64 -235 L-82 -239Z',white,black,3)
 path(c,'M-92 -251 L-65 -244 L-39 -243 L-79 -247Z',black)
 blade(c,'M-146 -106 L-3 -117 A26 26 0 1 1 -1 -65 L-148 -84',bone,3.7)
 dot(c,0,bb,21,soot,bone,3.5)
 for(let j=0;j<8;j++){
  let a=j*Math.PI*.25
  line(c,0,bb,19*Math.cos(a),bb+19*Math.sin(a),bone,2.5)
 }
 for(let k=0;k<4;k++){
  let x=32+k*15
  path(c,'M'+x+' -213 l4 3 -4 3 -4 -3Z',soot)
 }
 carved(c,'M86 -286 Q101 -297 124 -287 L137 -292 Q128 -278 116 -277 L87 -278Z',bone,2.2)
 carved(c,'M118 -288 Q128 -310 139 -287 L147 -283 L117 -283Z',white,2.2)
 dot(c,129,-300,4.4,bone)
}
function step(c,l,near){
 const {pedal:p,knee:m,hip:h,ankle:a,tilt}=l,color=near?white:grey
 const run='M'+h.x+' '+h.y+' L'+m.x+' '+m.y+' L'+a.x+' '+a.y
 braid(c,'M0 '+bb+' L'+p.x+' '+p.y,6.7,color)
 braid(c,run,near?13:10.6,color)
 dot(c,m.x,m.y,8,color,soot,2)
 dot(c,m.x,m.y,3,black)
 for(let j=0;j<6;j++){
  const t=.49+j*.069,x=m.x+(a.x-m.x)*t,y=m.y+(a.y-m.y)*t
  line(c,x-4,y-1,x+4,y+1,near?soot:black,1.7)
 }
 at(c,p.x,p.y,1,()=>{
  carved(c,'M-23 -12 L-9 -12 L17 -9 L30 -10 L26 -6 L36 -3 L29 0 L-22 0Z',color,2.7)
  line(c,-12,-7,23,-4,soot,1.9)
  line(c,-21,3,18,3,bone,4.6)
 },tilt)
}
function body(c){
 // The white reserve is incised again with black crescents and hooked cloud forms.
 carved(c,'M-96 -270 Q-161 -261 -240 -297 L-184 -292 L-248 -320 Q-206 -316 -157 -313 L-226 -340 L-92 -321Z',bone,4)
 path(c,'M-216 -313 L-109 -285 L-175 -296Z M-199 -327 L-118 -307 L-126 -302Z',soot)
 carved(c,'M-197 -329 C-144 -301 -96 -364 -27 -353 Q1 -351 -6 -379 C-29 -432 -22 -466 19 -482 Q50 -499 81 -465 L69 -431 Q37 -408 56 -383 Q103 -314 51 -265 Q14 -231 -57 -241 Q-125 -244 -197 -329Z',white,4.5)
 path(c,'M-5 -439 C-8 -464 29 -481 53 -467 Q21 -440 28 -410 C35 -368 86 -327 39 -289 Q57 -325 27 -356 Q7 -380 9 -406 Q5 -436 35 -455 Q12 -459 -5 -439Z',soot)
 path(c,'M-17 -381 Q26 -326 4 -301 Q10 -345 -53 -352 Q-10 -343 -17 -381Z',soot)
 for(let n=0;n<8;n++){
   let a=(n-3)*.22,x=18+7*Math.cos(a),y=-414+n*6
   line(c,x-4,y,x+5,y-1.9,white,2.2)
 }
 carved(c,'M-205 -319 Q-123 -337 -97 -346 Q-40 -371 -2 -316 Q-24 -271 -93 -273 L-139 -280 Q-178 -298 -205 -319Z',soot,2.4,black)
 path(c,'M-199 -317 Q-143 -317 -96 -339 Q-45 -359 -16 -315 C-38 -285 -83 -303 -68 -318 C-59 -327 -45 -320 -54 -314 C-43 -311 -42 -330 -61 -329 C-89 -325 -75 -286 -33 -296 Q-70 -262 -144 -292 Q-91 -284 -80 -297 Q-139 -292 -199 -317Z',white)
 path(c,'M-177 -314 L-87 -313 L-128 -306Z M-114 -298 Q-69 -294 -54 -286 Q-86 -286 -114 -298Z',black)
 for(let i=0;i<7;i++){
  const x=-159+i*11
  nick(c,[[x,-316-i*1.9],[x+7,-312-i*2],[x+12,-309-i*2.1]],3.8,soot,i+15)
 }
 blade(c,'M-135 -273 Q-38 -219 43 -272 M-38 -274 Q-12 -260 0 -290',soot,3.5)
 for(let j=0;j<13;j++)dot(c,-106+j*9,-267+14*Math.sin(.21*j),2.25,black)
 // The near wing curls around the reins.
 carved(c,'M-27 -338 Q-17 -361 7 -343 Q42 -311 96 -291 Q110 -290 105 -277 Q68 -270 22 -293 Q-4 -306 -27 -338Z',white,4.5)
 path(c,'M-9 -336 Q17 -304 85 -285 Q56 -286 26 -301 Q9 -304 -9 -336Z',black)
 for(let j=0;j<4;j++)line(c,58+j*8,-298+j*3,53+j*8,-291+j*3,black,1.9)
}
function head(c){
 // A slanted forehead, proud eye, and parallel striations in the throat pouch.
 path(c,'M-6 -427 Q-18 -475 -69 -479 L-31 -484 L-61 -500 Q-4 -501 28 -494 Q94 -497 93 -439 Q82 -414 56 -413 L39 -414 L27 -431Z',white)
 blade(c,'M-7 -430 Q-16 -476 -69 -479 L-31 -484 L-61 -500 Q-4 -501 28 -494 Q94 -497 93 -439 Q82 -414 56 -413 L39 -414',black,3.8)
 path(c,'M-33 -493 L22 -484 L-2 -480Z M-22 -478 Q14 -482 36 -473 Q13 -471 17 -455 Q9 -472 -22 -478Z',soot)
 path(c,'M18 -449 C23 -477 61 -492 79 -458 C60 -465 54 -444 43 -442 Q30 -440 18 -449Z',soot)
 dot(c,50,-459,13.5,white)
 dot(c,52,-459,7.8,black)
 dot(c,55,-462,2.7,white)
 path(c,'M28 -437 Q46 -421 72 -439 Q64 -417 43 -422Z',soot)
 carved(c,'M75 -450 Q159 -437 289 -415 C249 -386 157 -348 114 -380 Q84 -398 75 -450Z',white,4.5)
 path(c,'M95 -425 Q170 -410 266 -410 C210 -397 148 -352 112 -398Z',soot)
 for(let n=0;n<13;n++){
  const u=n/12,x=105+143*u,y=-419+11*u
  const yy=-397+18*Math.sin(u*Math.PI)-8*u
  path(c,'M'+x+' '+y+' Q'+(x-2)+' '+(y+14)+' '+(x+15-u*12)+' '+yy+' Q'+(x+3)+' '+(y+7)+' '+(x+5)+' '+y+'Z',bone)
 }
 blade(c,'M107 -393 Q149 -350 245 -399',black,2.45)
 carved(c,'M66 -452 Q80 -470 112 -456 L291 -425 Q315 -419 300 -391 L290 -406 L100 -424 Q81 -426 66 -452Z',white,4.8)
 path(c,'M83 -451 Q138 -448 286 -419 L127 -439Z M79 -442 Q174 -424 273 -416 L123 -426Z',soot)
 oval(c,103,-450,6,1.8,black)
}
export function cyclist(c,p){
 for(let x of axles)disk(c,x,-wheel,wheel,p.spin)
 step(c,p.legs[1],false)
 cut(c,'frame',[-167,-318,356,281],frame,.68)
 step(c,p.legs[0],true)
 dot(c,0,bb,8.6,white,soot,1.8)
 dot(c,0,bb,3.3,black)
 c.save();c.translate(-52,-247+p.bounce);c.rotate(p.lean);c.translate(52,247)
 cut(c,'bird',[-259,-502,391,285],body,.93)
 c.translate(43,-425);c.rotate(p.nod-.045);c.translate(-43,425)
 cut(c,'beak',[-76,-516,398,165],head,.81)
 alpha(c,1-p.blink,()=>{
  dot(c,50,-459,15,black)
  blade(c,'M38 -459 Q48 -451 63 -461',bone,2.5)
 })
 c.restore()
}
