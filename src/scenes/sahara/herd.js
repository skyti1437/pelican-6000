import {rng,withState,alpha,line,oval,dot,path,TAU} from '../../kit/pen.js'
import {smooth,clamp,mix} from '../../beat/timeline.js'
import {stamp} from './stone.js'
const sienna='#933b1f',oxide='#812d18',pitch='#472018',red='#ab4824',salt='#f7d89f',burnt='#592719'
const tones=[oxide,'#683020',sienna,'#a7411f']
const put=(c,x,y,s,a,fn)=>withState(c,()=>{c.translate(x,y);c.rotate(a);c.scale(s,s);fn(c)})
const silhouette=(c,d,h)=>path(c,d,h,h,1.1)
function body(c,z){
 const col=tones[z]
 const d='M-120 -134 C-116 -145 -102 -154 -86 -154 C-61 -155 -27 -147 -9 -148 C21 -147 44 -166 64 -157 Q79 -151 96 -141 L110 -122 L93 -95 Q84 -87 67 -90 C48 -81 32 -72 -11 -74 Q-48 -75 -70 -81 L-93 -63 Q-124 -87 -120 -134Z'
 const p=path(c,d,col,burnt,2.6)
 c.save();c.clip(p)
 const masks=[
 'M-110 -153 Q-94 -128 -109 -102 Q-86 -109 -84 -81 Q-55 -60 -39 -88 C-58 -106 -37 -121 -58 -132 Q-80 -141 -68 -165Z M6 -160 C21 -132 -18 -119 -4 -111 C9 -90 34 -122 33 -93 L30 -61 L59 -73 Q53 -107 41 -119 C53 -140 34 -148 42 -170Z',
 'M-100 -157 Q-45 -128 -18 -145 C-28 -125 -13 -106 -42 -118 Q-58 -124 -77 -97 Q-91 -74 -104 -83Z M68 -155 Q81 -134 61 -124 C52 -105 70 -88 35 -81 L66 -61 L94 -88 L84 -154Z',
 'M-132 -128 Q-106 -120 -101 -134 Q-87 -139 -83 -128 Q-84 -110 -56 -97 Q-38 -94 -51 -75 L-122 -49Z M-27 -152 C-14 -136 7 -139 -5 -107 C-17 -80 -4 -82 16 -108 L51 -157Z M62 -127 Q77 -126 72 -93 L45 -67 Q47 -111 62 -127Z',
 'M-114 -172 Q-87 -130 -112 -114 L-93 -75 Q-63 -68 -62 -120 Q-71 -142 -56 -169Z M-26 -99 Q-13 -74 -1 -97 C5 -143 32 -97 37 -102 Q41 -84 66 -83 L-9 -47 L-47 -67Z']
 path(c,masks[z],salt)
 const r=rng(801+z*37)
 for(let j=0;j<32;j++){
  let x=r()*165-98,y=-87-r()*48
  oval(c,x,y,1+r()*4,1+r()*2.5,j%3===0?'#ffdba48c':'#50201180',null,0,r())
 }
 if(z===1||z===3){for(let i=0;i<7;i++)path(c,'M'+(-23+i*8)+' -140 q7 19 0 36',null,'#f8c88f',1.55)}
 path(c,'M-119 -125 Q-119 -153 -83 -150 C-55 -150 -15 -138 20 -150 M41 -155 Q65 -162 79 -141',null,'#f8c88faa',2.4)
 path(c,'M-41 -82 Q18 -67 51 -87 M-110 -138 Q-80 -146 -88 -117 Q-92 -105 -99 -98 M48 -133 Q44 -118 68 -96',null,'#542216bd',2.4)
 c.restore()
 path(c,'M-70 -80 Q-59 -67 -46 -74 L-50 -67 L-53 -70 L-58 -65 L-63 -71 L-67 -69Z',col)
}
function head(c,z){
 const col=tones[z]
 // Two asymmetrical horns taper rather than ending in stroked caps.
 silhouette(c,'M49 -21 C41 -45 54 -75 88 -92 C111 -103 125 -124 119 -146 C137 -118 114 -97 97 -88 Q55 -61 59 -21Z',z===3?oxide:burnt)
 path(c,'M55 -32 Q57 -68 93 -91',null,'#e7a966',1.6)
 silhouette(c,'M48 -18 Q35 -47 7 -63 C-21 -80 -42 -93 -27 -137 Q-28 -93 9 -74 C35 -60 52 -44 56 -24Z',col)
 path(c,'M-26 -102 Q-25 -83 10 -69 Q36 -55 49 -31',null,salt,1.3)
 silhouette(c,'M-23 -30 Q-9 -27 13 -22 Q28 -33 50 -31 L68 -21 L77 -10 L94 15 Q93 23 84 26 Q75 28 61 18 L43 12 Q26 6 17 24 L10 35 L-20 25 Q-43 7 -23 -30Z',col)
 path(c,'M58 -26 Q72 -21 76 -5 L92 14 Q85 23 72 11 Q70 1 62 4Z',salt)
 path(c,'M71 10 Q84 7 93 14 Q100 19 91 26 L79 28 L68 19Z',burnt)
 oval(c,87,16,3.6,1.7,salt,null,0,.47)
 path(c,'M43 -22 Q25 -47 1 -40 Q22 -23 43 -16Z',burnt)
 path(c,'M37 -23 Q25 -37 11 -37 Q23 -25 37 -23Z',salt)
 oval(c,56,-10,6.8,4.3,salt,null,0,.24);dot(c,57,-9.5,2.9,pitch)
 path(c,'M5 25 Q5 11 22 6 Q26 18 43 9 M45 -3 Q63 2 64 10',null,'#f5c991bd',2)
}
function leg(c,z,front,far){
 const col=far?'#4b2115':tones[z]
 const d=front?'M-15 -7 Q-8 6 -3 26 L0 48 Q-3 53 0 59 L3 86 L1 99 L4 107 L4 116 L21 116 L11 105 L9 88 L8 59 L11 53 L8 46 Q10 14 18 -3Z':
 'M-22 -5 Q-14 6 -17 25 L-31 48 L-28 57 Q-28 78 -32 90 L-37 103 L-34 116 L-16 116 L-28 105 L-17 64 Q-17 55 -20 52 L3 28 Q18 17 22 -11Z'
 silhouette(c,d,col)
 if(!far)path(c,front?'M-1 9 L6 45 M4 71 L6 94':'M-13 9 Q-7 25 -26 48 L-24 59 L-29 89',null,'#f7c48a',1.4)
}
export function kine(c,u,x,y,sz,dir,z,at,calf=false,offset=0){
 const alarm=smooth(at,at+.7,u),settle=smooth(at+.5,at+1.2,u)
 const q=Math.min(u,at+.33),steps=q*5.1+z+offset
 const gait=(1-alarm)*Math.sin(steps),jolt=Math.sin(alarm*Math.PI)
 const travel=clamp(u-at,-3,.45)*15*(1-.26*alarm)
 withState(c,()=>{
  c.translate(x+dir*travel*sz,y);c.scale(dir*sz,sz);c.translate(0,1.8*Math.sin(2*steps)*(1-alarm)-jolt)
  const limbs=(front,far,xx,rot)=>put(c,xx,-115,1,rot+(front?1:-1)*(far?-1:1)*gait*.185,g=>{
   stamp(g,'hoof'+z+front+far,[-43,-18,74,143],ctx=>leg(ctx,z,front,far),1.25)
  })
  limbs(false,true,-77,-.29);limbs(true,true,52,.205)
  // Every tail retains a little independent motion even after the herd has stopped.
  put(c,-113,-138,1,.01+.105*Math.sin(u*2.57+z*3.6+offset)+.27*jolt,g=>{
    path(g,'M0 0 C-12 18 -2 55 -17 70 Q-24 83 -26 96 Q-13 84 -11 72 C2 52 -6 15 5 4Z',tones[z],burnt,1.2)
  })
  limbs(false,false,-90,.064);limbs(true,false,62,-.102)
  stamp(c,'back'+z,[-128,-170,249,119],g=>body(g,z),1.19)
  const dip=(calf?.53:.69)-alarm*.95+settle*.095+.047*Math.sin(u*1.76+z+offset)
  put(c,82,-127,calf?.87:1,dip,g=>{
    g.scale(1-.12*alarm,1)
    stamp(g,'horn'+z,[-51,-154,194,203],ctx=>head(ctx,z),1.1)
  })
 })
}
// A round shoulder, cinched waist and tapered limbs are drawn as masses of pigment.
function personBody(c,z){
 const col=z?oxide:burnt
 path(c,'M-16 -142 Q-9 -153 4 -149 Q17 -149 20 -136 C10 -119 2 -108 5 -95 Q17 -83 8 -72 L-9 -71 Q-22 -80 -9 -100 Q-6 -111 -15 -126Z',col)
 path(c,'M-12 -97 L5 -99 L22 -74 L-19 -69Z',z?burnt:oxide)
 line(c,-12,-94,7,-95,salt,2.4)
 path(c,'M-4 -143 L-1 -162 L7 -163 L6 -140 Z',col)
 for(let i=0;i<4;i++)path(c,'M'+(-14+i*8)+' -76 l3 -12',null,'#e2ab68',1.7)
}
function slip(c,x,y,qx,qy,bx,by,a,b,col){
 let ang=Math.atan2(qy-y,qx-x),ang2=Math.atan2(by-qy,bx-qx)
 const seg=(x0,y0,x1,y1,t,l,m)=>{
  const f=Math.cos(t),s=Math.sin(t)
  path(c,'M'+(x0-s*l)+' '+(y0+f*l)+' L'+(x1-s*m)+' '+(y1+f*m)+' L'+(x1+s*m)+' '+(y1-f*m)+' L'+(x0+s*l)+' '+(y0-f*l)+'Z',col)
 }
 seg(x,y,qx,qy,ang,a,b);dot(c,qx,qy,b,col);seg(qx,qy,bx,by,ang2,b,b*.52)
}
export function tender(c,u,x,y,sz,dir,z,at,stick=false){
 const col=z?oxide:burnt
 const turn=smooth(at,at+.72,u),wind=Math.sin(Math.min(u,at+.64)*5+z*2)*(1-turn)
 const follow=smooth(2.74,3.97,u),react=Math.sin(turn*Math.PI)
 withState(c,()=>{
  c.translate(x+dir*clamp(u-at,-3,.5)*19*sz,y);c.scale(sz*dir,sz)
  for(let dir of [-1,1]){
   const x=dir*(19+wind*13),k=dir*(10+wind*8)+7,yy=dir===-1?-9*(1-turn)*(1-Math.cos(u*5)):0
   slip(c,dir*4,-78,k,-42,x,yy-2,6.3,3.6,col)
   line(c,k+1,-45,k+1,-40,'#9d5e33',.8)
   path(c,'M'+(x-2)+' '+(yy-4)+' l12 4 l-13 0Z',col)
  }
  c.translate(0,-80);c.rotate(.136-.19*turn+.024*wind+.042*react);c.translate(0,80)
  stamp(c,'torso'+z,[-29,-172,61,114],ctx=>personBody(ctx,z),1)
  put(c,2,-157,1,-.36*turn+.24*follow,g=>{
    path(g,'M-11 -7 Q-8 -24 6 -20 L15 -15 L11 -11 L15 -6 L10 -4 L7 3 L-5 4 Q-13 2 -11 -7Z',col)
    path(g,z?'M-6 -15 Q-21 -33 -28 -26 Q-11 -29 1 -11Z M1 -17 Q-6 -39 -19 -41 Q-7 -34 -5 -17Z':'M-6 -15 Q-21 -36 -32 -27 Q-11 -29 1 -11Z M1 -17 Q-6 -39 -19 -41 Q-7 -34 -5 -17Z',col)
    dot(g,7,-11,1.5,salt)
    path(g,'M-10 -8 l5 3 M-11 -5 l4 3',null,'#dfae72',1.2)
  })
  if(stick){
    path(c,'M32 -4 Q45 -73 36 -153 q-3 -23 12 -18',null,col,3.8)
    slip(c,8,-137,23,-113,40,-123,5.1,3.7,col)
    const r=turn*.79+react*.20
    slip(c,-10,-137,-27+wind*13-r*8,-114-9*r,-32-17*r,-85+wind*8-23*r,4.6,3.4,col)
    dot(c,-32-17*r,-85+wind*8-23*r,2,col)
  }else{
    const lift=-91-turn*63-12*react-13*follow,reach=29+turn*31
    slip(c,8,-137,29+turn*6,-115-turn*22,reach,lift,5.2,3.7,col)
    for(let k=0;k<3;k++)line(c,reach-1,lift,reach+6-k*1.6,lift-2-2*k,col,1.48)
    const raise=-92-turn*87-7*react+11*follow
    slip(c,-11,-138,-30,-117-turn*29,-47,raise,4.7,3.2,col)
    for(let k=0;k<3;k++)line(c,-47,raise,-52+2*k,raise-5-k,col,1.5)
  }
 })
}
export function gazelle(c,x,y,s,d,col){
 put(c,x,y,s,0,g=>{
  g.scale(d,1)
  silhouette(g,'M-75 -58 Q-37 -58 -27 -56 Q-6 -56 16 -65 L44 -92 L46 -97 L66 -93 L73 -84 L49 -85 Q43 -70 32 -56 L17 -40 L47 -24 L74 -22 L91 -15 L48 -19 L12 -31 Q-9 -30 -46 -39 L-64 -17 L-103 -8 L-114 -6 L-102 -13 L-72 -23 L-65 -47 L-89 -60Z',col)
  path(g,'M48 -92 Q35 -120 9 -121 M49 -94 Q45 -114 23 -125 M-47 -41 L-86 -30 L-118 -28 M7 -38 L38 -7 L69 1',null,col,3.7)
 })
}
