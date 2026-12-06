import {TAU,line,rect,dot,sheet,rng,oval,path,withState} from '../../kit/pen.js'
import {soft,mix} from '../../beat/timeline.js'
import {angle,release} from '../../beat/gestures3b.js'
import {axles,bb} from '../../rig/pose.js'
import {key,ink,navy,red,rust,washi,ochre,block,fade} from './plate.js'
const white='#fbf0cf',duck='#92ada4',saffron='#e8af4f'
let rims,body,head
export function prep(){
 rims??=sheet(210,210,2.25,c=>{
  c.translate(105,105)
  // The blue plate sits just outside the line block on the windward side.
  dot(c,1.5,-.75,90.7,null,'#377080',9.9)
  dot(c,0,0,91.3,null,key,9.4);dot(c,0,0,91.8,null,washi,4.6)
  dot(c,0,0,89.7,null,'#a15c38',1.5)
  for(let i=0;i<22;i++){
   c.rotate(TAU/22)
   line(c,0,8,0,86.4,key,1.47)
   line(c,1.4,18,1.4,84.8,'#f2d392',.84)
   path(c,'M-3 84L0 69L3 84Z',i%2?key:'#803b2c')
   if(i%2===0)line(c,-5,92,5,92,red,3.4)
  }
  dot(c,0,0,12,ochre,key,2.8);dot(c,0,0,6,washi,key,2);dot(c,0,0,2.9,red)
 })
 body??=sheet(410,236,2.4,c=>{c.translate(260,454);torso(c)})
 head??=sheet(398,182,2.45,c=>{c.translate(71,517);features(c)})
}
function leg(c,L,near){
 const {hip:h,knee:k,ankle:a,pedal:m,tilt}=L
 const d='M'+h.x+' '+h.y+'L'+k.x+' '+k.y+'L'+a.x+' '+a.y
 line(c,0,bb,m.x,m.y,key,8);line(c,0,bb,m.x,m.y,ochre,4)
 path(c,d,null,key,14.3);path(c,d,null,near?ochre:'#b66c44',9.8)
 line(c,k.x-2,k.y+2,a.x-1,a.y-1,near?'#f4ce76':'#9e512d',2)
 for(let j=0;j<6;j++){
  const q=.59+j*.062
  const x=mix(k.x,a.x,q),y=mix(k.y,a.y,q)
  line(c,x-3.1,y-1.2,x+3,y+1.2,rust,1.2)
 }
 withState(c,()=>{
  c.translate(m.x,m.y);c.rotate(tilt)
  rect(c,-19,0,40,6,key);rect(c,-16,1.6,31,2,ochre)
  block(c,'M-22-11 Q-18-16-12-14 L0-10 Q14-15 30-10 L23-6 Q34-4 33 0 L6-1 L-7 1 Q-25 2-22-11Z',near?'#db823c':'#b45b35',2.3)
  path(c,'M-13-7 Q4-5 24-7 M-15-6 L24-2',null,rust,1.36)
 })
}
function steel(c,d,w,col=red){
 path(c,d,null,key,w+4.4);path(c,d,null,col,w)
 c.save();c.translate(-.76,-1);path(c,d,null,'#f7d184',1.4);c.restore()
}
function bicycle(c,p){
 for(let x of axles)withState(c,()=>{
  c.translate(x,-96);c.rotate(p.spin);c.drawImage(rims,-105,-105,210,210)
 })
 for(const [x,a,b] of [[-148,3.68,5.97],[168,3.62,5.13]]){
  c.beginPath();c.arc(x,-96,102,a,b);c.lineWidth=6.7;c.strokeStyle=key;c.stroke()
  c.lineWidth=2.5;c.strokeStyle=ochre;c.stroke()
 }
 leg(c,p.legs[1],false)
 steel(c,'M-148-96L-43-207L1-91L-148-96',4.7,ink)
 steel(c,'M-43-206L100-206L0-91L-55-242',8)
 steel(c,'M93-242 Q108-155 168-96',7,navy)
 steel(c,'M94-242 Q148-268 121-281 L91-282',4,ochre)
 path(c,'M113-260 Q157-253 147-212',null,key,1.8)
 block(c,'M-88-248 Q-75-253 -16-245 L-19-237 Q-37-238 -50-232 Q-77-226 -84-236Z',rust,3)
 path(c,'M-77-236L-49-236',null,ochre,2.3)
 for(const x of [-32,-23,63,72,81])line(c,x,-210,x+2,-203,washi,2)
 line(c,86,-281,109,-281,key,11)
 for(let j=0;j<6;j++)line(c,89+3.2*j,-284,91+3.2*j,-278,ochre,1.65)
 path(c,'M-151-107 L-2-119 A28 28 0 1 1 0-63 L-149-85 A11 11 0 0 1 -151-107Z',null,key,3)
 path(c,'M-151-107 L-2-119 A28 28 0 1 1 0-63 L-149-85 A11 11 0 0 1 -151-107Z',null,ochre,1.15)
 withState(c,()=>{
  c.translate(0,bb);c.rotate(p.legs[0].phi)
  dot(c,0,0,24,washi,key,2.45)
  for(let j=0;j<7;j++){c.rotate(TAU/7);oval(c,0,13,3.7,7,red,key,1.1)}
 })
 leg(c,p.legs[0],true)
 dot(c,0,bb,6.9,ochre,key,2);dot(c,0,bb,3,red)
}
function torso(c){
 // The far primaries, belly and trailing indigo plumes share the line block.
 block(c,'M-123-335 Q-196-320-239-366 Q-235-345-202-325 L-238-334 Q-205-286-109-289Z',navy,3.5)
 path(c,'M-222-351 Q-196-327-165-325 M-225-325Q-196-306-170-308',null,washi,2)
 block(c,'M-194-321 Q-123-374-69-360 Q-23-353-18-382 L15-435 L56-415 Q41-383 60-340 C86-278 9-239-45-243 C-100-243-158-272-194-321Z',white,3.4)
 path(c,'M-156-294 Q-94-257-44-261 Q15-258 43-292 Q25-253-42-247 Q-97-250-156-294Z',duck)
 path(c,'M-56-257 l10 4 14-3 M-33-256l8 3 12-5 M-16-262l8 5 20-11 M-82-262l13 5 8-3',null,ink,1.6)
 const wing=block(c,'M-201-323 Q-154-312-104-341 Q-52-372-22-332 C-9-303-45-272-98-278 Q-155-278-201-323Z',fade(c,-343,-281,[[0,'#b4c3b1'],[1,'#57868b']]),3.1)
 c.save();c.clip(wing)
 for(let j=0;j<6;j++){
  const x=-189+j*12,y=-306+j*6
  path(c,'M'+x+' '+y+' q43 3 95-29 q-41 35-86 35Z',j<3?navy:washi,key,1.35)
 }
 for(let j=0;j<4;j++)for(let n=0;n<4;n++){
  const x=-117+j*19+7*(n%2),y=-346+n*11
  path(c,'M'+x+' '+y+'q-1 16 18 1 q-11 5-18-1Z',white,ink,1.23)
 }
 c.restore()
 // Reed cape, bound at the throat and frayed at the lower hem.
 const cape=block(c,'M22-403 C-14-391-47-379-77-379 L-97-373 L-163-367 L-142-360 L-191-350 L-166-347 L-212-333 Q-120-304-61-328 L-67-317 L-39-327 L-34-319 L-15-332 L16-323 C41-339 53-365 48-392Z','#c3954d',2.8)
 c.save();c.clip(cape)
 const r=rng(971)
 for(let j=0;j<87;j++){
  const x=-224+j*3.36,y=-330-66*((x+220)/300)**3
  path(c,'M'+x+' -306 Q'+(x+22)+' '+y+' '+(x+93)+' -399',null,[key,'#ead58a','#68452c','#f4d98d','#76502e'][j%5],.7+r()*1.65)
 }
 for(let j=0;j<3;j++){
  c.save();c.translate(0,j*3);path(c,'M-179-355 Q-71-327 45-387',null,j===2?key:'#754323',1.5);c.restore()
 }
 c.restore()
 block(c,'M-18-398 Q8-379 52-393 L54-377 Q14-364-24-382Z',red,2.5)
 path(c,'M-11-387 L16-381 L48-386',null,'#f5cc72',1.76)
 block(c,'M-25-384 Q-50-417-73-392 Q-68-373-25-384Z',red,2.2)
 block(c,'M-21-384 Q-74-355-126-380 L-115-392 L-144-406 Q-88-383-37-399Z',red,2.5)
 path(c,'M-25-389Q-67-375-114-388',null,'#f0ae61',1.7)
 block(c,'M-28-394 L-14-395 L-13-380 L-26-377Z',ochre,2.5)
 block(c,'M-25-336 Q2-332 30-311 Q63-289 97-290 Q110-285 104-278 L92-278 Q91-273 80-274 Q76-268 59-277 C-16-284-48-318-39-328Z',white,2.8)
 path(c,'M-31-323 Q5-289 80-275 M-12-316 Q22-289 91-278 M25-305Q58-286 99-284',null,navy,1.6)
}
function features(c){
 block(c,'M-10-393 Q10-436-26-446 L-12-453 Q-45-459-59-475 Q-25-466 2-474 L-32-490 Q19-486 31-491 C72-501 102-468 85-436 L45-396 Q39-381 43-379',white,3.4)
 path(c,'M-35-468 Q-6-464 10-474 Q17-477 39-475 Q7-465 19-437 L10-412 L7-439 L-11-449 L-2-453Z',duck)
 path(c,'M-34-471Q3-460 26-479 M-11-449 Q14-455 13-433 M3-457 Q16-460 23-449 M15-402 Q14-418 26-428 M26-403L35-417 M33-400L43-411',null,ink,1.52)
 const pouch=block(c,'M68-435 Q179-434 293-410 C236-385 195-357 143-359 Q94-364 83-403Z',fade(c,-428,-359,[[0,'#f7d076'],[.56,'#e4a64b'],[1,'#c65e36']]),3.1)
 c.save();c.clip(pouch)
 for(let j=0;j<13;j++){
  const x=86+j*3
  path(c,'M'+x+'-424 Q'+(101+j*2.7)+' '+(-322-j*7.4)+' 302-412',null,j%2?rust:'#ffda7a',1.14)
 }
 c.restore()
 block(c,'M67-461 Q152-455 291-424 Q313-418 303-397 L294-388 L288-406 Q219-421 75-430Z','#f6c960',3.06)
 path(c,'M87-455 Q174-442 278-425 L255-424 L98-448Z',white)
 path(c,'M73-439 Q221-425 292-412 M113-441L167-434',null,rust,1.5)
 block(c,'M281-425 Q316-421 303-397 L294-388 L288-406 L273-409 Q285-414 281-425Z',red,1.9)
 oval(c,103,-449,5,2,key,null,0,.09)
 block(c,'M29-462 Q46-484 71-473 L84-452 L73-430 Q44-428 34-446Z','#739790',2.3)
 block(c,'M29-463 Q49-480 68-470 L77-458 L66-446 L42-447Z','#fbefc9',2.1)
 path(c,'M30-476 Q58-492 75-472 Q53-483 30-476Z',ink)
 dot(c,56,-458,10.6,ochre,key,1.6);dot(c,59,-458,6.6,key);dot(c,61,-460,1.87,white)
}

export function pelican(c,p,s){
 c.lineCap='round';c.lineJoin='round'
 bicycle(c,p)
 withState(c,()=>{
  c.translate(-44,-244+p.bounce);c.rotate(p.lean*.74);c.translate(44,244)
  c.drawImage(body,-260,-454,410,236)
  c.translate(25,-412);c.rotate(angle(p,s.u));c.translate(-25,412)
  c.drawImage(head,-71,-517,398,182)
  const e=soft(3.13,3.9,s.u)
  if(e>0&&s.u<release){
   const y=-416+28*e,x=216+79*e
   oval(c,x,y,2.2+4.5*e,2.2+7.8*e,'#dce7d3',navy,1.62)
   oval(c,x-2,y+1,.45+e,1+2*e,'#fffbe9')
  }
 })
}
