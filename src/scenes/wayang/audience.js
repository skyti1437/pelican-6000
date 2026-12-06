import {line,path,dot,oval,alpha,TAU} from '../../kit/pen.js'
import {smooth} from '../../beat/timeline.js'
import {place,cut,draw,carve,punch,etch,boss,brass,ebony,ink,ox,gold} from './leather.js'
// Supporting players are held farther from the kelir. Only their warm
// silhouettes and openwork show. Both face inwards towards the bicycle.
const umber='#41140e',light='#8b3d16'
function torso(c,kind){
 const skirt='M-15 -215 Q-38 -190 -66 -139 L-97 -38 Q-43 -53 -17 -41 Q7 -38 61 -51 Q26 -75 20 -148 L8 -219Z'
 draw(c,skirt,umber,3,ink)
 path(c,'M-22 -210 Q-77 -168 -72 -98 L-135 -71 Q-112 -137 -112 -191 Q-103 -204 -96 -232 Q-104 -180 -82 -200Z',umber)
 carve(c,'M-99 -177 L-93 -121 L-120 -91 Q-99 -123 -99 -177Z M-79 -159 Q-92 -127 -82 -119 L-73 -147Z',1,light)
 for(let i=0;i<5;i++){
  let k=-152+i*21,a=-33-i*8,x=8+4*i
  carve(c,'M'+a+' '+k+' q25 12 '+(x-a)+' -14 L'+x+' '+(k-8)+' Q-8 '+(k+17)+' '+a+' '+(k+6)+'Z',.85,light)
 }
 for(let i=0;i<15;i++)punch(c,g=>dot(g,-73+i*7.6,-55-3.2*Math.sin(i*.44),1.95,ink))
 path(c,'M-60 -56 L-72 -10 Q-83 -5 -87 -1 H-20 Q-10 -6 -43 -15 L-32 -44 M26 -60 L45 -8 L92 -8 L85 -1 H25 L12 -20 L-6 -54Z',umber)
 draw(c,'M-13 -216 Q-28 -254 -15 -285 L5 -318 Q20 -313 27 -301 Q14 -285 7 -273 C35 -252 -4 -222 21 -180 Q-8 -161 -32 -179Z',umber,2.1)
 carve(c,'M-12 -256 Q10 -261 7 -250 L1 -230 Q-4 -254 -12 -248Z',.7,light)
 etch(c,'M-24 -183 L11 -197 M-23 -197 L9 -205 M-7 -265 L11 -269',light,5.1)
 // A sharply cut profile with a long sloping nose.
 path(c,'M-41 -315 Q-60 -351 -27 -383 Q4 -412 43 -377 Q58 -366 49 -341 L83 -308 L48 -322 L50 -311 L38 -310 L49 -304 L46 -292 L16 -303 L8 -290 Q1 -308 -8 -317 Q-20 -334 -41 -315Z',umber)
 carve(c,'M11 -350 Q20 -366 41 -345 Q34 -333 11 -350Z M2 -337 Q16 -332 29 -319 Q10 -319 2 -337Z',0)
 dot(c,31,-347,4.6,umber)
 etch(c,'M-3 -347 Q12 -380 39 -359',light,2.9)
 if(kind){
  draw(c,'M-43 -298 Q-50 -327 -74 -328 Q-57 -335 -56 -344 Q-110 -351 -92 -391 C-76 -412 -52 -370 -69 -369 Q-86 -378 -79 -357 Q-56 -347 -55 -391 Q-49 -428 -13 -427 Q-12 -455 -28 -462 Q28 -448 18 -409 Q34 -399 43 -365Z',umber,2)
  carve(c,'M-43 -377 Q-21 -401 -9 -419 Q-28 -393 -10 -387 Q1 -407 2 -422 Q23 -393 -1 -375Z M-65 -355 Q-33 -361 -47 -335 Q-41 -354 -65 -355Z',1.5,light)
 }else{
  draw(c,'M-45 -317 Q-84 -323 -83 -394 Q-75 -442 -32 -428 Q2 -411 -19 -394 Q-44 -382 -48 -406 Q-55 -382 -23 -375 Q-8 -371 4 -403 Q27 -401 45 -374Z',umber,2)
  carve(c,'M-68 -353 Q-85 -411 -51 -418 Q-26 -420 -28 -401 Q-71 -427 -68 -353Z',1.4,light)
 }
 for(let i=0;i<9;i++)punch(c,g=>dot(g,-38+i*8,-351-Math.sin(.27*i)*29,2.3,ink))
 path(c,'M-45 -354 Q-70 -375 -111 -379 Q-61 -345 -79 -299 L-54 -310 L-44 -277 L-35 -319 L-27 -317Z',umber)
 carve(c,'M-73 -359 Q-56 -354 -49 -330 L-64 -320Z',1,light)
}
function arm(c,from,via,to){
 for(const [a,b] of [[from,via],[via,to]]){
  line(c,...a,...b,umber,10.6)
  line(c,...a,...b,light,1.6)
  dot(c,...a,9.2,umber);dot(c,...a,4.3,light);dot(c,...a,2,ink)
 }
}
function puppet(c,u,kind){
 const t=smooth(1.6+kind*.54,2.46+kind*.54,u)*(1-smooth(3.32+kind*.54,4.12+kind*.54,u))
 const wrist=[79-14*t,-135-t*108]
 line(c,-11,-252,-32,42,umber,5.4)
 cut(c,'witness'+kind,[-139,-472,242,483],g=>torso(g,kind),1.4)
 arm(c,[-20,-255],[-79,-210],[-41,-166])
 arm(c,[-4,-246],[18+16*t,-155-10*t],wrist)
 line(c,...wrist,104,69,umber,3.5)
 place(c,...wrist,1,g=>{
  path(g,'M-7 3 Q1 -13 13 -13 L38 -29 L41 -24 L22 -10 L38 -6 L19 -4 L29 6 L2 7Z',umber)
  dot(g,0,0,5,umber)
 },-.22*t)
}
export function audience(c,s){
 for(let i of [0,1]){
  const facing=i?-1:1
  const x=i?987:24
  const lean=smooth(200,391,Math.abs(s.x-x))
  const scale=i?.74:.87
  alpha(c,.65*lean,()=>place(c,x,805,scale*facing,g=>{
   puppet(g,s.actorU,i)
  },0,scale))
 }
}
