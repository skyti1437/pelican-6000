import {rng,sheet,line,path,oval,dot,rect,withState,alpha,TAU} from '../../kit/pen.js'
import {dark,night,ultra,cobalt,blue,lake,corn,slate,ice,moon,lemon,orange,flame,umber,milk,chalk,grass,
 take,dab,drag,arcPaint,field,oilPath,ribbon,fleck} from './oil.js'

const mountain=['#173160','#183b72','#275583','#315d88','#4376a0','#478faa'],
 middle=['#12224b','#0c2148','#102953','#122d58','#18386c','#164875','#22426b'],
 pine=['#081828','#081928','#102528','#102829','#16383b','#1f4b45','#1a3c44','#173c42'],
 grassland=['#153537','#294c44','#284644','#28585f','#527658','#266467','#142e36'],
 roofs=['#0f223b','#233555','#2c4262','#4b4050','#634347','#2f4360'],
 amber=['#e79729','#f1af38',orange,lemon,moon]

function ridge(c,r,fn,paint,base,slope){
 const d=new Path2D()
 d.moveTo(-510,1070)
 for(let x=-510;x<1520;x+=4)d.lineTo(x,fn(x))
 d.lineTo(1520,1070);d.closePath()
 path(c,d,base)
 withState(c,()=>{
  c.clip(d)
  for(let j=0;j<4480;j++){
   let x=-520+r()*2030,y=fn(x)+r()*173
   let a=Math.atan2(fn(x+7)-fn(x-7),14)
   dab(c,r,x,y,a+(r()-.5)*slope,13+r()*32,4+r()*9,take(r,paint))
  }
 })
 for(let x=-514;x<1510;x+=5+r()*8){
  let y=fn(x),Y=fn(x+19)
  drag(c,r,x,y,x+24,Y,4+r()*7,take(r,paint))
 }
}
function hills(c,r){
 const A=x=>471+31*Math.sin(x*.016)+25*Math.cos(x*.009)+13*Math.sin(x*.032)-101*Math.exp(-((x+161)**2)/50630)-94*Math.exp(-((x-1122)**2)/61010)
 const B=x=>522+18*Math.sin(x*.01)+30*Math.cos(x*.021)+9*Math.sin(x*.043)-60*Math.exp(-((x-796)**2)/55400)
 const C=x=>573+30*Math.sin(.015*x-1)+28*Math.cos(.007*x)+13*Math.sin(.033*x)
 ridge(c,r,A,mountain,'#2c5481',.38)
 ribbon(c,r,t=>[t*2000-500,A(t*2000-500)+8],620,13,[slate,blue,corn,lake],27,5.2)
 ridge(c,r,B,middle,'#173657',.32)
 ridge(c,r,C,[...pine,...middle],'#0f2944',.32)
 for(let i=0;i<700;i++){
  let x=-470+r()*1940,y=C(x)+48+r()*93
  dab(c,r,x,y,-1.46+r()*.52,5+r()*23,3+r()*6,take(r,pine))
 }
}
function windowPane(c,r,x,y,w,h,lit){
 const gold=lit?take(r,amber):take(r,[dark,'#0b1c35','#05202e'])
 if(lit){
  let g=c.createRadialGradient(x,y,0,x,y,1.7*h)
  g.addColorStop(0,'#ffc4499e');g.addColorStop(1,'#fa901400');rect(c,x-h*2,y-2*h,4*h,4*h,g)
 }
 drag(c,r,x-1,y-h*.63,x+1,y+h*.61,w+3,night)
 drag(c,r,x,y-h*.5,x+1,y+h*.51,w,gold)
 if(lit){
  drag(c,r,x-w*.12,y-h*.46,x+w*.15,y+h*.32,w*.47,milk)
  drag(c,r,x-w*.8,y+h*.53,x+w*.85,y+h*.65,1.94,orange)
 }
}
function house(c,r,x,y,w,z,face){
 withState(c,()=>{
  c.translate(x,y);c.scale(w/85*face,w/85*z)
  c.rotate((r()-.5)*.055)
  const warm=r()<.2,roof=take(r,roofs),front=warm?'#87714f':take(r,['#557591','#426886','#5b7e8e','#31567a','#627c8e'])
  const floor=warm?['#865034','#a37349','#704b3e','#be8b51']:[front,lake,slate,'#63939c','#345d74']
  oilPath(c,r,'M-2 -2 L0 -48 L18 -72 L43 -45 L42 2Z',front,night,2,[-6,-75,54,77],72,(g,q,X,Y)=>{
   dab(g,q,X,Y,1.53+(q()-.5)*.34,q()*21+7,3+q()*7,take(q,floor))
  })
  oilPath(c,r,'M42 -46 L87 -52 L86 -5 L42 2Z','#173650',night,2,[37,-54,53,61],50,(g,q,X,Y)=>{
   dab(g,q,X,Y,1.5+q()*.27,7+q()*12,2.3+q()*6,take(q,middle))
  })
  oilPath(c,r,'M15 -72 L64 -80 L93 -51 L41 -43Z',roof,night,2,[11,-82,89,43],55,(g,q,X,Y)=>{
   dab(g,q,X,Y,.93+(q()-.5)*.23,8+q()*17,4+q()*4,take(q,[roof,roof,...roofs]))
  })
  drag(c,r,-5,-42,17,-72,6,night);drag(c,r,18,-71,45,-42,6,night)
  drag(c,r,16,-72,63,-80,3.2,take(r,[lake,corn,slate,blue,'#9f7c46']))
  drag(c,r,37,-43,91,-51,5,night)
  if(r()<.4){drag(c,r,56,-74,55,-88,9,dark);drag(c,r,53,-88,63,-89,3,slate)}
  windowPane(c,r,11,-25,8,16,r()<.76)
  windowPane(c,r,30,-22,9,17,r()<.53)
  windowPane(c,r,58,-25,7,13,r()<.48);windowPane(c,r,75,-29,8,15,r()<.62)
  if(r()<.4)windowPane(c,r,19,-48,6,8,r()<.76)
 })
}
function tower(c,r,x,y){
 withState(c,()=>{
  c.translate(x,y);c.rotate(-.015)
  oilPath(c,r,'M-37 -3 L-34 -142 L-16 -159 L22 -160 L32 -5Z','#1a3553',night,3,[-38,-164,78,171],310,(g,q,X,Y)=>{
   dab(g,q,X,Y,1.54+q()*.12,13+q()*23,3+q()*7,take(q,X<1?['#385576','#547d94','#738e99','#476785','#214a70']:middle))
  })
  for(let h of [-132,-90])for(let u of [-23,-8,13])windowPane(c,r,u,h,8,h===-90?11:21,h===-132)
  oilPath(c,r,'M-40 -149 Q-16 -170 -5 -250 Q9 -177 36 -158 L9 -147 L-7 -154Z','#061629',night,4,[-40,-251,77,112],220,(g,q,X,Y)=>{
   dab(g,q,X,Y,1.55-X*.012,q()*36+14,2+q()*5,take(q,[night,night,ultra,'#274763']))
  })
  drag(c,r,-4,-243,-22,-176,3.7,lake)
  drag(c,r,-24,-174,-40,-151,3,corn)
  drag(c,r,-5,-242,-4,-270,3,night)
  drag(c,r,-13,-261,5,-260,3,night)
  drag(c,r,-32,-76,26,-82,5,ultra)
 })
}
function cypress(c,r,x,bottom,h,w){
 withState(c,()=>{
  c.translate(x,bottom);c.scale(w/114,h/478)
  // Nested flames of foliage, each bent by the same west wind.
  const contour=t=>[10*Math.sin(4.2*t)+7*Math.cos(11*t)+6*Math.sin(23*t)+14*t,-478*t]
  const d=new Path2D()
  for(let side of [-1,1]){
   for(let j=0;j<=140;j++){
    let t=side===-1?j/140:1-j/140,[X,Y]=contour(t)
    const b=Math.pow(1-t,.58)*(49+18*Math.sin(18*t+side)+12*Math.sin(40*t+side*.7))
    d.lineTo(X+b*side,Y)
   }
  }
  d.closePath();path(c,d,'#061522')
  for(let j=0;j<24;j++){
   const side=j%2?1:-1,a=r()*.81,width=1-a
   const branch=t=>{
    const v=a+(1-a)*t*.5,[X,Y]=contour(v)
    return [X+(28+rSeed(j,t)*29)*side*width+.22*t*side*width*60,Y+4*Math.sin(4*t+j)]
   }
   ribbon(c,r,branch,19,13,pine,24,7)
  }
  withState(c,()=>{
   c.clip(d)
   field(c,r,[-91,-486,183,515],2600,(g,q,X,Y)=>{
    let t=-Y/478,x=X-contour(t)[0]
    let col=x<0?pine:[night,'#061826','#0b1e26','#081b26','#0c262b','#102729']
    dab(g,q,X,Y,-1.57+Math.sin(X*.048-t*18)*.25,16+q()*38,3+q()*11,take(q,col))
   })
  })
  for(let j=0;j<26;j++){
   const t0=r()*.7,side=j%3===1?1:-1
   const vein=t=>{
    const u=t0+t*(1-t0)*.84,[X,Y]=contour(u)
    return [X+side*(1-u)*((j%4)*11+14*Math.sin(u*20+j)),Y]
   }
   ribbon(c,r,vein,19,4.5,j%3?[grass,'#1e443a','#346059','#1b3e43']:['#364b42','#265061','#25545f'],27,3.7)
  }
 })
}
function rSeed(j,t){return .5+.5*Math.sin(j*.42+t*7)}
function bank(c,r,x0,y0,w,scale){
 for(let j=0;j<Math.ceil(11*w/scale);j++){
  const x=x0+w*r(),n=.65+.55*Math.sin(x*.021)+.4*Math.cos(x*.078),b=y0+8*Math.sin(x*.026)
  const y=b-(r()**.6)*scale*Math.max(.22,n)*34
  const a=-1.9+.71*Math.sin(.09*x)+.8*(r()-.5)
  dab(c,r,x,y,a,(8+r()*20)*scale,(2+r()*6.5)*scale,take(r,j<w*6?pine:grassland))
  if(r()<.016)dab(c,r,x,y,a,9,4.1,take(r,[lemon,ice,orange,'#a2a947']))
 }
}
function lane(c,r){
 const gr=c.createLinearGradient(0,731,0,1070)
 for(let [t,col] of [[0,'#153248'],[.19,'#347087'],[.31,'#2f556f'],[.62,'#1b3553'],[1,'#071a34']])gr.addColorStop(t,col)
 rect(c,-500,740,2000,345,gr)
 field(c,r,[-548,728,2096,365],9800,(g,q,x,y)=>{
  const lit=.42*Math.sin(x*.019+y*.035)+.38*Math.cos(x*.006-y*.015)+.2*q()
  const col=y<798?[...pine,...grassland]:y<847?[slate,'#577a91','#427094','#336786','#379092']:y<951?[...middle,grass,cobalt]:pine
  dab(g,q,x,y,-.05+.08*Math.cos(x*.017+y*.016)+(q()-.5)*.18,16+q()*48,3+q()*10,take(q,col))
  if(lit>.35&&q()<.46&&y>794&&y<926)dab(g,q,x,y,.027,10+q()*44,1.6+q()*6,take(q,['#ae8c47','#918959','#5d896c','#849da4','#c69948']))
 })
 for(let j=0;j<4;j++)ribbon(c,r,t=>[t*2040-520,806+j*4+Math.sin(7*t)*1.7],320,4,j%2?[lightOchre,slate,lake]:[ultra,'#24455b',dark],31,3.1)
 bank(c,r,-500,756,2000,.78)
 bank(c,r,-500,998,2000,1.35)
 bank(c,r,-500,1058,2000,1.7)
}
const lightOchre='#af9a5d'
export function paintValley(c){
 c.translate(500,-193)
 const r=rng(813907)
 hills(c,r)
 for(let j=0;j<2;j++){
  for(let x=-487;x<1490;){
   let w=26+r()*39,y=612+j*56+22*Math.sin(x*.008+j)+r()*12
   if(x<245||x>780||j===0)house(c,r,x,y,w,.74+r()*.45,r()>.36?1:-1)
   x+=w*.93+r()*25
  }
 }
 tower(c,r,-77,627)
 bank(c,r,-500,693,2000,1.13)
 for(let x=-501;x<1480;){
  const w=44+r()*68
  if(x<236||x>795)house(c,r,x,703+16*Math.sin(x*.013)+r()*28,w,.82+r()*.34,r()>.25?1:-1)
  x+=w*.87+r()*18
 }
 for(let [x,y,h,w] of [[-302,724,247,70],[-256,746,133,48],[1417,703,368,131],[1222,716,193,77],
   [944,731,305,68],[1098,744,372,79],[1002,738,538,138],[1061,730,273,97],[904,735,164,66]]){
  cypress(c,r,x,y,h,w)
 }
 lane(c,r)
}
