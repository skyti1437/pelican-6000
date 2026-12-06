import {withState,alpha,line,oval,dot,path,rect,hatch,pencil,TAU} from '../kit/pen.js'
import {wheel as R,axles,bb} from './pose.js'
const black='#142e34',white='#fff9e9',shade='#cad4c9',cold='#8ba4a2',gold='#ef9f35',flame='#c4542a',brass='#edbc66',frame='#17626a'
function wheel(c,x,spin,trim,night){
 withState(c,()=>{
   c.translate(x,-R);c.rotate(spin)
   dot(c,0,0,R-4.4,null,black,8.8);dot(c,0,0,R-6.8,null,'#83644c',2.2)
   dot(c,0,0,R-10,null,'#fae6ba',4.1);dot(c,0,0,R-12.7,null,black,1.8)
   for(let n=0;n<28;n++){
     let a=n*TAU/28,b=a+((n%2)*2-1)*.43
     line(c,Math.cos(b)*10,Math.sin(b)*10,Math.cos(a)*(R-13),Math.sin(a)*(R-13),night?'#ffe9bfaa':'#203e46bc',1.27)
     if(n%7===0)line(c,Math.cos(a)*(R-7),Math.sin(a)*(R-7),Math.cos(a)*(R-13),Math.sin(a)*(R-13),trim,3)
   }
   line(c,3,-R+13,3,-R+23,black,2.7);line(c,45,0,61,0,black,6);line(c,46,0,60,0,brass,3.2)
   dot(c,0,0,11,white,black,2.8);dot(c,0,0,7.2,trim,black,1.2);dot(c,0,0,3.4,black)
 })
}
function toe(c,{pedal:p,tilt},near){
 const foot=near?'#ee9336':'#b76331'
 withState(c,()=>{
  c.translate(p.x,p.y);c.rotate(tilt)
  rect(c,-18,-.7,37,6.8,black);rect(c,-14,1.3,27,2.1,'#cfaf70')
  path(c,'M-21 -9 Q-17 -17 -9 -12 C-6 -7 4 -10 19 -10 Q31 -10 33 -6 L25 -5 Q32 -3 31 0 L17 -1 L10 1 L-16 0 Q-25 -1 -21 -9Z',foot,black,2.5)
  path(c,'M-11 -7 Q0 -7 24 -5 M-10 -6 L14 -1',null,'#8f481f',1.4)
 })
}
function limb(c,p,near){
 let {hip:h,knee:k,ankle:a,pedal:m}=p,L='M'+h.x+' '+h.y+' L'+k.x+' '+k.y+' L'+a.x+' '+a.y
 line(c,0,bb,m.x,m.y,black,9.7);line(c,0,bb,m.x,m.y,'#eee5ca',4.2)
 path(c,L,null,black,15.7);path(c,L,null,near?'#e49c48':'#ad632f',10.6)
 line(c,k.x-1.2,k.y+4,a.x-1.3,a.y-2,near?'#ffcb75':'#ca8243',2.3)
 dot(c,k.x,k.y,7.6,near?'#df8b39':'#bb6933',black,2.3)
 for(let n=0;n<5;n++){let u=.67+n*.054,x=k.x+(a.x-k.x)*u,y=k.y+(a.y-k.y)*u
   line(c,x-3.7,y-1,x+3.6,y+1,'#8f4b23',1.12)}
 toe(c,p,near)
}
function steel(c,d,w,trim=frame){
 path(c,d,null,black,w+4.5);path(c,d,null,trim,w);c.save();c.translate(-1,-1.9);path(c,d,null,'#ffffff6e',1.5);c.restore()
}
function cycle(c,p,trim,night){
 for(let x of axles)wheel(c,x,p.spin,trim,night)
 // Mudguards, carrier and dynamo.
 for(let [x,a,b] of [[-148,3.49,5.75],[168,2.94,5.15]]){
  c.beginPath();c.arc(x,-R,R+7,a,b);c.strokeStyle=black;c.lineWidth=5.7;c.stroke()
  c.strokeStyle='#f3d598';c.lineWidth=2;c.stroke()
 }
 path(c,'M-223 -208 H-90 L-66 -203 M-214 -205 L-148 -96 L-113 -205 M-199 -208 V-214 H-119',null,night?'#e0c898':black,3.5)
 rect(c,-227,-209,10,15,black);rect(c,-225,-207,6,10,'#d05231')
 limb(c,p.legs[1],false)
 steel(c,'M-148 -96 L-43 -206 L0 -91 L-148 -96',5.3,trim)
 steel(c,'M-43 -206 L99 -206 L0 -91 L-43 -206',9.5,trim)
 steel(c,'M95 -225 L109 -179 Q142 -114 168 -96',7,trim)
 steel(c,'M-42 -204 L-56 -241 M96 -225 L91 -243 L116 -255',4.6,'#b5bbaa')
 path(c,'M-89 -248 C-85 -255 -34 -248 -15 -247 Q-8 -242 -16 -238 Q-33 -238 -41 -234 Q-70 -225 -86 -237 Z','#924827',black,3.5)
 path(c,'M-83 -241 Q-59 -236 -43 -240',null,brass,2.3)
 dot(c,-75,-241,1.8,white);dot(c,-66,-240,1.6,white)
 path(c,'M-151 -108 L-1 -119 A28 28 0 1 1 -1 -63 L-149 -84 A12 12 0 0 1 -151 -108Z',null,black,4)
 path(c,'M-151 -108 L-1 -119 A28 28 0 1 1 -1 -63 L-149 -84 A12 12 0 0 1 -151 -108Z',null,'#c7b485',1.25)
 dot(c,-148,-96,10.5,'#988865',black,2.7);dot(c,-148,-96,4,black)
 withState(c,()=>{
  c.translate(0,bb);c.rotate(p.legs[0].phi)
  dot(c,0,0,25.4,null,black,5);dot(c,0,0,25.4,null,brass,1.6)
  for(let n=0;n<5;n++){c.rotate(TAU/5);line(c,0,0,23,0,black,4)}
 })
 limb(c,p.legs[0],true)
 dot(c,0,bb,7,'#eee6c9',black,2.7);dot(c,0,bb,2.9,black)
 // Lug stripes, front light, cable, handlebar and bell.
 path(c,'M-27 -206 L-11 -206 M74 -206 H87 M101 -205 L103 -199',null,brass,6)
 path(c,'M111 -253 C175 -259 114 -209 151 -192',null,night?'#e0c898':black,1.65)
 path(c,'M112 -216 L135 -223 L138 -211 L110 -207Z',trim,black,2.7)
 oval(c,137,-217,4.8,8,'#ffdc85',black,2.2,-.19)
 path(c,'M112 -255 Q135 -266 129 -279 Q123 -288 111 -281 L95 -280',null,black,7)
 path(c,'M117 -256 Q133 -266 128 -276',null,'#cbcab3',2.5)
 line(c,84,-280,107,-280,black,13);line(c,85,-280,106,-280,'#975435',8)
 path(c,'M116 -282 Q116 -301 131 -298 Q141 -296 140 -283Z',brass,black,2.8)
 line(c,114,-282,143,-282,black,3.3);dot(c,128,-300,3,black);line(c,121,-289,125,-294,white,2)
}
function bill(c){
 // A long upper mandible, hooked nail and distensible gular sac.
 const pouch='M78 -435 C110 -426 222 -421 290 -407 C262 -395 225 -375 174 -363 Q124 -351 105 -372 Q89 -390 78 -435Z'
 path(c,pouch,'#f4b447',black,3.6)
 path(c,'M97 -411 C117 -360 169 -361 245 -393 Q203 -369 162 -361 Q114 -350 97 -398Z','#de6e33')
 hatch(c,pouch,.36,4.4,.76,'#a351284a',[168,-393,148])
 for(let k=0;k<6;k++)path(c,'M'+(96+2*k)+' '+(-422+4*k)+' Q'+(116+k*13)+' '+(-363+3*k)+' '+(266-k*4)+' '+(-400+2*k),null,'#a9612d8c',1.05)
 path(c,'M68 -447 Q84 -461 102 -450 C140 -445 232 -437 291 -420 Q309 -415 306 -402 Q305 -394 299 -390 L292 -405 Q201 -414 128 -418 L83 -422 L72 -432Z','#f9c65a',black,3.5)
 path(c,'M101 -445 Q222 -432 283 -419 L222 -424 L116 -437Z','#fff2a7')
 path(c,'M96 -432 C167 -425 237 -423 293 -411 M128 -439 L153 -435',null,'#b06836',1.7)
 path(c,'M288 -420 Q310 -416 304 -401 L299 -392 L293 -405 L279 -407 Q284 -412 288 -420Z',flame,black,1.7)
 oval(c,105,-442,5,1.8,'#864924',null,0,.12)
}
function bird(c,p){
 withState(c,()=>{
  c.translate(-52,-247+p.bounce);c.rotate(p.lean);c.translate(52,247)
  // Tapered tail and black primaries, behind the folded white feathers.
  const tail='M-92 -281 Q-152 -301 -214 -325 L-200 -311 L-222 -317 Q-202 -292 -184 -286 L-205 -287 Q-175 -267 -131 -266Z'
  path(c,tail,black,black,2.6)
  path(c,'M-208 -314 L-160 -290 M-198 -300 Q-173 -280 -150 -280 M-188 -283 L-163 -276',null,'#9aafa4',1.6)
  const body='M-204 -327 Q-185 -324 -169 -328 C-107 -352 -65 -352 -21 -354 Q-1 -357 0 -375 C0 -397 -20 -423 -3 -455 Q10 -482 41 -484 Q75 -491 90 -464 L91 -417 Q80 -405 55 -407 C56 -388 94 -354 71 -305 C57 -271 25 -244 -28 -239 Q-69 -234 -91 -252 L-119 -255 Q-144 -260 -168 -285 Q-190 -303 -204 -327Z'
  path(c,body,white,black,4)
  path(c,'M-180 -310 Q-152 -282 -97 -281 Q-38 -248 37 -275 Q-3 -228 -70 -247 Q-136 -251 -180 -310Z',shade)
  path(c,'M39 -410 C30 -386 71 -359 61 -329 Q57 -310 36 -300 Q49 -330 24 -365 C12 -384 24 -407 39 -410Z','#d8dccc')
  const wing='M-192 -322 Q-161 -322 -118 -339 C-86 -352 -38 -361 -17 -334 Q-5 -302 -31 -289 Q-65 -267 -109 -284 Q-151 -287 -192 -322Z'
  path(c,wing,'#e9ebd9',black,2.8)
  path(c,'M-190 -322 Q-135 -311 -86 -329 Q-100 -316 -117 -312 L-98 -314 Q-133 -288 -190 -322Z','#607e7b')
  for(let j=0;j<6;j++){
   const x=-181+j*15,y=-317+j*4.7
   path(c,'M'+x+' '+y+' q24 6 54 -11 q-16 17 -36 17',null,j<2?'#efe7cf':cold,1.9)
  }
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
   let x=-106+j*17+k*6,y=-332+k*12
   path(c,'M'+x+' '+y+' q-12 15 9 4',null,'#6a8580',1.23)
  }
  path(c,'M-24 -347 C1 -365 -18 -404 3 -425 M-10 -359 Q8 -390 3 -410 M-15 -351 Q3 -362 5 -381',null,'#8f9f90',1.5)
  // The warm wash on the nape is intentionally separate from the ochre pouch.
  withState(c,()=>{
    c.translate(39,-415);c.rotate(p.nod);c.translate(-39,415)
    path(c,'M-1 -431 Q-24 -454 -43 -455 L-16 -461 Q-34 -470 -51 -467 Q-37 -481 -9 -478 L-26 -487 Q13 -491 37 -485 C62 -489 89 -476 92 -455 Q99 -433 76 -417 Q58 -405 33 -411 L7 -413',white,black,3.4)
    path(c,'M-30 -470 Q3 -481 19 -467 C37 -461 46 -467 57 -468 Q21 -450 14 -427 Q5 -466 -30 -470Z','#ead4a0')
    path(c,'M-17 -470 Q6 -468 13 -450 M-6 -461 Q4 -457 6 -439 M3 -433 l6 11 M6 -436 l8 12 M18 -452 L22 -440',null,'#998768',1.45)
    path(c,'M32 -459 C34 -473 54 -477 66 -468 Q85 -464 86 -445 L79 -426 Q52 -430 45 -441Z','#e7b66e')
    bill(c)
    path(c,'M37 -452 C45 -469 73 -468 77 -449 L84 -430 Q67 -423 46 -438Z','#b0cdbe',black,2.35)
    withState(c,()=>{
      c.translate(57,-451);c.scale(1,p.blink)
      dot(c,0,0,11.6,'#fff2ca',black,2.3);dot(c,1,-.4,7.9,'#d69c32',black,1.4);dot(c,2,-1,5.2,black);dot(c,3,-3,2,'white')
    })
    path(c,'M42 -467 Q54 -474 67 -468 M44 -429 Q55 -421 66 -422',null,black,2.1)
  })
  // Near wing reaches the handlebar, wrist stays on the grip.
  const reach='M-34 -344 C-5 -354 29 -325 44 -309 Q65 -293 100 -289 Q108 -286 103 -277 Q99 -270 93 -275 Q88 -267 81 -274 Q77 -269 67 -277 Q25 -279 -14 -302 Q-33 -314 -39 -326'
  path(c,reach,white,black,3.3)
  path(c,'M-33 -319 Q18 -286 77 -282 Q18 -276 -24 -307Z',shade)
  path(c,'M20 -305 Q61 -280 90 -283 L99 -278 M3 -307 Q42 -282 75 -280 L82 -274 M-23 -324 Q-1 -308 13 -310',null,'#718b87',1.65)
  path(c,'M-61 -262 Q-52 -252 -30 -259 M-17 -257 Q-1 -257 14 -265 M10 -274 L28 -281',null,'#79938b',1.2)
 })
}
export function rider(c,p,trim=frame,options={}){
 c.save();c.lineWidth=1.5;c.lineJoin='round';c.lineCap='round'
 if(!options.noShadow){
  alpha(c,.18,()=>oval(c,-2,4.4,259,9,black))
  for(let x of axles)oval(c,x,2,40,3.3,'#1b252960')
  pencil(c,-280,-8,560,26,.55,0)
 }
 cycle(c,p,trim,options.night);bird(c,p)
 c.restore()
}
