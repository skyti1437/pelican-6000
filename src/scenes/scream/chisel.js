// Long loaded strokes, combed into parallel finer filaments. All offsets live
// on the curve's local normal. No texture is carried from the previous frame.
import {rng,sheet,withState,path,line,oval,dot,rect} from '../../kit/pen.js'
import {mix} from '../../beat/timeline.js'
export const soot='#181c27',aubergine='#301f29',ox='#6a2731',vermilion='#c54631',orange='#eb7036',saffron='#ffc35a',gleam='#ffe799',bone='#fce1af'
export const marine='#122a3c',deep='#142135',blue='#204a60',teal='#337074',slate='#658587',peach='#ffae70'
const cache=new Map()
export function at(c,x,y,k,fn,a=0,sy=k){
 c.save();c.translate(x,y);if(a)c.rotate(a);if(k!==1||sy!==1)c.scale(k,sy);fn();c.restore()
}
export function cut(c,id,bounds,k,draw){
 if(!cache.has(id))cache.set(id,sheet(bounds[2],bounds[3],k,q=>{q.translate(-bounds[0],-bounds[1]);draw(q)}))
 c.drawImage(cache.get(id),...bounds)
}
export function pigment(c,x,y,u,v,...cols){
 let g=c.createLinearGradient(x,y,u,v)
 cols.forEach((col,j)=>g.addColorStop(j/(cols.length-1),col))
 return g
}
// Cubic Hermite spans share their tangents at a knot. The third coordinate is
// pressure. Unequal spacing and a dry edge keep the line from looking extruded.
function sample(nodes,step){
 const pts=[]
 for(let j=1;j<nodes.length;j++){
  const a=nodes[Math.max(0,j-2)],b=nodes[j-1],d=nodes[j],e=nodes[Math.min(j+1,nodes.length-1)]
  const n=Math.max(4,Math.ceil(Math.hypot(b[0]-d[0],b[1]-d[1])/step))
  for(let i=0;i<n;i++){
   const t=i/n,f=t*t,g=f*t
   const k=2*g-3*f+1,h=(g-2*f+t)*.446,l=3*f-2*g,m=(g-f)*.446
   pts.push([k*b[0]+h*(d[0]-a[0])+l*d[0]+m*(e[0]-b[0]),k*b[1]+h*(d[1]-a[1])+l*d[1]+m*(e[1]-b[1]),mix(b[2]??1,d[2]??1,l)])
  }
 }
 const p=nodes.at(-1);pts.push([p[0],p[1],p[2]??1])
 for(let j=0;j<pts.length;j++){
  let a=pts[Math.max(0,j-1)],b=pts[Math.min(pts.length-1,j+1)]
  const dx=b[0]-a[0],dy=b[1]-a[1],h=1/(Math.hypot(dx,dy)||1)
  pts[j].push(-dy*h,dx*h)
 }
 return pts
}
function stripe(c,pts,first,last,w,shift,col,r,raw=.09){
 const p=new Path2D(),edge=[]
 for(let i=first;i<=last;i++){
  let [x,y,q,nx,ny]=pts[i],t=(i-first)/(last-first||1)
  const k=q*(shift+Math.sin(i*.41+shift)*w*raw*.34)
  const half=q*w*(.36+.14*Math.sin(Math.PI*t))*(1+raw*(r()-.5))
  const a=k-half,b=k+half
  p.lineTo(x+a*nx,y+a*ny);edge.push([x+b*nx,y+b*ny])
 }
 for(let j=edge.length-1;j>=0;j--)p.lineTo(...edge[j])
 p.closePath();c.fillStyle=col;c.fill(p)
}
export function swipe(c,nodes,w,col,seed=1,step=5){
 const pts=sample(nodes,step);stripe(c,pts,0,pts.length-1,w,0,col,rng(seed),.24)
}
export function load(c,nodes,w,cols,seed=1,bristles=12,step=4.3){
 const r=rng(72183+seed),pts=sample(nodes,step),n=pts.length-1
 stripe(c,pts,0,n,w,0,cols[0],r,.17)
 if(cols.length<2)return
 for(let j=0;j<bristles;j++){
  const spot=j<2?j?.376:-.357:r()-.5
  const wide=w*(j<2?.128:.011+.068*r()**2)
  let from=Math.floor(r()*n*(j<2?.05:.55)),to=Math.ceil(from+(n-from)*(j<2?.97:.18+.78*r()))
  stripe(c,pts,from,Math.min(n,to),Math.max(.61,wide),spot*w,cols[1+j%(cols.length-1)],r,.37)
 }
}
export function dry(c,x,y,w,h,seed,count){
 const r=rng(seed)
 for(let j=0;j<count;j++){
  const a=x+r()*w,b=y+r()*h,v=r()*9
  line(c,a,b,a+v,b+.45*v*(r()-.57),j%2?'#ffd4a12e':'#110d231d',.33+r()*1.91)
 }
}
