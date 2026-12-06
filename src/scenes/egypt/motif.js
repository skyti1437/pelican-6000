import {withState,path,oval,dot,line,rect,TAU} from '../../kit/pen.js'

export const ink='#1c2427',blue='#174175',sea='#177e86',aqua='#4ab5ac',leaf='#598350',
 gold='#e7a02e',sun='#ffce59',clay='#b63d21',brick='#93311e',ivory='#fff3ce',white='#fffae9',copper='#ad492a'
export function at(c,x,y,z,a,draw,sy=z){
 withState(c,()=>{c.translate(x,y);c.rotate(a);c.scale(z,sy);draw(c)})
}
// A single quadratic brush stroke is shared by the painter's hand and the coloured edge.
export function brushCurve(t){
 const a=1-t
 return {x:a*a*234+2*a*t*311+t*t*303,y:-428*a*a-2*420*a*t-407*t*t}
}
export function ring(c,x,y,w,h,r,fill,stroke,lw){
 const d=new Path2D();d.roundRect(x,y,w,h,r);path(c,d,fill,stroke,lw)
}
export function lotus(c,x,y,size,tilt=0,colour=blue){
 at(c,x,y,size,tilt,g=>{
  path(g,'M0 2 C-23 2 -41 -14 -54 -45 Q-32 -40 -21 -36 Q-24 -49 -22 -65 L-6 -47 L0 -74 L7 -47 L22 -65 L22 -36 L53 -44 Q37 -4 0 2Z',ivory,ink,2.5)
  for(let s of [-1,1])at(g,0,0,s,0,h=>{
   path(h,'M1 0 Q31 -5 53 -44 Q29 -35 11 -23 Q18 -43 21 -63 Q7 -46 1 -28Z',colour,ink,1.65)
   path(h,'M6 -3 Q15 -21 34 -29 Q21 -12 6 -3Z',aqua)
   path(h,'M0 -3 Q4 -28 28 -50 Q27 -23 0 -3Z',ivory,ink,1.55)
   path(h,'M3 -8 Q7 -26 23 -42 Q19 -27 3 -8Z',sea)
  },1)
  path(g,'M0 1 Q-16 -28 0 -74 Q16 -28 0 1Z',gold,ink,1.9)
  path(g,'M0 -14 Q-7 -37 0 -60 Q6 -30 0 -14Z',colour)
  path(g,'M-30 -19 Q0 -13 30 -19 L6 4 H-6Z',leaf,ink,1.8)
  path(g,'M-20 -16 Q0 -10 20 -16 L0 -4Z',aqua)
  rect(g,-7,2,14,5,gold);line(g,-7,7,7,7,ink,1.6)
 })
}
export function rosette(c,x,y,r,colour=white,count=12){
 at(c,x,y,r/30,0,g=>{
  dot(g,0,0,30,clay,ink,2.3)
  for(let k=0;k<count;k++)at(g,0,0,1,k*TAU/count,h=>{
   path(h,'M0 -6 Q-11 -18 0 -28 Q11 -18 0 -6Z',colour,ink,1.15)
  })
  dot(g,0,0,8.3,gold,ink,1.85);dot(g,0,0,3.4,blue)
 })
}
// Necklace built from arcs of inlaid glass and individual pendant drops.
export function collar(c,x,y,z,a,wide=1){
 at(c,x,y,z,a,g=>{
  g.scale(wide,.82)
  function arc(r,w,t){
   g.beginPath();g.arc(0,0,r,.192,Math.PI-.192)
   g.strokeStyle=t;g.lineCap='butt';g.lineWidth=w;g.stroke()
  }
  arc(43,44,ink)
  for(let [r,w,h] of [[43,40,gold],[28,5,clay],[35,7,blue],[44,7,aqua],[53,7,clay],[60,4,blue]])arc(r,w,h)
  for(let j=0;j<=22;j++){
   const a=.21+j*2.72/22
   let x=Math.cos(a),y=Math.sin(a)
   line(g,33*x,33*y,57*x,57*y,j%2===0?sun:ink,j%2===0?1.7:1.15)
   oval(g,66*x,66*y,5.5,2.9,j%2===0?sea:sun,ink,1,a)
   dot(g,43*x,43*y,1.55,ivory)
  }
  for(let s of [-1,1])line(g,21*s,4,64*s,12,ink,2.1)
 })
}
// Each pictogram occupies a 64-unit cell. These original signs are a rebus for the film.
export function sign(c,n,x,y,z=1){
 at(c,x,y,z,0,g=>{
  switch(n%9){
   case 0:
    path(g,'M-29 4 Q-10 0 -5 -1 Q-11 -29 3 -28 Q10 -28 11 -19 L28 -15 Q20 -6 7 -13 Q15 14 -7 15 L-19 10 L-29 11Z',ivory,ink,2.7)
    path(g,'M-27 5 Q-8 -5 0 4 Q-3 14 -27 5Z M-24 9 L-32 13 L-21 12Z',sea,ink,1.7)
    path(g,'M7 -20 L31 -17 Q28 -7 8 -12Z',gold,ink,1.8);dot(g,3,-22,2.35,ink)
    path(g,'M-10 13 V25 H-1 M-3 14 L8 24 H17',null,brick,2.9);break
   case 1:
    dot(g,0,0,23,sun,ink,2.8);dot(g,0,0,18,ivory,blue,2.4)
    for(let k=0;k<8;k++)line(g,0,0,18*Math.cos(k*TAU/8),18*Math.sin(k*TAU/8),sea,2.7)
    dot(g,0,0,6,clay,ink,2);break
   case 2:
    path(g,'M-28 -2 Q-8 -25 14 -7 L30 -12 L16 1 Q-7 12 -28 -2Z',white,ink,3.5)
    path(g,'M-26 -12 Q-10 -28 14 -18 L30 -19 L15 -13 Q-11 -22 -26 -12Z',blue,ink,1.7)
    dot(g,-5,-5,7.6,ink);dot(g,-7,-8,1.7,ivory)
    path(g,'M-9 5 Q-8 15 -16 25 L-2 20 L-4 5 M4 4 Q12 27 23 20 Q27 14 21 12 Q14 11 18 17',null,ink,3.2);break
   case 3:
    path(g,'M-23 26 L13 -19 L19 -15 L-17 28Z',gold,ink,2)
    path(g,'M13 -19 Q13 -25 29 -31 Q24 -16 19 -15Z',clay,ink,2)
    dot(g,-14,-13,8,blue,ink,2);dot(g,-17,-16,2.5,aqua)
    line(g,5,22,27,22,clay,4);break
   case 4:
    path(g,'M0 -2 C-29 -8 -9 -35 0 -32 C12 -32 27 -6 0 -2Z M0 -9 C14 -13 5 -26 0 -26 C-6 -26 -14 -12 0 -9Z M-21 -4 H20 V4 H4 L7 30 H-7 L-4 4 H-21Z',gold,ink,2.15);break
   case 5:
    for(let j=0;j<3;j++)path(g,'M-30 '+(-13+j*13)+' l9 -7 l11 7 l11 -7 l11 7 l10 -7 l9 7',null,j===1?sea:blue,3.55);break
   case 6:
    path(g,'M-10 28 L-7 -17 Q0 -39 16 -29 L10 18Z',sea,ink,2.2)
    for(let j=0;j<5;j++)line(g,-4,-12+j*8,11,-19+j*8,sun,1.8)
    path(g,'M-17 30 Q-3 8 5 -21',null,ink,3.4);break
   case 7:
    dot(g,0,-8,16,clay,ink,2.2)
    path(g,'M-29 11 H29 Q25 24 7 25 H-10 Q-24 23 -29 11Z',gold,ink,2.3)
    line(g,-23,16,22,16,blue,4);break
   default:
    path(g,'M-11 28 H11 L6 -5 L8 -22 H-8 L-6 -5Z',sea,ink,1.7)
    for(let j=0;j<4;j++){rect(g,-19+j*2,-26+j*7,38-j*4,5,ink);rect(g,-16+j*2,-25+j*7,32-j*4,3,j%2===0?gold:clay)}
  }
 })
}
