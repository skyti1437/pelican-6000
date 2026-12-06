import {rng,sheet,path,oval,dot,line,rect,alpha,grainPaper,TAU} from '../../kit/pen.js'
import {fracture,through,silkOn,noise} from '../../kit/ink.js'
export const key='#132f3b',ink='#173b46',navy='#1d4a64',red='#bd4934',rust='#883b2e',washi='#efe3bf',ochre='#d9a557'
export const block=(c,d,col,w=1.55)=>path(c,d,col,key,w)
export function fade(c,y,z,stops){
 const g=c.createLinearGradient(0,y,0,z)
 for(const [a,b] of stops)g.addColorStop(a,b)
 return g
}
// Cut scalloped contours, then print the needles in little radial clusters.
function tuft(c,x,y,k,r,tone=0){
 c.save();c.translate(x,y);c.scale(k,k);c.rotate(.22*r()-.11)
 const ridge=[[-61,4],[-55,-6],[-44,-7],[-39,-12],[-30,-11],[-26,-19],[-12,-18],[-6,-24],[7,-23],[17,-17],[20,-19],[32,-17],[38,-11],[48,-10],[57,-3],[62,3],[53,4],[50,8],[29,6],[24,12],[3,9],[-1,12],[-21,8],[-25,11],[-43,6],[-55,8],[-61,4]]
 const p=through(fracture(ridge,r,.095,2))
 const dark=tone===1?'#1a4040':'#153b39',light=tone===1?'#6e835c':'#4b7052'
 path(c,p,fade(c,-24,11,[[0,light],[.76,dark]]),key,1.6)
 c.save();c.clip(p)
 for(let i=0;i<18;i++){
  let x=-52+r()*100,y=-15+r()*27,j=(i%4)
  c.beginPath()
  for(let t=0;t<10;t++){
   let a=.14+t*.31,b=4+r()*9
   c.moveTo(x,y);c.lineTo(x+Math.cos(a)*b*1.25,y-Math.sin(a)*b)
  }
  c.strokeStyle=j===0?'#aac07c88':j===1?'#7da270a1':'#0b2733e6';c.lineWidth=.5+r()*.66;c.stroke()
 }
 c.restore()
 for(let j=0;j<6;j++){
  const i=1+Math.floor(r()*14),[u,v]=ridge[i]
  for(let z=0;z<5;z++)line(c,u+z*.88,v+.66,u-3+z*2.1,v-2-r()*3,key,.8)
 }
 c.restore()
}
function pine(c,x,y,k,flip,seed){
 const r=rng(seed)
 c.save();c.translate(x,y);c.scale(k*flip,k)
 const bark=block(c,'M-67 7 Q-34-5 -31-28 L-36-39 Q-39-135 15-247 Q39-311 86-354 L81-369 Q117-392 161-434 Q226-454 261-508 L288-511 C260-446 222-441 181-410 C133-367 129-359 117-333 Q60-286 48-231 Q19-163 21-95 L30-47 L21-31 Q33-10 73-5 L42 8 L12-2 L-10 9 L-41 2Z','#68513e',3.4)
 c.save();c.clip(bark)
 for(let i=0;i<320;i++){
  const y=-r()*518,x=300*Math.pow(-y/533,2)-27+r()*(y<-245?95:78),a=.18-y*.00183
  c.save();c.translate(x,y);c.rotate(a)
  const h=5+25*r(),w=1+r()*6
  path(c,'M0 0 q'+(-w)+' '+(-h*.45)+' 0 '+(-h)+' q'+w+' '+(h*.45)+' 0 '+h,i%3?'#3b3932':'#927252',key,.86)
  c.restore()
 }
 c.restore()
 path(c,'M-27-5 Q-16-19 -25-46 M-24-66 C-24-177 55-298 62-306 M93-331 Q112-363 145-393 M162-408 Q220-452 236-455 M9-144 Q-2-69 8-47',null,'#ccb080',2.5)
 const runs=[
  ['M43-289 Q-4-329-51-301 L-110-316 L-142-304 M-4-314 L-22-347 L-70-368',13],
  ['M67-305 Q147-297 180-337 L263-350 L297-379 M229-344 L209-380 L179-386',12],
  ['M100-363 Q93-424 8-441 L-62-493 M36-436 L-65-433 L-102-450',16],
  ['M124-381 L93-463 L129-516 L110-561 M92-475 L12-531',10],
  ['M167-417 Q236-395 280-434 L371-441 L428-493 M312-435 L350-473 L343-511',14],
  ['M234-466 L190-520 L214-571 L175-611 M194-542 L146-566',9],
  ['M247-478 L339-502 L415-553 L515-567 M405-548 L432-606 L468-613',10],
  ['M246-468 L300-551 L298-602 L340-641 M292-581 L232-627',12]
 ]
 for(const [d,width] of runs){
  path(c,d,null,key,width+4);path(c,d,null,'#785941',width);path(c,d,null,'#41392f',width*.32)
 }
 for(const [a,b,size] of [[-142,-305,1.1],[-59,-340,1.4],[-7,-317,.99],[164,-352,1.1],[283,-373,1.2],[194,-390,.9],[-84,-450,1.3],[-62,-494,1.44],[14,-449,1.26],[12,-531,1.45],[94,-505,1.3],[105,-555,1.4],[286,-436,1.4],[383,-460,1.26],[433,-500,1.42],[339,-507,1.03],[181,-612,1.34],[150,-560,1.12],[510,-572,1.46],[463,-614,1.18],[361,-557,1.3],[304,-592,1.4],[316,-649,1.91],[228,-629,1.17]]){
  for(let j=0;j<4;j++)tuft(c,a+size*((j%3)*42-42)+r()*10,b-17*(j%2)-5*r(),size*(.64+r()*.52),r,j%2)
 }
 c.restore()
}
function sail(c,x,y,k,flip=1){
 c.save();c.translate(x,y);c.scale(k*flip,k)
 block(c,'M-82-22 L-19-10 L54-14 L88-26 Q66-6 44-1 L-42 0Z','#8a593a',2.9)
 path(c,'M-46-6 L50-7 M-68-17 L-29-9',null,washi,2)
 block(c,'M-28-21 L-23-28 L4-29 L22-18 L26-11 L-26-11Z','#a2845a',2)
 line(c,3,-15,12,-151,key,3.1)
 path(c,'M-77-20 L11-146 L75-23 M8-140 L-54-26 M10-138 L45-24',null,key,1.26)
 const d=block(c,'M-36-132 Q-56-78-46-36 Q-4-30 37-35 Q29-85 47-136Z','#eadcb5',2.1)
 c.save();c.clip(d)
 for(let i=0;i<10;i++)path(c,'M'+(-29+9*i)+'-137 q-18 53 -8 109',null,'#886d47',1)
 path(c,'M-50-62 Q-4-56 42-60 M-44-107 Q-2-103 43-108',null,'#ac915d',1.2)
 c.restore()
 path(c,'M8-127 L16-127 L10-82 L2-82Z',red)
 for(let j=0;j<13;j++){
  const i=j%2?1:-1
  line(c,i*(42+j*4),2+j*1.9,i*(16+j*2),2+j*1.9,j%2?navy:washi,1.2)
 }
 c.restore()
}
function mountain(c,pts,r,color,scale,base){
 const ridge=fracture(pts,r,.083,4.8),p=through([...ridge,[1540,base],[-540,base]])
 path(c,p,color)
 c.save();c.clip(p)
 for(let i=0;i<ridge.length;i+=2){
  const [x,y]=ridge[i],h=5+r()*38*scale
  path(c,'M'+x+' '+y+' l'+(-h*.72)+' '+h+' l'+(h*.85)+' '+(-h*.74)+'Z',i%3?'#153f5426':'#eddcb92e')
 }
 c.restore()
 path(c,through(ridge),null,'#294e5b8f',1)
}
function cape(c,r){
 const ridge=[[476,499],[607,473],[642,452],[685,456],[706,443],[752,441],[764,423],[846,418],[874,392],[920,377],[943,345],[981,332],[993,347],[1088,291],[1187,278],[1252,211],[1395,156],[1530,176]]
 const cliff=through([...fracture(ridge,r,.09,3),[1521,556],[1337,566],[1224,580],[1076,551],[991,552],[898,523],[830,518],[788,499],[691,504],[537,502]])
 path(c,cliff,fade(c,290,564,[[0,'#2d6263'],[.63,'#355d55'],[1,'#988355']]),ink,1.6)
 c.save();c.clip(cliff)
 for(let j=0;j<540;j++){
  let x=496+r()*1002,y=263+r()*327,h=8+r()*66
  path(c,'M'+x+' '+y+' l'+(-h*.65)+' '+h+' l'+(h*.32)+' '+(-h*.71)+'Z',j%3?'#193f42ab':'#dec18a7d')
 }
 c.restore()
 for(let i=0;i<15;i++){
  let x=805+i*39,y=404-i*13.7
  tuft(c,x,y+12*r(),.26+r()*.34,r,1)
 }
 for(let j=0;j<12;j++){
  const x=689+27*j,y=462-9.2*j+15*r(),k=.49+j*.029
  c.save();c.translate(x,y);c.scale(k,k)
  block(c,'M-21-2V-23H18V1Z',washi,1)
  path(c,'M-17-3V-13H-11V-3 M-6-4V-12H-1V-4 M11-2V-14',null,ink,3)
  block(c,'M-30-20 L-10-35 L10-32 L31-20 L18-18 L-9-22Z',j%5?'#42535a':'#9d5837',1.35)
  c.restore()
 }
 for(let j=0;j<32;j++){
  let x=522+j*32,y=501+Math.max(0,x-757)*.117
  oval(c,x,y,10+r()*34,1+r()*2,j%3?'#e3d7b6':'#234c60')
 }
}
function waves(c,r){
 for(let i=0;i<1310;i++){
  let y=r()*350+423,x=r()*2040-520,h=(y-380)/280,l=(r()*49+5)*h
  line(c,x,y,x+l,y+.42*r(),i%4===1?'#f7e6beab':i%3?'#16395384':'#183c5bba',.63+r()*1.4*h)
 }
 for(let j=0;j<42;j++){
  const x=-415+r()*1800,y=497+241*r(),k=.31+.8*(y-490)/210
  c.save();c.translate(x,y);c.scale(k,k)
  path(c,'M-54 1 Q-27-3-12-9 L-15-6 Q0-6 7-16 L6-10 L13-20 L15-9 Q18-14 24-15 L20-11 Q36-3 55-1 L31-1 Q15-2 6-7 Q-6-3-14-3Z','#f2e5bfdb')
  path(c,'M-51 6 Q-17 4 5-2 Q16 2 42 4 M-26 10 L18 8',null,'#153e5cca',1.55)
  c.restore()
 }
}
function reeds(c,x,y,k,r){
 c.save();c.translate(x,y);c.scale(k,k)
 for(let j=0;j<28;j++){
  let x=-42+r()*83,y=r()*17,w=-48+r()*88,h=15+r()*65
  path(c,'M'+x+' '+y+' q'+(w*.43)+' '+(-h*.86)+' '+w+' '+(-h)+' q'+(-w*.56)+' '+(h*.32)+' '+(-w+4)+' '+h,[key,'#254d46','#677747','#3b5d46'][j%4],key,.83)
 }
 c.restore()
}
export function printLandscape(){
 return sheet(2000,1000,1.62,c=>{
  const r=rng(45011)
  c.translate(500,0)
  rect(c,-500,0,2000,475,fade(c,10,448,[[0,'#12385b'],[.15,'#2d5774'],[.58,'#91b1b3'],[.88,'#e8dabe'],[1,'#d3a27c']]))
  for(let j=0;j<52;j++){
   const x=r()*1900-548,y=45+r()*295,w=20+260*r()
   oval(c,x,y,w,1+r()*3.6,'#efe4ce1b')
  }
  mountain(c,[[-560,276],[-250,285],[-134,233],[-7,305],[82,287],[144,349],[308,334],[428,363],[547,349],[628,371],[749,324],[835,351],[1022,259],[1204,278],[1453,194],[1520,218]],r,fade(c,254,425,[[0,'#678b96'],[1,'#b1b8a6']]),.89,445)
  mountain(c,[[-515,248],[-264,294],[-136,317],[-53,371],[44,341],[155,378],[197,366],[323,401],[391,424],[563,427],[687,397],[736,400],[851,362],[944,375],[1048,303],[1237,326],[1520,197]],r,fade(c,305,428,[[0,'#335b6b'],[1,'#78979b']]),1,445)
  rect(c,-500,423,2000,403,fade(c,423,780,[[0,'#4d828b'],[.22,'#638d91'],[.66,'#296282'],[1,'#1c4467']]))
  waves(c,r);cape(c,r)
  for(const a of [[106,499,.5,-1],[220,478,.29,1],[280,506,.22,-1],[402,458,.18,1],[886,617,.85,-1],[1024,571,.47,1],[-119,462,.38,-1]])sail(c,...a)
  // A low stone sea wall and a long diagonal ochre causeway.
  const bank='M-525 456 Q65 559 605 664 C947 731 1238 723 1530 747 L1530 999 L-525 1055Z'
  block(c,bank,fade(c,535,945,[[0,'#cfb78b'],[.59,'#e1c48d'],[1,'#a48559']]),3.4)
  c.save();c.clip(new Path2D(bank))
  for(let i=0;i<3100;i++){
   let x=-510+r()*2030,y=512+r()*466
   line(c,x,y,x+3+24*r(),y-.9+1.7*r(),i%3?'#82593277':'#fff1c189',.48+r()*1.12)
  }
  for(let j=0;j<170;j++){
   let x=-500+r()*2000,y=531+r()*340
   oval(c,x,y,2.8+r()*5,1+r(),j%3?'#81623e':'#c18d56',key,.62)
  }
  c.restore()
  path(c,'M-518 464 Q53 567 596 672 C939 741 1253 737 1527 760',null,'#635738',8)
  for(let i=0;i<105;i++){
   const x=-470+19.5*i,y=x<606?555+x*.183:665+.17*(x-606)-.000103*(x-606)**2
   if(i%5||r()>.2)reeds(c,x,y+7,.22+r()*.39,r)
  }
  pine(c,-167,678,1.08,1,817)
  pine(c,1253,741,.85,-1,913)
  for(const x of [-178,-104,1199,1290])reeds(c,x,x<0?678:747,1.26,r)
  path(c,'M-510 806 Q293 805 626 805 L1530 804',null,'#363b327f',1.7)
  block(c,'M-510 878 Q-88 853 300 898 Q444 898 564 923 Q997 956 1540 866 V1020 H-510Z','#667143',2)
  for(let j=0;j<70;j++){
   const x=-517+r()*2040,y=886+52*Math.sin((x+204)*.0021)+r()*80
   reeds(c,x,y,.72+r()*1.4,r)
  }
  silkOn(c,-500,0,2000,1000,.54);c.translate(-500,0);grainPaper(c,2000,1000,1.74)
 })
}
