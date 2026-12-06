// A low oblique projection for the river town. Roof ridges, eaves and
// galleries have a common direction, while the winding bank stays in plan.
import {rng,sheet,alpha,path,dot,oval,rect,line,withState,Song,Serif,text,TAU} from '../../kit/pen.js'
import {nib,stamp,rough,wash,silkOn,fracture,through,shrub} from '../../kit/ink.js'
export const ink='#49372a',timber='#8e5736',silk='#f2e3bf',pale='#e6cb96',dark='#282d2a',red='#a64027',teal='#3b635c'
export const poly=(c,pts,fill,stroke=ink,w=1.3)=>{
 const p=through(pts);p.closePath();path(c,p,fill,stroke,w)
}
export function at(c,x,y,k,fn,d=1){
 c.save();c.translate(x,y);c.scale(d*k,k);fn();c.restore()
}
export function willow(c,x,y,k,seed,side=1){
 const r=rng(seed)
 at(c,x,y,k,()=>{
  const trunk=[[2,1],[-3,-12],[1,-41],[-8,-76],[-9,-92],[2,-117],[31,-142]]
  let bark=fracture(trunk,r,.058,5)
  nib(c,bark,15,ink,r);nib(c,bark,8,'#85714b',r)
  for(let j=0;j<8;j++){
   const a=r()*138-66,b=-116-r()*58
   const limb=fracture([[-6,-78],[-5+a*.23,-109],[a*.67,b-3],[a,b]],r,.065,6)
   nib(c,limb,6.8-j*.47,ink,r)
   for(let i=0;i<9;i++){
    const X=a+r()*28-15,Y=b-4+r()*10,h=35+r()*71,dx=5+r()*19
    const color=['#6e7246','#535c39','#838755','#4c5b3d'][i%4]
    let p=[]
    for(let n=0;n<17;n++){
     const u=n/16,xx=X+dx*(1-Math.cos(u*1.47))+(a>0?1:-1)*Math.sin(u*2.8)*5,yy=Y+u*h
     p.push([xx,yy])
     if(r()>.16)oval(c,xx+(n%2?1:-1)*1.45,yy,r()*.85+.75,2+r()*4,color,null,0,(n%2?.32:-.18)+.12*u)
    }
    path(c,through(p),null,color,.64)
   }
   wash(c,a,b+3,40,21,'#899266',.29)
   stamp(c,2,j,a,b,49,19,.2,.36)
  }
  line(c,0,-2,30,0,ink,1)
 },side)
}
function ridge(c,w,h,x,y,d,clr){
 const p=new Path2D()
 p.moveTo(x,y);p.quadraticCurveTo(x+.21*w,y+.29*h,x+.24*w,y+h*.87)
 p.lineTo(x+w*.98,y+h);p.quadraticCurveTo(x+w*.92,y+h*.34,x+w*.78,y+h*.06)
 p.lineTo(x,y)
 path(c,p,clr,ink,1.8)
}
export function roof(c,w,y,h,clr='#727466'){
 const left=-w/2,right=w/2
 let p=new Path2D()
 p.moveTo(left-13,y-10)
 p.quadraticCurveTo(left+12,y-13,left+28,y-h)
 p.quadraticCurveTo(3,y-h+3,right-16,y-h-2)
 p.quadraticCurveTo(right-9,y-19,right+11,y-9)
 p.bezierCurveTo(right+4,y+2,left+15,y+6,left-13,y-10)
 p.closePath();path(c,p,clr,ink,1.9)
 c.save();c.clip(p)
 for(let j=left-20;j<right+31;j+=4.3){
  let x=j*.66+5
  path(c,'M'+x+' '+(y-h-2)+' Q'+(x*.66+j*.34)+' '+(y-h*.41)+' '+j+' '+(y+4),null,'#393d36',.87)
  path(c,'M'+(x+1.5)+' '+(y-h-2)+' Q'+(x*.66+j*.34+1.3)+' '+(y-h*.41)+' '+(j+1.7)+' '+(y+4),null,'#cec298',.67)
 }
 for(let n=1;n<7;n++)path(c,'M'+left+' '+(y-h*n/7-7)+' Q1 '+(y-h*n/7+2)+' '+right+' '+(y-h*n/7-6),null,'#393b325c',.75)
 c.restore()
 path(c,'M'+(left-12)+' '+(y-10)+' Q-7 '+(y+9)+' '+(right+11)+' '+(y-9),null,'#574433',3)
 path(c,'M'+(left-11)+' '+(y-11)+' Q-7 '+(y+7)+' '+(right+10)+' '+(y-10),null,'#e6d9aa',1.25)
 path(c,'M'+(left+20)+' '+(y-h-6)+' q2 6 9 6 Q3 '+(y-h+3)+' '+(right-17)+' '+(y-h-2)+' q6 0 8 -7',null,ink,2.6)
 line(c,left+30,y-h-2,right-19,y-h-4,'#c1b38a',1)
 for(let x of [left-11,right+10]){
  dot(c,x,y-10,2.3,ink);line(c,x,y-11,x+Math.sign(x)*3,y-18,ink,1.5)
 }
}
export function house(c,x,y,z,seed,levels=1,flipped=false,docks=false){
 const r=rng(seed),w=104+r()*50
 at(c,x,y,z,()=>{
  const hue=['#606b62','#737466','#626456','#767564','#5d6665'][seed%5]
  const wood=seed%3?'#795038':'#8c4530'
  if(docks){
   for(let j=0;j<=6;j++){const dx=-w*.43+j*w*.86/6
    line(c,dx,0,dx-1,23,ink,4);line(c,dx+1,1,dx,20,timber,1.6)
   }
   line(c,-w*.52,1,w*.55,1,ink,4)
  }
  for(let f=0;f<levels;f++)withState(c,()=>{
   c.translate(0,-f*55);c.scale(1-f*.11,1)
   const l=-w*.43,t=w*.43
   poly(c,[[l,0],[t,0],[t,-58],[l,-58]],seed%3?'#deca9e':'#e7d8b5',ink,1.6)
   poly(c,[[t,0],[t+37,-12],[t+37,-71],[t,-58]],'#aa8c67')
   for(let j=0;j<5;j++){
    let a=t+7+j*5.18
    line(c,a,-40-j*1.7,a,-14-j*1.7,ink,2)
   }
   const count=4
   for(let j=0;j<count;j++){
    let a=l+(t-l)*j/count,b=(t-l)/count
    if(j===1&&!f)rect(c,a+1,-40,b-2,39,'#504533')
    else{
     rect(c,a+4,-43,b-8,24,'#574f3e')
     for(let q=0;q<4;q++)line(c,a+5+q*(b-9)/3,-42,a+5+q*(b-9)/3,-20,'#cfbb8f',1.1)
     line(c,a+3,-32,a+b-3,-32,'#dec998',1.28)
    }
    rect(c,a-2,-55,4.2,55,wood);line(c,a-2,-54,a-2,0,ink,1.1)
    rect(c,a-4,-4,9,5,'#605849')
    line(c,a,-53,a+b*.36,-42,wood,2.6)
    line(c,a+b,-53,a+b*.69,-42,wood,2.6)
   }
   for(let y0 of [-50,-46,-16,-1])line(c,l,y0,t,y0,wood,y0===-16?2:3.8)
   if(f){
    rect(c,l-7,-5,w*.93,6,ink)
    for(let i=0;i<=14;i++)rect(c,l-5+(w*.92)*i/14,-23,2.8,20,wood)
    line(c,l-8,-22,t+8,-22,wood,3.6)
   }
   poly(c,[[w*.26,-102],[t+10,-55],[t+50,-67],[t+27,-110]],'#545747')
   for(let j=0;j<7;j++)line(c,t-6+j*4,-95-j,t+10+j*4,-57-j*1.3,'#b3ac82',.85)
   roof(c,w,-52,f===levels-1?48:24,hue)
  })
 },flipped?-1:1)
}
function tower(c){
 at(c,963,369,.99,()=>{
  poly(c,[[-86,0],[86,0],[70,-78],[-65,-78]],'#ad986e')
  for(let i=0;i<4;i++)for(let j=0;j<8;j++)rect(c,-65+17*j+(i%2?3:0),-68+i*16,15,13,(i+j)%2?'#b8a682':'#c4ae85')
  path(c,'M-24 1 V-25 C-25 -62 24 -62 24 -25 V1Z','#4d4836',ink,2.3)
  for(let j=-4;j<=4;j++)rect(c,j*16-5,-84,11,12,'#c8b692')
  house(c,0,-77,1.02,2,2,false)
 })
}
function mountains(c,r){
 const g=c.createLinearGradient(0,0,0,1000)
 for(let [a,col] of [[0,'#d8c193'],[.21,'#eadaaf'],[.41,'#e8d6ac'],[.71,'#d0c599'],[1,'#bbab7d']])g.addColorStop(a,col)
 rect(c,-507,-72,2014,1144,g)
 for(let i=0;i<153;i++)wash(c,r()*2000-500,r()*608,34+r()*173,12+r()*59,i%3?'#fff8d7':'#906231',.035+r()*.045)
 for(let j=0;j<3;j++){
  const pts=[]
  for(let x=-525;x<=1530;x+=5){
   let y=214+j*65+53*rough(x/203,15+j*3)+38*rough(x/104,76+j)+7*rough(x/22,j*47)+43*Math.sin(x/173+j*4)
   pts.push([x,y])
  }
  let p=through(pts);p.lineTo(1530,500);p.lineTo(-523,500);p.closePath()
  let z=c.createLinearGradient(0,175+j*65,0,347+j*58)
  z.addColorStop(0,['#b9ac8590','#858f7959','#72816e73'][j]);z.addColorStop(1,'#e9dcba00')
  path(c,p,z);path(c,through(pts),null,'#6a705738',.82)
  for(let n=0;n<300;n++){let a=pts[Math.floor(r()*pts.length)];stamp(c,0,n,a[0],a[1]+22,8+r()*62,53+r()*42,-.13,.105)}
 }
 for(let j=0;j<45;j++){
  const x=-500+r()*2000
  wash(c,x,308+r()*84,97+r()*170,18+r()*43,'#efe0be',r()*.58)
 }
 for(let i=0;i<11;i++){
  const x=506+i*21,y=152-i*5+Math.abs(i-6)*8+r()*16
  path(c,'M'+x+' '+y+' q5 -3 8 2 q2 -6 9 -8',null,'#5b5641',.8+r()*.78)
 }
}
function ripples(c,r){
 const water=c.createLinearGradient(0,333,0,1030)
 for(let [u,col] of [[0,'#e1d2ae'],[.23,'#dbd0ae'],[.52,'#c3bea0'],[.85,'#9ba794'],[1,'#95a596']])water.addColorStop(u,col)
 rect(c,-510,337,2020,744,water)
 for(let i=0;i<1800;i++){
  let x=r()*2010-504,y=329+r()*748
  const l=(3+45*r())*y/680
  path(c,'M'+x+' '+y+'l'+(l*.48)+' -1.3 l'+(l*.7)+' .2',null,i%3===0?'#57685858':'#fff4ca96',.27+r()*.83)
 }
}
export function bank(c){
 const r=rng(8298)
 mountains(c,r);ripples(c,r)
 alpha(c,.38,()=>{
  for(let i=0;i<45;i++){
   let x=-510+i*46,y=323+rough(.6*i,43)*27
   if(i%2===0)shrub(c,x,y,36+r()*34,r,.55)
   house(c,x,y+10,.28+r()*.24,i+108,i%6===0?2:1,!!(i%2))
  }
  for(let j=0;j<4;j++)line(c,-507,333+j*2,1508,334+j*2,'#716850',.95)
 })
 for(let i=0;i<30;i++)wash(c,r()*2000-500,334+r()*19,135,23,'#f1e1bb',.43)
 tower(c)
 for(let s of [0,1])at(c,s?1000:0,0,1,()=>{
  const edge=s?[[290,387],[294,446],[231,473],[182,521],[135,589],[103,677]]:[[295,395],[318,449],[245,489],[237,530],[124,609],[74,673]]
  poly(c,[[-523,333],[170,371],...edge,[-506,734]],'#c9b688','#827552',1.2)
  for(let i=1;i<edge.length;i++){
   const [a,b]=edge[i-1],[m,n]=edge[i]
   poly(c,[[a,b],[m,n],[m,n+14],[a,b+14]],'#a89269','#63543e',1)
   for(let j=0;j<6;j++){
    let xx=a+(m-a)*j/6,yy=b+(n-b)*j/6
    line(c,xx,yy,xx,yy+14,'#6e583e',.75)
    if(j%2===0)line(c,xx,yy-6,xx,yy+15,ink,2.3)
   }
   line(c,a,b+3,m,n+3,'#f5da9f',1.2)
  }
  for(let j=0;j<8;j++){
   const X=s?182:247,Y=s?509:510
   line(c,X-36-j*5,Y+j*8,X+18-j*6,Y+27+j*8,'#665639',.9)
  }
  for(let i=0;i<70;i++)shrub(c,-500+790*r(),377+73*r(),19+r()*42,r,.79)
  for(let i=0;i<8;i++)house(c,-438+i*93+25*s,395+r()*44,.58+r()*.35,26+i+30*s,1+(i%3===1-s),!!(i%2))
  for(let n=0;n<6;n++)house(c,-438+n*125-34*s,452+r()*38,.79+r()*.39,71+n+9*s,1+(n%4===s),s===1,true)
  house(c,239-51*s,435+18*s,.71+.05*s,11+s,1,!s,true)
  for(let j=0;j<5;j++){
   let x=39-j*107+33*s,y=526+j*25+42*s
   house(c,x,y,1.22-j*.07+.06*s,26+3*j+s,j%3===1+s?2:1,!s,true)
  }
  for(let j=0;j<(s?2:3);j++){let x=217-j*72-46*s;willow(c,x,494+j*39+21*s,.69+r()*.42,j+144+s*8,j%2?-1:1)}
  poly(c,[[-500,576],[-79,531],[60,562],[134,635],[186,674],[212,806],[250,886],[-525,1000]],'#ccaf75',ink,1.4)
  for(let j=0;j<3;j++)line(c,-500,573+j*7,73,606+j*7,ink,1.4)
  for(let j=0;j<14;j++)shrub(c,-400+510*r(),581+r()*111,26+r()*70,r,.92)
  house(c,-278+114*s,677-20*s,1.44,41+s,2,!!s,true)
  if(!s)house(c,-88,653,1.21,98+s,1,true,true)
  willow(c,-283+42*s,697+26*s,1.57,231+s*39)
 },s?-1:1)
 for(let i=0;i<30;i++)wash(c,-500+2000*r(),331+r()*180,60+100*r(),30+r()*60,'#f7e6bc',.16)
 silkOn(c,-505,-70,2010,1140,.52)
}
