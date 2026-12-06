// Two attendants. The raised hand directs a gust, and the far hand holds an inscribed silk fan.
import {withState,dot,path,oval} from '../../kit/pen.js'
import {soft} from '../../beat/timeline.js'
import {ink,edge,press,at,soot,umber,pale,bloom,paper,silk} from './quill.js'
function coiffure(c,pin){
 // Shadow built from close, lifted strands; highlights follow the comb through the knot.
 const knot=pin?
 'M-43 -44 C-56 -66 -43 -78 -31 -75 C-40 -95 -26 -120 4 -109 C23 -110 42 -100 31 -80 C56 -69 34 -48 16 -40Z':
 'M-35 -33 C-67 -49 -58 -80 -35 -77 C-33 -105 -9 -108 10 -95 C37 -101 47 -77 28 -66 C38 -54 16 -47 11 -30Z'
 ink(c,knot,2.2,soot,soot)
 const shine='#ebdabb'
 for(let k=0;k<8;k++){
  const j=k-3.5
  at(c,1.5*j,j*.8,1,()=>{
   ink(c,pin?'M-23 -74 Q-33 -102 -6 -105 Q13 -107 26 -89 M-39 -61 Q-14 -77 18 -62':'M-44 -60 Q-46 -81 -15 -69 Q4 -58 16 -66 Q37 -80 17 -91 M-28 -83 Q-24 -94 -12 -94',.44,shine)
  },j*.039)
 }
 edge(c,'M-27 -52 C-17 -63 11 -66 24 -52 Q6 -55 -27 -47Z',1.2)
 ink(c,'M-48 -52 C-33 -75 10 -66 28 -50 C50 -29 43 -13 36 -8 L-7 10 C-27 30 -37 34 -45 14 Q-62 -10 -48 -52Z',2.16,soot,soot)
 for(let j=0;j<6;j++){
  at(c,j*.94,-j*1.36,1,()=>{
   ink(c,'M-39 9 Q-54 -20 -38 -38 Q-28 -51 -19 -49 M-37 7 Q-42 -18 -25 -38 M-13 -41 Q11 -52 34 -29',.58,shine)
  })
 }
 // A double pin, two blossom combs and fine pendant chains.
 at(c,-30,-58,1,()=>{
  edge(c,'M-59 3 Q-44 -2 -35 -1 L39 3 L-39 5Z',1.3)
  bloom(c,-56,2,8,5)
  for(let j=0;j<3;j++){
   ink(c,'M'+(-56+j*4)+' 5 Q'+(-57+j*4)+' 18 '+(-55+j*4)+' '+(22+j*6),.8,umber)
   oval(c,-55+j*4,23+j*6,1.6,3.5,paper,soot,.9)
  }
 },pin?.28:-.22)
 bloom(c,-32,-47,13,pin?7:6);bloom(c,-18,-54,8,5);bloom(c,-42,-35,7,5)
 if(!pin){
  edge(c,'M-21 -62 Q-42 -101 -59 -97 Q-49 -80 -21 -62Z M-30 -65 Q-62 -91 -75 -80 Q-58 -71 -30 -65Z',1.3)
  ink(c,'M-51 -91 Q-34 -77 -27 -67 M-68 -80 Q-58 -81 -36 -69',.88)
 }
}
function face(c,pin){
 edge(c,'M-36 41 Q-14 19 -20 0 L19 19 Q7 34 33 62 L26 87 L-33 62Z',1.93)
 coiffure(c,pin)
 // Three-quarter face: soft brow, hairline, nose and two short parted lips.
 edge(c,'M-23 4 Q-12 -16 -10 -36 Q4 -31 20 -40 Q40 -36 40 -11 C43 2 41 12 34 22 Q23 39 12 40 C1 41 -16 32 -22 15 C-33 19 -37 -2 -28 -3 Q-25 -4 -23 4Z',1.72)
 ink(c,'M-10 -35 Q-9 -21 -23 5 Q-22 -10 -32 -24Z',1.4,soot,soot)
 ink(c,'M-29 1 Q-33 8 -25 12 Q-25 5 -27 6 M-19 14 Q-14 19 -15 24 M24 -5 Q25 4 29 8 Q30 10 24 11 M23 11 Q20 9 18 11',1.05,umber)
 ink(c,'M-6 -10 Q2 -19 13 -12 Q2 -13 -6 -9 M27 -14 Q33 -19 38 -13 Q33 -15 27 -12',1.55,soot,soot)
 ink(c,'M-6 -3 Q4 -8 14 -2 Q5 -4 -6 -3 M29 -3 Q35 -9 39 -4 M-5 -3 Q4 2 13 -2 M29 -3 Q33 1 38 -4',1.12)
 oval(c,7,-3.1,2.3,2.25,soot);oval(c,35,-4.1,1.8,2,soot)
 ink(c,'M10 19 Q15 17 18 16 Q20 17 23 16 L27 18 Q23 25 13 20 Q19 21 24 18 Q17 19 10 19Z',1.05,soot,soot)
 ink(c,'M16 24 Q20 26 22 23 M-6 27 Q5 39 15 37',.78,umber)
 path(c,'M16 -25 Q21 -21 20 -18 Q15 -17 16 -25Z M13 -22 Q18 -18 16 -16 Q12 -16 13 -22Z',soot)
 for(let j=0;j<3;j++)dot(c,-26,16+j*4.2,1.8,paper,soot,1.12)
 edge(c,'M-26 25 Q-37 41 -26 42 Q-17 40 -26 25Z',1.22)
 ink(c,'M-24 45 C-6 53 -5 71 12 75 Q24 66 16 45 M-25 50 C-10 62 -4 73 13 80 Q28 69 22 52',1.22)
 bloom(c,12,79,6,5)
}
function brocade(c,high){
 // Heavy skirt under a high waist, hems drawn independently of the pleats.
 let skirt=high?'M-45 139 Q-97 215 -96 303 C-104 382 -190 398 -193 420 C-155 417 -135 438 -95 434 Q-61 439 -21 446 Q38 450 80 435 L125 424 Q83 378 79 312 Q72 240 47 145Z':
 'M-53 132 C-117 199 -79 318 -154 360 Q-178 378 -231 396 Q-165 392 -125 416 Q-80 437 -43 429 Q5 443 39 430 Q74 428 118 403 C67 391 95 293 60 222 Q58 165 47 145Z'
 edge(c,skirt,2.43,umber)
 withState(c,()=>{
  c.clip(new Path2D(skirt))
  ink(c,'M-47 127 C-97 221 -32 347 -185 423 M-45 123 C-84 238 -22 318 -119 413 M-38 139 C-58 263 -19 357 -86 441 M-24 123 Q-47 248 -47 306 C-54 392 -11 364 -70 442 M-9 114 C-38 272 13 329 -9 450 M-8 139 C-20 245 29 306 21 433 M8 137 C10 208 34 256 27 337 Q22 401 42 445 M29 141 C24 256 61 316 64 438 M42 140 Q49 221 70 298 C83 371 61 384 117 431',1.67,umber)
  ink(c,'M-39 153 C-51 243 -24 278 -66 382 M-18 166 C-33 256 -4 283 -15 379 M18 192 C35 292 58 348 53 406 M-23 265 Q-9 307 -19 330 M26 165 Q26 195 31 211 M-75 291 Q-70 335 -113 369 M-29 388 Q-47 408 -48 436 M87 386 Q101 409 126 410',.93,pale)
  for(let j=0;j<2;j++)at(c,0,-(high?7:17)-j*6,1,()=>ink(c,'M-234 391 Q-195 397 -150 420 Q-120 431 -89 428 C-40 433 -13 453 36 439 Q85 433 128 406',1.17,umber))
  for(let j=0;j<5;j++)bloom(c,-106+j*43,397+Math.sin(j*.64)*13,6+j%2,5,umber)
 })
 ink(c,'M-231 420 Q-154 448 -72 443 M-45 455 Q3 460 59 446 M58 446 Q119 434 145 417',1.08,pale)
 // One layered jacket and two crossed collar bands.
 edge(c,'M-28 30 C-73 43 -94 66 -95 108 Q-88 134 -70 136 L-49 170 Q-7 180 54 151 Q73 127 63 84 Q59 64 20 37 Q40 61 19 98 C-8 81 -27 61 -28 30Z',2.17,umber)
 ink(c,'M-39 37 C-34 76 2 96 30 123 M-49 39 C-40 80 5 111 31 132 M29 41 Q53 68 20 108 M38 48 Q65 76 29 115 M-56 101 Q-18 128 17 122 M-68 92 Q-52 112 -36 115',1.56,umber)
 edge(c,'M-58 129 Q14 140 59 117 L57 149 Q11 168 -53 156Z',1.74)
 ink(c,'M-55 136 Q4 145 58 124 M-55 150 Q12 161 57 143 M20 135 Q43 130 54 126',1.27,umber)
 for(let i=0;i<5;i++)bloom(c,-39+i*18,145-Math.pow(i-1,2)*.95,5,4,umber)
}
function fan(c){
 // Suspended tassel, lacquer handle and peony on a round silk screen.
 edge(c,'M-3 -4 Q-4 61 0 148 L6 144 Q3 47 3 -5Z',1.65,umber)
 ink(c,'M1 149 Q21 162 4 177 M2 149 Q24 161 9 175',1.15,umber)
 dot(c,6,178,4,paper,soot,1.3)
 for(let j=0;j<6;j++)ink(c,'M5 180 Q'+(10+j*1.4)+' 190 '+(j*2-7)+' '+(211-j%2*4),.82,umber)
 let ring='M0 72 C-52 68 -83 25 -66 -25 C-48 -79 33 -89 63 -30 C87 17 50 70 0 72Z'
 edge(c,ring,2.4,umber)
 at(c,0,0,.94,()=>ink(c,ring,1.25,umber))
 at(c,0,0,.9,()=>ink(c,ring,.82,pale))
 ink(c,'M-20 54 Q-13 24 1 2 Q14 -15 36 -17 M-4 13 Q-6 9 -32 -2 M-14 38 Q16 15 37 19 M-7 16 Q-7 -11 2 -25',1.36,umber)
 for(let [x,y,k,z] of [[-4,-24,1.46,.1],[-28,-8,.86,-.7],[30,-14,.87,.93],[24,19,.68,.5]])at(c,x,y,k,()=>{
  bloom(c,0,0,12,7,umber);bloom(c,-1,-1,6,6,umber)
 },z)
 for(let [x,y,a] of [[-6,14,-1.3],[-8,23,.5],[12,23,1.67],[4,-9,.39],[-15,36,-1.36]])at(c,x,y,1,()=>{
  edge(c,'M0 0 Q-15 -13 2 -26 Q7 -24 5 -16 Q14 -18 0 0Z',1.22,umber)
  ink(c,'M0 0 Q-2 -12 3 -22',.83,umber)
 },a)
}
function arms(c,high,t){
 // First the open cuff catches the wind, then the fan bows away from the sash.
 // The fan rotates about the grasp, not the centre of its painted silk.
 const lift=soft(.14,1.02,t)*(1-soft(1.25,2.76,t))
 const recoil=soft(2.69,3.13,t)*(1-soft(3.25,4.08,t))
 c.save();c.translate(46,77);c.rotate(high?-.075*recoil:.117-.142*lift+.018*Math.sin(3.8*t));c.translate(-46,-77)
 if(high)at(c,122,104,1,()=>{
  at(c,30,-78,.92,()=>fan(c),.29)
 },-.22*recoil+.034*Math.sin(t*3.6))
 // Far silk sleeve and its slim hand. The wide lower hem hangs free of the wrist.
 edge(c,high?'M47 60 Q68 61 77 111 Q87 129 102 100 Q118 104 132 123 Q128 184 93 225 Q65 252 48 205 Q38 187 41 152Z':
 'M49 61 Q65 76 86 97 C118 103 123 61 134 43 L160 53 C157 125 168 131 142 172 Q122 201 116 229 Q89 271 59 198Z',2.07,umber)
 if(high){
  ink(c,'M53 82 Q72 180 108 122 M58 115 Q78 198 114 132 M61 147 Q75 209 111 153 M61 179 Q59 220 82 222 M104 109 Q116 119 128 122 M106 99 Q118 108 124 118',1.35,umber)
  edge(c,'M102 103 L109 88 Q114 80 120 79 Q121 68 127 73 L125 87 Q138 84 139 90 Q141 98 132 102 Q124 104 120 113Z',1.4)
  ink(c,'M125 86 Q137 86 136 92 L126 94 M137 92 Q139 96 128 98 M120 84 Q127 83 128 89 L121 92',1.21)
 }else{
  ink(c,'M68 92 Q111 152 144 65 M68 117 Q105 182 149 80 M82 164 Q108 184 140 130 M75 174 Q87 219 105 207 M131 67 Q138 69 156 77',1.45,umber)
  edge(c,'M135 44 L143 34 Q139 23 146 19 L156 3 Q162 -2 161 6 L156 19 L174 4 Q179 4 176 10 L164 22 L181 16 Q187 17 182 22 Q164 31 162 39 L157 54Z',1.34)
  ink(c,'M144 28 Q148 13 156 18 Q157 23 149 28 M156 19 L151 24 M164 22 L157 29',1.15)
 }
 c.restore()
 edge(c,'M-49 55 C-102 67 -100 117 -115 159 C-133 211 -108 268 -55 275 C-18 282 -19 252 3 225 Q46 231 63 202 Q74 170 70 119 Q47 108 33 128 Q4 153 -19 139 C-46 124 -21 87 -49 55Z',2.47,umber)
 ink(c,'M-48 61 Q-30 77 -41 121 Q-49 145 -46 166 M-58 78 Q-43 91 -56 142 C-67 198 -13 218 29 161 M-78 94 Q-75 144 -89 173 C-103 199 -93 236 -69 246 Q-52 255 -25 245 M-50 147 Q-21 189 32 144 M-48 169 C-33 219 40 162 49 142 M-53 196 Q-13 220 40 173 M-84 173 Q-80 238 -38 240 Q-21 235 0 216 M-81 214 Q-71 229 -47 231 M16 215 Q56 198 58 164',1.64,umber)
 ink(c,'M-81 123 Q-88 166 -105 183 Q-115 220 -94 238 M-94 245 Q-81 266 -52 261 M-35 221 Q-27 226 -13 220 M-13 196 Q8 194 32 171 M-68 158 Q-72 181 -58 189 M-68 91 Q-57 119 -62 133 M-74 75 Q-57 62 -46 72 M-35 130 Q-9 160 10 149',.96,pale)
 edge(c,'M29 131 Q50 106 69 118 C90 148 70 195 52 213 Q60 187 48 169Z',1.9,umber)
 ink(c,'M35 128 Q60 136 58 184 M55 119 Q77 142 65 177 M52 211 Q24 218 20 212',1.31,umber)
 edge(c,'M56 126 Q67 104 84 104 Q94 97 110 98 L124 103 Q135 111 120 109 L103 108 Q122 112 115 115 L91 114 Q83 123 69 135Z',1.47)
 ink(c,'M79 112 Q86 104 107 106 M95 112 L111 114 M64 118 L77 129 M69 113 Q73 119 83 123',1.13)
}
export function attendant(c,x,y,k,high,t){
 at(c,x,y,high?-k:k,()=>{
  if(t===undefined){
   brocade(c,high)
   at(c,0,0,1,()=>face(c,high),high?-.13:.115)
   return
  }
  arms(c,high,t)
  const belt=[[-34,147],[-56,146],[-70,167],[-45,185],[-13,216],[2,262],[-5,314],[-27,364],[-10,399]]
  silk(c,belt,16,.64+.18*Math.sin(t*2.8),umber)
  bloom(c,-38,141,11,6)
 },0,k)
}
export function flutter(c,t,drift){
 const wind=.3*Math.cos(2.7*t)+Math.sin(1.48*t)
 const lift=9*wind+Math.sin(t*4)*4
 c.save();c.translate(-drift,0)
 silk(c,[[-200,374],[-278,335+lift],[-306,267+lift],[-376,245-lift],[-432,303-lift],[-485,267+lift],[-528,213]],19,t*.48,umber)
 c.translate(2*drift,0)
 silk(c,[[1123,361],[1209,348-lift],[1282,392-lift],[1368,321+lift],[1343,257+lift],[1303,269+lift],[1354,330+lift],[1458,261-lift],[1533,215-lift]],25,t*.49,umber)
 c.restore()
}
