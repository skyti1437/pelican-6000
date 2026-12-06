import {withState,alpha,line,oval,path,dot,rect,TAU} from '../../kit/pen.js'
import {mix,soft,smooth} from '../../beat/timeline.js'
import {axles,wheel,bb} from '../../rig/pose.js'
import {bell,wobble} from './traveller.js'
import {at,cut,load,swipe,pigment,soot,ox,aubergine,orange,vermilion,saffron,gleam,bone,marine,deep,blue,teal,slate,peach} from './chisel.js'
const outline='#101521',white='#fff1bb',mint='#a3bb9d',rust='#8a382f'
function rim(c){
 dot(c,0,0,89.7,null,outline,13.82);dot(c,0,0,89.7,null,'#29404c',7.8)
 dot(c,0,0,85.2,null,outline,3.91);dot(c,0,0,84.9,null,'#f29948',1.7)
 for(let i=0;i<17;i++){
  const a=i*TAU/17,k=i%2===0?1:-1
  at(c,0,0,1,()=>{
   const q=[[0,-7],[5*k,-43,.83],[0,-82]]
   swipe(c,q,3.54,outline);swipe(c,q,1.16,i%3?'#deb472':slate)
   if(i%3===0)line(c,-2,-80,3,-84,bone,1.7)
  },a)
 }
 for(let j=0;j<5;j++){
  const pts=[]
  for(let i=0;i<13;i++){
   const a=TAU*(j+i/12)/5,r=90+.9*Math.cos(a*6)
   pts.push([r*Math.cos(a),r*Math.sin(a),.2+1.1*Math.sin(i/12*Math.PI)])
  }
  load(c,pts,4.3,[j%2?teal:rust,j%2?slate:saffron,soot],j+10,4)
 }
 dot(c,0,0,12.2,saffron,outline,3.8);dot(c,0,0,7,teal,outline,1.83);dot(c,1,-2,2.63,bone)
}
function legs(c,j,near){
 const {hip:h,knee:k,ankle:a,pedal:m,tilt}=j
 line(c,0,bb,m.x,m.y,outline,9.9);line(c,0,bb,m.x,m.y,peach,3.04)
 const pts=[[h.x,h.y,1.29],[(h.x+k.x)*.5-1,(h.y+k.y)*.5],[k.x,k.y,1.14],[(k.x+a.x)*.5+1,(k.y+a.y)*.5],[a.x,a.y]]
 path(c,'M'+h.x+' '+h.y+' L'+k.x+' '+k.y+' L'+a.x+' '+a.y,null,outline,21.7)
 load(c,pts,15.2,[near?orange:rust,saffron,vermilion,ox],14,4)
 dot(c,k.x,k.y,8.4,near?orange:rust,outline,2.3)
 swipe(c,[[k.x-5,k.y+1,.2],[k.x,k.y-5],[k.x+6,k.y,.1]],2.85,near?gleam:saffron)
 for(let j=0;j<4;j++){
  const x=mix(k.x,a.x,.66+j*.069),y=mix(k.y,a.y,.66+j*.069)
  line(c,x-3.8,y-1,x+4,y+2,ox,1.63)
 }
 at(c,m.x,m.y,1,()=>{
  rect(c,-18,-1,41,7.9,outline);rect(c,-15,1,24,2.91,slate)
  path(c,'M-22 -9 Q-22 -18 -12 -13 Q-5 -8 16 -14 L29 -11 L25 -7 Q33 -7 36 -3 L24 -2 L26 2 L13 0 Q-20 5 -22 -9Z',near?'#efa244':rust,outline,3.3)
  path(c,'M-15 -8 Q-3 -4 22 -8 M-5 -4 Q1 -2 23 -3',null,near?gleam:peach,1.95)
 },tilt)
}
function cycle(c,p,v){
 for(let x of axles)at(c,x,-wheel,1,()=>cut(c,'wheel',[-102,-102,204,204],1.69,rim),p.spin)
 legs(c,p.legs[1],false)
 const rod=(q,w,light=false)=>{
  load(c,q,w+7.8,[outline,soot],778,2)
  load(c,q,w,light?[teal,slate,bone,marine]:['#c7452d','#f4a144',ox,'#fdcd71'],71,5)
 }
 rod([[-148,-96],[-88+v*4,-148],[-43,-205]],6.83,true)
 rod([[-148,-96],[-64,-98+v*2],[0,-91]],7)
 rod([[-43,-205],[18,-210+v*6],[96,-208]],10.88)
 rod([[96,-208],[42+v*5,-153],[0,-91]],10.98)
 rod([[-51,-245],[-43,-205],[-21+v*4,-151],[0,-91]],9.83)
 rod([[121,-253],[93,-242],[99,-209],[127+v*4,-142],[168,-96]],7.8,true)
 path(c,'M-93 -244 Q-89 -256 -68 -250 L-14 -247 Q-12 -240 -22 -237 Q-65 -219 -93 -238Z',rust,outline,3.23)
 swipe(c,[[-90,-244,.22],[-56,-241],[-19,-245,.1]],3.68,peach)
 const loop='M-149 -107 L0 -118 A27 27 0 1 1 0 -64 L-149 -85 A11 11 0 0 1 -149 -107Z'
 path(c,loop,null,outline,5.8);path(c,loop,null,'#c3915a',1.79)
 at(c,0,bb,1,()=>{
  dot(c,0,0,23.5,null,outline,7.43);dot(c,0,0,23.5,null,saffron,1.79)
  for(let i=0;i<5;i++){c.rotate(TAU/5);line(c,0,0,0,22,outline,6.1)}
 },p.legs[0].phi)
 legs(c,p.legs[0],true);dot(c,0,bb,7.84,peach,outline,3.36)
 path(c,'M109 -253 C148 -262 143 -285 113 -283 L87 -281',null,outline,10.8)
 path(c,'M109 -253 C148 -262 143 -285 113 -283 L87 -281',null,'#79a2a1',4.8)
 path(c,'M127 -277 C174 -251 119 -216 165 -200',null,outline,2.6)
}
function plumage(c){
 const tail='M-133 -295 Q-175 -309 -236 -320 L-210 -304 Q-197 -291 -177 -289 L-209 -287 Q-176 -267 -127 -267 L-159 -255 Q-117 -247 -73 -260Z'
 path(c,tail,marine,outline,4.79)
 for(let j=0;j<4;j++)load(c,[[-216+j*15,-310+j*15,.08],[-185+j*14,-296+j*13],[-145+j*12,-292+j*10],[-122+j*10,-302+j*10,.13]],5.7,[j%2?slate:teal,blue,peach],50+j,4)
 const body='M-199 -328 C-124 -331 -118 -353 -37 -353 Q0 -353 -4 -376 C-14 -404 -16 -447 4 -462 Q38 -492 75 -456 L53 -411 C46 -385 110 -347 52 -279 C29 -245 -13 -229 -82 -244 C-105 -253 -166 -253 -199 -328Z'
 path(c,body,pigment(c,-75,-340,-57,-241,'#fff1b7','#f8d788','#e6b571','#86a08d'),outline,5.66)
 withState(c,()=>{
  c.clip(new Path2D(body))
  load(c,[[36,-439,.4],[28,-397],[50,-349],[54,-314],[14,-270],[-31,-256],[-116,-272,.12]],26,[mint,white,'#d49451',slate],82,10)
  load(c,[[23,-425,.09],[16,-384],[28,-352],[17,-318],[10,-287,.1]],16,[white,gleam,peach],94,6)
  load(c,[[-184,-297,.6],[-111,-269],[-73,-252],[-13,-248],[56,-275,.07]],15,[teal,'#caa85f',blue,'#9c9b74'],114,6)
  swipe(c,[[4,-444,.35],[-3,-412],[6,-382],[-11,-352],[-48,-344,.21]],6,teal)
  load(c,[[5,-429,.13],[2,-398],[8,-374],[1,-347,.2]],6.78,[slate,blue,white],263,4)
 })
 path(c,'M-204 -324 C-137 -312 -70 -379 -27 -341 C-4 -315 -29 -289 -72 -278 Q-152 -270 -204 -324Z',white,outline,3.6)
 for(let j=0;j<7;j++){
  const s=j/6
  const pts=[[-200+j*15,-324+7*j,.11],[-144+j*11,-316+5*j,1.3],[-110+j*11,-334+4*j],[-69+j*6,-345+5*j,.75],[-44+j*5,-341+5*j,.08]]
  load(c,pts,9.36,[j<2?teal:j<5?mint:'#daa063',j%2?blue:bone,saffron,'#597067'],427+j,4)
 }
 load(c,[[-175,-313,.1],[-122,-296],[-81,-301],[-39,-327,.16]],6.66,[white,teal,gleam],281,3)
}
function bill(c,v){
 const q=v*8.5
 const sac='M75 -433 Q209 -421 291 -405 C246 '+(-380+q)+' 210 '+(-368-q)+' 167 '+(-358+q*.7)+' C108 '+(-344-q)+' 94 -384 75 -433Z'
 path(c,sac,pigment(c,138,-423,150,-353,'#ffce59','#ff9536','#da452b','#a4322f'),outline,4.58)
 withState(c,()=>{
  c.clip(new Path2D(sac))
  for(let j=0;j<6;j++){
   const y=-359-j*5.3
   load(c,[[88+j*2,-422,.13],[111+j*4,y-12],[149+j*5,y+q*.55],[216+j*3,y-14-q*.36],[278,-403,.08]],4.57,[j%2?'#b03a28':'#ffbb44',orange,peach],21+j,4)
  }
 })
 const d='M68 -447 C109 '+(-455+q)+' 158 '+(-436-q)+' 212 -434 Q251 '+(-431+q)+' 292 -420 Q311 -414 305 -400 L298 -391 L292 -405 Q237 '+(-411+q)+' 183 -415 C150 '+(-417-q)+' 117 '+(-421+q)+' 85 -422 Q73 -428 68 -447Z'
 path(c,d,pigment(c,109,-448,104,-412,'#fff1a3','#ffb942','#d3622f'),outline,4.27)
 load(c,[[88,-443,.1],[131,-442+q*.27],[196,-431-q*.4],[231,-429+q*.24],[282,-419,.03]],5.8,[gleam,peach,white],82,3)
 swipe(c,[[86,-431,.07],[175,-422-q*.32],[235,-419+q*.35],[292,-409,.22]],2.98,rust)
 path(c,'M286 -421 Q312 -416 305 -400 L298 -391 Q289 -410 275 -407Z',vermilion,outline,2.2)
 oval(c,104,-441,6.55,2.45,ox)
}
function head(c,p,v){
 at(c,39,-418,1,()=>{
  c.translate(-39,418)
  path(c,'M2 -403 Q-3 -435 -27 -445 L-12 -448 Q-54 -452 -63 -480 Q-36 -466 0 -483 Q52 -509 84 -466 Q101 -453 82 -421 Q62 -401 38 -408',white,outline,4.43)
  for(let j=0;j<5;j++)load(c,[[-59+5*j,-477+4.4*j,.05],[-27+8*j,-470+2*j],[6+3*j,-481+6*j],[48-j*3,-480+3*j],[80,-466+2*j,.06]],6.6,[j%2?saffron:mint,j%2?orange:slate,gleam],22+j,3)
  load(c,[[-21,-459,.11],[12,-453],[12,-429],[25,-411,.08]],9,[mint,teal,white],42,4)
  load(c,[[25,-456,.17],[29,-436],[48,-419],[71,-420,.11]],7,['#d58849',slate,white],43,3)
  bill(c,v)
  path(c,'M36 -456 Q50 -478 71 -467 Q81 -460 82 -438 Q64 -424 45 -435Z',teal,outline,2.5)
  at(c,58,-450,1,()=>{
   dot(c,0,0,14,white,outline,3.21);dot(c,1.6,.1,9.94,saffron,ox,1.83)
   dot(c,4,0,7.36,outline);dot(c,6.6,-3.25,2.39,white)
   swipe(c,[[-15,-6,.13],[0,-14],[14,-7,.08]],3.87,outline)
  },0,p.blink)
 },p.nod)
}
function wing(c,p,u){
 const press=bell(u),lift=soft(1.41,1.74,u)*(1-soft(1.74,1.98,u)),x=100+22*press+12*lift,y=-282-17*press-31*lift
 const d='M-38 -333 Q-29 -357 -1 -345 C36 -323 45 '+(y-13)+' '+x+' '+(y-7)+' q13 6 5 14 q-8 4 -12 -1 q-7 5 -13 1 C37 '+(y+11)+' -8 -290 -31 -309 Q-43 -321 -38 -333Z'
 path(c,d,white,outline,4.05)
 for(let j=0;j<4;j++){
  const b=-334+5*j
  load(c,[[-28,-330+j*4,.14],[-1,b+9],[37,y-15+j*4],[71,y-7+j*3],[x-j*1.61,y-5+3*j,.22]],5,[j%2?mint:'#efc079',j%2?teal:orange,white],83+j,3)
 }
}
function chime(c,u){
 const tap=bell(u),t=u-2
 at(c,132,-282+tap*4,1,()=>{
  path(c,'M-19 -3 Q-16 -26 2 -25 Q16 -24 20 -3Z',saffron,outline,3.81)
  path(c,'M-15 -6 Q-7 -23 3 -21',null,white,3.12)
  line(c,-21,-1,22,-1,outline,4);dot(c,1,-26,4.1,outline)
 },Math.sin(t*49)*Math.exp(-Math.max(0,t)*5)*.14*(t>=0?1:0))
}
export function cyclist(c,p,s){
 const u=s.u,v=wobble(u)
 withState(c,()=>{
  c.lineCap='round';c.lineJoin='round'
  load(c,[[-297,4,.03],[-145,1],[0,7],[179,4],[278,8,.1]],19,['#301f2a9c','#1517227c','#2b2233a6'],85,6)
  cycle(c,p,v);chime(c,u)
  at(c,-46,-241+p.bounce,1,()=>{
   c.translate(46,241);cut(c,'feathers',[-252,-502,350,288],1.7,plumage)
   head(c,p,v);wing(c,p,u)
  },p.lean)
 })
}
