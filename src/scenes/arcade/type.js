import {Bits,glint,mod,rnd} from './pixels.js'

// Five columns, seven rows. These masks also set the lettering cast into
// the coin press and the tally. No system font or pre-existing sprite sheet.
const marks={
 '0':[14,17,19,21,25,17,14],'1':[4,12,4,4,4,4,14],'2':[14,17,1,2,4,8,31],
 '3':[30,1,1,14,1,1,30],'4':[2,6,10,18,31,2,2],'5':[31,16,16,30,1,1,30],
 '6':[14,16,16,30,17,17,14],'7':[31,1,2,4,8,8,8],
 '8':[14,17,17,14,17,17,14],'9':[14,17,17,15,1,1,14],
 A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],
 D:[28,18,17,17,17,18,28],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],
 I:[14,4,4,4,4,4,14],L:[16,16,16,16,16,16,31],O:[14,17,17,17,17,17,14],
 P:[30,17,17,30,16,16,16],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],
 T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],X:[17,17,10,4,10,17,17],
 '-':[0,0,0,31,0,0,0],'.':[0,0,0,4,0,0,0],'+':[0,4,4,31,4,4,0]
}
function type(b,s,x,y,col,z=1){
 for(let i=0;i<s.length;i++){
  const rows=marks[s[i]]
  if(rows)for(let j=0;j<7;j++)for(let k=0;k<5;k++)if(rows[j]&(16>>k))b.bar(x+(6*i+k)*z,y+j*z,z,z,Array.isArray(col)?col[j]:col)
 }
}
// The four 16-dot Chinese matrices use separate radicals so counters remain
// open even in the square contact print at the end of the film.
const ideograms=[
 [[3,0,2,4,0,7],[2,4,2,15],[8,0,5,4],[7,1,12,1,10,4],[5,4,14,4,14,7,5,7,5,4],[9,4,9,7,7,9,4,10],[8,8,10,10,10,14,9,15,7,15],[8,10,5,12],[9,12,5,15],[14,8,11,10,13,13,15,14]],
 [[2,1,13,1],[3,3,12,3],[0,5,15,5],[7,0,7,5],[7,6,4,8,9,8],[11,6,6,10,2,11,13,10],[11,8,15,12],[8,11,8,15,6,15],[5,12,1,14],[11,12,14,14]],
 [[0,1,2,3],[0,6,2,7],[0,15,2,11],[5,0,6,2],[3,3,9,3],[5,4,5,8,4,12,3,15],[5,6,8,6,8,14,7,15,6,15],[11,0,9,5],[10,2,15,2],[10,6,14,6,12,9,12,14,11,15,10,15],[9,10,15,10]],
 [[0,3,6,3,5,8,3,12,0,15],[1,6,6,13],[7,5,15,4],[9,0,9,6,10,10,12,14,14,15,15,12],[12,1,14,2],[14,7,11,11,7,15]]
]
function board(){
 const b=new Bits(148,34,-74,0)
 const oct=(x,y,w,h,z,k)=>b.poly([x+z,y,x+w-z,y,x+w,y+z,x+w,y+h-z,x+w-z,y+h,x+z,y+h,x,y+h-z,x,y+z],k)
 oct(-73,2,145,31,4,1);oct(-73,0,145,31,4,1);oct(-72,1,143,29,4,10)
 oct(-71,2,141,27,4,12);oct(-70,3,139,25,3,2)
 b.bar(-65,3,130,1,3)
 for(let d of [-1,1])for(let y of [6,24]){
  b.bar(d*67-1,y-1,2,2,1);b.dot(d*67-1,y-1,9)
 }
 // 8-BIT and the sixteen-row character matrices share the same baseline.
 type(b,'8-BIT',-63,5,[10,9,21,21,21,22,23],2)
 for(let i=0;i<4;i++)for(let stroke of ideograms[i]){
  const q=stroke.map((v,j)=>v+(j%2?4:-3+17*i))
  b.route(q,10)
 }
 b.bar(-62,20,124,1,15)
 type(b,'PIXEL ARCADE',-54,21,11)
 b.bar(20,24,2,2,22)
 type(b,'1980S',26,21,9)
 return b
}
function plume(){
 const b=new Bits(13,16,-6,-8)
 b.poly([-4,4,-4,0,-2,-4,1,-6,5,-7,5,-3,3,1,-1,4],10)
 b.poly([-4,4,4,-5,3,0,-1,4],12)
 b.route([-5,6,3,-3],22)
 b.route([-5,5,2,-3],21)
 b.bar(-5,0,3,1,1);b.bar(1,1,4,1,1);b.dot(2,0,1);b.dot(4,-3,1)
 return b.edge(1)
}
let sign,life,pop
export function lettering(){
 if(sign)return
 sign=board();life=plume()
 pop=new Bits(64,33,-31,-16)
 type(pop,'1UP',-26,-10,[10,9,21,21,21,22,22],3)
 pop.edge(1,2)
}
export function readout(b,s,score){
 const min=s.freeze?0:Math.max(0,s.l)/s.k/4-s.ax/s.k/4
 const max=s.freeze?250:Math.min(1920,s.r)/s.k/4-s.ax/s.k/4
 const wide=max-min>346
 // Side bearings follow the visible gate. The central plate remains fixed
 // in both the open panorama and the 250-dot album square.
 if(s.title>.05)b.put(sign,125,7)
 if(max-min<241||s.title<.21)return
 const X=rnd(min+9),Y=13,x=rnd(max-9)
 let scoreline=new Bits(78,31,-3,-3)
 type(scoreline,'SCORE',0,0,21)
 type(scoreline,score?'006100':'006000',0,10,10,wide?2:1)
 scoreline.edge(1)
 b.put(scoreline,X,Y+1,2);b.put(scoreline,X,Y)
 const step=wide?15:10
 for(let j=0;j<3+score;j++){
  const at=x-(wide?4:2)-(3-j)*step,up=j===3&&s.actorU<3.42?rnd(Math.sin((s.actorU-3)*7.5)*3):0
  b.put(life,at,22-up+1,2);b.put(life,at,22-up)
  if(j===3&&up>0)glint(b,at+3,12,2,10,22)
 }
}
export function reward(b,s,cx,cy){
 const frame=rnd((s.actorU-3)*12)
 if(frame<0||frame>11)return
 const x=cx+(s.freeze?20:25-Math.min(7,Math.max(0,frame-1))),y=cy-8-Math.min(16,frame*3)
 for(let i=0;i<8;i++){
  const a=Math.PI*(i+.12)/4,r=13+2*frame
  if(frame<7)glint(b,cx+rnd(Math.cos(a)*r),cy+rnd(Math.sin(a)*r*.76)+Math.floor(frame*frame*.29),frame<3?2:1,i%2?10:9,i%2?21:23)
 }
 b.put(pop,x,y+2,24);b.put(pop,x,y)
 if(frame%4<2)glint(b,x+27,y-10,2)
 if(frame>3&&frame%4>1)glint(b,x-24,y+10,2)
}
export function doubloon(b,x,y,n){
 const t=mod(n,10),w=[9,8,6,3,1,3,6,8,9,9][t]
 b.oval(x+1,y,w+2,11,1)
 b.oval(x+1,y,w+1,10,24)
 b.oval(x-1,y-1,w,10,22)
 b.oval(x-1,y-2,w,9,21)
 if(w>4){
  b.oval(x-1,y-1,w-2,7,23)
  b.oval(x-1,y,w-2,6,22)
  b.route([x-4,y+3,x+2,y-4],21,2)
  b.route([x-3,y+1,x+1,y-4,x+2,y-4],9)
  b.bar(x-3,y-1,2,2,21);b.bar(x,y-1,2,1,24)
 }
 b.line(x-w+1,y-5,x-w+2,y-7,10)
 b.bar(x-2,y-10,4,1,10)
 if(t<4)glint(b,x+5,y-8,3,10,9)
 if(t>5)glint(b,x-8,y+5,2,10,21)
}
