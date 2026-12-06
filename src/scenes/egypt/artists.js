import {path,line,oval,dot,rect,alpha,withState,sheet} from '../../kit/pen.js'
import {mix,smooth} from '../../beat/timeline.js'
import {at,ring,ink,blue,sea,aqua,gold,sun,clay,brick,ivory,white,copper,collar,lotus,brushCurve} from './motif.js'
const sienna='#bb522d',ochre='#c56537',shade='#8c3321',kohl='#1a2529',fold='#ba9765'
function head(c,alt,look,u){
 const skin=alt?ochre:sienna
 path(c,'M-22 93 Q-14 77 -24 58 L-20 30 L12 14 L39 24 L44 48 L53 63 L45 65 L45 72 L43 77 Q46 88 36 88 L17 86 L17 108 L-24 114Z',skin,ink,2.5)
 path(c,'M39 34 L43 51 L50 62 L42 62 M31 72 L43 71 L40 74 L35 74',null,shade,1.6)
 path(c,'M22 82 Q31 89 38 88 L19 89Z',ink)
 // The forehead breaks into a profile and the eye stays frontal.
 path(c,'M8 43 Q24 30 39 42 Q24 36 8 46Z',kohl)
 const blink=smooth(.008,.096,Math.abs((u+(alt?1.72:2.64))%3.87-1.24))
 at(c,26,50,1,0,g=>{
  path(g,'M-22 -1 L-11 -1 Q0 -12 13 -1 Q2 8 -10 2Z',white,ink,1.8)
  dot(g,2+look,-1,4.35,kohl);dot(g,1+look,-2.5,1,ivory)
 },.08+.92*blink)
 path(c,'M-39 104 Q-54 82 -50 36 Q-43 -5 0 0 Q35 -1 40 22 L42 34 L12 31 L2 62 L-8 66 L-7 104 Q-21 108 -39 104Z',kohl,ink,2.6)
 for(let j=0;j<8;j++){
  const x=-45+j*5
  path(c,'M'+(x+17)+' 14 Q'+(x-2)+' 43 '+(x+3)+' '+(97+j%2*4),null,j%2?'#355065':'#233841',1.8)
 }
 for(let j=0;j<5;j++)path(c,'M'+(-43+2*j)+' '+(46+j*12)+' l8 4 l8 -3 l8 4 l8 -3',null,'#517477',1.15)
 if(alt){
  path(c,'M-45 19 Q1 9 39 22 L41 31 Q0 22 -49 32Z',ivory,ink,1.9)
  path(c,'M-48 24 Q-10 16 39 26',null,clay,3)
  path(c,'M-43 24 Q-68 41 -73 76 L-66 72 L-64 108 Q-58 66 -43 24Z',ivory,ink,1.6)
  path(c,'M-44 27 Q-58 52 -59 65',null,clay,2.2)
 }else{
  path(c,'M-47 25 Q-2 18 40 25 L41 35 Q-5 26 -50 35Z',gold,ink,2)
  for(let i=0;i<11;i++)dot(c,-42+i*7.7,29-2.3*Math.sin(i*.36),2.4,i%2?blue:sea)
  lotus(c,-40,30,.47,-.77,blue)
 }
 oval(c,-1,61,6,9,skin,ink,1.8,-.22)
 path(c,'M1 65 Q5 50 -5 59 L-2 62',null,shade,1.4)
 dot(c,0,71,5.8,sun,ink,1.7);dot(c,0,71,2.5,sea)
 if(!alt)path(c,'M0 76 L6 88 L0 94 L-6 88Z',gold,ink,1.5)
}
function torso(c,z){
 const col=z?ochre:sienna
 path(c,'M-21 79 L16 79 Q14 101 39 111 Q66 115 57 153 L39 171 Q24 215 39 240 L38 255 Q1 269 -49 246 Q-34 220 -38 194 L-61 144 Q-72 106 -22 103Z',col,ink,2.8)
 path(c,'M-46 135 Q-22 141 -2 129 Q12 155 47 144 M30 167 Q15 171 5 167 M-44 160 Q-22 173 -10 165',null,shade,1.65)
 path(c,'M10 222 q4 5 5 -2',null,shade,2)
 path(c,'M-50 144 L-38 190 Q-33 224 -44 243 L-30 249 Q-24 204 -38 174Z',shade)
}
function cuff(c,x,y,a,w=1){
 at(c,x,y,w,a,g=>{
  path(g,'M-7 -11 H7 V11 H-7Z',gold,ink,1.75)
  line(g,0,-10,0,10,blue,5.2);dot(g,0,0,2.2,aqua)
 })
}
function arm(c,x,y,a,b,w,v,colour){
 const segment=(x,y,a,b,h,t)=>{
  let r=Math.atan2(b-y,a-x),k=Math.hypot(b-y,a-x)
  at(c,x,y,1,r,g=>{
   path(g,'M0 '+(-h)+' C'+(k*.55)+' '+(-h-3)+' '+(k*.61)+' '+(-t+1)+' '+k+' '+(-t)+' A'+t+' '+t+' 0 0 1 '+k+' '+t+' Q'+(k*.4)+' '+(h+3)+' 0 '+h+' A'+h+' '+h+' 0 0 1 0 '+(-h)+'Z',colour,ink,2.4)
  })
 }
 segment(x,y,a,b,16,10.1);segment(a,b,w,v,10.1,6.7)
 dot(c,a,b,9.3,colour)
 cuff(c,w+(a-w)*.145,v+(b-v)*.145,Math.atan2(v-b,w-a),.93)
}
function fingers(c,x,y,angle,hue){
 at(c,x,y,1,angle,g=>{
  path(g,'M-5 -6 Q2 -10 14 -10 L23 -8 L22 -3 L25 1 L21 8 L8 10 L-7 6Z',hue,ink,2)
  path(g,'M-4 -6 Q2 -14 18 -15 Q22 -12 14 -9 L7 -6',hue,ink,1.6)
  for(let j=0;j<3;j++)line(g,13,-5+4*j,22,-5+4*j,shade,1.35)
 })
}
function palette(c,x,y,a,z){
 at(c,x,y,z,a,g=>{
  ring(g,-44,-11,111,22,5,gold,ink,2.5)
  for(let j=0;j<5;j++){
   dot(g,-32+j*15,0,5.8,[clay,ivory,blue,sea,ink][j],ink,1.5)
  }
  for(let j=0;j<2;j++)line(g,42,-3+6*j,58,-3+6*j,j?ink:brick,2.1)
  path(g,'M26 -10 L58 -45 M44 -11 L70 -35',null,brick,3)
  path(g,'M55 -42 L65 -56 L62 -44Z M65 -31 L76 -42 L71 -33Z',ink)
 })
}
function stride(c){
 path(c,'M-45 300 Q9 286 -1 340 L-35 418 Q-40 437 -49 448 L-77 511 L-42 525 Q-32 532 -46 534 H-101 Q-111 532 -106 521 L-90 486 Q-84 441 -71 420 Q-76 363 -45 300Z',shade,ink,2.6)
 path(c,'M9 310 L64 326 L87 397 Q96 406 93 426 L116 510 Q120 519 146 523 Q162 527 158 534 H89 Q81 534 86 519 Q87 474 63 433 L47 412 Q21 373 9 310Z',sienna,ink,2.7)
 path(c,'M65 412 Q77 417 88 408 M96 513 L109 512 M-99 513 L-80 513',null,shade,2)
 path(c,'M86 496 L111 491 L113 499 L87 504Z M-95 495 L-72 502 L-76 509 L-99 503Z',gold,ink,1.7)
 path(c,'M88 500 L111 495 M-95 499 L-77 505',null,blue,2.6)
 for(let j=0;j<4;j++){line(c,155-5*j,530,154-j*5,534,ink,1.2);line(c,-45-4*j,530,-45-j*4,534,ink,1.3)}
 path(c,'M-51 235 Q-15 244 37 229 L87 351 Q45 384 -67 355 Q-75 280 -51 235Z',white,ink,3)
 path(c,'M34 239 Q19 276 -7 355 L90 346Z',ivory,ink,1.65)
 for(let i=0;i<13;i++)path(c,'M'+(-35+i*5)+' 249 Q'+(-62+i*7)+' 312 '+(-54+i*10)+' '+(349+11*Math.sin(i*.28)),null,fold,1.35)
 path(c,'M-53 232 Q0 248 40 229 L44 245 Q19 258 -55 246Z',blue,ink,2)
 path(c,'M-52 239 Q-5 249 41 236 M-62 351 Q18 376 83 343',null,gold,3.3)
 path(c,'M32 241 L23 335 L50 334 L42 245Z',gold,ink,2.15)
 for(let i=0;i<7;i++)line(c,31-i*.69,255+11*i,43+i*.51,254+11*i,i%2?sea:brick,4)
}
function standing(c,u){
 const lift=smooth(.55,2.23,u)*(1-smooth(3.58,4.82,u))
 const reach=smooth(2.23,2.95,u)*(1-smooth(3.32,3.92,u))
 const x=151+lift*26,y=154-64*lift-6*reach
 at(c,5,268,1,0,g=>{
  arm(g,40,129,92,170-20*lift,x,y,shade)
  at(g,x+10,y,1,.49*(1-lift)-.08*reach,h=>{
   path(h,'M-4 -78 H4 V163 H-4Z',gold,ink,2.1)
   for(let k=0;k<30;k++)line(h,-3,-72+7.7*k,k%4===0?6:1,-72+7.7*k,k%4===0?brick:ink,1.5)
   path(h,'M-14 -77 H16 V-71 H-14Z M-11 156 H14 V164 H-11Z',blue,ink,1.6)
  })
  fingers(g,x,y,-.33,shade)
  torso(g,0);stride(g)
  at(g,0,89,1,-.12*lift+.034*Math.sin(4*u),h=>{h.translate(0,-89);head(h,false,2.3-1.7*lift,u)})
  collar(g,-2,91,.96,-.05)
  arm(g,-46,132,-12,216,76,205+6*lift,sienna)
  palette(g,103,195+6*lift,-.16,.98)
  fingers(g,71,208+6*lift,-.26,sienna)
 })
}
function kneel(c){
 // One calf lies under the linen. The nearer knee is raised for the palette.
 path(c,'M-43 273 L3 313 L84 373 Q88 405 40 418 L-107 419 Q-149 420 -159 422 Q-170 417 -157 403 L-120 391 L-131 384 L-111 365 L-64 372 L-3 366Z',shade,ink,2.9)
 path(c,'M30 243 Q63 229 110 236 Q140 237 140 254 Q132 320 147 387 L182 408 Q194 416 184 421 L128 421 Q111 422 114 404 Q117 342 91 293 L14 301Z',ochre,ink,2.8)
 path(c,'M99 271 Q121 274 135 259 M118 391 Q132 398 144 391',null,shade,1.9)
 path(c,'M-49 234 Q-10 248 40 228 L101 235 Q122 273 78 367 Q26 406 -48 379 Q-80 342 -49 234Z',white,ink,3)
 path(c,'M-50 252 Q-4 288 100 244 Q109 266 76 352 Q-11 324 -50 252Z',ivory,ink,1.9)
 for(let j=0;j<10;j++){
  path(c,'M'+(-45+j*5)+' 262 Q'+(-18+j*7)+' '+(372-j*9)+' '+(69+j*3)+' '+(369-j*12),null,fold,1.65)
 }
 path(c,'M-49 232 Q-10 252 45 228 L47 241 Q-9 262 -52 246Z',sea,ink,2.3)
 path(c,'M-45 239 Q-6 255 45 234 M-44 375 Q-10 397 31 381',null,gold,3)
 for(let j=0;j<4;j++)line(c,182-j*5,416,181-j*5,420,ink,1.25)
}
function painter(c,s,front=false){
 const u=s.u
 const up=smooth(1.52,2.62,u)*(1-smooth(3.23,4.20,u))
 const guide=smooth(2.32,2.70,u)*(1-smooth(3.30,3.59,u))
 const sweep=smooth(2.70,3.30,u),lean=.035*Math.sin(u*3.44)-up*.12
 const x=125+up*47+guide*(43-31*sweep),y=126-up*46-26*guide+sweep*16
 const trace=brushCurve(sweep)
 const tipX=mix(x+74,1037-s.x-trace.x,guide),tipY=mix(y-35,s.y+s.p.bounce+trace.y-373,guide)
 if(front&&guide===0)return
 at(c,1037,373,-1,0,g=>{
  if(!front)arm(g,39,133,106,159-29*up,x,y,shade)
  line(g,x-31,y+20,tipX,tipY,ink,5)
  line(g,x-30,y+19,tipX,tipY,gold,2.35)
  const angle=Math.atan2(tipY-y,tipX-x)
  at(g,tipX,tipY,1,angle,h=>path(h,'M-18 -4 Q-11 -5 2 0 Q-7 4 -18 4Z',sun,ink,1.6))
  fingers(g,x,y,-.5,ochre)
  if(front)return
  torso(g,1);kneel(g)
  at(g,0,90,1,lean,h=>{h.translate(0,-90);head(h,true,1.1+up,u)})
  collar(g,0,92,.95,.02)
  arm(g,-43,127,-21,197,63,208,ochre)
  palette(g,87,191,-.05,.94)
  fingers(g,59,207,-.33,ochre)
 },1)
}
// At the edge of the fresco, let old ochre underdrawing show through the moving bicycle.
// Isolate the whole artist first so a fade never reveals the hidden joints of a limb.
let tracing
function register(c,x,amount,draw){
 if(amount>=.9999){draw(c);return}
 if(!tracing)tracing=sheet(470,590,1.18,()=>{})
 const g=tracing.getContext('2d')
 g.clearRect(0,0,470,590)
 withState(g,()=>{
  g.translate(-x,-233);draw(g)
  g.globalCompositeOperation='source-atop'
  g.globalAlpha=.76*(1-amount)
  rect(g,x,233,470,590,copper)
 })
 alpha(c,.21+.79*amount,()=>c.drawImage(tracing,x,233,470,590))
}
export function artists(c,s){
 register(c,-145,smooth(53,345,s.x),g=>standing(g,s.u))
 register(c,742,smooth(83,366,1000-s.x),g=>painter(g,s))
}
export function touch(c,s){painter(c,s,true)}
