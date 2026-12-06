import {line,dot,oval,path,rect,rng,alpha,sheet,text,Song,Serif,TAU} from '../../kit/pen.js'
import {noise} from '../../kit/ink.js'
import {smooth,clamp} from '../../beat/timeline.js'
import {place,draw,etch,punch,carve,seq,scallops,boss,flower,leaf,cut,ebony,ink,ox,clay,red,green,teal,brass,gold,shine} from './leather.js'
let cotton
function canvas(c){
 const w=2000,h=1020,r=rng(84)
 const cloth=c.createImageData(w,h),d=cloth.data
 const stops=[[0,255,244,180],[.35,255,220,132],[.62,238,164,70],[.85,174,84,36],[1.1,76,22,15],[1.8,30,12,11]]
 const yarn=Array.from({length:w},()=>r()*12-6),weft=Array.from({length:h},()=>r()*11-5)
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
  const p=noise(x/126,y/110),q=noise(x/21,y/29)
  const v=Math.hypot((x-1000)/1032,(y-538)/730)+p*.04+q*.009
  let n=1;while(v>stops[n][0]&&n<stops.length-1)n++
  let a=stops[n-1],b=stops[n],t=(v-a[0])/(b[0]-a[0])
  const slub=(yarn[x]+weft[y])*.68+(r()+r()-1)*12+Math.cos(x*1.91)*2+Math.sin(y*2.36)*2.5+p*3+q*4
  d[i]=a[1]*(1-t)+b[1]*t+slub;d[i+1]=a[2]*(1-t)+b[2]*t+slub;d[i+2]=a[3]*(1-t)+b[3]*t+slub*.8;d[i+3]=255
 }
 c.putImageData(cloth,0,0)
 c.translate(500,10)
 // Faintly visible contours of the lower, distant stage.
 for(let j=0;j<3;j++){
  const p=new Path2D();p.moveTo(-500,820)
  for(let x=-500;x<=1501;x+=4){
   const y=679+j*47+noise(x*.0059,j*37+8)*49+noise(x*.021,j*73+2)*12-130*Math.pow((x-500)/900,2)
   p.lineTo(x,y)
  }
  p.lineTo(1500,820);p.closePath()
  path(c,p,['#b5682921','#82411822','#61221029'][j])
 }
 for(let k of [-1,1])place(c,500,805,1,g=>{
   g.scale(k,1)
   for(let [x,z,h] of [[338,.58,91],[438,.58,82],[578,.83,123]]){
    place(g,x,-h,z,l=>{
      const col='#6e32173b'
      rect(l,-49,30,98,170,col)
      for(let j=0;j<4;j++){
       let w=39+15*j,y=-118+42*j
       path(l,'M'+(-w)+' '+y+' Q-14 '+y+' 0 '+(y-47)+' Q18 '+y+' '+w+' '+y+' L'+(w+6)+' '+(y+9)+' H'+(-w-7)+'Z',col)
       rect(l,-w*.53,y,w*1.06,28,col)
      }
    })
   }
   for(let i=0;i<14;i++){
    const x=201+r()*491,y=-22-r()*80
    place(g,x,y,.21+r()*.39,q=>palm(q,r),0)
   }
 },0)
 // Foreground silhouettes above the upper batten.
 for(const side of [-1,1])place(c,500,0,1,g=>{
   g.scale(side,1)
   for(let j=0;j<4;j++)place(g,521+j*99,384+j*30,1.12+r()*.5,q=>palm(q,r,true),-.12+j*.1)
   for(let n=0;n<45;n++){
    const x=420+r()*493,y=r()*186
    place(g,x,y,.7+r()*.91,q=>{
      path(q,'M0 0 Q8 42 -22 56 Q-8 21 0 0Z',r()>.5?'#34130f70':'#59241477')
    },r()*.74-.64)
   }
 })
 for(let x=-500;x<1500;x+=88){
  const y=64+8*Math.cos(x*.017)
  place(c,x,y,1,g=>{
    draw(g,'M-48 -87 H49 V-3 Q17 1 0 30 Q-18 -1 -49 -4Z',ink,4,ebony)
    etch(g,'M-45 -17 Q-12 -12 0 17 Q14 -14 45 -17 M-45 -22 H45',brass,2.8)
    for(let i=-3;i<=3;i++)dot(g,9*i,-15+.85*Math.abs(i),2,gold)
    flower(g,0,-23,.58,6,clay)
    dot(g,0,28,3,brass)
    if(Math.abs(x-500)>275){
     const h=21+30*r()
     line(g,0,28,0,28+h,ink,2.2)
     for(let j=0;j<5;j++)dot(g,0,31+8*j,2.7,j%2?ox:brass)
     place(g,0,28+h,.56,q=>{
      draw(q,'M0 0 Q-22 29 -18 45 Q0 66 18 45 Q21 22 0 0Z',ox,3.7)
      etch(q,'M0 10 L-9 33 Q0 49 9 33Z',gold,3.5)
      for(let j=-2;j<=2;j++)line(q,j*4,50,j*5,72-Math.abs(j)*5,ink,2.8)
     })
    }
  })
 }
 rect(c,-500,805,2000,212,ebony)
 rect(c,-500,809,2000,34,ox)
 for(const [y,w,col] of [[804,5,ebony],[808,1.5,shine],[812,2.5,brass],[841,2.3,brass],[846,2,clay],[893,3,brass],[900,1.2,clay]])line(c,-500,y,1500,y,col,w)
 for(let x=-500;x<1501;x+=44){
  place(c,x,826,1,g=>{
   path(g,'M-19 0 L0 -9 L19 0 L0 9Z',brass)
   path(g,'M-11 0 L0 -5 L11 0 L0 5Z',ink)
   dot(g,0,0,2.4,gold)
   draw(g,'M-22 41 Q-11 23 0 43 Q12 23 22 41 Q12 62 0 44 Q-12 61 -22 41Z',ox,1.7,brass)
   dot(g,0,43,3,red)
  })
 }
 const low=c.createLinearGradient(0,833,0,1000);low.addColorStop(0,'#2b0e0800');low.addColorStop(1,'#150905dd')
 rect(c,-500,830,2000,185,low)
}
function palm(c,r,high=false){
 const color=high?'#4014116b':'#7c331444'
 path(c,high?'M-19 410 Q10 25 0 -195 Q29 -95 27 410Z':'M-9 150 Q23 -90 0 -195 Q34 -95 22 150Z',color)
 for(let j=0;j<10;j++){
   const a=(j-4.5)*.34,k=.68+r()*.53
   place(c,0,-190,k,g=>{
    let p=new Path2D();p.moveTo(0,0)
    for(let i=0;i<17;i++){
     const u=i/16,v=-190*u
     p.lineTo(23*Math.sin(u*3.14),v);p.lineTo(6-.9*i/2,v+8)
    }
    for(let i=16;i>=0;i--){
     let u=i/16,v=-190*u
     p.lineTo(-17*Math.sin(u*3.14),v);p.lineTo(-7,v+7)
    }
    p.closePath();path(g,p,color)
   },a)
 }
}
function mountain(c){
 // A pointed kayon, with a tree branching into recurved leaf and bird forms.
 const silhouette='M0 -655 Q18 -559 59 -480 C116 -367 172 -295 172 -202 Q172 -98 118 -48 Q83 -23 8 -6 L0 4 L-8 -6 Q-88 -25 -123 -53 Q-205 -153 -150 -309 C-126 -389 -25 -515 0 -655Z'
 draw(c,silhouette,ink,6.4,ebony)
 for(const side of [-1,1])place(c,0,0,1,g=>{
  g.scale(side,1)
  etch(g,'M0 -628 C33 -446 176 -330 159 -198 Q145 -55 0 -21',gold,3.2)
  etch(g,'M0 -602 C41 -423 153 -338 148 -203 Q130 -62 0 -33',brass,2.4)
  for(let j=0;j<24;j++){
    let t=j/23,x=13+139*Math.sin(t*1.34)**1.32,y=-536+337*t
    punch(g,h=>dot(h,x,y,j%3?2.2:3.3,ebony))
  }
  carve(g,'M15 -497 Q43 -434 48 -398 Q23 -409 15 -455Z M11 -374 Q43 -394 71 -374 Q50 -375 12 -349Z M23 -331 Q71 -366 91 -338 Q63 -342 23 -309Z M20 -272 Q95 -322 113 -287 Q57 -291 17 -247Z M18 -197 Q99 -254 134 -225 Q63 -215 20 -174Z M10 -133 Q95 -175 128 -134 Q74 -146 9 -106Z',1.7)
  for(const [x,y,k,a] of [[32,-389,.72,-.12],[82,-328,.86,-.37],[95,-240,1,.38],[50,-229,.9,.74],[110,-166,1,.11],[72,-152,.86,-.54],[47,-93,.7,-.19]]){
   leaf(g,x,y,k,a,green)
   flower(g,x,y,k*.79,7,clay)
  }
  // Paired feathers curl toward the base.
  carve(g,'M21 -61 C57 -94 97 -52 120 -108 Q89 -73 51 -104 Q75 -88 109 -114 Q123 -132 133 -129 Q143 -92 108 -74 Q78 -50 21 -61Z',1.65)
  etch(g,'M8 -480 L9 -243 Q35 -288 71 -277 M0 -394 Q30 -357 54 -381 M2 -201 Q27 -230 57 -235 M0 -83 Q62 -53 89 -91',brass,4.5)
 })
 draw(c,'M0 -579 Q16 -539 12 -407 L15 -170 Q7 -82 24 -44 L-24 -44 Q-9 -78 -15 -186 L-12 -406Z',ox,2.1,brass)
 for(let j=0;j<15;j++){
  let y=-480+j*28
  carve(c,'M0 '+y+' l6 12 -6 10 -6 -10Z',.9)
 }
 for(let y of [-435,-328,-216,-91])flower(c,0,y,1.04,8,red)
}
function cartouche(c){
 // A single cut in the hanging leather header, translucent title set into it.
 const sign='M-274 17 Q-195 -70 0 -67 Q195 -70 274 17 L243 16 L208 50 H-208 L-243 16Z'
 draw(c,sign,ink,5)
 etch(c,'M-248 12 Q-166 -59 0 -56 Q167 -59 248 12 L205 42 H-205Z',brass,2.8)
 for(const side of [-1,1])place(c,0,0,1,g=>{
  g.scale(side,1)
  for(let j=0;j<6;j++)leaf(g,216+j*14,16-j*5,.55+j*.116,.73+j*.126,j%2?ox:green)
  flower(g,213,5,1.26,8,clay)
  for(let j=0;j<8;j++){let x=23+j*22; punch(g,h=>dot(h,x,-51+x*x*.00062,2.05,ink))}
 })
 punch(c,g=>text(g,'爪哇皮影戏',0,28,57,Song,ink,'center','700',5.1,365))
 text(c,'Wayang Kulit',-79,94,33,Serif,'#4c2313','center','italic',.72)
 text(c,'约 1800 年',99,92,24,Song,'#4c2313','center','600',1)
 path(c,'M26 83 L32 77 L38 83 L32 89Z',ox)
}
function hold(c){
 cut(c,'wall',[-205,-667,411,684],mountain,1.27)
 cut(c,'top',[-380,-95,763,207],cartouche,1.65)
}
export function stageInit(){
 if(cotton)return
 cotton=sheet(2000,1020,1,canvas)
 hold(sheet(2,2,1,()=>{}).getContext('2d'))
}
export function stage(c,s){
 c.drawImage(cotton,-500,-10)
 const t=s.u,flame=Math.sin(5.1*t)+.55*Math.sin(13.41*t+2)+.38*Math.cos(21*t)
 const x=501+11*Math.sin(t)+5*flame,y=492+6*flame
 const g=c.createRadialGradient(x,y,8,x,y,576+6*flame)
 g.addColorStop(0,'#fffec7');g.addColorStop(.65,'#ffdd77ac');g.addColorStop(1,'#ffd65d00')
 alpha(c,.33+.028*flame,()=>rect(c,-500,53,2000,750,g))
 for(let j of [-1,1]){
  const x=500+j*728
  place(c,x,804,1,g=>{
   g.globalAlpha=.86
   cut(g,'wall',[-205,-667,411,684],mountain,1.27)
  },j*.045)
 }
 alpha(c,s.title,()=>place(c,500,110,1,g=>cut(g,'top',[-380,-95,763,207],cartouche,1.65)))
}
