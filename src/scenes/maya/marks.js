import {path,oval,dot,line,withState,sheet,rng,TAU} from '../../kit/pen.js'
export const black='#211e1a',char='#32291f',red='#ac3424',vermilion='#c53b29',pale='#e4cead',
 white='#f6edd5',jade='#398d82',mint='#77afa0',ochre='#ba7248',brown='#72412e',inked='#151614'
export function at(c,x,y,z,ang,fn,ys=z){
 withState(c,()=>{c.translate(x,y);c.rotate(ang);c.scale(z,ys);fn(c)})
}
export function form(c,d,fill=white,w=4,stroke=black){return path(c,d,fill,stroke,w)}
export function mark(c,d,w=3,h=black){return path(c,d,null,h,w)}
export function dry(c,x,y,X,Y,w,h,se=1){
 const r=rng(204+se*37),p=new Path2D(),N=Math.ceil(Math.hypot(Y-y,X-x)/8),dx=(Y-y)/N,dy=(x-X)/N
 for(let i=0;i<=N;i++){
  const t=i/N,s=(r()-.5)*.21+.09*Math.sin(.3*i)
  p.lineTo(x+t*(X-x)+s*dx,y+t*(Y-y)+s*dy)
 }
 path(c,p,null,h,w)
}
export function bead(c,x,y,w,t=jade){
 dot(c,x,y,w,t,black,w*.2)
 dot(c,x-w*.08,y,w*.48,white,black,w*.14)
 dot(c,x-w*.08,y,w*.16,black)
}
export function spiral(c,x,y,w,turn=1,twist=-.4,col=black){
 let p=new Path2D()
 for(let i=0;i<60;i++){
  let a=i*.157*turn+twist,z=w*(1-i/72)
  p.lineTo(x+z*Math.cos(a),y+z*Math.sin(a))
 }
 path(c,p,null,col,Math.max(1.65,.17*w));dot(c,x,y,w*.129,col)
}
export function flower(c,x,y,size){
 at(c,x,y,size/32,0,g=>{
  for(let i=0;i<4;i++)at(g,0,0,1,TAU*i/4+.13,h=>{
   form(h,'M-8 -5 C-22 -14 -19 -32 -4 -30 C8 -35 19 -24 13 -14 Q8 -4 -8 -5Z',i%2?mint:white,3)
   mark(h,'M-5 -25 Q5 -28 5 -19 Q4 -12 -4 -14 Q-8 -16 -3 -20',2.9)
  })
  bead(g,0,0,11,red)
 })
}
// Skin the brush edges once in the local coordinates of each painted piece.
// The deckle at the tip of a feather moves with the feather, not with the frame.
const cache=new Map()
export function block(c,id,box,draw,res=1.42){
 let el=cache.get(id)
 if(!el){
  const [x,y,w,h]=box
  el=sheet(w,h,res,g=>{
   g.translate(-x,-y);draw(g)
   const W=g.canvas.width,H=g.canvas.height,d=g.getImageData(0,0,W,H),a=d.data
   const copy=new Uint8ClampedArray(a),r=rng(1979+w*19+h)
   const sx=new Float32Array(H),sy=new Float32Array(W)
   for(let j=1;j<H;j++)sx[j]=.78*sx[j-1]+(r()-.5)*.68
   for(let i=1;i<W;i++)sy[i]=.73*sy[i-1]+(r()-.5)*.6
   for(let v=1;v<H-1;v++)for(let u=1;u<W-1;u++){
    const i=(v*W+u)*4
    let dx=Math.round(sx[v]+(r()-.5)*.84),dy=Math.round(sy[u]+(r()-.5)*.73)
    const j=i+4*(Math.sign(dx)+Math.sign(dy)*W)
    const dither=r()
    for(let k=0;k<4;k++)a[i+k]=copy[i+k]*.39+copy[j+k]*.61
    if(dither<.015)a[i+3]*=.48+.5*r()
   }
   g.putImageData(d,0,0)
  })
  cache.set(id,el)
 }
 c.drawImage(el,...box)
}
export function drop(c,x,y,z,tilt=0,col=red){
 at(c,x,y,z,tilt,g=>{
  form(g,'M0 -15 C4 -5 12 1 8 9 Q0 18 -7 9 Q-13 2 0 -15Z',col,2.8)
  mark(g,'M-3 2 Q-5 8 0 8',2.35,white)
 })
}
export function shell(c,x,y,z){
 at(c,x,y,z,0,g=>{
  form(g,'M-51 9 Q-52 -9 -30 -18 Q-10 -31 23 -21 Q43 -19 51 -3 Q59 12 38 20 Q17 31 -20 24 Q-48 24 -51 9Z',white,4.7)
  form(g,'M-46 5 Q-18 19 14 -11 Q33 -22 45 -9 Q32 -14 17 1 Q-5 27 -36 15Z',black,1.5)
  mark(g,'M-30 5 Q-37 -5 -30 -14 M-19 4 Q-28 -10 -12 -21 M-8 0 Q-16 -12 -3 -22 M3 -5 Q-1 -17 8 -22 M14 -10 L18 -22',3.4)
  mark(g,'M21 17 Q18 -1 34 -3 Q48 -2 40 8 Q35 13 31 8 L32 5',3.6)
  dot(g,9,17,2.5,black);dot(g,-1,21,2,black)
 })
}
// The small pictorial cells are designed for this imaginary folio.
export function glyph(c,n,x,y,z=1,tilt=0){
 at(c,x,y,z,tilt,g=>{
  form(g,'M-48 -31 Q-42 -43 -14 -41 L24 -40 Q48 -40 50 -21 Q53 10 47 27 Q42 42 16 41 L-24 39 Q-52 38 -51 15 Q-55 -11 -48 -31Z',n%4===2?pale:white,4.2)
  switch(n%7){
   case 0:
    form(g,'M-33 3 Q-39 -24 -14 -27 Q2 -33 27 -24 Q44 -10 35 9 L19 11 L20 25 Q-11 32 -31 14Z',jade,3.9)
    form(g,'M-23 -12 C-17 -27 13 -22 18 -10 Q20 0 2 6 Q-25 12 -23 -12Z',white,3.2)
    oval(g,-3,-9,8.5,11,black);dot(g,-5,-14,2.65,white)
    mark(g,'M-24 19 L-11 13 L-7 26 M3 24 Q0 15 13 15',3.1)
    break
   case 1:
    form(g,'M-39 -12 Q-37 -27 -23 -27 Q-13 -32 1 -24 Q13 -33 25 -26 Q41 -26 39 -13 L36 -6 L-37 -3Z',black,2.2)
    mark(g,'M-28 -13 Q-25 -25 -15 -17 M3 -14 q9 -10 16 -3',3.2,white)
    for(let k=-1;k<=1;k++)drop(g,21*k,13,.85,k*.13,k?jade:red)
    break
   case 2:
    form(g,'M-40 4 Q-31 -18 -12 -14 L-20 -26 Q7 -27 11 -12 L21 -9 L36 -25 L33 -4 L40 15 L21 9 Q-8 29 -40 4Z',mint,3.45)
    bead(g,-23,0,7.75,white);mark(g,'M-11 -9 Q-1 3 -11 14 M4 -7 L13 7 M13 -6 L19 5 M-36 10 L-25 8',3)
    break
   case 3:
    form(g,'M-40 7 C-42 -23 -19 -31 11 -26 Q33 -25 39 -8 L32 0 L21 -5 L17 9 L-29 13Z',red,3.4)
    form(g,'M-36 8 L-30 28 Q-21 28 -17 11 L-15 27 Q-7 31 -1 10 L7 25 L20 9Z',white,3.6)
    spiral(g,-10,-9,13,1,0,white);dot(g,18,-15,4,black)
    break
   case 4:
    for(let k=-1;k<=1;k++){
     at(g,24*k,0,1,k*.12,h=>{
      form(h,'M-9 -15 Q-10 -29 1 -30 Q12 -32 10 -15 L10 16 Q8 29 -1 28 Q-12 26 -9 14Z',k?jade:ivoryTone,3.4)
      line(h,-9,-10,8,-10,black,3.1);line(h,-8,12,8,11,black,3.3);dot(h,0,0,3.65,black)
     })
    }
    break
   case 5:
    form(g,'M-40 -1 Q-38 -28 -19 -28 Q-5 -29 1 -19 Q15 -34 35 -22 L40 0 Q38 17 22 16 L18 28 Q-1 37 -21 26 L-23 13Z',white,3.3)
    bead(g,-18,-7,13,red);bead(g,15,-8,12.5,red)
    path(g,'M-8 13 L1 2 L10 12 L3 17Z',black)
    for(let j=0;j<4;j++)line(g,-14+8*j,19,-15+8*j,27,black,2.5)
    break
   default:
    form(g,'M-39 6 Q-26 -19 -5 -9 Q4 -30 21 -28 Q38 -27 32 -11 L23 -10 L35 9 L15 6 Q7 22 -9 21Z',white,3.8)
    dot(g,19,-17,5,black);mark(g,'M-29 4 Q-9 15 4 0 M-7 21 L-8 30 M0 20 L8 28',3.2)
    path(g,'M-18 6 Q-9 -7 0 -2 Q-8 9 -18 6Z',red);break
  }
 })
}
const ivoryTone='#f0dab2'
