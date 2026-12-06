import {rng,alpha,withState,line,oval,dot,path,rect,TAU} from '../../kit/pen.js'
import {clamp,smooth,mix} from '../../beat/timeline.js'
import {disk} from './rider.js'
import {at,blade,carved,cut,braid,nick,black,bone,white,grey,soot,ash} from './stone.js'

// Fore fetlocks fold towards the body, hind hocks reach behind the knee.
// During the stance part of each cycle the hoof stays on the ledge.
function hoof(c,front,phase,far,bob){
 const si=Math.sin(phase),co=Math.cos(phase),up=Math.max(0,si)
 const x=front?65:-59,y=bob-(front?159:162)
 const z=x+(front?17:-16)+Math.round(58*co*100)/100
 const end=-7-(front?66:50)*Math.pow(up,1.48)
 const joint=x+(z-x)*.43+(front?1:-1)*(front?39:26)*up+(front?4:14)
 const jY=(y+end)/2-5+9*up
 const h=x+(z-x)*.69+(front?-1:1)*(front?15:4)*up+(front?-2:-14)
 const hy=mix(jY,end,.54)
 const d='M'+(x-16)+' '+y+' Q'+(x-7)+' '+(y+33)+' '+(joint-7)+' '+jY+' L'+(h-4)+' '+hy+' L'+(z-5)+' '+end+' L'+(z+5)+' '+end+' L'+(h+5)+' '+hy+' Q'+(joint+9)+' '+(jY+6)+' '+(joint+7)+' '+(jY-7)+' Q'+(x+28)+' '+(y+11)+' '+(x+19)+' '+y+'Z'
 carved(c,d,far?ash:bone,2.2)
 if(!far){
  // The near thigh grows out of the haunch instead of ending in a joint line.
  path(c,'M'+(x-16)+' '+(y-9)+' l32 0 0 16 -28 7Z',bone)
  nick(c,[[x-9,y-11],[x-6,y+7],[joint-5,jY-3]],2.7,soot,23)
 }
 at(c,z,end,1,()=>{
  path(c,'M-6 -4 L4 -5 L12 1 L10 6 L-6 6Z',far?ash:white)
  line(c,-5,-1,5,-2,black,1.7)
 },-.56*up)
 line(c,joint-2,jY,joint-1,jY+4,soot,2)
 const r=rng(front?812:711)
 for(let n=0;n<17;n++){
  const t=r()
  dot(c,mix(x,joint,t)+(r()-.5)*8,mix(y,jY,t),r()*1.6,far?'#494e43a3':'#272920a6')
 }
}
function stallion(c){
 // High, arched neck, a comb of swept-back incisions, taut belly and hindquarters.
 carved(c,'M-96 -167 C-107 -199 -90 -226 -57 -222 C-12 -215 22 -196 44 -242 Q72 -300 106 -303 Q127 -300 128 -284 Q98 -264 103 -228 Q115 -170 79 -147 L54 -126 L39 -155 Q-9 -129 -48 -146 L-74 -121 L-87 -154Z',bone,3.2)
 path(c,'M23 -224 Q60 -316 106 -309 L118 -300 Q84 -293 52 -250 L68 -286 Q48 -246 23 -224Z',grey)
 for(let j=0;j<10;j++){
  const t=j/10,x=33+60*t,y=-229-77*(1-(1-t)**2)
  path(c,'M'+x+' '+y+' l-28 -6 11 -6 30 1Z',bone)
  line(c,x-16,y-5,x+10,y-4,soot,1.5)
 }
 path(c,'M-82 -162 Q-88 -203 -54 -206 Q-71 -191 -72 -166 Q-43 -191 -34 -179 Q-64 -164 -70 -146Z M53 -169 Q89 -179 91 -214 Q90 -175 68 -158Z',soot)
 path(c,'M64 -242 Q87 -288 107 -287 Q89 -271 89 -244Z M-45 -164 Q-3 -149 42 -175 Q-5 -138 -45 -164Z',black)
 // A cross-body band with pearl bosses.
 blade(c,'M-45 -218 Q-31 -162 -50 -141 M-28 -212 Q-14 -164 -36 -141 M24 -224 Q64 -216 96 -233 L105 -210 Q78 -188 24 -207Z',soot,4)
 for(let j=0;j<6;j++)dot(c,-34+4*Math.sin(.7*j),-203+10*j,2.9,black)
 for(let j=0;j<6;j++){
  let x=36+j*11
  path(c,'M'+x+' '+(-209-6*Math.cos((x+9)*.05))+' l4 -5 5 4 -5 5Z',soot)
 }
 blade(c,'M55 -253 Q58 -217 36 -192 Q18 -169 36 -153',black,4.1)
 dot(c,48,-205,11,bone,black,3);dot(c,48,-205,6,soot);dot(c,48,-205,2.6,bone)
}
function face(c){
 // Nose points forward and down. A single broad cheek band reads in profile.
 carved(c,'M-17 6 Q-16 -12 -2 -21 L-12 -44 Q3 -40 9 -25 L20 -47 L24 -21 Q32 -17 35 -3 Q41 7 65 22 L64 38 L54 45 L41 41 L30 25 Q6 19 1 11 L-6 22Z',bone,2.3)
 path(c,'M-9 -34 L-1 -26 L1 -21Z M18 -29 L20 -41 L20 -26Z M3 -15 Q17 -23 29 -8 Q21 -15 13 -8Z',black)
 oval(c,19,-5,6,4.8,black,null,0,.31);dot(c,21,-6,1.8,white)
 oval(c,55,25,4.3,2.5,soot,null,0,.3)
 blade(c,'M0 8 Q25 -2 29 -16 M1 -15 Q4 7 34 21 L51 11 M39 34 L58 18 M47 35 L63 36',soot,3)
 dot(c,9,9,6.3,white,black,2.4);dot(c,9,9,2.9,black)
 dot(c,41,28,5.5,grey,soot,2.6)
 carved(c,'M39 30 L45 32 L48 42 L54 51 L41 51 L43 41Z',bone,1.1)
}
function tail(c,step){
 c.save();c.translate(-80,-209);c.rotate(.085*Math.sin(step+.12))
 path(c,'M8 -1 Q-27 2 -47 -23 Q-62 -35 -93 -23 Q-55 -25 -56 -7 Q-70 -10 -87 -6 Q-62 -3 -55 15 Q-34 1 -21 24 L1 25Z',bone)
 blade(c,'M-1 11 Q-27 7 -50 -12 Q-57 -18 -73 -20 M-9 16 Q-32 6 -49 7',soot,2.6)
 path(c,'M-31 14 Q-65 1 -101 26 Q-78 22 -61 38 Q-80 29 -100 47 Q-76 40 -66 47 Q-67 41 -44 30Z',grey)
 c.restore()
}
function muzzle(step,turn){
 const a=.059*Math.sin(step*2-.25)+.09*turn
 const x=104+9*turn,y=-287-19*turn
 const sign=1-2*turn,g=smooth(.09,.48,Math.abs(sign)),mx=41*sign*g,my=38-10*g
 return {x,y,a,sign,g,tipX:x+mx*Math.cos(a)-my*Math.sin(a),tipY:y+my*Math.cos(a)+mx*Math.sin(a)+3.7*Math.cos(2*step)}
}
function horse(c,step,turn){
 let bob=3.7*Math.cos(2*step)
 hoof(c,false,step+Math.PI+.25,true,bob);hoof(c,true,step-.24,true,bob)
 c.save();c.translate(0,bob)
 tail(c,step);cut(c,'horse',[-111,-332,250,228],stallion,.91)
 // The animal pricks its ears and swivels the head after the driver's glance.
 const m=muzzle(step,turn)
 at(c,m.x,m.y,1,()=>{
  alpha(c,m.g,()=>{
    c.scale(m.sign,1)
    cut(c,'equine',[-29,-52,103,111],face,.72,1.75)
  })
  alpha(c,1-m.g,()=>{
   carved(c,'M-19 -13 L-22 -39 L-7 -21 L8 -21 L22 -39 L19 -12 Q26 -4 15 15 L10 39 H-10 L-15 18 Q-28 -5 -19 -13Z',bone,2.3)
   for(let x of [-1,1]){dot(c,x*13,-2,3.9,soot);dot(c,x*6,29,2.5,black)}
   blade(c,'M-15 19 H15 M-21 -11 L1 9 L22 -9',black,3)
  })
 },m.a)
 c.restore()
 hoof(c,false,step+.25,false,bob);hoof(c,true,step+Math.PI-.24,false,bob)
}
function scholar(c){
 // A tall tied cap, a sharp profile and swept beard. The long tab of the
 // cap emphasizes the change of facing even in the small upper register.
 path(c,'M-21 8 Q-26 -8 -17 -22 L11 -26 L20 -16 L21 -6 L28 -1 L23 1 L23 10 L17 16 L28 29 Q3 24 -1 12 L-5 23 L-17 22 L-12 9Z',white)
 path(c,'M-21 -20 L-30 -32 L-13 -35 L-22 -54 L5 -51 L10 -32 L25 -32 L21 -21Z',bone)
 path(c,'M-23 -25 L18 -29 L-9 -28 L-11 -43 L-18 -43 L-15 -31Z M-20 -19 L2 -20 L-2 -5 L-11 -8 L-12 9 L-21 8Z',soot)
 blade(c,'M8 -12 L20 -10 M10 0 Q15 4 21 4 M-17 -8 L-10 -7',soot,2.75)
 dot(c,16,-7,2.2,black)
 blade(c,'M-18 -26 Q-37 -12 -45 -23 Q-58 -37 -76 -21 M-18 -22 Q-39 -3 -49 -14 L-64 -18',bone,3.3)
}
function robe(c){
 carved(c,'M-59 -166 Q-53 -203 -48 -247 L-58 -265 Q-55 -291 -27 -306 L-5 -307 Q20 -288 39 -254 L76 -263 L84 -234 Q53 -201 7 -207 L-4 -175 L31 -161Z',white,4.4)
 path(c,'M-50 -263 Q-55 -281 -30 -296 L-9 -260 L-13 -289 L18 -252 L4 -227 Q-1 -211 -27 -218 L-39 -241 L-10 -221 Q-22 -249 -50 -263Z',black)
 blade(c,'M-32 -298 L-3 -257 M-9 -302 L-21 -282 M26 -259 Q38 -240 71 -256 M27 -248 Q40 -229 76 -247 M-49 -236 Q-28 -192 0 -205 L-3 -191 L-46 -201Z',soot,3.3)
 line(c,64,-258,73,-226,black,4)
 carved(c,'M73 -262 L88 -270 L100 -264 L92 -251 L77 -249Z',bone,2.1)
 for(let j=0;j<5;j++)line(c,-47+j*9,-209+j*1.4,-40+j*10,-181,soot,2.4)
}
function awning(c,curved){
 const d=curved?'M-131 -384 C-92 -453 -53 -423 -16 -452 C12 -434 70 -447 112 -384 Q-17 -396 -131 -384Z':'M-139 -403 L-107 -396 L-68 -425 L-61 -444 L27 -444 L34 -427 L81 -395 L119 -409 L103 -383 L-130 -383Z'
 carved(c,d,bone,2.5)
 for(let i=-5;i<6;i++){
   let u=i/5
   blade(c,'M'+(-13+u*18)+' -434 Q'+(-18+u*52)+' -412 '+(-10+u*104)+' -389',soot,2.45)
 }
 blade(c,'M-133 -384 Q-20 -393 112 -384 M-130 -377 Q-12 -386 107 -377',bone,4.4)
 if(curved){
  path(c,'M-28 -437 L-19 -455 L-13 -467 L-6 -453 L5 -436Z',white)
  dot(c,-13,-467,5,white)
 }else{
  blade(c,'M-67 -437 H32 M-72 -428 H37',soot,4)
  blade(c,'M-77 -454 L-57 -448 H30 L55 -455',bone,6)
  for(let x of [-102,81])path(c,'M'+x+' -379 l11 55 -16 15 7 -43 -12 22Z',grey)
 }
 for(let i=0;i<16;i++){
   const x=-127+i*15.4
   path(c,'M'+x+' '+(-377-Math.sin(i*.207)*4)+' l10 0 -5 10Z',bone)
 }
 for(let x of [-123,100]){
   line(c,x,-380,x,-349,bone,2.5);dot(c,x,-350,4.5,white)
   path(c,'M'+x+' -347 l8 23 -16 -2Z',bone)
 }
}
function cart(c,kind){
 const rail='M-114 -202 H111 L103 -149 L84 -124 L-96 -127Z'
 carved(c,rail,bone,3.2)
 blade(c,'M-101 -193 H100 L92 -156 H-93 Z M-92 -145 H89 M-84 -134 H81',soot,4.8)
 for(let i=0;i<8;i++){
  let x=-95+i*23
  blade(c,'M'+x+' -190 l20 28 v-27 l-19 27Z',soot,2.7)
 }
 for(let x of [-109,108]){line(c,x,-204,x,-226,bone,6);dot(c,x,-227,7,bone)}
 line(c,-126,-200,123,-200,bone,6.2)
}
export function train(c,x,y,step,turn,kind=0,k=1,headTurn=0){
 at(c,x,y,k,()=>{
  const lift=2.6*Math.sin(2*step),z=kind?1:.95,center=kind?269:266
  // The driver and horse turn on separate beats.
  // Cart pole and the high canopy sit behind the reinsman.
  braid(c,'M-68 -164 L-56 -409',9.3)
  blade(c,'M-62 -194 L-58 -364',black,1.7)
  cut(c,'cap'+kind,[-148,-482,282,176],g=>awning(g,kind),.9)
  braid(c,'M-11 -99 L'+(center+54)+' -194',7.1)
  at(c,center,0,z,()=>horse(c,step,headTurn))
  c.save();c.translate(0,lift)
  cut(c,'robe',[-70,-321,177,183],robe,.94)
  at(c,-18+9*turn,-319+turn*3,1.05,()=>{
   const h=1-2*turn,side=smooth(.11,.47,Math.abs(h))
   alpha(c,side,()=>{
    c.scale(h,1);cut(c,'head',[-81,-61,121,101],scholar,.64,1.61)
   })
   alpha(c,1-side,()=>{
    path(c,'M-10 -21 L-16 -46 L12 -49 L12 -29 L24 -27 L22 -19 L14 -17 Q20 9 0 20 Q-18 10 -17 -18 L-27 -19 L-28 -27Z',bone)
    for(let x of [-7,7])dot(c,x,-6,2.45,black)
    path(c,'M-13 1 L-2 5 L12 3 L0 18Z',black)
   })
  },-.06-.107*turn)
  // Reins are continuous from the wrist to the lower bit.
  for(let j of [0,1]){
    const bit=muzzle(step,headTurn)
    let mx=center+z*bit.tipX,my=z*bit.tipY+j*4-lift
    braid(c,'M91 '+(-261+j*7)+' Q184 '+(-227+j*10)+' '+mx+' '+my,j?1.8:2.8,grey)
  }
  c.restore()
  // Hame, curved carriage shaft and bronze stud.
  braid(c,'M-6 -99 Q134 -141 '+(center+52)+' '+(-z*182),7.4)
  dot(c,center+51,-z*182,9,soot,white,3.15);dot(c,center+51,-z*182,3,bone)
  cut(c,'chariot',[-137,-241,272,135],g=>cart(g,kind),.9)
  disk(c,0,-108,108,x/(108*k),true)
 })
}
export function courier(c,x,y,step,size){
 at(c,x,y,size,()=>{
  horse(c,step,0)
  at(c,-18,-217,1,()=>{
   carved(c,'M-84 1 Q-39 -18 -30 -108 L4 -110 L35 -57 L82 -64 L88 -45 L22 -33 L11 -41 L35 21 L5 56 L-46 19Z',bone,3.7)
   blade(c,'M-9 -99 L9 -37 L-24 0 M-22 -90 L12 -39 M30 -48 L79 -57 M-45 7 L8 23 M23 15 L4 38',soot,4)
   at(c,-13,-129,1.11,()=>scholar(c))
   line(c,76,-40,73,-244,bone,5)
   path(c,'M72 -219 Q12 -197 -24 -223 Q-80 -249 -123 -226 L-92 -214 L-131 -198 Q-77 -211 -31 -183 Q14 -166 72 -191Z',white)
   blade(c,'M-99 -229 Q-64 -216 -22 -211 L51 -198',black,4)
   dot(c,73,-244,7,bone)
   blade(c,'M80 -51 Q120 -31 165 -43',bone,3.8)
  })
 },0)
}
export function procession(c,s){
 const u=s.u,look=smooth(2.11,2.48,u)*(1-smooth(3.88,4.27,u))
 const listen=smooth(2.51,2.98,u)*(1-smooth(3.59,3.99,u))
 const x=u*1000/6,gait=u*TAU*1.06
 const drift=19*Math.sin((u-2)*1.2)
 train(c,x-728+drift,805,gait+.24,0,0)
 train(c,x+447+drift*.29,805,gait+1.61,look,1,.904,listen)
}
