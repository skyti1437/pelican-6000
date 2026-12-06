import {path,rng,TAU,rect,dot,oval,sheet,line} from '../../kit/pen.js'
import {noise,wash,stamp,through} from '../../kit/ink.js'

export const soot='#20201c',smoke='#45443c',rice='#f4eddc',pale='#ada694'
const hermite=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
// A ribbon with a pressure track. Split the tip into a few untreated fibres as the brush lifts.
export function drag(c,pts,color=soot,seed=1,dry=.24){
 const r=rng(seed),row=[]
 for(let j=0;j<pts.length-1;j++){
  const a=pts[j-1]||pts[j],b=pts[j],e=pts[j+1],f=pts[j+2]||e
  const n=Math.max(3,Math.min(85,Math.ceil(Math.hypot(e[0]-b[0],e[1]-b[1])/2.4)))
  for(let i=0;i<n;i++)row.push(b.map((z,k)=>hermite(a[k],z,e[k],f[k],i/n)))
 }
 row.push(pts.at(-1))
 const front=[],back=[],spine=[]
 for(let i=0;i<row.length;i++){
  const [x,y,w]=row[i],a=row[i-1]||row[i],b=row[i+1]||row[i]
  const dx=b[0]-a[0],dy=b[1]-a[1],k=Math.max(.05,w*.5)/(Math.hypot(dx,dy)||1),vx=dy*k,vy=-dx*k
  const jitter=()=>1+dry*((w>12?.14:.41)*(r()-.5)+.29*noise(i*.085,seed%249))
  const l=jitter(),h=jitter()
  front.push([x+vx*l,y+vy*l]);back.push([x-vx*h,y-vy*h])
  spine.push([x,y,vx,vy])
 }
 const tract=through(front.concat(back.reverse()))
 tract.closePath();path(c,tract,color)
 if(dry>.32){
  c.save();c.clip(tract)
  const N=Math.min(26,2+Math.ceil(Math.max(...pts.map(z=>z[2]))*.32))
  for(let j=0;j<N;j++){
   const a=Math.floor(r()*row.length*.79),b=Math.min(row.length,a+3+Math.round(r()*row.length*.52)),k=(r()-.5)*2
   c.beginPath()
   for(let v=a;v<b;v++){
    const [x,y,dx,dy]=spine[v],m=k+.073*noise(v*.1,j+seed)
    c.lineTo(x+m*dx,y+m*dy)
   }
   c.strokeStyle=j%4===1?'#f5edda99':'#ede3cb50';c.lineWidth=.2+r()*1.32*dry;c.stroke()
  }
  c.restore()
 }
 return tract
}
export function pool(c,x,y,a,b,seed,opacity=.9,ang=0){
 const r=rng(seed)
 c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha*=opacity
 wash(c,1,0,a*1.46,b*1.35,soot,.51)
 const pts=[]
 for(let j=0;j<52;j++){
  const t=j*TAU/52,k=1+.15*noise(Math.cos(t)*3,seed+Math.sin(t)*3)+.06*(r()-.5)
  pts.push([a*Math.cos(t)*k,b*Math.sin(t)*k])
 }
 path(c,through(pts),soot);c.restore()
}
export function scatter(c,x,y,w,h,seed,n=18){
 const r=rng(seed)
 for(let i=0;i<n;i++){
  const k=.35+r()**3*5,t=TAU*r(),l=r()
  oval(c,x+l*w*Math.cos(t),y+l*h*Math.sin(t),k,k*(.5+.6*r()),r()<.5?'#28261ee0':'#37362d77',null,1,t)
 }
}
export function wheelPlate(){
 return sheet(214,214,2.45,c=>{
  c.translate(107,107)
  // The wrist moves round once, leaving a seam, broken hairs and a heavy first touch.
  const r=rng(4485)
  for(let j=0;j<37;j++){
   const shift=-.5+r(),a=j<3?.026:r()*.76,b=j<3?.976:.47+r()*.53
   c.beginPath()
   for(let i=0;i<208;i++){
    let t=i/207
    if(t<a||t>b)continue
    let q=TAU*t-.91,rad=92+shift*(2.7+7.6*Math.sin(t*4.8+.53)**2)+.68*noise(t*10,j/9)+.68*Math.sin(q*2)+.18*r()
    c.lineTo(Math.cos(q)*rad,Math.sin(q)*rad)
   }
   c.lineWidth=j===0?1.75:.33+r()*.83;c.strokeStyle=j<3?soot:'#201d19b0';c.stroke()
  }
  pool(c,60,-68,7,3,214,.8,.76)
  for(let j=0;j<5;j++){
   c.rotate(1.246)
   drag(c,[[0,-6,2.6],[3,-46,1.05],[0,-88,.2]],'#303023b3',j*30+12,.26)
  }
  pool(c,0,-1,8.2,6.1,78);dot(c,1,-2,1.8,rice)
 })
}
