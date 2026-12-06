import {alpha,rect,line,text,Sans,path,dot} from '../../kit/pen.js'
import {soft,clamp,mix} from '../../beat/timeline.js'
import {attributes} from './model.js'
import {source,excerpt} from './plotter.js'
const mono='Menlo, "SFMono-Regular", Consolas, monospace'
const aqua='#80ede1',snow='#eef6f6',sand='#ffcc85',muted='#86a1b5',dim='#576d85',divider='#294055'
const icon=(c,x,y)=>{
 c.save();c.translate(x,y)
 path(c,'M-13 -12L-25 0L-13 12M13 -12L25 0L13 12M5 -18L-5 18',null,aqua,4)
 c.restore()
}
function header(c,x,y){
 icon(c,x+29,y-12)
 text(c,'代码美学',x+81,y+2,39,Sans,snow,'left',650,2)
 text(c,'Code Aesthetics',x+279,y,26,Sans,'#bfd7e0','left',550,.4)
 text(c,'2020 年代',x+519,y,21,Sans,sand,'left',550,.5)
}
function marks(c,x,y,w,h,level){
 alpha(c,level,()=>{
  for(let dx of [0,w])for(let dy of [0,h]){
   let a=x+dx,b=y+dy,hx=dx?-1:1,hy=dy?-1:1
   line(c,a+22*hx,b,a,b,'#618f9d',1.8);line(c,a,b,a,b+22*hy,'#618f9d',1.8)
  }
 })
}
function codeRows(r){
 const a=attributes(r),rows=['<path','  id="'+a.id+'"']
 let current='  d="',tokens=r.d.match(/[MLACQHVZmlacqhvz]|-?[0-9]+(?:\.[0-9]+)?/g)||[]
 for(let t of tokens){
  if(current.length+t.length>36){rows.push(current);current='     '}
  current+=(current.endsWith('"')||current.endsWith(' ')?'':' ')+t
 }
 rows.push(current+'"')
 for(const [k,v] of Object.entries(a)){
  if(k==='id'||k==='d')continue
  if(k==='transform'){
   rows.push('  transform="matrix(')
   for(let i=0;i<6;i+=3)rows.push('    '+r.m.slice(i,i+3).join(' ')+(i===3?')"':''))
  }else rows.push('  '+k+'="'+v+'"')
 }
 rows.push('/>')
 return rows
}
function syntax(c,s,x,y){
 const tokens=s.match(/<\/?[a-z]+|[a-z]+(?:-[a-z]+)*=|#[\da-fA-F]{6}|-?[0-9]+(?:\.[0-9]+)?|[A-Za-z][\w-]*|\s+|./g)||[]
 for(let word of tokens){
  let col=word.startsWith('<')?'#e5a3ba':word.endsWith('=')?aqua:/^(-?\d|#)/.test(word)?sand:/^[MLACQHVZmlacqhvz]$/.test(word)?'#97cbff':snow
  c.fillStyle=col;c.fillText(word,x,y);x+=c.measureText(word).width
 }
 return x
}
function script(c,x,w,s){
 const u=s.u,{r,progress}=excerpt(s.p,u),rows=codeRows(r),cut=clamp((u-4.35)/.46)
 const from=1+Math.floor(269*soft(.12,3.75,u)),lineHeight=37.4
 const done=u>=3.9
 const fixed=['<svg','  viewBox="-277 -531 616 560"','  stroke-linecap="round"','  stroke-linejoin="round">']
 const written=progress*(rows.length-2),part=rows.slice(0,2+Math.ceil(written))
 if(written%1)part[part.length-1]=part.at(-1).slice(0,Math.ceil((written%1)*part.at(-1).length))
 const list=[...fixed,'',...part,...(done?['</svg>'.slice(0,Math.ceil(6*cut))]:[])]
 const active=list.length-1
 const numbers=list.map((_,i)=>i<4?i+1:i===4?'···':from+5+i)
 c.save()
 c.beginPath();c.rect(x,136,w,770);c.clip()
 rect(c,x,136,w,770,'#101b29')
 rect(c,x,136,w,65,'#142336')
 line(c,x,201,x+w,201,divider,1.2)
 text(c,'◇',x+38,178,26,mono,sand,'center',600)
 text(c,'pelican.svg',x+72,178,22,mono,snow,'left',500)
 dot(c,x+250,170,5.2,done?aqua:sand)
 line(c,x+20,200,x+275,200,aqua,2.8)
 text(c,'SVG',x+w-27,178,18,mono,muted,'right')
 line(c,x+79,202,x+79,905,divider,1)
 const startY=243,unit=21.2,skipped=Math.max(0,list.length-18)
 c.font=unit+'px '+mono;c.textBaseline='alphabetic'
 for(let i=0;i<list.length;i++){
  if(i>=5&&i<5+skipped)continue
  const on=i===active,y=startY+(i<5?i:i-skipped)*lineHeight
  if(on){rect(c,x+79,y-26,w-80,36,'#21394b');rect(c,x+78,y-26,2.8,36,aqua)}
  const cs=list[i]
  c.fillStyle=on?snow:dim;c.textAlign='right';c.fillText(String(numbers[i]),x+55,y);c.textAlign='left'
  const xp=syntax(c,cs,x+107,y)
  if(on&&(!done||u<4.58||Math.cos(u*13)>0))rect(c,xp+3,y-20,2.5,25,sand)
 }
 c.restore()
}
export function paint(c,s){
 const u=s.u,freeze=s.freeze,k=s.k,left=-s.ax/k
 const level=freeze?0:soft(.54,1.73,u)*(1-soft(4.57,5.65,u))
 const gx=freeze?500:827
 const bg=c.createRadialGradient(gx,465,15,gx,465,784)
 bg.addColorStop(0,'#204454');bg.addColorStop(.53,'#152c40');bg.addColorStop(1,'#0c1727')
 rect(c,-510,-2,2020,1004,bg)
 const origin=freeze?0:((u*15)%28)
 c.fillStyle='#79b4c142'
 for(let j=0;j<36;j++)for(let i=-18;i<=54;i++)c.fillRect(28*i-origin,28*j+9,1.75,1.75)
 const road=freeze?815:mix(805,837,soft(.1,1.76,u)*(1-soft(4.57,5.97,u)))
 line(c,-500,road,1500,road,'#82d4ce',2)
 line(c,-500,road+46,1500,road+46,'#376477',1)
 for(let j=-11;j<35;j++){let x=j*50-(s.actorU*166.66667)%50
  line(c,x,road+46,x,road+(j%5===0?33:39),'#497d8e',1.25)}
 if(freeze){
  header(c,187,102);marks(c,62,132,876,748,1)
  return
 }
 const L=left+48,w=648,R=L+w,vis=soft(.12,.75,u)*(1-soft(5.02,5.87,u))
 alpha(c,level,()=>{
  const x=L-(1-level)*365
  rect(c,x-2,134,w+4,773,'#355064')
  script(c,x,w,s)
  line(c,R+27,136,R+27,904,divider,1)
  text(c,'⌖',R+66,173,24,mono,aqua,'center')
  text(c,'PREVIEW',R+92,173,18.8,mono,muted,'left',500,2.4)
  text(c,'1 : 1',left+1637,173,18.8,mono,muted,'right')
  marks(c,R+53,195,left+1650-R-53,688,.9)
  text(c,'UTF-8',L+5,945,17.8,mono,muted)
  text(c,'SVG',L+120,945,17.8,mono,muted)
  text(c,'path',L+220,945,17.8,mono,muted)
  text(c,source(s.p,u).id,L+285,945,17.8,mono,aqua)
  const length=clamp((u-.12)/3.62)
  const end=left+1649
  line(c,R+54,938,end-92,938,'#355066',3)
  line(c,R+54,938,mix(R+54,end-92,length),938,aqua,3)
  text(c,Math.round(100*length)+'%',end,945,20,mono,length<1?sand:aqua,'right')
 })
 alpha(c,vis,()=>{
  rect(c,-500,2,2000,114,'#0f1c2b');line(c,-500,115,1500,115,divider,1.25)
  header(c,mix(89,L+8,level),88)
  alpha(c,level,()=>{
   const x=left+1652
   text(c,'20',x,86,25,mono,aqua,'right',600)
   line(c,x-59,62,x-59,88,divider,1.6)
   text(c,'大模型时代',x-87,85,20,Sans,muted,'right',500,1)
  })
 })
}
export function handles(c,s){
 if(s.freeze)return
 const a=soft(2.19,2.39,s.u)*(1-soft(3.98,4.27,s.u))
 alpha(c,a,()=>{
  const x=s.x,y=s.y,k=s.scale
  c.save();c.translate(x,y);c.scale(k,k)
  const p=s.p,r=source(p,2.62),[xx,xy,yx,yy,dx,dy]=r.m
  c.transform(xx,xy,yx,yy,dx,dy)
  for(const [a,b,i,j] of [[103,-457,159,-444],[298,-421,251,-443],[294,-408,253,-391],[165,-357,218,-367]]){
   line(c,a,b,i,j,'#62dad4',.95)
   dot(c,i,j,2.6,'#162b3c','#9cfff0',1.12)
   rect(c,a-2.5,b-2.5,5,5,'#b0fff3')
  }
  c.restore()
 })
}
