import {rng,alpha,path,line,rect,oval,dot,withState,text,Serif,Song} from '../../kit/pen.js'
import {nib,stamp,wash,boulder,shrub,pine,fracture,through,black,cream,noise,rough,silkOn} from '../../kit/ink.js'
import {clamp,mix,smooth} from '../../beat/timeline.js'
import {lane} from '../../beat/stage2.js'
const coal='#24251f',ink='#32382a',chalk='#eee3c6'
export function pathAt(x){
 if(x<80||x>934)return 805
 let l=0,h=6;for(let j=0;j<14;j++){let m=(l+h)/2;if(lane(m).x<x)l=m;else h=m}
 return lane((l+h)/2).y
}
function hall(c,x,y,s,seed,floors=1){
 const r=rng(seed)
 withState(c,()=>{
  c.translate(x,y);c.scale(s,s)
  for(let i=0;i<floors;i++){
   c.save();c.translate(0,-28*i);c.scale(1-.115*i,1)
   path(c,'M-36 -29 L33 -28 L48 -21 V0 H-36Z','#dbc696',ink,1.3)
   path(c,'M19 -28 L48 -25V0H19Z','#82654a',ink,1.2)
   for(let j=0;j<6;j++){let a=-33+j*10.2;rect(c,a,-26,1.9,26,'#462d20');rect(c,a+3,-18,6,11,j%3===0?'#bd8f50':'#4e4936')}
   for(let j=0;j<3;j++)rect(c,23+j*8,-20,4,20,'#463b2e')
   path(c,'M-49 -35 Q-26 -31 -22 -51 Q-22 -44 24 -46 L30 -44 Q36 -31 59 -28 L43 -23 Q18 -28 -4 -22 Q-34 -18 -49 -35Z','#404539',coal,1.55)
   path(c,'M-49 -35 Q-29 -22 19 -28 L27 -45 L48 -29 L58 -30',null,'#b9ad88',1.1)
   for(let j=0;j<14;j++){
    const a=-37+j*4
    path(c,'M'+a+' -28 Q'+(a+3)+' -33 '+(a*.65+8)+' -44',null,'#b2a886',.68)
   }
   path(c,'M-24 -52 L-19 -48 L23 -48 L29 -52 M-37 0 L50 0 M-42 1 L44 2',null,coal,1.8)
   for(let j=0;j<25;j++)dot(c,r()*77-34,-22-r()*2,r()*.66+.3,ink)
   c.restore()
  }
 })
}
function pool(c,r){
 for(let i=0;i<262;i++){
  let x=163+r()*721,y=830+r()*126,l=3+r()*73
  let q=fracture([[x,y],[x+l*.52,y+1.7*r()],[x+l,y-.6]],r,.026,2)
  alpha(c,r()*.54,()=>nib(c,q,.7+r()*1.5,'#465548',r))
 }
 for(let i=0;i<25;i++)stamp(c,3,i,320+565*r(),840+r()*98,22+r()*101,r()*5+2,.08,.32)
}
function cliffBase(c,x,y,w,h,r,woods=true){
 let d=[];for(let i=0;i<=24;i++){
  let k=i/24
  d.push([x+w*k,y-h*(.31+.56*Math.sin(k*3.14)+.24*noise(x*.1+k*5,y))+r()*8])
 }
 let shape=through(d);shape.lineTo(x+w,y+20);shape.lineTo(x,y+20);shape.closePath();path(c,shape,'#66644c')
 for(let i=0;i<d.length;i++){
   let [a,b]=d[i]
   if(woods&&i%2===0)pine(c,a,b+4,h*(.18+r()*.48),Math.floor(x*93+i),.94,r()*.53-.28)
   boulder(c,a,b+h*.36,w*(.05+r()*.1),h*(r()*.22+.31),i*6161+y,.65+r()*.3)
   shrub(c,a,b+8,w*(.05+r()*.08),r,.9)
 }
 for(let i=0;i<34;i++)boulder(c,x+r()*w,y+r()*14,25+68*r(),22+r()*h*.48,Math.floor(x)+i*27,.6+r()*.3)
}
function embankment(c,r){
 const pts=[]
 for(let x=-501;x<=1504;x+=3){
   let y=pathAt(x)+15+8*noise(x*.022,9)+3*noise(x*.24,18)
   pts.push([x,y])
 }
 const p=through(pts);p.lineTo(1503,857);p.lineTo(-502,857);p.closePath()
 let g=c.createLinearGradient(0,752,0,864);g.addColorStop(0,'#585a42');g.addColorStop(.52,'#858366');g.addColorStop(1,'#c3b58c00')
 path(c,p,g)
 for(let j=0;j<395;j++){
  let x=-498+r()*2000,y=pathAt(x)+33+noise(x*.023,26)*16,w=7+Math.pow(r(),2)*74
  if(x>300&&x<716)w*=.54
  boulder(c,x,y+r()*16,w,w*(.24+r()*.54),j+1075,.32+r()*.65)
 }
}
function trail(c,r){
 // The road and both projections consult the same profile, including the long flat run at each binding.
 let bank=[],shelf=[]
 for(let x=-515;x<=1515;x+=2){
  let y=pathAt(x),a=18+9*noise(.024*x,27)+2.2*noise(x*.391,97)
  bank.push([x,y-a]);shelf.push([x,y+9+rough(.026*x,28)*8+2*r()])
 }
 let p=through(bank.concat(shelf.slice().reverse()));p.closePath()
 path(c,p,'#dfcda2')
 c.save();c.clip(p)
 for(let j=0;j<1510;j++){
  let x=r()*2000-500,y=pathAt(x)+(r()-.64)*33,l=.4+r()**3*29
  let alpha0=.08+r()*.56
  alpha(c,alpha0,()=>{nib(c,[[x,y],[x+l*.62,y+1.6*r()],[x+l,y+(pathAt(x+l)-pathAt(x))+.28*r()]],.14+r()*.85,r()>.31?'#5c5238':'#fff1cf',r)})
 }
 c.restore()
 path(c,through(shelf),null,'#524832a1',.96)
 for(let i=0;i<125;i++){
   let x=-445+r()*1930,y=pathAt(x)
   stamp(c,3,i,x,y+9,8+r()*37,1.2+r()*7,.06,.38)
 }
 for(let i=0;i<295;i++){
   let x=-480+r()*1950,y=pathAt(x)-11-4*r()
   let w=(r()**3*15+1.4),q=r()*14+.71
   if(i%3===0)boulder(c,x,y,w,w*r()*.79+2,i,.75)
   else for(let n=0;n<5;n++)path(c,'M'+x+' '+y+' q'+(r()-.5)*q+' '+(-r()*q*.64)+' '+(r()-.5)*q*1.83+' '+(-r()*q),null,'#3c4933bf',.32+r()*.75)
 }
}
export function foreground(c){
 const r=rng(346712)
 // Ochre banks of the stream, the little monastery, then the high-resolution trail in the central ravine.
 rect(c,-505,744,2010,341,'#d7c49b')
 pool(c,r)
 for(let n=0;n<60;n++){
  let x=1500*r()-280
  wash(c,x,719+45*r(),65+r()*109,18+r()*35,'#eee3c8',.43)
 }
 cliffBase(c,-510,792,626,196,r)
 cliffBase(c,900,799,620,181,r)
 cliffBase(c,42,765,331,104,r,false)
 cliffBase(c,707,767,288,115,r,false)
 for(let n=0;n<49;n++){
  let x=168+r()*258,y=671+r()*27+Math.sin(x*.061)*9
  if(n%4===0)pine(c,x,y,28+r()*81,220+n,.94,(r()-.5)*.28)
  else shrub(c,x,y,13+r()*38,r,.95)
 }
 for(let n=0;n<15;n++){
  let x=665+r()*189,y=661+r()*49
  pine(c,x,y,26+r()*67,1088+n,.87,r()*.38-.21)
 }
 hall(c,279,641,.64,332,3);hall(c,226,656,.91,874);hall(c,336,668,1.04,272)
 for(let n=0;n<28;n++)shrub(c,218+r()*170,675+r()*21,14+r()*30,r,.94)
 // The small pavilion sits at a bend in the mist above the path.
 hall(c,398,696,.58,159)
 for(let n=0;n<9;n++)boulder(c,353+r()*75,719+12*r(),13+r()*34,9+21*r(),500+n,.68)
 pine(c,366,710,105,345,.98,-.036);pine(c,432,717,89,131,.9,-.16)
 pine(c,670,723,115,764,.93,.08);pine(c,699,721,133,297,.94,-.076)
 for(let n=0;n<33;n++)shrub(c,623+116*r(),728+r()*18,8+24*r(),r,.96)
 for(let n=0;n<24;n++)shrub(c,302+146*r(),735+r()*13,10+22*r(),r,.99)
 for(let n=0;n<19;n++){
  let x=422+r()*226
  wash(c,x,710+r()*26,32+r()*80,7+r()*25,'#e6dbbc',.27)
 }
 embankment(c,r);trail(c,r)
 for(let j=0;j<94;j++){
  let x=316+r()*409,y=pathAt(x)+16+r()*16
  stamp(c,2,j,x,y,5+r()*20,3+r()*11,-.28,.56)
 }
 for(let j=0;j<52;j++){
  let x=236+r()*522,y=820+40*r()+Math.cos(x*.019)*18
  boulder(c,x,y,12+r()*33,r()*24+4,7104+j,.38+r()*.5)
 }
 // Ink anchors on either side frame the stream, with a pale reflective gap below the caravan.
 cliffBase(c,-510,1038,753,177,r,false)
 cliffBase(c,725,1043,800,178,r,false)
 for(let n=0;n<34;n++){
  let x=-75+408*r(),y=927+99*r();boulder(c,x,y,51+r()*131,35+r()*85,785+n,.85)
  boulder(c,719+r()*348,y,40+r()*116,43+r()*88,382+n,.89)
 }
 for(let n=0;n<20;n++){
  let x=99+232*r(),y=1002+r()*54;shrub(c,x,y,32+85*r(),r)
  shrub(c,652+r()*189,y,27+r()*78,r)
 }
 pine(c,12,897,407,237,1,.17);pine(c,93,919,313,975,1,-.14)
 pine(c,972,913,357,822,1,-.18);pine(c,1044,927,498,654,1,-.11)
 for(let n=0;n<14;n++)boulder(c,56+r()*189,992,40+105*r(),45+r()*81,7823+n,.88)
 for(let n=0;n<17;n++)boulder(c,862+r()*200,989,41+146*r(),26+r()*83,612+n,.91)
 silkOn(c,-500,528,2000,524,.48)
}
export function title(c){
 const r=rng(651)
 wash(c,39,347,146,157,'#f3e6c6',.52)
 // A title written in two vertical columns, with a vermilion collector's seal.
 const song='"Kaiti SC","STKaiti",'+Song
 for(let i=0;i<4;i++){
   const ch='宋代山水'[i]
   text(c,ch,69,116+66*i,60,song,'#292921','center','600')
 }
 for(let i=0;i<6;i++)text(c,'溪山行旅別記'[i],10,97+29*i,23,song,'#433d2e','center','500')
 text(c,'Song Landscapes',-51,384,26,Serif,'#2f3328','left','italic',.43)
 text(c,'约 1000 年',-51,418,23,Song,'#433d2e','left','600',1.2)
 c.save();c.translate(9,303);c.rotate(-.066)
 rect(c,-19,-19,38,38,'#a33c27');c.strokeStyle='#e7c9a0';c.lineWidth=.9;c.strokeRect(-16,-16,32,32)
 text(c,'山',0,-1,15,Song,'#f4dab1','center','700');text(c,'行',0,13,15,Song,'#f4dab1','center','700')
 for(let j=0;j<85;j++)dot(c,r()*40-20,r()*40-20,.12+r()*.85,'#e2c7a7ac')
 c.restore()
}
