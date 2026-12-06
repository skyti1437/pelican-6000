// Two exposures of the same drawing. The film printer fills the outside shapes.
// The XY display visits the same points with the beam switched on.
import {axles,bb} from './pose.js'
import {TAU,mix} from '../beat/timeline.js'
const outlines=new Map()
function bezier(src){
 if(outlines.has(src))return outlines.get(src)
 const tokens=src.match(/[MLQCZ]|-?(?:\d+\.?\d*|\.\d+)/g),out=[]
 let i=0
 const next=()=>[+tokens[i++],+tokens[i++]]
 while(i<tokens.length){
  const cmd=tokens[i++]
  if(cmd==='M'){out.push(next());continue}
  if(!'LCQZ'.includes(cmd))throw Error('Trace command '+cmd+' in '+src)
  const pts=[out.at(-1)]
  if(cmd==='Q'||cmd==='C')pts.push(next())
  if(cmd==='C')pts.push(next())
  pts.push(cmd==='Z'?out[0]:next())
  let length=0
  for(let j=1;j<pts.length;j++)length+=Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1])
  const n=Math.max(2,Math.ceil(length/3.9))
  for(let m=1;m<=n;m++){
   const t=m/n
   let work=pts
   while(work.length>1)work=work.slice(1).map(([x,y],j)=>[mix(work[j][0],x,t),mix(work[j][1],y,t)])
   out.push(work[0])
  }
 }
 outlines.set(src,out)
 return out
}
function ring(x,y,r,a=0,b=TAU,n=Math.max(16,Math.ceil((b-a)*r/3.6)),ry=r){
 return Array.from({length:n+1},(_,i)=>[x+Math.cos(mix(a,b,i/n))*r,y+Math.sin(mix(a,b,i/n))*ry])
}
const spin=(x,y,a,X=x,Y=y)=>{
 const co=Math.cos(a),si=Math.sin(a)
 return ([u,v])=>[X+co*(u-x)-si*(v-y),Y+si*(u-x)+co*(v-y)]
}
const pv=a=>[a.x,a.y]
function segment(a,b){
 const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/5)
 return Array.from({length:n+1},(_,j)=>[mix(a[0],b[0],j/n),mix(a[1],b[1],j/n)])
}
export function traceFrame(p,details=true){
 const paths=[]
 const add=(pts,w=2,kind='rod')=>paths.push({pts,w,kind})
 const curve=(d,w,k,fn)=>{const v=bezier(d);add(fn?v.map(fn):v,w,k)}
 const line=(a,b,w,k)=>add(segment(a,b),w,k)
 for(const x of axles){
  add(ring(x,-96,91.5),9,'rim')
  if(details)add(ring(x,-96,84.5),1,'fine')
  for(let i=0;i<16;i++){
   const q=TAU*i/16+p.spin
   line([x+Math.cos(q+.5)*8,-96+Math.sin(q+.5)*8],[x+Math.cos(q)*88,-96+Math.sin(q)*88],i%4?1.9:2.85,'spoke')
  }
  add(ring(x,-96,8.5),2.2,'solid')
  const r=x<0
  add(ring(x,-96,103,r?3.53:3.75,r?5.82:5.13),5)
 }
 curve('M-219 -210 L-101 -210 L-79 -201',4)
 curve('M-209 -210 L-148 -96 L-112 -209',3)
 function leg(j){
  let {hip,knee,ankle,pedal,tilt}=p.legs[j],a=pv(hip),b=pv(knee),e=pv(ankle)
  line([0,bb],pv(pedal),6.7,'crank')
  line(a,b,13,'limb');line(b,e,10.4,'limb')
  add(ring(knee.x,knee.y,6.7),1,'solid')
  const toe=spin(0,0,tilt,pedal.x,pedal.y)
  curve('M-22 -11 Q-19 -18 -10 -13 L0 -10 Q22 -15 31 -9 L25 -6 Q35 -3 34 0 L11 -1 L-2 1 Q-23 3 -22 -11Z',1.6,'solid',toe)
  line(toe([-19,2]),toe([21,2]),5.5)
 }
 leg(1)
 curve('M-148 -96 L-44 -207 L100 -207 L0 -91 L-149 -96',7.3)
 curve('M0 -91 L-56 -242',9)
 curve('M95 -243 Q113 -141 168 -96',8)
 curve('M94 -240 Q143 -260 123 -279 Q116 -285 97 -282',5.6)
 curve('M110 -260 C140 -254 132 -221 151 -196',1.95)
 curve('M-90 -246 Q-74 -258 -13 -244 L-16 -237 Q-37 -238 -47 -232 Q-78 -223 -90 -246Z',2,'solid')
 line([85,-282],[110,-282],10)
 curve('M112 -284 Q118 -304 132 -295 Q139 -292 140 -282Z',1.9,'solid')
 curve('M-150 -107 L-2 -118',2.4)
 curve('M-149 -85 L-2 -64',2.4)
 add(ring(0,bb,26),3.9)
 for(let j=0;j<5;j++){
  let a=p.legs[0].phi+j*TAU/5
  line([0,bb],[24*Math.cos(a),bb+24*Math.sin(a)],2.5)
 }
 leg(0);add(ring(0,bb,5.3),2,'solid')
 const body=spin(-44,-247,p.lean,-44,-247+p.bounce),tilt=spin(31,-421,p.nod*.78)
 const head=pt=>body(tilt(pt))
 const plumage='M-23 -352 C-14 -383 -17 -414 7 -448 L66 -441 C47 -404 58 -370 56 -337 Q58 -316 99 -292 L101 -278 Q75 -271 47 -281 C-14 -222 -108 -243 -166 -299 Q-198 -302 -226 -329 L-198 -324 Q-220 -333 -226 -353 Q-173 -324 -126 -343 Q-66 -366 -23 -352Z'
 const skull='M1 -423 Q-5 -448 -39 -455 L-18 -459 Q-47 -463 -55 -475 Q-27 -471 4 -477 L-31 -490 Q4 -491 29 -485 C60 -495 88 -473 90 -452 L83 -428 Q52 -395 14 -411Z'
 curve(plumage,2.6,'solid',body)
 curve(skull,2,'skull',head)
 curve('M73 -448 Q165 -446 287 -417 Q311 -412 302 -393 L295 -386 L289 -403 Q240 -381 183 -364 Q115 -346 96 -384 Q79 -408 73 -448Z',2.3,'solid',head)
 add(ring(55,-453,13,0,TAU,32,12).map(head),2,'eye')
 add(ring(58,-454,5,0,TAU,19,5).map(head),2,'solid')
 if(details){
  const fine=(d,fn)=>curve(d,1.2,'fine',fn)
  fine('M79 -430 Q179 -426 289 -403',head)
  fine('M100 -411 Q126 -340 257 -392',head)
  fine('M42 -470 Q57 -482 76 -466',head)
  fine('M-32 -464 Q4 -465 10 -443',head)
  fine('M-9 -353 Q11 -375 16 -404',body)
  fine('M-193 -320 Q-154 -309 -102 -336 C-39 -368 -5 -334 -31 -301 Q-92 -248 -193 -320Z',body)
  fine('M-167 -315 Q-134 -303 -85 -321 Q-107 -305 -120 -303 Q-84 -301 -66 -318',body)
  fine('M-47 -342 Q-7 -339 22 -310 Q55 -289 97 -287',body)
  fine('M-20 -309 Q18 -283 59 -280',body)
  fine('M-142 -307 Q-109 -266 -53 -266',body)
  fine('M-4 -390 Q14 -405 7 -425',body)
 }
 return paths
}
export function appendArc(path,pts){
 path.moveTo(pts[0][0],pts[0][1])
 for(let j=1;j<pts.length;j++)path.lineTo(pts[j][0],pts[j][1])
}
export function shadow(c,p,colour='#121112'){
 const paths=traceFrame(p,false),eye=paths.find(t=>t.kind==='eye')
 c.save();c.fillStyle=c.strokeStyle=colour;c.lineCap='round';c.lineJoin='round'
 for(const {pts,w,kind} of paths){
  if(kind==='eye')continue
  const q=new Path2D();appendArc(q,pts)
  if(kind==='skull'){appendArc(q,eye.pts);c.fill(q,'evenodd')}
  else if(kind==='solid')c.fill(q)
  c.lineWidth=w;c.stroke(q)
 }
 c.restore()
}
