// Line-and-thread drawing. Every stroke is a hand-authored sequence of Beziers,
// sampled before the shared ink nib presses down, travels, and lifts.
import {path,withState,dot,TAU} from '../../kit/pen.js'
import {nib,through} from '../../kit/ink.js'
import {mix} from '../../beat/timeline.js'
export const soot='#241f18',paper='#f7efdd',pale='#766b55',umber='#504638'
const memo=new Map()
function walk(d){
 if(memo.has(d))return memo.get(d)
 const a=d.match(/[MLCQZ]|-?(?:\d+\.?\d*|\.\d+)/g)
 let runs=[],pts=[],i=0,x=0,y=0,mode
 while(i<a.length){
  if(isNaN(a[i]))mode=a[i++]
  if(mode==='M'){
   if(pts.length>1)runs.push(pts)
   x=+a[i++];y=+a[i++];pts=[[x,y]];mode='L';continue
  }
  let kx,ky,lx,ly,bx,by
  if(mode==='C'){kx=+a[i++];ky=+a[i++];lx=+a[i++];ly=+a[i++];bx=+a[i++];by=+a[i++]}
  else if(mode==='Q'){
   const h=+a[i++],j=+a[i++];bx=+a[i++];by=+a[i++]
   kx=mix(x,h,2/3);ky=mix(y,j,2/3);lx=mix(bx,h,2/3);ly=mix(by,j,2/3)
  }else{
   if(mode==='Z'){bx=pts[0][0];by=pts[0][1];mode='M'}
   else {bx=+a[i++];by=+a[i++]}
   kx=mix(x,bx,.32);ky=mix(y,by,.32);lx=mix(x,bx,.67);ly=mix(y,by,.67)
  }
  const n=Math.max(4,Math.ceil((Math.hypot(kx-x,ky-y)+Math.hypot(lx-kx,ly-ky)+Math.hypot(bx-lx,by-ly))/5))
  for(let q=1;q<=n;q++){
   const v=q/n,u=1-v,e=u*u*u,f=3*u*u*v,g=3*u*v*v,h=v*v*v
   pts.push([e*x+f*kx+g*lx+h*bx,e*y+f*ky+g*ly+h*by])
  }
  x=bx;y=by
 }
 if(pts.length>1)runs.push(pts)
 const data=[new Path2D(d),runs]
 if(memo.size<540)memo.set(d,data)
 return data
}
export function press(c,pts,w=1,col=soot){
 let j=0,phase=Math.sin(pts[0][0]*.2+pts[0][1]*.11)
 nib(c,pts,w,col,()=>.5+.33*Math.sin((j++)*.357+phase)+.16*Math.cos(j*1.712),.5)
}
export function ink(c,d,w=1.4,col=soot,fill){
 const [shape,runs]=walk(d)
 if(fill)path(c,shape,fill)
 for(const pts of runs)press(c,pts,w,col)
}
export const edge=(c,d,w=2.15,col=soot)=>ink(c,d,w,col,paper)
export function at(c,x,y,k,fn,angle=0,sy=k){
 withState(c,()=>{c.translate(x,y);c.rotate(angle);c.scale(k,sy);fn()})
}
export function bloom(c,x,y,r,petals=6,col=soot){
 at(c,x,y,r/12,()=>{
  for(let j=0;j<petals;j++){
   c.rotate(TAU/petals)
   ink(c,'M0 -2 C-10 -4 -5 -15 -1 -11 C3 -15 10 -7 0 -2Z',1.35,col,paper)
   ink(c,'M0 -2 Q-2 -7 0 -9',.76,col)
  }
  dot(c,0,0,3.35,paper,col,1.3);dot(c,.4,0,1.6,col)
 })
}
// Catmull–Rom interpolant followed by uniform arclength sampling. Two selvedges
// exchange their front/back position at a twist, separately from the moving spine.
function spine(knots){
 const out=[knots[0]],arc=[0]
 for(let j=1;j<knots.length;j++){
  const p=knots[Math.max(0,j-2)],a=knots[j-1],b=knots[j],q=knots[Math.min(j+1,knots.length-1)]
  const steps=Math.max(6,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4))
  for(let i=1;i<=steps;i++){
   const t=i/steps,f=t*t,g=f*t
   const h=(k)=>(2*f*t-3*f+1)*a[k]+(g-2*f+t)*.48*(b[k]-p[k])+(3*f-2*g)*b[k]+(g-f)*.48*(q[k]-a[k])
   const x=h(0),y=h(1),last=out[out.length-1]
   arc.push(arc[arc.length-1]+Math.hypot(last[0]-x,last[1]-y));out.push([x,y])
  }
 }
 const length=arc[arc.length-1],n=Math.ceil(length/4),pts=[]
 for(let i=0,j=1;i<=n;i++){
  const d=i*length/n
  while(j<arc.length-1&&arc[j]<d)j++
  const t=(d-arc[j-1])/(arc[j]-arc[j-1]||1),a=out[j-1],b=out[j]
  pts.push([mix(a[0],b[0],t),mix(a[1],b[1],t)])
 }
 return pts
}
export function silk(c,knots,w,phase,col=soot,thin=false){
 const pts=spine(knots),n=pts.length-1,edges=[[],[],[],[]]
 for(let i=0;i<=n;i++){
  const [x,y]=pts[i],prev=pts[Math.max(0,i-1)],next=pts[Math.min(n,i+1)]
  const tx=next[0]-prev[0],ty=next[1]-prev[1],d=Math.hypot(tx,ty)||1,t=i/n
  const curl=Math.cos((thin?2.23:3.37)*Math.PI*t-phase*.41+.66)
  const a=w*(.25+.32*Math.sin(Math.PI*(.08+.9*t)))*Math.tanh(curl*1.83)
  for(let j=0;j<4;j++){
   const k=[-1,1,.68,-.8][j]*a/d
   edges[j].push([x-ty*k,y+tx*k])
  }
 }
 // Paint the individual folds in order, preserving over-under crossings in the long loop.
 const parts=Math.min(7,Math.ceil(n/35))
 for(let k=0;k<parts;k++){
  const a=Math.floor(n*k/parts),b=Math.floor(n*(k+1)/parts)+1
  const left=edges[0].slice(a,b),right=edges[1].slice(a,b)
  path(c,through(left.concat([...right].reverse())),paper)
  press(c,left,thin?1.27:2.55,col);press(c,right,thin?1.06:1.65,col)
  if(!thin){
   press(c,edges[2].slice(a,b),.8,col);press(c,edges[3].slice(a,b),.63,col)
  }
 }
 press(c,[edges[0][n],pts[n-1],edges[1][n]],1.16,col)
}
