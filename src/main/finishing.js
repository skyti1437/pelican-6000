import {intro} from './opening.js'
import {press} from './press.js'
import {finale} from '../scenes/code.js'
import {rider} from '../rig/pelican.js'
import {edgeZoom} from '../beat/final.js'
import {GROUND,STEP,HEIGHT,mix,smooth,clamp} from '../beat/timeline.js'
import {alpha,sheet,ink,rust,line,rule,grainPaper,rect,withState} from '../kit/pen.js'

let drawing,chair
// A copper-coloured pencil, with hatch spacing in paper coordinates. The
// travelling wash crosses the drawing as the pedals begin to turn.
function frontispiece(c,p,t){
 if(t>=2.72){rider(c,p,'#216269');return}
 const w=840,h=700,k=1.25
 drawing??=sheet(w,h,1,()=>{})
 const q=drawing.getContext('2d')
 q.clearRect(0,0,w,h)
 withState(q,()=>{q.scale(k,k);q.translate(308,526);rider(q,p,'#216269')})
 const pixels=q.getImageData(0,0,w,h),d=pixels.data
 const sweep=1.46*smooth(1.48,2.72,t)-.22
 for(let y=0,n=0;y<h;y++)for(let x=0;x<w;x++,n+=4){
  if(!d[n+3])continue
  const g=.26*d[n]+.62*d[n+1]+.12*d[n+2]
  const fiber=((Math.imul(x,2731)^Math.imul(y,9511)^Math.imul(x*y,14777))&31)-15
  const shade=1-g/255
  const hatch=((x+y*2)%9<2?46:0)+((x*2-y+720)%13<2?24:0)
  const v=clamp(27+g*.89+fiber*.72-hatch*shade*(1.5-shade),22,248)
  const z=.1+.9*smooth(-.16,.16,sweep-x/w+.18*(.5-y/h))
  d[n]=mix(v+4,d[n],z)
  d[n+1]=mix(v-3,d[n+1],z)
  d[n+2]=mix(v-14,d[n+2],z)
 }
 q.putImageData(pixels,0,0)
 c.drawImage(drawing,-308,-526,w/k,h/k)
}
// The unsigned twenty-first print is struck from the very same press set.
// A luminance gradient leaves just the contours and a few ruled midtones.
function drypoint(c){
 press(c,126)
 const image=c.getImageData(0,0,1000,1000),d=image.data,L=new Float32Array(1e6)
 for(let j=0;j<L.length;j++)L[j]=(d[j*4]*.26+d[j*4+1]*.62+d[j*4+2]*.12)
 for(let y=0,n=0;y<1000;y++)for(let x=0;x<1000;x++,n++){
  const a=clamp((x-2)/70)*clamp((998-x)/70)*(1-smooth(688,799,y))
  const dx=x>0&&x<999?L[n+1]-L[n-1]:0,dy=y>0&&y<999?L[n+1000]-L[n-1000]:0
  const h=(1-L[n]/255)*((x+2*y)%11<2?24:6)
  const m=a*(Math.min(130,.86*Math.hypot(dx,dy))+h)
  d[4*n]=245-m;d[4*n+1]=237-m;d[4*n+2]=218-m;d[4*n+3]=255
 }
 c.putImageData(image,0,0);grainPaper(c,1000,1000,1.25)
 line(c,0,GROUND,1000,GROUND,ink,3)
 alpha(c,.54,()=>line(c,0,GROUND+54,1000,GROUND+54,ink,1.6))
 for(let j=0;j<10;j++)line(c,35+100*j,831,65+100*j,831,'#a79980',2)
 alpha(c,.55,()=>rule(c,500,917,485,rust))
}
function lastLeaf(c,t){
 const a=smooth(125.69,126.99,t)
 if(a<1)c.drawImage(chair??=sheet(1000,1000,1,drypoint),0,0)
 alpha(c,a,()=>press(c,t))
}
function trim(c,away,push){
 alpha(c,.65*smooth(.48,1,away)*(1-smooth(0,.65,push)),()=>{
  c.strokeStyle='#73583a';c.lineWidth=2.8;c.strokeRect(-3,-3,1006,1006)
  rect(c,0,1004,1006,4,'#ad9771')
 })
}
export const finish={...finale,pitch:STEP*edgeZoom,fy:HEIGHT/2,
 intro:(c,t,x,y)=>intro(c,t,x,y,true),frontispiece,lastLeaf,trim}
