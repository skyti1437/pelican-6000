import {alpha,withState,rect,line,path,oval,dot,text,Song,Serif,TAU,rng} from '../../kit/pen.js'
import {at,cut,tone,rule,gild,jewel,leaf,flower,dust,ink,plum,rose,pink,ivory,chalk,brass,gold,leafGold,lapis,night,blue,sea,jade,pine,fern,sage} from './pigment.js'
export const windows=[-304,-128,48,224,776,952,1128,1304]
function arch(c){
 // A cusped sandstone opening with a dark recess and a flowering spandrel.
 const d='M-75 157 L-75 88 C-85 72 -80 56 -65 56 Q-71 33 -48 34 Q-48 12 -24 18 Q-16 4 0 0 Q16 4 24 18 Q48 12 48 34 Q71 33 65 56 C80 56 85 72 75 88 L75 157Z'
 rect(c,-94,-8,188,188,'#ca6a50')
 rule(c,-91,-5,182,174,'#f3be7c',2)
 at(c,0,-2,1.07,()=>path(c,d,'#f4ac75',brass,1.4))
 path(c,d,tone(c,0,0,0,165,'#421e38','#5a243e','#853645'),brass,3.2)
 withState(c,()=>{
  c.clip(new Path2D(d))
  for(let j=-6;j<=6;j++){
   line(c,j*20,0,j*20+51,155,'#efac7635',1.34)
   line(c,j*20,0,j*20-51,155,'#efac7635',1.34)
  }
  path(c,'M-81 0 L-81 132 Q-43 85 -53 73 Q-10 47 0 0Z M81 0 L81 132 Q43 85 53 73 Q10 47 0 0Z','#912b42')
  for(let side of [-1,1])at(c,0,0,side,()=>{
   path(c,'M75 109 Q49 98 53 73 Q17 44 13 11 M71 97 L54 71 Q44 42 27 21 M58 74 L65 65 M59 78 L65 68',null,gold,1.62)
  },0,1)
 })
 path(c,d,null,leafGold,2.1)
 for(let side of [-1,1])at(c,0,0,side,()=>{
  leaf(c,60,28,.69,-.89,1);leaf(c,68,26,.61,2.72,1)
  flower(c,69,15,12,1)
  rect(c,79,73,19,84,'#e59860');rect(c,83,73,8,82,ivory)
  for(let y of [70,76,144]){rect(c,75,y,22,5,brass);rect(c,75,y,22,3,leafGold)}
  for(let y=88;y<142;y+=20)flower(c,86,y,6.8,0)
 },0,1)
}
function balustrade(c){
 // Pierced lattice is in front of each half-length portrait.
 rect(c,-94,0,188,34,'#7d392f')
 for(let i=0;i<10;i++){
  const x=-94+i*18.8
  path(c,'M'+x+' 16 l9.4 -12 9.4 12 -9.4 12Z','#502936','#f5c186',2.8)
  dot(c,x+9.4,16,2.1,leafGold)
 }
 for(let y of [-4,28]){
  rect(c,-94,y,188,7,'#e7a163');rect(c,-94,y,188,2,ivory);rect(c,-94,y+6,188,2,brass)
 }
}
export function galleryRail(c){
 for(let j=-5;j<=5;j++)at(c,500+188*j,242,1,()=>cut(c,'jali',[-94,-5,188,43],1.45,balustrade))
}
function arcade(c){
 rect(c,-510,-70,2020,365,'#b15440')
 rect(c,-510,80,2020,198,'#e69363')
 for(let x of windows)at(c,x,88,.9375,()=>cut(c,'hall',[-95,-9,190,185],1.65,arch),0,1)
 for(let j=0;j<2;j++)for(let i=0;i<18;i++){
  const x=318+i*21.3,y=j?220:104
  path(c,'M'+x+' '+y+' l10 -19 10 19 -10 20Z',plum,gold,1.4);flower(c,x+10,y,5.6,1)
 }
 for(let i=-7;i<=7;i++){
  const x=500+144*i
  at(c,x,66,1,()=>cut(c,'eaves',[-72,-3,144,23],1.4,g=>{
   rect(g,-72,-2,144,23,'#d78751')
   for(let j=-66;j<72;j+=12)path(g,'M'+(j-5)+' 16 v-7 q0 -3 5 -6 q5 3 5 6 v7Z','#78363b','#f6c280',1.34)
   rect(g,-72,16,144,4,leafGold)
  }))
 }
 for(let [y,h,col] of [[275,10,'#a34736'],[277,3,leafGold],[284,11,'#f2bd82'],[296,3,'#84382a'],[299,8,'#714030'],[308,2,'#ffdead']])rect(c,-510,y,2020,h,col)
 for(let j=-510;j<1530;j+=15)dot(c,j,289,2.07,brass)
}
function cypress(c,id){
 // A compressed side view, built up with individual almond-shaped leaf strokes.
 const r=rng(377+id),silhouette='M-2 -199 C-14 -166 -38 -130 -29 -95 C-43 -44 -21 -22 0 -20 Q45 -25 31 -92 Q34 -132 -2 -199Z'
 path(c,'M-5 1 Q0 -37 -7 -129 L6 -118 L6 1Z','#88552e',ink,1.7)
 path(c,silhouette,'#103e39','#132b2a',2.2)
 withState(c,()=>{
  c.clip(new Path2D(silhouette))
  for(let i=0;i<280;i++){
   const x=r()*75-37,y=-20-r()*180
   oval(c,x,y,1.5+r()*2.3,4+r()*6.5,([fern,'#5d9160',jade,'#327156','#264e42','#a1b96f'][Math.floor(r()*6)])+'a6',null,1,(x>0?1:-1)*(.08+r()*.62))
  }
  path(c,'M0 -28 Q7 -93 0 -185 M0 -39 Q-23 -62 -24 -111 M4 -65 Q28 -96 18 -138 M-1 -76 Q-17 -105 -12 -142',null,'#bcb9638e',1.4)
 })
}
function shrub(c,id){
 const r=rng(129+id)
 for(let j=0;j<8;j++){
  const a=TAU*j/8+.31
  oval(c,Math.cos(a)*14,Math.sin(a)*8,12,9,['#295842','#467e51','#2c744d'][j%3],'#1b4436',.92)
 }
 for(let j=0;j<12;j++){
  const a=TAU*j/12,x=Math.cos(a)*17,y=Math.sin(a)*10
  oval(c,x,y,2.5,5.8,j%2?fern:sage,null,1,a+1)
 }
 flower(c,-11,-2,7,id%3);flower(c,7,-6,8,(id+1)%3);flower(c,4,5,6,0)
}
function orchard(c){
 // Four beds are read from above. The same path also crosses the vertical canal.
 rect(c,-505,303,2010,409,'#d4a970')
 for(const x of [-452,543]){
  for(const [j,y] of [320,532].entries()){
   const h=j?159:137,w=909
   rect(c,x,y,w,h,'#205546')
   rule(c,x+2,y+2,w-4,h-4,leafGold,2.5);rule(c,x+7,y+7,w-14,h-14,'#173e32',4)
   rule(c,x+12,y+12,w-24,h-24,'#94ad65',2.5)
   rect(c,x+16,y+16,w-32,h-32,j?'#29684f':'#326b51')
   for(let n=0;n<59;n++)for(let yy of [y+7.4,y+h-7.4]){
    const xx=x+18+n*15
    oval(c,xx,yy,3.87,1.9,'#a8b76a',null,1,n%2?-.42:.42)
    if(n%3===1)dot(c,xx+6.8,yy,1.33,leafGold)
   }
   // Paired flowering tufts inside the garden parterres.
   for(let n=0;n<18;n++){
    const xx=x+29+n*49.6,yy=y+h*.55+(n%2?13:-9)
    if(n%3===1)continue
    leaf(c,xx,yy,.44,-.67,1);leaf(c,xx,yy-.5,.38,.68,3)
    line(c,xx,yy,xx+1,yy-15,'#aabd79',1.16);flower(c,xx+1,yy-15,4.6,n%2?0:1)
   }
   for(let i=0;i<9;i++){
    let xx=x+61+i*98.2
    for(let side=0;side<2;side++){
     if((i+side+j)%3===0)continue
     at(c,xx,y+31+side*(h-62),.86,()=>cut(c,'rosebush'+i%3,[-31,-25,62,49],1.45,g=>shrub(g,i%3)))
    }
    if(i%3===1)continue
    const mid=y+h*.51
    path(c,'M'+(xx-14)+' '+mid+' l14 -10 14 10 -14 10Z',pine,'#93ad68',1.19)
    dot(c,xx,mid,3.3,'#cdab53')
   }
  }
 }
 for(let [x,y,w,h] of [[-505,469,2010,50],[465,309,70,402]]){
  rect(c,x-4,y-3,w+8,h+6,brass);rect(c,x-2,y-1,w+4,h+2,'#f9dc9f')
  rect(c,x+2,y+3,w-4,h-6,'#316d72');rect(c,x+5,y+6,w-10,h-12,sea)
 }
 // Interlocking octagons, one carved marble plinth at the crossing.
 at(c,500,494,1,()=>{
  let p='M-59 -106 H59 L135 -43 V43 L59 106 H-59 L-135 43 V-43Z'
  for(let [k,col,ol] of [[1.04,brass,ink],[1,'#f8d499',leafGold],[.93,lapis,brass],[.89,'#347f79',ivory],[.73,'#479f91','#236962']]){
   at(c,0,0,k,()=>path(c,p,col,ol,1.9))
  }
 },0,.59)
 const r=rng(894)
 for(let i=0;i<128;i++){
  const x=r()*2000-500,y=478+r()*31
  if(Math.abs(x-500)>133)line(c,x,y,x+r()*20+5,y,'#b8e1bb8c',.84)
 }
 for(let j=0;j<30;j++){
  const x=474+r()*42,y=320+r()*370
  line(c,x,y,x+10,y,'#abdfbaad',1.16)
 }
 // Marble bridges beneath the four standing guests span the channel.
 for(let x of [-192,31,969,1192]){
  rect(c,x-41,453,82,73,'#8b5735')
  rect(c,x-39,453,78,69,'#f1cc95')
  rule(c,x-33,458,66,57,brass,1.8)
  for(let j=0;j<6;j++)for(let d of [-1,1])dot(c,x+d*36,457+11*j,1.95,rose)
  for(let j=0;j<3;j++)path(c,'M'+(x-32)+' '+(463+20*j)+' h64',null,'#b8804a',1.3)
  oval(c,x,x===31||x===969?490:511,31,4,'#7941274f')
 }
 for(let x of [-311,-107,133,867,1107,1311]){
  const k=x<0||x>1000?.67:.615
  at(c,x,451,k,()=>cut(c,'cypress',[-44,-203,88,210],1.58,g=>cypress(g,1)))
 }
 for(let x of [-229,103,897,1229]){
  at(c,x,678,.76,()=>cut(c,'cypress2',[-44,-203,88,210],1.4,g=>cypress(g,2)))
 }
}
function lane(c){
 for(let [y,h,col] of [[697,13,'#7d442e'],[699,3,leafGold],[702,7,'#cc9163'],[708,3,ivory],[711,95,'#e7bc87'],[804,22,'#b57643'],[806,5,'#ffe3b2'],[816,4,'#693b31'],[821,3,leafGold],[824,4,lapis]])rect(c,-500,y,2000,h,col)
 for(let i=-9;i<10;i++){
  at(c,500+i*112,711,1,()=>cut(c,'tile',[-56,0,112,93],1.3,g=>{
   rect(g,-56,0,112,93,'#e8bd87')
   for(let y of [0,46.5])for(let x of [-56,0,56]){
    path(g,'M'+x+' '+y+' l28 23.25 -28 23.25 -28 -23.25Z','#eccb99','#aa754b',1.14)
    path(g,'M'+x+' '+(y+15)+' l9 8.25 -9 8.25 -9 -8.25Z','#b86b43')
    dot(g,x,y+23,3.2,ivory)
   }
   for(let x of [-28,28])for(let y of [0,46.5,93])flower(g,x,y,5.9,3)
  }))
 }
 rect(c,-500,827,2000,178,tone(c,0,827,0,953,'#17525c','#337977','#1f6669','#103f51'))
 let r=rng(86528)
 for(let i=0;i<765;i++){
  const x=r()*2000-500,y=r()*129+828
  line(c,x,y,x+r()*25+2,y,[sea+'8a','#c9d39765','#112f3d69'][i%3],r()*1.16+.33)
 }
}
export function garden(c){
 rect(c,-500,-70,2000,1140,lapis)
 orchard(c);arcade(c);lane(c)
 dust(c,-500,0,2000,1000,19000)
}
export function plaque(c){
 // A foliate medallion for the bilingual inscription.
 const p='M0 -110 C27 -98 46 -110 68 -87 C98 -103 127 -82 132 -65 C165 -77 192 -53 184 -28 L211 0 L184 28 Q186 72 133 67 Q110 99 61 88 Q25 86 0 105 Q-25 86 -61 88 Q-110 99 -133 67 Q-186 72 -184 28 L-211 0 L-184 -28 C-192 -53 -165 -77 -132 -65 C-127 -82 -98 -103 -68 -87 C-46 -110 -27 -98 0 -110Z'
 for(let [k,col,ed,lw] of [[1.09,plum,ink,2],[1.056,gold,leafGold,1.5],[1.023,lapis,brass,1.8],[.951,'#163653',gold,1.8]])at(c,0,0,k,()=>path(c,p,col,ed,lw))
 for(let side of [-1,1])at(c,0,0,side,()=>{
  path(c,'M175 21 C151 10 182 -33 148 -48 Q142 -56 116 -51 M169 20 Q143 43 123 44 Q96 39 86 63',null,gold,1.48)
  for(let [x,y,k,a] of [[153,-25,.55,-1.32],[152,2,.56,-1.95],[132,-54,.52,-1.13],[141,39,.55,1.06],[129,45,.48,-1.87],[99,57,.48,-1.92]])leaf(c,x,y,k,a,1)
  flower(c,153,-26,11,0);flower(c,139,38,10,1);flower(c,179,0,7,3)
 },0,1)
 jewel(c,0,-79,5.2);jewel(c,0,74,4.7)
 for(let i=1;i<7;i++)for(let side of [-1,1])dot(c,i*8*side,-80+Math.sin(i*.29)*6,1.6,leafGold)
 text(c,'莫卧儿细密画',0,-13,42,Song,ivory,'center','700',1.43,278)
 text(c,'Mughal Miniature',0,21,26,Serif,leafGold,'center','italic',.36,241)
 text(c,'约 1600 年',0,55,20.9,Song,ivory,'center','600',1.46)
}
