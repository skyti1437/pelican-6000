// A traveller looking into the fjord. The scarf, face, palms and elbows all
// have separate centres of motion, so the startled expression reads in silence.
import {withState,alpha,oval,dot,path,line,TAU} from '../../kit/pen.js'
import {mix,smooth,soft} from '../../beat/timeline.js'
import {at,load,swipe,pigment,cut,soot,aubergine,ox,vermilion,orange,saffron,gleam,bone,marine,deep,blue,teal,slate,peach} from './chisel.js'
export const shock=u=>soft(2.04,2.42,u)-.8*soft(4,5.4,u)
export const wobble=u=>u<=2||u>=3.88?0:Math.sin((u-2)*4*Math.PI)*(1-soft(2.14,3.88,u))*(1-.46*smooth(2.26,2.93,u))
export const bell=u=>soft(1.76,2,u)*(1-soft(2,2.19,u))
const cold='#527b7e',clay='#aa5c3c',amber='#e59c56',black='#111720',flesh='#f9cf8d',sea='#263d4a'
function boots(c){
 // Offset feet let the traveller brace himself against the gust.
 load(c,[[-211,526,.08],[-117,522],[-3,526],[120,517],[246,526,.06]],27,['#301e2dae','#6137378f','#15233899'],462,7)
 for(const side of [-1,1])at(c,side<0?-44:37,365,side,()=>{
  const turn=side===1?-10:4
  path(c,'M-34 0 L30 -5 Q45 43 40 73 Q45 100 45 137 Q27 149 -7 144 Q-5 99 -21 80 Q-29 57 -34 0Z',deep,black,5)
  load(c,[[-14,7],[0,69],[17,102],[20,136]],29,[sea,blue,'#404b4a',black],556,6)
  swipe(c,[[8,22,.08],[15,68],[29,101],[25,133,.13]],3.85,'#9c7248')
  at(c,19,145+turn,1,()=>{
   path(c,'M-25 -19 Q-3 -6 23 -18 Q39 -4 64 -3 Q82 0 87 13 Q73 23 25 22 L-27 20Z','#292129',black,4.3)
   load(c,[[1,-7,.19],[24,-2],[48,4],[77,10,.18]],10,['#6b3e36','#9a6747',soot],952,4)
   swipe(c,[[-25,13,.2],[2,20],[52,17],[82,15,.1]],3.6,'#996447')
   line(c,16,-7,28,4,slate,2.1)
  },side*.044)
 },0,1)
}
function overcoat(c){
 const silhouette='M-148 501 Q-111 463 -106 346 Q-147 303 -137 233 Q-145 171 -87 130 Q-42 98 8 122 C77 95 137 172 148 223 C162 275 125 321 120 351 Q109 399 148 496 C113 521 66 491 21 506 Q-62 526 -148 501Z'
 path(c,silhouette,deep,black,9)
 withState(c,()=>{
  c.clip(new Path2D(silhouette))
  for(let j=-7;j<=7;j++){
   const x=j*21.2
   load(c,[[x*.45,117],[x*.95,188],[x+21,263],[x-7,357],[x+11,427],[x*1.22,530]],34,[[marine,'#1a2533',deep,'#193341'][Math.abs(j)%4],soot,'#345a64','#12202a'],200+j,6)
  }
  for(let j=0;j<6;j++){
   const x=-71+j*30
   swipe(c,[[x,312,.04],[x-10,401],[x+12,492,.08]],2.2,j%2?teal:'#736951')
  }
 })
 path(c,'M-68 134 Q-40 186 6 219 L47 139 Q4 131 -68 134Z','#c6804c',black,3.7)
 path(c,'M-49 140 L-79 174 L-61 183 L-94 213 Q-21 198 22 263 Q-28 178 -49 140Z',blue,black,4)
 path(c,'M48 138 Q6 232 -5 284 Q36 245 83 232 L60 198 L87 185Z',marine,black,4.5)
 load(c,[[-81,202,.3],[-39,203],[-1,228],[16,253,.1]],7,[cold,'#977d57',slate],28,4)
 load(c,[[71,164,.3],[34,201],[11,238],[-5,313],[-11,376,.04]],10,[blue,'#9a8254',teal],25,4)
 for(let j=0;j<4;j++){oval(c,2+Math.sin(j*1.25)*5,280+54*j,5.6,7.1,'#9c7b4d',black,2.23);dot(c,4,278+54*j,1.54,bone)}
}
function scarf(c,u,o,v){
 const a=12*Math.sin(u*7)+v*13,flap=soft(2,2.38,u)*(1-soft(4.14,5.92,u))
 const b=(18+24*flap)*Math.sin(u*10.27-.6)
 const k=83*o+v*10
 const strip=[[8,125],[70,120],[128,140-k*.52+a*.36],[179,197-k*.82+b*.42],[250,207-k+a],[325,162-k*.8-b*.97],[383,211-k*.47+b*.3],[457,234-k*.43+a]]
 const tail=strip.map(([x,y],j)=>[x,y+(28+24*Math.sin(1.64*j+u*3.27))*smooth(0,3,j)])
 load(c,tail,42,[aubergine,vermilion,clay,ox],124,9)
 load(c,strip,59,[soot,ox,aubergine],32,6)
 load(c,strip,49,['#ba3829','#7d2b2b',orange,'#ed6331','#7a2330'],551,12)
 swipe(c,strip.map(([x,y],i)=>[x,y-12+4*Math.sin(i*1.88)]),6,saffron,467)
 swipe(c,strip.map(([x,y],i)=>[x,y+19-1.5*Math.sin(i*.66)]),3,'#ee8043',488)
 const band='M-74 87 Q-16 130 50 93 Q76 100 73 141 Q33 177 -34 161 Q-77 153 -90 134Z'
 path(c,band,ox,black,5.45)
 load(c,[[-79,108],[-47,131],[5,137],[43,128],[67,115]],32,['#d4442d',orange,'#9a2924',saffron],372,8)
 swipe(c,[[-76,128],[-28,150],[19,148],[63,135]],4.2,peach)
}
function faceGround(c){
 const face='M-67 -43 Q-62 -80 -21 -94 C36 -109 74 -71 74 -27 C78 15 54 66 37 92 C19 121 -16 115 -35 88 Q-56 62 -70 21 Q-84 -13 -67 -43Z'
 path(c,face,pigment(c,-70,-20,70,20,'#a75539','#f3b46b','#ffdf9b','#e09557','#ab5a39'),black,7.47)
 withState(c,()=>{
  c.clip(new Path2D(face))
  // Find the planes of the forehead and cheek with long ochre and cold strokes.
  load(c,[[-45,-76,.15],[-38,-48],[-49,-12],[-45,26],[-27,58],[-24,95,.16]],22,['#f6c982','#ce7944',bone],10,8)
  load(c,[[5,-87,.18],[51,-59],[63,-24],[53,23],[36,69],[23,101,.03]],18,['#70806b',clay,'#835338','#9e875a'],278,8)
  load(c,[[35,-86,.09],[44,-58],[29,-31],[34,3],[47,13],[39,39],[28,57,.03]],9,[clay,'#d9be73','#c2804c'],58,5)
  load(c,[[-58,-61,.04],[-24,-61],[3,-70],[36,-72,.03]],8,[amber,'#a86841','#ffd686'],314,6)
  for(let j=0;j<3;j++)for(let k of [-1,1]){
   const x=k*(21+j*9)
   swipe(c,[[x,6,.03],[x+k*12,21],[x+k*6,44],[x*.92,68,.02]],1.6,j%2?'#9e573d':'#ffcd7e')
  }
  load(c,[[-30,66,.06],[-24,88],[0,102],[23,95],[30,73,.02]],7,['#bf7549',clay,'#fcdb90'],9,5)
 })
 // Close-cropped, windswept hair. A loose lock lifts separately in the gust.
 path(c,'M-67 0 Q-90 -39 -61 -75 Q-24 -120 29 -103 Q62 -99 82 -49 Q90 -23 68 7 Q67 -35 49 -54 Q39 -65 18 -62 Q-37 -47 -52 -67 Q-67 -39 -67 0Z','#30242a',black,4.7)
 load(c,[[-71,-30,.2],[-49,-81],[-15,-93],[34,-87],[58,-69],[74,-35,.1]],14,['#62372d','#b46638','#87452a','#3e2729'],593,7)
 load(c,[[-65,-58,.17],[-30,-78],[-7,-72],[27,-78],[56,-68,.08]],6.25,['#b76438','#593430','#e99749'],945,5)
}
function eye(c,side,o,blink){
 const rx=13.8+5*o,ry=(3.8+18.3*o)*blink
 at(c,side*(27+3*o),-10-7*o,1,()=>{
  oval(c,1,0,rx+6,ry+8,side>0?'#79573e':'#a16041',null,1,-side*.18)
  oval(c,0,0,rx,ry,'#fff1c2',black,3.55,-side*.144)
  oval(c,-6+2*o,1+2*(1-o),5.44+1.1*(1-o),Math.min(ry,6.7),black)
  if(ry>6)dot(c,-6,-2,1.63,bone)
  const y=-11-19*o
  load(c,[[-21,y+3-side*2,.17],[-10,y-5],[6,y-6],[19,y+2+4*side,.17]],7.65,[black,ox,'#674535'],222+side,3)
  swipe(c,[[-18,ry+3,.1],[0,ry+8],[18,ry+1,.09]],2.7,'#815639')
 },side*.066)
}
function expression(c,u,o,v){
 const blink=1-.86*Math.max(0,1-Math.abs(u-1.2)*12)**2
 const lean=mix(-.38,.065,o)+v*.068
 at(c,-21+19*o+v*4,44-56*o-v*3-50*soft(4.03,5.22,u),.93+.074*o,()=>{
  cut(c,'cheeks',[-100,-125,205,252],1.65,faceGround)
  load(c,[[-64,-69,.04],[-27,-98],[28,-99],[68,-77],[103,-86-12*v,.1]],13,[aubergine,soot,clay],473,6)
  for(let side of [-1,1])eye(c,side,o,blink)
  const nx=-14+10*o
  path(c,'M-5 -17 Q'+(nx-7)+' 6 '+(nx-1)+' 15 Q'+(nx+2)+' 21 8 17 L14 14 Q6 2 5 -14',amber,'#6d4036',2.7)
  oval(c,nx-1,16,3.65,2.06,soot);oval(c,8,16,3.1,1.97,soot)
  swipe(c,[[-1,-16,.08],[0,4],[nx+4,12,.12]],3.04,gleam)
  // The mouth changes area, not just colour: closed at the bell, gaping on the echo.
  at(c,-7+6*o,40+18*o,1,()=>{
   const w=14+8*o,h=1.32+32.4*o
   oval(c,0,1,w+5,h+5,'#8b4936',null,1,-.097)
   oval(c,0,0,w,h,'#0e131b','#43222a',3.66,-.072)
   if(h>10){
    oval(c,0,h*.57,w*.52,h*.17,ox)
    swipe(c,[[-w+2,1,.13],[-w*.73,-h*.73],[0,-h+.1],[w*.76,-h*.7],[w,0,.1]],1.83,'#dc8a51')
    swipe(c,[[-w*.66,h*.8,.09],[0,h+2],[w*.65,.81*h,.1]],3.3,'#febf75')
   }
  },-.1*(1-o))
 },lean,.915+.136*o)
}
function fingers(c){
 // Five separate finger silhouettes taper toward the temple.
 const palm='M-12 21 Q-24 -6 -24 -32 Q-24 -55 -16 -62 L4 -77 Q24 -69 20 -22 Q17 -5 10 18Z'
 path(c,palm,amber,black,5.8)
 for(let j=0;j<4;j++){
  const h=[78,96,90,71][j],x=-19+j*10.55
  const nodes=[[x*.63,-26,1],[x,-54,.92],[x+5,-h+9,.8],[x+4,-h,.53]]
  load(c,nodes,14,[black,'#663636'],j,2)
  load(c,nodes,9.1,[flesh,amber,'#ac663d'],j,3)
  line(c,x-1,-56,x+5,-58,clay,1.41)
 }
 load(c,[[-7,-3],[-23,-26],[-29,-52,.77]],13.33,[clay,black],382,3)
 load(c,[[-7,-3],[-23,-26],[-29,-52,.77]],9.2,[amber,flesh],24,2)
 load(c,[[4,18,.44],[-1,-4],[4,-23],[8,-42,.05]],8.26,[flesh,'#e19350',clay],215,5)
}
function arm(c,side,u,o,v){
 const raise=soft(2.035+(side>0?.058:0),2.37+(side>0?.09:0),u)*(1-.56*soft(4.32,5.69,u))
 const ex=side*mix(125,141,raise)+6*v,ey=mix(275,282,raise)
 const wx=side*(mix(72,70,raise)+32*Math.sin(raise*Math.PI))-2+v*4
 const wy=mix(274+side*17,48,raise)+Math.sin(6.5*u+side)*3
 const upper=[[side*66,174],[side*108,197],[ex-side*6,242],[ex,ey]]
 const lower=[[ex,ey],[mix(ex,wx,.46)+side*(6+4*raise),mix(ey,wy,.46)+10*(1-raise)],[wx,wy,.75]]
 for(let q of [upper,lower]){
  load(c,q,72,[black,soot,'#554034'],123+side,3)
 }
 oval(c,ex,ey,32,31,marine,soot,6)
 for(let q of [upper,lower]){
  load(c,q,58,[marine,'#214457','#394e56','#112535','#141d27'],981+side,8)
  swipe(c,q.map(([x,y,w])=>[x+side*17,y,w]),3.5,side<0?'#a36a45':cold)
 }
 swipe(c,[[ex-side*22,ey-4,.09],[ex-side*4,ey+21],[ex+side*21,ey+11,.1]],5,blue)
 const angle=side*(mix(-1.46,.086,raise)+.024*v)
 at(c,wx,wy,side*.93,()=>{
  path(c,'M-21 36 L-22 -1 Q-4 3 20 -5 L23 29Z',blue,soot,4.4)
  path(c,'M-20 22 Q0 29 21 17 M-21 16 Q-3 23 20 12',null,'#af8954',2.53)
  cut(c,'hands',[-41,-109,78,137],1.68,fingers)
 },angle,.93)
}
export function traveller(c,s){
 const t=s.u,o=shock(t),v=wobble(t)
 const approach=soft(.12,1.57,t)
 const x=s.freeze?852:888+120*approach+27*o,y=254-8*o,k=s.freeze?.80:1
 // Anchor the boots to the bridge when the gallery crops the landscape to a square.
 at(c,x,795+(y-795)*k,k,()=>{
  cut(c,'boots',[-226,328,490,246],1.46,boots)
  at(c,0,24,1,()=>cut(c,'coat',[-179,70,368,472],1.43,overcoat),0,.791)
  path(c,'M-39 42 Q-22 107 -63 123 L51 126 Q26 69 32 46Z','#a75f3a',black,5)
  swipe(c,[[-16,56,.1],[-6,96],[10,129,.2]],18,'#683837')
  scarf(c,t,o,v)
  expression(c,t,o,v)
  for(let side of [-1,1])arm(c,side,t,o,v)
 })
}
