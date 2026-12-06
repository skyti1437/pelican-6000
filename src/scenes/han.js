// III   A newly cut stone, in three registers. No photographic source.
import {initInk,through,stamp} from '../kit/ink.js'
import {pose} from '../rig/pose.js'
import {line,dot,path,text,Song,Serif,rect,oval,alpha,rng,withState,TAU} from '../kit/pen.js'
import {train,procession,courier} from './han/train.js'
import {cyclist} from './han/rider.js'
import {bone,grey,white,ash,black,soot,at,blade,carved,nick,cut,form,ground,rub} from './han/stone.js'
function register(c,y,z,col=grey){
 const r=rng(793+y),seq=[]
 for(let x=-510;x<1530;x+=6)seq.push([x,y+Math.sin(x*.016+y)*.75+(r()-.5)*z*.5])
 path(c,through(seq),null,col,z)
 for(let j=0;j<165;j++){
  let x=r()*2000-500
  line(c,x,y+r()*z*.7,x+r()*11,y+r()*z*.4,black,r()*z*.6)
 }
}
function bird(c,x,y,s,a){
 at(c,x,y,s,()=>{
  path(c,'M-115 -37 L-58 -18 L-82 -51 Q-99 -84 -125 -92 Q-61 -82 -39 -57 Q-15 -35 -14 -18 Q4 -2 18 -30 Q27 -54 49 -45 L65 -32 L99 -29 L61 -24 Q40 -24 33 -10 Q19 27 -30 11 L-93 25 L-60 6 L-136 5 L-69 -7Z',bone)
  path(c,'M-13 -29 Q-2 -65 -39 -93 Q28 -77 24 -44 Q20 -29 2 -12Z',bone)
  blade(c,'M-97 -79 Q-54 -61 -41 -32 M-62 -51 Q-35 -37 -28 -18 M-31 -17 Q-16 2 7 -12 M-53 1 L-21 -6 M-16 -74 L9 -51',soot,4)
  dot(c,44,-37,4.1,black)
  path(c,'M-35 10 Q-82 47 -117 23 Q-103 65 -32 23 L16 12Z',grey)
 },a)
}
function curl(c,x,y,s,f=1){
 at(c,x,y,s,()=>{
  c.scale(f,1)
  path(c,'M-98 18 Q-38 3 -31 -16 Q-13 -54 22 -39 C63 -22 36 18 12 4 C-1 -6 9 -24 22 -16 Q32 -10 20 -5 Q41 -9 24 -26 Q-1 -44 -15 -13 Q-25 6 -55 13 Q-35 12 -11 6 C18 -6 45 32 72 13 Q58 42 18 21 Q0 8 -13 15 L-65 29 L-47 19Z',grey)
  blade(c,'M4 26 Q31 49 63 36 Q82 29 112 37 Q87 15 102 1 Q115 -11 127 -2 L120 2',grey,3)
 })
}
function ornament(c){
 const r=rng(3514)
 register(c,39,4.5);register(c,48,2)
 register(c,222,4.7);register(c,230,2.4)
 for(let j=-6;j<=17;j++){
  let x=j*92
  at(c,x,246,1,()=>{
   blade(c,'M0 0 L23 -11 L46 0 L69 11 L92 0 M0 0 L23 11 L46 0 L69 -11 L92 0',grey,2.7)
   path(c,'M14 0 L23 -5 L32 0 L23 5Z M60 0 L69 -5 L78 0 L69 5Z',bone)
  })
 }
 register(c,261,3);register(c,267,1.4)
 register(c,805,4.7,bone);register(c,815,2.4);register(c,828,6.1);register(c,836,2.1)
 // A woven lozenge run over the lower sill. Alternating hooks leave a second negative meander.
 for(let j=-5;j<=12;j++){
  let x=j*124+4
  at(c,x,894,1,()=>{
   blade(c,'M-62 0 L0 -49 L62 0 L0 49Z M-50 0 L0 -40 L50 0 L0 40Z',grey,3.7)
   path(c,'M-39 0 L0 -32 L39 0 L0 32Z',grey)
   path(c,'M-25 0 L0 -23 L25 0 L0 23Z',soot)
   path(c,'M-14 0 L0 -14 L14 0 L0 14Z',grey)
   dot(c,0,0,4,black)
   for(let u of [-1,1])for(let v of [-1,1])at(c,0,0,1,()=>{
    c.scale(u,v)
    blade(c,'M10 50 H56 V19 L31 41 H47 V36',grey,3.1)
    path(c,'M12 40 L21 33 L19 40Z',bone)
   })
  })
 }
 register(c,951,2);register(c,959,5.3)
 for(let x of [-456,-149,867,1188])train(c,x,220,1.49+x,0,x>0?1:0,.328)
 for(let [x,p] of [[-241,4.3],[56,2.54],[170,1.06],[1049,3.36],[1392,5.65]])courier(c,x,220,p,.324)
 for(let x of [-397,-89,930,1249]){
   blade(c,'M'+x+' 149 v-83',bone,2.5)
   path(c,'M'+x+' 76 q-15 5 -31 -5 l-23 1 q22 13 54 17Z',bone)
   dot(c,x,66,3.7,bone)
 }
 // The bird-and-cloud ornaments have their own register below the rules.
 // They are impressed separately so the moving bill always has a clean reserve.
 for(let j=0;j<75;j++){
  const x=-500+r()*2000
  stamp(c,3,j,x,r()<.58?889:244,12+r()*113,5+r()*55,-.68+r()*.47,.59)
 }
}
function omens(c,s){
 // Leave open stone above a moving crest or canopy. The ornaments return to
 // exactly the same coordinates after the procession passes.
 const x=s.u*1000/6
 for(const [id,X,Y,k,angle] of [
  [0,54,345,.51,.03],[1,176,383,.42,-.04],[2,1056,347,.55,-.14],[3,1181,376,.42,.24],
  [4,-221,313,.72,1],[5,886,321,.65,-1],[6,1386,409,.8,-1]
 ]){
  let dist=Math.max(x-68-X,X-x-319)
  let a=Math.max(0,Math.min(1,(dist-34)/67))
  let d=Math.abs(X-(x-712)),near=Math.max(0,Math.min(1,(d-82)/65))
  a*=.22+.78*near
  if(a>0)alpha(c,a*.72,()=>{
    at(c,X,Y,k,()=>{
     if(id<4)cut(c,'omens-bird',[-143,-99,248,167],q=>bird(q,0,0,1,0),1.1)
     else cut(c,'omens-cloud',[-107,-52,245,103],q=>curl(q,0,0,1),1)
    },id<4?angle:0)
  })
 }
}
function label(c){
 const seal='#b44c36'
 text(c,'汉画像石拓片',481,139,62,'"STKaiti","Kaiti SC",'+Song,white,'center','700',4.1,415)
 text(c,'Han Stone Rubbing',419,188,29,Serif,bone,'center','italic',.65)
 line(c,555,165,555,191,grey,1.8)
 text(c,'约公元 100 年',630,186,21.5,Song,bone,'center','600',.8)
 at(c,716,115,1,()=>{
   rect(c,-23,-26,46,52,seal)
   c.strokeStyle='#eed7b4';c.lineWidth=1.65;c.strokeRect(-19,-22,38,44)
   blade(c,'M-13 -15 H13 M-11 -9 H11 V7 H-11Z M-11 -1 H11 M-14 13 H14 M0 -19 V18',bone,2.5)
 },-.05)
}
export async function init(){
 await initInk()
 form(ornament)
 // Prime the small carved blocks once, without imposing a 40 ms hitch on entry.
 const g=document.createElement('canvas').getContext('2d')
 g.canvas.width=16;g.canvas.height=16
 cut(g,'label',[209,49,560,164],label,.46,1.74);omens(g,{u:3})
 cyclist(g,pose(15,20))
}
export function paint(c,s){
 ground(c)
 omens(c,s)
 alpha(c,s.title,()=>cut(c,'label',[209,49,560,164],label,.46,1.74))
 procession(c,s)
}
export function actor(c,p,s){cyclist(c,p)}
export function overlay(c){rub(c)}
