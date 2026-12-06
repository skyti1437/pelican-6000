import {rect,line,dot,path,oval,alpha,withState,sheet} from '../../kit/pen.js'
import {soft,smooth} from '../../beat/timeline.js'
import {grad,place} from './codec.js'
import {label,plate,recess,box,wing,bell,tail,photo,shell,slate,paper,blue,edge} from './shell.js'
import {postcard} from './postcard.js'
let shellLayer
const body='#e8f3fa',ice='#f8fcff'
function clip(c,x,y,k){
 place(c,x,y,k,()=>{
  const d='M-3 4 L9 -8 Q17 -17 9 -22 Q3 -26 -4 -18 L-18 -4 C-31 10 -15 25 -2 14 L15 -3 M-2 3 L8 -8'
  path(c,d,null,slate,6.6);path(c,d,null,'#a1d4ee',3.1)
 },-.15)
}
function controls(c){
 const y=79
 for(let i=0;i<3;i++){
  const x=821+53*i
  const cols=i===2?['#ffded1','#fa906f','#df6944']:['#edffff','#a9daed','#6da6d3']
  plate(c,x,y,44,36,6,cols,'#214e76')
  if(i===0)rect(c,x+12,y+22,20,4,slate)
  if(i===1){box(c,x+13,y+10,18,16,1,null,slate,3);rect(c,x+14,y+12,16,3,slate)}
  if(i===2)path(c,'M'+(x+15)+' 89 l15 16 m0 -16 l-15 16',null,paper,4.1)
 }
}
function frame(c){
 c.save()
 c.shadowColor='#092f59a6';c.shadowBlur=23;c.shadowOffsetX=8;c.shadowOffsetY=13
 box(c,-7,66,1014,841,19,'#93bdd6',slate,4)
 c.restore()
 box(c,-7,66,1014,841,19,grad(c,66,781,'#e3faff','#94bcdb','#8db7d5'),'#143e71',3.1)
 box(c,-3,69.5,1006,833,16,null,'#fbffffde',2)
 box(c,0,72,1000,70,13,grad(c,72,61,'#76c7ed','#2f8fcc','#1875b8','#1566a6'),slate,1.6)
 rect(c,1,97,998,5,'#d5f8ff1a')
 path(c,'M10 95 V88 Q10 79 20 79 H972',null,'#d0f6ff95',2)
 rect(c,2,120,996,18,'#1866a9')
 wing(c,46,100,.66,-.16)
 label(c,'鱼尾巴',97,111,29,'#154376',600)
 label(c,'鱼尾巴',96,109,29,paper,600)
 line(c,206,84,206,115,'#0e548b',2.1);line(c,208,84,208,115,'#a8e4fa',1.9)
 label(c,'对方正在输入',232,111,27,'#154376',600)
 label(c,'对方正在输入',231,109,27,paper,600)
 controls(c)
 // A fine striped header carries the bilingual chapter card and buddy portrait.
 rect(c,3,131,994,89,grad(c,131,89,'#f7fdff','#e1f4fb','#bcdaed'))
 for(let x=652;x<985;x+=9)line(c,x,132,x-66,217,'#ffffff3b',3)
 line(c,3,132,997,132,paper,2.5);line(c,3,219,997,219,'#7c9dba',2)
 tail(c,59,175,1.10)
 label(c,'早期聊天窗口',117,192,39,'#ffffff',700,'left',.9)
 label(c,'早期聊天窗口',116,190,39,'#153d63',700,'left',.9)
 line(c,384,155,384,197,'#75a1c0',1.8);line(c,386,155,386,197,paper,1.8)
 label(c,'Instant Messaging',408,186,27,slate,600)
 plate(c,796,152,168,46,8,['#fbfcf7','#edf6f3','#d5e6eb'],'#7da8c2')
 label(c,'2000 年代',880,184,24,'#256089',600,'center')
 // The little pointer connects the received message to the tail avatar.
 rect(c,3,220,994,673,body)
 recess(c,14,224,972,566,6,'#c1dcea')
 box(c,22,230,956,553,9,ice,'#88b6cf',1.5)
 path(c,'M44 233 L50 218 L66 233',ice,'#90bcd0',1.6)
 rect(c,42,233,28,4,ice)
 clip(c,59,249,.63)
 label(c,'去海边.gif',84,258,22,slate,600)
 label(c,'48 KB',222,258,19,'#4d7593',500)
 recess(c,37,267,926,510,3,'#e7ecf2')
 // Composition tools sit outside the indexed picture.
 rect(c,5,791,990,43,grad(c,791,43,'#fbfdff','#e4eff4','#dcebf1'))
 line(c,5,791,995,791,paper,1.7);line(c,5,834,995,834,'#98b2c7',1.4)
 shell(c,57,813,.61);photo(c,126,812,.58);clip(c,187,813,.69)
 for(const x of [85,158,218,293]){
  line(c,x,800,x,825,'#87a9ba',1.25);line(c,x+2,800,x+2,825,paper,1.2)
 }
 bell(c,254,811,.92)
 label(c,'A',326,821,24,slate,600);rect(c,325,823,19,3,'#db594a')
 path(c,'M354 811 h9 l-4.5 5Z',slate)
 for(let j=0;j<3;j++)line(c,820,804+j*7,837,804+j*7,edge,2.2)
 label(c,'消息记录',852,819,19,slate,500)
 path(c,'M947 810 h11 l-5 6Z',slate)
 recess(c,20,838,779,49,4,paper)
 plate(c,812,838,167,49,6,['#c9ebfc','#82c5eb','#579dd0'],slate)
 label(c,'发送',875,871,23,'#143e60',600,'center',3)
 line(c,932,843,932,881,'#4379a4',1.5);line(c,934,843,934,881,paper,1.25)
 path(c,'M948 860 h15 l-7 8Z',slate)
 for(let i=0;i<3;i++)line(c,987+i*4,899,999,887+i*4,'#436d91',1.3)
}
export function initFrame(){
 if(shellLayer)return
 shellLayer=sheet(1120,957,1.63,c=>{c.translate(60,-14);frame(c)})
}
function incoming(c,s,d){
 const v=s.actorU??s.u,progress=soft(-.12,1.18,s.u)
 if(progress<1){
  for(let i=0;i<14;i++)rect(c,40,270+i*(504+d)/14,920,(504+d)/28,'#d2e0eb')
  alpha(c,1-smooth(.49,.62,progress),()=>label(c,'正在接收动图…',651,522,25,edge,600))
  recess(c,523,239,292,19,3,'#e9f0ef')
  for(let i=0;i<Math.floor(progress*22);i++)rect(c,527+i*13,243,11,12,'#3aa585')
  label(c,Math.floor(progress*100)+'%',839,258,20,slate,600)
  withState(c,()=>{
   c.beginPath();c.rect(40,270,progress*920,504+d);c.clip();postcard(c,v,d)
  })
  return
 }
 postcard(c,v,d)
 const ring=s.u>=3
 if(ring){
  const p=1-soft(3.08,3.82,s.u)
  box(c,690,232,272,32,6,grad(c,232,32,'#fffbd3','#ffebad'),'#dda552',1.4)
  bell(c,714,247,.86,.46*Math.sin((s.u-3)*31.416)*p)
  label(c,'鱼尾巴抖了你一下！',740,256,22,'#883d24',600)
  for(const side of [-1,1])line(c,714+side*13,242,714+side*17,238,'#d16b28',2.4)
 }else{
  path(c,'M809 249 l6 6 13 -15',null,'#309479',3.7)
  label(c,'文件已接收',845,257,20,'#246d72',500)
 }
}
function blink(c,s){
 const u=s.u
 const a=soft(4.34,5.63,u)
 const x=44+a*727
 if(u<4.34){
  if(Math.cos(u*TAU)>-.22)rect(c,x,847,2.8,29,slate)
 }else{
  const y=861
  // The blinking caret opens into a tiny perspective grid for the next scene.
  alpha(c,soft(.3,.86,a),()=>withState(c,()=>{
   c.beginPath();c.rect(25,842,769,41);c.clip()
   const w=325*a
   const haze=c.createLinearGradient(x-w,0,x,0)
   haze.addColorStop(0,'#faf7ff00');haze.addColorStop(.48,'#f8cbee');haze.addColorStop(1,'#dccfff')
   rect(c,x-w,842,w+240,43,haze)
   for(let i=-5;i<=4;i++)line(c,x+i*13,842,x+i*73,886,'#cc72c8',1.44)
   for(let h of [845,848,853,861,874])line(c,x-w,h,x+120,h,'#985fc9',1.2)
  }))
  for(let i=5;i>0;i--)alpha(c,a*.1,()=>dot(c,x,y,4+i*5,'#e262e2'))
  path(c,'M'+x+' 846 V876 M'+(x-17*a)+' 861 h'+(34*a),null,'#bc41b8',3.2)
  dot(c,x,y,5.5*a,'#52f5ef')
 }
}
const TAU=2*Math.PI
export function windowArt(c,s,d){
 // A resizable picture well. Both bars keep their exact type size. As the
 // bird enters and leaves, its peaked cap always clears the attachment name.
 if(d<.02)c.drawImage(shellLayer,-60,14,1120,957)
 else for(let i=0;i<2;i++)withState(c,()=>{
  c.beginPath();c.rect(-60,i?488:14,1120,i?570:476);c.clip()
  c.drawImage(shellLayer,-60,14+i*d,1120,957)
 })
 incoming(c,s,d)
 // Carry a sliver of the boardwalk across each frame binding, right beneath
 // the wheels. At the exit it takes on the colour of the blinking caret.
 const y=749+d*479/504
 alpha(c,1-smooth(.24,.82,s.u),()=>{
  line(c,-400,y+5,44,y+5,'#873f51',7)
  line(c,-400,y,44,y,'#ffd17c',5)
 })
 alpha(c,smooth(5.09,5.53,s.u),()=>{
  const glow=c.createLinearGradient(960,y,1030,y)
  glow.addColorStop(0,'#ffe68d');glow.addColorStop(.5,'#f990ee');glow.addColorStop(1,'#9cefff')
  line(c,958,y+3,1460,y+3,'#705d9e',7);line(c,958,y,1460,y,glow,3)
 })
 for(let j=0;j<3;j++){
  const k=.5+.5*Math.cos((s.u-.15*j)*Math.PI*3)
  dot(c,409+14*j,106-5*k,3.7,paper+'e1')
 }
 withState(c,()=>{c.translate(0,d);blink(c,s)})
}
export function windowBells(c,s){
 const t=s.u-3
 if(t<0||t>.77)return
 const z=1-smooth(.33,.77,t)
 for(const side of [-1,1])place(c,side<0?-27:1027,447,1,()=>{
  c.scale(side,1)
  const k=.5+.5*Math.sin(31.416*t)
  for(let i=0;i<3;i++){
   const x=29+i*26+k*11,w=56+i*23
   const d='M'+x+' '+(-w)+' Q'+(x+34)+' 0 '+x+' '+w
   alpha(c,z*(.88-.19*i),()=>{
    path(c,d,null,'#184972',13-i*1.5);path(c,d,null,i%2?'#fff2a2':paper,7-i*1.5)
   })
  }
 })
}
