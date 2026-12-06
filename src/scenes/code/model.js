// One set of vector contours drives both the plotter and the portable SVG.
import {axles,bb} from '../../rig/pose.js'
import {TAU} from '../../beat/timeline.js'
const ink='#091c31',ivory='#fff8df',blue='#1b455c',brass='#f5bd68',ice='#cbf7f4',sun='#ffcc72'
export const pigments={
 pearl:[0,-491,24,-238,'#fffef2','#fff6db','#c5e0e7','#65a4b6'],
 shell:[10,-356,-13,-247,'#fffff0','#fdedd1','#b6d6dc','#5189ab'],
 silk:[-83,-348,-140,-273,'#ffffec','#c9e8e8','#79b2c3','#216580'],
 flight:[-80,-365,-139,-279,'#86d4de','#3182a1','#15476b','#0b2746'],
 throat:[153,-431,170,-357,'#ffdc79','#ffac47','#ff7135','#c43a36'],
 saffron:[164,-451,159,-409,'#fff3af','#ffcd5f','#f68f36','#e56624'],
 cheek:[27,-479,68,-409,'#ffed9d','#fff8e2','#fffdf0','#9bc8cf'],
 lacquer:[0,-227,0,-86,'#8bfff2','#30d5ca','#0c948f','#126b7c'],
 brass:[0,-118,0,-65,'#ffe49b','#d57836','#ffe2a2','#b86639'],
 amber:[-10,-15,-9,3,'#fff1a7','#ffc15c','#f97834','#c8412a']
}
const f=x=>String(+x.toFixed(2)),xy=a=>f(a.x)+' '+f(a.y)
export const arc=(x,y,r,h=r)=>'M'+f(x-r)+' '+f(y)+'a'+f(r)+' '+f(h)+' 0 1 1 '+f(2*r)+' 0a'+f(r)+' '+f(h)+' 0 1 1 '+f(-2*r)+' 0Z'
const turn=(x,y,a,dx=0,dy=0)=>{let C=Math.cos(a),S=Math.sin(a);return [C,S,-S,C,x-C*dx+S*dy,y-S*dx-C*dy].map(n=>+n.toFixed(5))}
function product([a,b,c,d,e,g],[x,y,z,w,i,j]){return [a*x+c*y,b*x+d*y,a*z+c*w,b*z+d*w,a*i+c*j+e,b*i+d*j+g].map(n=>+n.toFixed(5))}
export function artwork(p){
 const records=[],counts={}
 let m,part
 function group(name,matrix=null){part=name;m=matrix}
 function shape(d,fill,stroke=null,w=1){
  const n=counts[part]=(counts[part]||0)+1
  records.push({name:part,id:part+'-'+n,d,fill,stroke,w,m})
 }
 function pen(d,col,w){shape(d,null,col,w)}
 function disc(x,y,r,col,edge,w,h=r){shape(arc(x,y,r,h),col,edge,w)}
 function enamel(d,w){
  pen(d,ink,w+5);pen(d,'lacquer',w);pen(d,'#a0faf2',w*.19)
 }
 for(let [j,x] of axles.entries()){
  const hub=turn(x,-96,p.spin)
  group(j?'front':'rear',hub)
  disc(0,0,89.8,null,ink,12.4)
  disc(0,0,94.5,null,'#628099',1.65)
  disc(0,0,90,null,'#efc98d',4.3)
  disc(0,0,85.8,null,ivory,1.28)
  disc(0,0,83.3,null,'#67abbb',1.2)
  group('spokes',hub)
  for(let n=0;n<32;n++){
   const a=n*TAU/32,b=a+(n%2?.88:-.88)
   let v=r=>f(Math.cos(a)*r)+' '+f(Math.sin(a)*r)
   pen('M'+f(9*Math.cos(b))+' '+f(9*Math.sin(b))+'L'+v(83.1),n%2?'#6192a7':'#95bcc8',.91)
   if(n%4===0)pen('M'+v(79)+'L'+v(84),ivory,1.6)
  }
  pen('M0 -83v10',ivory,1.9);pen('M49 0h17',ink,6);pen('M51 0h13',sun,3.5)
  group('hubs',hub)
  disc(0,0,12,'#1b4f60',ink,2);disc(0,0,8,brass,ivory,1.2)
  disc(0,0,4,ink);disc(-1,-1,1.5,ice)
 }
 function leg(j){
  const {hip,knee,ankle,pedal,phi,tilt}=p.legs[j],D='M'+xy(hip)+'L'+xy(knee)+' '+xy(ankle)
  group(j?'far-leg':'near-leg')
  const link='M0 '+bb+'L'+xy(pedal)
  pen(link,ink,10);pen(link,j?'#758b98':ivory,5.1);pen(link,brass,1.4)
  pen(D,ink,16.4);pen(D,j?'#b9562e':'#f18d38',11.3);pen(D,j?'#eda751':'#ffda79',3.3)
  disc(knee.x,knee.y,6.9,j?'#c96538':'#ffb44b',ink,1.6)
  for(let h=0;h<5;h++){
   let k=.55+.081*h,x=knee.x+(ankle.x-knee.x)*k,y=knee.y+(ankle.y-knee.y)*k
   pen('M'+f(x-3.4)+' '+f(y-1.5)+'l6.8 3','#983e2e',1.14)
  }
  group(j?'far-foot':'webbing',turn(pedal.x,pedal.y,tilt))
  shape('M-18 0H20V7H-18Z',ink,'#8fc6cb',1.1);pen('M-12 3.5H14',brass,2)
  shape('M-21 -10Q-19 -17 -13 -15C-7 -9 6 -13 23 -11Q33 -10 34 -7L25 -6Q34 -3 32 0L16 -1L8 1H-15Q-24 1 -21 -10Z',j?'#cd6631':'amber',ink,2.45)
  pen('M-13 -9Q-2 -5 25 -6M-13 -8L17 -1M-16 -7L-3 0','#ae472d',1.25)
  pen('M-6 -9L15 -10',sun,1.1)
 }
 group('carrier')
 pen('M-236 -207H-101L-83 -201M-218 -205L-148 -96L-117 -206M-208 -212H-139','#6d95a2',3.4)
 pen('M-235 -208H-103M-217 -205L-148 -96',ivory,1.4)
 shape('M-237 -207H-226V-192H-237Z','#f46541',ink,2);pen('M-234 -203V-199','#ffc972',2)
 for(let d of ['M-247 -127A104 104 0 0 1 -57 -146','M66 -77A104 104 0 0 1 212 -190']){
  pen(d,ink,7.4);pen(d,'#76c6c3',4.6);pen(d,'#f7e2a4',1.9)
 }
 leg(1)
 group('frame')
 enamel('M-148 -96L-43 -206L0 -91Z',5.1)
 enamel('M-43 -206H100L0 -91Z',10.1)
 enamel('M94 -225L109 -178Q148 -98 168 -96',7.5)
 pen('M-38 -206H-24M81 -206H94M96 -220L99 -211M85 -188L80 -182M-38 -193L-35 -185',brass,8.5)
 pen('M-13 -206H-5M56 -206H67M72 -206H74',blue,5)
 pen('M-43 -206L-56 -241M94 -225L89 -243L119 -258',ink,9)
 pen('M-43 -206L-56 -241M94 -225L89 -243L119 -258','#bde1dc',4.3)
 group('saddle')
 shape('M-93 -245C-85 -257 -49 -250 -18 -248Q-9 -246 -16 -239C-49 -238 -54 -224 -79 -231Q-90 -233 -93 -245Z','#a45135',ink,3)
 pen('M-88 -244Q-74 -250 -26 -245','#faca7e',2)
 for(let n=0;n<3;n++)disc(-82+7*n,-238,1.5,ivory)
 group('drive')
 const loop='M-149 -109L-1 -119A28 28 0 1 1 -1 -63L-149 -83A13 13 0 0 1 -149 -109Z'
 pen(loop,ink,5.2);pen(loop,'#aeb2a2',2.65);pen(loop,ink,.78)
 disc(-148,-96,10,'#95583b',ink,1.7);disc(-148,-96,6,brass,ivory,1);disc(-148,-96,2.6,ink)
 group('drive',turn(0,bb,p.legs[0].phi))
 disc(0,0,24.5,null,ink,6.5);disc(0,0,24.5,null,brass,3)
 for(let n=0;n<5;n++){
  const a=n*TAU/5,co=t=>f(24*Math.cos(a+t))+' '+f(24*Math.sin(a+t))
  shape('M0 0L'+co(-.13)+'L'+co(.045)+'Z','#e8aa63',ink,1)
 }
 leg(0);group('drive')
 disc(0,bb,7.2,'brass',ink,2);disc(0,bb,3.1,ink)
 group('bell')
 pen('M112 -255C175 -260 120 -204 157 -185','#8ab5c1',1.75)
 shape('M113 -219L137 -225L141 -208L113 -209Z','#227885',ink,2.2)
 disc(139,-216,4.6,'#ffe399',ink,1.9,9);pen('M139 -220V-215',ivory,1.8)
 const bar='M110 -254Q139 -266 128 -278Q125 -286 112 -282L90 -280'
 pen(bar,ink,8.3);pen(bar,'#cbe7df',4.5);pen('M86 -280H107',ink,12.6);pen('M87 -280H105','#c86d3a',7.7)
 shape('M114 -281Q116 -301 131 -299Q141 -298 142 -282Z','#ffba55',ink,2.7)
 pen('M112 -282H144',ink,3.8);disc(129,-300,3,brass,ink,1);pen('M120 -289Q122 -294 126 -294',ivory,2.2)
 plumage(p,group,shape,pen,disc)
 return records
}
function plumage(p,group,shape,pen,disc){
 const body=turn(-49,-244+p.bounce,p.lean,-49,-244)
 const face=product(body,turn(35,-420,p.nod,35,-420))
 group('tail',body)
 shape('M-93 -272C-154 -261 -194 -272 -222 -295L-202 -295Q-225 -303 -239 -323Q-189 -303 -151 -317Z','flight',ink,3)
 pen('M-224 -314Q-187 -291 -157 -294M-209 -290Q-180 -277 -157 -279','#83d5dc',1.65)
 group('mantle',body)
 shape('M-206 -333C-154 -320 -113 -362 -41 -354Q1 -349 -3 -378C-11 -415 -18 -443 3 -468Q18 -486 56 -483Q93 -481 97 -442C96 -411 67 -401 50 -404C58 -385 89 -353 76 -311C59 -255 -7 -229 -73 -246C-133 -249 -171 -280 -206 -333Z','pearl',ink,4.3)
 shape('M-167 -294Q-123 -262 -71 -274Q-14 -240 56 -279C25 -241 -46 -222 -123 -263Z','#5896a8')
 shape('M-130 -275Q-94 -252 -60 -259C-16 -244 21 -259 51 -276Q-2 -225 -97 -256Z','#a9d6da')
 shape('M11 -443Q26 -427 44 -421Q22 -404 47 -376C65 -349 68 -319 47 -301C60 -353 -8 -365 11 -443Z','#6dabbc')
 shape('M15 -424Q18 -384 39 -363Q10 -382 11 -414L8 -393Q-1 -409 6 -430Z','#b9e0df')
 shape('M-21 -354C29 -364 -9 -409 2 -435Q-12 -387 28 -373L22 -371Q36 -360 35 -346L19 -361L21 -352L6 -359Q-4 -350 -21 -354Z',ivory)
 pen('M53 -323Q67 -344 44 -376M7 -367Q18 -362 23 -352M-101 -260Q-82 -251 -66 -253','#fdfae8',2.1)
 group('primaries',body)
 shape('M-229 -340C-123 -316 -111 -382 -36 -349Q7 -328 -18 -298C-51 -267 -123 -268 -196 -305L-182 -306Q-206 -313 -229 -340Z','flight',ink,3.3)
 for(let j=0;j<6;j++){
  let x=-220+j*13,y=-334+j*9.1
  const d='M'+x+' '+f(y)+'q43 12 98 -9q-33 34 -98 9Z'
  shape(d,['#245378','#28668a','#2e7e98','#438ca0','#70b1b7','#85c8ca'][j],blue,1.3)
  pen('M'+(x+8)+' '+f(y+2.7)+'q29 7 65 -3','#a7e6dd',1.03)
 }
 group('wing',body)
 shape('M-179 -323C-114 -330 -81 -374 -19 -347C10 -334 4 -304 -26 -291Q-55 -279 -83 -284L-74 -290Q-98 -284 -126 -290L-109 -296Q-137 -295 -160 -304L-137 -307Q-167 -311 -179 -323Z','silk',blue,2.35)
 shape('M-165 -319C-88 -339 -70 -367 -23 -345Q1 -332 -12 -314Q-26 -298 -55 -305L-42 -312Q-58 -303 -79 -305L-62 -315Q-95 -302 -116 -309L-93 -317Q-123 -308 -165 -319Z','shell')
 group('barbs',body)
 for(let j=0;j<6;j++){
  const x=-153+j*17,y=-318-6*Math.sin(j*.53)
  pen('M'+x+' '+f(y)+'q19 2 38 -9q-9 10 -24 13','#508396',1.15)
  pen('M'+(x+5)+' '+f(y+3)+'q19 -1 30 -8','#fff9dd',1.12)
 }
 for(let j=0;j<5;j++)pen('M'+(-112+j*18)+' '+(-300+j*1.5)+'q14 0 23 -10','#5492ab',1.4)
 pen('M-136 -327C-93 -340 -58 -366 -23 -343M-57 -335Q-36 -337 -27 -330','#ffffed',2.7)
 group('flipper')
 shape('M-19 -345C11 -330 17 -314 37 -303Q62 -285 90 -289L103 -284Q105 -281 96 -280L106 -277Q101 -273 95 -274Q94 -269 86 -270L74 -273C24 -269 15 -288 -21 -294Q-48 -302 -42 -322Q-39 -338 -19 -345Z','shell',blue,2.8)
 shape('M-37 -326Q-13 -305 21 -301Q54 -279 81 -278Q38 -274 12 -291Q-35 -297 -37 -326Z','#90bac7')
 pen('M-27 -323Q-12 -304 11 -303M1 -315Q21 -297 36 -294M64 -282L88 -278M69 -279L87 -274','#508da3',1.46)
 pen('M-22 -338Q0 -325 6 -315M25 -306Q49 -285 80 -286','#fffef0',2.45)
 group('crest',face)
 // A lifted tip is the only freely moving crest feather.
 shape('M-8 -437Q-14 -450 -5 -462L-33 '+f(-446+p.lift)+'Q-26 -463 2 -475Q-25 -469 -48 '+f(-473+p.lift*1.7)+'C-17 -480 -19 -495 23 -498C61 -507 92 -485 96 -450Q92 -419 66 -410C34 -402 13 -419 6 -435L5 -419Q-8 -429 -5 -446Z','cheek',ink,3.8)
 shape('M-40 '+f(-473+p.lift*1.7)+'C-21 -479 0 -492 19 -492Q-3 -483 -8 -476Q-20 -471 -40 '+f(-473+p.lift*1.7)+'Z','#f6c16c')
 shape('M-24 -453Q-1 -474 24 -475Q-3 -461 -4 -433L-6 -457Z','#7fb5c4')
 pen('M1 -481Q13 -490 35 -490M-1 -467Q11 -477 25 -479','#fffcdf',2)
 pen('M8 -453Q9 -427 35 -419M15 -443Q19 -431 31 -427','#7caeb9',1.42)
 group('pouch',face)
 shape('M65 -440C107 -422 222 -430 294 -408C253 -391 218 -367 165 -357Q106 -341 86 -386Q75 -412 65 -440Z','throat',ink,3.65)
 shape('M88 -412C107 -351 158 -358 239 -387Q161 -345 122 -361Q95 -372 88 -412Z','#dd5031')
 for(let j=0;j<8;j++){
  const x=83+j*2.3,y=-421+j*3.3
  pen('M'+f(x)+' '+f(y)+'Q'+f(111+j*1.05)+' '+f(-410+10*j)+' '+f(278-j*6.5)+' '+f(-405+3.1*j),j%2?'#e87536':'#ffda82',j%2?1:1.2)
 }
 pen('M112 -372C152 -347 207 -380 252 -392','#ffc768',1.9)
 group('bill',face)
 shape('M57 -451Q77 -469 103 -457C159 -444 251 -443 298 -421Q318 -412 305 -393L300 -388L292 -405Q195 -419 119 -419Q75 -419 61 -430Z','saffron',ink,3.7)
 shape('M87 -454Q135 -443 199 -439L262 -427L185 -433L106 -445Z','#fff3ac')
 shape('M278 -426Q316 -422 309 -401L301 -389L294 -406L280 -409Q293 -414 278 -426Z','#f25f33',ink,1.9)
 pen('M82 -433Q170 -429 290 -413M118 -440L150 -435','#aa4b2e',1.55)
 pen('M83 -425Q201 -422 277 -411','#ffe491',1.65)
 disc(105,-447,5.5,'#95432e',null,1,1.8)
 group('eye',face)
 shape('M25 -454Q35 -475 58 -471Q76 -468 87 -455Q64 -454 61 -436Q50 -426 37 -435Z','#206477',ink,2.35)
 shape('M29 -455Q44 -470 68 -463Q54 -457 50 -439Q36 -435 29 -455Z','#64cdd0')
 group('eye',face)
 const e=p.blink
 disc(48,-454,12.3,ivory,ink,2.8,11.7*e)
 if(e>.16){
  disc(50,-454,8.7,'#f8b646',ink,1.2,8.7*e);disc(52,-454,5.4,ink,null,1,5.6*e)
  disc(54,-454-3*e,2.35,'#ffffff',null,1,2.35*e);disc(50,-454+2.4*e,.9,ice)
 }else for(let j=0;j<4;j++)pen('M38 -454Q48 -451 58 -454',ink,1.7)
 pen('M30 -470Q47 -481 62 -473',ink,2.5)
 group('highlights',face)
 pen('M104 -456Q153 -445 194 -443M285 -422Q306 -418 306 -409','#fff8d7',2.15)
 pen('M16 -487Q42 -502 70 -484','#fffdf0',2.2)
}
export const color=x=>!x?'none':x[0]==='#'?x:'url(#'+x+')'
export function attributes(r){
 const a={id:r.id,d:r.d,fill:color(r.fill)}
 if(r.stroke)Object.assign(a,{stroke:color(r.stroke),'stroke-width':r.w})
 if(r.m)a.transform='matrix('+r.m.join(' ')+')'
 return a
}
export function svgAt(p){
 const defs=Object.entries(pigments).map(([id,[x1,y1,x2,y2,...stops]])=>
  '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+stops.map((c,i)=>'<stop offset="'+i/(stops.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>').join('\n')
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1232" height="1120" viewBox="-277 -531 616 560" stroke-linecap="round" stroke-linejoin="round">\n<title>6000年鹈鹕 · 代码美学</title>\n<defs>'+defs+'</defs>\n'+artwork(p).map(r=>'<path '+Object.entries(attributes(r)).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('\n')+'\n</svg>\n'
}
