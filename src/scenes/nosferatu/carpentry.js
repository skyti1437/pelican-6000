// Flats, treads and the cut-out moon are built in one continuous camera space.
// Raising that space at the last landing keeps the screen at the road height.
import {dot,line,oval,path,rect,rng,sheet,withState} from '../../kit/pen.js'
import {noise,fracture,through} from '../../kit/ink.js'

const night='#151515',soot='#0f0f10',pewter='#767573',silver='#e4e1d9',chalk='#fffdf4'
function ramp(g,stops){for(const [k,v] of stops)g.addColorStop(k,v);return g}
const grad=(c,x,y,a,b,stops)=>ramp(c.createLinearGradient(x,y,a,b),stops)
function glow(c,x,y,w,h,tint,amount=1){
 withState(c,()=>{
  c.translate(x,y);c.scale(w,h);c.globalAlpha*=amount
  rect(c,-1,-1,2,2,ramp(c.createRadialGradient(0,0,0,0,0,1),[[0,tint],[.43,tint+'8c'],[1,tint+'00']]))
 })
}
const fill=(c,d,f)=>path(c,d,f)
const ink=(c,d,w,col)=>path(c,d,null,col,w)
function bare(c,x,y,L,t,w,seed){
 const r=rng(seed)
 function branch(x,y,len,a,diam,n){
  const ux=Math.cos(a)*len,uy=Math.sin(a)*len,j=r()-.5
  let px=x+ux*.64-uy*j*.36,py=y+uy*.64+ux*j*.36
  const d='M'+(x-diam)+' '+y+' L'+(px-diam*.66)+' '+py+' L'+(x+ux)+' '+(y+uy)+' L'+(px+diam*.77)+' '+py+' L'+(x+diam)+' '+y+' Z'
  fill(c,d,night)
  line(c,x,y,x+ux,y+uy,night,Math.max(.52,diam*.38))
  if(n<=0)return
  branch(x+ux,y+uy,len*(.71+r()*.16),a+(r()-.5)*.95,diam*.73,n-1)
  branch(px,py,len*(.34+.38*r()),a+(.38+.72*r())*(r()<.5?-1:1),diam*.66,n-1)
 }
 branch(x,y,L,t,w,6)
}
function skyline(c){
 // The town lies *behind* the lead and branches, visible only through the glass.
 glow(c,-52,-79,78,74,'#fffce8',.65)
 dot(c,-52,-79,33,'#fffff5')
 const r=rng(9124)
 for(let j=0;j<2;j++){
  const p=new Path2D()
  p.moveTo(-160,286)
  let x=-160
  while(x<155){
   let w=12+r()*31,y=(j===0?118:165)+r()*49-.21*x
   p.lineTo(x,y);p.lineTo(x+w*.45,y-17-r()*36);p.lineTo(x+w,y);x+=w
  }
  p.lineTo(180,306);p.closePath();fill(c,p,j?'#494845':'#777772')
 }
 fill(c,'M-85 167 L-75 56 L-81 52 L-56 -45 L-45 44 L-48 49 L-47 81 L-2 129 L8 267 H-91 Z','#313130')
 line(c,-57,-65,-57,-22,night,1.8);line(c,-62,-56,-51,-56,night,1.4)
 fill(c,'M-67 76 L-65 62 L-61 57 L-60 77Z M-57 77 L-55 59 L-52 62 L-52 78Z',silver)
 fill(c,'M52 223 L58 78 L53 75 L61 58 L73 7 L79 59 L85 72 L79 78 L89 230Z','#303030')
 for(let k=0;k<19;k++){
  let x=-122+r()*237
  rect(c,x,155+r()*79-.15*x,1.9+r(),5+r()*6,r()>.23?silver:night)
 }
 bare(c,135,203,137,-2.03,10.6,989)
 bare(c,-120,220,96,-1.13,4.8,412)
}
function lancet(c){
 withState(c,()=>{
  c.transform(1,-.16,.103,1,-169,460)
  const hole='M-106 256 L-110 -98 Q-109 -232 15 -381 C86 -283 117 -207 108 -126 L93 247 Z'
  const molding='M-128 270 L-134 -113 Q-124 -251 13 -414 Q145 -252 132 -121 L115 269 Z'
  ink(c,'M-143 288 L-151 -107 Q-139 -250 12 -438 Q161 -250 149 -129 L126 281',24,'#0e0e10')
  ink(c,'M-141 275 L-146 -119 Q-137 -248 12 -429 Q161 -249 146 -127 L129 286',3.2,'#93908a')
  fill(c,molding,grad(c,-112,0,120,0,[[0,'#51504e'],[.14,'#0f0f10'],[.82,'#18181a'],[.94,'#454441'],[1,'#85847d']]))
  ink(c,molding,6,night)
  withState(c,()=>{
   c.clip(new Path2D(hole))
   rect(c,-155,-398,318,690,grad(c,-69,-241,31,190,[[0,'#8b8b85'],[.23,'#999991'],[.62,'#e6e3d6'],[1,'#f9f7ec']]))
   glow(c,29,24,146,195,'#fffbed',.7)
   skyline(c)
   // Splayed fan tracery at the lancet head. Two lights share a central cusp.
   ink(c,'M-1 286 L-3 -149 Q-7 -216 -74 -256 M-3 -149 Q15 -232 98 -260 M-112 -55 Q-96 -139 -54 -170 Q-17 -140 -2 -93 Q14 -151 58 -182 Q98 -143 112 -71',11,soot)
   ink(c,'M-112 -55 Q-96 -139 -54 -170 Q-17 -140 -2 -93 Q14 -151 58 -182 Q98 -143 112 -71',2.1,'#4a4944')
   ink(c,'M6 -339 C-44 -284 -48 -264 3 -216 Q58 -269 6 -339Z',8,night)
   ink(c,'M5 -317 Q-23 -274 4 -247 Q31 -282 5 -317Z',2.5,night)
   for(const y of [-26,103,204]){
    line(c,-131,y,113,y-11,night,y<110?8:6.5)
    line(c,-117,y-6,105,y-16,'#d6d3ca',1.05)
   }
   for(const x of [-93,-35,37,89])line(c,x,-206,x-2,261,'#15151476',1.5)
  })
  ink(c,hole,9,soot)
  ink(c,'M-122 252 L-123 -101 Q-121 -240 11 -400 M101 251 L115 -115 Q123 -241 16 -383',3.5,'#cbc9bf')
  fill(c,'M-156 250 L126 246 L180 258 L-102 273 Z','#c4c1b7')
  fill(c,'M-102 273 L180 258 L172 288 L-105 303 Z','#242321')
  fill(c,'M-155 251 L-102 273 L-105 303 L-156 280Z',soot)
  ink(c,'M-101 277 L174 262',2.4,silver)
  glow(c,-47,-76,206,262,'#fffdeb',.12)
  glow(c,16,13,132,126,'#fffdef',.12)
 })
}
function masonry(c){
 const r=rng(726)
 // Rough exposed edges catch a thin highlight. Only a broken patch of
 // mortar shows through, so there is no rectangular tiling on the flat.
 const rim=through(fracture([[1360,-150],[1348,673],[1119,656],[1132,560],[1089,558],[1113,519],[1067,507],[1082,461],[1132,432],[1177,443],[1167,373],[1121,362],[1137,317],[1198,291],[1211,232],[1165,208],[1197,171],[1192,122],[1239,111],[1266,8],[1236,-33],[1271,-100],[1360,-150]],r,.126,3.1))
 withState(c,()=>{
  c.translate(-2.5,1.8);path(c,rim,null,'#eee9dd8c',2.6)
 })
 withState(c,()=>{
  c.clip(rim)
  fill(c,rim,'#19191871')
  for(let k=0;k<18;k++){
   let y=-149+48*k
   let x=925+(k%2?53:0)-y*.12
   for(let j=0;j<6;j++){
    const w=91+r()*27,dy=11+r()*7
    const p=through(fracture([[x,y],[x+w,y-dy],[x+w-7,y+40-dy],[x-7,y+41],[x,y]],r,.046,4.6))
    path(c,p,r()>.5?'#ebead52a':'#efe9d84a','#c5c4bb41',1.7)
    x+=w+5;y-=dy
   }
  }
 })
}
function rays(c){
 // Light from the unseen lantern grazes the near face and the shutter.
 const slant=grad(c,-185,536,921,267,[[0,'#fffff200'],[.13,'#fffff226'],[.33,'#fffdea55'],[.71,'#fffdea0c'],[1,'#fffdea00']])
 fill(c,'M-341 573 L677 -45 L977 145 L-333 667Z',slant)
 fill(c,'M-334 678 L786 256 L1065 585 L-339 717Z',slant)
 fill(c,'M-243 502 L535 21 L611 19 L-235 553Z','#fffef21a')
 fill(c,'M-230 768 L792 554 L1270 310 L1257 354 L807 600Z','#17171618')
 fill(c,'M-313 721 L776 523 L1282 259 L1245 309 L784 561 L-314 728Z','#fffef237')
 fill(c,'M-310 743 L913 663 L698 689 L-310 752Z','#fffdf136')
 glow(c,-133,453,207,248,'#fffdea',.176)
}
// The return wall and the shadow printer use this same oblique join.
export const fold0=583,fall=.36
function hall(c){
 rect(c,-530,-295,2060,1340,grad(c,-344,0,1354,122,[
  [0,'#323230'],[.19,'#8a8881'],[.27,'#b8b6ae'],[.58,'#dfddd3'],[.82,'#ccc9be'],[1,'#555450']]))
 fill(c,'M-513 862 L-513 -299 H475 L957 1040 H-511Z',
  grad(c,55,-80,590,654,[[0,'#585750'],[.25,'#94928c'],[.52,'#c4c2b7'],[.86,'#eeeadd'],[1,'#cdcac1']]))
 // The blown-out cone bends once, exactly at the join in the scenery.
 fill(c,'M-268 651 L-49 217 L520 -175 L993 1140 H-319Z',
  grad(c,-68,300,756,580,[[0,'#e1dfd5'],[.42,'#ede9dc'],[.86,'#d7d5cd'],[1,'#bbb9ae']]))
 fill(c,'M520 -175 L1287 -71 L1309 930 L952 1025Z',
  grad(c,680,0,1280,-88,[[0,'#999894'],[.15,'#b4b4aa'],[.61,'#d8d6cb'],[1,'#484847']]))
 fill(c,'M-87 506 L715 368 L1366 140 L1338 527 L808 625 L-173 880Z','#fffdf416')
 fill(c,'M-126 567 L604 58 L1324 -23 L1331 11 L613 83 Z','#3535332a')
 fill(c,'M-234 841 L848 736 L1283 636 L1266 690 L875 811Z','#49484130')
 fill(c,'M-154 664 L793 583 L815 645Z','#fffef434')
 fill(c,'M-290 317 L22 67 L629 -242 L639 -162 L-73 238Z','#f6f0e32e')
 fill(c,'M-513 -290 H378 L-424 314 L-513 360Z','#1a1a1a')
 fill(c,'M-520 -295 L34 -295 L-20 148 L50 730 L-404 977 L-516 966Z',
  grad(c,-300,402,20,367,[[0,'#232326'],[.38,'#313130'],[.84,'#151516'],[1,'#08090a']]))
 fill(c,'M-516 -270 H-266 L-466 598 L-439 1071 H-515Z',night)
 fill(c,'M-55 -48 L-25 124 L55 737 L41 745Z','#706e68')
 fill(c,'M-392 765 L-3 672 L57 736 L-479 1023 Z','#0b0b0c')
 fill(c,'M-465 833 L59 733 L58 746 L-454 899 Z','#484744')
 lancet(c)
 // Sharp painted ribs on the right close the set without duplicating the window.
 fill(c,'M750 -302 L1520 -300 V1040 L1250 1014 L1316 39Z',night)
 fill(c,'M1002 -300 L1387 -65 L1215 874 H1520 V-300Z','#121213')
 fill(c,'M1294 -77 L1166 681 L1178 708 L1329 -51 Z','#777671')
 fill(c,'M1288 69 L1204 725 L1200 790 L1138 769 Z','#f6f3e53b')
 fill(c,'M1289 -43 L1477 -120 L1239 776 L1187 777Z','#242424')
 fill(c,'M1204 663 L1378 -19 L1401 -28 L1275 737Z','#3e3e3d')
 fill(c,'M1245 594 L1369 59 L1394 -4 L1259 580Z','#96958e')
 fill(c,'M1280 571 L1528 436 L1528 990 H1155Z','#171719')
 masonry(c)
 rays(c)
 glow(c,287,301,546,580,'#fffdf0',.185)
 // Canted shadow of a lintel and the return of its moulding.
 fill(c,'M-344 193 L309 -294 H1186 L1267 -142 L806 -189 L639 -206 L334 -77 L-85 172Z','#191919a8')
 fill(c,'M-89 123 L424 -167 L800 -264 L1214 -240 L1102 -180 L664 -191 L-38 98 Z','#88868055')
}
const W=78,H=28.4,left=-348,base=1052.4
export const landing=base-18*H
export const floor=x=>base-(x-left)*H/W
const polygon=(c,pts,f)=>{let p=through(pts);p.closePath();fill(c,p,f)}
// Tops and risers have a second, nearer zig-zag edge. Each worn lip catches
// the same light as the wall. The pitch is measured at the back of the stair.
function stairs(c){
 const r=rng(1067)
 fill(c,'M-502 1121 L1056 541.2 L1512 533 V1110 H-502Z','#17171a')
 for(let i=18;i>=0;i--){
  const x=left+i*W,y=base-H*i,w=i===18?555:W,dx=165-i*2,dy=108-i*1.84
  const a=x+dx,b=y+dy,d=i===18?0:2,e=i===18?0:1.84
  polygon(c,[[x,y],[x+w,y],[a+w-d,b-e],[a,b]],grad(c,x,y,a,b,[[0,'#dbd9cd'],[.24,'#adaaa2'],[.82,'#706e69'],[1,'#a19f97']]))
  if(i!==0){
   polygon(c,[[x,y],[a,b],[a,b+H],[x,y+H]],grad(c,x,y,a,b,[[0,'#2c2b2a'],[.65,'#1b1b1c'],[1,'#111113']]))
   polygon(c,[[x-5,y-1],[a-4,b-1],[a-4,b+4.2],[x-5,y+3]],'#676660')
   line(c,x-5,y-1,a-4,b-1,'#eeebde',2.4)
   line(c,x-2,y+5,a-5,b+5,'#09090a',3)
   line(c,x+5,y+3,a+3,b+1,'#dfdbd0a8',1.4)
  }
  polygon(c,[[a-5,b],[a+w-d-3,b-e],[a+w-d-3,b-e+H+6],[a-5,b+H+6]],grad(c,0,b-1,0,b+H,[[0,'#494849'],[.12,'#282729'],[.43,'#121214'],[1,'#19191b']]))
  line(c,a-4,b+1,a+w-d-5,b-e+1,'#c3c0b4',1.8)
  line(c,a-5,b+4,a+w-d-7,b-e+4,'#0d0d0f',2.6)
  for(let n=0;n<52;n++){
   const u=r(),v=r(),X=x+dx*u+w*v,Y=y+dy*u-e*v
   line(c,X,Y,X+2+8*r(),Y+.3,r()<.52?'#f3f1e82b':'#10101236',.5+1.3*r())
  }
  if(i%3===2||i===10){
   const X=x+13+r()*30
   const p=through(fracture([[X,y+1],[X+18,y+8],[X+12,y+16],[X+26,y+21],[X+31,y+34]],r,.21,3))
   path(c,p,null,'#23232170',1.18)
  }
 }
 // Faded cast shadows on the lower, near edge.
 fill(c,'M280 1019 L1514 558 V1035 H280Z','#09090adb')
 fill(c,'M395 1005 L1510 607 V1038 H490Z',grad(c,980,782,1040,1012,[[0,'#514f4b'],[.51,'#3c3b3a'],[1,'#111112']]))
 ink(c,'M320 1014 L1510 577',6.5,'#484845')
 ink(c,'M315 1024 L1510 584',1.7,'#97968f')
}
function profile(c,x,y,k,mirror=1){
 withState(c,()=>{
  c.translate(x,y);c.scale(k*mirror,k)
  fill(c,'M-31 0 L31 0 L32 -143 L40 -150 L40 -161 L30 -166 L29 -185 L21 -199 L12 -202 L15 -213 L20 -222 Q26 -242 8 -257 L0 -277 L-7 -256 Q-28 -241 -20 -220 L-14 -212 L-12 -201 L-21 -196 L-30 -183 L-30 -166 L-41 -159 L-40 -147 L-30 -142 Z','#0a0a0b')
  fill(c,'M-1 -267 Q-6 -251 -11 -247 Q-22 -233 -10 -221 Q-12 -239 0 -251Z M-24 -182 L-12 -196 H-4 L-17 -181 Z M-27 -138 L-15 -128 L-18 0 H-29Z','#454442')
  fill(c,'M2 -135 L12 -128 L11 -20 L2 -3Z','#181819')
  ink(c,'M-29 -166 H26 M-38 -157 L-18 -154 H25 M-32 -145 H26',2.3,pewter)
  ink(c,'M-22 -220 Q-29 -241 -10 -256 L-2 -274 M-39 -151 H-23 M-27 -137 V-28',1.65,'#d6d3ca')
  ink(c,'M-16 -209 H15 M-22 -196 H16 M-28 -183 L-14 -180 H23',1.4,'#a19f97')
 })
}
function iron(c){
 // A near flight cuts across the bottom right. Its spindle shadows do not
 // cross the main bird, leaving the returning pedals cleanly legible.
 withState(c,()=>{
  c.transform(1,-.348,-.018,1,530,1021)
  for(let j=0;j<13;j++){
   const x=j*80
   withState(c,()=>{
    c.translate(x,0)
    fill(c,'M-5 -21 H5 L3 10 L8 17 L5 26 L5 54 L10 77 L4 91 L5 215 H-5 L-4 95 L-10 78 L-5 55 L-5 26 L-8 17 L-3 10Z','#0b0b0c')
    line(c,-4,29,-4,53,'#706e6a',1.7)
    ink(c,'M3 94 C50 65 38 21 18 37 Q12 48 23 49 C29 48 28 40 26 40 M77 94 C30 65 42 21 62 37 Q68 48 57 49 Q51 48 54 40',5.7,'#0a0a0b')
    ink(c,'M-2 135 L40 83 L82 135 L40 184 Z',6,'#080809')
    fill(c,'M40 108 L52 132 L40 154 L28 132Z','#080809')
   })
  }
  rect(c,-48,-9,1110,22,'#0c0c0d');line(c,-48,-9,1060,-9,'#73716c',3.6)
  line(c,-48,7,1062,7,'#262624',2.3)
 })
 profile(c,1287,824,1.33)
 profile(c,-232,1046,1.22)
 fill(c,'M-512 965 L-240 807 L-228 839 L-512 1015Z','#080809')
 ink(c,'M-503 961 L-247 815',5.8,'#5b5954')
}
function damage(c){
 const r=rng(44251)
 function crack(x,y,size,a,n){
  const pts=[[x,y]]
  let v=a
  for(let j=0;j<6;j++){
   v+=.85*(r()-.5)
   x+=Math.cos(v)*size*(.07+.12*r());y+=Math.sin(v)*size*(.08+.17*r());pts.push([x,y])
   if(n>0&&(j===1||j===3||j===5&&r()>.46))crack(x,y,size*(.27+r()*.4),v+(r()<.5?.79:-.8),n-1)
  }
  const p=through(fracture(pts,r,.126,2.38))
  withState(c,()=>{c.translate(1.6,.32);path(c,p,null,'#fffef343',Math.max(.7,size*.009))})
  path(c,p,null,'#16141655',Math.max(.62,size*.0094))
 }
 for(let [x,y,k,a] of [[669,56,113,-.25],[663,34,187,1.9],[1183,501,118,-2.61],[1105,173,112,-1.97],[63,733,175,-1.39],[162,848,90,-.92],[24,267,123,.59],[877,607,162,-2.12],[1120,472,183,-2.62],[870,-34,132,1.97]])crack(x,y,k,a,3)
 for(let j=0;j<88;j++){
  const x=r()*1220,y=-130+r()*940,v=noise(x/121,y/63)
  if(v<-.1)continue
  for(let n=0;n<43;n++){
   let X=x+(r()+r()-1)*55,Y=y+(r()+r()-1)*35,w=.52+Math.pow(r(),5)*3.4
   oval(c,X,Y,w,w*(.21+.63*r()),r()>.48?'#14131029':'#fffef134',null,0,r()*2)
  }
 }
}
function print(c){
 const {width:w,height:h}=c.canvas,im=c.getImageData(0,0,w,h),d=im.data,r=rng(192216)
 for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){
  const large=noise(x/96,y/83),coarse=noise(x/26,y/21),salt=noise(x/7,y/6),g=noise(x/2.7,y/2.7)
  const v=d[j+1]/255,mask=Math.min(1,.13+2.1*v)
  let a=(large*7+coarse*5+salt*4+g*6+(r()+r()-1)*13)*mask
  if(large+coarse+.6*salt>.79)a-=(large+coarse+salt*.6-.79)*24*mask
  if(salt+g*.76>1.13)a+=(salt+g*.76-1.13)*52*mask
  d[j]+=a;d[j+1]+=a;d[j+2]+=a*.98
 }
 c.putImageData(im,0,0)
}
export function set(){
 return sheet(2024,1332,1,c=>{
  c.translate(512,300)
  c.lineJoin='miter';c.lineCap='butt'
  hall(c);damage(c);stairs(c);iron(c);print(c)
 })
}

// The return flight is close to the camera. Travelling past this baluster
// lets the bill emerge first, then the crank and finally the trailing wheel.
export function returnFlight(){
 return sheet(1032,822,1,c=>{
  c.translate(236,263)
  c.lineJoin='miter'
  c.lineCap='butt'
  withState(c,()=>{
   c.transform(1,.753,-.054,1,0,0)
   rect(c,-281,-4,1112,45,'#09090b')
   rect(c,-281,4,1112,6,'#343333')
   line(c,-281,-4,812,-4,'#8e8d85',2.3)
   line(c,-281,32,812,32,'#262626',3.1)
   for(let i=-1;i<7;i++){
    const x=i*122
    withState(c,()=>{
     c.translate(x,36)
     fill(c,'M-11 0 H11 V18 L5 28 V85 L13 112 L6 133 L9 206 H-9 L-7 133 L-13 112 L-6 85 V28 L-11 18Z',soot)
     ink(c,'M5 113 C37 72 64 46 45 31 Q23 21 24 40 Q26 52 37 47 M117 113 C85 72 58 46 77 31 Q99 21 98 40 Q96 52 85 47',9.8,'#09090b')
     fill(c,'M61 57 L76 107 L61 135 L46 107Z','#070709')
     ink(c,'M5 151 L61 109 L117 151',10.2,'#070709')
    })
   }
   rect(c,-281,176,1112,883,'#0b0b0d')
   line(c,-281,188,836,188,'#343232',4)
   line(c,-281,206,836,206,'#1c1c1c',5.2)
   fill(c,'M-236 77 L42 110 L541 244 L848 603 H-236Z','#09090a')
  })
  c.translate(0,77);c.rotate(.043)
  profile(c,0,42,1.34,-1)
  fill(c,'M-43 21 H42 V546 H-43Z','#0b0b0c')
  fill(c,'M20 32 H36 V545 H29Z','#2e2d2c')
  rect(c,-53,29,107,10,'#171717')
 })
}
