// 02 · The model in the atelier. Painted with original paths on a lime ground.
import {sheet,rng,withState,alpha,line,path,rect,dot,oval,text,Serif,Song,TAU} from '../kit/pen.js'
import {ink,blue,sea,aqua,leaf,gold,sun,clay,brick,white,ivory,at,ring,rosette,lotus,sign} from './egypt/motif.js'
import {artists,touch} from './egypt/artists.js'
import {rider} from './egypt/rider.js'
let plaster,wear,inscriptions
const dark='#52301e',chalk='#f6dfab'
function band(c,y,h){
 rect(c,-500,y,2000,h,ink);rect(c,-500,y+2,2000,h-4,ivory)
 for(let i=-12;i<35;i++){
  let x=i*44
  rect(c,x,y+2,35,h-4,[clay,blue,gold,sea][(i+12)%4])
  for(let k=0;k<3;k++)line(c,x+35+k*4.4,y,x+35+k*4.4,y+h,ink,1.65)
 }
}
function rails(c){
 rect(c,-500,-70,2000,169,blue)
 band(c,2,18)
 rect(c,-500,20,2000,59,sea)
 for(let i=-6;i<16;i++){
  let x=i*100
  lotus(c,x,23,.69,Math.PI,blue)
  rosette(c,x+50,48,21.5,ivory,10)
  for(let s of [-1,1]){
   path(c,'M'+(x+s*24)+' 22 l'+(s*9)+' 24 l'+(s*6)+' -24Z',gold,ink,1.6)
  }
 }
 band(c,78,18)
 for(let [y,h,z] of [[96,5,clay],[101,2,ink],[805,4,ink],[809,8,clay],[817,3,ink],[838,6,blue],[844,4,ink],[982,30,blue],[1012,60,clay]])rect(c,-500,y,2000,h,z)
 band(c,820,18);band(c,964,18)
}
function water(c){
 rect(c,-500,848,2000,130,'#78b3aa')
 for(let y=856;y<965;y+=12){
  let p=new Path2D()
  for(let x=-512;x<1536;x+=22){
   p.lineTo(x,y);p.lineTo(x+11,y-4)
  }
  path(c,p,null,'#164e66b5',1.7)
 }
 for(let j=-2;j<6;j++){
  const x=300*j+106
  for(let i=-1;i<=1;i++){
   const h=891+18*Math.abs(i)
   path(c,'M'+x+' 966 q'+(i*23)+' -19 '+(i*41)+' '+(h-966),null,ink,5.6)
   path(c,'M'+x+' 966 q'+(i*23)+' -19 '+(i*41)+' '+(h-966),null,leaf,3.4)
   lotus(c,x+i*41,h,i===0?.55:.42,i*.55,i===0?blue:clay)
  }
  at(c,x+147,907+3*Math.sin(j*2),j%2?.91:1,-.04*Math.cos(j*3),g=>{
   path(g,'M-47 -11 Q-31 -39 9 -31 L30 -19 L15 -15 L20 -1 Q-10 22 -33 23 L-10 33 L17 20 L23 15 L52 28 L48 7 L57 -12 L32 -4 Q-3 -34 -47 -11Z',gold,ink,2)
   path(g,'M-59 1 Q-29 -32 5 -14 Q18 -8 33 0 L56 -13 L48 8 L55 23 L30 12 Q-20 35 -59 1Z',j%2?'#f8c459':ivory,ink,2.4)
   path(g,'M-35 -11 Q-18 5 -34 16 M-58 3 L-45 5',null,ink,2)
   dot(g,-40,-3,4,blue,ink,1.4)
   for(let k=0;k<5;k++)path(g,'M'+(-21+k*9)+' '+(-14+k*2)+' q-11 16 3 '+(31-3*k),null,k%2?clay:blue,3)
   path(g,'M-18 2 L2 13 L-8 0Z',gold,ink,1.4)
  })
 }
}
function papyri(c,x,y,z,dir){
 at(c,x,y,z*dir,0,g=>{
  for(let i=-2;i<=2;i++){
   let a=i*44,b=-(345-i*i*32)+(i===1?-25:0)
   let stem='M'+(i*9)+' 0 Q'+(a*.21)+' '+(b*.58)+' '+a+' '+b
   path(g,stem,null,ink,8);path(g,stem,null,i%2?leaf:sea,5.1)
   if(i%2)lotus(g,a,b,.73,i*.25,blue)
   else at(g,a,b,1,i*.22,h=>{
    path(h,'M-4 3 Q-16 -22 -49 -40 Q-19 -62 0 -60 Q26 -60 49 -40 Q23 -27 5 3Z',leaf,ink,2.2)
    for(let k=-4;k<=4;k++)line(h,0,-2,10*k,-51+Math.abs(k)*2.5,k%2?sun:sea,2.3)
    path(h,'M-47 -40 Q0 -66 47 -40 M-26 -24 Q0 -38 26 -24',null,ink,1.6)
    path(h,'M-22 -17 Q0 -7 22 -17 L4 6 H-4Z',sea,ink,1.8)
    rect(h,-9,3,18,6,gold)
   })
   path(g,'M0 0 Q'+(i*28)+' -49 '+(i*42)+' -155 Q'+(i*37)+' -69 '+(i*9)+' 0Z',leaf,ink,1.6)
  }
  path(g,'M-53 -3 Q-24 -16 53 -3Z',blue,ink,2)
 },z)
}
function pottery(c,x,y,size){
 at(c,x,y,size,0,g=>{
  for(let s of [-1,1])path(g,'M'+(s*19)+' -95 q'+(s*44)+' -26 '+(s*10)+' 36',null,ink,6.5)
  path(g,'M-19 -113 H19 Q7 -98 25 -87 Q51 -62 15 -12 L24 -3 H-24 L-15 -12 Q-48 -58 -26 -87 Q-12 -102 -19 -113Z',ivory,ink,2.5)
  for(let [y,r,col] of [[-109,19,blue],[-95,17,clay],[-86,25,sea],[-79,30,blue],[-36,26,clay],[-22,18,sea],[-8,18,gold]])line(g,-r,y,r,y,col,5.5)
  for(let j=-2;j<=2;j++)path(g,'M'+(j*11)+' -41 l-5 -31 l10 0Z',j%2?sea:gold,ink,1.6)
 })
}
function offerings(c,x,y,s){
 at(c,x,y,s,0,g=>{
  path(g,'M-61 0 H57 L28 -12 L16 -135 H64 V-148 H-65 V-135 H-18 L-28 -12Z',gold,ink,2.8)
  rect(g,-63,-144,126,7,blue)
  for(let j=0;j<4;j++)line(g,-16,-121+j*7,16,-121+j*7,j%2?sea:brick,4)
  path(g,'M-12 -95 H11 L0 -34Z',blue,ink,2)
  for(let i=0;i<5;i++)oval(g,-46+i*9,-166-(i%2)*7,11,23,gold,ink,1.8,-.26)
  for(let j=0;j<4;j++)for(let i=0;i<=j;i++){
   let x=26+(i-j/2)*15,y=-202+j*14
   dot(g,x,y,9,clay,ink,1.85);line(g,x,y-8,x+3,y-13,leaf,2.2)
  }
  path(g,'M-65 -159 Q0 -150 65 -159 L53 -147 H-53Z',ivory,ink,2.2)
  line(g,-55,-153,55,-153,sea,3)
 })
}
function wingDisk(c,x,y){
 at(c,x,y,.93,0,g=>{
  for(let dir of [-1,1])at(g,0,0,dir,0,h=>{
   path(h,'M15 -8 Q65 -36 145 -32 L135 -19 Q110 10 39 25 L15 10Z',blue,ink,2.45)
   for(let j=0;j<11;j++){
    const x=29+9.8*j
    path(h,'M'+x+' '+(-7-j*1.9)+' l17 0 l'+(-8-j*.9)+' '+(26-j*1.14)+' l-11 2Z',j%2?sea:ivory,ink,1.45)
   }
   path(h,'M14 -9 Q72 -40 145 -32 Q110 -26 31 5Z',clay,ink,1.85)
   path(h,'M21 -9 Q73 -34 135 -32',null,gold,3.65)
  },1)
  dot(g,0,0,25,gold,ink,2.1);dot(g,0,0,21,clay,ink,1.8)
  path(g,'M-21 0 Q-42 19 -13 25 Q-15 9 -24 11 M21 0 Q42 19 13 25 Q15 9 24 11',sun,ink,1.6)
 })
}
function writing(c){
 // A scarlet title register on the left balances the horizontal cartouche.
 rect(c,27,126,7,106,clay);rect(c,38,126,3,106,blue)
 text(c,'埃及壁画',56,172,54,Song,ink,'left','700',5)
 text(c,'Egyptian Wall Painting',56,206,27,Serif,blue,'left','italic',.25)
 text(c,'约公元前 1300 年',57,238,24,Song,dark,'left','600',1.4)
 wingDisk(c,451,178)
 sign(c,4,451,229,.53)
 ring(c,605,135,358,98,48,gold,ink,3)
 ring(c,613,143,342,82,41,ivory,ink,2.2)
 line(c,964,134,964,234,ink,9);line(c,964,136,964,232,gold,4.75)
 for(let j=0;j<4;j++)sign(c,j,644+42*j,184,.61)
 line(c,794,155,794,213,brick,1.8)
 text(c,'鹈鹕测试',869,196.5,34,Song,ink,'center','700',1.15)
 for(let j=0;j<2;j++){
  let x=j?1259:-244
  for(let i=-1;i<=1;i++){
   line(c,x+i*74-37,117,x+i*74-37,353,'#763818',2.4)
   for(let k=0;k<4;k++)sign(c,(j*5+5*i+2*k+14+(k===3?2:0))%9,x+i*74,151+k*56,.83)
  }
  line(c,x+111,117,x+111,353,'#763818',2.4)
  line(c,x-111,117,x+111,117,brick,2);line(c,x-111,353,x+111,353,brick,2)
 }
}
function surface(c){
 c.translate(500,70)
 const r=rng(2101)
 rect(c,-500,-70,2000,1140,chalk)
 // Fine red squares used to enlarge a wall drawing, including discarded reference ticks.
 for(let i=-11;i<32;i++){
  let x=17+i*47
  line(c,x,95,x+r()*1.7,818,'#b139222f',1.1)
  if(i%2===0)line(c,x-1,796,x+1,808,brick,1.9)
 }
 for(let j=0;j<16;j++){
  let y=805-j*47
  line(c,-500,y+r()*1.1,1500,y,'#b939242e',1.12)
 }
 alpha(c,.22,()=>{
  for(let [x,y,d] of [[238,336,1],[754,336,-1],[237,617,1],[756,617,-1]]){
   path(c,'M'+x+' '+y+' h'+(21*d)+' m'+(-21*d)+' -10 v20',null,brick,1.45)
  }
  path(c,'M192 624 Q242 499 354 469 Q389 423 415 386 M525 319 Q630 324 748 368 M220 696 A111 111 0 0 1 444 699',null,brick,1.55)
 })
 rails(c);water(c)
 papyri(c,-293,804,1.075,1);papyri(c,1322,804,1.08,-1)
 offerings(c,-158,803,.95);pottery(c,-235,803,1.21);pottery(c,1244,802,1.13)
 offerings(c,1322,802,.86)
 // A separate reading mat for the seated draftsman.
 path(c,'M822 802 L844 791 H1197 L1217 802Z',gold,ink,2.3)
 for(let j=0;j<42;j++)line(c,849+j*8.3,793,842+j*8.3,800,j%3===0?blue:brick,1.8)
}
function patina(c){
 const W=2000,H=1140,r=rng(13308)
 const data=c.createImageData(W,H)
 const field=n=>{
  let w=Math.ceil(W/n)+2,h=Math.ceil(H/n)+2,a=new Float32Array(w*h)
  for(let i=0;i<a.length;i++)a[i]=r()-.5
  return (x,y)=>{
   let j=x/n,k=y/n,b=j|0,d=k|0,m=j-b,f=k-d,i=b+d*w
   return (a[i]+(a[i+1]-a[i])*m)*(1-f)+(a[i+w]+(a[i+w+1]-a[i+w])*m)*f
  }
 }
 const big=field(109),mid=field(31),fine=field(8),dust=field(2)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const j=(y*W+x)*4,v=big(x,y)*.85+mid(x,y)*.43+fine(x,y)*.29+dust(x,y)*.25+(r()-.5)*.51
  const bright=v>-.035
  data.data[j]=bright?255:100;data.data[j+1]=bright?240:59;data.data[j+2]=bright?193:32
  data.data[j+3]=Math.min(84,Math.abs(v)*(bright?111:89))
 }
 c.putImageData(data,0,0)
 for(let i=0;i<22400;i++){
  let x=r()*W,y=r()*H,z=.25+r()**5*2.3
  oval(c,x,y,z,.38+z*.26,r()<.75?'#fff0c584':'#7a472337',null,0,r()*2)
 }
 for(let j=0;j<79;j++){
  let x=r()*W,y=r()*H,z=2+r()**3*14
  if(x>530&&x<1470&&y<885&&y>186)z*=.4
  for(let k=0;k<45;k++){
   let a=r()*TAU,h=r()**2*z
   oval(c,x+Math.cos(a)*h*1.7,y+Math.sin(a)*h,.56+r()**5*z*.4,.48+r()**2*z*.13,k%3?'#e8c58db3':'#ffeab5cd',null,0,a)
  }
 }
 function fracture(x,y,a,n,level){
  for(let k=0;k<n;k++){
   a+=r()*.88-.44
   let d=4+r()*10,X=x+d*Math.cos(a),Y=y+d*Math.sin(a)
   line(c,x,y,X,Y,'#71432b58',.54+.38*level)
   line(c,x,y+1.3,X,Y+1.3,'#fff6d58c',.83)
   if(level>0&&r()<.12)fracture(X,Y,a-.9-r()*.4,4+r()*6,level-1)
   x=X;y=Y
  }
 }
 for(let i=0;i<27;i++){
  const y=i%2?0:H
  fracture(W*r(),y,(i%2?1:-1)*1.46+(r()-.5)*1.5,10+r()*28,2)
 }
 for(let i=0;i<11;i++)fracture(i%2?r()*580:W-r()*580,H*r(),r()*TAU,8+r()*26,1)
}
export function init(){
 if(plaster)return
 plaster=sheet(2000,1140,1.18,surface)
 inscriptions=sheet(1900,276,1.28,g=>{g.translate(450,-98);writing(g)})
 wear=sheet(2000,1140,1,patina)
}
export function paint(c,s){
 init();c.drawImage(plaster,-500,-70,2000,1140)
 alpha(c,s.title??1,()=>c.drawImage(inscriptions,-450,98,1900,276))
 artists(c,s)
}
export function actor(c,p,s){rider(c,p,s)}
export function overlay(c,s){touch(c,s);c.drawImage(wear,-500,-70)}
