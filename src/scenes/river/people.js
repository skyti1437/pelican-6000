import {line,path,rect,oval,alpha,sheet,dot,TAU,withState,rng} from '../../kit/pen.js'
import {clamp,mix,soft,smooth} from '../../beat/timeline.js'
import {bridgeY} from '../../beat/stage3.js'
import {nib,wash,stamp} from '../../kit/ink.js'
import {at,ink,red,teal,silk,dark,pale,poly,timber} from './quay.js'
const skin='#d9aa6d',shadow='#5e4330',night='#302923',cream='#f2dfb7'
const colors=['#795945','#a74f34','#425f56','#555665','#c69253','#af6d48','#8a7046','#69827a','#dac59c','#8a4435']
function shade(c,x,y,z,col){
 at(c,x,y,z,()=>{
  line(c,0,8,0,89,ink,3.4)
  line(c,0,2,0,88,pale,1.1)
  path(c,'M-58 9 Q-49 -9 0 -18 Q43 -15 58 8 Q7 22 -58 9Z',col,ink,1.8)
  for(let i=-5;i<=5;i++){
   let x=i*10.6,y=15-i*i*.22
   path(c,'M0 -17 Q'+(x*.7)+' -7 '+x+' '+y,null,'#643621',1)
   path(c,'M1 -15 Q'+(x*.7+5)+' -7 '+(x+2)+' '+y,null,'#ffdd8b',.9)
  }
  dot(c,0,-19,3.3,ink);dot(c,0,-20,1.8,pale)
 })
}
function hamper(c,x,y,w){
 at(c,x,y,w,()=>{
  line(c,-14,0,0,-29,ink,1.3);line(c,14,0,0,-29,ink,1.3)
  poly(c,[[-14,0],[-10,19],[11,19],[14,0]],'#bb8647',ink,1.65)
  oval(c,0,0,14,3.3,'#725433',ink,1.4)
  for(let i=-2;i<=2;i++)line(c,i*5.5,2,i*4.2,18,ink,.8)
  for(let i=1;i<5;i++)line(c,-13+i*.5,3+i*3,13-i*.5,3+i*3,'#eac887',1.5)
 })
}
function head(c,look,id,tilt){
 const v=clamp(look,-1,1),side=v<0?-1:1
 withState(c,()=>{
  c.translate(v*2,-78);c.rotate(tilt)
  oval(c,0,-1,9.7,11.7,night,ink,1.8)
  const face=new Path2D()
  face.moveTo(-6+v*2,-5);face.quadraticCurveTo(-7+v*6,12,v*4,12)
  face.quadraticCurveTo(8+v*6,11,7+v*2,-5);face.quadraticCurveTo(v*5,-9,-6+v*2,-5)
  path(c,face,skin,ink,1.1)
  dot(c,v*6,1,1.25,night)
  if(Math.abs(v)<.6)dot(c,-4+v*5,1,1,night)
  path(c,'M'+(v*7)+' 1 l'+(2*v)+' 4 l'+(-2*v)+' .3',null,night,.95)
  line(c,v*6-2,7.3,v*6+2,7,night,.88)
  oval(c,-v*6-1,2.4,2.4,3,skin,ink,.92)
  if(id%5===0)path(c,'M-5 6q7 6 13 1l-3 15q-6 -1 -10 -16',night)
  if(id%4===1){
   dot(c,-v*7,-12,6,night);dot(c,-v*7,-12,3.4,'#483224')
   line(c,-12,-10,8,-16,'#cf974a',2.1)
   dot(c,-10,-12,2.3,red)
  }else if(id%4===2){
   path(c,'M-19 -3 Q-13 -9 0 -18 Q11 -8 19 -3 Q0 1 -19 -3Z','#c49555',night,1.75)
   for(let j=-2;j<=2;j++)line(c,0,-16,6*j,-4,'#704930',.86)
  }else if(id%4===0){
   path(c,'M-11 -4L-10 -12 Q-7 -19 5 -15L10 -10 L11 -5Z',night,ink,1.4)
   line(c,-18,-9,18,-9,night,2.55);line(c,-10,-5,9,-5,'#836f4f',1)
  }else{
   path(c,'M-9 -6 Q-4 -19 7 -11L11 -7 Q2 -7 -9 -5L-17 -1L-10 -9Z',cream,ink,1.2)
  }
 })
}
function human(c,id,u,look,mode='walk',raise=0){
 const dress=colors[id%colors.length],phase=u*5.5+id,pace=mode==='walk'||mode==='load'?1:.11
 for(let j=0;j<2;j++){
  let a=phase+j*Math.PI,kx=(j?1:-1)*4+7*Math.cos(a)*pace,ky=-Math.max(0,Math.sin(a))*5*pace
  path(c,'M'+(j*9-4)+' -29 L'+kx+' '+(ky-2),null,night,6);line(c,kx-2,ky-1,kx+6,ky,night,3.9)
  line(c,kx-1,ky-10,kx+.1,ky-3,'#ded0ae',2.4)
 }
 c.save();c.translate(0,1.1*Math.sin(phase*2)*pace)
 path(c,'M-8 -67 Q-16 -62 -13 -48 Q-11 -34 -21 -15 Q-10 -8 2 -11 Q13 -12 20 -15 Q13 -32 11 -48 Q17 -63 6 -68Z',dress,night,1.72)
 path(c,'M-8 -68L-2 -56L7 -68L11 -65L-4 -48L-11 -65Z',cream,ink,1.27)
 path(c,'M-12 -47L11 -48L12 -43L-12 -42Z',shadow,night,.86)
 path(c,'M-11 -42 Q-11 -26 -15 -20 M-6 -33 Q-2 -21 -6 -14 M8 -41 L12 -21',null,'#4c392bc4',1.06)
 path(c,'M-15 -16 Q-5 -11 15 -16',null,'#edd09c',1.6)
 head(c,look,id,look*.05-raise*.36)
 if(mode==='load'){
  path(c,'M-44 -57 Q-30 -68 -6 -62 Q16 -67 42 -57',null,ink,3.25)
  hamper(c,-43,-28,.91);hamper(c,42,-28,.91)
 }
 let px=mode==='load'?19:mode==='parasol'?16:mode==='call'?26:mode==='pole'?28:11
 let py=mode==='load'?-60:mode==='parasol'?-51:mode==='call'?-51-21*raise:mode==='pole'?-46-24*raise:-45
 path(c,'M-8 -62 Q-17 -56 -5 -39 Q-2 -37 '+(px-2)+' '+(py+7)+' L'+(px+1)+' '+(py-4)+' Q4 -47 1 -59',dress,night,1.5)
 line(c,px-4,py+6,px-1,py-3,cream,2);dot(c,px+1,py,3.6,skin,ink,1.2)
 if(mode==='parasol')shade(c,15,-114,.86,id%2?red:'#c29249')
 if(mode==='pole')line(c,px+29,py-53,px-44,29,ink,3)
 c.restore()
}
function figure(c,x,y,k,id,t,side,mode,arrival){
 const v=smooth(arrival-.23,arrival+.18,t)*(1-smooth(arrival+1.52,arrival+2.4,t))
 const look=1-2*v
 oval(c,x,y+1,21*k,3.3*k,'#75583b49')
 at(c,x,y,k,()=>human(c,id,t,look,mode,mode==='call'?v:0),side)
}
const promenade=[
 [-237,1.17,2,1,'load'],[-165,1.15,4,1,'call'],[-86,.93,8,-1,'still'],[-32,1.02,3,1,'still'],[7,.88,6,-1,'still'],
 [101,.96,1,-1,'parasol'],[154,.83,8,-1,'call'],[194,.59,5,-1,'still'],[255,.85,4,-1,'walk'],[300,.88,7,-1,'call'],
 [354,.82,2,-1,'still'],[406,.67,3,1,'walk'],[586,.7,9,1,'call'],[642,.94,6,1,'load'],
 [719,.85,1,1,'still'],[778,.72,5,1,'call'],[842,.95,9,1,'parasol'],[891,.83,3,1,'still'],
 [962,1.01,2,1,'walk'],[1024,1.12,7,1,'load'],[1092,1.23,5,-1,'parasol'],[1141,1.14,1,-1,'call'],[1218,1.27,8,-1,'walk'],[1314,1.14,3,1,'load']
]
export function people(c,s){
 const t=clamp(s.u,-1,7)
 for(const [x,k,id,side,mode] of promenade){
  const a=clamp(x*.0048+.52,.34,5.3)
  const X=x+(mode==='walk'||mode==='load'?(t-3)*5.6*side:0)
  const y=bridgeY(X)-22+(id%3)*3
  figure(c,X,y,k,id,t,side,mode,a)
 }
}
export function quayPeople(c,s){
 const t=clamp(s.u,-1,7)
 // Each group stands on a different landing, clear of the banners and stilts.
 const spots=[[100,575],[128,555],[158,537],[181,519],[207,508],[245,476],[281,449],[774,462],[793,484],[827,505],[848,538],[824,523],[110,560],[864,570]]
 spots.forEach(([x,y],i)=>figure(c,x,y,.41+.12*((y-420)/150),3+i,t,i%2?1:-1,i===3||i===8?'parasol':'still',2+i*.09))
}
function barge(c,t,distant=false){
 const wake=rng(863),v=soft(2.6,3.31,t)*soft(4.82,4.23,t)
 for(let i=0;i<28;i++){
  let x=-185+wake()*412,y=1+wake()*36
  line(c,x,y,x+14+wake()*48,y-1,i%4?'#f3e8bf99':'#393f3052',1.5)
 }
 path(c,'M-222 -67 Q-177 -45 1 -48 Q173 -45 223 -73 L199 -23 Q162 7 -133 6 L-189 -12Z','#875c3d',ink,3)
 path(c,'M-220 -68 Q-27 -32 221 -72 L189 -37 Q-56 -14 -197 -42Z','#bd8952',ink,2.3)
 for(let i=0;i<=6;i++){
  path(c,'M'+(-194+i*3)+' '+(-47+i*6.2)+' Q-58 '+(-22+i*7.6)+' '+(210-i*3)+' '+(-51+i*5.2),null,i%2?'#392b20':'#d3a162',i%2?1.2:1.6)
 }
 for(let j=0;j<17;j++){
  const x=-176+j*22
  line(c,x,-44-.00045*x*x,x+1,-24-.00045*x*x,ink,1.9);dot(c,x,-27-.00045*x*x,2.15,pale)
 }
 for(let i=0;i<5;i++){
  const x=-99+i*35,y=-51
  poly(c,[[x,y],[x+35,y+1],[x+35,y-53],[x,y-53]],i%2?'#a47143':'#b4804c',ink,2.1)
  for(let j=0;j<4;j++)line(c,x+6+j*8,y-47,x+6+j*8,y-17,ink,3.7)
  line(c,x+1,y-32,x+34,y-32,pale,1.2)
 }
 path(c,'M-124 -88Q-118 -136 -73 -139 L40 -137 Q81 -135 95 -86Z','#c59658',ink,2.6)
 for(let j=0;j<28;j++){
  let x=-117+j*7.4,h=47*Math.sqrt(1-((x+17)/110)**2)
  path(c,'M'+x+' -89q-1 -24 12 '+(-h),null,j%4?'#83572e':'#432f22',j%4?1.35:2.3)
 }
 for(let j=0;j<3;j++)line(c,-98+j*5,-103-j*12,78-j*6,-103-j*12,'#e1b772',1.34)
 line(c,-125,-87,97,-86,ink,4.4)
 at(c,-151,-54,.82,()=>human(c,6,t,1-2*v,'pole',v),-1)
 at(c,130,-53,.63,()=>human(c,5,t,1,'still',v))
 line(c,165,-57,210,-43,ink,3);line(c,206,-43,258,-12,ink,2.5)
 if(distant){
  line(c,87,-57,82,-343,ink,4.3)
  path(c,'M80 -332 Q-1 -252 7 -163L82 -155Z',cream,ink,2.8)
  for(let j=0;j<8;j++)line(c,77,-173-j*20,10+j**1.45*4,-181-j*18,ink,1.6)
  path(c,'M82 -341l68 8 -30 5 14 12 -52 -5Z',red,ink,1.8)
 }
}
export function boats(c,s,foreground=false){
 const t=clamp(s.u,-2,8)
 if(foreground){
  at(c,493+(t-3)*19.3,939+1.7*Math.sin(t*2.1),.87,()=>barge(c,t))
 }else{
  for(let [x,y,scale,d] of [[378,390,.129,1],[647,436,.202,-1],[287,569,.255,1],[732,583,.204,-1]]){
   at(c,x+(t-3)*d*scale*32,y+Math.sin(x+t*1.8)*1.2,scale,()=>barge(c,t,scale<.22),d)
  }
 }
}
