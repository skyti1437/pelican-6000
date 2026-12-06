// 13 / The Scream. A small bell crosses a very large stretch of water.
import {sheet,withState,alpha,text,Song,Serif,path,rect,line,grainPaper} from '../kit/pen.js'
import {soft,smooth} from '../beat/timeline.js'
import {pose} from '../rig/pose.js'
import {at,load,swipe,soot,ox,vermilion,orange,saffron,gleam,bone,marine,deep,blue,teal,slate,peach} from './scream/chisel.js'
import {paintFjord,rails} from './scream/fjord.js'
import {traveller,shock,wobble,bell} from './scream/traveller.js'
import {cyclist} from './scream/rider.js'
export {shock,wobble,bell}
let bay,caption
function words(c){
 // Two tight, tall characters on the dark inlet, with a slightly misregistered underpainting.
 const font='"Songti SC","STSong",'+Song
 at(c,152,105,.912,()=>{
  text(c,'呐喊',2,2,86,font,'#9d4936','center','700',7)
  text(c,'呐喊',0,0,86,font,'#ffdf9e','center','700',7)
 },-.037,1.083)
 text(c,'The Scream',26,147,29,Serif,'#ffe3b8','left','italic',.26)
 text(c,'1893 年',197,146,23,Song,'#ffce89','left','600',.81)
 swipe(c,[[178,126,.1],[177,136],[175,149,.19]],2.5,orange)
}
export async function init(){
 if(bay)return
 bay=sheet(2000,1140,1.475,c=>{c.translate(500,70);paintFjord(c)})
 caption=sheet(313,170,1.75,words)
 sheet(8,8,1,c=>{
  const p=pose(75,80),s={p,u:3,t:80,x:500,y:805,scale:1,title:1}
  traveller(c,s);cyclist(c,p,s);grainPaper(c,8,8)
 })
}
function resonance(c,s,v){
 if(Math.abs(v)<.001){
  c.drawImage(bay,-500,-70,2000,1140);return
 }
 // Each column of the painted fjord oscillates at a different phase.
 // The wood deck stays pinned to the riding surface.
 const w=bay.width/2000,h=bay.height/1140,dx=9
 c.drawImage(bay,-500,-70,2000,1140)
 const wave=x=>{
  const a=(x-s.x-127)*.0107+1.8
  return v*(22*Math.sin(a)+6*Math.sin(a*2.71))
 }
 // A sheared strip follows the tangent, rather than stair-stepping at its
 // boundaries. Below the waterline the shear goes to zero at the bridge deck.
 const cuts=[-70,425,525,635,748],weights=[1,1,.73,.34,0]
 for(let x=-490;x<1495;x+=dx){
  if(x*s.k+s.ax>1930||(x+dx)*s.k+s.ax< -10)continue
  const a=wave(x),b=wave(x+dx),mid=.5*(a+b),tilt=(b-a)/dx
  const ix=(x+500)*w
  for(let j=0;j<4;j++){
   const y=cuts[j],span=cuts[j+1]-y,top=weights[j],bottom=weights[j+1]
   const lean=tilt*(top+bottom)*.5
   c.save()
   c.transform(1,lean,0,1+(bottom-top)*mid/span,x,y+mid*top-lean*dx*.5)
   c.drawImage(bay,ix,(y+70)*h,(dx+.54)*w,(span+.7)*h,0,0,dx+.54,span+.7)
   c.restore()
  }
 }
}
export function paint(c,s){
 c.save();c.lineCap='round';c.lineJoin='round'
 const v=wobble(s.u)
 resonance(c,s,v);rails(c,s,v)
 traveller(c,s)
 alpha(c,s.title*smooth(.65,1.38,s.u),()=>{
  if(s.freeze)c.drawImage(caption,20,210,272,148)
  else c.drawImage(caption,-128,219,313,170)
 })
 c.restore()
}
export const actor=cyclist
function echo(c,s){
 const d=s.u-2
 if(d<0||d>1.71)return
 at(c,s.x+132,s.y-293,1,()=>{
  alpha(c,1-smooth(.1,.54,d),()=>{
   at(c,13,-18,1,()=>path(c,'M-22 0 Q-3 -2 0 -26 Q3 -3 21 0 Q2 2 0 20 Q-3 2 -22 0Z','#fff0ae',soot,1.4),.28*d)
  })
  alpha(c,1-smooth(.02,.39,d),()=>{
   for(let j=0;j<7;j++){
    const a=-.94+j*.28,q=30+24*d+5*Math.cos(j)
    swipe(c,[[q*Math.cos(a),q*Math.sin(a),.2],[(q+10)*Math.cos(a),(q+10)*Math.sin(a)],[(q+24)*Math.cos(a),(q+24)*Math.sin(a),.17]],3.7,gleam)
   }
  })
  for(let j=0;j<3;j++){
   const u=d-j*.145,a=soft(0,.072,u)*(1-smooth(.79,1.36,u))
   if(a<.006)continue
   const r=23+115*u
   const nodes=[]
   for(let i=0;i<11;i++){
    const h=-.773+i*.1546,z=r+Math.sin(u*8+i*1.33)*.86
    nodes.push([z-26*(1-Math.cos(h))*2.27,Math.sin(h)*(39+.153*r),.07+Math.pow(Math.sin(Math.PI*i/10),.7)])
   }
   alpha(c,a,()=>{
    swipe(c,nodes,10.6,soot,221)
    load(c,nodes,6.3,[gleam,orange,saffron],339+j,4)
   })
  }
 })
}
export function overlay(c,s){
 echo(c,s)
 c.save();c.translate(-500,-70);grainPaper(c,2000,1140,1.51);c.restore()
}
