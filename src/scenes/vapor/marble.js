// A small orthographic sculpture studio. The mesh, curls and fluted folds are generated in memory.
import {rng,sheet,withState,alpha,path,line,oval,dot,rect,TAU} from '../../kit/pen.js'
import {clamp,mix,smooth} from '../../beat/timeline.js'
const S=1.63,W=704,H=840,ox=212,oy=87
const sq=x=>x*x,G=(x,w)=>Math.exp(-sq(x/w))
const ease=(rows,y,k)=>{
 let i=0
 while(i<rows.length-2&&y>rows[i+1][0])i++
 const l=rows[Math.max(0,i-1)],a=rows[i],b=rows[i+1],c=rows[Math.min(rows.length-1,i+2)]
 const t=clamp((y-a[0])/(b[0]-a[0]))
 const m=(b[k]-l[k])/(b[0]-l[0])*(b[0]-a[0]),n=(c[k]-a[k])/(c[0]-a[0])*(b[0]-a[0])
 return mix(a[k],b[k],t*t*(3-2*t))+t*(1-t)*((1-t)*m-t*n)
}
const faceRows=[[-18,4,12,-10],[4,63,67,-10],[36,88,94,-5],[66,97,101,-7],[97,94,99,-6],[127,93,97,-7],[154,89,92,-8],[177,80,86,-6],[197,69,72,6],[217,47,49,26],[231,26,30,44],[237,0,2,58]]
const shoulders=[[153,42,40,-23],[197,61,59,-17],[230,63,61,-13],[255,67,64,-12],[269,98,69,-9],[289,150,80,-6],[314,181,85,-3],[335,175,91,-2],[355,148,89,-4],[375,115,81,-2],[394,81,63,-5]]
const yaw=-.49,phi=.026
function turn(x,y,z,a=yaw){
 const X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a)
 return [X,(y-112)*Math.cos(phi)+Z*Math.sin(phi)+112,Z*Math.cos(phi)-(y-112)*Math.sin(phi)]
}
function plane(x,y,z){return [(x+ox)*S,(y+oy)*S,z*S]}
function cranial(t,y){
 const w=ease(faceRows,y,1),d=ease(faceRows,y,2),base=ease(faceRows,y,3)
 const x=w*Math.sin(t),X=Math.abs(x),co=Math.cos(t)
 let z=base+d*co
 if(co>0){
  // Eye sockets, zygomatic plane, brow, aquiline bridge, philtrum, lip seam and chin.
  const eyes=G(X-36,24)*G(y-110,13)
  let v=7*G(y-69,43)-10*eyes-4*G(X-72,15)*G(y-95,28)
  v+=12*G(X-35,33)*G(y-92+6*G(X-43,22),9)
  v+=8*G(X-48,27)*G(y-132,17)+6*G(x,55)*G(y-171,26)
  v+=G(x,11+4*G(y-146,8))*(21*G(y-123,39)+22*G(y-143,14))
  v+=12*G(X-13,6)*G(y-150,8)-7*G(X-10,4.3)*G(y-154,2.8)
  v+=3.5*G(X-5,3.5)*G(y-162,8)
  const seam=178+2.3*G(x,6)-2.6*G(X-22,7)
  v+=G(x,23)*(11*G(y-seam+5+1.6*G(X-8,3),4.8)+11*G(y-seam-5,5.4)-3.4*G(y-seam,1.2))
  v-=4.7*G(x,21)*G(y-194,6)
  v+=11*G(x,26)*G(y-210,15)
  v-=4*G(X-(18+(y-147)*.33),5)*G(y-167,18)
  z+=v*smooth(0,.69,co)
 }
 return turn(x,y,z)
}
function torso(t,y){
 const w=ease(shoulders,y,1),d=ease(shoulders,y,2)
 const x=w*Math.sin(t),co=Math.cos(t),b=Math.abs(x)
 let z=ease(shoulders,y,3)+d*co
 if(co>0){
  let v=9*G(b-45+(y-195)*.39,9)*G(y-241,48)+8*G(x,15)*G(y-237,20)
  v+=9*G(y-291+.10*b,7)*G(b-57,67)-5*G(x,16)*G(y-283,16)
  v+=7*G(b-74,64)*G(y-333,29)
  const edge=330-.54*x+13*Math.cos(.026*x)
  v+=smooth(edge-9,edge+9,y)*(14+7*Math.sin(.255*(y-edge))+3*Math.sin(.43*(y-edge)+.08*x))
  z+=v*smooth(0,.48,co)
 }
 return turn(x,y,z,-.155)
}
let cast
export function marble(){
 if(cast)return
 const depth=new Float32Array(W*H)
 depth.fill(-10000)
 function tri(A,B,C){
  const [x,y,z]=A,[a,b,h]=B,[e,f,i]=C
  const det=(a-x)*(f-y)-(b-y)*(e-x)
  if(Math.abs(det)<.0001)return
  const l=Math.max(1,Math.ceil(Math.min(x,a,e))),r=Math.min(W-2,Math.floor(Math.max(x,a,e)))
  const t=Math.max(1,Math.ceil(Math.min(y,b,f))),bot=Math.min(H-2,Math.floor(Math.max(y,b,f)))
  for(let v=t;v<=bot;v++)for(let u=l;u<=r;u++){
   const j=((u-x)*(f-y)-(v-y)*(e-x))/det,k=((v-y)*(a-x)-(u-x)*(b-y))/det
   if(j>=-1e-5&&k>=-1e-5&&j+k<=1.00001){
    let p=v*W+u,Z=z+(h-z)*j+(i-z)*k
    if(Z>depth[p])depth[p]=Z
   }
  }
 }
 function mesh(fn,y0,y1,count,rings){
  let last
  for(let v=0;v<=rings;v++){
   let cur=[]
   for(let i=0;i<=count;i++){
    let pt=plane(...fn((i/count-.5)*TAU,mix(y0,y1,v/rings)))
    cur.push(pt)
    if(i&&last){tri(last[i-1],last[i],pt);tri(last[i-1],pt,cur[i-1])}
   }
   last=cur
  }
 }
 function stone([x,y,z],R){
  const [X,Y,Z]=plane(x,y,z),D=R*S
  const y0=Math.max(1,Math.ceil(Y-D)),y1=Math.min(H-2,Math.floor(Y+D))
  for(let v=y0;v<=y1;v++){
   const l=D*D-sq(Y-v),h=Math.sqrt(l),u0=Math.max(1,Math.ceil(X-h)),u1=Math.min(W-2,Math.floor(X+h))
   for(let u=u0;u<=u1;u++){
    const i=v*W+u,zz=Z+Math.sqrt(l-sq(X-u))
    if(zz>depth[i])depth[i]=zz
   }
  }
 }
 function lock(fn,count=96){
  for(let i=0;i<=count;i++){
   const [x,y,z,r]=fn(i/count)
   stone(turn(x,y,z),r)
  }
 }
 mesh(torso,153,394,258,386)
 mesh(cranial,-18,237,216,261)
 // Ear concha and raised outer helix, each undercut by the curl in front of it.
 for(let side of [-1,1]){
  stone(turn(90*side,125,1),17);stone(turn(91*side,139,6),12)
  lock(t=>[side*(94+10*Math.cos(t*TAU)),120+21*Math.sin(t*TAU),13+2*Math.cos(t*TAU),4.9])
  lock(t=>[side*(95+5*Math.cos(t*4.7)),121+11*Math.sin(t*4.7),18,2.7])
 }
 // Cap, knot and long curled locks, all in the head's coordinate system.
 stone(turn(0,44,-25),96)
 for(let j=-11;j<=11;j++){
  const q=j*.139,co=Math.cos(q)
  for(let k=-1;k<=1;k++){
   const t0=.026*Math.sin(j)
   lock(t=>{
    const a=t0+t*2.58,u=q+.071*Math.sin(5*a+j*.34)+.07*Math.sin(2.25*a)
    const x=102*Math.sin(u)+k*5.7*co+3.8*Math.sin(7*a+q)
    const y=38+19*sq(Math.sin(q))-Math.pow(co,.47)*(92+5*Math.cos(j*1.3))*Math.sin(a)+4*Math.sin(7*a+q)+k*1.7
    const z=-5+107*Math.cos(u)*Math.cos(a)+3.5*Math.sin(a*6+j*.13)
    return [x,y,z,(k===0?10:6.3)+2*Math.sin(Math.PI*t)]
   },161)
  }
 }
 // Short arcs run over the carved waves like a narrow fillet.
 for(let j=-1;j<=1;j++)lock(t=>{
  const a=-1.29+2.72*t
  return [112*Math.sin(a),10+5*j+20*sq(Math.sin(a))+4.8*Math.sin(6*t),108*Math.cos(a)+.9*j,j===0?3.8:3]
 },155)
 for(let j=-5;j<=5;j++){
  let a=j*.247,x=99*Math.sin(a),y=39+23*sq(Math.sin(a))+6.4*Math.sin(2.6*j+.22),z=100*Math.cos(a)
  for(let i=0;i<2;i++)lock(t=>{
   const k=t*(5.2+.93*Math.sin(j*3))+j*.73,d=(19-14*t)*(1-.25*Math.sin(j)),u=d*Math.cos(k)*(j<0?1:-1)
   return [x+u*Math.cos(a),y+d*Math.sin(k)+i*3.5,z-u*Math.sin(a)+i*2.8+4.5*t,(i?3.5:7.9)*(1-.52*t)]
  },96)
 }
 for(let side of [-1,1])for(let j=0;j<5;j++){
  const x=side*(92+Math.sin(j*2.6)*4),y=65+12*j,z=28-17*j
  lock(t=>[x+8*Math.sin(t*TAU*1.14)*side,y+36*t,z+12*Math.cos(t*TAU),10.1-5*t],104)
 }
 // Carved plinth with a shallow elliptical bevel.
 mesh((t,y)=>{
  const R=y<392?82:y<403?89:y<407?94:97
  return [R*Math.sin(t)-4,y,R*.81*Math.cos(t)-10]
 },380,411,156,32)
 const light=rng(806)
 cast=sheet(W,H,1,c=>{
  const pixels=c.createImageData(W,H),p=pixels.data
  for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){
   const i=y*W+x,z=depth[i]
   if(z< -8000)continue
   let dx=clamp((depth[i-1]-depth[i+1])*.5,-3,3),dy=clamp((depth[i-W]-depth[i+W])*.5,-3,3)
   const len=Math.hypot(dx,dy,1),nx=dx/len,ny=dy/len,nz=1/len
   const key=Math.max(0,-.54*nx-.54*ny+.645*nz)
   const rose=Math.max(0,.83*nx-.43*ny+.09*nz)
   const sky=Math.max(0,-.78*nx+.53*ny+.14*nz)
   const edge=Math.pow(1-nz,3),grain=(light()+light()-1)*4.7
   let cavity=0
   for(let j of [2,-2,2*W,-2*W,7,-7,7*W,-7*W])cavity+=Math.max(0,Math.min(3,depth[i+j]-z-.7))||0
   cavity=1-.024*cavity
   const sheen=24*Math.pow(Math.max(0,-.23*nx-.33*ny+.91*nz),24)
   const I=i*4
   p[I]=(67+180*key+178*rose+26*edge+sheen)*cavity+grain
   p[I+1]=(41+164*key+62*rose+125*sky+51*edge+sheen)*cavity+grain
   p[I+2]=(132+119*key+112*rose+135*sky+79*edge+sheen)*cavity+grain
   p[I+3]=255
  }
  c.putImageData(pixels,0,0)
 })
}
function eye(c,x,y,w,turn,far){
 withState(c,()=>{
  c.translate(x,y);c.scale(w,1)
  c.rotate(far?.09:-.04)
  const opening=1-.22*turn
  const socket=c.createLinearGradient(0,-15,0,17)
  socket.addColorStop(0,'#663889');socket.addColorStop(.48,'#fff3fe');socket.addColorStop(1,'#9a84d0')
  path(c,'M-23 2 Q-10 -15 4 -12 Q18 -11 23 -1 Q5 18 -23 2Z',socket)
  withState(c,()=>{
   c.scale(1,opening)
   const p=path(c,'M-21 2 Q-7 -12 6 -9 Q15 -8 22 -2 Q8 12 -21 2Z','#ebedff')
   c.clip(p)
   const q=4.7-12.65*turn
   oval(c,q,2.95*turn,9.3,10.5,'#43658e','#353373',1.65)
   oval(c,q-.3,1+2.65*turn,5.5,8,'#211b46')
   dot(c,q-3,-3.5+2.65*turn,2.3,'#faffff')
  })
  path(c,'M-23 3 Q-9 -16 6 -11 Q19 -9 23 -2 Q5 -15 -21 4Z','#493072')
  path(c,'M-21 4 Q3 16 21 -1 Q7 16 -21 4Z','#78619e')
  c.translate(0,far?.5*turn:-5*turn)
  path(c,'M-23 -14 Q-16 -26 6 -25 Q18 -24 27 -16 Q12 -22 4 -20 Q-15 -21 -23 -14Z','#87578e')
  path(c,'M-17 -21 Q6 -31 23 -20',null,'#fcdcf6b0',2)
 })
}
export function gaze(t){return smooth(2.506,2.647,t)*(1-smooth(2.87,3.33,t))}
export function bust(c,t){
 const turn=gaze(t)
 c.drawImage(cast,-ox,-oy,W/S,H/S)
 for(let side of [-1,1]){
  let [x,y]=cranial(side*.395,110)
  eye(c,x,y,side<0?.71:1,turn,side<0)
 }
}
