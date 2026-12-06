import {alpha,withState,sheet,rng,rect,oval,line,path,dot,TAU} from '../../kit/pen.js'
// Each skin is punched on a transparent canvas in isolation. Holes reveal other
// joints, cast shadows or the living screen, including at fractional transforms.
export const ebony='#1d0c0b',ink='#2e1210',ox='#5a2015',clay='#9e3821',red='#c95427',green='#214841',teal='#447765',brass='#b66c25',gold='#e9a740',shine='#ffda7d'
export function place(c,x,y,k,fn,a=0,ky=k){
 c.save();c.translate(x,y);c.rotate(a);c.scale(k,ky);fn(c);c.restore()
}
export function draw(c,d,f=ink,w=2.8,s=ebony){return path(c,d,f,s,w)}
export function etch(c,d,s=gold,w=1.8){return path(c,d,null,s,w)}
export function punch(c,fn){
 c.save();c.globalCompositeOperation='destination-out';fn(c);c.restore()
}
export function carve(c,d,w=1.4,color=gold){
 const q=typeof d==='string'?new Path2D(d):d
 if(w)etch(c,q,color,w*2)
 punch(c,g=>path(g,q,ebony))
}
export function seq(c,n,fn,a=0){
 for(let i=0;i<n;i++)place(c,0,0,1,g=>fn(g,i),a+i*TAU/n)
}
export function scallops(c,x,y,rad,n,size,open=true,a=0){
 place(c,x,y,1,g=>seq(g,n,(q,j)=>{
   dot(q,0,-rad,size+.75,j%3?gold:brass)
   if(open)punch(q,l=>dot(l,0,-rad,size,ebony))
   else dot(q,0,-rad,size,j%2?clay:shine)
 },a))
}
export function boss(c,x,y,r,k=0){
 dot(c,x,y,r,ebony)
 dot(c,x,y,r*.83,brass)
 dot(c,x-.055*r,y-.06*r,r*.69,gold)
 dot(c,x,y,r*.53,k?green:ox)
 dot(c,x,y,r*.26,ebony)
 dot(c,x-r*.26,y-r*.29,r*.17,shine)
 if(r>9)scallops(c,x,y,r*.67,10,Math.max(.3,r*.065),false)
}
export function flower(c,x,y,k,n=7,color=red){
 place(c,x,y,k,g=>{
  dot(g,0,0,20,ox,brass,1.6)
  seq(g,n,q=>{
   draw(q,'M0 -5 C-4 -8 -8 -16 0 -21 Q9 -15 0 -5Z',color,1.05,gold)
   carve(q,'M0 -10 Q-3 -13 0 -17 Q3 -13 0 -10Z',.62)
  })
  boss(g,0,0,6.5)
 })
}
export function leaf(c,x,y,k,a,col=green){
 place(c,x,y,k,g=>{
  draw(g,'M0 0 Q-27 -16 -15 -36 Q-6 -49 2 -57 Q0 -48 9 -38 C21 -19 11 -9 0 0Z',col,2,ebony)
  etch(g,'M-2 -3 Q-22 -23 -11 -36 L0 -50 Q-5 -27 1 -3Z M0 -5 Q20 -25 4 -40',brass,2)
  carve(g,'M-5 -12 Q-17 -27 -7 -35 Q-10 -21 -5 -12Z M4 -15 Q11 -26 4 -34 Q4 -26 4 -15Z',.95)
 },a)
}
const plates=new Map()
export function cut(c,id,box,fn,k=1.6){
 const [x,y,w,h]=box
 if(!plates.has(id)){
  const skin=sheet(w,h,k,g=>{g.translate(-x,-y);fn(g)})
  const g=skin.getContext('2d'),im=g.getImageData(0,0,skin.width,skin.height),d=im.data
  // A slight variation in the painted hide follows the puppet rather than the camera.
  const r=rng(id.split('').reduce((a,b)=>a*23+b.charCodeAt(0),33))
  for(let i=0;i<d.length;i+=4){
   if(d[i+3]<1)continue
   const v=(r()+r()-1)*9+(r()>.997?24:0)
   d[i]+=v;d[i+1]+=v*.76;d[i+2]+=v*.6
  }
  g.putImageData(im,0,0);plates.set(id,skin)
 }
 c.drawImage(plates.get(id),x,y,w,h)
}
