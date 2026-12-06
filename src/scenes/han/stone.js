// Positive paper / negative ink. The worn matrix is fixed to paper coordinates.
// Mobile carvings carry a second, finer matrix to keep their broken edges in motion.
import {rng,sheet,line,oval,dot,path,rect,alpha,withState,TAU} from '../../kit/pen.js'
import {noise,rough,through,fracture,stamp,silkOn,nib} from '../../kit/ink.js'
export const bone='#e6e1cd',grey='#c2c1b4',white='#f1eddb',ash='#a0a196',soot='#191c1c',black='#111514'
export function at(c,x,y,k,fn,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);fn();c.restore()
}
export function blade(c,d,ink=bone,w=3){return path(c,d,null,ink,w)}
export function carved(c,d,fill=bone,w=3,col=soot){return path(c,d,fill,col,w)}
export function braid(c,d,w=7,color=bone){
 blade(c,d,black,w+4.6);blade(c,d,color,w)
}
export function nick(c,pts,w,color=bone,seed=5){
 const r=rng(seed)
 nib(c,fracture(pts,r,.025,5.1),w,color,r,.25)
}
const plates=new Map()
export function cut(c,id,box,fn,wear=.85,res=1.45){
 const [x,y,w,h]=box
 if(!plates.has(id)){
  const s=sheet(w,h,res,g=>{g.translate(-x,-y);fn(g)})
  const ctx=s.getContext('2d'),W=s.width,H=s.height,im=ctx.getImageData(0,0,W,H)
  const d=im.data,src=d.slice(),r=rng(id.split('').reduce((a,k)=>(a*37+k.charCodeAt(0))|0,83842))
  for(let row=1;row<H-1;row++)for(let col=1;col<W-1;col++){
   const i=4*(row*W+col),u=col/res,v=row/res
   const a=noise(u*.58,v*.45),b=noise(31+u*.17,v*.21+4)
   const sx=Math.round((.86*a+.32*b+r()-.5)*res*wear*.9)
   const sy=Math.round((.56*noise(9+u*.51,v*.54)+.45*b+r()-.5)*res*wear)
   const j=i+4*(sx+W*sy)
   if(!src[j+3]){d[i+3]=0;continue}
   const t=r(),p=a*.54+b*.24+noise(u*.061,23+v*.06)*.43+t
   let f=1-.11*wear*Math.max(0,p),delta=(r()-.5)*19+a*7
   if(p>1.32||t>.985)f*=.22
   if(p>1.59)f=0
   for(let k=0;k<3;k++)d[i+k]=src[j+k]+delta
   d[i+3]=src[j+3]*(.92+.08*r())*f
  }
  ctx.putImageData(im,0,0);plates.set(id,s)
 }
 c.drawImage(plates.get(id),x,y,w,h)
}
let bed,mask
export function form(fries){
 if(bed)return
 const W=2000,H=1060,r=rng(16343)
 let holes
 bed=sheet(W,H,1,c=>{
  const data=c.createImageData(W,H),d=data.data
  holes=c.createImageData(W,H)
  const top=holes.data
  for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k+=4){
   let u=x+y*.19
   const slow=noise(x/152,y/164),m=noise(u/43,y/28),f=noise(u/9,y/12),p=noise(u/2.5,y/2.3)
   const t=r(),t2=r(),s=p*.59+f*.52+m*.38+slow*.21
   let a=(t-.5)*18+(t2-.5)*10+5*p+6*f+9*m+9*slow
   const dry=s+.88*t
   if(dry>1.17)a+=8+(dry-1.17)*55
   if(dry>1.54||t>.997)a+=54+t2*72
   if(dry>1.76)a+=58
   let linear=(y+118+x*.08+noise(x/47,y/20)*2)%56
   if(linear<1.3&&f>.35)a+=22
   d[k]=27+a;d[k+1]=30+a;d[k+2]=29+a*.96;d[k+3]=255
   let q=t2-.12*p+.16*f-.19*m+.15*slow
   top[k]=d[k];top[k+1]=d[k+1];top[k+2]=d[k+2]
   top[k+3]=q>1.17?206:q>1.05?112:q>.92?58:1+25*Math.max(0,q-.57)
  }
  c.putImageData(data,0,0);c.translate(500,30)
  silkOn(c,-500,-30,W,H,.45)
  for(let i=0;i<320;i++){
   const x=r()*W-500,y=r()*H-30
   stamp(c,i%4,i,x,y,47+r()*129,24+r()*126,-.2-r()*.57,.47)
  }
  fries(c)
 })
 mask=sheet(W,H,1,c=>{
  c.putImageData(holes,0,0);c.translate(500,30)
  function split(a,b,seed,w){
   const seq=fracture([a,b],rng(seed),.175,3.6)
   for(let j=1;j<seq.length;j++){
    let [x,y]=seq[j-1],[h,v]=seq[j],z=w*(.4+.8*r())*(1-j/seq.length)
    line(c,x-.4,y-1.2,h-.4,v-1.2,'#b8b4a373',.42+z*.57)
    line(c,x,y,h,v,'#111514cc',.35+z)
    if(r()<.28)oval(c,h,v,r()*3.2*z,.32+r()*z,'#e5dec760',null,0,-.2+r()*.9)
   }
  }
  for(const [a,b,w] of [[[-415,222],[-215,624],3.6],[[-204,983],[42,828],3],[[1096,41],[1271,263],3.5],[[1480,821],[1157,740],3.7],[[99,28],[217,105],3.1],[[742,1029],[891,899],4.3],[[448,1031],[521,847],2.8]]){
   split(a,b,r()*1e8,w)
  }
  for(let i=0;i<310;i++){
   const x=r()*W-500,y=r()*H-30,dir=r()*Math.PI
   const len=10+r()**2*59,sx=Math.cos(dir)*len,sy=Math.sin(dir)*len
   const n=6+18*r()
   for(let j=0;j<n;j++){
    let a=r(),dx=x+sx*a+r()*4,dy=y+sy*a+r()*4
    oval(c,dx,dy,.42+r()**3*2,.35+r()*.86,r()<.52?'#181b1bd9':'#dcdcca66',null,0,dir)
   }
  }
 })
}
export const ground=c=>c.drawImage(bed,-500,-30)
export const rub=c=>c.drawImage(mask,-500,-30)
