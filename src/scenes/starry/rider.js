import {rng,sheet,withState,path,dot,oval,line,TAU,alpha} from '../../kit/pen.js'
import {mix,smooth} from '../../beat/timeline.js'
import {wheel,axles,bb} from '../../rig/pose.js'
import {dark,ultra,cobalt,blue,lake,corn,slate,ice,moon,lemon,orange,flame,umber,milk,chalk,night,
 take,dab,drag,arcPaint,field,oilPath,ribbon,fleck} from './oil.js'
import {spark} from './sky.js'
let rim,frame,head,body,arm,bones,feet,ring,iris
const gold=[moon,orange,lemon,'#e79b28',milk],sun=[lemon,moon,milk,chalk],
 shadows=['#103866','#164476','#285a80','#437e92','#6f979e','#69a7b4'],
 feathers=[ice,'#b8d0be','#c7d0bd','#c7d9bd','#d8d6a0',slate,'#d0e4c8'],
 gleam=[chalk,milk,'#e5e7c8','#ffe68d',ice,'#f7edb7'],
 rust=[flame,'#b74723','#c0541c','#803c29','#ef8424']
function slab(box,scale,draw){
 const [x,y,w,h]=box
 const el=sheet(w,h,scale,g=>{g.translate(-x,-y);draw(g)})
 return c=>c.drawImage(el,x,y,w,h)
}
function wheelFace(c){
 const r=rng(937)
 for(let i=0;i<16;i++){
  const a=i*TAU/16
  const x=85*Math.cos(a),y=85*Math.sin(a)
  line(c,0,0,x,y,night,3.8)
  drag(c,r,0,0,x,y,i%4?2.1:3.7,take(r,[moon,ice,milk,blue,lemon]))
  for(let j=0;j<4;j++)dab(c,r,x*(.21+j*.19),y*(.21+j*.19),a,14,2.25,take(r,[blue,milk,slate,'#edbd55']))
 }
 dot(c,0,0,89,null,night,14)
 for(let [R,w,cols] of [[92.3,4.7,[lake,cobalt,blue,slate]],[87,8,[blue,cobalt,ultra,ice]],[84,5.6,gold],[81.7,2.8,sun]]){
  arcPaint(c,r,0,0,R,0,TAU,w,cols,.8)
 }
 for(let j=0;j<13;j++){
  let a=j*TAU/13
  arcPaint(c,r,0,0,90,a,a+.14,4.2,j%3?sun:[ice,milk],.48)
 }
 // Orbiting studs and paint curls echo the two larger eddies above.
 for(let j=0;j<2;j++){
  let point=t=>{let a=TAU*t+j*Math.PI,z=4+34*t;return [z*Math.cos(a),z*Math.sin(a)]}
  ribbon(c,r,point,71,3,j?gold:[blue,slate,ice],10,3.7)
 }
 dot(c,0,0,9,moon,night,3)
 fleck(c,r,0,0,5.35)
}
function frameFace(c){
 const r=rng(8453)
 function metal(d,points,col){
  path(c,d,null,night,14.5);path(c,d,null,col[0],8)
  for(let i=1;i<points.length;i++){
   let [x,y]=points[i-1],[X,Y]=points[i],a=Math.atan2(Y-y,X-x)
   let n=Math.ceil(Math.hypot(X-x,Y-y)/5)
   for(let k=0;k<=n;k++){
    let z=k/n,v=r()*6-3
    dab(c,r,mix(x,X,z)+Math.sin(a)*v,mix(y,Y,z)-Math.cos(a)*v,a,8+r()*18,2+r()*4,take(r,col))
   }
   drag(c,r,x-1.6,y-1.6,X-1.6,Y-1.6,1.9,milk)
  }
 }
 path(c,'M-149 -107 L0 -114 Q27 -110 22 -88 Q19 -66 -3 -68 L-150 -85 Q-164 -95 -149 -107Z',null,night,4.6)
 drag(c,r,-147,-107,3,-114,2.55,ice);drag(c,r,-147,-85,0,-68,2.4,moon)
 metal('M-148 -96 L-43 -208 L0 -91 L-148 -96',[[-148,-96],[-43,-208],[0,-91],[-148,-96]],gold)
 metal('M-54 -241 L-43 -208 L101 -208 L0 -91',[[-54,-241],[-43,-208],[101,-208],[0,-91]],rust)
 metal('M168 -96 L101 -208 L94 -256 L111 -276 L133 -276',[[168,-96],[101,-208],[94,-256],[111,-276],[133,-276]],[blue,ice,corn,slate,milk])
 for(let [x,y] of [[-148,-96],[168,-96],[-43,-208],[101,-208]]){
  dot(c,x,y,8,orange,night,3.6);fleck(c,r,x,y,4.15)
 }
 path(c,'M-92 -245 Q-54 -250 -8 -246 Q-20 -232 -66 -231 Q-86 -232 -92 -245Z',umber,night,3.8)
 drag(c,r,-88,-244,-14,-244,6,orange)
 drag(c,r,-76,-245,-34,-246,3.2,milk)
 path(c,'M-214 -203 H-87 M-210 -202 L-148 -96 L-111 -202',null,night,4)
 drag(c,r,-214,-205,-86,-205,3.3,moon)
 drag(c,r,-209,-201,-151,-98,2.2,slate)
}
function plumage(c){
 const r=rng(7143)
 // Feathers are laid over one another in the order they grow, with the dark flight feathers first.
 oilPath(c,r,'M-104 -326 L-241 -358 L-207 -331 L-229 -335 L-170 -296 L-209 -309 L-151 -274 L-175 -278 Q-132 -246 -77 -264Z',
  dark,night,5,[-239,-361,180,125],520,(g,q,x,y)=>{
   dab(g,q,x,y,.47+.15*Math.sin(x*.06),16+q()*28,2+q()*6,take(q,[dark,ultra,cobalt,lake,corn,slate]))
  })
 for(let k=0;k<4;k++)drag(c,r,-233+16*k,-354+23*k,-129,-301+13*k,4.6,k%2?slate:moon)
 const contour='M-202 -339 C-141 -318 -118 -374 -42 -354 Q12 -343 -4 -390 C-33 -456 -18 -489 28 -488 C85 -490 102 -448 58 -415 Q40 -394 68 -351 C100 -299 61 -252 -5 -240 C-75 -225 -126 -249 -202 -339Z'
 oilPath(c,r,contour,'#b1c9c0',night,7.2,[-209,-495,302,264],3150,(g,q,x,y)=>{
  let d=x<0?y+.15*x+281:y+284+.42*x
  let a=(x<1?-.004*x+.11:-(x*.013))+(q()-.5)*.4
  if(y<-350&&x>-32)a=1.25+.36*Math.cos((y+352)*.055)+q()*.4
  let palette=d>16?shadows:d>-14?feathers:gleam
  if(x<24&&y<-345)palette=x<4?shadows:x<15?feathers:gleam
  dab(g,q,x,y,a,7+q()*24,2+q()*6,take(q,palette))
 })
 const wing='M-189 -331 Q-136 -325 -103 -354 C-48 -390 3 -355 1 -326 C-29 -260 -106 -268 -189 -331Z'
 oilPath(c,r,wing,ultra,dark,3.9,[-193,-375,205,116],1200,(g,q,x,y)=>{
  const a=.37-.53*Math.cos((x+42)*.033)
  const col=y<-332?[ice,corn,slate,blue,lake,milk]:[ultra,cobalt,'#113668','#163962',blue,'#23547e']
  dab(g,q,x,y,a-.16+q()*.27,8+q()*30,3+q()*5,take(q,col))
 })
 for(let j=0;j<7;j++){
  const fn=t=>[-182+j*9+t*(127-j*3),-330+j*8+Math.sin(t*Math.PI)*(7+j*3)-t*(24-j*2)]
  ribbon(c,r,fn,j<4?65:38,3.5,j===0?gleam:j%2?[lake,blue,slate]:[ice,'#5691ac',corn],18,3.5)
 }
 const breast=t=>{let a=2.94-t*2.74;return [-44+116*Math.cos(a),-329+85*Math.sin(a)]}
 ribbon(c,r,breast,93,6,feathers,18,5.5)
 ribbon(c,r,t=>[45+25*Math.sin(2.4*t)-8*Math.sin(7*t),-405+111*t],104,8,gleam,18,5.3)
 for(let k=0;k<7;k++)drag(c,r,-2+k*4,-420,8+k*4,-372+k*3,3.35,take(r,feathers))
}
function headFace(c){
 const r=rng(9144)
 for(let i=0;i<26;i++){
  const x=-56+r()*40,y=-483+i*2.1+9*r()
  drag(c,r,x+6,y,18,-484+r()*30,4.6+r()*5.4,take(r,i<10?gleam:shadows))
 }
 const head='M-12 -404 C-13 -443 -37 -466 -4 -482 C31 -506 77 -491 87 -469 C110 -424 68 -400 35 -404 Q26 -403 16 -406'
 oilPath(c,r,head,ice,dark,4.1,[-22,-500,127,108],1160,(g,q,x,y)=>{
  const a=Math.atan2(y+451,x-43)+1.61
  const col=y<-455?gleam:x>8?feathers:shadows
  dab(g,q,x,y,a+.24*q(),5+q()*20,2+q()*6,take(q,col))
 })
 ribbon(c,r,t=>[-31+t*108,-472-18*Math.sin(t*Math.PI)],115,5,gleam,17,4.7)
 for(let j=0;j<17;j++){
  const x=-9+j*2.35
  drag(c,r,x,-422-r()*11,x+6,-400+r()*9,3.5+r()*3,take(r,j<8?shadows:feathers))
 }
 const bag='M74 -438 Q175 -414 300 -405 C239 -379 196 -325 121 -352 Q76 -368 74 -438Z'
 oilPath(c,r,bag,orange,night,6.5,[70,-446,235,112],1370,(g,q,x,y)=>{
  const a=1.34+.57*Math.sin((x-160)*.021)
  const col=y<-380?[orange,lemon,'#f7a22b','#ef8122']:x<170?rust:['#dc6d23',flame,orange,lemon]
  dab(g,q,x,y,a+q()*.28,8+q()*28,1.8+q()*7,take(q,col))
 })
 for(let i=0;i<9;i++){
  let x=101+16*i
  drag(c,r,x,-420+i*1.3,x+4,-371+15*Math.sin(i*.49),2.8,i%2?orange:moon)
 }
 ribbon(c,r,t=>[91+193*t,-375+27*Math.sin(t*Math.PI*1.2)-19*t],90,4,[flame,lemon,orange],18,4)
 const bill='M68 -462 Q105 -467 135 -452 L290 -425 Q315 -421 301 -390 Q297 -411 283 -406 L106 -424 Q78 -421 68 -462Z'
 oilPath(c,r,bill,lemon,night,6.2,[66,-465,252,78],1010,(g,q,x,y)=>{
  const col=y>-454+(x-77)*.15?gold:sun
  dab(g,q,x,y,.14+(q()-.5)*.15,10+q()*32,1.65+q()*5.1,take(q,col))
 })
 drag(c,r,90,-442,286,-415,4.75,flame)
 drag(c,r,104,-456,290,-423,4.2,milk)
 drag(c,r,101,-428,282,-409,2.7,umber)
 path(c,'M84 -450 Q101 -459 116 -448 Q104 -445 84 -450Z',dark)
 drag(c,r,31,-469,75,-469,7.6,dark)
 arcPaint(c,r,49,-446,20,0,TAU,7.8,[dark,ultra,blue,lake],.54)
 arcPaint(c,r,49,-446,16,0,TAU,5,[orange,lemon,moon],.56)
}
function wingFace(c){
 const r=rng(3453)
 oilPath(c,r,'M-37 -338 Q-18 -354 16 -335 Q51 -299 82 -294 Q104 -296 124 -285 L124 -275 Q95 -264 50 -276 Q18 -279 -18 -298 Q-45 -317 -37 -338Z',ice,dark,5.5,
 [-43,-352,182,90],962,(g,q,x,y)=>{
  const d=y+327-x*.39,t=.51-.43*smooth(5,97,x)
  dab(g,q,x,y,t+.22*(q()-.5),8+q()*22,3+q()*6,take(q,d>14?shadows:d>3?feathers:gleam))
 })
 for(let i=0;i<4;i++)ribbon(c,r,t=>[-28+142*t,-335+i*6+50*Math.sin(t*1.66)],48,2,i%2?feathers:gleam,13,2.4)
}
export function mixRider(){
 if(head)return
 rim=slab([-101,-101,202,202],1.46,wheelFace)
 frame=slab([-223,-304,419,258],1.38,frameFace)
 body=slab([-250,-505,364,288],1.43,plumage)
 head=slab([-70,-520,395,200],1.49,headFace)
 arm=slab([-55,-360,191,121],1.43,wingFace)
 bones=[0,1].map(i=>slab([-12,-14,124,29],1.55,g=>bonesPaint(g,rng(700+i),i)))
 feet=[0,1].map(i=>slab([-27,-22,64,35],1.65,g=>web(g,rng(577+i),i)))
 ring=slab([-35,-35,70,70],1.61,crank)
 iris=slab([-19,-19,38,38],1.8,g=>{
  const r=rng(52371)
  dot(g,0,0,13.2,night)
  arcPaint(g,r,0,0,11,.49,2.81,3.25,[ultra,cobalt,'#305c7f',dark],.31)
  dot(g,1,-1,8.1,'#040d1c')
  dab(g,r,-3,7,.2,5.4,2.3,corn);dab(g,r,3,-5,-.36,7.6,6.2,milk)
  fleck(g,r,3,-5,2.1)
 })
}
function bonesPaint(c,r,near){
 const shadows=near?[orange,orange,flame,'#f58b20','#efae39']:[umber,'#b96025','#9a4a29','#983619']
 path(c,'M-6 -1 Q-6 -11 16 -8 L78 -5 L101 -6 Q110 -2 102 6 L76 5 L14 9 Q-7 10 -6 -1Z',shadows[0],night,3.9)
 for(let i=0;i<85;i++){
  const x=r()*100,y=(r()-.5)*(13-.061*x)
  dab(c,r,x,y,r()*.15-.075,6+r()*16,1.3+r()*3.5,take(r,shadows))
 }
 drag(c,r,3,-5,57,-3,2.8,near?moon:orange)
 drag(c,r,60,-3,96,-3,2,near?milk:orange)
 arcPaint(c,r,1,0,6,1.52,5,2.7,near?gold:rust,.43)
}
function web(c,r,near){
 path(c,'M-22 -12 Q-17 -16 -9 -11 L11 -12 L24 -17 L20 -10 L30 -10 L24 -5 L31 -2 Q6 3 -19 1Z',near?orange:flame,night,3.5)
 for(let i=0;i<32;i++)dab(c,r,-16+r()*32,-9+r()*8,-.06,7+r()*11,1.5+r()*3,take(r,near?gold:rust))
 drag(c,r,-9,-8,20,-13,3,near?milk:lemon);drag(c,r,-8,-5,25,-6,2.8,flame)
 line(c,-17,3,19,3,night,5.8);drag(c,r,-16,3,17,3,2,ice)
}
function crank(c){
 const r=rng(813)
 dot(c,0,0,25,ultra,night,5)
 for(let j=0;j<16;j++){
  let a=j*TAU/16
  drag(c,r,8*Math.cos(a),8*Math.sin(a),25*Math.cos(a),25*Math.sin(a),4,j%2?orange:slate)
  dab(c,r,26.3*Math.cos(a),26.3*Math.sin(a),a,6.5,3.55,j%2?lemon:ice)
 }
 arcPaint(c,r,0,0,23.5,0,TAU,4.4,gold,.48)
}
function joint(c,l,near){
 const {hip:h,knee:k,ankle:a,pedal:v,tilt}=l
 line(c,0,bb,v.x,v.y,night,10);line(c,0,bb,v.x,v.y,ice,4)
 for(const [start,end] of [[h,k],[k,a]])withState(c,()=>{
  const x=end.x-start.x,y=end.y-start.y
  c.translate(start.x,start.y);c.rotate(Math.atan2(y,x));c.scale(Math.hypot(x,y)/100,1);bones[+near](c)
 })
 withState(c,()=>{
  c.translate(v.x,v.y);c.rotate(tilt)
  feet[+near](c)
 })
}
function gear(c,p,d){
 const scale=.76+.36*d
 withState(c,()=>{c.translate(0,bb);c.rotate(p.legs[0].phi);c.scale(scale,scale);ring(c)})
}
export function rider(c,p,s){
 const u=s.u,lift=smooth(2.03,2.76,u)*(1-smooth(3.48,4.20,u))
 const shift=smooth(3.76,4.02,u)
 c.save();c.lineJoin='round';c.lineCap='round'
 for(let i=0;i<2;i++){
  const x=axles[i]
  oval(c,x,0,42,4,'#020d22bd')
  withState(c,()=>{
   c.translate(x,-wheel);c.rotate(p.spin);rim(c)
   spark(c,0,-87,.48,.69+.24*lift)
  })
  for(let j=0;j<4;j++){
   let a=(u*1.57+j*.23+i*.42)%1
   if(a<0)continue
   spark(c,x-6-95*a,-4-27*Math.sin(Math.PI*a),.15+.07*a,.75*(1-a))
  }
 }
 joint(c,p.legs[1],false);frame(c)
 gear(c,p,shift);joint(c,p.legs[0],true);dot(c,0,bb,8.5,moon,night,3.4)
 const qx=88+shift*48,qy=-310-9*Math.sin(shift*Math.PI)
 line(c,110,-276,qx,qy,night,7);line(c,110,-276,qx,qy,lemon,3)
 dot(c,qx,qy,6.2,orange,night,2)
 spark(c,qx,qy,.32+.49*Math.sin(Math.PI*shift))
 c.translate(-42,-243+p.bounce);c.rotate(p.lean);c.translate(42,243)
 body(c)
 withState(c,()=>{
  c.translate(-12,-317);c.rotate(-.197*Math.sin(Math.PI*shift));c.translate(12,317)
  arm(c)
 })
 c.translate(33,-429);c.rotate(p.nod-.407*lift);c.translate(-33,429)
 head(c)
 withState(c,()=>{
  c.translate(49,-446);c.scale(1,mix(p.blink,1,lift))
  c.translate(.62*lift,-1.7*lift);iris(c)
 })
 // One small, late star tries to keep exactly one bill-length ahead of the rider.
 const greet=smooth(2.2,2.78,u)*(1-smooth(3.35,3.425,u))
 if(greet>0){
  spark(c,320+23*(1-greet),-407-18*(1-greet),.54+.27*greet,greet)
  spark(c,343,-411,.24,greet)
 }
 c.restore()
 // The loose star slips off the tip, lands on the shift lever and runs down to the chainring.
 if(u>3.35&&u<4.47){
  for(let j=4;j>=0;j--){
   const t=u-j*.023,fade=smooth(3.35,3.425,t)*(1-smooth(4.23,4.39,t))
   if(!fade)continue
   const a=smooth(3.35,3.816,t),b=smooth(4.01,4.28,t)
   const n=p.nod-.407*lift,l=p.lean
   const E=33+287*Math.cos(n)-22*Math.sin(n),F=-429+287*Math.sin(n)+22*Math.cos(n)
   const tx=-42+(E+42)*Math.cos(l)-(F+243)*Math.sin(l)
   const ty=-243+p.bounce+(E+42)*Math.sin(l)+(F+243)*Math.cos(l)
   const X=(1-a)*(1-a)*tx+2*(1-a)*a*322+a*a*qx
   const Y=(1-a)*(1-a)*ty+2*(1-a)*a*(-286)+a*a*qy
   spark(c,mix(X,0,b),mix(Y,bb,b),(.78-.12*j)*(1+.48*Math.sin(shift*Math.PI)),fade)
  }
 }
}
