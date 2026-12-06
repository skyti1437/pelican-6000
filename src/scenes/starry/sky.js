import {rng,sheet,withState,alpha,rect,oval,dot,line,path,TAU} from '../../kit/pen.js'
import {smooth,mix,SPEED} from '../../beat/timeline.js'
import {wheel} from '../../rig/pose.js'
import {dark,ultra,cobalt,blue,lake,corn,slate,ice,moon,lemon,orange,flame,umber,milk,chalk,
 take,dab,drag,arcPaint,field,oilPath,ribbon,fleck} from './oil.js'
let night,amber,vortices,embers,fadeBrush,front
const stars=[[486,181,173],[805,180,123]]
const deep=[dark,'#092659','#0d2d61','#102b68','#143f86','#123e87','#0b2257',ultra],
 blues=[ultra,'#144184','#194884','#145690',cobalt,'#194884','#1a5ca7',blue,'#2d76b3'],
 lights=['#49a9ce',corn,'#3b8abe','#7398bc',lake,blue,'#7ac6ce'],
 pearl=[ice,'#b8d5cc','#63b8d0',slate,'#9ad0d1','#77b3d1',milk]
export function vortexAngle(u,small=false){
 // Gear ratio rises from 0.26 to 1, has two seconds of direct drive, then approaches 2.
 const a=Math.max(0,2-u),b=Math.max(0,u-4)
 return (66+u+.185*a*a+.235*b*b)*SPEED/wheel-(small?Math.PI/2:0)
}
function glow(c,x,y,r,colors){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 colors.forEach((z,i)=>g.addColorStop(i/(colors.length-1),z))
 rect(c,x-r,y-r,2*r,2*r,g)
}
function lamp(c,r,x,y,size,crescent=false){
 const z=size
 if(!crescent&&z<16){fleck(c,r,x,y,z*.42);return}
 glow(c,x,y,z*1.36,['#ffdc69db','#98b9a693','#438ab054','#20449000'])
 for(let j=0;j<16;j++){
  let rad=z*(1.16-.063*j),w=z*.105,rain=j<4?lights:j<8?[ice,slate,'#a7c6b6','#98c09a','#c9cf85']:j<13?['#bbbd67','#dbcd52','#f4d651',moon,'#90b583']:[orange,lemon,milk,moon]
  const a=r()*TAU
  arcPaint(c,r,x,y,rad,a,a+TAU*(.34+.65*r()),w*(.65+.55*r()),rain,.84)
 }
 if(crescent){
  const R=z*.55
  dot(c,x,y,R,lemon)
  field(c,r,[x-R,y-R,2*R,2*R],770,(g,q,X,Y)=>{
   let d=Math.hypot(X-x,Y-y)
   if(d>R*.98)return
   let col=Math.hypot(X-x+R*.37,Y-y+R*.27)<R*.83?['#1c4484','#245997','#366b9b','#31568c','#143d74']:[lemon,'#ffcb33',milk,moon,'#fadd59']
   dab(g,q,X,Y,Math.atan2(Y-y,X-x)+1.4,q()*16+11,3+q()*8,take(q,col))
  })
  for(let j=0;j<4;j++)arcPaint(c,r,x,y,R*(.95-.09*j),-.96,2.45,6.5,j%2?[chalk,moon,milk]:[moon,lemon],.82)
  arcPaint(c,r,x-R*.37,y-R*.27,R*.83,-.94,2.39,5,[moon,orange,lemon],.64)
 }else{
  for(let i=0;i<4;i++)arcPaint(c,r,x,y,z*(.12+i*.035),0,TAU,z*.087,[lemon,orange,moon,milk],.57)
  fleck(c,r,x,y,z*.13)
 }
}
function base(c){
 c.translate(500,70)
 const r=rng(44479),grad=c.createLinearGradient(0,-20,0,630)
 for(let [t,z] of [[0,'#06173e'],[.25,'#113275'],[.55,'#194583'],[.84,'#2772a0'],[1,'#73a6aa']])grad.addColorStop(t,z)
 rect(c,-500,-70,2000,770,grad)
 // The underpainting follows a field of currents. It bends around both centres and the moon.
 const magnets=[...stars,[1111,161,126],[-223,175,89],[165,358,60]]
 field(c,r,[-520,-85,2040,735],24500,(g,q,x,y,i)=>{
  let angle=.14+.42*Math.cos(x*.008+y*.005)+.24*Math.sin(y*.029+x*.0018)
  for(let [X,Y,R] of magnets){
   const a=Math.atan2(y-Y,x-X)+1.48,t=Math.min(1,1.36*R*R/((x-X)**2+(y-Y)**2+2))
   let delta=a-angle
   angle+=.5*t*Math.atan2(Math.sin(2*delta),Math.cos(2*delta))
  }
  const n=y+80*Math.sin(.007*x-.005*y)+45*q()
  let colors=n<209?deep:n<464?blues:n<573?lights:pearl
  if(x>0&&x<335&&y<260)colors=deep
  dab(g,q,x,y,angle+(q()-.5)*.34,(i<16500?32:14)+q()*33,(i<16500?7:3)+q()*7,take(q,colors))
 })
 // A rising, broken stream, split into a dark lower lip and flecks of cool light.
 const stream=t=>[t*1780-411,262+98*Math.sin(t*TAU*1.59-.73)-61*Math.sin(t*TAU*3-.8)-27*Math.cos(t*TAU*4)]
 const slip=(t,l)=>{let [x,y]=stream(t);return [x,y+l]}
 ribbon(c,r,t=>slip(t,79),1170,48,deep,47,9)
 ribbon(c,r,t=>slip(t,45),1980,51,blues,45,8.2)
 ribbon(c,r,stream,2590,64,lights,34,7.2)
 ribbon(c,r,t=>slip(t,-4),1070,19,pearl,32,4.9)
 ribbon(c,r,t=>slip(t,-30),630,16,[blue,ice,slate,lake],31,5.5)
 ribbon(c,r,t=>[t*1590-350,432-43*Math.cos(14*t)+17*Math.sin(t*49)],1470,39,[blue,cobalt,corn,'#8ac0ce','#669dcb'],35,6)
 for(let i=0;i<112;i++){
  let x=-489+r()*1950,y=-51+r()*470
  if(x>16&&x<330&&y<225)continue
  if(magnets.some(([a,b,f])=>Math.hypot(a-x,b-y)<f*.78))continue
  const size=1.2+r()**3*4.3
  fleck(c,r,x,y,size,r()>.62)
 }
 for(let [x,y,w] of [[-426,345,46],[-237,133,89],[-48,221,33],[172,335,49],[333,44,28],[345,279,24],
  [664,44,39],[638,315,9],[947,171,22],[1261,303,57],[1307,77,47],[1450,202,74]])lamp(c,r,x,y,w)
 lamp(c,r,1116,156,126,true)
 // Darken only the valley occupied by the lettering, keeping the surrounding currents visible.
 glow(c,138,134,238,['#061b46f2','#082154d7','#0822538f','#0a2a6100'])
 alpha(c,.42,()=>field(c,r,[4,46,299,156],404,(g,q,x,y)=>{
  dab(g,q,x,y,-.18+.29*Math.cos(x*.016),16+q()*36,4+q()*6,take(q,deep))
 }))
}
function whirl(z,n){
 const span=Math.ceil(z*1.6)
 return sheet(span*2,span*2,1.22,g=>{
  g.translate(span,span)
  const r=rng(8723+n)
  glow(g,0,0,z*1.13,['#205684e6','#18538CCC','#0f387391','#1a467700'])
  const arm=(t,j,dr=0)=>{
   const a=(1-t)*(n?6.2:7.17)+j+dr*.05
   const R=z*(.045+.975*Math.pow(Math.max(0,t),1.19))+dr
   return [Math.cos(a)*R,Math.sin(a)*R*.93]
  }
  for(let i=0;i<2;i++){
   const a=i*Math.PI+.3
   ribbon(g,r,t=>arm(t,a,-7),870,z*.24,deep,z*.19,z*.065)
   ribbon(g,r,t=>arm(t,a),860,z*.17,blues,z*.176,z*.071)
   ribbon(g,r,t=>arm(t,a,.9),690,z*.145,lights,z*.184,z*.054)
   ribbon(g,r,t=>arm(t,a,1.75),435,z*.088,i?[blue,ice,corn,slate]:pearl,z*.142,z*.035)
   ribbon(g,r,t=>arm(t,a,2.39),140,z*.05,i?[slate,lake,ice]:[ice,milk,'#c2d1a7',slate],z*.126,z*.025)
  }
  const w=z*.32
  glow(g,0,0,w*1.5,['#ffe787f6','#f2ca5267','#cfa22800'])
  for(let j=0;j<7;j++)arcPaint(g,r,0,0,w*(.87-j*.11),r()*2,5+r()*1.3,w*.163,j<2?[ice,'#a7b793','#dbca74']:[lemon,moon,orange,milk],.73)
  fleck(g,r,1,1,w*.23)
  // A single yellow stud at the bend makes the direction and rate of turn easy to read.
  const p=arm(.8,.3,2)
  glow(g,p[0],p[1],z*.144,['#ffef96b8','#ffe37550','#ffea8100'])
  fleck(g,r,p[0],p[1],z*.057)
 })
}
function horizon(g){
 g.translate(500,20)
 const r=rng(30041)
 for(let j=0;j<3;j++){
  let fn=t=>[t*2072-542,391+j*49+55*Math.sin(12*t+j*.49)-91*t+19*Math.sin(t*31+j*.1)]
  ribbon(g,r,fn,1890,68,['#86322e','#b33f26','#ad4532','#b75228','#dc6440'],64,13)
  ribbon(g,r,fn,1590,39,[flame,orange,'#ed7733','#f0a448','#f5a550'],46,9)
  ribbon(g,r,fn,525,16,[orange,'#edb559',moon],41,4.4)
 }
}
export function mixSky(){
 if(night)return
 night=sheet(2000,770,1.13,base)
 vortices=stars.map(([x,y,z],j)=>whirl(z,j))
 amber=sheet(2000,660,.94,horizon)
 // A ragged ochre front follows the long strokes, removing the cool underpainting gradually.
 front=sheet(2000,660,.94,()=>{})
 fadeBrush=sheet(514,660,1,g=>{
  const im=g.createImageData(514,660),r=rng(7351)
  let burr=0
  for(let y=0;y<660;y++){
   burr=.82*burr+(r()-.5)*15
   const mid=245+.125*(y-325)+48*Math.sin(y*.033)+14*Math.sin(y*.14)+burr
   for(let x=0;x<514;x++)im.data[4*(y*514+x)+3]=255*(1-smooth(mid-105,mid+114,x+6*r()))
  }
  g.putImageData(im,0,0)
 })
 embers=sheet(88,88,1.38,g=>{
  const r=rng(601)
  glow(g,44,44,42,['#ffef89ee','#f2cc4455','#ffef8900'])
  for(let i=0;i<3;i++)arcPaint(g,r,44,44,7+3.5*i,r()*3,TAU+r(),3.7,[moon,lemon,milk],.4)
  fleck(g,r,44,44,8)
 })
}
export function spark(c,x,y,z,brightness=1){
 const w=88*z
 alpha(c,brightness,()=>c.drawImage(embers,x-w/2,y-w/2,w,w))
}
export function sky(c,s){
 const u=s.u,appear=smooth(.15,1.82,u),exit=smooth(4.06,6.2,u)
 c.drawImage(night,-500,-70,2000,770)
 for(let j=0;j<2;j++){
  const [x,y,z]=stars[j],t=vortexAngle(u),b=vortexAngle(u,true),r=2*Math.ceil(1.6*z)
  const push=1+.05*Math.sin(u*3.1+j*.76)
  alpha(c,(.54+.46*appear)*(1-.82*exit),()=>{
   c.translate(x,y);c.scale((1+.65*exit)*push,(1-.53*exit)*push)
   c.rotate(t);c.drawImage(vortices[j],-r*.5,-r*.5,r,r)
  })
  for(let i=0;i<4;i++){
   const a=b+j*.27+.2*i,z1=z*(.51+.045*i)
   spark(c,x+Math.cos(a)*z1,y+Math.sin(a)*z1,(.35-.064*i)*push,1-.86*exit)
  }
 }
 if(u>4.23){
  // The next painting enters as opaque brushwork along the horizon, with a feathered front.
  const edge=2200-2730*smooth(4.23,6.03,u)
  const g=front.getContext('2d')
  withState(g,()=>{
   g.clearRect(0,0,2000,660)
   g.drawImage(amber,0,0,2000,660)
   if(edge>0)g.clearRect(0,0,edge+1,660)
   g.globalCompositeOperation='destination-out'
   g.drawImage(fadeBrush,edge,0,514,660)
  })
  c.drawImage(front,-500,-20,2000,660)
 }
}
