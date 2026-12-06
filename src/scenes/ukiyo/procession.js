import {TAU,path,oval,line,dot,rect,rng,withState,alpha,text,Serif,Song} from '../../kit/pen.js'
import {key,ink,red,ochre,rust,navy,washi,block,fade} from './plate.js'
import {soft} from '../../beat/timeline.js'
import {dip} from '../../beat/gestures3b.js'

function parasol(c,u){
 c.save();c.translate(18,-114);c.rotate(-.22+.039*Math.sin(4*u))
 const a=soft(.92,1.78,u)
 line(c,0,12,0,-149,key,4.8);line(c,1,10,1,-141,ochre,1.82)
 c.translate(0,-139);c.scale(.19+.81*a,1.63-.63*a)
 block(c,'M-113 65 Q-85 15-23 6 L-7 0 L8 0 L24 6 Q90 16 113 65 Q0 86-113 65Z',red,3.6)
 path(c,'M-100 48 Q0 76 101 48 M-89 37 Q0 58 88 37',null,'#f7b874',2)
 for(let j=0;j<=22;j++){
  const x=(j-11)*10,y=76-12*(x/110)**2
  path(c,'M0 4 Q'+(x*.7)+' 23 '+x+' '+y,null,j%2?rust:key,j%2?1.2:1.58)
 }
 oval(c,0,3,12,5,key);oval(c,0,3,6,3,ochre)
 path(c,'M-113 65 Q-2 56 113 65 Q3 88-113 65Z','#883429',key,1.8)
 c.restore()
}
function traveler(c,x,y,k,o,u,style,flip){
 const d=dip(u),r=rng(147)
 c.save();c.translate(x+flip*(u-3)*9*k,y);c.scale(k*flip,k)
 c.lineCap='round';c.lineJoin='round'
 const step=Math.cos(u*TAU+o)
 oval(c,-4,1.7,54,2.8,'#63583d88')
 for(const h of [-1,1])withState(c,()=>{
  let a=step*29*h
  c.translate(h*6,-56)
  line(c,0,0,a,52,key,10.3);line(c,0,0,a,52,washi,6)
  for(let j=0;j<4;j++)line(c,a*(.58+.09*j)-4,30+4*j,a*(.58+.09*j)+3,31+4*j,ink,1.24)
  block(c,'M'+a+' 48 q6 3 18 4 l-2 5 h-22Z',ochre,1.6)
 })
 withState(c,()=>{
  c.translate(0,-70);c.rotate(.046+.115*d);c.translate(0,70)
  const fill=[navy,rust,'#41716b','#73543b'][style]
  block(c,'M-31-47 L-17-91 Q-42-114-22-151 L3-163 L24-151 L42-111 L18-95 L24-43 Q-3-36-31-47Z',fill,2.7)
  path(c,'M-11-150 L12-123 L15-100 M3-101 L-5-64 L10-45 M-18-90L-26-53',null,washi,2)
  for(let j=0;j<12;j++){
   const x=-16+(j%4)*9,y=-84+12*Math.floor(j/4)
   path(c,'M'+x+' '+y+' l3-3 3 3-3 3Z',j%3?ochre:washi)
  }
  block(c,'M-22-96 H17 L18-87 H-22Z',ochre,1.6)
  if(style!==0){
   const cape=block(c,'M-23-150 Q-52-136-62-72 L-40-82 L-43-71 L-8-83 L16-118 L21-144Z','#ba8b4b',2.5)
   c.save();c.clip(cape)
   for(let j=0;j<31;j++){let x=-68+j*3;line(c,x,-68,x+37,-154,j%3?key:'#f4ce81',.67+r()*.93)}
   c.restore()
  }
  c.save();c.translate(9,-148);c.rotate(.07+.4*d)
  block(c,'M-11-24 Q2-35 15-18 L20-11 L16-9 L14 0 L7 3 L0 9 L-15-7Z','#e8c58a',2)
  path(c,'M-17-19 L5-18 L-1-14 L-5-4 L-12-2 L-17-7Z',key)
  line(c,9,-13,13,-13,key,1.5)
  block(c,'M-37-18 Q-21-36 -2-49 Q26-39 46-24 Q13-15 -37-18Z',style===0?ink:ochre,2.49)
  for(let j=0;j<12;j++)line(c,-2,-45,-32+j*6.5,-20-j*.32,style===0?navy:rust,.93)
  path(c,'M-36-18 Q4-17 45-24',null,key,3.3)
  c.restore()
  if(style===0)parasol(c,u)
  path(c,'M-7-136 Q-2-100 17-106 L33-125',null,key,13)
  path(c,'M-7-136 Q-2-100 17-106 L33-125',null,fill,9)
  oval(c,32,-125,6.2,5.3,'#eac692',key,1.4)
  if(style!==0){
   line(c,32,-128,57,-2,key,3.4);line(c,33,-127,58,-4,ochre,1.21)
  }
 })
 c.restore()
}
export function walk(c,u){
 traveler(c,150,614,.4,1,u,3,1)
 traveler(c,90,653,.57,3,u,2,1)
 traveler(c,-22,698,.88,4,u,0,1)
 traveler(c,1084,772,1.04,0,u,1,-1)
 traveler(c,1176,785,.89,1.83,u,2,-1)
}

const r=rng(6142),drops=Array.from({length:3},(_,j)=>Array.from({length:[835,524,266][j]},()=>[r()*2300,r()*1350,31+r()*(35+j*23),r()]))
const cycle=(x,m)=>(x%m+m)%m
export function shower(c,u,front){
 const a=soft(.04,1.89,u)*(1-soft(4.04,5.83,u))
 if(a<.001)return
 for(const j of front?[2]:[0,1]){
  const t=(u+.059*Math.sin(u*4))*[536,792,1044][j]
  c.save();c.lineCap='butt'
  for(let k=0;k<2;k++){
   c.beginPath()
   for(const [x0,y0,h,p] of drops[j]){
    const x=cycle(x0-t*.435,2300)-585,y=cycle(y0+t,1350)-228
    if(p>a*.81+.19||(p<.48)!==!k||x< -500||x>1545||y>1000)continue
    c.moveTo(x,y);c.lineTo(x-.435*h,y+h)
   }
   c.strokeStyle=k?'#fff3ce':'#0d3249';c.globalAlpha*=a*[.37,.49,.34][j]
   c.lineWidth=.65+.22*j;c.stroke();c.globalAlpha=1
  }
  c.restore()
 }
 if(front){
  for(let j=0;j<33;j++){
   const t=cycle(u*2.8+j*.783,1),x=cycle(j*292.35,1777)-383,y=746+cycle(j*37.608,107)
   alpha(c,a*(1-t),()=>oval(c,x,y,2+t*22,1+t*3,null,'#fff2c7',1.31))
  }
 }
}
export function cartouche(c,a){
 alpha(c,a,()=>{
  c.translate(902,74)
  const font='"STKaiti","Kaiti SC","KaiTi",'+Song
  rect(c,-72,-5,109,201,'#142e3f75')
  block(c,'M-73-7H32V193H-73Z',washi,2.4)
  block(c,'M-25-3H28V189H-25Z',red,1.22)
  path(c,'M-20 2H23V184H-20Z',null,'#f8d39b',1.38)
  for(const [i,x] of [...'浮世绘'].entries())text(c,x,1,52+55*i,40,font, '#fff1c4','center',600)
  c.translate(-56,8);c.rotate(Math.PI/2)
  text(c,'Ukiyo-e',0,0,24,Serif,key,'left',600,.62)
  text(c,'1830s',115,0,22,Serif,red,'left',600,.45)
  path(c,'M95-6l4 4 4-4-4-4Z',key)
 })
}
