// A small painter's box. Decorative repeats are painted once at the size
// at which their leaf veins and double gold rules are meant to be seen.
import {sheet,rect,path,oval,dot,line,withState,TAU,rng} from '../../kit/pen.js'
export const ink='#311f2b',plum='#612138',rose='#b62e46',pink='#f58578'
export const ivory='#fff1c9',chalk='#fff9e5',brass='#92522a',gold='#e4ae54',leafGold='#ffe396'
export const lapis='#14395d',night='#12283f',blue='#317696',sea='#529f9c'
export const jade='#0e6657',pine='#164c42',fern='#82a961',sage='#aac984'
const trays=new Map()
export function at(c,x,y,k,fn,a=0,sy=k){
 c.save();c.translate(x,y);if(a)c.rotate(a);if(k!==1||sy!==1)c.scale(k,sy);fn();c.restore()
}
export function tone(c,x,y,a,b,...cols){
 const g=c.createLinearGradient(x,y,a,b)
 cols.forEach((v,j)=>g.addColorStop(j/(cols.length-1),v))
 return g
}
export function cut(c,name,box,k,fn){
 let el=trays.get(name)
 if(!el){
  let [x,y,w,h]=box
  el=sheet(w,h,k,g=>{g.translate(-x,-y);fn(g)})
  trays.set(name,el)
 }
 c.drawImage(el,...box)
}
export function rule(c,x,y,w,h,col,lw=1){
 c.lineWidth=lw;c.strokeStyle=col;c.strokeRect(x,y,w,h)
}
export function gild(c,d,col=gold,w=3){
 path(c,d,null,brass,w+1.75);path(c,d,null,col,w)
 withState(c,()=>{c.translate(-.33,-w*.23);path(c,d,null,leafGold,.34*w)})
}
export function jewel(c,x,y,r,col=rose){
 dot(c,x,y,r+1.4,brass);dot(c,x,y,r+.6,leafGold);dot(c,x,y,r*.79,col)
 dot(c,x-r*.22,y-r*.31,r*.23,ivory)
}
export function flower(c,x,y,r,id=0,a=0){
 at(c,x,y,r/15,()=>cut(c,'rose'+id,[-18,-18,36,36],1.63,g=>{
  const [edge,base,light]=[[plum,'#de5260','#ffad86'],['#916138','#ffe0a8','#fff9d7'],['#33375b','#6e98c1','#b5d9ed'],['#825832','#e8a53c','#ffe089']][id%4]
  const n=id===1?8:7
  for(let j=0;j<n;j++){
   g.rotate(TAU/n)
   path(g,'M0 0 Q-10 -9 -4 -14 Q-1 -18 0 -15 Q4 -17 5 -12 Q6 -5 0 0Z',base,edge,1.25)
   path(g,'M-3 -12 Q-1 -15 1 -12 Q3 -14 4 -10 Q1 -11 -2 -8Z',light)
   path(g,'M-1 -11 L0 -5 M3 -10 L1 -7',null,edge,.76)
  }
  dot(g,0,0,6.7,gold,edge,1.35)
  for(let j=0;j<6;j++)dot(g,4.4*Math.cos(TAU*j/6),4.4*Math.sin(TAU*j/6),1,edge)
  dot(g,0,0,2.35,edge);dot(g,-.8,-1.35,.95,ivory)
 }),a)
}
export function leaf(c,x,y,k,a,v=0){
 at(c,x,y,k,()=>cut(c,'leaf'+v,[-12,-34,24,38],1.68,g=>{
  let [col,light]=[[jade,sage],['#658852','#ced181'],['#ad6a34',leafGold],['#326a54','#9db574']][v]
  path(g,'M0 0 C-5 -6 -10 -11 -7 -22 L-5 -19 Q-6 -24 1 -32 Q2 -24 6 -22 L5 -18 L8 -19 Q8 -8 0 0Z',col,'#273729',1.03)
  path(g,'M0 -2 Q-9 -13 0 -29 Q-3 -14 0 -2Z',light)
  path(g,'M1 -25 Q-2 -14 0 -1 M-4 -18 L-1 -14 L4 -20 M-5 -11 L0 -7 L5 -13',null,light,.85)
 }),a)
}
function scroll(c){
 rect(c,0,0,144,51,night)
 rect(c,0,4,144,43,'#223959')
 path(c,'M0 26 C22 -2 47 3 72 25 C94 46 123 49 144 26 M0 26 C20 49 42 47 72 25 C92 4 119 0 144 26',null,gold,1.67)
 for(let j=0;j<2;j++)at(c,j*72+36,25.5,1,()=>{
  leaf(c,-11,-2,.62,-1.18,1);leaf(c,11,2,.62,1.97,1)
  leaf(c,-11,4,.59,-2.12,2);leaf(c,11,-4,.58,.9,2)
  flower(c,0,0,16,j?1:0,.26*j)
 })
 for(let x of [6,66,78,138])for(let y of [11,40])dot(c,x,y,1.62,leafGold)
 for(let x of [0,72,144])path(c,'M'+x+' 18 l5 7 -5 8 -5 -8Z',ivory,gold,1.2)
 for(let y of [0,47]){
  rect(c,0,y,144,4,gold);rect(c,0,y+1,144,1.2,leafGold)
  for(let j=0;j<18;j++)dot(c,4+j*8,y+2.6,1,brass)
 }
}
export function fringe(c,x,y,len,angle=0){
 at(c,x,y,1,()=>{
  c.beginPath();c.rect(0,0,len,51);c.clip()
  for(let j=0;j<len;j+=144)at(c,j,0,1,()=>cut(c,'girdle',[0,0,144,51],1.75,scroll))
 },angle)
}
export function lamp(c,x,y,k,a){
 at(c,x,y,k,()=>{
  path(c,'M0 -11 Q1 -1 10 0 Q1 1 0 11 Q-1 1 -10 0 Q-1 -1 0 -11Z','#fff3ad')
  dot(c,0,0,1.3,chalk)
 },a)
}
export function dust(c,x,y,w,h,n){
 const r=rng(81317)
 for(let j=0;j<n;j++){
  const u=x+w*r(),v=y+h*r(),a=r()
  line(c,u,v,u+.26+r()*2.1,v+r()*.75,r()>.54?'#fff3c735':'#542e2d2b',.33+a*.87)
 }
}
