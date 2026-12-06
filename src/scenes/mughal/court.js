import {alpha,path,oval,line,dot,rect,withState,TAU} from '../../kit/pen.js'
import {smooth,soft,mix} from '../../beat/timeline.js'
import {windows,galleryRail} from './garden.js'
import {at,cut,tone,gild,jewel,leaf,flower,ink,plum,rose,pink,ivory,chalk,brass,gold,leafGold,lapis,night,blue,sea,jade,pine,fern,sage} from './pigment.js'
const robes=[
 [rose,'#772238','#ffc978','#dc955c','#9f4d36'],
 [ivory,'#d1a16c','#9f3043','#dd995e','#ac6038'],
 ['#39968a','#165858','#f7c976','#ae613b','#823920'],
 ['#315c90','#143659','#eac46d','#cf8451','#934120'],
 ['#cb603e','#802b2b','#f1c467','#eeae76','#b6633a']
]
function torso(c,id,mode){
 const [top,shade,lace,skin]=robes[id]
 if(mode===1){
  for(let i of [-1,1])at(c,i*17,0,i,()=>{
   path(c,'M-11 126 Q-3 155 -8 187 Q-10 203 -19 207 Q-2 214 11 205 L17 165 L13 126Z',ivory,ink,1.7)
   path(c,'M-10 188 Q5 195 15 188 M-11 197 Q6 202 14 197',null,brass,1.18)
   path(c,'M-16 202 Q-27 206 -34 200 Q-35 215 12 211 L12 201 Q1 208 -16 202Z',rose,ink,1.65)
  },0,1)
  path(c,'M-35 85 Q-54 123 -58 166 Q5 182 62 162 Q44 122 32 85Z',top,ink,1.94)
  path(c,'M-53 153 Q-9 166 56 148 M-55 160 Q5 173 58 155 M-39 107 Q-48 133 -44 151 M-17 104 Q-28 136 -29 156 M-8 106 Q-8 146 1 158 M20 98 Q19 138 42 154',null,shade,2.18)
  path(c,'M-52 158 Q6 175 59 155',null,lace,2.65)
  for(let j=-3;j<=3;j++)flower(c,j*13,141-Math.abs(j)*1.7,3.5,id===1?0:1)
 }else if(mode===2){
  oval(c,5,150,100,12,'#4a3a2c69')
  path(c,'M-78 137 Q-77 118 -41 122 L77 122 Q102 131 79 151 L-63 151Z',rose,ink,1.9)
  path(c,'M-73 140 L79 140 M-68 146 L77 146',null,leafGold,1.55)
  path(c,'M-33 77 C-64 91 -74 105 -80 118 Q-75 136 4 136 Q67 134 74 122 C85 100 51 90 33 81Z',top,ink,2.2)
  path(c,'M-52 104 Q-34 116 19 121 Q58 111 63 104 M-71 119 Q-37 119 -23 127 M74 117 Q55 126 22 127',null,shade,2.6)
  path(c,'M-26 109 Q-6 106 28 118 L54 110 Q66 114 60 120 Q36 131 11 129Z',ivory,ink,1.4)
 }
 const coat='M-13 19 L-16 28 C-54 31 -55 54 -47 92 Q-18 107 38 94 C59 79 52 33 16 27 L11 19Z'
 path(c,coat,top,ink,2.07)
 path(c,'M-42 38 Q-28 56 -34 92 L-47 91 Q-52 58 -42 38 M18 28 Q45 36 40 89 L29 91 Q30 57 18 28Z',shade)
 path(c,'M-14 26 L9 53 L20 27 Q8 32 -14 26Z',skin,ink,1.18)
 path(c,'M-17 27 Q-18 59 3 66 Q25 61 23 33 M-22 30 Q-21 68 2 74 Q28 70 26 39',null,lace,1.45)
 for(let j=0;j<9;j++){
  const a=j*Math.PI/8
  dot(c,21*Math.cos(a)+2,37+25*Math.sin(a),2.3,ivory,brass,.47)
 }
 jewel(c,3,68,4.6,id===1?jade:rose)
 path(c,'M-42 81 Q-12 89 42 76 L40 91 Q9 104 -43 94Z',id===0?lapis:rose,ink,1.57)
 path(c,'M-41 87 Q0 94 41 82 M-41 93 Q-6 100 39 88',null,leafGold,1.2)
 if(mode)path(c,'M6 88 Q18 109 -4 137 L16 131 Q28 109 16 88Z',rose,gold,1.65)
 // The other arm is tucked behind the sash, with the thumb just visible.
 path(c,'M31 37 Q51 44 51 81 L39 97 L25 87 Q35 65 31 37Z',top,ink,1.52)
 path(c,'M39 47 Q47 65 42 78 M30 82 L44 89',null,shade,1.66)
 path(c,'M31 82 L45 88 M32 78 L47 84',null,lace,1.72)
 path(c,'M27 86 Q24 82 15 86 L6 90 Q8 96 15 95 L32 96 L39 91Z',skin,ink,1.12)
 path(c,'M11 91 L22 90 M14 94 L22 93',null,brass,.8)
 for(let j=0;j<3;j++)for(let x of [-28,27])dot(c,x,45+12*j,1.46,lace)
}
function bonnet(c,id){
 const [top,shade,lace]=robes[id],cloth=[ivory,'#e38851',rose,ivory,'#77aaa3'][id]
 if(id===0||id===4){
  path(c,'M-26 10 C-35 -32 -13 -43 9 -34 Q27 -30 27 2 Q8 -19 1 -21 Q-4 -8 -26 10Z',ink,ink,1)
  path(c,'M-31 1 Q-34 -29 -14 -39 Q14 -51 31 -18 Q2 -35 -11 -24 Q-22 -16 -23 1Z',top,ink,1.34)
  path(c,'M-30 -4 Q-32 -26 -12 -35 Q8 -44 25 -24 M-25 -6 Q-9 -9 1 -22 Q10 -14 25 -7',null,leafGold,2.32)
  jewel(c,1,-21,3.3);flower(c,-22,-23,6.3,1)
  return
 }
 path(c,'M-25 3 C-39 -10 -33 -39 -12 -40 Q8 -51 26 -34 Q44 -14 23 -4 Q3 -12 -25 3Z',cloth,ink,1.66)
 path(c,'M-30 -20 Q-22 -43 5 -43 Q19 -43 25 -31 Q12 -36 2 -33 Q-14 -30 -30 -20Z',top,ink,1.15)
 path(c,'M-31 -20 Q-4 0 28 -25 Q36 -17 21 -5 Q-4 -10 -24 2Z',cloth,ink,1.2)
 path(c,'M-24 -30 Q-9 -20 13 -22 M-29 -23 Q0 -12 24 -30 M-26 -5 Q-6 -1 21 -15 M-31 -16 L-28 -10',null,brass,1.46)
 path(c,'M11 -13 Q6 -32 -12 -40 M15 -15 Q9 -27 4 -33',null,gold,2.82)
 path(c,'M12 -16 Q25 -43 12 -53 Q29 -48 21 -28Z',chalk,brass,1.07)
 jewel(c,13,-20,5.5,id===1?jade:rose)
}
function head(c,id,dir){
 const [top,shade,lace,skin,contour]=robes[id],woman=id===0||id===4
 const side=dir>0?1:-1,t=Math.abs(dir)
 if(woman){
  path(c,'M-29 -13 Q-49 17 -56 67 L-29 59 Q-8 45 5 20 L13 -7Z',top,ink,1.42)
  path(c,'M-27 -9 Q-36 32 -51 62 Q-27 49 -17 26 M-40 50 Q-23 30 -17 3',null,gold,2)
 }
 at(c,0,0,side,()=>{
  path(c,'M-14 -9 Q-19 13 -17 27 Q-14 39 9 36 L11 14Z',skin,ink,1.27)
  // Nose, temple and pupil shift in three-quarter view as a guest turns.
  const nose=20+7*t
  path(c,'M-22 0 Q-28 -23 -5 -27 Q19 -30 21 -10 L'+nose+' 5 L20 7 Q19 25 9 27 Q-12 25 -15 12 Q-24 13 -22 0Z',skin,ink,1.68)
  path(c,'M-22 -1 Q-20 -25 1 -23 L-10 -6 L-8 10 Q-18 13 -22 -1Z',ink)
  if(!woman&&id!==1){
   path(c,'M-16 -3 Q-9 21 12 16 L19 11 C24 18 12 38 2 34 Q-14 30 -14 11Z','#3d2926',ink,1)
   path(c,'M-9 15 Q-3 29 10 30 M3 22 Q7 26 14 24',null,'#a17151',.72)
  }
  oval(c,-14,4,5.5,7,skin,contour,1.04)
  jewel(c,-14,12,2.66)
  if(woman){dot(c,-14,18,2.94,ivory,brass,.87);dot(c,-14,24,2.2,leafGold)}
  const x=6+6*t
  at(c,x,0,1,()=>{
   path(c,'M-7 -2 Q0 -8 7 -3 Q-1 2 -7 -2Z',chalk,ink,1.04)
   dot(c,1.7,-2.4,2.5,ink);dot(c,2.2,-3.2,.66,chalk)
   path(c,'M-8 -9 Q-1 -14 7 -9 Q0 -11 -8 -8Z',ink,ink,.86)
  })
  if(t<.66)alpha(c,1-smooth(.22,.66,t),()=>{
   oval(c,-6,-2,4.4,2.2,ivory,ink,.9);dot(c,-5,-2,1.93,ink)
   path(c,'M-12 -8 Q-8 -13 -3 -9',null,ink,1.2)
  })
  path(c,'M16 -3 L20 5 L16 5 M13 9 L21 10 L16 13 L8 11Z',woman?'#9c2632':'#703539',contour,.84)
  if(!woman)path(c,'M18 9 Q14 12 2 7 Q11 15 19 10 L22 10Z',ink,ink,.65)
  else dot(c,10,-13,1.8,rose)
 },0,1)
 at(c,0,0,1,()=>cut(c,'bonnet'+id,[-42,-57,85,65],1.62,g=>bonnet(g,id)),dir*.047)
}
function guest(c,x,y,k,id,side,mode,t,on){
 const f=soft(on,on+.44,t),g=soft(on+.13,on+.63,t),dir=2*f-1
 const [top,shade,lace,skin]=robes[id]
 at(c,x,y,side*k,()=>{
  at(c,0,0,1,()=>cut(c,'body'+id+'-'+mode,[-106,15,214,207],1.4,q=>torso(q,id,mode)))
  at(c,4*dir,2*Math.sin(f*Math.PI),1,()=>head(c,id,dir),-.075+.15*f)
  // The forearm is hinged at the elbow. Some point, some lift a flower, others lean.
  at(c,-34,65,1,()=>{
   path(c,'M-8 -9 Q-5 -19 4 -17 Q22 -6 45 -6 L49 12 Q9 21 -11 10Z',top,ink,1.58)
   path(c,'M-10 3 Q-2 10 27 9 M39 -6 L40 12 M43 -7 L44 11',null,shade,1.35)
   path(c,'M39 -7 L41 12',null,lace,2.63)
   path(c,'M43 -4 Q54 -5 59 -12 Q67 -18 66 -12 L61 -6 L76 -9 Q88 -10 82 -5 L66 0 Q67 8 46 7Z',skin,ink,1.17)
   path(c,'M58 1 L71 -3 M51 6 L62 3',null,brass,.93)
   if(id===0||id===1){
    line(c,61,3,68,-23,pine,1.85);leaf(c,64,-8,.32,-.72);flower(c,69,-25,8,0)
   }
  },mode===2?-.06-.36*g:id<=1?-.01-.12*g:.054-(id===2?.512:id===3?.39:.28)*g)
 },(mode===0?.068:.024)*g*side,k)
}
export function onlookers(c,t,wing){
 for(const [j,x] of windows.entries()){
  const inwards=x<500?1:-1
  guest(c,x,177,.864,(j+3)%5,inwards,0,t,1.41+Math.abs(3.5-j)*.218)
 }
 galleryRail(c)
 for(const [x,k,id,on] of [[-192,.84,1,.38],[31,.73,3,1.26],[969,.73,0,2.02],[1192,.84,2,2.17]]){
  guest(c,x,335,k,id,x<500?1:-1,1,t,on)
 }
 for(const [x,y,k,id,a] of [[-185,569,.83,4,1.92],[193,526,.814,0,2.04],[807,526,.814,2,2.51],[1185,569,.83,1,2.69]]){
  guest(c,x,y,k,id,x<500?1:-1,1,t,a)
 }
 guest(c,1027+wing,587,1.09,3,-1,2,t,2.83)
}
function feather(c){
 path(c,'M0 0 C-6 -74 -31 -155 -15 -183 Q-3 -215 15 -186 C35 -153 7 -105 0 0Z','#387447',night,1.23)
 for(let j=0;j<14;j++){
  const y=-46-8*j,v=6+j*.86
  path(c,'M0 '+y+' q-'+v+' -12 -'+(v+.52)+' -21 M0 '+y+' q'+v+' -11 '+(v+.5)+' -20',null,j%2?fern:'#87ad60',1.04)
 }
 line(c,0,0,0,-159,gold,1.33)
 for(let [r,col] of [[19,'#144e4e'],[16.8,leafGold],[14.8,'#bb7830'],[12.4,'#4da5a3'],[9,lapis]])oval(c,0,-169,r,r*1.39,col)
 dot(c,1,-164,5.2,night);dot(c,-4,-172,2.48,ivory)
}
export function peacock(c,t){
 const open=.08+.92*soft(.64,2.14,t)-.94*soft(4.02,4.77,t)
 const n=17
 at(c,13,764,.97,()=>{
  oval(c,-20,34,113,11,'#503d4069')
  for(let i=0;i<n;i++){
   const u=i/(n-1),a=mix(-1.56+.15*u,-1.37+2.66*u,open)
   at(c,-20,-22,.99+.07*Math.sin(i*2.16),()=>cut(c,'quill',[-27,-207,54,212],1.65,feather),a)
  }
  for(let j=0;j<11;j++)at(c,-20,-22,.63,()=>cut(c,'quill',[-27,-207,54,212],1.65,feather),mix(-1.43,-1.18+j*.226,open))
  for(let j of [-7,14]){
   path(c,'M'+j+' -17 l5 36 -6 15 h19 M'+(j-3)+' 33 l-9 1',null,brass,3.5)
   line(c,j+4,5,j+3,20,leafGold,1.36)
  }
  path(c,'M-61 -45 Q-38 -66 7 -58 Q34 -58 38 -20 Q10 8 -23 -2 Q-50 -10 -61 -45Z','#224d79',night,2.2)
  path(c,'M-82 -42 Q-6 -84 14 -34 Q-13 -3 -82 -42Z',jade,night,1.74)
  for(let j=0;j<8;j++)oval(c,-58+j*7,-42+Math.sin(j*.42)*5,11,4.77,j%2?gold:fern,pine,1.29,-.24)
  const bow=soft(4.1,4.56,t)*(1-soft(4.71,5.24,t))
  at(c,22,-25,1,()=>{
   path(c,'M-17 12 Q9 -29 -1 -51 C-23 -89 -1 -117 27 -116 C58 -114 57 -91 39 -85 Q21 -82 33 -43 Q55 -7 13 13Z',tone(c,0,-99,30,-72,lapis,'#126586','#2a8c94'),night,2.4)
   path(c,'M0 -87 Q5 -113 39 -104 Q34 -94 23 -97 Q27 -92 40 -93 M9 -82 Q3 -57 13 -42',null,ivory,2.6)
   path(c,'M41 -99 L67 -91 L46 -88Z',gold,ink,1.45)
   dot(c,30,-102,5.7,ivory,ink,1.1);dot(c,31,-102,3.41,ink)
   for(let j=0;j<6;j++){
    const x=14+j*3,y=-74+j*10
    path(c,'M'+x+' '+y+' q1 6 9 3 M'+(x-4)+' '+(y+2)+' q1 6 8 5',null,'#67a9ac',1.15)
   }
   for(let j=-2;j<=2;j++){
    line(c,13,-114,6+j*10,-136+Math.abs(j)*3,lapis,1.7)
    oval(c,6+j*10,-136+Math.abs(j)*3,4.6,7,blue,leafGold,1.1,j*.29)
   }
  },.07*Math.sin(t*4)+bow*.48)
 })
}
export function reflectedGuest(c,t){guest(c,0,-165,1.04,3,-1,2,t,2.83)}
