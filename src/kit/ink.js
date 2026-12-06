// Water, dry ground and brush. All coordinates belong to the drawing, never to the display.
import {rng,sheet,alpha,path,dot,line,oval,withState,TAU,grainPaper,rect} from './pen.js'
import {clamp,mix} from '../beat/timeline.js'
import url from './plates/ink.png'
let impressions,loading
export function initInk(){
 return loading??=(async()=>{
  let image=new Image();image.src=url;await image.decode()
  impressions=sheet(768,768,1,c=>{
   c.drawImage(image,0,0)
   const pixels=c.getImageData(0,0,768,768),d=pixels.data
   for(let i=0;i<d.length;i+=4){const a=255-d[i+1];d[i]=22;d[i+1]=25;d[i+2]=19;d[i+3]=a}
   c.putImageData(pixels,0,0)
  })
 })()
}
export const black='#24271f',warm='#59462e',cream='#e4d4af',mist='#ede1c2'
export function stamp(c,row,id,x,y,w,h,theta=0,opacity=.64){
 if(!impressions)return
 c.save();c.translate(x,y);if(theta)c.rotate(theta);c.globalAlpha*=opacity
 c.drawImage(impressions,(id&3)*192,row*192,192,192,-w/2,-h/2,w,h);c.restore()
}
const rnd=rng(93042),field=Float32Array.from({length:65536},()=>rnd()*2-1)
export function noise(x,y){
 let i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b)
 const r=(j&255)<<8,s=((j+1)&255)<<8,l=i&255,h=(i+1)&255
 return mix(mix(field[r+l],field[r+h],a),mix(field[s+l],field[s+h],a),b)
}
export function rough(x,y){return noise(x,y)*.57+noise(x*2.09+17,y*2.3)*.27+noise(x*4.13,y*4.49+31)*.16}
// Midpoint displacement along the normal of a stroke preserves the locations of the artist's corners.
export function fracture(seq,r,v=.19,max=3.3){
 const pts=[seq[0]]
 function split(a,b,level){
  const dx=b[0]-a[0],dy=b[1]-a[1]
  if(level>9||dx*dx+dy*dy<max*max){pts.push(b);return}
  let q=(r()-.5)*v*2,t=.4+r()*.2,mid=[a[0]+dx*t+dy*q,a[1]+dy*t-dx*q]
  split(a,mid,level+1);split(mid,b,level+1)
 }
 for(let i=1;i<seq.length;i++)split(seq[i-1],seq[i],0)
 return pts
}
export function through(seq){
 let p=new Path2D();p.moveTo(seq[0][0],seq[0][1])
 for(let i=1;i<seq.length;i++)p.lineTo(seq[i][0],seq[i][1]);return p
}
export function nib(c,pts,width,col,rr=()=>.5,dry=.3){
 let p=new Path2D(),back=[]
 for(let i=0;i<pts.length;i++){
  let a=pts[i],b=pts[Math.min(i+1,pts.length-1)],d=pts[Math.max(0,i-1)]
  const k=i/(pts.length-1),dx=b[0]-d[0],dy=b[1]-d[1],q=width*(.13+.5*Math.sin(Math.PI*(.09+.9*k)))*(1+(rr()-.5)*dry)/(Math.hypot(dx,dy)||1)
  p.lineTo(a[0]-dy*q,a[1]+dx*q);back.push([a[0]+dy*q,a[1]-dx*q])
 }
 for(let a of back.reverse())p.lineTo(...a);p.closePath();path(c,p,col)
}
export function wash(c,x,y,w,h,color,a=1,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(w,h);c.globalAlpha*=a
 const g=c.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,color);g.addColorStop(.51,color+'95');g.addColorStop(1,color+'00')
 rect(c,-1,-1,2,2,g);c.restore()
}
let silk
export function silkOn(c,x,y,w,h,strength=.66){
 silk??=sheet(496,496,1,g=>{
   let r=rng(6398),p=g.createImageData(496,496)
   for(let v=0;v<496;v++)for(let u=0;u<496;u++){
    let k=(v*496+u)*4,d=p.data,b=(r()+r()+r()-1.5)*39+128+(u%4===0?-7:2)+(v%3===0?-8:2)
    d[k]=b+7;d[k+1]=b+2;d[k+2]=b-7;d[k+3]=255
   }
   g.putImageData(p,0,0)
   for(let i=0;i<2250;i++){let a=r()*496,b=r()*496;line(g,a,b,a+r()*6,b+(r()-.5)*3,r()<.4?'#927b57':'#e8dcc4',.22+r()*.55)}
 })
 c.save();c.globalAlpha*=strength;c.globalCompositeOperation='soft-light';c.fillStyle=c.createPattern(silk,'repeat');c.fillRect(x,y,w,h);c.restore()
}
export function pine(c,x,y,h,seed,shade=1,lean=0){
 const r=rng(seed),col=shade<.65?'#495042':'#262c24',bark='#3a3426'
 // Staggered branch forks, then individual needles and the rubbed ink above each one.
 c.save();c.translate(x,y);c.scale(h/100,h/100);c.globalAlpha*=shade
 const joint=[[0,1],[2,-19],[-1,-35],[3,-47],[1,-64],[5,-82],[2,-99]]
 const trunk=fracture(joint.map(([u,v])=>[u-v*lean,v]),r,.041,3)
 nib(c,trunk,4.4,bark,r);path(c,through(trunk),null,'#a08d625e',.88)
 for(let n=0;n<10;n++){
  let s=n%2?1:-1,b=-40-n*6.1,q=3-b*lean,dx=s*(14+r()*25)*(1-n*.061),hy=b-7-r()*9
  let branch=fracture([[q,b],[q+dx*.28,b+1],[q+dx*.71,hy+4],[q+dx,hy]],r,.09,2.7)
  nib(c,branch,1.95,col,r)
  for(let j=0;j<3;j++){
    let px=q+dx*(.58+j*.22),py=hy-j*r()*4-(j===1?2:0),s0=.7+r()*.6
    line(c,px,py+4,px+1,py-3,col,1)
    wash(c,px,py-3,13*s0,5*s0,col,.68)
    stamp(c,2,n+j,px,py-2,25*s0,19*s0,-s*.08,.95)
    c.beginPath()
    for(let z=0;z<13;z++){
     let a=r()*2.85+.14,k=(2.5+5.8*r())*s0
     c.moveTo(px,py+1);c.lineTo(px+Math.cos(a)*k*1.45,py-Math.sin(a)*k*.91)
    }
    c.strokeStyle=col;c.lineWidth=.38;c.stroke()
   }
 }
 for(let n=0;n<7;n++)stamp(c,2,n,lean*98+r()*18-9,-99+r()*8,25,20,0,.78)
 c.restore()
}
export function shrub(c,x,y,w,r,opacity=1){
 let nx=5+Math.floor(r()*4)
 c.save();c.globalAlpha*=opacity
 for(let a=0;a<nx;a++){
   let dx=(r()-.5)*w,dy=-(.31+.7*r())*w*.64
   let color=r()<.77?'#293228':'#5b5639'
   let kx=x+dx,ky=y+dy+Math.abs(dx)*.38
   path(c,'M'+x+' '+y+' q'+dx*.28+' '+dy*.68+' '+dx+' '+(ky-y),null,color,Math.max(.48,w*.028))
   wash(c,kx,ky,w*.32,w*.24,color,.47)
   stamp(c,2,a,kx,ky,w*.77,w*.7,r()*.45-.225,.83)
   for(let j=0;j<6;j++)oval(c,kx+(r()-.5)*w*.4,ky+(r()-.5)*w*.23,w*(.024+r()*.055),w*.027,color,null,1,r()*.6-.4)
 }
 c.restore()
}
export function boulder(c,x,y,w,h,seed,dark=.5){
 const r=rng(seed),d=dark,breaks=[[x-w*.58,y],[x-w*.45,y-h*.58],[x-w*(.12+r()*.29),y-h*(.7+r()*.46)],[x+w*(.05+r()*.25),y-h*(.65+.48*r())],[x+w*.36,y-h*.7],[x+w*.53,y-h*.21],[x+w*.48,y],[x,y+h*.044],[x-w*.58,y]]
 const grain=fracture(breaks,r,.105,Math.max(1.05,w/28)),p=through(grain)
 c.save();c.clip(p)
 const g=c.createLinearGradient(x-w*.29,y-h*.9,x+w*.13,y)
 g.addColorStop(0,dark>.68?'#8d8566':'#c2b691')
 g.addColorStop(.52,dark>.55?'#66664f':'#a69d7c');g.addColorStop(1,dark>.61?'#30392e':'#666853')
 path(c,p,g)
 for(let j=0;j<Math.max(4,w*.4);j++){
  let m=r()-.5,v=y-h*(.21+r()*.74)
  stamp(c,0,j,x+m*w,v,w*(.08+r()*.31),h*(.28+r()*.89),-.38+r()*.25,.16+r()*.27)
 }
 for(let j=0;j<6;j++){
  let u=x-w*.43+j*.126*w
  path(c,through(fracture([[u,y-h],[u+w*.06,y-h*.76],[u+w*.16,y-h*.53],[u+w*.16,y-h*.36],[u+w*.32,y]],r,.14,w/28)),null,'#1e281c94',.35+r()*w*.012)
 }
 c.restore()
 path(c,p,null,'#303226',Math.min(1.7,w*.024+.17))
 for(let j=0;j<Math.min(19,w/3);j++){
   let [px,py]=grain[Math.floor(r()*grain.length*.48)]
   oval(c,px,py,w*(.009+.035*r()),w*(.007+.013*r()),'#263324',null,0,-r()*.36)
 }
}
