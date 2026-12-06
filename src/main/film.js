import {paper,ink,rust,Song,Serif,Sans,line,alpha,rect,sheet,text,grainPaper,pencil,withState,rule,setPlate} from '../kit/pen.js'
import {current,start,soft,smooth,clock,DURATION,GROUND,clamp,mix,WIDTH,HEIGHT,END,FIRST,STEP} from '../beat/timeline.js'
import {rider} from '../rig/pelican.js'
import {pose} from '../rig/pose.js'
import {panels,names} from '../scenes/index.js'
import {drawPanel} from '../scenes/proofs.js'
import {intro} from './opening.js'
import {press} from './press.js'
import graphiteURL from '../kit/plates/pencil.png'
let mat
const stockInk=i=>({night:[2,7,11,13,14,15,17,18,19].includes(i)})
const clips=(c,x,y,w,h)=>{c.beginPath();c.rect(x,y,w,h);c.clip()}
const scaleTo=(c,x,y,s)=>{c.translate(x,y);c.scale(s,s)}
function stock(){
 return mat??=sheet(1920,1080,1,c=>{
  rect(c,0,0,1920,1080,paper);grainPaper(c,1920,1080,.82)
 })
}
function passage(c,t){
 const z=clock(t),k=z.zoom,left=z.center-z.x*k,top=z.road-GROUND*k
 if(left>0)intro(c,t,left,z.road)
 let lo=Math.max(0,Math.floor(-left/(STEP*k))),hi=Math.min(20,Math.floor((1920-left)/(STEP*k)))
 for(let i=lo;i<=hi;i++){
  const x=left+i*STEP*k,mid=x+500*k,opacity=smooth(181,355,Math.min(mid,1920-mid))
  withState(c,()=>{
   scaleTo(c,x,top,k)
   if(i<20)drawPanel(c,i,opacity)
   else lastLeaf(c,t)
  })
 }
 const frame=pose(z.phase,t,z.x)
 // Draw exactly one world pose under all overlapping inks. The clip is identical for body, wheel and frame.
 const m=Math.floor((z.x-310)/STEP),n=Math.floor((z.x+350)/STEP)
 for(let i=m;i<=n;i++){
  withState(c,()=>{
    c.translate(z.center,z.road);c.scale(k,k)
    if(m!==n)clips(c,i*STEP-z.x,-723,STEP,880)
    rider(c,frame,panels[i]?.trim||'#216269',stockInk(i))
  })
 }
}
export function lastLeaf(c,t){
 const a=smooth(125.69,126.99,t)
 if(a<1){
  rect(c,0,0,1000,1000,paper)
  line(c,0,GROUND,1000,GROUND,ink,3)
  alpha(c,.54,()=>line(c,0,GROUND+54,1000,GROUND+54,ink,1.6))
  for(let i=0;i<10;i++)line(c,35+100*i,831,65+100*i,831,'#a79980',2)
  alpha(c,.33,()=>rule(c,500,917,485,rust))
  alpha(c,.19,()=>text(c,'?',490,570,260,Serif,ink,'center','italic'))
 }
 alpha(c,a,()=>press(c,t))
}
const snapshots=[]
function freeze(n){
 return snapshots[n]??=sheet(1000,1000,.66,c=>{
   drawPanel(c,n)
   withState(c,()=>{c.translate(485,GROUND);rider(c,pose(3.08,start(n)+3),panels[n].trim,stockInk(n))})
 })
}
function gallery(c,t,edition){
 let away=soft(125,127.67,t),push=soft(129.69,133.51,t)
 let pitch=mix(edition.finale?.pitch??1064,248,away),w=pitch-7.5*away,fy=mix(edition.finale?.fy??(edition.finale?531.48:531),719,away)
 // Anchor the pullback at the last binding. The second move tracks the centre of the empty chair.
 const tx=mix(960,1580,away),lastX=tx+.5*pitch,lastY=fy
 const z=Math.exp(Math.log(1980/240.5)*push)
 const ax=mix(lastX,960,push),ay=mix(lastY,442,push)
 c.save();c.translate(ax,ay);c.scale(z,z)
 if(edition.finale?.pitch)c.imageSmoothingQuality="high"
 for(let n=0;n<=20;n++){
  let x=(n%7-6)*pitch,y=(Math.floor(n/7)-2)*pitch
  const r=ax+(x-w/2)*z,b=ay+(y-w/2)*z
  if(r>=1920||b>=1080||r+w*z<=0||b+w*z<=0)continue
  c.save();c.translate(x-w/2,y-w/2);c.scale(w/1000,w/1000)
  if(n===20){(edition.finale?.lastLeaf??lastLeaf)(c,t)}
  else if(n===19&&edition.finale&&t<126.52)edition.finale.tile(c,t,edition.freeze(n))
  else if(n===19&&t<126.52){
    drawPanel(c,n);alpha(c,smooth(125.84,126.48,t),()=>{c.translate(485,GROUND);rider(c,pose(3.08,start(n)+3),panels[n].trim,stockInk(n))})
  }else c.drawImage(edition.freeze?.(n)??freeze(n),0,0,1000,1000)
  edition.finale?.trim?.(c,away,push)
  c.restore()
 }
 if(t<126.4){
  const dt=t-125
  alpha(c,1-smooth(125.12,125.84,t),()=>{
    c.translate(-pitch/2+dt*w/6,305*w/1000);c.scale(w/1000,w/1000)
    const a=pose(t-5,t)
    for(let n of [19,20])withState(c,()=>{
     clips(c,(n-20)*1000-dt*1000/6,-620,1000,690)
     if(n===19&&edition.finale)edition.finale.actor(c,a)
     else rider(c,a,panels[n]?.trim||'#216269',stockInk(n))
    })
  })
 }
 c.restore()
 const wide=smooth(126.94,127.59,t)*(1-smooth(129.4,130.1,t))
 alpha(c,wide,()=>{
   text(c,'截至目前，人类共提交了 20 份答卷。',960,967,50,Song,ink,'center','600',3.5)
   rule(c,960,886,180,rust)
 })
 alpha(c,smooth(133.27,133.82,t)*(1-smooth(135.91,136.23,t)),()=>{
  rect(c,0,873,1920,207,'#112e33ec')
  text(c,'鹈鹕本人对此尚未发表评论。',960,994,49,Song,'#fff1cf','center','600',3.4)
 })
}
export async function mount(el,edition={}){
 await Promise.all([document.fonts.ready,setPlate(graphiteURL)])
 const c=el.getContext('2d',{alpha:false,willReadFrequently:true})
 c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low'
 const renderAt=t=>{
   t=clamp(t,0,DURATION)
   c.save();c.drawImage(stock(),0,0)
   if(t<END){if(!edition.passage?.(c,t))passage(c,t)}else gallery(c,t,edition)
   c.restore()
   return names[current(t)+1]
 }
 return {canvas:el,renderAt,duration:DURATION,names,labels:panels.map(p=>p.name)}
}
