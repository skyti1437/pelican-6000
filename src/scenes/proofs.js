import {paper,Song,Serif,Sans,line,dot,path,alpha,rect,withState,rng,grainPaper,sheet,rule,text,TAU,hatch,oval,pencil} from '../kit/pen.js'
import {panels} from './index.js'
import {GROUND} from '../beat/timeline.js'

function foliage(c,x,y,s,col){
 withState(c,()=>{c.translate(x,y);c.scale(s,s)
 path(c,'M-6 0 Q10 -79 -3 -197 Q21 -107 6 0Z',col)
 for(let n=0;n<8;n++)withState(c,()=>{
 c.translate(-1,-190);c.rotate((n/7-.5)*4.23)
 path(c,'M0 0 Q-7 -69 71 -91 Q42 -69 38 -45 L32 -50 L22 -31 L20 -40 Q9 -26 0 0Z',col)
 })})
}
function grass(c,x,y,s,k,rd){
 for(let i=0;i<18;i++){let a=rd()*1.8-1,h=(20+rd()*65)*s
 path(c,'M'+x+' '+y+' q'+(a*h*.34)+' '+(-h*.85)+' '+(h*a)+' '+(-h*.89),null,k,1.8*s)
 }
}
function emblem(c,p){
 // Only a small cut-paper index mark on each colour block. In stage II these are replaced by full scenes.
 const col=p.tone, kind=p.motif,r=rng(733+p.i)
 const light=(d,a=.3)=>alpha(c,a,()=>path(c,d,col))
 const ln=(d,w=2,a=.46)=>alpha(c,a,()=>path(c,d,null,col,w))
 const disc=(x,y,rad,a=.55)=>alpha(c,a,()=>dot(c,x,y,rad,col))
 const cuts=(f,a=.36)=>alpha(c,a,f)
 const wave=(y,k,amp,s,x0=0,x1=1000)=>{let d='M'+x0+' '+y;for(let x=x0;x<=x1;x+=5)d+=' L'+x+' '+(y+amp*Math.sin(x*k+s));return d}
 const sprig=(x,y,scale)=>cuts(()=>grass(c,x,y,scale,col,r),.62)
 const mon=(d,x,y,scale)=>withState(c,()=>{c.translate(x,y);c.scale(scale,scale);path(c,d,col)})
 switch(kind){
 case 'dune':
  disc(794,414,114,.76)
  light('M0 540 Q175 457 362 585 C667 744 703 461 1000 490 V820 H0Z',.31)
  cuts(()=>{path(c,'M0 629 Q236 606 436 730 Q689 804 1000 626 V806 H0Z',p.accent)},.18)
  for(let n=0;n<6;n++)ln('M-10 '+(626+9*n)+' Q182 '+(633+5*n)+' 366 '+(723+6*n),1.6,.6)
  sprig(102,804,1.2);sprig(939,804,.86);break
 case 'egypt':
  disc(170,405,78,.62)
  light('M-100 740 L157 447 L399 739ZM597 740 L819 526 L1074 740Z',.48)
  light('M-55 735 L157 447 L107 735ZM598 740 L819 526 L783 740Z',.53)
  cuts(()=>{foliage(c,922,799,.8,col);foliage(c,857,799,.55,col)},.84);break
 case 'stone':
  for(let i=0;i<6;i++)for(let j=0;j<2;j++)cuts(()=>{let x=i*181;mon('M0 0 l70 -19 30 -39 26 30 39 9 5 12 -44 -7 -12 -17 -15 24 -58 9Z',x,420+j*303,.93)},.18)
  cuts(()=>{for(let x of [85,876]){rect(c,x,500,39,284,col);rect(c,x-14,480,68,23,col);rect(c,x-29,458,97,16,col)}},.31);break
 case 'wind':
  for(let n=0;n<12;n++)ln('M-10 '+(386+n*9)+' C205 '+(335+n*3)+' 101 '+(654+n*9)+' 467 '+(574+n*3)+' S825 '+(328+n*9)+' 1040 '+(397+n*12),n%3?1.5:3,.4)
  for(let n=0;n<5;n++)ln('M-40 '+(666+n*7)+' Q240 '+(800+n*3)+' 430 734 T1050 '+(651+n*3),1.8);break
 case 'ranges':
  light('M-14 693 Q44 344 153 405 L224 330 L230 369 L250 341 Q293 384 290 469 L369 438 L542 618 L631 547 L753 586 L835 471 L868 504 L919 377 L1015 461 V812 H-14Z',.34)
  light('M0 515 Q89 510 180 624 Q381 512 458 670 Q627 730 700 609 Q825 589 1000 542 V806 H0Z',.33)
  for(let y of [541,571,710])cuts(()=>oval(c,440,y,410,11,p.paper),.37)
  sprig(145,802,.68);break
 case 'river':
  for(let n=0;n<5;n++)ln('M-100 '+(784+n*14)+' Q449 '+(245+n*15)+' 1100 '+(784+n*14),6,.42)
  for(let x=20;x<1000;x+=44){let y=512+.000745*(x-482)**2;cuts(()=>line(c,x,y,x,y-37,col,3))}
  light('M50 780 L189 780 L154 799 L70 799 Z M126 636 L127 773 L33 757Z',.8);break
 case 'steps':
  for(let j=0;j<2;j++)for(let a=0;a<8;a++)cuts(()=>{rect(c,(j?860:112)-32-a*25,484+a*40,65+50*a,37,col)},.4)
  for(let j=0;j<2;j++)for(let a=0;a<3;a++)disc((j?861:112)-25+a*25,452,8,.7);break
 case 'palace':
  for(let x of [142,858])cuts(()=>{mon('M-95 0 V-172 H95 V0Z M-112 -183 Q-116 -236 -47 -268 Q-5 -288 0 -337 Q7 -286 47 -270 Q116 -241 112 -183Z',x,790,1)
    for(let k=-1;k<2;k++)withState(c,()=>{c.translate(x+k*57,790);path(c,'M-18 0 V-109 Q-18 -121 0 -137 Q18 -121 18 -109 V0Z',p.paper)})},.39);break
 case 'reed':
  for(let i=0;i<11;i++){let x=22+r()*172,h=110+285*r(),lean=r()*90-35;ln('M'+x+' 808 q7 -100 '+lean+' '+-h,1.3,.76)
    cuts(()=>oval(c,x+lean,808-h,6,33,col,null,1,lean/125),.72)}
  for(let i=0;i<5;i++)cuts(()=>oval(c,803+r()*126,697+r()*66,35+r()*36,4,col),.56);break
 case 'shadow':
  for(let x of [110,890]){cuts(()=>mon('M0 0 Q-119 -109 -78 -210 Q-21 -305 0 -403 Q19 -331 78 -208 Q107 -112 0 0Z',x,775,1),.5)
   cuts(()=>{line(c,x,802,x,465,p.paper,3);for(let i=0;i<7;i++){let y=703-i*32;line(c,x,y,x-41,y-51,p.paper,3.6);line(c,x,y,x+41,y-51,p.paper,3.6)}},.65)}break
 case 'fuji':
  disc(175,427,81,.9)
  cuts(()=>path(c,'M155 769 Q536 669 731 387 L792 392 Q897 558 1100 652 V812 H155Z',p.ink),.27)
  light('M610 537 L731 387 L792 392 L888 523 L808 475 L803 522 L753 454 L735 489 L732 462Z',.9)
  for(let i=0;i<6;i++)ln(wave(714+i*14,.016,13,i*.72),3);break
 case 'spiral':
  for(let [x,y,sz] of [[176,468,176],[890,575,250],[703,317,74]]){for(let k=0;k<6;k++){
    const d=new Path2D();for(let a=.04;a<=2.55*TAU;a+=.08){const rr=sz*a/(2.55*TAU)+k*5;d.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.72)}
    cuts(()=>path(c,d,null,k%4===0?p.accent:col,2+(k%3)),.57)}
    cuts(()=>dot(c,x,y,sz/8,p.accent),.84)}break
 case 'fjord':
  for(let n=0;n<22;n++)ln(wave(349+n*18,.009+n*.0001,34+2*n,n*.16),n%4?4:9,.62)
  light('M0 813 V389 L365 808Z',.49);break
 case 'stairs':
  cuts(()=>{for(let i=0;i<11;i++){rect(c,1020-i*67,281+i*49,76,551-i*49,col)}},.39)
  cuts(()=>{path(c,'M35 771 V473 Q35 392 105 365 Q175 390 175 473 V771Z',col);line(c,105,380,105,765,p.paper,9);line(c,38,511,174,511,p.paper,9)},.28);break
 case 'sine':
  for(let i=0;i<13;i++){cuts(()=>line(c,50+i*75,321,50+i*75,762,col,1.5),.27);if(i<7)cuts(()=>line(c,51,319+i*74,950,319+i*74,col,1.5),.23)}
  for(let j=0;j<3;j++){const d=new Path2D();for(let i=0;i<680;i++){let a=i/679*TAU;d.lineTo(500+441*Math.sin(3*a+j*.018),545+186*Math.cos(2*a))}cuts(()=>path(c,d,null,col,3.1),.45)}break
 case 'pixel':
  cuts(()=>{for(let n=0;n<20;n++){const h=(1+Math.floor(r()*7))*35;rect(c,n*52,805-h,50,h,col)}
  for(let x of [147,817]){rect(c,x-45,456,121,27,col);rect(c,x-19,429,67,28,col);rect(c,x+13,408,34,36,col)}},.49);break
 case 'chat':
  for(let n=0;n<6;n++){let x=n%2?770:61,y=392+Math.floor(n/2)*130;cuts(()=>{rect(c,x,y,169,79,col);path(c,'M'+(x+22)+' '+(y+75)+' v24 l25 -24Z',col)},.46)
   for(let i=0;i<3;i++)cuts(()=>dot(c,x+55+i*28,y+40,6,p.paper),.87)}break
 case 'palm':
  for(let x of [110,870])cuts(()=>foliage(c,x,807,x===110?1.39:1.03,col),.74)
  for(let n=0;n<8;n++)ln('M0 '+(633+n*n*3.2)+' H1000',1.8,.55)
  for(let n=0;n<22;n++)ln('M'+(n*50)+' 631 L'+(500+(n*50-500)*2.1)+' 808',1.75,.42);break
 case 'tall':
  for(let i=0;i<3;i++)cuts(()=>{c.beginPath();c.roundRect(44+19*i,326+14*i,912-38*i,432-28*i,76-11*i);c.lineWidth=4;c.strokeStyle=col;c.stroke()},.28)
  for(let x of [165,838])cuts(()=>mon('M0 45 Q-77 0 -50 -29 Q-22 -53 0 -22 Q24 -53 50 -29 Q75 -1 0 45Z',x,545,.82),.62);break
 case 'code':
  for(let x of [148,852]){const s=x>500?-1:1;ln('M'+(x+s*54)+' 424 L'+(x-s*43)+' 542 L'+(x+s*54)+' 660',18,.55)}
  for(let i=0;i<16;i++){let y=365+i*24;cuts(()=>{rect(c,255+Math.floor(r()*4)*24,y,64+Math.floor(r()*5)*23,9,col);rect(c,512,y,60+r()*165,9,col)},.26)}
 }
}
function base(c,p){
 rect(c,0,0,1000,1000,p.paper)
 withState(c,()=>{c.beginPath();c.rect(0,0,1000,GROUND);c.clip();emblem(c,p)})
 grainPaper(c,1000,1000,1.1)
 // Road, level across every folio. The open binding around the baseline leaves room for the tyres.
 alpha(c,.11,()=>rect(c,0,GROUND+1,1000,53,p.ink))
 line(c,0,GROUND,1000,GROUND,p.ink,3.3)
 alpha(c,.66,()=>line(c,0,GROUND+54,1000,GROUND+54,p.ink,1.2))
 const r=rng(837+p.i)
 for(let i=0;i<104;i++){let x=20+960*r(),y=813+r()*38;alpha(c,r()*.32,()=>line(c,x,y,x+2+r()*17,y,p.ink,.6+r()*1.5))}
 for(let i=0;i<10;i++)alpha(c,.65,()=>line(c,35+100*i,831,65+100*i,831,p.ink,2.35))
 for(let x of [0,1000]){
  const d=x===0?1:-1
  for(let [y,h] of [[0,GROUND-7],[GROUND+61,135]]){
   rect(c,x,y,d*7.6,h,paper);rect(c,x+9*d,y,d*2,h,p.ink);rect(c,x+15*d,y,d*.92,h,p.ink)
  }
 }
 alpha(c,.65,()=>{for(let x of [54,946]){line(c,x-8,61,x+8,61,p.ink,1);line(c,x,53,x,69,p.ink,1);dot(c,x,61,2,p.ink)}})
 for(let j=0;j<2;j++){
  const x=j?911:89
  alpha(c,.79,()=>{line(c,x-21,917,x+21,917,p.ink,1);dot(c,x,917,3.1,p.ink)})
 }
 alpha(c,.58,()=>{line(c,128,917,412,917,p.ink,1);line(c,588,917,872,917,p.ink,1)})
 text(c,p.number+'  /  20',500,927,26,Serif,p.ink,'center','normal',3.25)
}
const layers=new Map()
function take(k,w,h,s,paint){
 if(!layers.has(k))layers.set(k,sheet(w,h,s,paint))
 return layers.get(k)
}
export function getProof(i){return take('paper'+i,1000,1000,1.17,c=>base(c,panels[i]))}
export function getLabel(i){return take('name'+i,920,292,1.32,c=>{
 const p=panels[i]
 text(c,p.era,460,88,26,Song,p.accent,'center','600',3,540)
 text(c,p.name,460,170,65,Song,p.ink,'center','700',4.2,765)
 text(c,p.en,460,216,33,Serif,p.ink,'center','italic',1.1)
 rule(c,460,253,129,p.accent)
})}
export function drawPanel(c,i,opacity=1){
 c.drawImage(getProof(i),0,0,1000,1000)
 alpha(c,opacity,()=>c.drawImage(getLabel(i),40,0,920,292))
}
