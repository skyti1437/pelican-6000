import {paper,ink,rust,blue,Song,Serif,Sans,rect,text,line,oval,dot,alpha,path,pencil,grainPaper,sheet,TAU,rule,withState} from '../kit/pen.js'
import {clamp,soft,smooth} from '../beat/timeline.js'
let leaf,copy,second
function border(c){
 rect(c,0,0,2010,1080,'#f4ecd8')
 grainPaper(c,2010,1080,1.3)
 c.strokeStyle='#665740';c.lineWidth=1.4;c.strokeRect(59.5,61,1801,959)
 c.strokeStyle='#8f8066';c.lineWidth=.8;c.strokeRect(66,67.5,1788,946)
 for(let x of [76,1844])for(let y of [78,1003])dot(c,x,y,3.4,rust)
 text(c,'鹈 鹕 测 试',142,164,37,Song,ink,'left','700',3)
 line(c,379,128,379,169,rust,1.5)
 text(c,'THE PELICAN TEST',416,160,23,Serif,ink,'left','normal',5.7)
 text(c,'卷  一',1759,162,27,Song,ink,'right','600',4)
 line(c,145,205,1774,205,ink,1.4)
 line(c,145,912,1774,912,ink,1.4)
 text(c,'约公元前 4000 年  ―  2020 年代',144,969,23,Song,ink,'left','600',2)
 text(c,'SIX MILLENNIA  /  TWENTY PLATES',1778,967,19,Serif,ink,'right','normal',4.6)
 // A circular field-study plate behind the same rig that will ride into the scroll.
 alpha(c,.32,()=>dot(c,1440,529,271,'#dfc791'))
 alpha(c,.55,()=>{dot(c,1440,529,271,null,'#7a6742',1.2);dot(c,1440,529,280,null,'#7a6742',.65)})
 for(let n=0;n<120;n++){
  const a=TAU*n/120,r=n%10===0?291:n%5===0?286:281
  line(c,1440+273*Math.cos(a),529+273*Math.sin(a),1440+r*Math.cos(a),529+r*Math.sin(a),'#9e8e70',n%5?1:1.45)
 }
 pencil(c,1088,708,698,70,.64,2);pencil(c,1083,758,708,48,.65,0)
 text(c,'图一　鹈鹕骑行图（摹本）',1440,862,28,Song,ink,'center','600',3)
}
function first(c){
 text(c,'人类自古以来就痴迷于',144,415,74,Song,ink,'left','600',4,890)
 text(c,'画鹈鹕骑自行车。',141,538,96,Song,ink,'left','800',3.4,884)
 // Apply the graphite to the actual page so white fibers stay transparent.
}
function subtitle(c){
 text(c,'—— 早在自行车被发明之前。',148,679,46,Song,rust,'left','600',2)
 text(c,'——《鹈鹕骑行艺术通史》，卷一',153,799,28,Song,'#645848','left','normal',1.6)
}
export function intro(c,t,gate,ground,fine=false){
 if(!leaf){leaf=sheet(2010,1080,1,border);copy=sheet(1080,720,1,first);second=sheet(1080,896,1,subtitle)}
 const shift=Math.min(0,gate-1985),slide=fine?Math.max(-78,.08*shift):shift
 const a=fine?1-smooth(3.0,3.84,t):1-smooth(2.2,4.42,t)
 c.save();c.beginPath();c.rect(0,0,gate+.5,1080);c.clip()
 rect(c,0,0,gate,1080,paper)
 alpha(c,a,()=>{
  alpha(c,fine?1-smooth(2.02,2.82,t):1,()=>c.drawImage(leaf,slide,0))
  alpha(c,.14+.86*smooth(0,.42,t),()=>{const v=15*(1-smooth(0,.42,t));c.drawImage(copy,slide,v);pencil(c,slide+129,535+v,745,54,.95,1)})
  alpha(c,smooth(.96,1.23,t),()=>c.drawImage(second,slide,15*(1-smooth(1,1.36,t))))
 })
 const trail=smooth(1.68,3.45,t)
 alpha(c,trail,()=>{
  const x=1080*(1-trail)
  line(c,x,ground,gate,ground,ink,3.2)
  alpha(c,.42,()=>line(c,x+19,ground+55,gate,ground+55,ink,1.2))
  for(let a=gate-75;a>x;a-=100)line(c,a-21,ground+26,a,ground+26,'#a79980',2)
 })
 c.restore()
}
