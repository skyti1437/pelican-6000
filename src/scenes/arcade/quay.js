import {Bits,mod,rnd} from './pixels.js'
import {rng} from '../../kit/pen.js'
const bricks=[]
export function initQuay(){
 if(bricks.length)return
 const r=rng(65)
 for(let i=0;i<12;i++){
  const b=new Bits(28,11),v=[27,27,26,27,28,27,26,27,27,27,28,27][i]
  b.bar(0,0,28,11,25);b.bar(1,1,26,9,26)
  b.bar(1,1,25,8,v);b.bar(1,1,25,1,28);b.bar(1,1,1,8,28)
  b.bar(24,4,2,5,26);b.dot(1,1,25);b.bar(2,0,21,1,29)
  for(let k=0;k<9;k++)b.bar(rnd(2+r()*20),rnd(2+r()*6),1+rnd(r()*2),1,r()>.36?26:28)
  if(i%3===0)b.route([14,1,12,3,13,4,10,8],26)
  if(i%4===0)b.route([22,8,19,8,19,7,15,7],25)
  bricks.push(b)
 }
}
function buoy(b,x,y){
 b.bar(x-4,y-8,9,9,1);b.bar(x-5,y-10,11,4,1)
 b.bar(x-4,y-9,9,2,15);b.bar(x-4,y-9,6,1,11)
 b.bar(x-3,y-6,6,6,3);b.bar(x-3,y-6,2,6,12)
 b.bar(x-3,y-4,7,2,22);b.bar(x-3,y-4,3,1,9)
}
function fringe(b,x,y,k){
 for(let j=-7;j<8;j++){
  const h=mod(j*7+j*j+k,6)+1
  b.line(x+j,y,x+j+(j>0?2:-1),y-h,31,2)
  b.line(x+j,y,x+j+(j>0?2:-1),y-h,30)
  if(j%3)b.dot(x+j+(j>0?2:-1),y-h,20)
 }
}
function spray(b,x,y,n){
 for(let i=0;i<8;i++){
  const f=mod(n+13*i,19)/19
  const X=x+i*4+rnd((i%2?1:-1)*6*f),Y=y+7-rnd((12+4*(i%3))*Math.sin(f*Math.PI))
  b.oval(X,Y,i%2?1:0,i%3?1:2,i%2?11:10)
  if(i%2)b.dot(X-1,Y-2,19)
 }
}
export function road(b,s,left,right){
 const L=rnd(left/4),R=L+rnd((right-left)/4),n=rnd(s.actorU*12)
 const lo=b.x,hi=b.x+b.w
 // Lay each course from the same breakwater coordinate as the hole. There
 // is no sub-tick between the broken edge and either contact patch.
 for(let x=L-28*Math.ceil((L-lo+28)/28),i=0;x<hi+28;x+=28,i++){
  for(let j=0;j<4;j++){
   const v=x-14*(j%2),k=mod(rnd((x-L)/28)*5+7*j,12)
   if(v>=R||v+28<=L)b.put(bricks[k],v,210+11*j)
   else if(v<L||v+28>R)for(let a=0;a<28;a++)if(v+a<L||v+a>=R)
    for(let y=0;y<11;y++)b.dot(v+a,210+11*j+y,bricks[k].get(a,y))
  }
 }
 for(let x=lo;x<hi;x++){
  if(x>=L&&x<R)continue
  const q=mod(x-L,21)
  b.bar(x,201,1,10,1);b.bar(x,202,1,6,q===20?25:27)
  b.bar(x,202,1,3,q===20?26:8);b.dot(x,202,q===20?25:9)
  b.bar(x,205,1,2,q===20?25:28)
  b.bar(x,208,1,2,25)
  if(!mod(q,7))b.dot(x,204,27)
  if(mod(x-L,83)<17)b.bar(x,230+mod(x-L,3),1,3,26)
 }
 for(let x=L-89-123*Math.ceil((L-lo)/123);x<hi+14;x+=123){
  if(x>L-55&&x<R+43)continue
  buoy(b,x,201);fringe(b,x-13,200,x-L);fringe(b,x+10,200,x-L+7)
 }
 for(let [x,d] of [[L-1,-1],[R,1]]){
  b.bar(x,202,1,48,1)
  b.bar(x+d,211,1,39,d>0?28:25)
  for(let j=0;j<4;j++)b.bar(x+Math.min(-1,d*3),211+11*j,4,1,25)
  for(let j=0;j<3;j++){
   const X=x+(6+j*6)*d
   b.route([X,213,X-3*d,216,X,219],25,2)
   b.route([X,213,X-3*d,216,X,219],21)
  }
 }
 if(R>lo&&L<hi){
  for(let x=L;x<R;x++){
   const y=rain(x-L,n)
   b.bar(x,y,1,256-y,17);b.bar(x,y+5,1,7,18);b.bar(x,y-1,1,2,11)
   if(mod(x+n,7)<3)b.bar(x,y,1,3,10)
  }
  spray(b,L+5,221,n)
 }
 // The last course takes on the neighbouring window's bevel at the binding.
 if(n>59){
  const A=Math.max(0,250-rnd((n-59)*10))
  for(let x=A;x<=250;x++){
   const y=201,h=Math.min(10,Math.floor((x-A)/2))
   if(h<1)continue
   b.bar(x,y,1,h,12);b.bar(x,y,1,1,10);b.bar(x,y+h-1,1,1,3)
   if(h>4)b.bar(x,y+1,1,3,11)
   if(h>8&&mod(x,9)<2)b.bar(x,y+5,1,2,13)
  }
 }
}
const rain=(x,n)=>rnd(225+2*Math.cos(.4*x+.8*n)+1.5*Math.sin(.69*x-.4*n))
export function wake(b,s){
 const v=s.actorU,t=rnd(v*12),x=rnd(s.x/4)
 if(t===30||t===31||t===42||t===43){
  for(let i=0;i<7;i++){
   const d=mod(16*i+7*t,21)
   b.oval(x-42-d,199-mod(i*5,9),1+i%3,1,i%2?9:8)
  }
 }
 if(t>=30&&t<42)return
 for(let a of [x-37,x+42]){
  b.bar(a-10,201,21,1,1)
  b.bar(a-7,202,15,1,26)
  b.bar(a-4,203,8,1,27)
 }
 for(let j=0;j<3;j++)b.bar(x-66-mod(t*5+j*9,17),199-j*2,5+j*2,1,j===0?9:11)
}
