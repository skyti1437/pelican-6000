import {rng,path,alpha,dot,oval,rect,line,TAU,withState,Song,Serif,text} from '../../kit/pen.js'
import {wash,nib,silkOn,stamp,rough,shrub} from '../../kit/ink.js'
import {bridgeY} from '../../beat/stage3.js'
import {ink,timber,silk,pale,dark,red,teal,poly,at,willow} from './quay.js'
const y=bridgeY,ochre='#a47046',shine='#e4b670',black='#392a1f'
function beam(c,a,b,w,col=ochre){
 line(c,...a,...b,black,w+2.1);line(c,...a,...b,col,w)
 line(c,a[0],a[1]-w*.28,b[0],b[1]-w*.28,shine,Math.max(.64,w*.105))
 line(c,a[0],a[1]+w*.26,b[0],b[1]+w*.26,'#6d402b',Math.max(.6,w*.19))
}
function join(c,a,r){
 const [x,y]=a;rect(c,x-r,y-r,2*r,2*r,ink);rect(c,x-r+1.6,y-r+1.4,2*r-3.2,2*r-3,'#cc9357')
 line(c,x-r+2,y-r+2,x+r-1,y-r+2,'#f6d896',1.1);dot(c,x,y,r/3.3,black)
}
function ledge(c,x0,x1,fn,dy,col,w=1){
 const a=[],b=[]
 for(let i=x0;i<x1+1;i+=5){a.push([i,fn(i)]);b.unshift([i,fn(i)+dy])}
 poly(c,a.concat(b),col,ink,w)
}
function supports(c){
 const r=rng(13286)
 for(let dir of [1,-1])at(c,dir===1?0:1000,0,1,()=>{
  poly(c,[[-540,792],[138,780],[216,937],[162,972],[-525,1100]],'#967750')
  for(let l=0;l<6;l++){
   const yy=811+l*24
   for(let q=0;q<14;q++){
    const x=199-q*55+8*l-42-(l%2)*23
    poly(c,[[x,yy],[x-53,yy-.4],[x-53,yy+23],[x+4,yy+24]],['#998365','#ac966d','#bfa47a','#88775f'][Math.floor(4*r())],ink,1.5)
    for(let j=0;j<14;j++)line(c,x-53+r()*39,yy+21-r()*8,x-48+r()*42,yy+20-r()*6,'#63573e61',.56)
    line(c,x-52,yy+2,x,yy+2,'#ebcd94',1.07)
   }
  }
  for(let j=0;j<14;j++){
   const a=214-j*55,b=948+r()*16
   for(let n=0;n<13;n++)line(c,a+r()*94,b+r()*38,a-6+r()*90,b+3+r()*37,'#4e5c4d44',.9)
   if(j%4===0)shrub(c,a-31,b-15,39+31*r(),r)
  }
  for(let j=0;j<6;j++){
   const x=165+j*12
   beam(c,[x,954-j*2],[x-5,818-j*6],9,'#7b5038')
  }
  for(let j=0;j<3;j++)beam(c,[149,860+j*35],[231,863+j*31],9,timber)
  beam(c,[151,928],[234,845],10)
  for(let j=0;j<5;j++)shrub(c,-377+110*j,952+r()*19,53+r()*57,r)
  willow(c,-248,945,1.13,3542+dir)
 },dir)
}
function arch(c){
 const node=(j,k=0)=>{
  const u=(j-8)/8,x=500+u*380
  return [x,y(x)+40+k*26+74*u**4]
 }
 // A second line of ribs sits behind the light-facing ribs, towards the water.
 for(let layer=0;layer<2;layer++)withState(c,()=>{
  if(!layer)c.translate(-32,-20)
  const timberline=(a,b,w=12,col)=>beam(c,a,b,w,layer?(col||ochre):'#644935')
  for(let i=0;i<16;i++){
   const a=node(i,0),b=node(i+1,2)
   poly(c,[a,node(i+1,0),b,node(i,2)],'#725033')
   timberline([a[0],y(a[0])+18],node(i,2.1),10,'#915433')
   if(layer)timberline([a[0]-32,a[1]+36],node(i,2.18),10,'#98613f')
  }
  for(let k of [2.14,.3]){
   for(let l=0;l<16;l+=2){
    const a=node(l,k),b=node(l+2,k)
    timberline(a,b,13,k>1?'#a8693d':'#b08351')
   }
  }
  for(let i=0;i<16;i++){
   const tl=node(i,.36),tr=node(i+1,.35),bl=node(i,2.02),br=node(i+1,2.02)
   timberline(tl,br,8.2,'#9e6a43');timberline(bl,tr,8.7,'#c0854e')
   for(let p of [tl,bl])join(c,p,5.6)
   join(c,[(tl[0]+br[0])/2,(tl[1]+br[1])/2],3.8)
  }
 })
 for(let j=0;j<=26;j++){
  const x=107+30*j,a=y(x)
  beam(c,[x-18,a+23],[x+5,a+39],10);join(c,[x+5,a+39],6.7)
 }
}
function rail(c,off,h,dist){
 for(let j=0;j<2;j++){
  for(let i=0;i<dist;i++){
   let x=91+818*i/dist,x1=91+818*(i+1)/dist
   let d=off-(j===0?h:h*.45)
   beam(c,[x,y(x)+d],[x1,y(x1)+d],j===0?4:2.7,j===0?'#975139':'#b7804c')
  }
 }
 for(let i=0;i<=dist;i++){
  let x=91+818*i/dist,yy=y(x)+off
  rect(c,x-3.4,yy-h-5,6.8,h+6,ink)
  rect(c,x-2,yy-h-5,4,h+4,'#bf814e')
  rect(c,x-4.6,yy-h-8,9.2,3.5,ink)
  dot(c,x,yy-h-9,3.3,pale,ink,1.3)
 }
}
export function bridge(c){
 const r=rng(3521)
 wash(c,508,951,469,136,'#566256',.29)
 supports(c);arch(c)
 ledge(c,-510,1510,x=>y(x)+23,12,'#8f5939',2)
 ledge(c,-510,1510,x=>y(x)-38,65,'#dec18c',1.24)
 rail(c,-34,42,24)
 for(let x=-500;x<1500;x+=18){
  const a=y(x)
  line(c,x-26,a-35,x+10,a+26,'#745238bf',1.03)
  line(c,x-25,a-35,x+11,a+26,'#f0d5a178',1)
  for(let j=0;j<12;j++){
   const d=r()*42-33,x0=x+d*.55+r()*12
   line(c,x0,a+d,x0+2+r()*6,a+d+5+r()*4,r()>.5?'#9d724674':'#fcedc794',.73)
  }
 }
 ledge(c,-505,1505,x=>y(x)+25,6,'#af6e40')
 for(let i=111;i<897;i+=25){
  const h=y(i)+34
  join(c,[i,h],4.65)
 }
 // The near parapet is low enough to see both tyres touch the planks.
 rail(c,54,25,19)
 for(let x=-452;x<1480;x+=21){
  if(x>82&&x<916)continue
  beam(c,[x,849],[x+1,795],4)
  for(let i of [0,1])beam(c,[x,803+15*i],[x+21,803+15*i],3)
 }
 for(let dir of [1])at(c,-22,0,1,()=>{
  for(let x of [-75,40]){beam(c,[x,793],[x-3,583],8,timber);join(c,[x,630],6)}
  poly(c,[[-126,637],[-93,574],[20,577],[71,635],[32,654],[-94,653]],'#ac7651')
  for(let j=0;j<11;j++){
   let d=-92+j*10
   poly(c,[[d,575],[d+12,576],[d+7+(j-5)*7,645],[d+(j-5)*7-9,646]],j%2?'#bd844d':'#d9ab6c',ink,.9)
   line(c,d+3,581,d+1+(j-5)*7,641,'#efc888',1.1)
  }
  for(let j=0;j<12;j++){
   let d=-131+j*15
   path(c,'M'+d+' 643h15v9 q-7 7 -15 0Z',j%2?red:'#f5d89a',ink,1)
  }
  rect(c,-93,733,138,11,timber)
  for(let j=0;j<5;j++){
   let x=-79+26*j
   poly(c,[[x-14,717],[x+14,717],[x+9,734],[x-10,734]],'#ae8140')
   for(let n=0;n<9;n++)dot(c,x+21*r()-11,716-r()*10,3.5,j%2?'#ce6a32':'#d8a13e',ink,.6)
  }
  for(let x of [-86,36])beam(c,[x,738],[x+2,793],6.2)
 },dir)
 silkOn(c,-500,575,2000,453,.28)
}
export function shopSign(c,x,word,t,side,col){
 at(c,x,796,1,()=>{
  beam(c,[0,0],[-3,-304],5.4,timber);beam(c,[-11,-294],[64,-294],3.6,timber)
  line(c,-3,-266,35,-294,ink,1.55)
  line(c,6,-295,6,-284,ink,1.2);line(c,53,-295,53,-284,ink,1.2)
  const k=Math.sin(t*3.6+side)*.035
  c.translate(27,-284);c.rotate(k)
  path(c,'M-23 0 H23 V108 L0 97 L-23 110Z',col,ink,2.3)
  path(c,'M-19 5H19V100L0 91L-19 101Z',null,'#efd4a1',1.2)
  c.scale(side,1)
  for(let j=0;j<word.length;j++)text(c,word[j],0,38+35*j,27,'"Kaiti SC",'+Song,silk,'center','600')
 },side)
}
