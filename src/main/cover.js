import {fourthBatch} from './scroll3d.js'
import * as sahara from '../scenes/sahara.js'
import * as egypt from '../scenes/egypt.js'
import * as han from '../scenes/han.js'
import * as tang from '../scenes/tang.js'
import * as song from '../scenes/song.js'
import * as river from '../scenes/river.js'
import * as vertical from '../scenes/vertical.js'
import {chapterIds,story,drawScene} from '../beat/final.js'
import {draw} from '../scenes/code/plotter.js'
import {pose} from '../rig/pose.js'
import {alpha,grainPaper,sheet,rect,line,text,withState,setPlate,Song,Serif,TAU} from '../kit/pen.js'
import pencil from '../kit/plates/pencil.png'

const all={sahara,egypt,han,tang,song,river,vertical,...fourthBatch}
const scenes=Object.keys(all).sort((a,b)=>chapterIds[a]-chapterIds[b]).map(id=>all[id])
const shots=[3.2,3,3.1,3.16,2.05,3.4,3,3,3.1,3.2,3.16,3.2,3.2,3.08,2.69,2.8,3.14,3.6,3.1,3.62]
const plates=[]
window.ready=(async()=>{
 await Promise.all([setPlate(pencil),document.fonts.ready,...scenes.map(s=>s.init?.())])
 for(const [i,art] of scenes.entries()){
  const s=story(i,shots[i]);s.title=0
  plates.push(sheet(2000,1000,1,c=>{
   c.translate(500,0)
   drawScene(c,art,s,'paint')
   if([13,14].includes(i))drawScene(c,art,s,'actor')
   if([2,5,12,16,18].includes(i))drawScene(c,art,s,'overlay')
  }))
 }
})()
function proof(){
 return sheet(1760,1220,1,c=>{
  rect(c,0,0,1760,1220,'#191818')
  for(let i=0;i<20;i++){
   const x=i%4*440,y=Math.floor(i/4)*244
   c.drawImage(plates[i],x,y,440,220)
   for(let n=0;n<10;n++){
    const a=x+44*n;line(c,a,y,a,y+220,'#00ebff55',1)
    text(c,String(n*200-500),a+1,y+236,10,'Menlo','#b8babb')
   }
   text(c,String(i+1),x+2,y+26,21,'Menlo','#ff8822','left','bold')
  }
 })
}
const areas=[ // central detail, top, height and relative spine width
 [-35,210,735,1.72],[4,96,885,1.55],[-215,24,946,1.02],[-162,52,944,.85],[478,6,930,1.65],[964,24,935,.94],[-196,90,865,.90],[-196,64,930,.79],[-9,23,936,.56],[-184,15,930,.8],
 [-91,200,780,1.05],[480,26,871,2.0],[1044,0,998,1.28],[-206,58,900,.77],[274,162,716,1.15],[1153,71,912,1.01],[18,72,920,.64],[906,37,939,1.49],[737,0,989,.61],[-119,207,660,1.05]
]
function strips(c,W,H){
 const slope=.148,border=W*.348
 const total=areas.reduce((a,q)=>a+q[3],0),pitch=(W-border)/total
 let x=border
 const at=(x,y)=>x+(H*.5-y)*slope*(1-((x-border)/(W-border))**4)
 for(const [i,[sx,sy,span,u]] of areas.entries()){
  const x1=x+pitch*u,mid=(x1+x)/2,k=H/span
  withState(c,()=>{
   c.beginPath();c.moveTo(at(x,0)-.8,-1);c.lineTo(at(x1,0)+1,-1);c.lineTo(at(x1,H)+1,H+1);c.lineTo(at(x,H)-1,H+1);c.closePath();c.clip()
   rect(c,0,0,W,H,'#0e1b22')
   c.transform(1,0,-slope*(1-((mid-border)/(W-border))**4),1,at(mid,0)-mid,0)
   c.drawImage(plates[i],mid-(500+sx)*k,-sy*k,2000*k,1000*k)
   const foil=c.createLinearGradient(x,0,x1,0)
   foil.addColorStop(0,'#00000055');foil.addColorStop(.1,'#28110822');foil.addColorStop(.23,'#260c0000');foil.addColorStop(.8,'#28110800');foil.addColorStop(1,'#15110052')
   rect(c,x,0,x1-x,H,foil)
  })
  line(c,at(x,0),0,at(x,H),H,'#110f12af',4)
  line(c,at(x,0)+2,0,at(x,H)+2,H,'#f4deacaa',1.7)
  x=x1
 }
 const fade=c.createLinearGradient(0,0,0,H)
 for(const [q,f] of [[0,'#10111a0a'],[.25,'#11202a23'],[.54,'#08131f4a'],[.9,'#07111f7c'],[1,'#070d1bcf']])fade.addColorStop(q,f)
 rect(c,0,0,W,H,fade)
 line(c,at(border,0),0,at(border,H),H,'#150c0baf',14)
 line(c,at(border,0)-1,0,at(border,H)-1,H,'#ffe7a7',4.5)
 line(c,at(border,0)-12,0,at(border,H)-12,H,'#c59556',1.7)
}
const gold='#f1c783',bone='#fff2cf'
function titling(c,W,H){
 const s=W===1920?1:.765,ox=W*.039,oy=W===1920?0:95
 withState(c,()=>{
  c.translate(ox,oy);c.scale(s,s)
  const size=254
  const drawLine=(str,x,y)=>{
    c.save();c.shadowColor='#050813ab';c.shadowBlur=11;c.shadowOffsetY=9
    c.font='900 '+size+'px '+Song;c.fillStyle=bone;c.strokeStyle=bone;c.lineWidth=3.5
    c.letterSpacing='-11px';c.strokeText(str,x,y);c.fillText(str,x,y);c.restore()
  }
  line(c,8,121,83,121,gold,2)
  text(c,'THE PELICAN TEST',102,132,31,Serif,gold,'left','600',5.2)
  drawLine('鹈鹕',-9,394);drawLine('测试',-8,646)
  withState(c,()=>{
   c.translate(526,547);c.rotate(.031)
   rect(c,-30,-56,60,112,'#bc4125')
   c.strokeStyle='#ffdfb3';c.lineWidth=1.6;c.strokeRect(-26,-52,52,104)
   text(c,'廿',0,-8,43,Song,'#ffefd1','center','900')
   text(c,'幕',0,38,43,Song,'#ffefd1','center','900')
  })
  line(c,7,713,462,713,'#e4b673aa',1.6)
  text(c,'6000',-1,857,159,'Baskerville,Georgia,serif',gold,'left','700',-4)
  text(c,'年',327,847,102,Song,gold,'left','900')
  line(c,5,885,425,885,'#e4b673aa',1.6)
 })
}
function bird(c,W,H){
 const poseNow=pose(2.09,2.01),k=W===1920?1.694:1.483
 const cx=W*.641,bottom=W===1920?951:936
 const figure=sheet(630,568,2.3,g=>{g.translate(291,525);draw(g,poseNow,6)})
 const matte=sheet(630,568,2.3,g=>{
  g.drawImage(figure,0,0,630,568);g.globalCompositeOperation='source-in'
  rect(g,0,0,630,568,'#ffeabb')
 })
 withState(c,()=>{
  c.translate(cx,bottom);c.scale(k,k)
  const shadow=c.createRadialGradient(14,3,0,14,3,308);shadow.addColorStop(0,'#00091efe');shadow.addColorStop(1,'#00102800')
  withState(c,()=>{c.scale(1,.09);rect(c,-297,-357,630,718,shadow)})
  for(const [dx,dy,blur] of [[3,9,20],[0,0,9]])withState(c,()=>{
    c.shadowColor='#050713';c.shadowBlur=blur;c.shadowOffsetX=dx;c.shadowOffsetY=dy;c.drawImage(figure,-291,-525,630,568)
  })
  for(const [top,h,stroke] of [[-526,319,2.35],[-207,260,.63]]){
   withState(c,()=>{
    c.beginPath();c.rect(-310,top,680,h);c.clip()
    for(let j=0;j<12;j++){let a=TAU*j/12;c.drawImage(matte,-291+Math.cos(a)*stroke,-525+Math.sin(a)*stroke,630,568)}
   })
  }
  c.drawImage(figure,-291,-525,630,568)
 })
}
function cover(W,H){
 return sheet(W,H,1,c=>{
  c.imageSmoothingQuality='high'
  const g=c.createRadialGradient(280,330,25,310,350,890)
  g.addColorStop(0,'#25343c');g.addColorStop(.6,'#0c1b26');g.addColorStop(1,'#080e17')
  rect(c,0,0,W,H,g);grainPaper(c,W,H,2.8)
  strips(c,W,H)
  titling(c,W,H)
  bird(c,W,H)
 })
}
window.poster=(w,h)=>{
 const artwork=cover(w,h),small=sheet(360,360*h/w,1,c=>{c.imageSmoothingQuality='high';c.drawImage(artwork,0,0,360,360*h/w)})
 return {cover:artwork.toDataURL('image/jpeg',.953),small:small.toDataURL('image/jpeg',.936),proof:proof().toDataURL('image/jpeg',.92)}
}
