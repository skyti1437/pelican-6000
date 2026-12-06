import {Bits,mod,rnd,glint} from './pixels.js'
import {rng} from '../../kit/pen.js'

let air,far,harbour,light,sloop
const L=-128,W=508
function cloud(b,x,y,w,h,id){
 const r=rng(id)
 const lobes=[]
 for(let i=0;i<12;i++){
  const t=(i+.2*r())/12,k=(.4+r()*.56)*Math.sin(Math.PI*t)**.72
  lobes.push([rnd(x+(t-.5)*w),rnd(y-k*h*.55),rnd((.06+r()*.08)*w),rnd((.14+k*.73)*h)])
 }
 for(let [u,v,a,d] of lobes)b.oval(u,v,a,d,9)
 for(let [u,v,a,d] of lobes)b.oval(u+2,v+2,a,d-1,7)
 for(let [u,v,a,d] of lobes){
  b.oval(u+4,v+3,a-2,rnd(d*.7),6)
  if(r()>.54)b.oval(u-4,v+1,a-4,rnd(d*.41),7)
 }
 for(let i=0;i<9;i++){
  const a=rnd(w*(.2+.54*r())),u=x+(r()-.5)*w*.45
  b.bar(u-a*.5,y-1-r()*h*.27,a,1+r()*1.5,r()>.72?9:7)
 }
 for(let i=0;i<9;i++){
  const X=x+(r()-.5)*w*1.5,Y=y+r()*h*.18-4
  b.bar(X,Y,6+r()*23,1+r(),7)
 }
}
function clouds(){
 const b=new Bits(632,154,-190,0)
 for(const q of [[-95,82,125,25,12],[-22,117,129,19,71],[48,105,82,12,77],[134,142,117,19,29],[230,122,119,14,53],[327,100,126,39,11],[417,61,126,26,68]])cloud(b,...q)
 return b
}
function band(b,y,h,a,d){
 b.bar(L,y,W,h,d)
 // Two interleaved rows of light dashes soften the edge of each sky band.
 for(let x=L;x<L+W;x++){
  if(mod(x,4)===1)b.dot(x,y-1,d)
  if(mod(x,2)===0)b.dot(x,y,a)
  if(mod(x,4)===3)b.dot(x,y+1,a)
 }
}
function sky(){
 const b=new Bits(W,255,L,-2)
 b.bar(L,-2,W,157,13)
 band(b,29,60,13,12)
 band(b,83,58,12,11)
 band(b,127,25,11,9)
 const r=rng(238)
 for(let j=0;j<90;j++){
  const x=L+r()*W,y=20+r()*119
  if(x>45&&x<190&&y<95)continue
  b.bar(x,y,2+r()**2*26,1,y<56?12:y<84?11:y<128?9:8)
 }
 // The low sun has a stepped corona and a small break at the cloud line.
 b.oval(-5,88,30,30,8)
 b.oval(-5,88,27,27,21)
 b.oval(-5,87,26,26,9)
 b.oval(-7,85,23,23,10)
 for(let i=0;i<5;i++)b.bar(-40+i*5,95+i*4,51+mod(i*19,30),1+i%2,8)
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4
  b.line(-5+Math.cos(a)*33,88+Math.sin(a)*33,-5+Math.cos(a)*36,88+Math.sin(a)*36,9)
 }
 return b
}
function village(){
 const b=new Bits(680,92,-230,76),r=rng(50289)
 for(let j=0;j<3;j++){
  for(let x=-225;x<447;x++){
   const m=Math.sin(x*.057+j*.64)+.46*Math.cos(x*.123+j)+.25*Math.sin(.21*x+j)
   const y=rnd(135+j*5+(j===0?9:6)*m)
   b.bar(x,y,1,157-y,[12,13,15][j])
   if(!j&&r()<.32)b.bar(x,y,1,2,11)
  }
 }
 for(let x=-185;x<425;x+=5+rnd(6*r())){
  const y=149-rnd((.5+.5*Math.cos(x*.071))*11+r()*6),w=4+rnd(r()*6)
  if(x>20&&x<188&&r()<.71)continue
  b.bar(x,y,w,152-y,r()>.53?7:9);b.bar(x+w-3,y,3,152-y,4)
  b.poly([x-1,y,x+2,y-3,x+w-2,y-3,x+w,y],r()>.53?24:27)
  b.dot(x+1,y+2,16);b.dot(x+3,y+2,16)
  if(r()>.63)b.bar(x+w-3,y-5,1,3,3)
 }
 b.bar(-220,150,660,3,15)
 return b
}
function pine(b,x,y,h,k){
 b.bar(x-1,y-h,2,h,2)
 b.poly([x,y-h-9,x-3,y-h*.6,x-1,y-h*.66,x-5,y-3,x+5,y-3,x+2,y-h*.57,x+4,y-h*.57],k)
 b.route([x-1,y-h-5,x-3,y-h*.6,x,y-h*.77,x-2,y-6],30)
}
function tower(){
 const b=new Bits(176,151,-80,-136),r=rng(6642)
 // An uneven basalt shelf, broken foliage and a narrow ramp to the lamp.
 b.poly([-72,1,-59,-4,-51,-3,-46,-8,-41,-7,-31,-15,-14,-20,20,-26,36,-17,66,-11,85,0,71,5,-31,6],2)
 for(let j=0;j<96;j++){
  const x=-62+r()*141,y=-19*Math.max(0,1-Math.abs(x-10)/77)+r()*12
  const w=r()*13+4,h=r()*4+2
  b.poly([x-w*.5,y,x-w*.22,y-h,x+w*.31,y-h,x+w*.54,y,x+w*.39,y+h*.7,x-w*.43,y+h*.7],[3,4,15,16][j%4])
  b.line(x-w*.22,y-h,x+w*.22,y-h,r()>.55?12:13)
  b.line(x+w*.3,y-h,x+w*.5,y,2)
 }
 for(let j=0;j<37;j++){
  const x=-38+r()*91,y=-17+r()*4+(Math.abs(x-7)/6)
  b.oval(x,y,4+r()*5,2+r()*4,j%2?31:17)
  b.oval(x-2,y-2,4,2,j%3?30:20)
 }
 for(const [x,y,h] of [[-28,-13,12],[-22,-17,18],[-16,-17,10],[17,-19,22],[43,-11,24],[50,-12,16],[58,-8,18],[66,-9,10]])pine(b,x,y,h,31)
 b.bar(12,-30,23,15,2);b.bar(15,-30,19,13,9)
 b.poly([9,-29,19,-38,33,-38,39,-29],24)
 b.poly([12,-30,20,-38,30,-38,26,-30],23)
 b.bar(34,-29,3,13,4);b.bar(31,-41,3,6,25)
 for(let x of [18,24,30]){b.bar(x,-26,3,5,3);b.dot(x,-25,21)}
 // A tapered light with fluted courses and broad helices of red paint.
 const H=70
 for(let j=0;j<H;j++){
  const y=-87+j,w=7+Math.floor(j/13)
  b.bar(-w-1,y,2*w+3,1,2)
  for(let x=-w;x<=w;x++){
   const stripe=mod(j+rnd(x*.5)+3,29)<13
   const k=x<=-w+1?0:x<w*.12?1:x<=w*.55?2:x<w?3:4
   b.dot(x,y,(stripe?[7,23,24,25,3]:[10,9,11,12,3])[k])
  }
 }
 for(let j=0;j<3;j++){
  let y=-78+j*19
  b.bar(-3,y,3,5,2);b.bar(-2,y,1,3,21);b.bar(-4,y+5,5,1,4)
 }
 b.bar(-13,-20,27,4,3);b.bar(-14,-17,29,2,2)
 b.bar(-4,-27,7,9,2);b.bar(-3,-26,4,8,25);b.dot(-1,-23,9)
 b.bar(-12,-88,25,3,1)
 b.bar(-11,-86,22,1,12)
 b.bar(-8,-101,17,14,2)
 b.bar(-6,-100,13,11,22);b.bar(-5,-100,6,11,21);b.bar(-4,-100,3,11,9)
 b.bar(-1,-100,1,11,3);b.bar(4,-100,1,11,3)
 b.bar(-10,-103,21,3,1)
 b.poly([-10,-103,0,-113,10,-103],1)
 b.poly([-7,-104,0,-111,7,-104],24)
 b.poly([-7,-104,0,-111,-2,-104],23)
 b.bar(-1,-119,2,8,1);b.dot(-1,-118,21)
 b.bar(-13,-93,27,1,2)
 for(let x=-13;x<=14;x+=4)b.bar(x,-93,1,6,2)
 for(let j=0;j<12;j++)b.bar(-46+j*7,-6+rnd(3*Math.cos(j)),4,1,13)
 return b
}
function boat(){
 const b=new Bits(74,66,-36,-60)
 b.poly([-30,-6,31,-8,22,0,-19,0],2)
 b.bar(-21,-5,45,2,23)
 b.bar(-19,-4,7,1,9);b.bar(3,-4,9,1,9)
 b.bar(-2,-57,2,52,2)
 b.poly([-1,-56,-15,-53,-1,-50],23)
 b.dot(-2,-57,9)
 b.poly([-4,-50,-11,-34,-25,-14,-25,-11,-4,-10],3)
 b.poly([-5,-47,-11,-32,-22,-14,-5,-13],10)
 b.poly([-5,-47,-5,-14,-11,-17,-10,-30],8)
 b.poly([1,-44,14,-31,22,-18,25,-11,1,-10],3)
 b.poly([2,-42,13,-30,21,-17,22,-13,2,-12],9)
 b.poly([3,-41,13,-29,19,-19,3,-23],23)
 b.poly([3,-41,7,-28,8,-23,3,-23],24)
 b.route([-29,-9,-2,-52,28,-9],3)
 b.line(-25,-9,25,-10,1)
 b.bar(-12,-8,10,2,8);b.bar(6,-9,6,3,11)
 return b
}
function wave(b,x,y,t,z){
 const k=mod(t,4)
 b.route([x,y,x+3,y-1,x+6,y-1,x+8,y-2-k%2,x+13,y-2,x+15,y-1,x+19,y-1],z)
 b.bar(x+6+k,y,5,1,z)
}
function water(b,t){
 const r=rng(731)
 b.bar(L,152,W,101,14);b.bar(L,153,W,9,13);b.bar(L,164,W,9,18);b.bar(L,174,W,15,17);b.bar(L,191,W,16,15)
 b.bar(L,207,W,50,16)
 for(let j=0;j<840;j++){
  let y=rnd(152+r()**1.72*101),x=mod(r()*W-t*(.45+r()*1.26),W)+L,w=1+r()*12
  const f=r(),a=y<166?[11,12,14,18]:y<186?[18,13,17,19]:[17,14,18,16]
  b.bar(x,y,w,f<.8?1:2,a[j%4])
 }
 for(let j=0;j<72;j++){
  const y=153+r()*43,x=-5+(r()-.5)*(13+(y-153)*1.03)
  b.bar(x+4*Math.sin(t*.32+j),y,2+r()*7,1,j%3?9:8)
 }
 for(let j=0;j<23;j++){
  const x=mod(j*49.2-t*1.2,W)+L,y=165+mod(j*23,37)
  wave(b,x,y+mod(t+j,4)/3,t+j,j%3?19:11)
 }
}
export function initPort(){
 if(air)return
 air=sky();far=clouds();harbour=village();light=tower();sloop=boat()
}
export function port(b,s){
 const u=s.u,t=rnd(s.actorU*12),dt=t-36
 b.d.set(air.d)
 b.put(far,rnd((3-u)*5),0)
 b.put(harbour,rnd((3-u)*9),0)
 water(b,t)
 const x=rnd((s.freeze?25:284)+(3-u)*17),y=159
 b.put(light,x,y)
 if(mod(t,21)<5)glint(b,x-3,y-96,3,10,21)
 for(let j=0;j<7;j++)wave(b,x-70+18*j-mod(t,13),y+5+mod(j,4),j+t,j%2?11:19)
 const bx=rnd((s.freeze?221:1)+(3-u)*10),by=174+rnd(Math.sin(dt*.45))
 b.put(sloop,bx,by)
 wave(b,bx-36,by+1,t,10);wave(b,bx+7,by+1,t+2,11)
 for(let j=0;j<3;j++){
  const x=rnd(39-j*12-dt*.5),y=69+j*5+rnd(Math.cos(.19*t+j)*2),d=mod(t+3*j,9)<5?2:-1
  b.route([x-4,y-d,x-2,y-d,x,y,x+2,y-d,x+4,y-d],3)
 }
}
