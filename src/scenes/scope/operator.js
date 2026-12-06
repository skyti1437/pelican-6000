import {TAU,path,line,oval,alpha,dot,rect,rng,sheet,hatch} from '../../kit/pen.js'
import {grip,dial,fault} from '../../beat/oscillator.js'
import {hub} from './instrument.js'
const rust='#733d29',linework='#35271e',skin='#c67e52',cream='#ffe3ba'
function spread(c,x,y,x1,y1,...stops){
 const g=c.createLinearGradient(x,y,x1,y1)
 stops.forEach((z,i)=>g.addColorStop(i/(stops.length-1),z))
 return g
}
function block(c,d,col,w=2.4){
 return path(c,d,col,linework,w)
}
function nail(c,x,y,q,k){
 c.save();c.translate(x,y);c.rotate(q);c.scale(k,k)
 block(c,'M-19-6 Q-16-14-5-14 L13-11 Q23-8 23 2 Q23 12 14 14 L-10 12 Q-23 10-19-6Z',spread(c,0,-12,0,14,'#ffe7bd','#edb88b','#df9f77','#f8d1a4'),1.32)
 path(c,'M-16-7Q-12-15 8-10 L12-8 Q-2-10-15-5Z',cream)
 path(c,'M13-11 Q22 0 13 13 M-13-11Q-21-3-14 10',null,'#a35239',1.09)
 c.restore()
}
function hand(c){
 c.translate(160,200)
 const flesh=spread(c,33,-121,193,141,'#efbd87','#df945d','#b6633c','#9f5736','#ad6d46')
 const hand=block(c,'M193 218 Q166 176 121 156 Q81 135 59 108 L70 74 Q101 78 117 51 L101 11 Q94-4 75-8 L84-91 Q112-103 142-73 L177-41 Q196-35 203-16 L226 29 Q238 40 237 61 L240 99 Q250 132 290 157Z',flesh,3.25)
 c.save();c.clip(hand)
 hatch(c,hand,-.75,3.7,.84,'#702e2584',[167,113,256])
 path(c,'M127 82 Q150 79 174 45 Q181 87 215 106 L258 149 L218 166Z','#89482b99')
 c.restore()
 // Three bent fingers beyond the edge of the knob.
 for(let j=2;j>=0;j--){
  c.save();c.translate(28*j,31*j);c.rotate(j*.185)
  const finger=block(c,'M62-49 C66-90 88-105 117-94 Q146-85 161-48 L186-4 Q195 15 176 28 Q156 31 143 20 Q123 9 116-14 Q108-44 97-50 L86-28 Q76-19 65-25Z',spread(c,120,-90,81,-4,'#f3bc83','#db8a54','#c27048','#814025'),2.8)
  c.save();c.clip(finger)
  path(c,'M72-42 Q93-97 118-73 Q102-84 91-59 L83-30Z','#ffe4aa92')
  for(let k=0;k<13;k++)line(c,100+k*3,-49+k*2,116+k*3.1,-23+k*3,'#68341e88',1)
  path(c,'M140-68 Q147-54 132-41 M154-50Q150-41 144-37 M140-20 Q150-22 155-27',null,'#83422e',1.48)
  c.restore();c.restore()
 }
 // Extended index finger hooks the milled rim at eleven o'clock.
 const index=block(c,'M-68-64 C-79-75-72-94-56-107 Q-34-123 2-125 L57-129 C83-130 99-123 111-111 Q133-95 146-64 Q159-21 173-7 L152 44 Q126 36 111 5 L88-48 Q78-69 57-78 L17-85 L-21-82 Q-40-79-45-65 Q-58-53-68-64Z',spread(c,28,-131,13,-62,'#ffe1ad','#efb680','#d48751','#b86139'),3)
 c.save();c.clip(index)
 path(c,'M-64-89 Q-33-122 0-118 L52-123 Q88-130 110-102 Q82-119 54-113 L-2-108 Q-38-110-64-89Z','#ffdc9ec4')
 path(c,'M28-95 Q79-104 115-51L151 30 L105 23 L86-63Z','#9c472e99')
 for(let i=0;i<21;i++)line(c,50+i*3,-89+Math.pow(i,1.53),72+i*3,-71+Math.pow(i,1.47),'#87452894',.94)
 c.restore()
 nail(c,-50,-88,-.68,.85)
 path(c,'M-13-117Q-2-104-8-92 M-7-116 Q3-107-2-96 M5-112Q9-107 5-99 M66-122 Q58-115 60-98 M72-120Q65-112 65-104 M79-117L75-109 M121-77 Q116-53 109-51',null,'#9c5034',1.35)
 // The near thenar plane overlaps the rim. A flat thumb pad keeps a tactile grip.
 const near=block(c,'M235 158 Q215 104 204 63 Q196 34 161 26 C126 15 107 31 88 46 Q64 54 40 52 L-14 38 Q-37 27-57 32 C-83 38-87 60-71 74 Q-57 88-31 92 L12 109 Q49 133 79 140 Q131 149 167 191 L193 220Z',spread(c,79,45,44,143,'#ffd09a','#ebac70','#d99157','#af5b38','#763b27'),3.3)
 c.save();c.clip(near)
 path(c,'M-74 51 Q-63 30-35 40 L14 54 Q35 63 63 62 Q87 63 125 42 Q109 63 75 73 L26 70 L-36 48Z','#ffe0a1c9')
 path(c,'M42 100 Q77 125 113 121 Q132 143 165 146 Q141 150 130 155 L65 145Z','#7f3f2d8a')
 path(c,'M85 66 Q158 13 194 64 Q148 49 128 74 Q102 87 85 66Z','#f3ab69')
 for(let j=0;j<30;j++){
  const x=-66+j*8,y=67+Math.sin(j*.3)*6+j*3
  line(c,x,y,x+13,y+23,'#72362285',1)
 }
 c.restore()
 nail(c,-50,55,.23,1.08)
 path(c,'M-12 45 Q-19 64-10 74 M-5 56 Q-8 71 0 77 M42 67 Q28 78 32 97 M48 72 Q36 84 41 97 M74 74 Q70 80 70 88 M99 101 Q133 125 169 114 M176 92 Q194 109 203 144 M194 101 Q202 113 208 128',null,'#90482d',1.4)
 path(c,'M115 64 Q148 49 168 57 M-6 48 Q13 52 28 59',null,'#ffe0ab',2.07)
 // Cloth cuff, button and fine twill.
 block(c,'M165 180 L258 100 L334 182 L232 273Z',spread(c,187,161,236,235,'#f5e1b5','#cbb48b','#958162'),3)
 path(c,'M179 192 L267 113 M187 197 L276 121',null,'#766043',1.44)
 const sleeve=block(c,'M185 216 L286 118 L590 287 L485 478 L255 347Z',spread(c,221,179,399,360,'#4e5c58','#314344','#1a2c30','#101c22'),4)
 hatch(c,sleeve,.6,4.5,1.1,'#efe0ad40',[340,260,420])
 path(c,'M190 220 L286 127 L431 208 M278 149 Q303 173 353 185',null,'#788579',2.7)
 oval(c,268,180,12,10,'#161e1d','#a89a73',2.18,-.8)
 dot(c,265,177,1.8,'#d4ba81');dot(c,271,182,1.8,'#d4ba81')
}
let arm
export function initHand(){arm??=sheet(774,704,1.51,hand)}
export function operator(c,u){
 const k=grip(u)
 if(!k)return
 c.save();c.translate(hub.x+473*(1-k),hub.y+487*(1-k))
 c.rotate(-.065+.51*(dial(u)+.61)-.16*(1-k))
 c.translate(0,3*Math.sin(Math.PI*k))
 c.drawImage(arm,-160,-200,774,704)
 c.restore()
}
