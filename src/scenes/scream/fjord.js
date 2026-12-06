import {alpha,withState,rng,rect,line,dot,oval,path,sheet,TAU} from '../../kit/pen.js'
import {mix,smooth} from '../../beat/timeline.js'
import {at,load,swipe,dry,pigment,soot,ox,vermilion,orange,saffron,gleam,bone,marine,deep,blue,teal,slate,peach} from './chisel.js'
const far='#3d3741',blood='#9e3029',cinder='#472430',gold='#da8a46'
function redSky(c){
 rect(c,-500,-70,2000,522,pigment(c,0,-30,0,380,'#611f2b','#a32b24','#e35b29','#e89348'))
 const r=rng(903)
 // The upper bands run in one continuous direction for the width of the scroll.
 // They concertina above the walker, then flatten at the water's edge.
 const ridge=[[-580,63],[-310,114],[-97,74],[117,93],[299,158],[435,153],[565,81],[686,61],[846,109],[1010,127],[1125,75],[1310,50],[1550,87]]
 const palette=['#461e2a','#75282d','#9a362b','#af3528','#762128','#b93621','#d5492a','#ee6d2c','#ae3028','#92302a','#e35029','#f57532','#f9883e','#d74127','#e05532','#f9a147','#ffbd54','#d35930','#af2d27','#762330']
 for(let j=0;j<palette.length;j++){
  const y=-178+j*17.8
  const pts=ridge.map(([x,v],i)=>[x+47*Math.sin(i*.71+j*.27),y+v*(1-.017*j)+14*Math.sin(j*.55+i*2.8)+Math.sin(i*2+j*.09)*11,.86+.41*r()])
  const cols=[palette[j],palette[Math.max(0,j-1)],palette[Math.min(palette.length-1,j+1)],j%3?'#ffd46c67':'#3315256c']
  load(c,pts,31+11*r(),cols,j*113,20,5)
 }
 // A blade of light caught in the red current, with successive rings of pigment.
 const disc=[[78,107,.11],[221,100,.9],[355,77,1.16],[461,86,.86],[552,121,.07]]
 load(c,disc,90,['#d34b2a','#a42a2c','#e56a31','#ee7c3a'],1271,22)
 load(c,[[87,108,.05],[222,105,.49],[348,82,1.12],[428,90,.88],[518,116,.04]],66,['#f58739','#ffb24f','#ef5226','#f4a741'],879,15)
 load(c,[[205,101,.05],[307,86,.76],[376,83,1.29],[424,95,.58],[480,109,.01]],34,[saffron,gleam,'#f87939','#ffd96a'],349,9)
 load(c,[[-520,147],[-275,166],[-86,131],[93,130],[273,172],[406,189],[535,142],[660,137],[810,193],[1022,197],[1133,157],[1336,105],[1520,114]],28,[blood,'#ee6c33','#661e2d','#cc3522'],47,17)
 load(c,[[-510,138],[-320,177],[-183,180],[38,145],[195,162],[372,207],[517,190],[662,153],[803,164],[934,218],[1077,204],[1202,159],[1466,119],[1520,131]],13,['#ffaf50','#ef6729','#fff092a9'],86,10)
 load(c,[[-474,175],[-215,192],[-31,171],[152,210],[299,246],[442,227],[693,189],[877,245],[1006,279],[1210,228],[1356,180],[1530,190]],30,['#ff9839','#bb3724','#ffcd55','#ed6739'],81,18)
 load(c,[[-471,210],[-222,211],[-67,201],[102,237],[232,259],[442,246],[580,216],[681,222],[840,263],[1060,305],[1276,249],[1440,191],[1540,211]],16,['#ffb752','#d93722','#d45b2f','#ffd875'],89,12)
 // Short wisps interleave the long bands; they are never randomised on playback.
 for(let j=0;j<175;j++){
  const x=r()*2020-506,y=-30+r()*295,v=19+r()**2*180
  const tilt=.24*Math.cos(x*.011+y*.002)
  const k=r()*4
  swipe(c,[[x,y,.06],[x+.38*v,y+v*.42*tilt+k,.97],[x+.79*v,y+v*.8*tilt-k,.69],[x+v,y+v*tilt,.04]],.84+r()*3.22,['#fcc66e61','#3c183365','#941e2388','#fc643478'][j%4],j)
 }
}
function boats(c,x,y,k,side){
 at(c,x,y,side*k,()=>{
  load(c,[[-40,5],[0,10],[40,5]],6,[deep,soot,blue],9,5)
  path(c,'M-40 -6 L-21 4 L22 5 L38 -7Z',soot)
  path(c,'M-39 -7 Q1 -5 37 -8 L25 -3 H-29Z',gold)
  line(c,-3,-7,-3,-48,soot,2.73)
  path(c,'M-5 -44 Q-27 -21 -29 -12 L-5 -10Z','#deaa68',far,1.82)
  path(c,'M0 -41 Q8 -31 19 -11 L0 -12Z','#ad8053',far,1.47)
  swipe(c,[[-32,20,.2],[0,16],[34,17,.08]],2.9,'#ca874f')
 },.036*side,k)
}
function water(c){
 const bank='M-512 243 C-267 181 -178 221 -90 207 Q8 208 93 230 C181 254 275 273 340 256 C491 224 545 245 678 232 Q736 226 782 244 L1122 315 L1471 205 L1530 250 L1530 765 L-512 766Z'
 path(c,bank,deep)
 withState(c,()=>{
  c.clip(new Path2D(bank))
  const r=rng(1154)
  const wave=[[-600,354],[-318,336],[-94,341],[99,392],[342,410],[493,393],[601,337],[775,328],[990,417],[1174,426],[1306,405],[1560,322]]
  for(let i=0;i<32;i++){
   const v=i*13-152,w=27+r()*25
   const q=wave.map(([x,y],j)=>[x+Math.sin(j*4+i*.08)*66,y+v-28*Math.sin(i*.38+j*.91),.55+r()*.72])
   load(c,q,w,[[deep,marine,'#142737','#1b3748','#163749','#213e4b'][i%6],blue,soot,teal+'83',slate+'65'],11*i+72,13,6)
  }
  // A wide dark inlet below the light and a curl of cobalt on its eastern lip.
  load(c,[[-489,276],[-190,249],[-45,274],[102,321],[261,342],[368,335,.27]],128,['#182435','#293040','#0d2334','#36343b'],391,24)
  load(c,[[166,472,.1],[469,395],[596,309],[716,292],[835,350],[887,443],[964,488],[1106,426],[1214,319],[1418,246],[1541,245]],63,[blue,'#39717a','#748e85','#163345','#1f4150'],17,35)
  load(c,[[249,468,.1],[472,425],[602,342],[706,307],[793,325],[857,401],[927,449],[1080,422],[1201,361],[1476,273],[1560,265]],19,['#426570',slate,'#15283a','#aaa264'],64,13)
  for(let j=0;j<156;j++){
   const x=-515+r()*2070,y=228+r()*332,w=12+r()**1.5*113
   const v=-.18*Math.sin(x*.009)*w
   swipe(c,[[x,y,.07],[x+w*.5,y+.48*v+r()*3],[x+w,y+v,.08]],.63+4.42*r(),[slate+'99','#c9804278','#68898882','#06162a9c'][j%4],j*163)
  }
 })
 // Low islets and houses catch only the last edge of the sun.
 const bluff=[[-525,267],[-408,210],[-323,207],[-205,230],[-131,195],[-13,202],[101,238],[224,269,.04]]
 load(c,bluff,43,[cinder,ox,'#2b1e2e','#67413c'],849,23)
 load(c,[[-542,305],[-400,252],[-300,245],[-209,251],[-125,221],[-25,224],[50,243],[197,272,.02]],54,[marine,'#172533','#3d4351','#111c27'],43,19)
 load(c,[[769,268,.01],[905,248],[1056,246],[1116,229],[1222,190],[1373,165],[1547,171]],51,[ox,'#462432','#1b2234','#8c3732'],37,24)
 load(c,[[804,282,.04],[978,255],[1090,281],[1280,211],[1390,180],[1560,201]],56,[deep,marine,'#153d46',cinder,'#614246'],38,22)
 const r=rng(5683)
 for(let i=0;i<42;i++){
  const x=1140+r()*285,y=260-.247*(x-1140)+r()*19
  rect(c,x,y,3+r()*7,6+r()*8,i%3?'#8a473a':'#dab166')
  line(c,x-2,y+1,x+4,y-5,deep,1.78);line(c,x+4,y-5,x+8,y+1,deep,1.78)
 }
 for(let j=0;j<52;j++){
  const x=351+r()*130-(j*.82),w=7+r()*53,y=255+j*3.02+r()*5.3
  swipe(c,[[x,y,.1],[x+w*.32,y-2.4],[x+w,y-3.5,.02]],1.3+r()*3.3,[gold+'bb',orange+'66',peach+'7c',saffron+'95'][j%4],j+14)
 }
 boats(c,622,292,.71,-1);boats(c,709,277,.47,1);boats(c,1205,342,.82,1)
}
function timbers(c){
 const r=rng(415)
 // Northern end of the footbridge. Boards, grooves and the long shadow all
 // converge at the same vanishing point just beyond its left shoulder.
 const X=-572,Y=362
 path(c,'M-540 378 Q413 550 1550 768 L1560 1080 H-542Z',pigment(c,600,480,600,1050,'#774331','#a7603e','#ce8252','#9b503b'))
 const palette=['#743c30','#ab5b3b','#8c4735','#be7142','#d58757','#a55437','#6f3931','#99563a']
 const end=2000
 // Continue the foreground fan right across the lower left of the opened page.
 for(let j=0;j<58;j++){
  const a=1.024+j*.052,xx=X+743/a
  const q=[[X,Y,.11],[X+(xx-X)*.36+3*Math.cos(j),Y+262,.62],[xx-158/a+3*Math.sin(j*.34),Y+587],[xx,Y+743,1.14]]
  load(c,q,Math.max(9,33/(a*a)),[palette[(j+5)%8],'#f5ae6c96','#43202c7d','#c5614082'],98+j,8)
  if(j%2===0)swipe(c,q,2.45,j%3?'#452634':'#d48757',79+j)
 }
 for(let i=0;i<47;i++){
  const a=.18+i*.0187,dy=a*(end-X),start=[X,Y,.05]
  const q=[start]
  for(let j=1;j<=10;j++){
   const u=j*.1
   q.push([mix(X,end,u),Y+u*dy+2.1*Math.sin(i*.61+j*1.85),u*1.5])
  }
  load(c,q,41,[palette[i%8],i%2?'#e0a861a4':'#e4985d95','#3a1d2b85','#73382a8b'],64+i*13,16,7.4)
  if(i%3!==0)swipe(c,q,4.5,i%2?'#292332':'#572c2d',6021+i,5.8)
 }
 for(let j=0;j<275;j++){
  const x=-475+r()*2000,s=.194+r()*.71
  const y=Y+(x-X)*s,rise=.66+r()*.28,w=11+201*r()**1.58
  swipe(c,[[x,y,.03],[x+w*.37,y+w*.37*s+r()*2,1],[x+w,y+w*s,.02]],1.64+r()*4.35,[soot+'72','#ffbb7082','#6d302798','#f8bf7799'][j%4],264+j)
 }
 // Underfoot a lighter, relatively level timber follows the through-road.
 load(c,[[-578,817],[-243,798],[16,805],[305,798],[645,803],[1000,805],[1495,810]],45,['#b9754d','#f9b967','#793934','#de8951'],23144,19)
 load(c,[[-531,834],[-260,817],[41,827],[453,819],[706,825],[1228,822],[1562,836]],13,[ox,soot,'#c67843'],221,10)
}
export function paintFjord(c){
 redSky(c);water(c);timbers(c);dry(c,-500,-70,2000,1140,6657,31800)
}
export function rails(c,s,shake){
 const shock=shake*25
 const shadow=smooth(4.37,5.89,s.u)
 if(shadow>0)alpha(c,shadow*.64,()=>{
  // The outer posts cast a staircase of dark slanting shadows into the next folio.
  for(let i=0;i<7;i++){
   const x=491+97*i,top=820+i*3.2
   path(c,'M'+x+' '+top+' l27 -2 281 232 -51 14Z','#181624b0')
   line(c,x+31,top+1,x+311,top+244,'#ffcf9675',3.46)
  }
 })
 const y=(x,j)=>389+(x+481)*(.085+j*.048)+shock*Math.sin((x-s.x)*.0107+1.8)
 const xs=[-485,-404,-302,-177,-22,185,441,765,1156,1593]
 for(let x of xs){
  if(x>1510)break
  const top=y(x,0)-11,b=422+(x+447)*.2+shock*.58*Math.sin((x-s.x-127)*.0107+1.8),w=6.8+.012*(x+496)
  const r=shake*12*Math.sin(x*.08)
  load(c,[[x,top],[x-1.7+r,top+(b-top)*.42],[x+3,b]],w,[soot,'#684034','#232234','#8f5143'],256+x,7)
  swipe(c,[[x-w*.24,top],[x-w*.34+r,top+(b-top)*.44],[x-w*.29,b]],Math.max(1.35,.137*w),'#d18650')
 }
 for(let j of [1.47,.71,0]){
  const pts=[]
  for(let x=-534;x<=1580;x+=63)pts.push([x,y(x,j),.28+(x+546)*.00066])
  load(c,pts,j===0?25:14.6,[soot,'#653830','#8f4c31','#242538','#111c28'],198+j*48,7,7.23)
  if(j===0){
   swipe(c,pts.map(([x,y,w])=>[x,y-9*w,w]),6.3,'#dd8b4e',723,6)
   swipe(c,pts.map(([x,y,w])=>[x,y-5*w,w]),1.9,'#ebbb6b',724,6)
  }
 }
}
