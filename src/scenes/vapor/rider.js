import {sheet,withState,path,oval,dot,line,TAU} from '../../kit/pen.js'
import {wheel,axles,bb} from '../../rig/pose.js'
import {ink,navy,blue,cyan,ice,pearl,pink,poly,ramp,glow,neon,gem} from './glass.js'
import {gaze} from './marble.js'
const foil=['#fffdfe','#b6fdff','#cfbdf7','#9490ef','#7944b8','#f98bd2','#ffebfa','#83f5f3','#516adb']
const alloy=['#fffbffff','#e1c9ff','#b279e2','#5448b9','#2738a4','#70efff','#ffeafe']
const coral=['#fff2b1','#ffcca9','#ff875e','#fd4b9f','#bf3c99','#723caa','#ffb9ff']
let disc,structure,torso,skull,wing,drawing
const tile=(box,draw,k=1.48)=>{
 const [x,y,w,h]=box,el=sheet(w,h,k,g=>{g.translate(-x,-y);draw(g)})
 return c=>c.drawImage(el,x,y,w,h)
}
function rim(c){
 dot(c,0,0,90.7,'#370c6f26','#1e163e',10.6)
 const reflect=c.createLinearGradient(-76,-70,84,84)
 for(let [t,z] of [[0,cyan],[.24,ice],[.47,'#4f6deb'],[.61,'#a338f0'],[.83,pink],[1,pearl]])reflect.addColorStop(t,z)
 dot(c,0,0,85.3,null,reflect,5.8)
 dot(c,0,0,76,null,'#8286fb',1.58)
 for(let i=0;i<7;i++)withState(c,()=>{
  c.rotate(i*TAU/7)
  poly(c,[2,-7,-4,-39,4,-79,20,-79,4,-44,7,-8],ramp(c,0,-78,0,-5,pink,'#5741a5',ice),navy,1.6)
  poly(c,[-3,-39,3,-78,10,-79,1,-42,4,-11],i%2?cyan:'#ffd5ef')
  line(c,5,-12,4,-45,'#fe9fec',1.7)
  line(c,-3,-16,-12,-77,'#99deff',1.2)
 })
 for(let i=0;i<3;i++){
  const a=i*TAU/3
  for(let [w,col] of [[16,i%2?'#ff58dc38':'#52e5ff3f'],[9,i%2?'#ff61c88a':'#6bf3ffa1'],[4,i%2?pink:cyan],[1.5,pearl]]){
   c.beginPath();c.arc(0,0,91.5,a,a+1.64);c.lineWidth=w;c.strokeStyle=col;c.stroke()
  }
  dot(c,91.4*Math.cos(a),91.4*Math.sin(a),3.35,pearl)
 }
 dot(c,0,0,20,reflect,navy,4.5)
 dot(c,0,0,13.7,navy,ice,1.8)
 dot(c,0,0,9.3,pink)
 dot(c,0,0,6,pearl)
}
function tubing(c,x,y,X,Y,w,hot=false){
 const len=Math.hypot(X-x,Y-y),dx=-(Y-y)/len*w*.53,dy=(X-x)/len*w*.53
 const g=ramp(c,x+dx,y+dy,x-dx,y-dy,...(hot?[navy,'#9e37c9',pink,pearl,'#ff9ce3']:alloy))
 line(c,x,y,X,Y,navy,w+5.4)
 line(c,x,y,X,Y,g,w)
 line(c,x+dx*.2,y+dy*.2,X+dx*.2,Y+dy*.2,hot?pearl:cyan,1.8)
}
function cycle(c){
 path(c,'M-146 -108 L0 -117 Q26 -116 26 -92 Q26 -66 0 -65 L-149 -83 Q-167 -91 -146 -108Z',null,navy,5)
 line(c,-146,-108,0,-117,'#a69eea',1.7)
 line(c,-144,-83,0,-65,'#ffa6ed',1.8)
 tubing(c,-148,-96,-44,-208,7)
 tubing(c,-148,-96,0,-91,8,true)
 tubing(c,-54,-239,0,-91,12)
 tubing(c,-44,-208,99,-206,10,true)
 tubing(c,99,-206,0,-91,15)
 tubing(c,168,-96,99,-206,11,true)
 tubing(c,99,-206,92,-258,9)
 tubing(c,92,-258,109,-278,9)
 line(c,106,-278,134,-278,navy,9)
 line(c,112,-279,130,-279,cyan,2.7)
 path(c,'M-95 -246 Q-58 -249 -13 -246 L-13 -241 Q-44 -226 -90 -233Z',ramp(c,-73,-248,-73,-229,'#f6b6e4','#6f58c3',navy),navy,3.7)
 for(let [x,y] of [[-44,-208],[99,-206],[94,-243]]){
  dot(c,x,y,8.4,navy);dot(c,x,y,5.6,'#f5bbff');dot(c,x+1,y,3.7,'#706cde')
 }
 neon(c,94,-285,104,-285,3,cyan)
}
function facet(c,pts,X,Y,colors,depth=0){
 const t=poly(c,pts,ramp(c,pts[0],pts[1],X,Y,colors[0],colors[3]),navy,2.9)
 withState(c,()=>{
  c.clip(t)
  for(let i=0;i<pts.length;i+=2){
   let j=(i+2)%pts.length
   const a=colors[(i/2+depth)%colors.length],b=colors[(i/2+depth+2)%colors.length]
   const g=ramp(c,pts[i],pts[i+1],X,Y,a,b)
   poly(c,[pts[i],pts[i+1],pts[j],pts[j+1],X,Y],g,g,.9)
  }
 })
}
function feathers(c){
 for(let i=0;i<4;i++){
  const x=-241+14*i,y=-351+20*i
  facet(c,[x,y,-141,-318+6*i,-92,-277,-157,-276+7*i],-149,-305+8*i,foil,3+i)
 }
 const body=[-190,-327,-113,-355,-50,-354,-17,-370,-16,-410,-19,-445,11,-479,52,-456,49,-406,57,-382,80,-332,71,-289,26,-253,-42,-235,-94,-245,-149,-279]
 facet(c,body,14,-301,foil)
 poly(c,[-16,-410,-19,-445,11,-479,25,-397,-11,-327],ramp(c,1,-440,23,-330,cyan,pearl,'#f6c0fa','#69cce7'))
 poly(c,[11,-479,52,-456,49,-406,28,-371],ramp(c,20,-439,50,-373,pearl,'#849fea','#ffb3e5'))
 poly(c,[28,-371,49,-406,57,-382,80,-332,71,-289,28,-252],ramp(c,39,-384,69,-264,pearl,ice,'#e2c9f6','#988af5'))
 poly(c,[-149,-279,-75,-272,-5,-301,18,-270,-40,-237,-94,-246],ramp(c,-121,-282,-102,-244,pearl,'#acaaf6','#76e5ff','#6862d1'))
 poly(c,[-148,-278,-71,-265,-40,-237,-95,-246],'#8264da')
 poly(c,[-113,-355,-28,-353,-15,-373,-1,-348,-52,-307,-96,-305],ramp(c,-117,-342,-28,-330,'#bcdeff',pearl,'#82b5f3'))
 // Long triangular specular cuts split each feather into its pink and blue reflections.
 for(let i=0;i<6;i++){
  const x=-209+14*i,y=-336+i*10,dx=-21+5*i,dy=-353+i*8
  const p=[x,y,x+47,y-7,dx-31,dy-8,dx+9,dy+7,dx-32,dy+26,x+53,y+19]
  const a=i%2?['#7c82ce','#e2defd','#f6ffff','#75e0f1']:['#8b79ea','#b9f5fc','#fcf3ff','#ef87d3']
  poly(c,p,ramp(c,x,y,dx,dy,...a),'#473583',1.9)
  poly(c,[x+2,y-1,dx-33,dy-8,dx,dy+6,x+59,y+8],i%2?'#ffffffb8':'#8cf1ffe0')
  poly(c,[x+18,y+4,dx,dy+6,x+42,y+13],i%2?'#6668d2':'#d693e6')
  line(c,x+13,y+2,dx-2,dy+6,i%2?ice:'#ffdcff',1.2)
 }
 line(c,-181,-340,-119,-353,ice,2.55)
 path(c,'M-187 -322 L-148 -277 L-95 -245 L-42 -234 L26 -252 L71 -289 L80 -334 L55 -387',null,navy,3.3)
 line(c,-94,-248,-47,-238,cyan,3.3)
}
function arm(c){
 const p=[-41,-329,-10,-350,18,-331,53,-302,107,-289,123,-279,106,-270,56,-274,-4,-296,-31,-311]
 facet(c,p,13,-311,foil,1)
 poly(c,[-39,-328,-9,-349,16,-331,54,-302,108,-287,57,-286,0,-316],ramp(c,-31,-310,75,-317,ice,pearl,'#82dff1','#c8bdff'))
 poly(c,[-33,-321,9,-306,53,-282,101,-277,55,-273,-6,-294],ramp(c,0,-301,66,-276,'#5456bf','#a594ea',pink))
 line(c,12,-321,54,-297,pearl,2.3)
 line(c,54,-297,102,-286,pearl,1.7)
}
function head(c){
 facet(c,[-39,-477,-2,-480,23,-493,68,-482,93,-453,83,-420,46,-405,5,-404,-10,-424,-12,-455],26,-447,foil,7)
 poly(c,[-40,-478,-3,-481,-22,-497,37,-488,7,-453,-11,-462,-34,-452],ramp(c,-27,-487,-5,-452,pearl,ice,'#70baf6','#b37ddb'),navy,2.2)
 poly(c,[7,-451,23,-491,68,-481,91,-454,78,-441,44,-432,21,-416,1,-423],ramp(c,51,-489,45,-417,pearl,'#e1ebff','#c79ae7','#65dbea'))
 poly(c,[29,-488,68,-481,92,-455,57,-465],pearl)
 poly(c,[-10,-430,17,-446,38,-430,27,-403,4,-394],ramp(c,0,-441,19,-397,ice,'#c6bdf0','#8b94f0'))
 const d=[76,-446,128,-439,298,-410,275,-395,200,-357,149,-345,114,-355,88,-380,78,-403]
 facet(c,d,156,-392,coral,1)
 poly(c,[86,-423,154,-403,245,-396,199,-363,149,-345,119,-357,100,-376],ramp(c,123,-427,172,-347,'#fbd1ba','#ff9478','#ff5a96','#c12f91'))
 poly(c,[87,-413,142,-370,157,-347,118,-355],'#ffaf98')
 poly(c,[143,-369,227,-386,202,-359,158,-346],'#fa6c9f')
 poly(c,[133,-404,268,-406,226,-385,163,-392],'#ffc8ae')
 for(let i=0;i<7;i++)line(c,105+16*i,-410+1.1*i,111+16*i,-374+10*Math.sin(i*.67),i%2?'#d43b7885':'#fff5c186',1.5)
 const upper=[75,-454,99,-458,170,-444,294,-425,310,-411,302,-393,294,-406,92,-424]
 poly(c,upper,ramp(c,175,-442,171,-401,'#ffefb2','#ffc995','#ff7280','#f42e87'),navy,3.6)
 poly(c,[98,-457,210,-438,283,-426,143,-438],pearl)
 poly(c,[81,-448,135,-438,290,-416,88,-432],'#ff9967')
 poly(c,[86,-449,108,-449,117,-445,99,-444],'#652556')
 line(c,110,-432,284,-414,'#ffe6cb',2.5)
 path(c,'M14 -459 Q31 -482 68 -467 L75 -460 Q48 -469 14 -459Z',navy)
}
function foot(c,l,near){
 const {hip:h,knee:k,ankle:a,pedal:v,tilt}=l
 line(c,0,bb,v.x,v.y,navy,10);line(c,0,bb,v.x,v.y,ice,4.6)
 tubing(c,h.x,h.y,k.x,k.y,12,near);tubing(c,k.x,k.y,a.x,a.y,10,!near)
 dot(c,k.x,k.y,9,navy);dot(c,k.x,k.y,6,near?pearl:pink);dot(c,k.x-1,k.y,3,ink)
 withState(c,()=>{
  c.translate(v.x,v.y);c.rotate(tilt)
  poly(c,[-22,-11,-10,-12,22,-14,18,-8,30,-10,23,-5,32,-2,16,1,-19,-1],ramp(c,-7,-13,-7,4,'#ffcc86','#ff647d','#d937a4'),navy,3.2)
  line(c,-13,-7,18,-10,'#fce6bb',2)
  line(c,-17,3,18,3,navy,6);line(c,-14,2,14,2,cyan,2)
 })
}
function rider(c,p,t){
 const see=gaze(t)
 for(let x of axles){
  withState(c,()=>{c.translate(x,-wheel);c.rotate(p.spin);disc(c)})
  glow(c,x,2,89,8,cyan,.7)
  gem(c,x+88*Math.cos(p.spin),-wheel+88*Math.sin(p.spin),.53,p.spin)
 }
 foot(c,p.legs[1],false);structure(c)
 dot(c,0,bb,23,navy,cyan,4.3)
 for(let i=0;i<8;i++){
  const a=i*TAU/8+p.legs[0].phi
  line(c,0,bb,21*Math.cos(a),bb+21*Math.sin(a),i%2?ice:pink,3)
 }
 foot(c,p.legs[0],true);dot(c,0,bb,9,navy,ice,2.7);dot(c,0,bb,4,pink)
 c.translate(-42,-241+p.bounce);c.rotate(p.lean);c.translate(42,241)
 torso(c);wing(c)
 // A travelling reflection from the display cases picks out the cut edges at each rewind.
 const flare=-173+97*see
 glow(c,flare,-333-14*see,41,16,ice,.38*see)
 gem(c,flare,-333-14*see,.13+.47*see,.16)
 c.translate(31,-420);c.rotate(p.nod-.139*see);c.translate(-31,420)
 skull(c)
 withState(c,()=>{
  c.translate(47,-446);c.rotate(-.04)
  const h=p.blink*(1-.12*see)
  c.scale(1,h)
  oval(c,0,0,21.6,20.6,pearl,navy,3.4)
  const x=-5+13*see,y=-.7-3.5*see
  dot(c,x,y,13.4,'#47369e','#27317b',1.6)
  dot(c,x+1,y-1,9.2,'#150d42')
  dot(c,x-3.6,y-5,4.6,pearl);dot(c,x+5,y+3,2.1,cyan)
  path(c,'M-21 -9 Q-5 -28 21 -9 Q12 -23 -3 -23 Q-15 -21 -21 -9Z',navy)
 })
 gem(c,16,-481,.49,Math.sin(t*5)*.46)
}
export function prepareRider(){
 if(drawing)return
 disc=tile([-111,-111,222,222],rim)
 structure=tile([-171,-304,358,270],cycle)
 torso=tile([-250,-487,345,267],feathers)
 skull=tile([-52,-508,378,183],head)
 wing=tile([-52,-369,194,119],arm)
 drawing=sheet(608,538,1.3,()=>{})
}
export function mirrorRide(c,p,s){
 const g=drawing.getContext('2d')
 g.clearRect(0,0,608,538);g.save();g.translate(273,522);rider(g,p,s.actorU);g.restore()
 const t=s.actorU
 oval(c,0,4,245,18,'#362173b1')
 for(let i=0;i<=300;i+=6){
  const f=(i/300),width=608*(1+.07*f)
  const a=.47*(1-f)*(1-f)
  withState(c,()=>{
   c.globalAlpha*=a
   c.translate((2+7*f)*Math.sin(i*.29+t*4.6),i)
   c.scale(1,-1)
   c.drawImage(drawing,0,(522-i/.665-9.1)*1.3,drawing.width,9.3*1.3,-273*(1+.07*f),-6,width,6.2)
  })
 }
 c.drawImage(drawing,-273,-522,608,538)
}
