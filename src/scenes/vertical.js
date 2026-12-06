// 19 / a fictional vertical feed. UI uses elapsed time; the promenade and the rider share performance time.
import {alpha,rect,dot,line,path,text,Sans} from '../kit/pen.js'
import {clamp,mix,smooth} from '../beat/timeline.js'
import {bay,ramp,prepare} from './vertical/bay.js'
import {cyclist} from './vertical/athlete.js'
export const paint=bay,actor=cyclist,init=prepare
const W=562.5,L=218.75,white='#fffdf6',orange='#ff624a',dark='#092a40',lemon='#fff080'
const heart='M0 -10 C-18 -32 -49 -10 -12 17 L0 26 L12 17 C49 -10 18 -32 0 -10Z'
function rounded(c,x,y,w,h,r,colour,outline,lw=1){
 c.beginPath();c.roundRect(x,y,w,h,r)
 if(colour){c.fillStyle=colour;c.fill()}
 if(outline){c.strokeStyle=outline;c.lineWidth=lw;c.stroke()}
}
function item(c,x,y,k,fn,a=0){
 c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn(c);c.restore()
}
function wing(c,x,y,z,col){
 item(c,x,y,z,()=>{
  path(c,'M-3 17 L-23 -12 L-6 -12 Q-5 -24 15 -22 L30 -16 L8 -13 Q4 3 -3 17Z',col)
  path(c,'M-3 11 Q7 15 22 0 Q14 17 -3 17Z',col)
 })
}
function count(u){return Math.floor(128+92*smooth(.35,2.18,u)+488*smooth(2.18,2.84,u)+1560*smooth(2.65,3.83,u)+4000*smooth(3.45,5.23,u))}
function reaction(c,u){
 for(let i=0;i<20;i++){
  const a=(u-2.168-i*.108)/1.7
  if(a<0||a>=1)continue
  const x=738+Math.sin(a*5+i*.92)*9-13*a-23*a*Math.sin(a*7.2+i*.36)
  const y=531-335*a
  alpha(c,smooth(0,.08,a)*(1-smooth(.6,1,a)),()=>item(c,x,y,(.24+(i%5)*.045)*(1+.18*Math.sin(a*8)),()=>{
    if(i%4===0)path(c,'M0 -27 L6 -7 L26 0 L6 7 L0 27 L-6 7 L-26 0 L-6 -7Z','#fff38b')
    else path(c,heart,[orange,'#ffd457','#ff8781','#fcfced'][i%4],white,2.1)
  },Math.sin(i+a*7)*.4))
 }
}
function reactionBar(c,u){
 const x=739,n=count(u),k=1+.36*Math.exp(-(((u-2.26)*11)**2))+.16*Math.exp(-(((u-3)*11)**2))
 c.save()
 c.save();c.translate(0,609);c.scale(1,2.6)
 const shade=c.createRadialGradient(x,0,3,x,0,66);shade.addColorStop(0,'#06233b50');shade.addColorStop(1,'#06233b00')
 rect(c,x-66,-66,132,132,shade);c.restore()
 c.shadowBlur=5;c.shadowColor='#092034b5';c.shadowOffsetY=2
 item(c,x,515,k*.79,()=>{path(c,heart,u>=2.18?orange:white,white,3.8)})
 text(c,n.toLocaleString('en-US'),x,558,18.7,Sans,white,'center','700',.1)
 rounded(c,x-18,583,36,27,10,white);path(c,'M728 607 L725 618 L742 608Z',white)
 c.shadowColor='transparent'
 for(let i=-1;i<=1;i++)dot(c,x+i*8,596,2.2,dark)
 c.shadowColor='#092034ca'
 text(c,String(Math.floor(7+108*smooth(2.18,5,u))),x,640,18.7,Sans,white,'center','700')
 path(c,'M725 668 L753 668 V705 L739 696 L725 705Z',null,white,3.6)
 c.restore()
}
function camera(c,u){
 const v=smooth(1.78,2.08,u)*(1-smooth(2.63,2.89,u))
 if(v>0)alpha(c,v,()=>{
  const edge=16*(1-v)
  for(let dx of [-1,1])for(let dy of [-1,1]){
   const x=495+dx*(221+edge),y=539+dy*(212+edge)
   path(c,'M'+(x-23*dx)+' '+y+' L'+x+' '+y+' v'+(-23*dy),null,white,3.3)
  }
 })
 const flash=u-2.18
 if(flash>=0&&flash<=.18)alpha(c,.68*Math.exp(-20*flash),()=>rect(c,L,0,W,1000,'#fff8df'))
 const a=smooth(2.18,2.33,u)*(1-smooth(3.45,3.74,u))
 if(a>0)alpha(c,a,()=>item(c,588,274,.78+.22*a,()=>{
  rounded(c,-78,-23,156,46,12,lemon)
  path(c,'M-64 3 l7 7 13 -18',null,dark,3.5)
  text(c,'抓拍成功',10,8,23,Sans,dark,'center','800',.5)
 },-.071))
}
function identity(c){
 item(c,269,55,.81,()=>{dot(c,0,0,25,'#ff724f');wing(c,-1,1,.71,'#fff9cf')})
 text(c,'翼浪',301,64,25,Sans,white,'left','700',2)
 text(c,'19    /    20',746,61,19,Sans,white,'right','600',1.5)
 text(c,'竖屏短视频',245,147,49,Sans,white,'left','800',1.3)
 text(c,'VERTICAL VIDEO',249,182,19.5,Sans,'#f7ffff','left','600',1.4)
 line(c,454,164,454,182,'#fff7dd',1.4)
 text(c,'2020 年代',472,181,20,Sans,'#f8ffff','left','650',.3)
}
function dialogue(c,u){
 const beats=[{t:.72,user:'海鸥',msg:'有翅膀，干吗骑车？',colour:'#75e9e0'},
              {t:2.44,user:'鹈鹕',msg:'今天练腿。',colour:'#ffdb73'}]
 // Subtle vertical feed motion only in the lower safe area.
 for(let [i,a] of beats.entries()){
  const v=smooth(a.t,a.t+.27,u)
  if(!v)continue
  const x=248-17*(1-v),y=857+i*42+21*(1-v)
  alpha(c,v,()=>{
   text(c,a.user,x,y,23,Sans,a.colour,'left','700')
   text(c,a.msg,x+62,y,23,Sans,white,'left','600')
  })
 }
 item(c,266,779,.83,()=>{
  dot(c,0,0,23,'#22878e',white,2)
  path(c,'M-16 2 L-4 -9 L3 -4 L8 -12 L17 2Z','#bdf8e7')
  path(c,'M-15 9 Q-7 4 -1 9 Q7 14 16 8',null,'#fefbcf',3.1)
 })
 text(c,'阿鹈在路上',298,788,25,Sans,white,'left','750',.35)
 text(c,'# 低碳迁徙',742,786,22,Sans,'#fff4c0','right','650')
 line(c,248,815,747,815,'#e0faff61',1.1)
}
function progress(c,s){
 const a=smooth(-.17,.03,s.u)*(1-smooth(6,6.24,s.u))
 if(!a)return
 const inset=29*s.focus,curtain=656.25*s.focus
 const x0=Math.max(6, (curtain-s.ax)/s.k+inset)
 const x1=Math.min(1000, (1920-curtain-s.ax)/s.k-inset)
 const fill=mix(x0,x1,clamp(s.u/6)),y=954
 alpha(c,a,()=>{
  line(c,x0,y,x1,y,'#03293e42',6.6);line(c,x0,y,x1,y,'#ffffff59',4)
  line(c,x0,y,fill,y,'#fffdf1',4)
  dot(c,fill,y,5.8,lemon)
 })
}
export function overlay(c,s){
 if(s.focus<=0){progress(c,s);return}
 c.save();c.lineCap='round';c.lineJoin='round'
 // Shade the complete field while the physical aperture is still closing. A fixed
 // 9:16 matte here would leave two vertical seams during the half-second transition.
 alpha(c,smooth(.28,.93,s.focus),()=>{
  rect(c,-38,-55,1076,395,ramp(c,0,0,0,340,'#09234d8a','#13578344','#094d7111','#092c4400'))
  rect(c,-38,691,1076,376,ramp(c,0,691,0,1000,'#07203600',[.38,'#07203dbd'],[.85,'#07243de8'],'#081d32ff'))
 })
 alpha(c,smooth(.67,.98,s.focus),()=>{
  c.beginPath();c.rect(L,0,W,1000);c.clip()
  camera(c,s.u)
  c.save();c.shadowColor='#09587e55';c.shadowOffsetY=1;c.shadowBlur=5;identity(c);c.restore()
  reaction(c,s.u);reactionBar(c,s.u);dialogue(c,s.u)
 })
 c.restore()
 progress(c,s)
}
