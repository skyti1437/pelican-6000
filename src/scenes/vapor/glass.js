import {withState,alpha,path,rect,oval,dot,line,TAU} from '../../kit/pen.js'
export const navy='#241151',ink='#361b73',blue='#5058d1',cyan='#64fffe',pink='#ff65d0',ice='#dbffff',pearl='#fff6ff'
export function poly(c,pts,color,stroke,w=1){
 let p=new Path2D()
 for(let i=0;i<pts.length;i+=2)p.lineTo(pts[i],pts[i+1])
 p.closePath()
 return path(c,p,color,stroke,w)
}
export function ramp(c,x,y,X,Y,...colors){
 const g=c.createLinearGradient(x,y,X,Y)
 colors.forEach((v,i)=>Array.isArray(v)?g.addColorStop(v[0],v[1]):g.addColorStop(i/(colors.length-1),v))
 return g
}
export function glow(c,x,y,w,h,col,a=1){
 if(a<=0)return
 alpha(c,a,()=>{
  c.translate(x,y);c.scale(w,h)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,col);g.addColorStop(.4,col+'66');g.addColorStop(1,col+'00')
  rect(c,-1,-1,2,2,g)
 })
}
export function neon(c,x,y,X,Y,w,color,a=1){
 alpha(c,a,()=>{
  for(let [f,z] of [[6,.08],[3,.2],[1,.97]]){
   alpha(c,z,()=>line(c,x,y,X,Y,color,w*f))
  }
 })
}
export function gem(c,x,y,z,angle=0){
 withState(c,()=>{
  c.translate(x,y);c.rotate(angle);c.scale(z,z)
  path(c,'M0 -17 Q2 -2 11 0 Q2 2 0 17 Q-2 2 -11 0 Q-2 -2 0 -17Z',pearl)
  dot(c,0,0,2,ice)
 })
}
export function stone(c,x,y,rx,h){
 withState(c,()=>{
  c.translate(x,y)
  const g=ramp(c,-rx,0,rx,0,'#593bad','#a69ddb','#effcff','#f9dafa','#f794ea','#963dc1','#422680')
  rect(c,-rx,0,2*rx,h,g)
  oval(c,0,h,rx,rx*.145,g)
  oval(c,0,0,rx,rx*.145,'#dfcefb','#fff5fc',1.1)
 })
}
