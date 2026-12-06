// The received attachment. A little lighthouse keeps its footing while three
// different layers of the shore drift past the cyclist on eight exposures / s.
import {rect,oval,path,dot,line,rng,sheet,withState} from '../../kit/pen.js'
import {indexed,stamp,grad,place} from './codec.js'
const ivory='#fffad0',ink='#4e5271',water='#1797af',brass='#ea7552'
let cel,evening
function sky(c){
 c.scale(.5,.5)
 rect(c,0,0,920,312,grad(c,0,310,'#bf83a0','#ff8d7b','#ffad72','#ffdd85','#fff3aa'))
 // A few long strokes of light are broken by the fingers of the clouds.
 const r=rng(441)
 for(let j=0;j<72;j++){
  let x=r()*1000-50,y=r()*237
  oval(c,x,y,5+44*r(),1.4+2.5*r(),j%5?'#fffaa732':'#ef726732')
 }
 dot(c,694,152,108,'#ffe29748');dot(c,694,152,92,'#ffe89166');dot(c,694,152,77,'#fffab3')
 rect(c,0,293,920,178,grad(c,296,145,'#85d4c6','#25a9b7','#258ca8','#1a628c'))
 for(let i=0;i<550;i++){
  let x=r()*940-10,y=295+r()*151
  oval(c,x,y,1+17*r(),.9+1.08*r(),i%2?'#c9fff16c':'#17649348')
 }
}
function clouds(c,v){
 for(const [x,y,k] of [[67,80,.86],[260,131,.38],[358,37,.43],[903,71,.91],[800,175,.48],[43,160,.31]]){
  place(c,x+17-5*v,y,k,()=>{
   path(c,'M-129 21 Q-122 10 -99 12 Q-93 -5 -75 1 Q-57 -29 -28 -18 C-10 -53 54 -54 63 -2 Q88 -9 94 11 L143 14 Q161 18 139 23 L-85 27Z','#ffd087')
   path(c,'M-122 16 Q-116 11 -100 12 Q-91 -4 -75 2 Q-55 -30 -28 -17 C-7 -55 52 -54 63 -2 Q87 -10 94 11 Q71 -3 55 6 Q32 -16 14 1 Q-25 -13 -43 5 Q-68 1 -76 12Z','#fff4b5')
   oval(c,49,42,75,3.1,'#ffe598');oval(c,-71,32,27,2.6,ivory)
  })
 }
 for(const [x,y,k] of [[566,82,.91],[612,55,.59],[334,91,.56],[509,105,.48]]){
  place(c,x+v*7,y+5*Math.sin(1.1*v+x),k,()=>{
   const s=8*Math.sin(3*v+x)
   path(c,'M-19 '+s+' Q-3 -3 0 7 Q7 -4 20 '+(s-4),null,'#7d4862',3.7)
  },-.14)
 }
}
function lighthouse(c,x){
 place(c,x,0,1,()=>{
  // A sandstone cape, an orchard, the little keeper's house.
  path(c,'M-277 296 L-240 203 -184 186 -97 219 -37 218 3 229 47 214 128 225 146 246 143 256 178 272 199 298Z','#5a667e')
  path(c,'M-268 249 L-190 195 -109 226 -65 233 19 221 82 215 126 223 158 262 140 261 146 280 119 267 102 274 75 250 63 272 39 257 35 279 -60 254Z','#d26158')
  path(c,'M80 221 L127 224 159 263 131 246 135 257 111 245 96 250Z M44 258 L53 240 68 253 60 267Z','#ffb166')
  for(let i=0;i<16;i++){
   const y=220+10*Math.sin(i*.73)
   dot(c,-163+i*18,y,13+i%4*2,'#347982')
   oval(c,-163+i*18+6,y-6,9,6,'#75a47e')
  }
  path(c,'M16 216 H98 V186 H16Z','#fff0ae',ink,3)
  path(c,'M0 191 L23 163 H84 L108 191Z',brass,ink,3)
  path(c,'M70 186 V218 H97 V187 L84 168Z','#ffd076')
  rect(c,48,194,10,20,ink);rect(c,77,196,8,9,ink)
  path(c,'M-34 224 L-22 93 H21 L36 224Z','#fff8bd',ink,4)
  path(c,'M-25 126 L23 126 27 157 -28 157Z M-30 193 H31 L35 222 H-33Z','#e04e48')
  path(c,'M-31 222 L-20 94 H-5 L-14 222Z','#9849675f')
  path(c,'M-9 224 V204 Q-9 187 9 199 V224Z',ink)
  for(let y of [108,171])rect(c,1,y,8,13,ink)
  rect(c,-30,86,60,11,ink);rect(c,-18,63,36,23,'#fff7a2')
  for(let p of [-26,-17,0,17,26])line(c,p,74,p,91,ink,3)
  path(c,'M-27 66 L0 42 29 65Z','#e65550',ink,4)
  line(c,0,40,0,32,ink,3);dot(c,0,31,4,ink)
  path(c,'M-30 79 H30 M-19 64 V87 M19 64 V87 M-25 92 H26',null,ink,2.8)
  for(let i=0;i<18;i++)oval(c,-60+i*14,303+10*Math.sin(i),6+i%5*3,1.6,'#ffe887')
 })
}
function sail(c,x,y,k){
 place(c,x,y,k,()=>{
  path(c,'M-43 0 H47 L32 11 H-24Z','#744763',ink,3)
  path(c,'M4 -82 L5 -5 H41Z',ivory,'#b47b69',2.2)
  path(c,'M-5 -65 L-4 -6 -36 -7Z','#f87451','#9c4b55',2)
  path(c,'M-1 -81 L-17 -77 -1 -72Z',brass)
  line(c,0,0,0,-83,ink,2);line(c,-33,2,31,2,ivory,2)
  for(let j=0;j<5;j++)oval(c,-9+8*Math.cos(j*2),19+j*5,(24-j*2),1.6,j%2?ink:ivory)
 })
}
function shore(c,v){
 c.drawImage(evening,0,0)
 c.scale(.5,.5)
 clouds(c,v)
 const t=v-3
 path(c,'M0 289 L80 248 169 276 335 228 379 243 499 283 542 295 H0Z M620 295 Q758 274 787 243 Q835 220 965 239 V295Z','#b8737c')
 path(c,'M502 295 Q575 291 591 285 Q608 277 663 288 Q713 292 777 270 Q852 241 930 245 L940 295Z','#7d6981')
 lighthouse(c,120-t*19)
 const r=rng(328)
 for(let i=0;i<102;i++){
  let y=r()*147,x=690+(r()-.5)*(130+y*.62)
  oval(c,x+8*Math.sin(t*5+i),y+296,3+r()*20,1.6+r(),i%4?'#ffdf83':'#fff7b7')
 }
 sail(c,802-t*27,337+Math.sin(t*3)*3,.93);sail(c,260-t*15,317+Math.cos(t*3)*2,.43)
 for(let i=0;i<38;i++){
  let x=((i*148.43-v*57)%996+996)%996-30
  rect(c,x,306+i*37%123,13+i%4*7,2.9,i%4?ivory:'#185b89')
 }
 // Whitewashed promenade. The guardrail runs below the bird's satchel.
 rect(c,0,429,920,80,grad(c,429,60,'#e17654','#ffc070','#fbb45e'))
 for(let i=0;i<14;i++){
  let x=i*93-((v*129)%93)-90
  line(c,x,431,x-72,508,'#b76251',2.6)
  line(c,x+3,431,x-69,508,'#ffe094',2.6)
 }
 for(let j of [350,403]){
  rect(c,0,j,920,9,'#276588');rect(c,0,j-3,920,5,'#ffefb4')
 }
 for(let i=0;i<10;i++){
  const a=i*138-((v*129)%138)-150
  rect(c,a,340,17,94,'#1a627e');rect(c,a+1,340,7,92,'#82b8aa');rect(c,a-1,336,19,7,'#ffcf7c')
  rect(c,a+2,334,13,3,ivory)
 }
 rect(c,0,431,920,9,'#914955');rect(c,0,438,920,6,'#ffefa8')
 for(let i=0;i<40;i++)rect(c,(i*113-v*129+930)%960,451+i*9%48,6+i%5*5,1.8,i%2?'#ffe28c':'#d17650')
 rect(c,0,484,920,6,'#ce6750');rect(c,0,490,920,4,ivory)
}
export function initSea(){
 if(cel)return
 evening=sheet(460,252,1,sky)
 cel=indexed(460,252,shore)
}
export function postcard(c,u,d){stamp(c,cel(u,u),40,270,920,504+d)}
