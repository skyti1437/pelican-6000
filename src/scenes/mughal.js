// 08 / A garden on the page of a court album. The water borrows the same
// actors and geometry as the dry scene, with a separate quarter-second delay.
import {rect,alpha,withState,sheet,path,line,dot,oval,grainPaper} from '../kit/pen.js'
import {pose} from '../rig/pose.js'
import {mix,smooth,soft,SPEED} from '../beat/timeline.js'
import {at,cut,fringe,jewel,leaf,flower,lamp,tone,ink,plum,rose,ivory,brass,gold,leafGold,lapis,night,jade,fern} from './mughal/pigment.js'
import {garden,plaque} from './mughal/garden.js'
import {onlookers,peacock,reflectedGuest} from './mughal/court.js'
import {regalia} from './mughal/regalia.js'
let backdrop,heading,mirror
function pot(c){
 for(let j=0;j<9;j++){
  const x=63*Math.sin(j*4.62),y=-107-j*11.8
  path(c,'M0 -42 Q'+(x*.66)+' '+(y*.38)+' '+x+' '+y,null,jade,2.83)
  leaf(c,.62*x,y*.83,.78,j%2?.95:-.95,j%2)
  flower(c,x,y,13.3-j%3*.86,j%3)
 }
 oval(c,0,1,57,6,'#5a312e66')
 path(c,'M-42 -75 Q-26 -63 -37 -53 Q-54 -28 -19 -10 L-25 0 H25 L19 -10 Q54 -28 37 -53 Q26 -63 42 -75Z',lapis,ink,2.4)
 for(let y of [-72,-64,-52,-22,-8])line(c,y<-16?-34:-23,y,y<-16?34:23,y,gold,2.84)
 for(let x of [-24,0,24])flower(c,x,-37,x===0?12:9,x?1:0)
}
function pier(c){
 rect(c,0,0,76,610,'#94523b')
 rect(c,4,0,68,610,'#f7bd81')
 rect(c,13,0,50,610,tone(c,12,0,61,0,'#e6a96f','#ffdeb0','#cf8154','#ad5738'))
 for(let x of [8,16,59,67])line(c,x,0,x,602,leafGold,2.3)
 for(let j=0;j<7;j++){
  const y=74+j*67
  path(c,'M38 '+(y-30)+' q-25 27 0 59 q25 -32 0 -59Z',rose,brass,1.25)
  flower(c,38,y,10.6,1,j*.43)
  for(let v of [-1,1])dot(c,38,y+v*19,2.8,leafGold)
 }
 for(let y of [0,19,527,545,562,590]){
  rect(c,-12,y,100,13,brass);rect(c,-11,y+2,98,8,gold)
  rect(c,-9,y+3,94,2.1,ivory)
  for(let x=-3;x<86;x+=11)dot(c,x,y+7,2.03,plum)
 }
}
function margins(s){
 if(s.freeze)return [0,1000]
 const m=s.focus
 if(m<=0)return [10,990]
 return [Math.max(10-485*m,-s.ax/s.k+1),Math.min(990+485*m,(1920-s.ax)/s.k-1)]
}
// An articulated lotus inhabits the octagonal crossing. When the peacock
// closes its fan, the corolla hangs down and leaves an ink stem for the next leaf.
function lotus(c,t){
 const close=soft(4.09,5.62,t),x=502+58*close,y=478-32*close+1.4*Math.sin(t*3.16)
 at(c,500,518,1,()=>{
  oval(c,0,1,65,7.7,null,'#a8d7b5',1.1)
  oval(c,0,3,43,4.97,null,'#296762',1.45)
  path(c,'M-5 -3 C-25 -25 -78 -10 -66 -3 Q-42 10 -5 -3Z','#256452','#e4bf69',1.15)
  path(c,'M-11 -4 Q-40 -3 -51 -9 M-26 -3 L-38 2 M-14 -3 L-24 -12',null,'#9ab56b',1.08)
 })
 const stem='M499 516 Q'+(494+close*13)+' '+(488-close*32)+' '+x+' '+y
 path(c,stem,null,'#312e26',4.33);alpha(c,1-close,()=>path(c,stem,null,'#a5ba61',2.43))
 at(c,x,y,1,()=>{
  for(let j=-3;j<=3;j++)at(c,0,0,1-.113*Math.abs(j),()=>{
   if(Math.abs(j)===1)return
   const petal='M0 2 Q-18 -13 -1 -39 Q18 -21 0 2Z'
   path(c,petal,'#594935',ink,1.47)
   alpha(c,1-close,()=>{
    path(c,petal,tone(c,0,-38,0,0,'#f3b699','#db5263',rose),brass,1.33)
    path(c,'M-1 -1 Q-6 -14 1 -32 M0 -2 Q6 -14 3 -25',null,ivory,.88)
   })
  },j*.44*(1-close*.37))
  oval(c,0,2,7.86,4.6,close>.64?'#39302b':gold,ink,1.44)
 },close*1.39)
}
function wing(s){return 204*(1-soft(.04,.87,s.focus))}
function water(c,s){
 const g=mirror.getContext('2d'),u=s.u-.25,x=s.x-.25*SPEED,h=570
 g.clearRect(0,0,640,h)
 g.save();g.translate(294,562)
 regalia(g,pose(s.p.phase-.25,s.t-.25),{...s,u,reflected:true})
 g.restore()
 c.save();c.beginPath();c.rect(-500,828,2000,113);c.clip()
 at(c,1027+wing(s),832,1,()=>alpha(c,.62,()=>reflectedGuest(c,u)),0,-.418)
 // Waterline at 829. Opposite-phase offsets stop the lines from moving as a rigid block.
 if(x>-340&&x<1430)alpha(c,.76,()=>{
  c.save();c.translate(x,829);c.scale(1,-1)
  for(let j=0;j<38;j++){
   const y=j*15,dx=Math.sin(j*1.45+u*5)*2.38+Math.sin(j*.3-u*3.1)*4.2
   c.drawImage(mirror,0,y,640,15.8,-294+dx,(y-h)*.19,640,3.13)
  }
  c.restore()
 })
 for(let j=0;j<96;j++){
  let x=(j*287)%2000-500+13*Math.sin(s.u*1.58+j*2.32),y=831+(j*73)%108
  line(c,x,y,x+7+(j*43)%40,y+.37,j%4?'#a9dfc694':'#f5dc8cc6',j%3*.5+.53)
 }
 c.restore()
}
function frame(c,s,l,r){
 const first=19
 fringe(c,-508,first,2020);fringe(c,-508,936,2020)
 for(let side of [-1,1]){
  const x=side<0?l:r
  at(c,x,0,-side,()=>{
   fringe(c,51,first,778,Math.PI/2)
   fringe(c,51,854,130,Math.PI/2)
   for(let y of [45,961]){dot(c,26,y,22.2,plum,gold,2.72);flower(c,26,y,16.4,1)}
   for(let y of [788,862]){rect(c,-1,y-3,54,7,brass);rect(c,0,y-1,52,2.7,leafGold)}
  },0,1)
 }
 for(let j=0;j<12;j++){
  const a=Math.max(0,Math.sin(.91*s.t+j*4.39))**27
  if(a<.018)continue
  const x=-253+j*137,y=j%2?23:940
  alpha(c,.72*a,()=>lamp(c,x,y,1.4,.3))
 }
}
export async function init(){
 if(backdrop)return
 backdrop=sheet(2000,1140,1.48,g=>{g.translate(500,70);garden(g)})
 heading=sheet(478,248,1.66,g=>{g.translate(239,124);plaque(g)})
 mirror=sheet(640,570,1,g=>{})
 // Warm the ornamental stamps and the palette before the first live frame.
 sheet(8,8,1,g=>{
  const s={p:pose(45,50),t:50,u:3,x:500,focus:1,k:1.128,ax:396}
  paint(g,s);regalia(g,s.p,s);overlay(g)
 })
}
export function paint(c,s){
 c.save();c.lineCap='round';c.lineJoin='round'
 c.drawImage(backdrop,-500,-70,2000,1140)
 lotus(c,s.u)
 onlookers(c,s.u,wing(s))
 at(c,-wing(s),0,1,()=>peacock(c,s.u))
 const [l,r]=margins(s)
 for(let side of [-1,1]){
  const x=side<0?l+48:r-48
  at(c,x,126,-side,()=>cut(c,'pier',[-15,-2,107,615],1.42,pier),0,1)
  alpha(c,smooth(.34,.9,s.focus),()=>at(c,x-72*side,781,.87,()=>cut(c,'pot',[-91,-229,182,241],1.54,pot)))
 }
 water(c,s)
 frame(c,s,l,r)
 c.drawImage(heading,269,55,462,208)
 c.restore()
}
export const actor=regalia
export function overlay(c){
 c.save();c.translate(-500,-70)
 grainPaper(c,2000,1140,.65);c.restore()
}
