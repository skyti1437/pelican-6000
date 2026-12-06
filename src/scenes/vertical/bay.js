// Coastal cyclorama. The fixed paper planes are sampled at different horizontal speeds.
// All coordinates are drawn from primitives. World height zero is the near tyre contact.
import {alpha,rect,dot,line,oval,path,rng,sheet} from '../../kit/pen.js'
import {clamp,mix,smooth} from '../../beat/timeline.js'

export function ramp(c,x0,y0,x1,y1,...stops){
 const g=c.createLinearGradient(x0,y0,x1,y1)
 for(let i=0;i<stops.length;i++){
  const s=stops[i]
  if(Array.isArray(s))g.addColorStop(s[0],s[1]);else g.addColorStop(i/(stops.length-1),s)
 }
 return g
}
function repeat(c,x,y,z,fn,theta=0){c.save();c.translate(x,y);c.rotate(theta);c.scale(z,z);fn(c);c.restore()}
const W=2960,L=-980,skyH=930,waterY=-282
let air,land,water,street,rails,canopy
const world=(y,h,k,fn)=>sheet(W,h,k,c=>{c.translate(-L,-y);fn(c)})

function cloud(c,x,y,k,flip=false,seed=21){
 // Interlocking masses with hot sun-facing rims and long blue shadows beneath the lobes.
 const rng1=rng(seed)
 repeat(c,x,y,k,()=>{
  if(flip)c.scale(-1,1)
  const carpet='M-255 10 Q-207 1 -178 3 Q-163 -11 -146 -9 Q-151 -34 -117 -31 Q-113 -58 -91 -54 Q-84 -74 -63 -80 Q-57 -111 -27 -105 Q-20 -137 11 -139 Q54 -149 59 -101 Q92 -105 107 -75 Q114 -69 117 -53 Q139 -51 150 -35 Q182 -31 192 -12 L222 -6 Q234 -1 258 5 Q152 22 50 20 Q-152 24 -255 10Z'
  path(c,carpet,ramp(c,0,-144,0,23,'#fffbe4','#fffdf0','#fdfce8','#ffe6bc'))
  path(c,'M-247 9 Q-119 -4 -138 -24 Q-124 -30 -109 -24 Q-104 -48 -70 -42 Q-90 -65 -45 -85 Q-6 -94 6 -71 Q8 -88 34 -86 Q15 -94 40 -110 Q32 -122 21 -125 Q58 -130 57 -93 Q97 -102 102 -68 Q108 -54 87 -44 Q125 -55 142 -29 Q158 -35 169 -15 Q149 -13 151 -5 Q190 -11 216 6 Q92 16 24 11 Q-84 24 -247 9Z',ramp(c,0,-128,0,25,'#e1f5f8','#c5eefa','#b6dbee','#fed9aa'))
  path(c,'M-177 11 Q-115 1 -126 -8 Q-104 -9 -92 -14 Q-79 -30 -42 -25 Q-56 -52 -22 -49 Q-5 -95 33 -61 Q53 -62 52 -40 Q87 -42 76 -23 Q109 -24 139 0 L101 7 L22 8 L-54 16Z','#fff9e5')
  path(c,'M-64 -7 Q-38 -12 -34 -25 Q-8 -37 1 -30 Q10 -56 36 -50 Q55 -47 44 -33 Q64 -24 55 -16 Q77 -24 89 -5 Q60 1 -64 -7Z','#d8eef5')
  for(let i=0;i<14;i++){
   let xx=-246+485*rng1(),yy=9+rng1()*17
   oval(c,xx,yy,6+55*rng1(),.55+1.8*rng1(),i%2?'#ffefce':'#d4ecf4')
  }
 })
}
function sky(c){
 rect(c,L,-skyH,W,skyH+15,ramp(c,0,-skyH,0,waterY,'#2267a4',[.32,'#2187c2'],[.62,'#52b8dc'],[.86,'#a6e0e3'],'#ffe4b9'))
 const g=c.createRadialGradient(713,-520,15,713,-520,350)
 g.addColorStop(0,'#fffbc991');g.addColorStop(.22,'#ffecd267');g.addColorStop(.77,'#ffeebb12');g.addColorStop(1,'#ffffff00')
 rect(c,300,-900,850,710,g)
 cloud(c,-401,-388,1.6);cloud(c,1137,-470,1.6,true)
 cloud(c,115,-459,1.06,true);cloud(c,349,-389,.46,true)
 cloud(c,693,-448,1.31);cloud(c,523,-386,.61);cloud(c,877,-334,.72,true)
 for(let j=0;j<3;j++){
  let x=516+j*92,y=-675+j*18
  path(c,'M'+x+' '+y+' q91 -19 158 -26 q-28 7 -46 13 q57 -8 109 -15 q-112 18 -221 28Z','#effcfa54')
 }
 path(c,'M-150 -380 L938 -644 L789 -610Z','#ebf5e363')
 path(c,'M397 -299 L954 -555 L769 -447Z','#fffbbe2c')
 const r=rng(4984)
 for(let i=0;i<31;i++)oval(c,L+W*r(),-439+r()*120,16+r()*88,.3+r()*1.6,'#fff9ec61')
}
function house(c,x,y,k,r){
 repeat(c,x,y,k,()=>{
  const w=8+r()*16,h=7+r()*21,facet=w*.32
  const a=['#fff4cc','#fbe1ba','#ffd2a8','#fff1d0','#fae4c7'][Math.floor(5*r())]
  rect(c,-w,-h,w*1.8,h,a)
  rect(c,-w,-h,facet*1.9,h,'#8099a2')
  path(c,'M'+(-w-2)+' '+(-h)+' L'+(-w*.48)+' '+(-h-6)+' h'+(w*1.25)+' l'+(w*.25)+' 6Z',r()<.72?'#bd694b':'#635d6b')
  for(let j=0;j<2;j++)for(let l=0;l<Math.floor(h/8);l++)rect(c,-w*.21+j*w*.48,-h+3+l*8,2.7,4,'#4d777e')
 })
}
function coast(c){
 let r=rng(703)
 path(c,'M-800 -330 L-504 -372 Q-204 -410 -103 -355 L61 -388 Q108 -387 168 -351 L201 -365 L249 -339 L276 -348 L334 -319 L398 -361 L427 -345 L478 -371 L507 -354 L553 -362 L654 -328 L723 -391 L942 -332 L1140 -459 L1860 -406 L1860 -277 H-800Z','#72b1c3')
 path(c,'M100 -299 L127 -334 L172 -360 L220 -340 L263 -350 Q315 -322 390 -302 L478 -320 L520 -304 L650 -337 L700 -330 L807 -382 L864 -409 L954 -392 L1420 -433 V-279H100Z','#4b92a6')
 for(let i=0;i<28;i++){
  let x=-30+15*i,y=-295-48*Math.sin(i*.134)
  if(i%5)path(c,'M'+x+' '+y+' l15 -3 42 12 -13 0Z','#a9c8b4')
 }
 // Low harbour edge, then a fishing village draped around the promontory.
 path(c,'M-900 -401 L6 -389 Q94 -398 206 -357 L242 -373 Q285 -373 336 -315 L444 -277 H-900Z','#337e84')
 path(c,'M518 -281 Q620 -291 705 -342 Q737 -368 811 -360 L899 -421 L1097 -431 L1800 -490 L1810 -275Z','#347c82')
 for(let [v0,v1,p1,slope] of [[-208,376,286,-.20],[560,1201,636,.2]]){
  const base=(x)=>-300-Math.max(0,(x-p1)*slope)-Math.cos(x*.041)*8
  for(let n=0;n<215;n++){
   let x=v0+r()*(v1-v0),y=base(x)-12*r()
   dot(c,x,y,3+r()*9,['#266f73','#3f826e','#397a6e','#64a087'][n%4])
  }
  for(let k=0;k<4;k++)for(let x=v0;x<v1;x+=11+r()*14){
   let y=mix(base(x),-283,k/3)
   house(c,x,y,.39+r()*.46,r)
   if(r()<.26){oval(c,x+7,y-15,2.8,12+r()*9,'#226468');line(c,x+7,y-21,x+7,y,'#4b6264',1)}
  }
 }
 // White lighthouse, coral gallery and a small slate lantern.
 repeat(c,322,-291,.87,()=>{
  path(c,'M-19 0 L-9 -78 L9 -78 L17 0 Z','#fff9dc');path(c,'M-19 0 L-9 -78 H-1 L-3 0Z','#8bb2bb')
  rect(c,-15,-76,30,5,'#b75845');rect(c,-8,-91,16,15,'#163b51');rect(c,-2,-89,8,10,'#fff0af')
  path(c,'M-12 -90 L0 -99 L13 -90Z','#b04d3d');rect(c,-1,-109,2,12,'#153c54')
  for(let j=0;j<4;j++)rect(c,1,-66+j*16,3,6,'#4e7881')
  rect(c,-28,-22,55,22,'#f8ebcb');path(c,'M-35 -19 L-20 -30 H22 L33 -19Z','#bf614c')
 })
 line(c,L,-280,L+W,-280,'#f4ebc7',4)
}
function sea(c){
 rect(c,L,waterY,W,322,ramp(c,0,waterY,0,-82,'#328cae','#1b94af','#15a8b4','#209fa8'))
 let r=rng(19191)
 for(let i=0;i<2300;i++){
  const x=L+W*r(),v=r(),y=waterY+v*194
  const w=r()*(8+38*v)+1
  const color=['#94e7d9ad','#70cfcab0','#d4f7dbce','#127c98aa','#55b9c1'][i%5]
  path(c,'M'+x+' '+y+' l'+w+' '+(r()-.5)+' l-'+w*.73+' '+(r()*2*v+.22)+'Z',color)
 }
 for(let i=0;i<136;i++){
  const x=644+(r()-.5)*246,y=waterY+r()*136
  oval(c,x,y,2+r()*21,.24+r()*1.0,'#fffadf99')
 }
}
function yacht(c,x,y,k,top){
 repeat(c,x,y,k,()=>{
  oval(c,1,6,34,2,'#126e86');path(c,'M-34 -6 H37 L21 4 H-23Z','#fdf4d9')
  path(c,'M-27 -3 L26 -2 L17 4 H-23Z','#cd6440')
  line(c,1,0,1,-84,'#24556a',1.6)
  path(c,'M-2 -78 Q-25 -48 -29 -12 H-2Z','#fff9d7')
  path(c,'M-1 -66 Q-11 -39 -16 -14 H-1Z','#b0dde7')
  path(c,'M6 -69 Q32 -38 32 -12 H6Z','#fffef0')
  path(c,'M6 -46 L28 -30 L29 -23 L6 -38Z',top)
  path(c,'M1 -83 l19 4 -19 4Z',top)
  line(c,-27,10,34,10,'#e6fff3',1.3)
 })
}
function gull(c,x,y,size,t){
 repeat(c,x,y,size,()=>{
  const h=9+7*Math.sin(4*t+x*.004)
  const d='M-27 '+(-h)+' Q-15 '+(-h-2)+' 0 -2 Q15 '+(-h-4)+' 29 '+(-h+4)+' Q15 '+(-h+2)+' 1 5 Q-14 '+(-h+5)+' -27 '+-h+'Z'
  path(c,d,'#fffdf0','#1a5576ac',1.25)
  path(c,'M-27 '+-h+' l8 1 2 3Z M29 '+(-h+4)+' l-7 -1 -2 -4Z','#175678')
 },-.12)
}
function road(c){
 rect(c,L,-94,W,476,ramp(c,0,-100,0,337,'#f3cb9d','#dbaf8c','#c89176','#93616b'))
 const r=rng(1879)
 for(let i=0;i<3800;i++){
  const x=L+W*r(),y=-90+r()*356
  line(c,x,y,x+1+r()*12,y+r()*1.5-.75,i%5?'#85484524':'#fff3cc6a',.35+r()*1.5)
 }
 rect(c,L,-94,W,9,'#1b5366');rect(c,L,-89,W,6,'#f8dda9')
 rect(c,L,-84,W,10,'#b68768');rect(c,L,-74,W,5,'#fff3ca')
 rect(c,L,-69,W,9,'#81483a40')
 for(let x=-1050;x<2200;x+=187){
  path(c,'M'+x+' 33 h123 l-18 7 h-126Z','#fff6cb')
  path(c,'M'+(x-65)+' -68 l-131 340',null,'#9f674c48',1.4)
 }
}
function rail(c){
 for(let x=-1028;x<2190;x+=153){
  path(c,'M'+(x-9)+' -86 h18 l-133 52 h-23Z','#3d48674a')
  rect(c,x-5,-146,10,57,'#236079');rect(c,x+2,-144,4,55,'#fff4cf')
  rect(c,x-8,-95,16,9,'#183e50');rect(c,x-7,-95,14,2,'#adcaca')
 }
 for(let y of [-150,-121]){
  rect(c,L,y,W,8,'#1c566c');rect(c,L,y,W,3,'#fff3d5');rect(c,L,y+3,W,2,'#abd4ce')
 }
}
function branches(c){
 // A nearby tamarisk seen only below the road, for a fast out-of-focus bottom plane.
 const r=rng(417)
 for(let n=0;n<32;n++){
  const x=L+W*r(),y=184+r()*85
  for(let i=0;i<21;i++)oval(c,x+r()*114-57,y+r()*67-32,18+r()*32,4+r()*12,['#145862','#227b70','#20726b','#135361','#355d5d'][i%5],null,0,r()*2.7)
  for(let i=0;i<11;i++)dot(c,x+r()*85-41,y+r()*69-42,1+r()*4,'#e9b778')
 }
}
export function prepare(){
 air??=world(-skyH,skyH,1.1,sky);land??=world(-500,242,1.38,coast)
 water??=world(waterY,322,1.15,sea);street??=world(-94,476,1,road)
 rails??=world(-175,161,1.21,rail);canopy??=world(63,335,1,branches)
}
export function bay(c,s){
 prepare()
 const t=clamp(s.actorU??s.u,-2.2,8.35),d=t-3
 c.save();c.translate(0,s.y)
 c.drawImage(air,L-6*d,-skyH,W,skyH)
 c.drawImage(land,L-18*d,-500,W,242)
 c.drawImage(water,L-26*d,waterY,W,322)
 for(let i=0;i<3;i++)gull(c,316+72*i+19*d,-490+i*25-Math.sin(t*.9+i)*10,1.13-i*.23,t+i*.4)
 for(let [x,y,k,color] of [[86,-245,.79,'#eb754b'],[310,-187,.83,'#fa804e'],[750,-224,.59,'#31afd0'],[932,-201,1,'#fa694b']]){
  yacht(c,x-d*36,y+1.5*Math.sin(t*1.6+k*9),k,color)
 }
 for(let j=0;j<18;j++){
  const x=325+(j*143)%502-d*28,y=-268+(j*83)%102,S=Math.max(0,Math.sin(t*3.8+j*3.1))
  if(S>.31)alpha(c,S*.9,()=>{line(c,x-7*S,y,x+7*S,y,'#fffade',1.5);line(c,x,y-3*S,x,y+3*S,'#fffade',1)})
 }
 // Align road travel to the same integrated motion used by the pedal rig.
 const travel=s.x-481-(t-3)*1000*s.scale/6
 const shift=clamp(travel,-475,475)
 c.drawImage(street,L+shift,-94,W,476)
 c.drawImage(rails,L+shift*.86,-175,W,161)
 c.drawImage(canopy,L+clamp(travel*1.22,-475,475),63,W,335)
 // A quick wind-up through the salt air and a few airborne streamers.
 const rush=smooth(3.54,3.88,s.u)*(1-smooth(4.35,4.73,s.u))
 if(rush>0)alpha(c,rush,()=>{
  for(let i=0;i<11;i++){
   const px=245+((i*83+6000-440*t)%620)
   const y=-481+i*43
   line(c,px,y,px+13+(i%4)*24,y-.5,i%2?'#fffcea8e':'#b9faff9d',.8+i%3*.6)
  }
 })
 c.restore()
}
