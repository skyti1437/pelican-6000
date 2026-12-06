import {TAU,mix,soft,clamp} from './timeline.js'
// One beat in the wrong detent. The bounce is mechanical and does not extend
// the XY fault beyond its second downbeat.
export const fault=u=>soft(2,2.173,u)*(1-soft(2.356,2.50,u))
export const grip=u=>soft(1.07,1.83,u)*(1-soft(2.84,3.62,u))
export const dial=u=>-.61+1.30*fault(u)-.088*soft(2.47,2.535,u)*(1-soft(2.54,2.69,u))
export const phosphor=u=>u<0?0:1
export const front=u=>u<0?0:mix(17,571,clamp(u/.178))
export const exposure=(u,height)=>u<0?0:1-soft(front(u)-10,front(u)+12,height)
export const dotMatrix=u=>soft(4.45,5.27,u)*(1-soft(5.39,5.99,u))
export function lissajous(v,u){
 const t=TAU*v,detune=2.36*(u-2.265)
 return [4+254*Math.sin(5*t+.01+detune),-241+209*Math.sin(4*t-.15*detune)]
}
export function illuminate(p,u,tremor=true){
 const f=fault(u),size=dotMatrix(u)
 let length=0
 const travel=f===0?null:p.map(({pts})=>{
  const arc=new Float64Array(pts.length)
  arc[0]=length
  for(let i=1;i<pts.length;i++){
   const a=pts[i-1],b=pts[i]
   length+=Math.hypot(b[0]-a[0],b[1]-a[1])
   arc[i]=length
  }
  return arc
 })
 return p.map(({pts,w,kind},m)=>{
  const xy=pts.map(([x,y],i)=>{
   if(f>0){
    const [X,Y]=lissajous(travel[m][i]/length,u)
    x=mix(x,X,f);y=mix(y,Y,f)
   }
   if(tremor){
    const flutter=.24+.41*f
    x+=flutter*Math.sin(95*u+y*.31)+.13*Math.cos(349*u+.66*y)
    y+=flutter*Math.cos(117*u+x*.14)
   }
   if(size>0){
    x=mix(x,Math.round(x/6)*6,size)
    y=mix(y,Math.round(y/6)*6,size)
   }
   return [x,y]
  })
  return {pts:xy,w,kind}
 })
}
