import {soft,smooth} from '../../beat/timeline.js'
import {tubePosition} from '../../beat/stage3c.js'
import {fault,front,illuminate,dotMatrix,lissajous} from '../../beat/oscillator.js'
import {pose} from '../../rig/pose.js'
import {shadow,traceFrame,appendArc} from '../../rig/trace.js'
import {sheet,rect,line,dot,alpha} from '../../kit/pen.js'

let low,spill,source
export function prepBeam(){
 low??=sheet(424,354,1,()=>{})
 spill??=sheet(142,118,1,()=>{})
 source??=sheet(848,708,1,()=>{})
}
function make(p,u,trail=false){
 const main=new Path2D(),thin=new Path2D(),rim=new Path2D()
 const f=fault(u)
 const rows=illuminate(traceFrame(p,!trail),u)
 for(const {pts,kind,w} of rows){
  if(trail&&(kind==='spoke'||kind==='fine'))continue
  const set=f>.8?main:kind==='rim'?rim:kind==='fine'||kind==='spoke'||w<2.12&&kind!=='solid'?thin:main
  appendArc(set,pts)
 }
 return {main,thin,rim}
}
function stroke(c,p,col,width=1,weight=1){
 c.strokeStyle=col
 c.lineWidth=2.76*width;c.stroke(p.main)
 c.lineWidth=1.54*width;c.stroke(p.thin)
 c.lineWidth=3.72*width*weight;c.stroke(p.rim)
}
function spot(c,x,y,r,col='#73ffae',a=1){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,col);g.addColorStop(.14,col+'ab');g.addColorStop(.44,col+'36');g.addColorStop(1,col+'00')
 alpha(c,a,()=>rect(c,x-r,y-r,2*r,2*r,g))
}
function spark(c,x,y,k){
 if(k<.001)return
 alpha(c,k,()=>{
  spot(c,x,y,72,'#75ffba',.87)
  for(let i=0;i<11;i++){
   const q=i*2.4,r=i%2?18:37
   line(c,x-.3,y,x+r*Math.cos(q),y+.72*r*Math.sin(q),'#b8ffe1a6',1.3)
  }
  line(c,x-43,y,x+43,y,'#baffe9df',1.2)
  dot(c,x,y,5.8,'#e0fff0')
 })
}
// Bloom is evaluated on two progressively smaller plates. Historical traces
// are rebuilt from time, never copied from the previous frame.
function tube(c,p,u){
 const b=source.getContext('2d')
 b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,848,708)
 b.setTransform(1,0,0,1,424,590);b.lineCap=b.lineJoin='round';b.globalCompositeOperation='source-over'
 const f=fault(u),live=make(p,u),now=tubePosition(u)
 for(let i=4;i>0;i--){
  let delta=i*.026
  if(u<delta||u>5.95)continue
  const q=pose(p.phase-delta,p.t-delta),old=tubePosition(u-delta)
  b.save();b.translate((old.x-now.x)/now.scale-2*i,(old.y-now.y)/now.scale+.66*i)
  b.scale(old.scale/now.scale,old.scale/now.scale)
  b.globalAlpha=(.51+.25*Math.abs(f-fault(u-delta)))*Math.pow(.55,i)
  stroke(b,make(q,u-delta,true),'#33ffa0',1.18);b.restore()
 }
 const pix=dotMatrix(u)
 if(pix>.05)b.setLineDash([8.8,3.8*pix])
 stroke(b,live,'#11e67946',2.11)
 stroke(b,live,'#39fa8c',.99)
 stroke(b,live,'#b6ffd2',.42)
 b.setLineDash([])
 if(f>.3)alpha(b,f,()=>{
  const [x,y]=lissajous(u*2.25,u)
  spot(b,x,y,25,'#75ffb1');dot(b,x,y,3.7,'#fcfff1')
 })
 if(u<.19){
  const z=-front(u)
  const ramp=b.createLinearGradient(0,z-12,0,z+10)
  ramp.addColorStop(0,'#0000');ramp.addColorStop(1,'#000')
  b.globalCompositeOperation='destination-in';rect(b,-424,-590,848,708,ramp);b.globalCompositeOperation='source-over'
 }
 for(const [dst,src] of [[low,source],[spill,low]]){
  const d=dst.getContext('2d')
  d.clearRect(0,0,dst.width,dst.height);d.imageSmoothingEnabled=true;d.imageSmoothingQuality='medium'
  d.drawImage(src,0,0,dst.width,dst.height)
 }
 c.save();c.globalCompositeOperation='lighter'
 for(const [img,w,h,a] of [[spill,870,727,.30],[spill,852,712,.60],[low,848,708,.30],[source,848,708,.90]]){
  c.globalAlpha=a;c.drawImage(img,-w*.5,-236-h*.5,w,h)
 }
 c.globalAlpha=1
 if(u<.47){
  spark(c,-148,-1,1-smooth(.018,.19,u));spark(c,168,-1,1-smooth(.023,.21,u))
  const a=p.nod*.78,x=270*Math.cos(a)-28*Math.sin(a)+31,y=270*Math.sin(a)+28*Math.cos(a)-421
  spark(c,x,y,smooth(.11,.145,u)*(1-smooth(.175,.35,u)))
 }
 c.restore()
}
export function vectorBird(c,p,s){
 const u=s.u
 if(u<0){shadow(c,p);return}
 if(u<.32)alpha(c,1-soft(.102,.32,u),()=>shadow(c,p))
 // A vignetting sleeve lets the trace leave the glass without vanishing in
 // the bright hardware at either end of the travelling shot.
 if(u>.02&&s.inTube<.99){
  const a=soft(.02,.3,u)*(1-soft(.1,.99,s.inTube??0))
  alpha(c,.94*a,()=>{
   c.save();c.translate(0,-242);c.scale(1.07,1)
   const g=c.createRadialGradient(0,0,155,0,0,422)
   g.addColorStop(0,'#03180fff');g.addColorStop(.61,'#02150fd9');g.addColorStop(1,'#071b1000')
   rect(c,-427,-427,854,854,g);c.restore()
  })
 }
 tube(c,p,u)
}
