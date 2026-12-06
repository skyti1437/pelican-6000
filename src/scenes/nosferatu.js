// XIV. The theatre lives in the scenery. There is never an opaque rider in it.
import {shadow} from '../rig/trace.js'
import {set,returnFlight,fold0,fall,landing,floor} from './nosferatu/carpentry.js'
import {alpha,oval,path,rect,rng,sheet,Song,text,withState} from '../kit/pen.js'
import {mix,soft} from '../beat/timeline.js'
let stage,matte,emulsion,card,rail

const letter={
 N:'M0 2 L6 0 L17 21 L16 2 L21 0 L20 29 L16 30 L4 9 L6 28 L1 30Z',
 O:'M1 6 L11 0 L20 4 L21 24 L10 30 L2 26Z M6 5 L8 24 L15 26 L15 6 L10 4Z',
 S:'M17 9 L13 4 L7 5 L6 10 L19 16 L20 24 L9 30 L0 27 L3 20 L7 26 L14 24 L14 20 L1 14 L2 5 L13 0 L20 2Z',
 F:'M0 2 L19 0 L18 7 L14 4 L6 5 L7 14 L15 11 L15 16 L7 17 L8 28 L2 30Z',
 E:'M0 2 L18 0 L17 7 L13 4 L6 5 L6 13 L15 11 L16 16 L6 17 L7 26 L16 24 L20 20 L18 29 L2 30Z',
 R:'M0 2 L13 0 L19 4 L19 13 L14 16 L23 29 L16 30 L8 18 L7 18 L8 28 L2 30Z M6 5 L7 14 L13 12 L13 5Z',
 A:'M0 29 L8 2 L13 0 L22 29 L15 30 L13 21 L6 22 L4 30Z M7 19 L13 17 L10 7Z',
 T:'M0 1 L23 0 L22 8 L18 4 L14 4 L15 28 L9 30 L8 5 L5 5 L0 9Z',
 U:'M0 2 L6 0 L7 24 L14 26 L16 24 L15 2 L20 0 L20 25 L9 30 L1 26Z'
}
function engrave(c){
 c.translate(245,89)
 const col='#1a1919'
 for(let dir of [-1,1])withState(c,()=>{
  c.scale(dir,1)
  path(c,'M-4 -54 L19 -58 L29 -55 L101 -61 L164 -54 L201 -56 L160 -50 L95 -55 L32 -53 L19 -50Z',col)
  path(c,'M177 -38 L222 -55 L199 -38 L212 -41 L178 -16 L194 -34Z M173 38 L194 23 L188 36 L221 55 L178 44Z',col)
  path(c,'M25 83 L142 80 L169 70 L156 81 L208 77 L144 87Z',col)
  path(c,'M28 -49 L119 -47 L152 -50 M183 -31 L201 -42 M68 88 L148 90 L177 84',null,col,1.3)
 })
 path(c,'M-20 -56 L0 -68 L20 -56 L0 -49 Z M-16 83 L0 75 L16 83 L0 91 Z',col)
 path(c,'M-7 -57 L0 -63 L7 -57 L0 -54Z M-6 83 L0 80 L6 83 L0 86Z','#dedacf')
 withState(c,()=>{
  c.scale(.83,1.05)
  text(c,'诺斯费拉图',0,21,69,Song,col,'center','900',6.3,397)
 })
 withState(c,()=>{
  c.translate(-165,37);c.scale(.973,.864)
  c.fillStyle=col
  for(let [i,ch] of [...'NOSFERATU'].entries()){
   withState(c,()=>{
    c.translate(i*26.35,i%2?1:-.8);c.rotate([-.045,.022,-.081,.032,-.024,.029,-.026,.065,-.02][i])
    c.fill(new Path2D(letter[ch]),'evenodd')
   })
  }
 })
 path(c,'M71 52 L78 45 L84 52 L77 58 Z',col)
 text(c,'1922 年',133,61,23.1,Song,col,'center','700',1.8)
}
const up=u=>(805-landing)*soft(3.74,5.48,u)
const bend=u=>soft(.015,.65,u)*(1-soft(4.25,5.48,u))
function gate(u){
 const n=Math.floor(u*18+1e-5),r=rng(409+Math.imul(n,7251)),a=bend(u)
 return {n,dx:(r()-.5)*1.58*a,dy:up(u)+a*((r()-.5)*1.82+(r()>.938?2.62:0))}
}
export function init(){
 if(stage)return
 stage=set()
 rail=returnFlight()
 matte=sheet(620,555,1.25,()=>{})
 card=sheet(492,192,1.7,engrave)
 emulsion=sheet(439,433,1,c=>{
  const r=rng(11781),p=c.createImageData(439,433),d=p.data
  for(let i=0;i<d.length;i+=4){
   const k=r()+r()+r()-1.5
   d[i]=d[i+1]=d[i+2]=k<0?7:248
   d[i+3]=2+Math.abs(k)*17
  }
  c.putImageData(p,0,0)
 })
}
export function paint(c,s){
 const {dx,dy}=gate(s.u)
 c.drawImage(stage,dx-512,dy-300)
 const u=s.u
 // Motes catch the lamp before the image reaches the plaster.
 withState(c,()=>{
  c.translate(dx,dy)
  const lamp=c.createRadialGradient(-168,417,3,-168,417,169)
  lamp.addColorStop(0,'#fffef3');lamp.addColorStop(.44,'#fffef34c');lamp.addColorStop(1,'#fffef300')
  alpha(c,.14+.049*Math.sin(2.18*u)+.023*Math.sin(13.1*u),()=>rect(c,-348,235,371,370,lamp))
  const r=rng(814)
  for(let j=0;j<84;j++){
   const t=r()*5.8,x=-298+r()*633+24*Math.sin(t+u*(.4+r()*.38))
   const y=583-.33*x-143+r()*239+29*Math.cos(3*t+u*.46)
   const a=r()*.84
   alpha(c,a*(.59+.39*Math.sin(t+u*2.3)),()=>oval(c,x,y,.64+r()*.91,.9+r()*.88,'#fffdeb'))
  }
 })
 alpha(c,s.title*(1-soft(4.01,4.68,u)),()=>c.drawImage(card,37+dx,46+dy-up(u),455,178))
}
function silhouette(p){
 const g=matte.getContext('2d')
 g.save();g.setTransform(matte.width/620,0,0,matte.height/555,278*matte.width/620,522*matte.height/555)
 g.clearRect(-278,-522,620,555);shadow(g,p);g.restore()
}
// The virtual lamp looks up from the left. On the other side of the corner,
// coordinates are displaced by the signed distance to the projected seam.
export function actor(c,p,s){
 const u=s.u,m=bend(u)
 if(m<.001){shadow(c,p);return}
 const {dx,dy}=gate(u),beam=soft(1.55,2.8,u)*(1-soft(3.1,4.17,u))
 const sx=1+(.086+.092*beam)*m,sy=1+(.021+.031*beam)*m
 const x=s.x+dx-31*m,y=mix(s.y,floor(s.x-31)-12+dy,m)
 const along=-m*(.372+.041*beam),lean=-m*(.119+.055*beam)
 const shift=fold0+dx-fall*dy,h=.48*beam,v=beam*(.49-.52*soft(2.96,3.65,u))
 silhouette(p)
 c.translate(-s.x,-s.y)
 function cast(right){
  withState(c,()=>{
   if(beam>0){
    const reach=right?1700:-650,p=new Path2D()
    p.moveTo(reach,-400);p.lineTo(shift-400*fall+(right?-.49:.49),-400)
    p.lineTo(shift+1270*fall+(right?-.49:.49),1270);p.lineTo(reach,1270);c.clip(p)
    if(right)c.transform(1+h,v,-fall*h,1-fall*v,-h*shift,-v*shift)
   }
   c.transform(sx,along,lean,sy,x,y)
   c.globalAlpha*=1-.044*m
   c.filter='blur('+(1.24*m).toFixed(2)+'px)'
   c.drawImage(matte,-278,-522,620,555)
  })
 }
 cast(false)
 if(beam>0)cast(true)
}
export function overlay(c,s){
 const u=s.u,{n}=gate(u),r=rng(3461+Math.imul(n,67211))
 const amount=bend(u)
 if(u>0&&u<2.08){
  const pass=soft(.57,2.08,u)
  alpha(c,soft(.09,.53,u)*(1-soft(1.72,2.08,u)),()=>{
   c.filter='blur(1.5px)'
   c.drawImage(rail,-287-759*pass,225+158*pass)
  })
 }
 withState(c,()=>{
  const dx=Math.floor(r()*439),dy=Math.floor(r()*433)
  c.translate(dx,dy)
  c.fillStyle=c.createPattern(emulsion,'repeat');c.globalAlpha=.84*amount
  c.fillRect(-511-dx,-8-dy,2030,1021)
 })
 alpha(c,amount,()=>{
  let light=(r()-.5)*.042+.013*Math.cos(n*2.7)
  alpha(c,Math.abs(light),()=>rect(c,-512,0,2024,1000,light<0?'#121210':'#fffbed'))
  for(let i=0;i<38;i++){
   const x=r()*1998-499,y=1000*r(),d=.5+r()**4*2.2
   oval(c,x,y,d,d*(.4+r()),r()<.52?'#fffbe797':'#15151577',null,0,3*r())
  }
  for(let i=0;i<4;i++){
   const k=[315,407,29,135][i]
   let x=[-172,163,918,1265][i]+Math.cos((n+i)*.78)*.62+Math.sin(n*.071+i*51)*2.1
   if(Math.sin((n+k)*.16)>.48)continue
   const y=r()*361
   path(c,'M'+x+' '+(-113+y)+' l1 381 -1 347 1 404',null,i===2?'#100e0f33':'#fffdef55',r()*.63+.42)
  }
  const lx=481+51*Math.sin(u*1.13)
  withState(c,()=>{
   c.translate(lx,505);c.scale(970,717)
   const g=c.createRadialGradient(0,0,.24,0,0,1.08)
   g.addColorStop(0,'#07060900');g.addColorStop(.58,'#07060924');g.addColorStop(.85,'#0706099c');g.addColorStop(1,'#070609f9')
   rect(c,-1.24,-1.1,2.5,2.24,g)
  })
 })
}
