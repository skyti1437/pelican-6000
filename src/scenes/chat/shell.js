// A self-contained shell for the fictional “tidemail” desktop. All glyphs are
// drawn here, including the mail, the porthole clock and the forked tail.
import {line,rect,path,dot,text,withState,oval,rng,TAU} from '../../kit/pen.js'
import {grad,place} from './codec.js'
const ui='Tahoma, Verdana, "PingFang SC", "Heiti SC", sans-serif'
export const slate='#22496e',paper='#fffef9',blue='#1163a6',edge='#46698d',sky='#8ccef0'
export function label(c,t,x,y,size,color=slate,bold=500,align='left',spacing=0){
 text(c,t,x,y,size,ui,color,align,String(bold),spacing)
}
export function box(c,x,y,w,h,r,fill,stroke,sw=1){
 c.beginPath();c.roundRect(x,y,w,h,r)
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.stroke()}
}
export function plate(c,x,y,w,h,r,colors=['#ffffff','#d5eaf8','#b5d6eb'],d=edge){
 box(c,x,y,w,h,r,grad(c,y,h,...colors),d,2.3)
 box(c,x+2,y+2,w-4,h-4,Math.max(1,r-2),null,'#fffefaad',1.65)
 path(c,'M'+(x+3)+' '+(y+h-3)+'h'+(w-6),null,'#183f731f',2.2)
}
export function recess(c,x,y,w,h,r,color){
 box(c,x,y+2,w,h,r,'#ffffff',paper,2.8)
 box(c,x,y,w,h,r,color,edge,2)
 box(c,x+1.7,y+1.6,w-3.4,h-3.3,Math.max(0,r-1),null,'#4f6d8643',2.2)
}
export function wing(c,x,y,k=1,a=0){
 place(c,x,y,k,()=>{
  for(let side of [-1,1])withState(c,()=>{
   c.scale(side,1)
   path(c,'M16 -9 Q35 -8 49 -25 Q53 -9 41 -5 L47 -5 Q46 4 35 4 L39 6 Q36 14 20 10Z',paper,slate,2.7)
   path(c,'M22 3 Q30 4 43 -7 M20 -2 Q33 -4 42 -11',null,'#84afc9',2)
  })
  plate(c,-29,-19,58,40,3,['#fffbc8','#ffda64','#efa342'],slate)
  path(c,'M-26 17 L-5 -2 H9 L27 17','#ffef94','#d69337',1.7)
  path(c,'M-28 -16 L-4 3 Q0 7 5 3 L28 -16Z','#fff5ba','#aa6c26',2.1)
  path(c,'M-23 -14 H23',null,paper,2)
  dot(c,0,4,6,'#f35945','#9c3431',1.8);dot(c,-1,2,1.9,'#ffc798')
 },a)
}
export function tail(c,x,y,k=1){
 place(c,x,y,k,()=>{
  box(c,-32,-32,64,64,9,grad(c,-32,64,'#9eefed','#46cddd','#2273ac'),slate,2.4)
  box(c,-29.5,-29.5,59,59,7,null,'#edffffc4',2)
  path(c,'M-23 24 Q-15 10 -1 8 Q-19 5 -19 -19 Q1 -19 4 -2 Q12 -17 26 -17 Q26 7 9 9 Q13 20 23 23 Q4 34 -23 24Z',grad(c,-18,46,'#ffef89','#ff9958','#f45447'),'#713d55',2.5)
  path(c,'M-12 -11 Q-10 -2 -3 1 M17 -10 Q10 -4 10 2 M-6 14 L-13 20',null,'#fff49e',2.6)
  path(c,'M-30 19 Q-19 11 -8 20 Q0 24 11 19 Q21 12 30 19 V27 Q30 30 23 30 H-24 Q-30 30 -30 24Z','#9aecde')
  path(c,'M-29 19 Q-19 11 -8 20 Q0 24 11 19 Q21 12 29 19',null,paper,3.6)
  for(let [a,b,r] of [[-24,-2,2.7],[-4,-22,3],[21,7,1.7]])dot(c,a,b,r,'#eaffff')
  dot(c,26,25,9,slate);dot(c,26,25,7,'#71cc36','#f7ffcd',2);dot(c,24,23,2,paper)
 })
}
export function photo(c,x,y,k=1){
 place(c,x,y,k,()=>{
  place(c,2,-1,1,()=>plate(c,-24,-20,54,42,2,['#ffffff','#cbe7ef']),.14)
  place(c,-3,4,1,()=>{
   plate(c,-26,-20,52,42,3,['#fffefa','#ffffea'])
   rect(c,-21,-15,42,30,grad(c,-15,30,'#56bde4','#f3ffe6'))
   dot(c,9,-7,5,'#fff492')
   path(c,'M-21 9 L-9 -7 2 3 8 -1 21 8 V16 H-21Z','#58978d')
   path(c,'M-21 14 L-14 2 -3 9 8 5 21 11 V16 H-21Z','#a7d861')
  },-.15)
 })
}
export function bell(c,x,y,k=1,a=0){
 place(c,x,y,k,()=>{
  dot(c,0,12,5,'#ed8a1c','#894421',1.8)
  dot(c,0,-11,4,'#e89025',slate,1.8)
  path(c,'M-13 9 Q-12 6 -10 5 Q-10 -10 0 -10 Q10 -10 10 5 L14 9 V12 H-13Z',grad(c,-10,22,'#fffb9a','#ffc946','#ec8a21'),slate,2.1)
  path(c,'M-6 1 Q-6 -4 -3 -5 M-10 8 H11',null,paper,2.2)
 },a)
}
export function shell(c,x,y,k=1){
 place(c,x,y,k,()=>{
  path(c,'M0 20 C-3 20 -30 1 -26 -11 Q-22 -19 -16 -16 Q-12 -25 -6 -21 Q0 -29 7 -21 Q16 -23 19 -16 Q29 -13 27 -4 Q21 12 0 20Z',grad(c,-20,44,'#fffaa0','#ffb047','#f47752'),slate,2.6)
  for(let i=-2;i<=2;i++)path(c,'M0 16 Q'+(i*4.5)+' 4 '+i*9+' '+(-17+i*i),null,i%2?'#db672f':'#fff3b0',2.1)
  dot(c,0,13,6,'#fffae8',slate,1.6);dot(c,-1,11,2.6,'#ffffff')
 })
}
function bubble(c,x,y,r){
 const g=c.createRadialGradient(x-.35*r,y-.55*r,.04*r,x,y,r)
 g.addColorStop(0,'#d8fff661');g.addColorStop(.41,'#b2fbff06');g.addColorStop(.8,'#286da725');g.addColorStop(1,'#cbf5ff58')
 dot(c,x,y,r,g,'#e9ffff9e',Math.max(1,r*.029))
 oval(c,x-.4*r,y-.63*r,.34*r,.095*r,'#ffffffad',null,1,-.51)
 dot(c,x-.72*r,y-.26*r,.065*r,paper);oval(c,x+.5*r,y+.6*r,.29*r,.057*r,'#b9efebaf',null,1,-.65)
}
function fish(c,x,y,k,i){
 place(c,x,y,k,()=>{
  const col=['#cdfaf459','#a5dff067','#26658963'][i%3]
  path(c,'M-57 -19 L-39 -5 C-11 -28 26 -19 48 -1 Q19 22 -20 15 L-39 5 -57 19 -52 0Z',col)
  path(c,'M-28 -9 Q-16 -22 4 -25 L0 -15 M-4 14 L-13 25 13 15Z',col)
  dot(c,30,-2,2.4,'#295f873b')
 },-.12)
}
function clock(c){
 place(c,1196,202,1,()=>{
  oval(c,2,13,102,100,'#0a436a42')
  dot(c,0,0,102,grad(c,-102,204,'#f6ffff','#68b8de','#19578d'),slate,2.8)
  dot(c,0,0,96,null,'#deffff',2)
  dot(c,0,0,90,grad(c,-90,180,'#f4ffff','#cceef6','#ffffff'),slate,2)
  for(let i=0;i<60;i++){
   const a=TAU*i/60,x=Math.sin(a),y=-Math.cos(a)
   line(c,x*84,y*84,x*(i%5?80:75),y*(i%5?80:75),i%5?'#7fabbd':slate,i%5?1.3:3.1)
  }
  for(let [s,x,y] of [['12',0,-52],['3',60,8],['6',0,68],['9',-60,8]])label(c,s,x,y,23,slate,600,'center')
  path(c,'M-56 32 Q-26 16 0 30 Q22 42 55 26 M-47 41 Q-26 30 -6 41 Q21 54 48 38',null,'#8ed6e4',3)
  path(c,'M-38 19 L0 0 35 -49',null,slate,7)
  dot(c,0,0,6,'#fabc4a',slate,2.2)
  oval(c,-17,-49,58,21,'#ffffff5c',null,1,-.28)
 })
}
export function hands(c,u){
 place(c,1196,202,1,()=>{
  line(c,0,13,0,-66,'#ef6541',2.5);dot(c,0,0,6,'#fabc4a',slate,2.2)
 },(21+Math.floor(u))*TAU/60)
}
export function seaDesk(c){
 rect(c,-500,-70,2000,1140,grad(c,-30,1060,'#76c6e3','#469ecd','#267bb6','#296ba1','#174d82'))
 const r=rng(613)
 for(let i=0;i<39;i++){
  const x=-550+2570*r(),w=7+r()**3*140
  path(c,'M'+x+' -80 h'+w+' L'+(x-395)+' 772 h-'+(w*2.7)+'Z',grad(c,-90,750,'#f2ffff24','#7ae8ef11','#e5fdff00'))
 }
 for(let j=0;j<10;j++){
  let q=800+j*24
  path(c,'M-543 '+q+' C40 '+(q-230*Math.cos(j*.32))+' 574 '+(q+173)+' 805 '+q+' S1350 '+(q-370+j*42)+' 1566 '+q+' V1150 H-550Z',j%2?'#57e4ec20':'#08458520')
 }
 for(let j=0;j<100;j++){
  let x=-520+2050*r(),y=-64+r()*1020
  dot(c,x,y,1+r()*1.65,'#d2ffff47')
 }
 for(let j=0;j<17;j++){
  const side=j<10,jj=side?j:j-10
  fish(c,(side?1055:-403)+r()*348,(side?481:712)+r()*100+jj*13,.28+r()*.54,j)
 }
 for(let [x,y,s] of [[-90,104,24],[-110,158,9],[-159,717,32],[-295,804,11],[-251,851,46],[-117,658,14],[-307,287,9],[1160,755,44],[1268,592,16],[1218,669,9],[1197,711,7],[1125,825,11],[1132,409,28],[1168,358,9],[1320,852,71],[1027,74,10],[1290,90,13]])bubble(c,x,y,s)
 clock(c)
 for(const [i,name] of ['收件箱','海边相册','拾贝夹'].entries()){
  let x=-221,y=157+173*i
  if(i===0)wing(c,x,y,1.12,-.12)
  if(i===1)photo(c,x,y,1.4)
  if(i===2)shell(c,x,y,1.52)
  label(c,name,x+1.7,y+81,21,'#1d5374',600,'center',1)
  label(c,name,x,y+79,21,paper,600,'center',1)
 }
 // A low, bevelled shelf stays in place when the chat window is shaken.
 c.save();c.translate(0,-24)
 rect(c,-510,943,2020,102,grad(c,943,62,'#d2eef6','#8bbad7','#4985b1'))
 line(c,-510,942,1510,942,slate,2);line(c,-510,945,1510,945,paper,2.5)
 plate(c,-330,950,151,40,7,['#e4fff7','#a2e1d5','#61c1bf'])
 shell(c,-300,971,.68);label(c,'潮汐',-273,978,21,slate,600)
 recess(c,-151,951,263,39,4,'#b4d0db')
 wing(c,-118,970,.5);label(c,'鱼尾巴',-80,978,21,slate,500)
 for(let x of [-165,126,1103]){line(c,x,955,x,985,edge,2);line(c,x+2,955,x+2,985,paper,2)}
 for(let i=0;i<4;i++)rect(c,1134+7*i,978-i*4,5,4+i*4,'#175982')
 bell(c,1195,970,.85);label(c,'20:06',1230,978,22,slate,600)
 c.restore()
}
