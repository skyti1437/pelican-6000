import {TAU,rng,path,line,dot,oval,rect,alpha,sheet,text,Serif,Song,Sans,withState,grainPaper} from '../../kit/pen.js'
import {scopeCentre as tube} from '../../beat/stage3c.js'
import {soft,smooth,mix} from '../../beat/timeline.js'
import {dial,grip,fault} from '../../beat/oscillator.js'

const dark='#141b19',white='#f2e4b8',cream='#ddcca2',tan='#827459',black='#172421',slate='#394c48'
const mono='"Menlo","Courier New",monospace',plate='"Avenir Next Condensed","DIN Condensed","Helvetica Neue",sans-serif'
export const hub={x:1038,y:457}
function gradient(g,stops){
 for(let i=0;i<stops.length;i++){
  let z=stops[i]
  if(typeof z==='string')g.addColorStop(i/(stops.length-1),z)
  else g.addColorStop(...z)
 }
 return g
}
const vert=(c,y,h,...stops)=>gradient(c.createLinearGradient(0,y,0,y+h),stops)
const brushed=(c,x,y,r,...stops)=>gradient(c.createLinearGradient(x-r*.87,y-r,x+r*.76,y+r),stops)
const radial=(c,x,y,r,...stops)=>gradient(c.createRadialGradient(x,y,0,x,y,r),stops)
function box(c,x,y,w,h,r,color,edge,lw=1){
 c.beginPath();c.roundRect(x,y,w,h,r);if(color){c.fillStyle=color;c.fill()}
 if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke()}
}
function alloy(c,x,y,r){
 return brushed(c,x,y,r,'#938b76','#f8f3d8','#7b8177','#cdcbb7','#66665c','#afa995','#4f5450')
}
function screw(c,x,y,r,turn=0){
 c.save();c.translate(x,y);c.rotate(turn)
 dot(c,.4,1,r+2.2,'#14211cd1');dot(c,0,0,r,alloy(c,0,0,r),'#201f1b',.9)
 line(c,-r*.77,1.4,r*.79,1.4,'#eeeecc',r*.15)
 line(c,-r*.77,0,r*.79,0,'#26251e',r*.26);c.restore()
}
function emblazon(c,label,x,y,size,col=white,space=1){
 text(c,label,x,y+1.27,size,plate,'#0a1411bf','center','600',space)
 text(c,label,x,y,size,plate,col,'center','600',space)
}
function bezel(c){
 const {x,y}=tube
 c.save();c.translate(x,y)
 dot(c,5,11,465,'#10231e86');dot(c,2,5,462,'#172c28')
 dot(c,0,0,462,brushed(c,0,0,462,'#fff9d5','#a6ae9f','#515e55','#111b18','#bebda2','#4b5349'),dark,3)
 dot(c,0,0,455,brushed(c,0,0,455,'#314641','#658175','#414d42','#172c2b','#162420'),white,1.2)
 dot(c,0,0,441,null,'#1b2523',2.3)
 dot(c,0,0,437,null,'#8e907a',1.3)
 dot(c,0,0,427,brushed(c,0,0,428,'#e6e2bc','#434640','#15231f','#96967b','#f7ecc8','#2b3430'),dark,3)
 dot(c,0,0,419,brushed(c,0,0,419,'#080d0d','#313e39','#14211f','#687368'),dark,2)
 dot(c,0,0,408,'#0a1514','#16201b',1.8)
 for(let i=0;i<12;i++){
  const a=i*TAU/12+.26
  const x=449*Math.cos(a),y=449*Math.sin(a)
  screw(c,x,y,6.45,1.66*i)
 }
 for(let i=0;i<120;i++){
  const a=i*TAU/120
  if(i%10<2)continue
  const dr=i%5===0?7:3.5
  line(c,Math.cos(a)*433,Math.sin(a)*433,Math.cos(a)*(433-dr),Math.sin(a)*(433-dr),'#d7d6b691',.96)
 }
 // Curved grey-green glass with a black rim and graticule printed inside.
 dot(c,0,0,400,radial(c,-15,-9,430,'#113933','#082d25','#08231e','#051c19','#020f0e'),'#789281',2)
 c.beginPath();c.arc(0,0,399,0,TAU);c.clip()
 for(let j=-16;j<=16;j++){
  const a=j*67.6
  for(let side of [0,1]){
   c.save();if(side)c.rotate(Math.PI/2)
   const shift=a===0?2.3:a*-.015
   path(c,'M'+a+' -410Q'+(a-shift)+' 0 '+a+' 410',null,j===0?'#99cdb87a':'#7db59f51',j===0?1.55:1.12)
   for(let m=0;m<10;m++){
    const p=a+m*6.76,h=m===0?9:m===5?6:2.9
    line(c,p,-h,p,h,'#94ceb39c',1.03)
   }
   c.restore()
  }
 }
 for(let i=0;i<180;i++){
  const q=i*TAU/180,a=i%5===0?357:365
  line(c,Math.cos(q)*a,Math.sin(q)*a,Math.cos(q)*370,Math.sin(q)*370,'#a5d2aa76',i%5?1:1.5)
  if(i%15===0){
   const x=343*Math.cos(q),y=343*Math.sin(q)
   text(c,String(i*2),x,y+5,14,mono,'#accead82','center')
  }
 }
 for(let y=-400;y<=400;y+=2.87)line(c,-406,y,406,y,'#04191448',.76)
 const sign=gradient(c.createLinearGradient(0,-382,0,180),['#a6dec627','#dbffe715','#7eb49a00'])
 path(c,'M-359-100 C-313-378 49-490 280-226 Q175-267 30-249 Q-196-212-359-100Z',sign)
 path(c,'M-353-144 A382 382 0 0 1-78-371',null,'#ddfff17d',4)
 path(c,'M235 296 A383 383 0 0 1-140 351',null,'#77cec553',2.4)
 c.restore()
}
function dialScale(c,x,y,r,name,marks,range=4.61){
 c.save();c.translate(x,y)
 const large=r>110
 const n=marks.length-1
 for(let j=0;j<=n*5;j++){
  const a=-range*.5+j*range/(n*5)
  c.save();c.rotate(a)
  const big=j%5===0,r0=r-(big?15:6)
  line(c,0,-r0,0,-r,big?'#f0e3bd':'#c3c6ae',big?2.5:1.08)
  if(big){
   c.translate(0,-r-16);c.rotate(-a)
   text(c,String(marks[j/5]),0,5,large?17:14,mono,white,'center')
  }
  c.restore()
 }
 if(name)emblazon(c,name,0,r+23,large?18:15,white,1.38)
 c.restore()
}
function knob(c,x,y,r,a,tag=true){
 c.save();c.translate(x,y);c.scale(r/100,r/100)
 oval(c,5,14,112,106,'#08110f94');dot(c,0,3,104,'#101a18')
 dot(c,0,0,102,alloy(c,0,0,100),'#151b19',2.1);dot(c,0,0,97,'#212825',dark,1.9)
 dot(c,0,0,95,brushed(c,0,0,96,'#616457','#323733','#151817','#0a100f'),'#8b8c7a',1)
 c.rotate(a)
 for(let j=0;j<54;j++){
  c.rotate(TAU/54)
  line(c,0,-95,0,-79,'#050909',6.2)
  line(c,-2.1,-94,-2,-81,j>13&&j<36?'#494f45':'#737568',1.78)
 }
 dot(c,0,0,78,brushed(c,0,0,81,'#767b6c','#202523','#151b19','#323933'),'#0d1310',2.7)
 dot(c,0,0,70,brushed(c,0,0,75,'#151b17','#3d433c','#242924'),'#999481',1.3)
 for(let i=0;i<20;i++)dot(c,0,0,33+i*1.76,null,i%2?'#aeb2981c':'#07090835',1.1)
 path(c,'M-7-92 L7-92 L4-28 L-4-28Z','#f3db9e','#171e1b',1.5)
 dot(c,0,0,30,alloy(c,0,0,30),dark,2.15)
 dot(c,0,0,25,brushed(c,0,0,22,'#cfc7ab','#9a9686','#666f68','#d5ceb5'),'#e0d9bf',1.38)
 for(let j=0;j<15;j++)dot(c,0,0,3+j*1.38,null,j%2?'#3b463e49':'#fffae735',.58)
 c.restore()
}
function jack(c,x,y){
 dot(c,x+2,y+4,26,'#13241fc4')
 dot(c,x,y,24,alloy(c,x,y,25),dark,2.7)
 dot(c,x,y,18,'#17251f','#494b40',1.4)
 dot(c,x,y,12,brushed(c,x,y,15,'#9b6e40','#f8d59b','#754822'),dark,1.4)
 dot(c,x,y,7.5,'#080e0c')
}
function louvers(c,x,y,n,w=117){
 for(let j=0;j<n;j++){
  const h=y+j*17
  box(c,x,h+3,w,9,4.5,'#8b9786')
  box(c,x,h,w,9,4.5,'#111f1e','#283a34',.94)
  line(c,x+6,h+2,x+w-6,h+2,'#030a09',2.1)
 }
}
function panel(c){
 c.translate(500,0)
 rect(c,-500,-10,2000,1020,vert(c,0,1000,'#1a201d','#06100f','#332e25'))
 // Wrinkle finish, metal folds and the inner lip of the portable cabinet.
 box(c,-339,14,1670,973,45,vert(c,16,970,'#aab8a8','#566d68','#435954','#223c39','#202b27'),'#141d18',4)
 box(c,-323,32,1638,936,29,vert(c,20,962,'#738780','#4a615e','#384f4b','#354640'),'#12251e',3)
 box(c,-312,44,1615,910,26,null,'#b4b69c',1.3)
 box(c,-307,48,1606,902,23,null,'#1e332e',2.8)
 const rnd=rng(25279)
 for(let j=0;j<49840;j++){
  let x=-307+rnd()*1604,y=48+rnd()*902
  rect(c,x,y,.3+rnd()*2,.6+rnd()*1.67,j%3?'#1b2a2329':'#dddcc944')
 }
 for(let j=0;j<168;j++){
  let x=-310+rnd()*1596,y=33+rnd()*920
  line(c,x,y,x+3+rnd()**4*49,y-rnd()*4,'#dcc89e58',.62+rnd()*.8)
 }
 for(const x of [-284,1276])for(const y of [72,503,923])screw(c,x,y,9,(x+y)*.15)
 for(const x of [-359,1333]){
  box(c,x,251,24,502,12,brushed(c,x,450,94,'#a79e86','#eee5c3','#a8aa98','#1a2929','#999e85'),dark,3)
 }
 // The two slow controls sit to the left of the tube.
 louvers(c,-277,103,7,156);louvers(c,-277,814,6,157)
 for(const [y,name,a] of [[338,'INTENSITY',.7],[605,'FOCUS',-.38]]){
  dialScale(c,-208,y,76,'',[0,2,4,6,8,10])
  knob(c,-208,y,52,a)
  emblazon(c,name,-208,y+98,16,white,1.23)
 }
 for(const x of [-261,-158])jack(c,x,747)
 bezel(c)
 // Separate service panel to the right of the glass.
 box(c,812,69,446,858,17,vert(c,60,868,'#536b64','#3b534d','#31473f'),'#192e26',3)
 box(c,818,75,434,846,12,null,'#b9b79a9b',1.7)
 box(c,837,91,396,163,8,vert(c,90,173,'#1c2f2d','#101c1c'),'#c4b88f',2)
 box(c,842,96,386,153,5,null,'#8e896a',1)
 for(let x of [853,1217])for(let y of [107,238])screw(c,x,y,4.4,y+x)
 dialScale(c,hub.x,hub.y,143,'PHASE  /  X – Y',['−4','−3','−2','−1','0','+1','+2','+3','+4'])
 for(const [x,n] of [[922,'VOLTS / DIV'],[1149,'TIME / DIV']]){
  dialScale(c,x,733,74,n,[.1,.2,.5,1,2,5])
  knob(c,x,733,53,x<1000?-.73:.36)
 }
 line(c,847,847,1223,847,'#0e221c',2);line(c,847,849,1223,849,'#899881',1.3)
 jack(c,883,883);jack(c,1184,883)
 emblazon(c,'X',929,889,17);emblazon(c,'Y',1137,889,17)
 box(c,965,866,146,34,5,'#222d26','#baae82',1.6)
 text(c,'Nº  06  ·  015',1038,889,15,mono,cream,'center','500',.55)
 for(let side of [-1,1]){
  const x=hub.x-165,y=side<0?578:349
  dot(c,x,y,21,alloy(c,x,y,21),dark,2)
  dot(c,x,y,16,'#2a1b10',dark,2)
  emblazon(c,side<0?'PWR':'SYNC',x,y-34,13,cream,1)
 }
 c.translate(-500,0);grainPaper(c,2000,1000,1.34)
}
let print,large
export function initCase(){
 print??=sheet(2000,1000,1.55,panel)
 large??=sheet(270,270,1.7,g=>knob(g,135,130,108,0))
}
function nameplate(c,x,y){
 c.save();c.translate(x,y)
 text(c,'示波器矢量图',0,-10,43,Song,'#f5e6b8','center','bold',3)
 line(c,-145,8,145,8,'#a88e5f',1.4)
 text(c,'OSCILLOSCOPE',0,41,23,plate,'#e6d7af','center','600',3.1)
 text(c,'1950s',0,66,20,Serif,'#efc87c','center','bold',1.6)
 c.restore()
}
function bulb(c,x,y,col,a){
 dot(c,x,y,14,radial(c,x-4,y-6,22,'#e7c295',col,'#56180c','#240e06'))
 alpha(c,a,()=>{
  dot(c,x,y,49,radial(c,x,y,49,col+'cf',col+'41',col+'00'))
  dot(c,x,y,12,radial(c,x-4,y-5,15,'#fffbe0',col,'#b94a1b'))
  oval(c,x-4,y-5,3.6,2.65,'#fff8de')
 })
}
export function instrument(c,s){
 c.drawImage(print,-500,0,2000,1000)
 const u=s.u,power=soft(0,.18,u)
 alpha(c,.88*(1-power),()=>dot(c,tube.x,tube.y,404,'#101716'))
 const hide=s.freeze?0:soft(.86,1.48,u)*(1-soft(4.49,4.99,u))
 if(s.freeze){
  box(c,86,45,500,154,9,'#0c1d19f2',cream,2);nameplate(c,336,125)
 }else alpha(c,hide,()=>nameplate(c,1035,169))
 bulb(c,873,578,'#ffad43',power)
 bulb(c,873,349,'#fe6a32',Math.max(fault(u),power*.22))
 c.save();c.translate(hub.x,hub.y);c.rotate(dial(u));c.drawImage(large,-135,-130,270,270);c.restore()
 // During the first exposure the projection beam still strikes the unlit lens.
 // The falloff lifts from the wheel as the phosphor replaces the emulsion.
 if(u<.42){
  c.save();const a=1-soft(0,.35,u)
  const g=gradient(c.createLinearGradient(-15,0,488,0),['#e8ddbd','#ddd0b6ef','#baac937d','#c2ba9c00'])
  alpha(c,a,()=>rect(c,-485,0,975,1000,g))
  c.restore()
 }
 const gate=soft(.17,1.03,u)*(1-soft(4.74,5.68,u))
 alpha(c,gate*.74,()=>{
  c.save();c.translate(tube.x,tube.y);c.beginPath();c.arc(0,0,tube.r,0,TAU);c.clip()
  const q=(u*1.6%1)*1000-490
  const g=vert(c,q-81,86,'#6cf2b100','#45ffa011','#b4ffcc19','#b2ffdc00')
  rect(c,-405,q-81,810,86,g)
  c.restore()
 })
}
