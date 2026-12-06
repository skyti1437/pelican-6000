import {rng,sheet,withState,alpha,rect,oval,dot,line,path,text,Song,Serif,Sans,TAU} from '../../kit/pen.js'
import {smooth,mix,clamp} from '../../beat/timeline.js'
import {ink,navy,blue,cyan,ice,pearl,pink,poly,ramp,glow,neon,gem,stone} from './glass.js'

let gallery,lettering,floorPlane,noise
const focus=501,horizon=502
function evening(c){
 const r=rng(73401)
 rect(c,-500,-70,2000,655,ramp(c,0,-70,0,559,'#372679','#7551c3','#c868cf','#ff8abe','#ffb0a5','#ffdba6'))
 glow(c,533,270,420,365,'#ffb3d7',.83)
 for(let i=0;i<260;i++){
  let x=-500+r()*2000,y=-40+r()*328,z=r()
  if(z>.93)gem(c,x,y,.16+.23*r(),r()*.2)
  else dot(c,x,y,.35+.77*r(),'#ffeaffaf')
 }
 // Thin streaks of light catch the undersides of the pink clouds.
 for(let [x,y,w] of [[-320,227,380],[245,270,188],[311,366,267],[765,146,194],[1022,294,332],[884,340,280],[100,75,165]]){
  for(let j=0;j<46;j++){
   let a=r()-.5,X=x+a*w,Y=y+19*r()+21*a,sz=(.3+r())*(.58-Math.abs(a))
   oval(c,X,Y,sz*w*.42,sz*(r()*22+5),j<31?'#f3aedf43':'#fff1d429',null,0,.015)
  }
  line(c,x-w*.35,y+20,x+w*.42,y+18,'#ffdfe988',1.7)
 }
 const x=538,y=226,R=146
 glow(c,x,y,286,286,'#fff2a2',.78)
 withState(c,()=>{
  c.beginPath();c.arc(x,y,R,0,TAU);c.clip()
  const g=ramp(c,x,y-R,x,y+R,'#fffbaa','#ffe6a8','#ffae9d','#ff799f','#f549ad')
  rect(c,x-R,y-R,2*R,R+8,g)
  for(let j=0;j<8;j++)rect(c,x-R,y+10+j*18,2*R,16.5-1.48*j,g)
 })
 for(let i=0;i<4;i++){
  const X=215+170*i,Y=370+10*i
  line(c,X-50,Y,X+57,Y,'#fff4e575',1.7)
 }
 // Sea, mountain silhouettes and irregular lights beyond the mall.
 for(let i=0;i<3;i++){
  let d=new Path2D()
  d.moveTo(-500,560)
  for(let x=-500;x<1510;x+=20+r()*38){
   let a=98*Math.exp(-Math.pow((x-509)/220,2)),y=387+34*i+33*Math.sin(x*.023+i)+26*r()+a
   d.lineTo(x,y)
  }
  d.lineTo(1510,560);d.closePath()
  path(c,d,['#b069bc','#964fba','#6149a8'][i])
 }
 rect(c,-500,horizon,2000,60,ramp(c,0,500,0,560,'#ffccba','#b783d1','#8f6ac0'))
 for(let i=0;i<270;i++){
  let x=230+r()*543,y=504+r()*42
  line(c,x,y,x+r()*47,y,r()>.5?'#ffe2dc89':'#b2dcff75',.65+r()*1.9)
 }
}
function column(c,x,s){
 withState(c,()=>{
  c.translate(x,horizon);c.scale(s,s)
  const g=ramp(c,-59,0,59,0,'#202166','#4f49b1','#797bef','#aba2ff','#f5daff','#db8bff','#974ae2','#462184')
  poly(c,[-55,-620,55,-620,64,176,-65,176],g)
  for(let j=0;j<10;j++){
   let a=-1.5+j*.326,X=Math.sin(a)*54,w=8*Math.cos(a)
   poly(c,[X,-620,X+w,-620,(X+w)*1.13,176,X*1.13,176],ramp(c,X,0,X+Math.max(1,w),0,'#402e8f67','#f8ffff4a','#241d6c61'))
  }
  for(let [y,R,h] of [[-646,90,23],[-619,79,18],[-599,69,18],[143,71,16],[158,82,20],[178,91,28]]){
   rect(c,-R,y,2*R,h,ramp(c,-R,y,R,y,'#292c81','#7a65d4','#edb5ff','#a464ee','#50259e'))
   poly(c,[-R,y,R,y,R-8,y-7,-R+8,y-7],y<0?'#494193':'#cca5ff')
   rect(c,-R,y+h-4,2*R,4,'#24216d')
  }
  neon(c,-81,168,80,168,4,cyan)
  neon(c,-66,-602,64,-602,3.7,pink)
  line(c,38,-569,42,136,'#ffdfedb5',2.5)
 })
}
function shop(c,x,X,a,b,i){
 // Display cases sit on a second perspective plane behind the columns.
 const flat=(t,h)=>[mix(x,X,t),horizon+mix(a,b,t)*h]
 function panel(t,u,m,n,col){
  poly(c,[...flat(t,m),...flat(u,m),...flat(u,n),...flat(t,n)],col)
 }
 function rail(t,u,v,w,col){const A=flat(t,v),B=flat(u,v);line(c,...A,...B,col,a*w)}
 const side=i%2
 panel(.14,.88,-344,134,ramp(c,x,horizon-160*a,X,horizon+154*a,'#2c2070','#443793','#402479','#53247c'))
 panel(.17,.86,-319,114,ramp(c,x,horizon-176*a,x,horizon+116*a,'#422576','#7847ad','#73439e','#493586'))
 for(let j=0;j<3;j++){
  const t=.17+j*.235,u=t+.22
  panel(t,u,-305,98,ramp(c,...flat(t,0),...flat(u,0),'#6149ce93','#795cdd57','#b386e088'))
  rail(t,u,-298,3,'#f8bcef')
  panel(t,t+.008,-305,98,'#6749a7')
  poly(c,[...flat(t,-248),...flat(u,-285),...flat(u,-191),...flat(t,-165)],'#eccaff1a')
  poly(c,[...flat(t,-134),...flat(u,-173),...flat(u,-154),...flat(t,-121)],'#efffff1b')
 }
 for(let j=0;j<3;j++){
  const t=.32+j*.19
  const [u,y]=flat(t,52),w=a*(j===1?30:22),z=j===1?57:22
  poly(c,[u-w,y+7,u-w,y-z*a,u+w,y-(z+7)*a,u+w,y],ramp(c,u-w,y,u+w,y,'#6338a4','#ffaae5','#997ff3'))
  poly(c,[u-w,y-z*a,u-w*.67,y-z*a-8*a,u+w*.92,y-z*a-9*a,u+w,y-z*a],ice)
  const h=y-z*a-9*a
  // Floating mineral displays in the shopfront glass.
  poly(c,[u,h-64*a,u-15*a,h-38*a,u,h-9*a,u+19*a,h-33*a],j%2?pink:'#68dbef')
  poly(c,[u,h-64*a,u-15*a,h-38*a,u,h-31*a],pearl)
  poly(c,[u,h-64*a,u+19*a,h-33*a,u,h-31*a],'#8a75e1')
  poly(c,[u,h-31*a,u-15*a,h-38*a,u,h-9*a],'#9962d3')
 }
 rail(.16,.86,103,5,'#d88bff')
 rail(.14,.88,126,5,side?'#ff8ff6':'#7ddafa')
 const [u,y]=flat(.51,-210)
 glow(c,u,y,58*a,43*a,side?'#5fffee':'#ff5ddd',.52)
 for(let j=0;j<3;j++){
  const v=u+(j-1)*20*a,z=y+Math.abs(j-1)*12*a
  neon(c,v-12*a,z+12*a,v,z-10*a,3.4*a,side?cyan:pink,.86)
  neon(c,v,z-10*a,v+11*a,z+11*a,3.4*a,side?cyan:pink,.86)
 }
}
function arcades(c,reverse){
 withState(c,()=>{
  if(reverse){c.translate(1000,0);c.scale(-1,1)}
  const layers=[1.12,.78,.565,.41,.30,.221,.165,.123,.091,.066]
  const spot=s=>500-904*s
  // Tiered lavender soffits, inset glass, and a light travelling down each retail arcade.
  poly(c,[-510,-100,4,-95,500,502,-510,562],'#382379')
  for(let i=layers.length-2;i>=0;i--){
   let a=layers[i],b=layers[i+1],x=spot(a),X=spot(b)
   let y=horizon-600*a,Y=horizon-600*b
   const F=horizon+193*a,G=horizon+193*b
   poly(c,[x,y,X,Y,X,G,x,F],ramp(c,x,y,X,F,'#20145e','#5d238c','#9954c9','#483893'))
   for(let j=0;j<5;j++){
    let p=j/5,u=mix(x,X,p)
    line(c,u,mix(y,Y,p)+97*mix(a,b,p),u,mix(F,G,p),j%2?'#674ebc':'#342778',4*a)
   }
   if(i<6)shop(c,x,X,a,b,i)
   // Each arch is drawn in the projected plane, with its inner edge picked out by neon.
   const L=horizon-285*a,R=horizon-285*b
   const f='M'+x+' '+F+' L'+x+' '+L+' C'+x+' '+(y-45*a)+' '+X+' '+(Y-45*b)+' '+X+' '+R+' L'+X+' '+G
   c.lineCap='butt';path(c,f,null,'#493788',47*a);path(c,f,null,'#b278df',25*a);path(c,f,null,'#fbacfa',9*a)
   path(c,f,null,'#ffdcff',2.6*a)
   for(let j=0;j<3;j++){
    let h=490+j*22
    line(c,x+46*a,horizon+h*a*.22,X-12*b,horizon+h*b*.22,'#27235c',5*a)
   }
   line(c,x,F,X,G,ice,4.6*a)
  }
  poly(c,[-590,-580,500,502,-575,-129],ramp(c,0,0,0,430,'#3d3cb0','#ab66dc','#502889'))
  for(let [z,t,w] of [[.58,'#39267d',22],[.67,'#aa8dff',11],[.72,'#da95fc',25],[.79,'#3c288d',26],[.83,'#6ef4ff',3.7],[.87,'#9655e1',13],[.96,'#ff8df0',5.8]]){
   poly(c,[500,502,-600,502-1100*z,-600,502-1100*z-w],t)
  }
  for(let i=layers.length-1;i>=0;i--)column(c,spot(layers[i]),layers[i])
 })
}
function canopy(c,x,base,up,w,lean,seed){
 const r=rng(seed)
 withState(c,()=>{
  c.translate(x,base)
  const X=t=>lean*(t+.27*Math.sin(3.6*t)),Y=t=>-up*t
  for(let i=0;i<27;i++){
   let v=i/27,q=(i+1)/27,R=w*(1.2-.7*v)
   poly(c,[X(v)-R,Y(v),X(v)+R,Y(v),X(q)+R*.83,Y(q)-1.2,X(q)-R*.85,Y(q)-1.2],i%3?'#38215f':'#28215c')
   poly(c,[X(v)-R,Y(v),X(v)-R*.4,Y(v)-4,X(q)-R*.2,Y(q),X(q)-R*.89,Y(q)],i%2?'#5d50ab':'#9f5bb9')
   line(c,X(v)+R*.85,Y(v),X(q)+R*.81,Y(q),'#ce55bf',w*.18)
  }
  c.translate(X(1),-up)
  // Each leaf has a curved midrib and a broken outline of alternating folded leaflets.
  for(let i=0;i<15;i++){
   const side=i%2?1:-1,v=(i%8)/7
   let R=w*(6+7.8*v+r()*3.6),H=w*(3.5+4.9*r()),to=w*(12*v-4.8+r()*5)
   let fn=t=>[side*(R*t+9*Math.sin(t*3.2)),to*t-H*Math.sin(t*Math.PI*.84)]
   const tint=i%4===0?['#423191','#7443b2','#f17be0','#b55bca']:i%4===1?['#15275d','#16568c','#289eae','#48e2d5']:['#271760','#263c89','#515bbc','#7958cb']
   let points=[[0,0]]
   for(let j=0;j<12;j++){
    let t=j/12,Q=(j+1)/12,[A,B]=fn(t),[D,E]=fn(Q)
    const size=w*(.08+1.77*Math.sin(t*Math.PI))*(1-.35*v)
    poly(c,[A,B-1,D,E+1,D+side*size*.84,E+size*(1.1+r()*1.6),A+side*size*.18,B+size*.44],tint[j%2])
    poly(c,[A,B,D,E,D-side*size*.13,E-size*.77,A-side*size*.11,B-size*.47],tint[2+j%2])
    poly(c,[D,E,D+side*size*.96,E+size*(1.4+r()*.4),A,B],tint[(i+j+1)%2])
    points.push([D,E])
   }
   const p=new Path2D()
   for(let [a,b] of points)p.lineTo(a,b)
   path(c,p,null,tint[2],Math.max(1,w*.082))
  }
 })
}
function planter(c,x,y,R){
 withState(c,()=>{
  c.translate(x,y)
  poly(c,[-R,-61,R,-61,R*.7,1,-R*.72,1],ramp(c,-R,0,R,0,'#392878','#6369cd','#dbdcff','#cc79df','#53398a'))
  poly(c,[-R,-61,-R*.65,-72,R*.76,-72,R,-61],'#e7bff4')
  poly(c,[-R*.85,-64,-R*.58,-68,R*.68,-68,R*.88,-64],'#21154d')
  neon(c,-R+4,-51,R-4,-51,3,cyan)
  neon(c,-R*.76,-7,R*.71,-7,2.3,pink)
 })
}
function ground(c){
 c.translate(500,-495)
 rect(c,-500,495,2000,594,ramp(c,0,500,0,1070,'#f28bce','#7142b6','#38369a','#262073','#381b74','#681e7a'))
 glow(c,498,536,425,352,'#ff9aeb',.57)
 glow(c,-194,878,466,254,'#24dbea',.24);glow(c,1202,923,400,360,'#63d5ff',.33)
 for(let i=0;i<35;i++){
  let x=-350+53*i
  const g=ramp(c,0,562,0,991,'#efb1ff2c','#8932a72c','#4ae4ea03')
  poly(c,[x,541,x+22,541,x+(x-500)*.7+103,1040,x+(x-500)*.7-35,1040],g)
 }
 // Floor reflections of the side galleries, below the vanishing line.
 for(let sign of [-1,1])for(let z of [1.12,.78,.565,.41,.3,.221,.165,.123,.091]){
  const X=focus+sign*904*z,y=horizon+z*206,w=z*100
  poly(c,[X-w,y,X+w,y,X+w*2,1065,X-w*1.73,1065],ramp(c,0,y,0,1031,'#999cfa80','#b257de43','#2a65df00'))
  line(c,X-w,y,X+w,y,'#9dfafea6',4*z)
 }
}
function brand(c,x,y,z){
 withState(c,()=>{
  c.translate(x,y);c.scale(z,z)
  for(let j=0;j<3;j++){
   const x=-33+j*19,y=19-7*j
   poly(c,[x,y,x+16,y,x+36,y-45,x+21,y-45],['#4934af','#745acb','#bc42bd'][j])
  }
  path(c,'M-34 27 Q-18 18 0 25 Q17 32 37 18',null,'#41349c',4)
 })
}
function title(c){
 const w=359,h=155
 line(c,31,0,31,68,'#e2fbff',2.4);line(c,310,0,310,68,'#e2fbff',2.4)
 c.translate(0,54)
 const p=poly(c,[2,13,15,0,w-15,0,w,15,w,h-13,w-14,h,14,h,2,h-12],ramp(c,1,0,w,h,'#d8ffffe8','#eedcffdb','#ffcaeadd'),ice,2)
 withState(c,()=>{
  c.clip(p)
  poly(c,[3,155,3,133,102,-12,202,-12,87,156],'#ffffff32')
  poly(c,[106,155,217,-12,246,-12,141,155],'#ffffff27')
 })
 for(let x of [31,310]){dot(c,x,11,3.6,'#7462c7');dot(c,x-1,10,1.2,ice)}
 text(c,'蒸汽波',21,83,58,Sans,'#ff73bd','left','900',6)
 text(c,'蒸汽波',18,80,58,Sans,'#332575','left','900',6)
 brand(c,281,54,.91)
 line(c,18,97,336,97,'#8763be',1.45)
 text(c,'VAPORWAVE',20,132,23,Sans,'#3a2b82','left','800',2.2)
 text(c,'2010 年代',332,132,22,Sans,'#4d378a','right','600',.7)
}
export function mall(){
 if(gallery)return
 gallery=sheet(2000,826,1.14,g=>{
  g.save();g.translate(500,70);evening(g);g.restore()
  g.globalCompositeOperation='destination-out';rect(g,0,572,2000,264,'#000')
  g.globalCompositeOperation='source-over'
  g.save();g.translate(500,70);arcades(g,false);arcades(g,true);g.restore()
  g.save();g.translate(500,70)
  for(let [x,y,w,h,lean,id] of [[19,600,6.8,258,26,960],[1113,627,10.5,359,-22,128],[-196,720,18,479,23,1326],[1274,720,19,499,-34,271]]){
   canopy(g,x,y-56,h,w,lean,id);planter(g,x,y,w*4.1)
  }
  g.restore()
 })
 lettering=sheet(368,221,1.41,title)
 floorPlane=sheet(2000,577,1.02,ground)
 noise=sheet(476,378,1,g=>{
  const r=rng(542),d=g.createImageData(476,378)
  for(let i=0;i<d.data.length;i+=4){
   const k=r()>.53?255:0;d.data[i]=k;d.data[i+1]=k;d.data[i+2]=k;d.data[i+3]=r()*12
  }
  g.putImageData(d,0,0)
  for(let y=0;y<378;y+=3)rect(g,0,y,476,1,'#24184c0a')
 })
}
export function atrium(c,s){
 const t=s.actorU
 c.drawImage(floorPlane,-500,495,2000,577)
 // The strip of neon at tyre height remains still at both picture seams.
 for(let j=-15;j<=15;j++){
  const x=focus+130*j
  neon(c,focus,horizon,x,1075,j%3===0?1.78:1.16,j%3===0?pink:cyan,.65)
 }
 const index=Math.floor(t*.65),phase=t*.65-index
 for(let j=1;j<26;j++){
  const y=horizon+437/(j-phase+.075)
  if(y>1070)continue
  const w=.72+.0035*(y-horizon)
  neon(c,-500,y,1500,y,w,(j+index)%2?cyan:'#ff9af7',.74)
 }
 neon(c,-500,805,1500,805,2.4,'#afebff',.92)
 neon(c,-500,813,1500,813,1.8,pink,.57)
 c.drawImage(gallery,-500,-70,2000,826)
 alpha(c,s.title??1,()=>{
  const left=s.freeze?24:17
  for(const x of [31,310])line(c,left+x,-70,left+x,35,'#e2fbff',2.4)
  c.drawImage(lettering,left,34,368,221)
 })
}
export function finish(c){c.save();c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(-500,-70,2000,1140);c.restore()}
