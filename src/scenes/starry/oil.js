// Short flat-brush impressions with a ridge of displaced paint, a shadow lip and split tips.
import {rng,sheet,withState,path,TAU} from '../../kit/pen.js'
import {clamp} from '../../beat/timeline.js'
export const dark='#06152f',ultra='#112f69',cobalt='#175193',blue='#2878b0',lake='#489eae',
 corn='#609ed3',slate='#7fabc9',ice='#a9d8d3',moon='#ffe88b',lemon='#ffce39',orange='#ef8522',
 flame='#ca511d',umber='#703637',milk='#fff5c3',chalk='#ffffde',grass='#276268',night='#07142b'
export const take=(r,a)=>a[(r()*a.length)|0]
const W=78,H=30
let tips,cache=new Map()
function brushes(){
 const rand=rng(69931)
 return Array.from({length:7},(_,j)=>{
  const ph=rand()*TAU,skew=rand()-.5,curve=(rand()-.5)*.35
  const bristles=Array.from({length:50},()=>rand())
  const pigment=new Float32Array(W*H),opacity=new Float32Array(W*H)
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const k=y*W+x,t=(x-W/2)/(W*.5),v=(y-H*.5)/(H*.5)
   const p=(v-curve*(1-t*t)-.046*Math.sin(5*t+ph))*(1+skew*t*.55)+.025*Math.sin(t*3+ph)
   const fi=p*16+24,idx=fi|0,f=fi-idx
   const s=(bristles[idx]||.2)*(1-f)+(bristles[idx+1]||.4)*f
   const length=.78+.23*s-.18*Math.pow(Math.abs(p),3)
   const side=(.7+.07*Math.sin(t*13+ph)+.075*rand())*(1-.8*Math.pow(Math.abs(t),4))
   const q=Math.min((side-Math.abs(p))*8,(length-Math.abs(t))*16)
   if(q<0)continue
   const ridge=Math.max(0,1-Math.abs(p+.37+.11*Math.sin(2.6*t+ph))*10)
   const relief=(s-.5)*.52+.054*Math.cos(p*23+.25*Math.sin(4*t)+ph)+.19*ridge-.09*p+.075*(rand()-.55)
   opacity[k]=Math.min(1,q)*(.84+.16*rand())*(s<.14?.6:1)
   pigment[k]=relief
  }
  return {pigment,opacity}
 })
}
function brush(col,j){
 const key=col+j
 let el=cache.get(key)
 if(el)return el
 tips??=brushes()
 const bits=parseInt(col.slice(1),16),rgb=[bits>>16,bits>>8&255,bits&255],{pigment,opacity}=tips[j]
 el=sheet(W,H,1,g=>{
  const im=g.createImageData(W,H),d=im.data
  for(let i=0;i<W*H;i++)if(opacity[i]>0){
   const n=i*4,v=pigment[i]
   for(let k=0;k<3;k++)d[n+k]=rgb[k]+v*(v>0?Math.min(255-rgb[k],66+.64*rgb[k]):rgb[k]*.83)
   d[n+3]=opacity[i]*255
  }
  g.putImageData(im,0,0)
 })
 cache.set(key,el);return el
}
export function rinse(){tips=null;cache.clear()}
export function dab(c,r,x,y,t,l,w,col){
 if(l<.15||w<.07)return
 const el=brush(col,(r()*7)|0)
 c.save();c.translate(x,y);c.rotate(t)
 c.drawImage(el,-l*.61,-w*.76,l*1.22,w*1.52)
 c.restore()
}
export function drag(c,r,x,y,X,Y,w,col){
 dab(c,r,(x+X)/2,(y+Y)/2,Math.atan2(Y-y,X-x),Math.hypot(Y-y,X-x),w,col)
}
export function arcPaint(c,r,x,y,R,a,b,w,colors,scale=1){
 const n=Math.max(3,Math.ceil((b-a)*R/(12*scale)))
 for(let i=0;i<n;i++){
  const j=(i+.32*r())/n,t=a+j*(b-a),rr=R+w*(r()-.5)*.27
  dab(c,r,x+rr*Math.cos(t),y+rr*Math.sin(t),t+Math.PI*.5,(1.5+r()*.58)*R*(b-a)/n,w*(.72+.49*r()),take(r,colors))
 }
}
export function field(c,r,box,count,fn){
 const [x,y,w,h]=box
 for(let j=0;j<count;j++)fn(c,r,x+w*r(),y+h*r(),j)
}
export function oilPath(c,r,d,ground,stroke,weight,box,count,paint){
 const p=path(c,d,ground,stroke,weight)
 withState(c,()=>{c.clip(p);field(c,r,box,count,paint)})
 return p
}
// A painted ribbon follows a parametric curve. Several neighbouring strokes share a direction.
export function ribbon(c,r,fn,count,width,colors,l=30,w=6){
 for(let k=0;k<count;k++){
  const t=r(),q=(r()+r()-1)*width*(.43+.57*Math.sin(Math.PI*t))
  let [x,y]=fn(t),[X,Y]=fn(t+.003),a=Math.atan2(Y-y,X-x)
  dab(c,r,x-q*Math.sin(a),y+q*Math.cos(a),a+.15*(r()-.5),l*(.5+r()),w*(.52+r()),take(r,colors))
 }
}
export function fleck(c,r,x,y,z,hot=true){
 const colors=hot?[moon,lemon,'#f5bc27',milk,moon]:[ice,corn,slate,milk,ice]
 for(let i=0;i<22;i++){
  const a=r()*TAU,s=r()*z*.75
  dab(c,r,x+s*Math.cos(a),y+s*Math.sin(a),a+1.4,z*(1+r()*.74),(.24+r()*.62)*z,take(r,colors))
 }
 dab(c,r,x,y,-.4,z*1.25,z*.79,chalk)
}
