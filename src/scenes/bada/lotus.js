import {sheet,rng,line,dot,oval,text,path,grainPaper,rect,Song,Serif,alpha,TAU} from '../../kit/pen.js'
import {noise,rough,fracture,through,stamp,wash,silkOn} from '../../kit/ink.js'
import {drag,soot,smoke,pale,rice,pool,scatter} from './brush.js'

function rock(c,x,y,k,a,seed){
 c.save();c.translate(x,y);c.scale(k,k);c.rotate(a)
 const r=rng(seed)
 const edges=[[-165,4],[-141,-58],[-123,-107],[-79,-125],[-26,-198],[6,-185],[40,-144],[76,-132],[80,-91],[114,-54],[127,-9],[103,5],[-165,4]]
 const perimeter=through(fracture(edges,r,.064,3))
 c.save();c.clip(perimeter);rect(c,-180,-229,330,256,'#d0c6b1')
 wash(c,-27,-74,182,113,smoke,.45,.41)
 for(let i=0;i<30;i++){
  const x=-162+r()*286,t=r()
  stamp(c,i%3,i,x,-8-r()*138,45+t*145,78+t*295,-.85+.6*r(),.18+r()*.45)
 }
 for(let i=0;i<36;i++){
  let x=-172+r()*270,y=-216+r()*164,e=12+67*r()
  drag(c,[[x,y,2+r()*8],[x+22,y+.55*e,r()*11],[x+40,y+e,.29]],i%4?'#2c2a2264':'#ede5cc99',seed+i,.62)
 }
 c.restore()
 drag(c,[[-172,6,1],[-137,-62,14],[-121,-109,5],[-77,-125,9],[-31,-195,10],[-4,-187,.31]],'#292823bc',seed,.71)
 drag(c,[[-22,-194,11],[40,-144,6],[73,-132,7],[79,-86,2.5],[123,-10,1.2]],soot,seed*2,.78)
 drag(c,[[-178,6,1],[-99,-1,7],[47,4,3.5],[133,1,.32]],smoke,seed,.56)
 for(let i=0;i<18;i++){
  let x=-90+r()*92,y=-131+(x+78)*(-.86)-18*r()
  pool(c,x,y,2+r()*9,1+r()*4,i+9,.45+r()*.53,-.55)
 }
 scatter(c,-72,-145,80,46,seed+7)
 c.restore()
}
function plant(c){
 const r=rng(618)
 // A single bowed lotus stem. A short, paler broken stem reappears behind the rocks.
 drag(c,[[-99,694,2],[-174,547,8],[-244,435,4],[-267,388,.4]],'#544c3e93',29,.65)
 drag(c,[[-275,400,1],[-262,378,5],[-231,375,2],[-215,373,.18]],'#28251cd2',45,.55)
 drag(c,[[-148,754,3],[-122,603,10],[-76,399,7.8],[-23,259,4.7],[35,199,11],[89,183,1]],'#252620ed',41,.41)
 for(let i=0;i<68;i++){
  const q=r(),x=-135+q*(96+29*q),y=669-440*q
  if(i%3===0)pool(c,x+6*(r()-.5),y,.6+2*r(),.72+1.7*r(),i+72,.58)
 }
 // A fan of overlapping belly strokes, lighter as the ink is spent at the rim.
 const p=new Path2D('M-259 196 Q-248 128 -178 121 C-143 59 -50 61 -18 89 Q15 45 87 76 L100 112 C147 78 199 108 211 144 Q269 126 301 186 L287 193 Q358 204 386 301 Q322 255 276 267 Q228 283 198 231 L188 249 Q133 240 91 187 Q40 246 -35 229 L-74 257 Q-146 239 -156 200 Q-207 226 -259 196')
 c.save();c.clip(p)
 rect(c,-300,30,750,290,'#afa996')
 const lobes=[[-287,194,144],[-193,106,131],[-62,44,142],[71,48,124],[200,93,138],[305,136,112],[405,278,82],[265,259,68],[159,255,46],[-84,263,81]]
 for(let i=0;i<lobes.length;i++){
  const [x,y,w]=lobes[i],k=i%3
  drag(c,[[67,181,5],[(x+68)*.5,(y+179)*.5-24,w*.86],[x,y,w*.86]],['#2c302ae7','#41443cdc','#575a52d6'][k],420+i,.42)
 }
 for(let i=0;i<85;i++){
  const x=-270+r()*650,y=75+225*r()
  stamp(c,i%3,i,x,y,66+r()*158,86+r()*133,.45+r(),.15+r()*.28)
 }
 for(const [x,y,w] of lobes){
  drag(c,[[72,181,3.72],[(x+68)*.5,(y+167)*.5-21,2.55],[x,y,.36]],'#eff0d896',Math.abs(x),.46)
 }
 for(let i=0;i<47;i++){
  const x=-270+r()*712,y=52+r()*215
  wash(c,x,y,8+r()*24,3+r()*10,'#b6b096',.24)
 }
 c.restore()
 drag(c,[[79,179,2],[163,171,4.1],[259,192,2.8],[333,239,1.9],[385,301,.41]],'#171915ee',32,.46)
 drag(c,[[286,191,11],[332,213,9],[367,258,6],[386,305,1]],'#242721d5',21,.7)
 drag(c,[[65,180,3],[-37,146,11],[-143,144,4],[-246,192,.65]],'#161815a9',987,.62)
 scatter(c,-125,230,76,33,642,25);scatter(c,303,209,48,31,774,15)
 pool(c,54,176,19,9,781,.79,.29)
 for(let i=0;i<13;i++){
  let x=-231+r()*515,y=93+r()*99
  pool(c,x,y,3+11*r(),2+r()*6,i+55,.54,-.28)
 }
}
export function backdrop(){
 return sheet(2000,1000,1.55,c=>{
  const r=rng(89021)
  rect(c,0,0,2000,1000,rice)
  for(let i=0;i<960;i++)wash(c,r()*2000,r()*1000,16+r()*163,9+r()*67,i%3?'#a97e47':'#ffffff',.016+r()*.027,r()-.5)
  for(let i=0;i<14300;i++){
   const x=r()*2000,y=r()*1000
   line(c,x,y,x+12*r()-4,y+4*r()-2,'#96775c1c',.2+r()*.62)
  }
  c.translate(500,0)
  drag(c,[[-380,802,3],[-189,806,6],[30,804,1.5],[216,806,.12]],'#3d35287a',178,.77)
  drag(c,[[79,804,1.9],[359,804.5,1.55],[711,805,.48],[988,805,1.52],[1274,803,.49],[1488,807,.02]],'#51483578',515,.72)
  drag(c,[[680,817,.18],[855,812,2.4],[978,814,4.5],[1110,812,.12]],'#3a3a3159',422,.68)
  for(let i=0;i<9;i++)stamp(c,0,i,850+r()*390,826+r()*26,99+100*r(),7+r()*22,0,.055+r()*.09)
  plant(c);rock(c,-140,794,1.49,-.17,32);rock(c,39,817,.72,.04,94)
  for(let i=0;i<8;i++)stamp(c,1,i,-136+r()*338,838+r()*45,114+240*r(),10+r()*42,-.012,.12+r()*.17)
  scatter(c,87,791,120,52,392,42)
  silkOn(c,-500,0,2000,1000,.58)
  c.translate(-500,0);grainPaper(c,2000,1000,1.38)
 })
}
export function inscription(c,a){
 alpha(c,a,()=>{
  c.translate(930,100)
  const font='"STKaiti","Kaiti SC","KaiTi",'+Song
  for(const [j,ch] of [...'八大山人写意'].entries()){
   c.save();c.translate([0,-1,3,0,-3,0][j],j*38.5);c.rotate([-.04,.03,-.04,-.05,.015,.02][j])
   text(c,ch,0,0,j===4?36:38,font,soot,'center','600');c.restore()
  }
  c.save();c.translate(-50,-29);c.rotate(Math.PI/2)
  text(c,'Bada Shanren',0,0,23,Serif,soot,'left','normal',.46)
  text(c,'c. 1690',156,0,20,Serif,smoke,'left','normal',.8)
  c.restore()
  c.translate(-93,157);c.rotate(.042)
  const red='#9c3c2d',r=rng(194)
  path(c,through(fracture([[-18,-19],[18,-18],[18,18],[-17,19],[-18,-19]],r,.034,1)),red)
  path(c,'M-13-13H13V13H-13ZM-5 -13V13 M-12-4H-8V6H-12 M0-13V-2H13 M5-12V-6H12 M1 13V2H8V9H12',null,rice,1.55)
  for(let i=0;i<61;i++)dot(c,r()*37-18.5,r()*37-18.5,r()*.95,'#f5efd8b6')
 })
}
