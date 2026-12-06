import {path,line,dot,oval,TAU,withState} from '../../kit/pen.js'
import {smooth,mix} from '../../beat/timeline.js'
import {axles,wheel,bb} from '../../rig/pose.js'
import {at,ink,blue,sea,aqua,gold,sun,clay,brick,ivory,white,rosette,collar,lotus,brushCurve} from './motif.js'

function rim(g){
 dot(g,0,0,92.5,null,ink,7)
 dot(g,0,0,92.5,null,blue,3.75)
 dot(g,0,0,86,null,ink,2.6)
 dot(g,0,0,79.75,null,brick,1.9)
 for(let i=0;i<12;i++)at(g,0,0,1,i*TAU/12,c=>{
  path(c,'M-4 -14 L-1.25 -86 L1.25 -86 L4 -14Z',i%2?ink:blue)
  path(c,'M-5 -82 L0 -69 L5 -82Z',i%2?gold:sea,ink,1.35)
  path(c,'M0 -9 Q-10 -18 0 -39 Q10 -18 0 -9Z',i%2?gold:aqua,ink,1.6)
  line(c,0,-14,0,-28,ink,1.5)
  for(let k=0;k<3;k++)dot(c,92.3*Math.sin(k*TAU/36),-92.3*Math.cos(k*TAU/36),k===0?2.65:1.6,k===0?sun:ivory)
 })
 dot(g,0,0,16,blue,ink,2.2);rosette(g,0,0,12,white,8)
}
function bike(c){
 const pipe=(d,w,z)=>{
  path(c,d,null,ink,w+4);path(c,d,null,z,w);path(c,d,null,sun,1.55)
 }
 path(c,'M-150 -103 L0 -113 A22 22 0 0 1 0 -69 L-150 -88 Z',null,ink,2.8)
 pipe('M-148 -96 L-45 -206 L0 -91 L-148 -96',5,clay)
 pipe('M-55 -237 L-44 -206 Q39 -183 100 -205 L0 -91',8,blue)
 pipe('M168 -96 Q120 -154 100 -205 L91 -254 Q85 -278 112 -277 L130 -277',7,sea)
 for(let [x,y] of [[-44,-206],[100,-205],[92,-253]]){
  at(c,x,y,1,-.37,g=>{path(g,'M-8 -6 H8 V6 H-8Z',gold,ink,1.3);line(g,-7,0,7,0,clay,3)})
 }
 path(c,'M-97 -248 Q-69 -241 -13 -248 Q-5 -226 -68 -230 Q-94 -230 -97 -248Z',clay,ink,3)
 path(c,'M-86 -240 Q-62 -234 -28 -240',null,sun,2)
 path(c,'M73 -264 Q90 -296 109 -264Z',gold,ink,2.35);dot(c,91,-283,3.4,clay,ink,1.8)
 path(c,'M114 -280 H136 V-273 H114Z',gold,ink,2.35)
 lotus(c,134,-278,.174,Math.PI/2,sea)
}
function scaleLeg(c,l,near,f){
 const {hip:h,knee:k,ankle:a,pedal:v}=l
 const hue=near?gold:clay,zw=near?ink:brick
 line(c,0,bb,v.x,v.y,ink,8);line(c,0,bb,v.x,v.y,sun,3)
 const d='M'+h.x+' '+h.y+' L'+k.x+' '+k.y+' L'+a.x+' '+a.y
 path(c,d,null,ink,near?15:13);path(c,d,null,hue,near?10:8)
 dot(c,k.x,k.y,near?9:7,hue,ink,2.15)
 if(near)dot(c,k.x,k.y,4.6,sea,ink,1.4)
 const da=Math.atan2(k.y-a.y,k.x-a.x)
 at(c,a.x,a.y,1,da,g=>{
  path(g,'M12 -8 H26 V8 H12Z',blue,ink,1.7)
  for(let j=0;j<3;j++)line(g,15+j*4,-7,15+j*4,7,j===1?aqua:sun,2)
 })
 at(c,v.x,v.y,1,l.tilt,g=>{
  // Extend the web along the upper surface of the pedal. The ankle never leaves the shared rig.
  let h=27+f*4
  path(g,'M-21 -10 Q-17 -16 -11 -9 Q0 -5 '+(h-7)+' -10 L'+(h-13)+' -6 L'+h+' -3 Q24 2 -18 0Z',hue,ink,2.7)
  line(g,-12,-4,h-7,-7,zw,1.2)
  line(g,-19,2,20,2,ink,4.8);line(g,-14,1,14,1,ivory,1.5)
 })
}
function rearWing(c,f){
 at(c,-35,-330,1+.19*f,.59*f-.05,g=>{
  g.scale(1,.67+.34*f)
  path(g,'M6 -2 Q-9 -59 -82 -51 Q-129 -40 -215 -64 C-193 -19 -156 22 -65 43 Q-12 56 6 -2Z',white,ink,3.2)
  // Three tapering registers of coverts, flight feathers and coloured tips.
  for(let j=0;j<9;j++){
   const x=-211+14.1*j,y=-60+j*15.75-j*j*.55
   const u=-102+j*7.3,v=-37+j*8.7
   const d='M'+u+' '+v+' Q'+(x+42)+' '+(y+8)+' '+x+' '+y+' Q'+(x+6)+' '+(y+22)+' '+(u+11)+' '+(v+7)+'Z'
   path(g,d,j%2?ivory:blue,ink,1.85)
   line(g,x+19,y+8,u,v+3,j%2?sea:gold,1.65)
  }
  path(g,'M-149 -46 Q-42 -71 2 -16 Q-11 47 -80 37 Q-84 8 -149 -46Z',sea,ink,2.8)
  for(let i=0;i<8;i++){
   let x=-137+8.58*i,y=-41+i*10.4
   path(g,'M'+x+' '+y+' q33 -16 82 5 q-49 6 -82 -5Z',i%2?aqua:blue,ink,1.4)
  }
  path(g,'M-100 -46 Q-1 -64 7 -17 Q7 36 -55 32 Q-46 -10 -100 -46Z',gold,ink,2.2)
  for(let j=0;j<5;j++)path(g,'M'+(-78+7*j)+' '+(-36+13*j)+' q27 -6 43 4 q-22 10 -43 -4Z',j%2?ivory:clay,ink,1.4)
 })
}
function frontWing(c,f){
 const X=mix(112,192,f),Y=mix(-277,-317,f),E=mix(42,118,f),F=mix(-290,-303,f)
 // The near elbow opens and the primary feathers describe the relief's raised hand.
 const d='M-27 -335 Q-5 -346 '+E+' '+(F-14)+' Q'+(E+17)+' '+(F-9)+' '+X+' '+(Y-8)+
 ' L'+(X+13)+' '+Y+' Q'+(E+31)+' '+(F+20)+' '+(E-3)+' '+(F+12)+' Q-17 -278 -27 -303Z'
 path(c,d,ivory,ink,3.6)
 for(let j=0;j<3;j++){
  path(c,'M-5 '+(-313+j*6)+' Q'+(E*.8)+' '+(F+1+2.8*j)+' '+E+' '+(F-6+j*6)+' Q'+(E+20)+' '+(F-1+j*5)+' '+(X+6)+' '+(Y-6+j*3.7),null,[blue,sea,gold][j],3.15)
 }
 at(c,X-8,Y,1,-f*.32,g=>{
  path(g,'M-6 -13 H7 V11 H-6Z',gold,ink,1.75)
  line(g,0,-11,0,9,blue,4)
  if(f>.025)for(let j=0;j<4;j++)path(g,'M7 '+(-7+j*3.95)+' q'+(12+14*f)+' '+(j*2-6)+' '+(14+28*f-j*3)+' '+(-6+3*j)+' q-4 5 '+(-14-28*f+j*3)+' '+(9.8-3*j)+'Z',j===0?gold:white,ink,1.45)
 })
}
function torso(c,f){
 path(c,'M-117 -282 L-222 -311 L-203 -289 L-212 -287 L-168 -274 L-190 -271 L-91 -257Z',blue,ink,3.3)
 path(c,'M-185 -295 L-131 -274 L-178 -285Z',sun)
 path(c,'M-169 -320 Q-105 -370 -39 -340 Q-19 -340 -13 -376 C-10 -413 -35 -476 22 -483 Q60 -491 69 -456 C59 -428 30 -426 52 -393 L76 -345 Q97 -273 -8 -242 Q-94 -221 -169 -320Z',white,ink,4.5)
 path(c,'M-148 -295 Q-89 -280 -57 -301 Q12 -344 9 -405 Q33 -342 -9 -293 Q-55 -243 -125 -272Z',ivory)
 path(c,'M-135 -280 Q-59 -238 -23 -258 Q31 -272 53 -301 Q10 -233 -65 -245Z',sea,ink,1.9)
 path(c,'M19 -427 Q26 -399 52 -374 M26 -417 Q37 -390 62 -366',null,gold,3)
 rearWing(c,f)
 frontWing(c,f)
 collar(c,9,-371+3*f,1.03+.094*f,-.093*(1-f),1+.21*f)
 at(c,13,-304+6*f,1,0,g=>{
  path(g,'M0 -8 L12 1 L0 20 L-12 1Z',gold,ink,2.5)
  path(g,'M0 -2 L5 2 L0 11 L-5 2Z',blue,ink,1.1)
 })
}
function face(c,f,blink,painted){
 path(c,'M-10 -409 Q-11 -446 -43 -461 L-16 -464 L-45 -476 L-13 -476 L-25 -489 Q5 -484 24 -488 C63 -498 92 -479 94 -453 Q91 -422 49 -415 L27 -413',white,ink,4.2)
 // Gular sac under the pale mandibular stripe.
 path(c,'M72 -446 Q125 -434 300 -405 C231 -370 161 -326 108 -372 Q79 -390 72 -446Z',gold,ink,4.5)
 path(c,'M85 -424 Q130 -337 241 -393 Q157 -336 113 -374Z',clay,ink,1.85)
 for(let j=0;j<11;j++){
  let a=j/10,x=108+157*a,y=-387+19*Math.sin(a*Math.PI*1.26)-6*a
  path(c,'M'+x+' '+(-424+19*a)+' Q'+(x-8)+' '+(y-9)+' '+(x+5)+' '+y,null,j%3===0?ivory:brick,1.75)
 }
 path(c,'M72 -454 Q97 -461 129 -450 L295 -426 Q319 -422 304 -395 L295 -408 L98 -423 Q80 -427 72 -454Z',clay,ink,4)
 path(c,'M85 -447 Q110 -453 172 -438 L291 -420 L115 -433Z',sun)
 path(c,'M78 -437 Q102 -427 294 -412',null,ivory,2.95)
 path(c,'M85 -444 Q100 -449 109 -443 Q100 -439 85 -444Z',ink)
 if(painted>0){
  let tip=brushCurve(painted)
  let edge='M234 -428 Q'+(234+77*painted)+' '+(-428+8*painted)+' '+tip.x+' '+tip.y
  path(c,edge,null,sun,5);path(c,edge,null,ivory,2.4)
 }
 // The long kohl line and iris turn frontally even while the beak stays in profile.
 path(c,'M-27 -478 Q30 -490 75 -469 L77 -457 Q22 -473 -13 -467Z',blue,ink,2.5)
 for(let j=0;j<10;j++)line(c,-11+j*9,-477+Math.pow(j/2.9,2),-7+j*9,-470+Math.pow(j/2.84,2),j%2?sun:aqua,3.3)
 path(c,'M12 -463 Q46 -477 73 -457 Q40 -465 12 -457Z',ink)
 path(c,'M21 -443 Q17 -426 9 -421 L17 -421 L24 -437 M33 -440 Q22 -410 9 -413 Q-1 -416 3 -424 Q9 -431 12 -423',null,blue,2.65)
 const open=mix(blink,1,f)
 at(c,43,-445,1+.12*f,0,g=>{
  path(g,'M-56 -6 L-22 -4 Q1 -25 28 0 Q7 19 -24 3 L-49 4Z',white,ink,3.8)
  dot(g,6*(1-f),-1,10.6+f,blue,ink,2.7)
  dot(g,6*(1-f),-1,6.4,ink);dot(g,3*(1-f)-2,-5,2.45,ivory)
 },Math.max(.1,open)*(1+.18*f))
}
export function rider(c,p,s){
 const u=s.actorU??s.u
 const f=smooth(2.07,2.902,u)*(1-smooth(2.93,3.78,u))
 c.save();c.lineJoin='round';c.lineCap='round'
 for(const x of axles){
  oval(c,x,.2,18,1.8,'#4726168c')
  at(c,x,-wheel,1,p.spin,rim)
 }
 scaleLeg(c,p.legs[1],false,f)
 bike(c)
 dot(c,0,bb,24,null,ink,3);dot(c,0,bb,19,null,clay,3)
 scaleLeg(c,p.legs[0],true,f);dot(c,0,bb,9,sun,ink,2.55);dot(c,0,bb,4,blue)
 c.translate(-52,-247+p.bounce);c.rotate(p.lean*(1-f));c.translate(52,247)
 torso(c,f)
 c.translate(39,-415);c.rotate(p.nod*(1-f));c.translate(-39,415)
 face(c,f,p.blink,smooth(2.70,3.30,s.u))
 c.restore()
}
