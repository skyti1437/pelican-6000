import {path,oval,dot,line,alpha,TAU,withState} from '../../kit/pen.js'
import {smooth,clamp,mix} from '../../beat/timeline.js'
import {at,form,mark,block,black,char,white,jade,mint,red,vermilion,brown,ochre,pale,bead,flower,spiral,shell} from './marks.js'

const skin='#d39969',shade='#b16b43',rouge='#aa462b',CX=747
export function tally(u){return Math.min(6,Math.max(0,Math.floor(u)))}
function target(n){
 if(n<=0)return [793,156]
 if(n===5)return [679,186]
 if(n===6)return [CX,139]
 return [CX+21*(n-1),164]
}
function writing(u){
 const n=tally(u),t=u-n,w=clamp(t)
 let [a,b]=target(n),[x,y]=target(Math.min(6,n+1))
 if(n===5)a+=137*smooth(0,.36,w)
 const p=smooth(n===4?.34:.51,.88,w)
 const lift=n<1?1-smooth(.6,1,u):n===6?smooth(.02,.18,t):smooth(n===5?.33:.045,n===5?.48:.30,w)*(1-smooth(.73,.985,w))
 return [mix(a,x,p)+lift*(n===6?89:24),mix(b,y,p)+lift*(n===6?-6:27),lift]
}
function inkDot(c,x,y,z,a=0){
 at(c,x,y,z,a,g=>{
  form(g,'M-15 -5 Q-13 -16 -2 -16 Q10 -18 15 -8 Q20 2 13 10 Q8 18 -4 16 Q-19 15 -15 -5Z',black,1.4)
  mark(g,'M-10 -7 q3 -5 8 -5',1.3,'#6d5945')
 })
}
export function number(c,u){
 const n=tally(u),t=u-n
 // Each inscription changes on the completed turn, never in anticipation of the pen.
 if(n===0){shell(c,CX,165,1.18);return}
 const press=1+.124*Math.sin(Math.PI*smooth(0,.21,t))
 if(n<5){
  const shift=n<4?-21*smooth(.68,.99,t):0
  for(let i=0;i<n;i++)inkDot(c,CX+(2*i-n+1)*21+shift,163+Math.sin(i*3.7)*1.4,i===n-1?press:1,.14*i)
 }else{
  form(c,'M675 172 Q699 169 733 172 Q783 173 818 170 Q823 178 820 197 Q780 201 747 198 Q712 197 674 200 Q671 183 675 172Z',black,1.45)
  mark(c,'M681 177 Q729 175 752 178',1.55,'#594836')
  if(n===6)inkDot(c,CX,139,press)
 }
}
function crown(g){
 // Knotted hair and a long quetzal feather turn against the forehead's steep incline.
 form(g,'M-63 -133 C-88 -177 -77 -214 -40 -225 Q-1 -244 44 -213 Q77 -194 80 -142 Q107 -100 72 -44 L22 -67Z',black,4.3)
 for(let j=0;j<8;j++)mark(g,'M'+(-69+j*7)+' -164 q-5 -46 27 -53 q58 -6 67 62',2.15,j%3?'#66533e':pale)
 form(g,'M-53 -214 Q-87 -264 -53 -278 Q-27 -290 -6 -275 Q9 -311 46 -290 Q73 -262 29 -225 L2 -205Z',black,4.3)
 mark(g,'M-44 -229 C-74 -260 -49 -289 -16 -261 Q-10 -252 2 -266 Q36 -313 48 -267 Q47 -248 19 -225 M-28 -227 Q-58 -270 -39 -269 Q-21 -267 -6 -244 Q32 -295 39 -265 Q37 -252 6 -227',2.9,white)
 form(g,'M-49 -226 Q-21 -220 12 -236 L31 -215 Q2 -192 -44 -201Z',red,3.95)
 for(let j=0;j<4;j++)line(g,-39+j*15,-223-j,-35+j*15,-204-j*2,white,3.4)
 for(let j=0;j<4;j++){
  let x=174+j*10,y=-305+j*35
  form(g,'M-1 -215 C52 '+(y-20)+' 118 '+(y-34)+' '+x+' '+y+' Q138 '+(y-3)+' 27 -200Z',j%2?white:jade,3.3)
  mark(g,'M12 -212 Q83 '+(y-18)+' '+(x-16)+' '+(y-4),2.35)
 }
 form(g,'M30 -202 Q85 -217 105 -184 C145 -110 80 -96 115 -57 C159 -33 175 -9 163 26 Q147 -5 123 -10 Q112 -16 101 -21 Q93 2 70 17 Q86 -12 66 -63 L50 -125Z',black,4)
 for(let i=0;i<5;i++)mark(g,'M'+(48+i*6)+' -194 Q'+(102+i*5)+' -159 '+(80+i*4)+' -105 Q'+(62+i*4)+' -61 '+(93+i*5)+' -41',2.1,i%2?mint:pale)
 form(g,'M-86 -173 Q-50 -214 12 -207 Q41 -202 62 -172 L47 -150 Q12 -184 -65 -154Z',white,4.2)
 for(let j=-2;j<3;j++)bead(g,-11+j*23,-184+3*j*j,10.5,j%2?red:jade)
 form(g,'M-82 -148 Q-119 -165 -92 -190 Q-72 -202 -57 -180 L-37 -148Z',jade,3.7)
 spiral(g,-77,-173,12.8,-1)
 flower(g,57,-173,29)
}
function profile(g){
 form(g,'M-66 -172 Q-8 -187 28 -154 Q50 -133 32 -95 L20 -46 L38 -11 Q8 10 -24 -13 L-27 -47 Q-53 -39 -62 -52 Q-70 -57 -65 -68 L-79 -72 L-75 -81 L-86 -88 L-81 -96 Q-124 -92 -115 -109 Q-89 -117 -84 -139 L-80 -148Z',skin,4.8)
 path(g,'M-114 -108 Q-88 -112 -80 -124 L-82 -107 L-73 -99 Q-86 -96 -97 -102Z',shade)
 mark(g,'M-97 -100 Q-92 -109 -86 -103 M-80 -85 Q-65 -91 -57 -82 M-74 -77 L-55 -77 M-58 -58 Q-42 -57 -25 -68',2.8)
 form(g,'M-80 -86 Q-70 -94 -59 -83 L-72 -81 Q-60 -80 -63 -74 Q-71 -71 -78 -77Z',red,1.9)
 form(g,'M-83 -140 Q-69 -165 -35 -156 Q-22 -154 -17 -143 Q-52 -150 -83 -129Z',black,2.05)
 path(g,'M-35 -120 L-28 -100 L-53 -105 Q-53 -116 -35 -120Z',red)
 mark(g,'M-48 -99 L-36 -92 L-26 -96 M-51 -95 L-41 -87 M-28 -90 L-18 -86',2.4)
 form(g,'M4 -134 Q27 -146 38 -128 L34 -93 Q11 -77 -1 -108Z',shade,3.7)
 spiral(g,17,-117,12.6)
 bead(g,23,-87,28,jade)
 dot(g,25,-88,5,red)
 form(g,'M11 -60 L13 -34 Q21 -25 31 -34 L34 -62Z',white,3.5)
 bead(g,22,-44,7,red)
}
function face(c,u){
 const tempo=u-Math.floor(u),tilt=-.11+.117*smooth(.12,.49,tempo)*(1-smooth(.52,.98,tempo))
 at(c,0,-21,1,tilt,g=>{
  g.translate(0,21)
  block(g,'profile',[-135,-350,366,390],h=>{crown(h);profile(h)})
  const blink=Math.min(1,.05+Math.abs((u+.3)%2.37-1.78)*12)
  at(g,-58,-130,1,0,h=>{
   form(h,'M-23 6 Q-12 -19 9 -12 L27 -7 Q13 15 -9 10Z',white,3.45)
   oval(h,-7+3*Math.sin(tempo*TAU),-2-3*Math.cos(tempo*TAU),7,8,black)
   dot(h,-10+3*Math.sin(tempo*TAU),-5-3*Math.cos(tempo*TAU),1.75,white)
  },blink)
 })
}
function haunch(g){
 // A woven mat and a folded leg under a tied cotton mantle.
 form(g,'M-181 348 Q-138 331 -83 330 L134 336 L163 355 L159 383 Q-36 372 -183 383Z',ochre,4)
 for(let j=0;j<22;j++){
  let x=-173+15*j
  mark(g,'M'+x+' 367 l13 -13 l12 11 l-12 10Z',2.9,j%3?black:white)
 }
 form(g,'M-10 198 Q-95 153 -135 190 Q-154 218 -132 245 L-84 309 L-147 326 Q-174 337 -144 345 L-48 345 Q-27 338 -42 307 L-69 240 L-16 266Z',skin,4.75)
 form(g,'M76 175 Q138 183 132 237 Q127 275 78 280 Q28 287 -16 295 Q-47 299 -59 314 Q-68 351 -38 352 L73 344 Q124 332 135 285 Q125 279 112 286 L94 302 Q72 309 55 304 Q156 280 137 210 Q129 184 76 175Z',skin,4.35)
 for(let j=0;j<5;j++)mark(g,'M'+(-145+j*8)+' 329 l-1 12',2.2)
 form(g,'M-98 294 L-51 276 L-39 301 L-84 315Z',jade,4.1)
 for(let i=0;i<4;i++)line(g,-91+i*10,293-i*4,-82+i*10,311-i*4,black,2.3)
 form(g,'M-15 -31 Q31 -44 69 -14 C103 18 57 87 94 142 Q124 176 132 205 Q147 247 69 275 L-13 282 L-48 250 L-95 266 L-109 218 Q-79 176 -26 176 L-30 139 Q-49 112 -49 77 Q-73 61 -63 35 Q-48 -12 -15 -31Z',skin,4.6)
 form(g,'M41 7 Q86 14 68 68 Q72 127 110 160 L78 178 Q43 113 47 84 Q5 95 -14 65Z',shade,2.8)
 form(g,'M-28 140 Q36 163 95 130 L129 185 L87 204 L105 259 Q58 282 -21 294 L-54 249 L-95 261 L-118 201 Q-82 177 -25 176Z',white,4.1)
 form(g,'M-36 133 Q36 157 99 120 L111 146 Q51 181 -37 161Z',red,3.9)
 for(let j=0;j<8;j++)bead(g,-24+j*17,149+4*Math.sin(j*.62)-j*j*.27,7.45,white)
 form(g,'M-34 169 L54 177 L84 259 L18 277Z',black,3.95)
 for(let j=0;j<5;j++)mark(g,'M'+(-24+j*12)+' 181 l41 79',3.5,j%2?jade:white)
 for(let j=0;j<4;j++)mark(g,'M'+(-94+j*18)+' '+(207-j*4)+' l8 19 l-7 9 l17 8 l5 19',2.9)
 form(g,'M89 142 Q149 121 151 162 Q150 194 120 196 Q147 236 128 267 Q111 233 90 216 L68 233 L57 187Z',red,4)
 spiral(g,119,168,17,1,.5,white)
 form(g,'M66 220 L105 225 L116 254 L103 277 L121 283 L82 302Z',white,4.1)
 for(let i=0;i<4;i++)mark(g,'M'+(80+9*i)+' '+(274-6*i)+' l-9 42 l15 7',3.15)
}
function collar(g){
 form(g,'M-55 1 Q-8 28 47 -18 L65 5 Q-9 67 -72 18Z',black,4.3)
 for(let j=0;j<8;j++)bead(g,-57+j*15,10+19*Math.sin(j*.49)-j*1.95,10.8,j%2?jade:mint)
 form(g,'M-25 40 Q-44 85 -15 83 L1 68 L-7 44Z',jade,3.4)
 spiral(g,-20,59,11,-1)
}
function bowl(g){
 form(g,'M34 12 Q71 0 67 45 L60 104 Q55 122 37 130 Q-12 146 -84 112 L-81 91 Q-21 97 29 90 Q27 72 23 57Z',skin,4.9)
 form(g,'M-63 87 L-32 90 L-39 130 L-66 122Z',white,3.8)
 for(let i=0;i<3;i++)line(g,-58+i*10,92,-63+i*10,123,i%2?jade:black,4.5)
 form(g,'M-71 90 Q-106 76 -120 81 Q-137 74 -147 82 Q-162 91 -150 106 Q-142 118 -120 119 Q-104 130 -74 120Z',skin,4.1)
 form(g,'M-156 56 Q-163 75 -141 103 L-95 102 Q-78 83 -82 55Z',white,4)
 oval(g,-119,55,37,10,black,black,3)
 mark(g,'M-152 71 Q-120 83 -89 69 M-147 85 Q-116 97 -95 82',3.6,red)
 form(g,'M-90 89 Q-119 88 -129 107 Q-134 120 -113 117 L-82 109',skin,3.9)
 mark(g,'M-122 110 L-101 105 M-127 106 L-104 99',2.3)
 flower(g,43,26,21.5)
}
function brush(g,u){
 const [X,Y,lift]=writing(u)
 const x=X-1080,y=Y-401,a=.45+.114*lift-.16*smooth(4.18,4.87,u)
 const wx=x+138*Math.cos(a),wy=y+138*Math.sin(a)
 const qx=-128+(wx+185)*.22,qy=-18+lift*13
 form(g,'M-35 -9 Q-65 -2 '+(qx+9)+' '+(qy-14)+' Q'+(qx-6)+' '+(qy-23)+' '+(wx+11)+' '+(wy-3)+' L'+(wx-7)+' '+(wy+6)+' Q'+(qx-25)+' '+(qy+10)+' '+(qx+3)+' '+(qy+17)+' Q-64 52 -21 33Z',skin,4.45)
 at(g,wx+(qx-wx)*.25,wy+(qy-wy)*.25,1,Math.atan2(qy-wy,qx-wx),h=>{
  form(h,'M-13 -15 L14 -17 L11 15 L-14 13Z',jade,3.7)
  line(h,-5,-14,-5,12,white,4);line(h,3,-14,3,12,black,3.2)
 })
 at(g,x,y,1,a,h=>{
  form(h,'M3 0 Q13 -9 28 -6 L175 -4 L178 2 L24 5 Q12 6 3 0Z',ochre,3.3)
  path(h,'M-4 0 Q17 -9 31 -6 L28 5 Q11 8 -4 0Z',black)
  for(let k=0;k<3;k++)line(h,33+6*k,-5,33+6*k,4,k===1?red:black,2.7)
  form(h,'M133 -4 Q127 -22 114 -21 Q103 -21 112 -12 L117 -4 Q96 -9 95 1 Q95 8 100 9 Q105 21 123 19 L147 10 L153 -4Z',skin,3.7)
  mark(h,'M100 8 Q109 11 122 7 M105 14 Q116 16 130 10 M115 -4 L128 2',2.35)
 })
}
export function clerk(c,s){
 at(c,1080,401,1,0,g=>{
  block(g,'seated',[-194,-52,369,452],haunch)
  brush(g,s.u)
  at(g,-12,4,1,.21*smooth(3.77,4.93,s.u),h=>{h.translate(12,-4);face(h,s.u)})
  block(g,'mantle',[-175,-34,263,196],h=>{collar(h);bowl(h)})
 })
}
