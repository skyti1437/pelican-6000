// 07 · A six-turn account in a folding bark book. All signs and characters are original drawings.
import {rng,sheet,withState,alpha,rect,oval,dot,line,path,text,Serif,Song,TAU} from '../kit/pen.js'
import {smooth} from '../beat/timeline.js'
import {pose} from '../rig/pose.js'
import {black,char,red,vermilion,white,jade,mint,brown,pale,ochre,at,mark,form,dry,bead,spiral,glyph,flower,drop} from './maya/marks.js'
import {tally,number,clerk} from './maya/scribe.js'
import {bird} from './maya/rider.js'
export {tally}
let leaf,flaking,title
function rainBeast(c){
 // The face in the first folded leaf sends a little shower toward the passing rider.
 at(c,-172,480,1,0,g=>{
  form(g,'M-96 27 C-136 71 -159 194 -78 232 Q-12 264 44 226 Q103 193 73 140 Q47 101 8 136 Q-18 163 9 186 C27 194 46 180 32 164 Q17 151 11 167 Q-1 155 18 147 Q46 134 50 166 Q51 208 0 204 Q-70 199 -60 145 Q-50 85 -18 63Z',jade,5.3)
  mark(g,'M-116 91 Q-150 228 -22 238 Q44 240 74 184',3.2)
  for(let j=0;j<7;j++){
   let a=j*.31-1.19
   at(g,-11-89*Math.cos(a),143-78*Math.sin(a),1,a,h=>{
    form(h,'M-18 -7 Q-3 -15 17 -11 L15 8 Q-1 12 -15 7Z',j%2?white:black,2.4)
    dot(h,0,0,3.8,j%2?black:white)
   })
  }
  form(g,'M-85 -128 Q-148 -163 -134 -195 C-122 -223 -84 -204 -78 -185 Q-56 -221 -21 -201 Q16 -193 23 -160 Q40 -198 65 -176 Q75 -169 61 -145 L37 -104 L-44 -83Z',black,4.8)
  for(let j=0;j<5;j++){
   at(g,-103+j*31,-162+10*Math.sin(j*1.7),1,-.4+j*.14,h=>{
    form(h,'M-13 -17 Q-7 -41 9 -33 Q24 -24 13 17 L-9 25Z',j%2?red:white,3.7)
    mark(h,'M-3 -15 Q5 -24 10 -21 M-7 7 L10 0',2.8)
   })
  }
  form(g,'M-114 -82 Q-127 -124 -73 -138 Q-30 -150 13 -132 Q59 -133 77 -81 Q119 -94 129 -61 Q142 -19 102 -16 Q80 -12 79 -39 Q93 -26 107 -44 Q107 -65 85 -57 L55 -31 L43 17 L78 53 Q104 89 66 104 Q23 113 -14 74 L-52 84 Q-131 108 -141 56Z',white,5.8)
  form(g,'M-123 -26 Q-145 -61 -116 -104 Q-74 -136 -9 -115 C54 -126 64 -94 68 -52 L24 -1 L-62 24Z',jade,4)
  form(g,'M-82 -71 Q-54 -122 -4 -96 Q30 -90 44 -68 Q20 -19 -57 -41Z',white,4.75)
  form(g,'M-86 -66 Q-72 -122 -12 -106 Q33 -99 47 -70 Q14 -98 -27 -86 Q-62 -86 -86 -66Z',black,2.8)
  // The eye and the drops are drawn after the page has been pressed.
  spiral(g,-96,-33,20,1,.2,red)
  form(g,'M21 -35 Q13 -74 75 -73 Q142 -70 144 -130 Q150 -162 131 -161 Q113 -158 119 -135 C99 -146 101 -178 132 -181 Q185 -191 170 -106 Q161 -40 91 -36 Q37 -41 50 -6 Q34 -3 21 -35Z',red,4.5)
  mark(g,'M45 -42 Q56 -58 100 -57 Q174 -74 159 -147',3,white)
  form(g,'M-70 16 Q-31 -17 24 -18 Q80 -19 76 11 Q73 31 55 45 L6 31 L-18 37 L29 55 L72 55 Q87 70 70 86 C28 105 -59 72 -70 16Z',black,4.1)
  form(g,'M-27 32 Q35 35 67 70 Q19 80 -27 32Z',red,2.3)
  form(g,'M-43 12 L-17 5 L-9 32 L-28 36Z M-13 5 Q9 1 34 9 L13 27 Q1 36 -4 29Z M38 8 L73 -3 Q83 41 57 61Z',white,3.1)
  form(g,'M-87 -27 Q-100 -52 -125 -30 Q-154 5 -118 39 Q-89 61 -71 26Z',white,4.6)
  bead(g,-105,6,26,mint);spiral(g,-105,6,12)
  form(g,'M-121 34 Q-106 46 -91 35 L-85 82 L-101 100 L-118 85Z',red,4.2)
  bead(g,-103,69,11,white)
  for(let j=0;j<3;j++)mark(g,'M'+(-56+j*10)+' 47 l5 13 l15 12',2.7,white)

 })
}
function cadences(g){
 // The page is ruled in pools of red. Slightly unequal cells leave room for the ink.
 for(let [x,y,X,Y,w] of [
  [-520,44,1510,47,7],[-500,52,1500,54,2.2],[-500,231,886,234,6],[-500,238,886,241,2],
  [-500,805,1500,805,3.9],[-500,830,1500,832,6.25],[-500,962,1500,966,6],
  [-365,-70,-365,1070,5.3],[4,-70,5,802,5.1],[14,-70,13,799,1.6],[885,-70,888,802,4.2],
  [893,-70,895,802,1.6],[1323,-70,1322,1069,6],[392,49,392,230,4.8],[603,50,605,232,4.25]
 ])dry(g,x,y,X,Y,w,red,x+y)
 for(let j=0;j<95;j++){
  let x=-503+j*21.5
  oval(g,x,817.5+.8*Math.sin(j),7.5,4.75,j%3?white:jade,black,2.4,.1*Math.cos(j))
 }
}
function leaves(g){
 g.translate(500,70)
 rect(g,-500,-70,2000,1140,'#e7ddc4')
 let r=rng(6849)
 for(let i=0;i<310;i++){
  const x=r()*2000-500,y=r()*1140-70
  oval(g,x,y,5+r()*70,3+r()*25,r()<.55?'#fffae418':'#996e4712',null,0,r()*2)
 }
 cadences(g)
 rainBeast(g)
 for(let j=0;j<3;j++){
  glyph(g,3+j,-296+j*111,117+(j%2)*2,.94,j*.03-.03)
  glyph(g,2+j*2,-295+j*111,194,.69,j*.03)
 }

 // The lower register is an unbroken almanac. Vary cell groups rather than repeating a tile.
 for(let i=-4;i<12;i++){
  const x=i*137+46
  glyph(g,(i*2+12)%7,x,896+(i%2)*4,1+r()*.11,r()*.08-.04)
  for(let k=0;k<3;k++)oval(g,x+64,873+22*k,5+r(),7.3,k===(i+4)%3?black:red,null,0,.24)
 }
 for(let i=0;i<6;i++){
  glyph(g,i+2,-431,124+i*111,.98,i*.01)
  glyph(g,i+6,1402,121+i*117,1.13,-.025)
 }
 // A ledger box, deliberately bright enough for the change from four dots to a bar.
 form(g,'M624 66 Q715 61 865 68 L868 215 Q728 219 624 213Z','#f8efd8',3.8,red)
 dry(g,626,111,868,112,2.3,red,8)
 text(g,'踏板圈数',747,100,25,Song,black,'center','700',3.6)
 // A revolving crank device, with a forward arrow in the margin of the book.
 mark(g,'M438 164 C402 110 465 68 516 81 Q562 91 558 144',5,red)
 form(g,'M541 129 L558 153 L575 123 L559 135Z',red,2.5,red)
 oval(g,493,147,55,54,null,black,3.55,-.04)
 for(let j=0;j<8;j++)bead(g,493+55*Math.cos(j*TAU/8),147+54*Math.sin(j*TAU/8),4.85,j%2?white:jade)
 folds(g)
}
function headings(g){
 text(g,'玛雅抄本',44,133,61,Song,black,'left','700',6)
 text(g,'Maya Codex',47,184,37,Serif,red,'left','italic',.65)
 text(g,'约 1200 年',247,183,23,Song,char,'left','600',.5)
 dry(g,43,201,356,202,2.4,black,91)
 for(let j=0;j<3;j++)drop(g,337+15*j,112+15*(j%2),.68,.09,[jade,red,black][j])
}
function fibre(c){
 const w=2000,h=1140,r=rng(7877),d=c.createImageData(w,h)
 // Anisotropic bark fibres, creases polished by folding, damp staining at the head and foot.
 function noise(dx,dy){
  const W=Math.ceil(w/dx)+2,H=Math.ceil(h/dy)+2,p=new Float32Array(W*H)
  for(let i=0;i<p.length;i++)p[i]=r()-.5
  return (x,y)=>{
   let i=x/dx,j=y/dy,u=i|0,v=j|0,k=v*W+u,a=i-u,b=j-v
   return (p[k]+(p[k+1]-p[k])*a)*(1-b)+(p[k+W]+(p[k+W+1]-p[k+W])*a)*b
  }
 }
 let m=noise(97,75),p=noise(32,16),f=noise(17,2),e=noise(4,3)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let i=4*(y*w+x),z=m(x,y)*.64+p(x,y)*.48+f(x,y)*.39+e(x,y)*.44+(r()-.47)*.57
  let edge=Math.max(0,1-Math.min(y,h-y)/206)
  z-=edge*edge*.48
  const a=z>0
  d.data[i]=a?255:107;d.data[i+1]=a?252:71;d.data[i+2]=a?223:45;d.data[i+3]=Math.min(122,Math.abs(z)*(a?122:91))
 }
 c.putImageData(d,0,0);c.translate(500,70)
 for(let j=0;j<15500;j++){
  let x=-500+r()*2000,y=-70+r()*1140,z=1+r()**3*16,a=(r()-.5)*1.5
  line(c,x,y,x+z*Math.cos(a),y+z*Math.sin(a),r()>.32?'#fffbe259':'#50260e29',.45+r()*.85)
 }
 for(let j=0;j<235;j++){
  let x=-500+r()*2000,y=-70+r()*1140,z=2+r()**4*18
  if(x>40&&x<900&&y<800)z*=.54
  for(let i=0;i<43;i++){
   let a=r()*TAU,k=r()*z
   oval(c,x+Math.cos(a)*k*1.3,y+Math.sin(a)*k,.6+r()**3*z*.5,.6+r()**3*z*.28,i%3?'#ecdbb9ae':'#fff9e0b5',null,0,r()*3)
  }
 }
}
function folds(c){
 const r=rng(6719)
 for(let [x,dir] of [[-371,-1],[-9,1],[902,-1],[1336,1]]){
  const grad=c.createLinearGradient(x-57,0,x+57,0)
  for(let [t,col] of [[0,'#5f361200'],[.31,'#91603c28'],[.48,'#41291866'],[.505,'#43271585'],[.536,'#fff6d6c5'],[.73,'#ffffeb55'],[1,'#ffffff00']])grad.addColorStop(dir>0?t:1-t,col)
  rect(c,x-57,-70,114,1140,grad)
  let u=0
  for(let y=-69;y<1070;y+=2){
   u=.82*u+(r()-.5)*3
   line(c,x+u,y,x+u+r()*1.6,y+2,r()<.4?'#64452d72':'#fff0ccd0',.45+r()*2.65)
   if(r()<.12)line(c,x+u,y,x+r()*18-9,y+4*r(),'#fff6d6ae',r()*1.8)
  }
 }
}
function annotations(c,s){
 // As the sheet opens, the creature on the preceding leaf follows the new arrival.
 const u=s.u,k=smooth(.14,3.6,u),open=.07+.93*smooth(.005,.097,Math.abs((u+.47)%2.92-1.32))
 at(c,-190+k*22,408+k*4,1,0,g=>{
  oval(g,0,0,16,20.4,black);dot(g,3,-6,4.6,white)
 },open)
 for(let j=0;j<5;j++){
  let pulse=Math.sin(TAU*(u-j*.164))
  drop(c,-62+(j%2)*21,525+j*41+pulse*3.5,.88+.1*pulse,.21,j%2?black:jade)
 }
 // Four marginal glosses emerge as the large bird clears their part of the leaf.
 for(let j=0;j<4;j++){
  const lift=smooth(240+j*27,385+j*22,s.x)
  alpha(c,.11+.89*lift,()=>{
   glyph(c,[1,2,0,6][j],104+[4,-1,3,1][j],329+131*j,1.13,[.035,-.015,-.026,.034][j])
   for(let i=0;i<=j;i++)oval(c,176,314+128*j+15*i,5.9,6.2,j%2?black:red)
  })
 }
}
function pedal(c,p,u){
 const a=p.legs[0].phi,x=493+37*Math.cos(a),y=147+37*Math.sin(a)
 const b=tally(u),tap=u<=0?0:1-smooth(.015,.27,u-b)
 alpha(c,.65*tap,()=>dot(c,493,147,62,null,red,4.7))
 line(c,493,147,x,y,black,9.5);line(c,493,147,x,y,red,4.65)
 bead(c,493,147,12,jade)
 at(c,x,y,1,p.legs[0].tilt,g=>{
  form(g,'M-21 -11 Q-12 -18 0 -10 L16 -11 L23 -17 L22 -10 L29 -8 L25 -6 L32 -1 Q14 6 -21 -2Z',red,3)
  mark(g,'M-12 -6 L18 -9 M-9 -3 L23 -4',1.75)
  mark(g,'M-22 3 L22 3',5)
 })
}
export function init(){
 if(leaf)return
 leaf=sheet(2000,1140,1.16,leaves)
 title=sheet(390,213,1.35,g=>{g.translate(0,-30);headings(g)})
 flaking=sheet(2000,1140,1,fibre)
 // Prime the local pigment stamps once before any film frame is requested.
 sheet(8,8,1,g=>{const s={u:3.2,p:pose(39.2,44.2)};clerk(g,s);bird(g,s.p,s)})
}
export function paint(c,s){
 init()
 c.drawImage(leaf,-500,-70,2000,1140)
 alpha(c,s.title??1,()=>c.drawImage(title,0,30,390,213))
 annotations(c,s);pedal(c,s.p,s.u);number(c,s.u)
 clerk(c,s)
}
export function actor(c,p,s){bird(c,p,s)}
export function overlay(c){c.drawImage(flaking,-500,-70)}
