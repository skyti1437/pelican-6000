// Plate I. A painted rock shelter. No external assets.
import {rng,withState,alpha,line,oval,dot,path,TAU,Song,Serif,text,sheet} from '../kit/pen.js'
import {smooth} from '../beat/timeline.js'
import {axles,wheel,bb,pose} from '../rig/pose.js'
import {wall,flake,stamp} from './sahara/stone.js'
import {kine,tender,gazelle} from './sahara/herd.js'
const white='#ffe5ab',earth='#a33b18',ink='#462115',red='#8c2d12',umber='#632315',light='#fad69a'
let traces
export function init(){
 // Prime static paint layers before the playhead arrives at the shelter.
 if(traces)return
 sheet(22,22,1,c=>{paint(c,{u:3,title:1});actor(c,pose(3,8),{u:3})})
}
function palimpsest(){
 return sheet(2000,1140,1,c=>{
  c.translate(500,70)
  alpha(c,.33,()=>{
   gazelle(c,-232,276,1.02,1,red);gazelle(c,-78,216,.54,1,red)
   gazelle(c,-353,139,.68,1,red)
   gazelle(c,1393,150,.61,-1,red)
   gazelle(c,1091,106,.42,1,red)
   gazelle(c,728,990,.62,1,red);gazelle(c,884,946,.7,1,red);gazelle(c,999,960,.5,1,red)
   gazelle(c,-117,945,.56,-1,red);gazelle(c,44,986,.65,-1,red)
  })
  const r=rng(917)
  for(let [x,y,z] of [[-244,606,1.4],[710,590,.82],[392,274,.96],[1109,758,.9],[119,85,.85],[223,912,1.56],[378,926,1.29],[-120,367,1.08]]){
   alpha(c,x>100&&x<800&&y<800?.11:.35,()=>{
    for(let i=0;i<8;i++){const n=12*z+i*3.6*z
     let angle=r()*3
     c.beginPath();c.arc(x,y,n,angle,angle+TAU-r()*1.1);c.strokeStyle=red;c.lineWidth=1.6*z;c.stroke()}
    for(let j=0;j<8;j++)dot(c,x+z*51*Math.sin(j*TAU/8),y+z*51*Math.cos(j*TAU/8),1.7*z,red)
   })
  }
  // Upper and lower animal registers survive in disconnected fragments.
  for(let [x,y] of [[1061,369],[564,927],[14,311],[-216,902],[1185,290],[594,81],[1176,922]]){
   for(let j=0;j<22;j++){
    const X=x+(j%11)*11,Y=y+Math.floor(j/11)*12
    alpha(c,.16+.33*r(),()=>oval(c,X,Y+3*r(),1.3+r()*1.9,2+r()*3,red,null,0,.27+r()*.3))
   }
  }
  // A narrow seam in the stone reads as the road; the hooves, not a horizon, mark the ground.
  for(let j=0;j<4;j++){
   let p=new Path2D()
   for(let x=-500;x<1500;x+=3){
    const fade=smooth(0,30,Math.min(Math.abs(x),Math.abs(x-1000)))
    let y=805+(Math.sin(x/57)*1.1+Math.sin(x/15)*.57+r()*1.7)*fade+4*j
    if(r()<.05)p.moveTo(x,y);else p.lineTo(x,y)
   }
   path(c,p,null,['#532715b3','#eeb575a6','#92412531','#fff2c348'][j],j===0?2.8:1.6)
  }
  for(let x=-500;x<1500;x+=1+r()*10){
   let y=810+r()**2*38
   oval(c,x,y,.7+r()*6,.5+r()*1.8,r()>.5?'#61271657':'#ffdf995c',null,0,r()*.4-.23)
  }
  for(let x=-249;x<1460;x+=116){
   for(let j=0;j<5;j++){const y=839+Math.sin(x/153)*8+r()*4
    alpha(c,.31+r()*.32,()=>oval(c,x+11*j,y,1.5+r()*1.5,2+r()*2,umber,null,0,.45))}
  }
 })
}
function label(c){
 stamp(c,'sahara-title',[28,55,480,190],g=>{
  text(g,'撒哈拉岩画',49,136,58,Song,'#512011','left','700',4)
  text(g,'Saharan Rock Art',51,177,33,Serif,'#582514','left','italic',.85)
  text(g,'约公元前 4000 年',52,215,25,Song,'#5f2614','left','600',1.4)
  const r=rng(259)
  for(let j=0;j<4;j++)for(let i=0;i<8;i++)dot(g,333+9*i+2*r(),162+8*j+2*r(),1.1+1.4*r(),earth)
 },.53,1.65)
}
export function paint(c,s){
 const u=s.u
 wall(c);traces??=palimpsest();c.drawImage(traces,-500,-70)
 alpha(c,s.title??1,()=>label(c))
 // Older paintings faintly show through the freshest pass of ochre as the rider crosses them.
 const old=(x,a,draw)=>alpha(c,a+(1-a)*smooth(100,335,Math.abs(x-u*1000/6)),draw)
 alpha(c,.91,()=>{
  kine(c,u,733,293,.855,-1,0,1.75)
  kine(c,u,961,268,.56,-1,2,2.24,true,.4)
  tender(c,u,493,264,.85,1,1,1.32,true)
  tender(c,u,1110,292,.98,-1,0,2.67)
  kine(c,u,1302,306,.72,-1,1,2.46)
  old(-50,.64,()=>kine(c,u,-174,591,1.12,1,1,1.15))
  old(19,.47,()=>kine(c,u,19,603,.46,1,2,1.61,true,.9))
  old(139,.34,()=>tender(c,u,139,730,1.71,1,0,1.47))
  old(-58,.45,()=>tender(c,u,-58,779,.855,1,1,.98,true))
  kine(c,u,-240,768,.55,1,0,.89,true,.56)
  old(1007,.53,()=>kine(c,u,1162,609,1.135,-1,0,2.58,false,.93))
  kine(c,u,1236,769,.54,-1,3,2.87,true,.22)
  old(899,.35,()=>tender(c,u,899,769,1.61,-1,1,2.37,true))
  old(1030,.45,()=>tender(c,u,1030,765,.705,-1,0,2.75))
 })
}
export function overlay(c,s){flake(c)}
function disk(g){
 const r=rng(726)
 function ring(rad,col,w,rough){
  const p=new Path2D()
  for(let i=0;i<165;i++){const a=i*TAU/165,l=rad+rough*(r()-.5)+Math.sin(4*a)*.8
   p.lineTo(l*Math.cos(a),l*Math.sin(a))}
  p.closePath();path(g,p,null,col,w)
 }
 for(let j=0;j<12;j++){
  const a=j*TAU/12+.013*r()
  path(g,'M0 0 Q'+(52*Math.cos(a+.032))+' '+(52*Math.sin(a+.032))+' '+(91*Math.cos(a))+' '+(91*Math.sin(a)),null,j%3?umber:ink,j%3?3.9:5.9)
 }
 ring(89.5,ink,11.7,1.4);ring(88.4,red,6.7,2.5);ring(81.8,light,2.8,1.35)
 for(let i=0;i<42;i++){const a=i*TAU/42
  oval(g,90*Math.cos(a),90*Math.sin(a),2.3,1.7,i%3===0?white:'#d58b4c',null,0,a)}
 ring(70,red,2.5,2.4)
 dot(g,0,0,14,red,ink,3.5);dot(g,0,0,8,white);dot(g,0,0,5,ink)
}
function frame(g){
 const d='M-149 -96 Q-101 -147 -43 -207 L-1 -91 L-148 -96 M-43 -207 Q34 -199 103 -207 L0 -91 M-56 -245 L-42 -205 M168 -96 Q121 -146 103 -207 L92 -244 Q139 -257 125 -278 L89 -280'
 path(g,d,null,ink,13);path(g,d,null,red,8)
 path(g,'M-151 -95 Q-100 -144 -42 -207 M-36 -206 Q33 -201 99 -205 M104 -201 L126 -157 M91 -196 L39 -135 M-144 -97 L-13 -92',null,light,2.6)
 path(g,'M-92 -246 L-57 -249 L-15 -244 Q-23 -229 -74 -232Z',ink)
 path(g,'M-216 -208 H-86 M-210 -207 L-148 -96 L-107 -208 M-160 -107 L-1 -116 Q27 -110 20 -82 L10 -71 L-149 -84Z',null,umber,3.4)
 for(let i=0;i<7;i++)line(g,-210+i*17,-211,-214+i*17,-203,ink,3.4)
 path(g,'M90 -279 Q108 -285 127 -277',null,ink,8.5)
 path(g,'M116 -282 Q129 -313 143 -283 L116 -282Z',red,ink,1.5)
 dot(g,129,-301,3.5,ink)
}
function trunk(g){
 path(g,'M-109 -282 L-231 -333 L-203 -309 L-223 -311 Q-181 -277 -143 -270 L-175 -268 L-91 -257Z',ink)
 // White-kaolin body, swept nape and a deeply curved breast.
 path(g,'M-208 -330 Q-171 -317 -116 -340 Q-60 -353 -21 -352 Q7 -353 -5 -400 Q-31 -472 28 -481 Q79 -490 81 -448 L52 -412 Q44 -401 61 -363 C89 -307 61 -268 4 -249 Q-60 -218 -123 -269 Q-158 -279 -208 -330Z',white,ink,6.3)
 path(g,'M-183 -312 Q-70 -270 -21 -320 Q-66 -263 -155 -288Z',red)
 path(g,'M-182 -322 Q-131 -333 -103 -341 Q-51 -358 -18 -334 Q-30 -302 -80 -294 Q-144 -293 -182 -322Z',red,ink,3.6)
 path(g,'M-166 -320 C-128 -320 -81 -354 -36 -331 Q-83 -330 -101 -315 Q-129 -299 -166 -320Z',white)
 path(g,'M-153 -319 Q-109 -311 -93 -331 Q-124 -314 -153 -319Z',ink)
 for(let i=0;i<8;i++)dot(g,-116+i*10,-302-i*.6-i*i*.32,2.7,white)
 path(g,'M-144 -278 Q-72 -240 -28 -263 Q33 -295 33 -324 Q28 -264 -45 -247 Q-86 -232 -144 -278Z',earth)
 path(g,'M-9 -358 Q17 -387 -3 -434 M5 -352 Q40 -391 17 -445 M-70 -273 Q-40 -270 -19 -287',null,red,3.7)
 path(g,'M-22 -340 Q6 -353 38 -319 Q68 -294 101 -286 Q108 -276 92 -273 Q65 -272 32 -287 Q-2 -304 -26 -321',white,ink,5.8)
 path(g,'M-11 -336 Q9 -339 38 -311 L88 -284 Q66 -278 8 -313Z',red)
 for(let i=0;i<7;i++)dot(g,-5+i*12,-325+i*6.5,2.45,white)
}
function beak(g){
 path(g,'M-4 -425 Q1 -450 -49 -465 L-20 -464 L-49 -478 L-5 -476 L-18 -488 Q37 -485 54 -482 Q91 -475 93 -448 Q88 -412 55 -411 L29 -408',white,ink,5.6)
 path(g,'M-21 -473 Q15 -461 44 -473 L11 -450Z M8 -465 L14 -432 L23 -463Z',red)
 path(g,'M74 -441 Q90 -436 170 -429 L289 -407 Q224 -374 166 -361 Q98 -345 80 -417Z',earth,ink,6.2)
 path(g,'M88 -421 Q120 -366 156 -370 Q179 -365 263 -400 Q109 -323 88 -421Z',white)
 for(let i=0;i<12;i++){const x=117+i*13
  path(g,'M'+x+' '+(-419+i*1.1)+' q-7 7 -3 '+(21+12*Math.sin(i*.38)),null,i%3===0?white:umber,2.8)}
 path(g,'M72 -453 Q102 -458 138 -447 L286 -424 Q317 -417 299 -391 L291 -405 Q179 -414 86 -423Z','#bb5120',ink,5)
 path(g,'M89 -444 Q164 -437 285 -415 L118 -431Z',white)
 path(g,'M37 -465 Q56 -480 76 -461 L84 -430 L62 -426 Q29 -427 37 -465Z',umber)
 dot(g,55,-452,11,white);dot(g,57,-452,6,ink);dot(g,59,-455,1.8,'#f6d48a')
}
function foot(c,p,near){
 const {hip:h,knee:k,ankle:a,pedal:v,tilt}=p,z=near?earth:umber
 line(c,0,bb,v.x,v.y,ink,8);line(c,0,bb,v.x,v.y,light,2.7)
 const L='M'+h.x+' '+h.y+' L'+k.x+' '+k.y+' Q'+(k.x-7)+' '+(k.y+13)+' '+a.x+' '+a.y
 path(c,L,null,ink,15);path(c,L,null,z,10)
 dot(c,k.x,k.y,7.4,ink);dot(c,k.x,k.y,4.2,white)
 withState(c,()=>{
  c.translate(v.x,v.y);c.rotate(tilt)
  path(c,'M-21 -11 Q-13 -11 2 -8 L26 -10 L20 -6 L32 -2 L-18 0Z',z,ink,3.3)
  line(c,-19,2,18,2,ink,5);line(c,-15,-5,11,-5,light,1.6)
 })
}
export function actor(c,p,s){
 c.save();c.lineJoin='round';c.lineCap='round'
 for(const x of axles)withState(c,()=>{
  // The contact stain stays still while the spoke disc turns.
  oval(c,x,.45,24,1.55,'#55231491')
  c.translate(x,-wheel);c.rotate(p.spin)
  stamp(c,'wheel',[-102,-102,204,204],disk,.94)
 })
 foot(c,p.legs[1],false)
 stamp(c,'cycle',[-230,-314,413,266],frame,.99)
 dot(c,0,bb,22,null,red,5.8)
 foot(c,p.legs[0],true);dot(c,0,bb,9,ink);dot(c,0,bb,4,white)
 c.translate(-52,-247+p.bounce);c.rotate(p.lean);c.translate(52,247)
 stamp(c,'body',[-239,-497,362,278],trunk,.97)
 c.translate(39,-415);c.rotate(p.nod);c.translate(-39,415)
 stamp(c,'face',[-62,-502,385,165],beak,.94)
 alpha(c,1-p.blink,()=>{dot(c,55,-452,12,umber);path(c,'M45 -453 Q56 -448 66 -455',null,light,2.7)})
 c.restore()
}
