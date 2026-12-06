import {paper,ink,rust,blue,Song,Serif,rect,text,line,oval,dot,alpha,path,pencil,grainPaper,sheet,TAU,rule,withState,hatch} from '../kit/pen.js'
import {rider} from '../rig/pelican.js'
import {pose} from '../rig/pose.js'
import {smooth,clamp,mix} from '../beat/timeline.js'
let wall,stage
function backdrop(c){
 rect(c,0,0,1000,1000,'#c6c8b0')
 for(let n=0;n<25;n++){
  let x=n*40;const g=c.createLinearGradient(x,0,x+40,0)
  g.addColorStop(0,'#a4b4a4');g.addColorStop(.38,'#d1d1b9');g.addColorStop(.73,'#bfc5ae');g.addColorStop(1,'#a1b5a6');rect(c,x,0,40,1000,g)
 }
 alpha(c,.72,()=>{
  for(let x of [211,500,789]){
   dot(c,x,261,74,null,'#506d63',1.3);dot(c,x,261,70,null,'#506d63',1)
   for(let i=0;i<18;i++){let a=i*TAU/18;line(c,x+6*Math.cos(a),261+6*Math.sin(a),x+66*Math.cos(a),261+66*Math.sin(a),'#506d63',1)}
  }
 })
 const g=c.createRadialGradient(500,490,10,500,490,560)
 g.addColorStop(0,'#f7e5b295');g.addColorStop(.74,'#f7e5b216');g.addColorStop(1,'#0a2d2b46');rect(c,0,0,1000,1000,g)
 grainPaper(c,1000,1000)
}
function mic(c,x,y,a,z,flag,color){
 withState(c,()=>{
   c.translate(x,659);c.scale(z,z)
   oval(c,0,-1,39,7,'#1b3435');oval(c,0,-6,30,5,'#5c6d69',ink,1.2)
   const cx=a,cy=-y
   line(c,0,-8,cx*.44,cy*.75,ink,6.4);line(c,1,-8,cx*.44+1,cy*.75,'#bdbbb0',2)
   line(c,cx*.44,cy*.75,cx,cy,ink,6);dot(c,cx*.44,cy*.75,7,'#667671',ink,2.2)
   c.translate(cx,cy);c.rotate(Math.sign(a)*.92)
   rect(c,-6,-38,12,44,ink)
   if(flag){rect(c,-16,-29,32,24,color);rect(c,-12,-25,24,2,'#e8cf99')}
   c.beginPath();c.roundRect(-13,-61,26,31,10);c.fillStyle='#263d42';c.fill();c.strokeStyle='#14282d';c.lineWidth=2.3;c.stroke()
   for(let j=0;j<4;j++)line(c,-9,-55+4*j,9,-55+4*j,'#9daaa2',.96)
 })
}
function table(c){
 // Empty press chair, stitched leather edge, brass buttons.
 path(c,'M345 670 L328 456 Q325 413 382 402 Q503 375 618 403 Q675 415 672 458 L654 670Z','#743c30',ink,4.7)
 path(c,'M356 661 L340 456 Q340 422 391 414 Q497 390 608 414 Q660 420 660 461 L644 660Z','#954c38','#e0a957',2.3)
 path(c,'M368 620 Q374 488 363 461 Q478 417 640 449 Q623 551 634 617Z','#89402f')
 for(let x of [384,456,528,600])for(let y of [472,535,598]){
  let a=x+(y===535?21:0)
  path(c,'M'+(a-23)+' '+(y-25)+' l46 50 M'+(a+22)+' '+(y-25)+' l-44 50',null,'#6a312576',1.8)
  dot(c,a,y+1,5.8,'#6a3026');dot(c,a,y-1,3.1,'#bd7453')
 }
 rect(c,0,634,1000,62,'#bc7245');rect(c,0,680,1000,320,'#133a3d')
 for(let y of [637,660,673,685])line(c,0,y,1000,y,y===685?'#d9af6e':'#85412f',1.7)
 for(let i=0;i<28;i++)alpha(c,.13,()=>line(c,12+i*38,699,12+i*38,1000,'#6d9e8c',1.2))
 mic(c,119,112,91,.92,true,'#e6debc');mic(c,221,149,54,.94,true,'#154f56')
 mic(c,305,112,49,1.02,false,'');mic(c,365,72,31,1.01,true,'#b85f39')
 mic(c,629,94,-38,.91,true,'#e0d8b6');mic(c,714,153,-48,.92,false,'')
 mic(c,786,123,-64,1.04,true,'#22535a');mic(c,886,88,-86,.89,true,'#a45038')
 path(c,'M350 687 L366 621 H634 L650 687Z','#e6d8b7',ink,2.5)
 path(c,'M360 683 L372 628 H628 L640 683Z','#f9edcf','#a8703a',1.4)
 text(c,'鹈鹕（本人）',504,667,31,Song,ink,'center','700',1.5)
 alpha(c,.55,()=>rule(c,500,737,207,'#d4b574'))
}
export function press(c,t=126){
 wall??=sheet(1000,1000,1.55,backdrop);stage??=sheet(1000,1000,1.65,table)
 c.drawImage(wall,0,0,1000,1000)
 if(t>136.19&&t<136.85){
  const u=clamp((t-136.19)/.66),x=mix(-196,1175,u)
  withState(c,()=>{c.translate(x,593);c.scale(.60,.60);rider(c,pose(1.9*u,t,x/.60),'#2b6664',{noShadow:true})})
 }
 c.drawImage(stage,0,0,1000,1000)
 for(let f of [131,132,133]){const a=t-f;if(a>=0&&a<.2)alpha(c,.66*Math.exp(-20*a),()=>rect(c,0,0,1000,1000,'#fffbea'))}
}
