// 31 inks + transparent. All geometry, including type, is scan-converted
// into palette indices. Only the final nearest-neighbour display uses canvas.
export const palette=[
 '00000000','171b3b','293258','474d77','706797','b58099','e7958d','ffc19b',
 'ffe19b','fff1ca','fffcee','b8e5e7','78c6de','4599c7','3277ae','295988',
 '1c4664','197685','27acac','6bdbc3','cce280','ffdb49','ff9c31','ed582f',
 'ab373c','683343','a65348','d47552','ef9e65','f8ca8d','68a261','355f60'
]
const rgb=Uint32Array.from(palette,(s,i)=>i?0xff000000|parseInt(s.slice(4),16)<<16|parseInt(s.slice(2,4),16)<<8|parseInt(s.slice(0,2),16):0)
export const rnd=Math.round
export const mod=(a,b)=>((a%b)+b)%b
export class Bits{
 constructor(w,h,x=0,y=0){
  this.w=w;this.h=h;this.x=x;this.y=y
  this.d=new Uint8Array(w*h)
 }
 clear(){this.d.fill(0)}
 get(x,y){
  x=rnd(x)-this.x;y=rnd(y)-this.y
  return x<0||x>=this.w||y<0||y>=this.h?0:this.d[y*this.w+x]
 }
 dot(x,y,k){
  x=rnd(x)-this.x;y=rnd(y)-this.y
  if(x>=0&&x<this.w&&y>=0&&y<this.h)this.d[y*this.w+x]=k
 }
 bar(x,y,w,h,k){
  const a=Math.max(0,rnd(x)-this.x),b=Math.min(this.w,rnd(x+w)-this.x)
  if(a>=b)return
  const j=Math.min(this.h,rnd(y+h)-this.y)
  for(let v=Math.max(0,rnd(y)-this.y);v<j;v++)this.d.fill(k,v*this.w+a,v*this.w+b)
 }
 line(x,y,u,v,k,z=1){
  x=rnd(x);y=rnd(y);u=rnd(u);v=rnd(v)
  let a=Math.abs(u-x),b=-Math.abs(v-y),sx=x<u?1:-1,sy=y<v?1:-1,e=a+b,f=z>>1
  for(;;){
   if(z===1)this.dot(x,y,k);else this.bar(x-f,y-f,z,z,k)
   if(x===u&&y===v)return
   let m=2*e
   if(m>=b){e+=b;x+=sx}
   if(m<=a){e+=a;y+=sy}
  }
 }
 route(q,k,z=1){
  for(let i=2;i<q.length;i+=2)this.line(q[i-2],q[i-1],q[i],q[i+1],k,z)
 }
 poly(q,k){
  let lo=1e5,hi=-1e5
  for(let i=1;i<q.length;i+=2){lo=Math.min(lo,q[i]);hi=Math.max(hi,q[i])}
  for(let y=Math.max(this.y,Math.ceil(lo));y<hi&&y<this.h+this.y;y++){
   const cuts=[]
   for(let i=0,j=q.length-2;i<q.length;j=i,i+=2){
    const a=q[i+1],b=q[j+1]
    if((a>y)!==(b>y))cuts.push(rnd(q[i]+(q[j]-q[i])*(y-a)/(b-a)))
   }
   cuts.sort((a,b)=>a-b)
   for(let j=0;j+1<cuts.length;j+=2)this.bar(cuts[j],y,cuts[j+1]-cuts[j]+1,1,k)
  }
  this.route(q,k);this.line(q[0],q[1],q[q.length-2],q[q.length-1],k)
 }
 oval(x,y,w,h,k){
  x=rnd(x);y=rnd(y);h=rnd(h)
  if(!h){this.bar(x-w,y,w*2+1,1,k);return}
  for(let j=-h;j<=h;j++){
   const a=Math.floor(w*Math.sqrt(1-j*j/(h*h))+.45)
   this.bar(x-a,y+j,2*a+1,1,k)
  }
 }
 // Compositing uses the source's own registration point, including mirrored sprites.
 put(src,X=0,Y=0,colour=0,flip=false){
  const a=rnd(X)-this.x,b=rnd(Y)-this.y+src.y,w=src.w,sign=flip?-1:1
  const l=flip?a-src.x-w+1:a+src.x
  if(l+w<=0||l>=this.w)return
  for(let y=Math.max(0,-b);y<Math.min(src.h,this.h-b);y++){
   const pos=(y+b)*this.w
   for(let x=Math.max(l,0);x<Math.min(this.w,l+w);x++){
    const ink=src.d[y*w+sign*(x-a)-src.x]
    if(ink)this.d[pos+x]=colour||ink
   }
  }
 }
 edge(k,n=1){
  const d=this.d.slice(),w=this.w
  for(let i=0;i<d.length;i++){
   if(!d[i])continue
   const x=i%w,y=Math.floor(i/w)
   for(let v=-n;v<=n;v++)for(let a=-n;a<=n;a++){
    if(a*a+v*v>n*n+.2||x+a<0||x+a>=w||y+v<0||y+v>=this.h)continue
    const j=i+a+v*w
    if(!d[j])this.d[j]=k
   }
  }
  return this
 }
 // Each surface keeps its own tiny backing buffer. Redrawing any frame after
 // a seek overwrites every indexed pixel, including those which became clear.
 display(c,x=0,y=0,unit=4){
  if(!this.im){
   const el=document.createElement('canvas');el.width=this.w;el.height=this.h
   this.g=el.getContext('2d',{willReadFrequently:true})
   this.im=this.g.createImageData(this.w,this.h)
   this.out=new Uint32Array(this.im.data.buffer)
  }
  for(let i=0;i<this.d.length;i++)this.out[i]=rgb[this.d[i]]
  this.g.putImageData(this.im,0,0)
  c.save();c.imageSmoothingEnabled=false
  c.drawImage(this.g.canvas,x+this.x*unit,y+this.y*unit,this.w*unit,this.h*unit)
  c.restore()
 }
}
export function glint(b,x,y,r,w=10,k=21){
 b.line(x-r,y,x+r,y,k)
 b.line(x,y-r-1,x,y+r+1,k)
 if(r>2)b.oval(x,y,1,1,w)
 b.dot(x,y,w)
}
