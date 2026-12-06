import {rng,sheet,alpha,path,line,rect,oval,dot,withState,text,Serif,Song,TAU} from '../../kit/pen.js'
import {nib,stamp,wash,through,black,cream,noise,rough,silkOn,fracture} from '../../kit/ink.js'
import {clamp,mix,smooth} from '../../beat/timeline.js'
import {axles,wheel,bb} from '../../rig/pose.js'
import {pathAt} from './valley.js'
const ink='#25251d',deep='#131a15',ochre='#a66b36',rice='#f7ebca',gold='#c99c58',red='#a33c24'
function brush(c,d,fill,stroke=ink,w=3){
 const p=path(c,d,fill,stroke,w)
 if(stroke&&w>1.2){c.save();c.translate(-.93,.8);path(c,p,null,'#372c1e75',w*.43);c.restore()}
 return p
}
function load(c,x,y,w,h,col){
 const r=rng(417);c.save();c.translate(x,y);c.scale(w/22,h/16)
 brush(c,'M-12 -7 Q-8 -12 10 -9 Q14 -5 10 7 L-9 8Z',col,ink,.84)
 for(let i=0;i<7;i++)line(c,-9+3*i,-7,-8+2.85*i,6,'#39291c87',.54)
 for(let n=0;n<5;n++)path(c,'M-10 '+(-6+n*3)+' l20 -1',null,'#edda9980',.37)
 path(c,'M-10 -5 L11 4 M-9 7 L10 -7',null,ink,1.06)
 c.restore()
}
function donkey(c,step,turn){
 const sag=Math.sin(step*2)*.65
 for(let i=0;i<4;i++){
  let x=i<2?-14:14,a=step+i*Math.PI+(i>1?Math.PI*.52:0),dx=5.8*Math.cos(a),lift=-3.2*Math.max(0,Math.sin(a))
  let j=x+(i<2?-3:2)+dx*.53,px=x+dx
  nib(c,[[x,-23],[j,-10],[px,lift-.8]],i%2?3.3:2.5,i%2?'#39291d':'#5d4d3c')
  line(c,px-.65,lift,px+2.3,lift-.1,deep,1.5)
 }
 c.save();c.translate(0,sag)
 path(c,'M-18 -31 Q-24 -36 -24 -26 T-29 -11 Q-21 -12 -22 -24 Q-21 -30 -16 -30Z',ink)
 brush(c,'M-19 -19 C-23 -29 -18 -36 -9 -33 C-3 -31 6 -30 13 -32 L22 -43 Q29 -42 24 -34 L17 -20 Q13 -17 9 -20 Q-2 -14 -13 -21 L-16 -16Z','#6d4c31',deep,1)
 path(c,'M-17 -23 Q-1 -15 13 -23 Q1 -18 -11 -23Z','#d6b984')
 path(c,'M8 -31 Q15 -35 18 -43 L24 -46 L23 -42 Q18 -41 14 -33Z',ink)
 c.save();c.translate(23,-40);c.rotate(.05+.05*Math.sin(step*2)-.27*turn)
 brush(c,'M-4 0 L-6 -10 Q-2 -10 0 -4 L2 -12 Q5 -8 4 -4 Q8 -3 13 7 Q12 11 8 10 L1 5 L-3 4Z','#71543c',deep,1)
 path(c,'M5 3 L12 6 Q15 10 10 10Z','#b6a783');dot(c,10,7,.73,ink);dot(c,3.8,-.43,1.22,ink)
 line(c,-1,1,9,6,red,.8);line(c,5,5,8,2,red,.7);c.restore()
 path(c,'M-14 -32 L10 -35 L9 -24 L-15 -23Z',red,deep,.85)
 load(c,-3,-37,27,12,'#96764c');load(c,-4,-27,19,16,'#bc945a')
 line(c,-16,-40,10,-37,deep,1.1);line(c,-14,-32,11,-31,deep,.57)
 c.restore()
}
function guide(c,a,turn,hue,pack){
 const bob=Math.sin(a*2)*.75
 for(let i=0;i<2;i++){
   let v=a+i*Math.PI,x=Math.cos(v)*6,y=-Math.max(0,Math.sin(v))*2.1
   path(c,'M-1 -21 Q'+(x+4)+' -12 '+x+' '+y,null,ink,2.77)
   line(c,x-1,y,x+3,y,deep,1.64)
 }
 c.save();c.translate(0,bob)
 brush(c,'M-2 -39 Q-9 -37 -9 -29 L-14 -12 L-6 -9 L9 -13 L4 -29 L5 -35Z',hue,ink,1.09)
 path(c,'M-4 -36 L-1 -27 L-7 -13 M-7 -29 L-10 -17 M1 -25 L5 -15',null,'#292a20',.64)
 line(c,-8,-25,4,-27,ink,1.43)
 if(pack){load(c,-10,-33,12,17,'#8d7346');line(c,-6,-37,2,-23,'#e7c989',.9)}
 const hand=[9.1+Math.cos(a)*1.5,-30-5.4*turn]
 path(c,'M1 -35 L5 -27 L'+hand.join(' '),null,ink,4.4)
 path(c,'M0 -35 L5 -27 L'+hand.join(' '),null,hue,2.9)
 dot(c,hand[0],hand[1],1.7,'#b4844a',ink,.4)
 line(c,hand[0]+2,hand[1]-9,14,-1,ink,1.07)
 c.translate(.3,-40);c.rotate(-.13*turn)
 path(c,'M-4 -3 Q0 -8 4 -4 L3 3 L-1 4 Q-5 1 -4 -3Z','#caa477',ink,.78)
 path(c,'M-2 2 L1 5 L4 2 Q3 10 -1 8Z',ink)
 line(c,2-4*turn,-1,3-4*turn,-1,deep,.8)
 path(c,'M-12 -3 Q-5 -7 0 -11 Q5 -7 12 -4 Q3 -1 -12 -3Z','#9e773f',ink,1.2)
 for(let i=-2;i<3;i++)line(c,0,-10,i*4.2,-3.4,'#e4c690',.56)
 c.restore()
}
export function travellers(c,s){
 let u=s.u,turn=smooth(2.93,3.46,u)*(1-smooth(4.12,4.64,u))
 const step=u*4.35-.68*turn
 const lead=603+(u-3.6)*5.2,leadY=pathAt(lead)
 function put(x,sc,fn){
  c.save();c.translate(x,pathAt(x)-1);c.scale(sc,sc)
  stamp(c,3,1,0,2,34,4,.03,.56)
  fn();c.restore()
 }
 put(lead,.925,()=>donkey(c,step,turn))
 put(lead+53,.99,()=>guide(c,step+.73,turn,'#8e422e',false))
 let x=lead+53,x0=lead+31
 path(c,'M'+x0+' '+(leadY-31)+' Q'+(x-1)+' '+(pathAt(x)-15)+' '+(x+6)+' '+(pathAt(x)-27-5*turn),null,'#44341f',.55)
 put(443+(u-3.6)*6,.87,()=>guide(c,step-.6,turn,'#596859',true))
}
function wheelInk(c,x,phase){
 const r=rng(1764);c.save();c.translate(x,-wheel);c.rotate(phase)
 for(let i=0;i<3;i++){
   let pts=[]
   for(let j=0;j<=80;j++){
    let a=j*TAU/80,d=wheel-3-i*4.9+1.1*(r()-.5)
    pts.push([Math.cos(a)*d,Math.sin(a)*d])
   }
   path(c,through(pts),null,i===0?deep:i===1?'#8a663d':ink,i===0?5.5:i===1?2.7:1.8)
 }
 for(let n=0;n<16;n++){
   let a=n*TAU/16,b=a+(n%2===0?1:-1)*.24
   line(c,6*Math.cos(b),6*Math.sin(b),83*Math.cos(a),83*Math.sin(a),n%4===0?deep:'#4b4637',n%4===0?2.4:1.45)
 }
 dot(c,0,0,9.4,ink);dot(c,0,0,4.2,gold);line(c,32,-80,43,-74,red,3.67)
 c.restore()
}
function leg(c,l,near){
 let {hip:a,knee:k,ankle:b,pedal:v,tilt}=l
 line(c,0,bb,v.x,v.y,ink,6.1)
 const d='M'+a.x+' '+a.y+' L'+k.x+' '+k.y+' L'+b.x+' '+b.y
 path(c,d,null,deep,near?12.7:9.6);path(c,d,null,near?'#bc884b':'#776449',near?6.9:5.2)
 dot(c,k.x,k.y,5.6,ink);dot(c,k.x,k.y,3.8,ochre)
 withState(c,()=>{c.translate(v.x,v.y);c.rotate(tilt)
  brush(c,'M-20 -11 L-8 -7 L22 -12 L16 -6 L32 -3 L-17 0Z',ochre,deep,2.5)
  line(c,-17,2,19,2,deep,4.7)
 })
}
function plumage(c,p){
 c.translate(-53,-242+p.bounce);c.rotate(p.lean);c.translate(53,242)
 const body='M-204 -324 C-144 -306 -124 -342 -70 -348 Q-8 -352 -7 -372 Q-2 -385 -12 -423 Q-18 -465 12 -478 Q51 -492 80 -460 L79 -423 L40 -406 Q62 -370 64 -338 C70 -290 28 -250 -34 -240 Q-92 -235 -145 -274Z'
 brush(c,body,'#f4ebd3',ink,4.2)
 c.save();c.clip(new Path2D(body))
 wash(c,-74,-304,140,55,'#8a886a',.41,.11)
 wash(c,22,-360,22,100,'#706843',.34,-.28)
 let r=rng(6881)
 for(let n=0;n<33;n++)stamp(c,3,n,-136+r()*87,-278-r()*40,37+r()*95,13+r()*29,.55-r()*.42,.15+r()*.52)
 stamp(c,0,1,7,-403,26,125,-.12,.51)
 stamp(c,0,3,43,-346,34,86,-.31,.39)
 c.restore()
 nib(c,[[-25,-352],[-1,-372],[-5,-397],[-8,-417],[-2,-444]],4.5,ink)
 // High contrast flight feathers are written with the broad side of a splitting brush.
 for(let i=0;i<8;i++){
  const y=-328+i*6,x=-228+i*12
  nib(c,[[x,y],[x+46,y+13],[x+79,y+15],[x+129,y+7]],9+r()*7,i%3?ink:'#4c5043',r)
  stamp(c,3,i,x+37,y+7,103,24,.2,.58)
 }
 path(c,'M-165 -320 Q-69 -373 -18 -332 C-34 -294 -81 -294 -165 -320Z','#e8dec0',ink,3.1)
 for(let i=0;i<22;i++){let x=-144+(i%8)*13+(i/8)*7,y=-325+Math.floor(i/8)*8+Math.sin(i*.5)*4
  nib(c,[[x,y],[x-10,y+6],[x+2,y+4],[x+8,y+1]],2.8,i%3?ink:'#827962',r)}
 brush(c,'M-29 -344 Q-6 -364 22 -333 Q45 -300 104 -286 L100 -273 L70 -278 Q-2 -288 -45 -324','#e9dec3',ink,3.2)
 for(let i=0;i<4;i++)stamp(c,3,i,27,-306+i*3,108,12,.62,.73)
 c.translate(42,-414);c.rotate(p.nod);c.translate(-42,414)
 brush(c,'M-5 -422 Q-11 -457 -46 -463 L-12 -467 L-40 -477 Q-9 -472 16 -482 Q62 -497 81 -460 Q89 -420 54 -413 L32 -412','#f6edd8',deep,3.7)
 stamp(c,3,3,-1,-466,77,25,.47,.58)
 brush(c,'M75 -442 Q160 -428 297 -410 Q158 -346 122 -373 Q94 -388 75 -442','#d5a463',deep,3.7)
 path(c,'M91 -417 Q128 -355 240 -390 Q159 -355 116 -375Z','#aa592c')
 for(let i=0;i<6;i++)path(c,'M'+(89+i*9)+' -424 Q'+(105+i*6)+' '+(-349-i*6)+' '+(282-i*8)+' -409',null,'#69392193',1.1)
 brush(c,'M68 -448 Q74 -463 101 -452 Q206 -437 291 -418 Q313 -414 300 -391 L292 -405 Q184 -417 84 -424Z','#e1b674',deep,3.9)
 path(c,'M105 -445 L276 -420 L203 -427Z',rice)
 nib(c,[[279,-421],[301,-416],[304,-403],[300,-392]],6,red)
 dot(c,53,-450,14,'#bda077',ink,2)
 c.save();c.translate(55,-450);c.scale(1,p.blink);dot(c,0,0,9,deep);dot(c,2,-3,2.8,'#fffbdc');c.restore()
 nib(c,[[33,-462],[45,-469],[66,-470],[79,-462]],3.6,ink)
 path(c,'M48 -433 Q57 -424 76 -425',null,ink,2.3)
}
export function inkRider(c,p,s){
 c.save();c.lineCap='round';c.lineJoin='round'
 // Leave a little unpainted paper around the foreground wheels. This separates
 // dark spokes from the pine trunks when the rider overtakes the pack animal.
 const pale=(1-s.depth)*.62
 if(pale>0){
  for(const x of axles)wash(c,x,-wheel,138,129,'#f5e8c7',pale,.1)
  wash(c,0,-159,203,128,'#fff1d1',pale*.63,-.17)
  alpha(c,pale,()=>{for(const x of axles)dot(c,x,-wheel,wheel-3,null,'#f7edce',10)})
 }
 stamp(c,3,0,-3,6,559,18,.035,.54)
 for(let x of axles)wheelInk(c,x,p.spin)
 leg(c,p.legs[1],false)
 for(let l of ['M-148 -96 L-45 -209 L0 -91 L-148 -96','M-47 -209 L106 -210 L0 -91 M-45 -209 L-55 -237','M168 -96 Q140 -117 105 -210 L94 -246 L113 -274']){
  brush(c,l,null,deep,11);path(c,l,null,'#80704d',4.3)
 }
 path(c,'M-147 -105 L0 -113 A22 22 0 1 1 0 -69 L-147 -86',null,deep,2.6)
 dot(c,0,bb,24,null,ink,3.9)
 brush(c,'M81 -279 Q148 -289 123 -263',null,deep,8)
 dot(c,130,-288,11,ochre,ink,4)
 path(c,'M-88 -236 Q-68 -224 -15 -243 L-84 -247Z',ink,deep,3)
 for(let i=0;i<4;i++)line(c,74+i*6,-215,75+i*6,-205,red,3.6)
 leg(c,p.legs[0],true);dot(c,0,bb,8,deep);dot(c,0,bb,4.2,gold)
 plumage(c,p);c.restore()
}
