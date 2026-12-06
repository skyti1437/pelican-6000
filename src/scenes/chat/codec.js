// Indexed GIF simulation. The sky, road and rider share this exact table.
// A cube alone wastes many colours on greens and gives very rough skin tones.
// Reserve 96 entries for the pen, the warm sunset and the foam on the water.
import {sheet} from '../../kit/pen.js'
const table=new Uint32Array(256),lookup=new Uint8Array(32768)
const pattern=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(n=>Math.round((n-7.5)*1.92))
const ramps=[
 ['151f3e','2d4b6c','628caa','c0e3f0','fffdf0'],
 ['21294b','14638f','239eb9','62dbde','fafbc3'],
 ['f9674b','ff955d','ffce70','ffeb9b','fffbe2'],
 ['fff291','ffaf71','ff9181','e0788f','9e5b88'],
 ['332846','a33b4c','f45844','ffa96e','fff8ca'],
 ['257387','62b6c0','9ad5cb','c3e6ce','fff9e1'],
]
const toRGB=h=>[0,2,4].map(k=>parseInt(h.slice(k,k+2),16))
let built=false
export function prepare(){
 if(built)return
 const cols=[]
 for(let a=0;a<5;a++)for(let b=0;b<8;b++)for(let c=0;c<4;c++)cols.push([a*63.75,b*255/7,c*85])
 for(const ramp of ramps)for(let k=0;k<16;k++){
  const f=k*4/15,n=Math.min(3,Math.floor(f)),a=toRGB(ramp[n]),b=toRGB(ramp[n+1])
  cols.push(a.map((v,j)=>v+(b[j]-v)*(f-n)))
 }
 for(let i=0;i<256;i++){
  const [r,g,b]=cols[i].map(Math.round)
  table[i]=(255<<24)|(b<<16)|(g<<8)|r
 }
 for(let i=0;i<lookup.length;i++){
  const r=(i>>10)*255/31,g=(i>>5&31)*255/31,b=(i&31)*255/31
  let d=1e9,n=0
  for(let j=0;j<256;j++){
   const a=cols[j],x=r-a[0],y=g-a[1],z=b-a[2],q=x*x+1.28*y*y+.86*z*z
   if(q<d){n=j;d=q}
  }
  lookup[i]=n
 }
 built=true
}
const step=v=>Math.min(31,Math.max(0,v)>>3)
// Quantize the transparent cutout and opaque plate separately. Never dither the
// window, its text, or the continuously travelling camera into the GIF.
export function indexed(w,h,draw){
 const canvas=sheet(w,h,1,()=>{}),c=canvas.getContext('2d')
 let last=null
 return (key,args)=>{
  if(key===last)return canvas
  c.clearRect(0,0,w,h);c.save();draw(c,args);c.restore()
  const im=c.getImageData(0,0,w,h),src=im.data,pix=new Uint32Array(src.buffer)
  for(let y=0,n=0;y<h;y++)for(let x=0;x<w;x++,n++){
   const d=pattern[(y&3)*4+(x&3)],j=n*4
   if(src[j+3]<107+3*d){pix[n]=0;continue}
   const k=(step(src[j]+d)<<10)|(step(src[j+1]+d)<<5)|step(src[j+2]+d)
   pix[n]=table[lookup[k]]
  }
  c.putImageData(im,0,0);last=key;return canvas
 }
}
export const place=(c,x,y,scale,fn,a=0)=>{
 c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(scale,scale);fn();c.restore()
}
export function grad(c,y,h,...cols){
 const g=c.createLinearGradient(0,y,0,y+h)
 for(let i=0;i<cols.length;i++)g.addColorStop(i/(cols.length-1),cols[i])
 return g
}
export function stamp(c,im,x,y,w,h){
 c.save();c.imageSmoothingEnabled=false;c.drawImage(im,x,y,w,h);c.restore()
}
