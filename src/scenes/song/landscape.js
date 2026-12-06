import {rng,sheet,alpha,path,dot,line,oval,withState,TAU,grainPaper,rect,text,Song,Serif} from '../../kit/pen.js'
import {stamp,noise,rough,fracture,through,nib,wash,silkOn,pine,shrub,boulder,black,mist,cream} from '../../kit/ink.js'
import {smooth,clamp,mix} from '../../beat/timeline.js'

const rice='#ecdfbe',cold='#485343',dark='#242a22'
function vellum(c,r){
 rect(c,-500,-70,2000,1140,'#e4d4af')
 const g=c.createLinearGradient(0,-70,0,1050)
 for(let [a,b] of [[0,'#c8b68d'],[.17,'#e2d5b5'],[.42,'#efe4c8'],[.61,'#d5c399'],[.83,'#e7d8b3'],[1,'#b7a47d']])g.addColorStop(a,b)
 rect(c,-500,-70,2000,1140,g)
 for(let i=0;i<145;i++){let x=r()*2000-500,y=r()*1040;wash(c,x,y,35+r()*214,11+r()*88,r()>.53?'#7a5b2a':'#ffefd4',.025+r()*.083,r()-.5)}
 for(let i=0;i<1480;i++){let x=r()*2000-500,y=r()*1000;oval(c,x,y,1.9*r()+.1,.7*r()+.23,'#6e451b30',null,0,r()*3.15)}
 for(let i=0;i<150;i++){let x=-500+2000*r();line(c,x,-50,x+r()-.5,1040,'#5440200b',r()*2+.4)}
}
function far(c,y,w,amp,col,seed,opacity){
 let r=rng(seed),pts=[]
 for(let x=-550;x<=1560;x+=2){
   let d=noise(x/w,seed)*1.1+rough(x/w*2.1,seed+1)*.54+rough(x*.052,seed+2)*.086
   pts.push([x,y-d*amp+22*Math.sin(x*.0071+seed)])
 }
 const p=through(pts);p.lineTo(1560,1060);p.lineTo(-560,1060);p.closePath()
 const g=c.createLinearGradient(0,y-amp*.82,0,y+amp*.84);g.addColorStop(0,col);g.addColorStop(.56,col+'bb');g.addColorStop(1,col+'00')
 alpha(c,opacity,()=>{path(c,p,g);path(c,through(pts),null,col,.85)
 for(let i=0;i<520;i++){let [x,h]=pts[Math.floor(r()*pts.length)];stamp(c,0,i,x,h+14+r()*48,3+r()*29,16+r()*130,r()*.35-.18,.11)}})
}
function summit(c,seq,seed,opacity=1,mode=0){
 const r=rng(seed),pts=fracture(seq,r,.128,2.62)
 let min=Math.min(...pts.map(a=>a[0])),max=Math.max(...pts.map(a=>a[0])),top=Math.min(...pts.map(a=>a[1])),end=Math.max(...pts.map(a=>a[1]))
 const w=max-min,h=end-top
 const p=through(pts);p.lineTo(max,end+66);p.lineTo(min,end+66);p.closePath()
 const shade=mode===1?'#686a50':mode===2?'#707456':'#88836a'
 c.save();c.globalAlpha*=opacity
 const base=c.createLinearGradient(min,top,max,end*.81)
 for(let [t,col] of [[0,'#bfb38a'],[.41,'#a49c79'],[.72,shade],[1,'#414b3b']])base.addColorStop(t,col)
 path(c,p,base)
 c.save();c.clip(p)
 // A continuous ridged wash. Warping the vertical strata keeps the faces of the cliffs distinct.
 const W=Math.ceil(w),H=Math.ceil(h+74)
 const rock=sheet(W,H,1,g=>{
  let img=g.createImageData(W,H),d=img.data
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   let X=i+min,Y=j+top,f=j/h,dx=27*rough(X*.011+seed,Y*.0045)+14*noise(X*.023+12,Y*.014)
   let z=X+dx+Math.sin(f*3.2+seed)*17
   let front=rough(z*.019,Y*.005+seed),crease=noise(z*.073,Y*.012+54)
   let fissure=Math.pow(1-Math.abs(crease),8)
   let v=front*.83+rough(z*.041+8,Y*.015)*.36+.18*rough(X*.21,Y*.12)+.24*(r()-.5)-.35*fissure
   let idx=(j*W+i)*4
   d[idx]=v>0?243:26;d[idx+1]=v>0?225:33;d[idx+2]=v>0?182:21;d[idx+3]=Math.min(170,Math.abs(v)*205)
  }
  g.putImageData(img,0,0)
 })
 c.drawImage(rock,min,top)
 for(let n=0;n<Math.round(w/12);n++){
   let x=min+r()*w,y=top-38+r()*h*.55,len=(.32+r()*.61)*h
   let q=[],slope=(r()-.47)*.24,fringe=3+r()*25
   for(let j=0;j<=21;j++){
    let Y=y+len*j/21,X=x+slope*(Y-y)+noise(n*18+13,Y*.012)*12+rough(x*.031,Y*.04)*4
    q.push([X,Y])
   }
   const sh=new Path2D(through(q))
   for(let [x0,y0] of q.slice().reverse())sh.lineTo(x0+fringe*(.42+r()),y0+.54*fringe)
   alpha(c,.05+r()*.18,()=>path(c,sh,r()<.29?'#e2d5ac':'#222c23'))
   let e=fracture(q,r,.16,2.7)
   alpha(c,.19+r()*.36,()=>nib(c,e,1+r()*3.1,'#101e19',r,.96))
   for(let j=0;j<10;j++){
    let [X,Y]=q[Math.floor(r()*q.length)]
    stamp(c,0,j,X+r()*9,Y,6+r()*20,6+r()*44,slope+r()*.2,.17+r()*.45)
   }
 }
 // Rain-dot cun are clustered around rock fissures rather than scattered uniformly across the paper.
 for(let n=0;n<Math.max(42,w*h/940);n++){
   let x=min+r()*w,y=top+h*r(),dx=noise(x*.016,y*.03)*.19
   let v=noise(.015*x,y*.034)
   for(let j=0;j<34;j++){
     let X=x+(r()-.5)*31,Y=y+(r()-.5)*56,l=1.5+Math.pow(r(),2)*10
     const a=.16+.28*r()
     alpha(c,a,()=>{oval(c,X,Y,.34+r()*.95,l*.43,v>.44&&j%3===0?'#dfd3ac':'#192119',null,0,dx+(r()-.5)*.42)})
   }
 }
 for(let n=0;n<130;n++){
   const [x,y]=pts[Math.floor(r()*pts.length)]
   stamp(c,1,n,x+11*r(),y+5+r()*17,8+r()*65,11+r()*41,r()-.65,.12+r()*.28)
 }
 for(let n=0;n<9;n++)wash(c,min+w*r(),end-25*r(),w*.53,h*(.19+r()*.27),rice,.36)
 c.restore()
 path(c,through(pts),null,'#31382db3',1.2)
 for(let n=0;n<pts.length-7;n+=2+Math.floor(r()*5)){
   let [x,y]=pts[n],q=pts.slice(n,n+6)
   alpha(c,.55+r()*.43,()=>nib(c,q,.77+r()*2.9,'#283222',r,1.1))
   if(y<top+h*.48&&r()<.60){
     let size=4+r()*15
     shrub(c,x,y+1,size,r,.83)
     if(r()>.89)pine(c,x,y,9+r()*17,seed+n,.88,r()*.4-.2)
   }
 }
 c.restore()
}
function clouds(c,y,r,n,strength){
 for(let i=0;i<n;i++){
  let x=r()*2100-530,w=55+r()*309,dy=rough(x*.005,y)*59+r()*55
  wash(c,x,y+dy,w,.083*w+r()*48,'#f0e4c6',strength*(.33+r()*.6),r()*.24-.14)
 }
}
function fall(c){
 const r=rng(1652)
 let p='M688 295 Q697 311 692 333 L695 361 Q692 375 701 403 L700 471 Q708 495 701 535 L681 562 Q689 521 690 493 L687 455 L692 423 Q684 388 686 367 L684 322Z'
 wash(c,694,418,31,151,'#dbd6ba',.31,-.03)
 path(c,p,'#ede4c5')
 for(let n=0;n<41;n++){
  let x=685+r()*15,y=299+r()*200
  path(c,'M'+x+' '+y+' q'+r()*4+' 26 '+(r()*8-2)+' '+(14+r()*58),null,n%4?'#fff6de85':'#67675585',.39+r()*.73)
 }
 stamp(c,0,2,679,344,24,86,-.02,.66)
 for(let a=0;a<40;a++)wash(c,687+r()*43,519+r()*54,8+r()*26,4+r()*12,rice,.31)
}
function ridgeTop(x){return 653-110*Math.exp(-(((x-185)/194)**2))-76*Math.exp(-(((x-864)/163)**2))+24*noise(.014*x,89)+8*noise(.077*x,23)}
function middle(c,r){
 let pts=[]
 for(let x=-515;x<=1520;x+=5)pts.push([x,ridgeTop(x)])
 const p=through(pts);p.lineTo(1540,768);p.lineTo(-540,768);p.closePath()
 let g=c.createLinearGradient(0,547,0,748)
 g.addColorStop(0,'#4e533b');g.addColorStop(.5,'#6f725b');g.addColorStop(1,'#e5daba')
 path(c,p,g)
 for(let n=0;n<395;n++){
   let x=r()*1990-495,y=ridgeTop(x)
   stamp(c,0,n,x,y+56,r()*64+12,80+r()*108,r()*.8-.4,.26)
   if(r()<.66)shrub(c,x,y+2,5+r()*24,r,.92)
   else pine(c,x,y+4,11+r()*41,n+398,.91,r()*.24-.1)
 }
 for(let n=0;n<280;n++){
   let x=r()*1990-495,y=ridgeTop(x)+r()*101
   stamp(c,2,n,x,y,14+r()*54,19+r()*47,r()*.28-.21,.75)
 }
}
export function landscape(c){
 const r=rng(5199001)
 vellum(c,r)
 far(c,354,164,172,'#aaa384',31,.78)
 far(c,417,146,172,'#96977e',7,.81)
 clouds(c,398,r,45,.51)
 // The side walls and distant, strongly foreshortened second range.
 summit(c,[[-548,678],[-472,327],[-401,271],[-339,300],[-300,228],[-226,236],[-158,358],[-122,381],[-117,473],[-53,499],[12,625]],11,.57,2)
 summit(c,[[690,639],[739,342],[769,281],[785,239],[814,253],[835,220],[862,233],[900,367],[933,338],[965,287],[992,345],[1001,386],[1040,426],[1103,649]],36,.60)
 summit(c,[[980,690],[1102,509],[1120,390],[1166,317],[1222,312],[1265,279],[1297,292],[1338,370],[1361,437],[1418,328],[1509,279],[1550,700]],82,.71,1)
 clouds(c,472,r,65,.54)
 summit(c,[[37,617],[102,393],[137,381],[154,331],[174,335],[197,268],[235,251],[271,283],[298,370],[330,422],[394,648]],23,.81)
 summit(c,[[187,603],[277,382],[301,297],[340,262],[358,200],[379,195],[390,141],[433,132],[456,88],[493,83],[504,107],[536,118],[551,90],[592,92],[612,118],[646,126],[665,190],[658,241],[700,284],[721,449],[758,533],[834,644]],9,1,0)
 summit(c,[[192,590],[200,456],[239,443],[269,375],[289,379],[315,316],[380,301],[404,328],[428,374],[433,459],[456,512],[485,620]],16,.74,1)
 fall(c)
 summit(c,[[698,604],[711,433],[734,394],[739,337],[755,309],[772,335],[799,324],[814,379],[854,417],[868,542],[930,601]],413,.93,1)
 clouds(c,497,r,75,.67)
 for(let n=0;n<12;n++)wash(c,-455+189*n,612,224,79,rice,.83)
 middle(c,r)
 clouds(c,628,r,41,.62)
 for(let n=0;n<16;n++)wash(c,-451+132*n,719,198,68,'#eaddbb',.92)
 silkOn(c,-500,-70,2000,1140,.96)
}
