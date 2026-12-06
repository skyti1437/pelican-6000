import {Bits,rnd} from './pixels.js'
import {axles} from '../../rig/pose.js'

const sprite=new Bits(164,137,-77,-132),plumes=new Bits(164,87,-77,-138),crown=new Bits(110,50,-24,-129)
const xy=p=>[rnd(p.x/4),rnd(p.y/4)]
const tau=Math.PI*2
const duck=n=>rnd(3*Math.max(0,1-((n-36)/6)**2))
// The outer row never drops below the road. On landing the upper arc loses
// one row of pixels and the rear and front contact patches broaden.
function tyre(b,x,p,squash){
 const y=-24+squash,R=23.65,S=R-.5*squash
 for(let i=0;i<12;i++){
  const a=i*tau/12+p.spin
  b.line(x+2*Math.cos(a+.4),y+2*Math.sin(a+.4),x+20*Math.cos(a),y+(20-squash)*Math.sin(a),i%3===1?15:2)
 }
 for(let j=-24;j<=23;j++)for(let k=-24;k<=24;k++){
  const r=Math.hypot(k,(j+.5*squash)*R/S),hi=k+j<0
  if(r>=19.2&&r<=R)b.dot(x+k,y+j,r<20.4||r>22.8?1:r<21.65?(hi?10:12):2)
 }
 if(squash)b.bar(x-7,-1,15,1,1)
 for(let j=0;j<4;j++){
  const a=j*tau/4+p.spin
  const u=rnd(x+21*Math.cos(a)),v=rnd(y+(21-squash)*Math.sin(a))
  b.bar(u-1,v-1,2,2,j%2?22:23)
 }
 b.oval(x,y,3,3,1);b.oval(x-1,y-1,1,1,10)
}
function rod(b,v,k){
 b.route(v,1,4);b.route(v,k,2)
 for(let i=0;i<v.length;i+=2)b.dot(v[i]-1,v[i+1]-1,9)
}
function leg(b,L,near,drop){
 const [h,i]=xy(L.hip),[x,y]=xy(L.knee),[a,z]=xy(L.ankle),[u,v]=xy(L.pedal)
 const o=near?22:27,e=near?21:23,f=near?23:24,D=rnd(7*L.tilt)
 b.line(0,-23+drop,u,v+drop,1,3)
 b.line(0,-23+drop,u,v+drop,near?10:13)
 b.route([h,i+drop,x,y+drop,a,z+drop],1,6)
 b.route([h,i+drop,x,y+drop,a,z+drop],o,3)
 b.line(x-1,y+drop+2,a-1,z+drop-1,e)
 b.bar(x-1,y+drop-1,3,3,f)
 const Y=v+drop
 b.bar(u-6,Y,12,3,1);b.bar(u-5,Y+1,8,1,near?12:4)
 b.poly([u-5,Y-3,u-3,Y-5,u,Y-3,u+5,Y-4+D,u+8,Y-2+D,u+7,Y+1+D,u-4,Y+1],1)
 b.poly([u-4,Y-3,u-3,Y-4,u,Y-2,u+4,Y-3+D,u+6,Y-2+D,u+7,Y+D,u-4,Y],f)
 b.route([u-3,Y-3,u-1,Y-2,u+5,Y-2+D],o)
 b.line(u+3,Y-1+D,u+6,Y-1+D,1)
 b.dot(u-3,Y-3,e)
}
function bicycle(b,p,d){
 const back=rnd(axles[0]/4),front=rnd(axles[1]/4)
 for(let x of [back,front])tyre(b,x,p,d)
 for(let [x,a,sweep] of [[back,3.52,2.28],[front,3.75,1.46]]){
  const v=[]
  for(let i=0;i<29;i++){
   const t=a+i*sweep/28
   v.push(x+25.5*Math.cos(t),-24+d+(25.5-d)*Math.sin(t))
  }
  b.route(v,1,3);b.route(v,23)
 }
 b.route([-55,-53+d,-22,-53+d,-17,-51+d],1,2)
 b.route([-53,-53+d,-37,-24+d,-27,-53+d],2)
 b.bar(-56,-53+d,3,4,1);b.bar(-56,-52+d,2,2,23)
 leg(b,p.legs[1],false,d)
 const v=-24+d,m=-52+d
 rod(b,[back,v,-11,m,24,m,0,v+1,back,v],23)
 rod(b,[0,v+1,-14,-60+d],23)
 rod(b,[23,-60+d,28,-44+d,36,-31+d,front,v],23)
 b.line(-7,m-1,9,m-1,21)
 b.line(24,-54+d,26,-49+d,21)
 b.route([-37,-27+d,-1,-30+d,3,-29+d,5,-27+d],1)
 b.route([-37,-21+d,-1,-16+d,3,-17+d],1)
 b.oval(back,v,3,3,1);b.oval(back,v,1,1,11)
 b.oval(front,v,3,3,1);b.oval(front,v,1,1,11)
 b.oval(0,v+1,7,7,1);b.oval(0,v+1,5,5,11);b.oval(0,v+1,4,4,2)
 for(let i=0;i<4;i++){
  const a=i*tau/4+p.legs[0].phi
  b.line(0,v+1,5*Math.cos(a),v+1+5*Math.sin(a),11)
 }
 leg(b,p.legs[0],true,d)
 b.oval(0,v+1,2,2,1);b.dot(0,v,9)
 b.poly([-23,-64+d,-14,-64+d,-3,-62+d,-5,-59+d,-18,-58+d,-22,-60+d],1)
 b.line(-20,-62+d,-8,-61+d,27,2)
 // Cable, brake and a brass bell are separately keyed against the sea.
 b.route([24,-56+d,24,-61+d,32,-65+d,32,-70+d,24,-70+d],1,4)
 b.route([24,-56+d,24,-61+d,32,-65+d,32,-70+d,24,-70+d],11,2)
 b.route([30,-65+d,36,-64+d,35,-56+d,38,-50+d],1)
 b.bar(19,-72+d,9,4,1)
 b.oval(33,-73+d,4,4,1);b.oval(33,-73+d,3,2,22);b.bar(31,-75+d,3,2,21)
 b.bar(29,-72+d,10,2,1);b.dot(32,-75+d,10);b.dot(33,-77+d,1)
}
function face(g,p){
 g.clear()
 g.poly([-10,-113,-5,-113,-12,-118,-3,-117,-7,-121,4,-119,12,-121,17,-120,21,-117,24,-112,23,-106,18,-101,9,-100,3,-104,0,-110],10)
 g.poly([-8,-116,-1,-116,5,-114,9,-114,4,-111,2,-108,-3,-114],11)
 g.poly([-4,-119,6,-117,11,-119,16,-118,16,-117,8,-116],9)
 g.route([-10,-113,-4,-113,-7,-115],12)
 g.poly([7,-111,13,-118,20,-117,23,-113,22,-106,15,-103,9,-105],22)
 g.poly([12,-113,16,-117,20,-116,23,-112,21,-109,17,-109],21)
 g.oval(15,-112,6,6,1);g.oval(15,-112,5,5,10)
 if(p.blink>.48){
  g.oval(17,-112,3,4,1);g.dot(16,-114,10);g.dot(18,-110,13)
 }else {g.oval(15,-112,5,5,9);g.line(11,-112,20,-112,1,2)}
 g.route([9,-117,14,-119,18,-119],1)
 // Pouch and hook remain separate from the long, nearly straight upper bill.
 const t=rnd(p.nod*48)
 g.poly([20,-111,36,-110,62,-106+t,74,-103+t,76,-101+t,75,-97+t,73,-96+t,72,-100+t,54,-93+t,43,-90,34,-89,29,-90,25,-93,22,-100],1)
 g.poly([22,-108,52,-105+t,70,-101+t,53,-94+t,41,-91,34,-90,29,-92,24,-99],23)
 g.poly([23,-107,68,-101+t,50,-95+t,37,-92,31,-93,27,-96],22)
 g.poly([24,-104,54,-102+t,41,-98,30,-97],21)
 g.route([27,-101,31,-96,36,-95],9)
 g.poly([21,-111,36,-110,61,-106+t,74,-103+t,75,-101+t,74,-98+t,72,-101+t,49,-103+t,23,-105],22)
 g.route([21,-110,43,-108,63,-105+t,70,-103+t],21,2)
 g.route([23,-109,36,-109,54,-106+t],9)
 g.route([22,-105,51,-103+t,72,-101+t],1)
 g.bar(26,-109,3,1,24);g.line(73,-102+t,74,-99+t,23,2)
 g.edge(1)
}
function bird(b,p,d,n){
 const g=plumes,j=rnd(p.bounce/4),a=rnd(2*Math.sin(n*.52)),v=rnd(p.lean*69)
 g.clear()
 // Swept tail, white neck, folded far wing and a forward wing on the grips.
 g.poly([-48,-80,-57,-89,-48,-86,-54,-91,-34,-85,-17,-88,1,-89,6,-105,16,-105,14,-97,15,-89,18,-81,13,-71,4,-66,-7,-61,-20,-61,-30,-64,-41,-71,-52,-73,-46,-75,-56,-79],11)
 g.poly([-56,-87,-47,-83,-50,-87,-38,-82,-34,-75,-47,-77],3)
 g.poly([-49,-78,-39,-76,-36,-72,-43,-73],13)
 g.poly([-38,-79,-15,-86,1,-87,4,-107,13,-108,12,-99,15,-90,14,-82,9,-74,3,-69,-14,-64,-24,-65,-35,-70],10)
 g.poly([-34,-73,-22,-69,-10,-70,-5,-72,6,-71,12,-78,8,-71,-1,-66,-12,-63,-23,-64],11)
 g.route([-29,-66,-17,-62,-10,-62],13,2)
 g.poly([11,-102,15,-103,13,-98,17,-87,14,-81,11,-86,9,-95],11)
 g.route([7,-98,6,-93,4,-90],12)
 // A red harbour kerchief streams in two independently animated tips.
 g.poly([0,-91,-12,-96,-22,-95+a,-34,-99+a,-31,-94+a,-36,-92+a,-24,-90+a,-16,-90,-12,-91,-2,-87],24)
 g.poly([0,-92,-12,-96,-21,-95+a,-32,-98+a,-28,-94+a,-21,-93+a,-12,-94,-1,-90],23)
 g.route([-3,-91,-14,-94,-21,-93+a,-28,-95+a],22)
 g.poly([-6,-88,-3,-93,13,-92,16,-89,12,-86,-1,-86],1)
 g.poly([-4,-88,-2,-92,13,-91,15,-89,10,-87,-1,-87],23)
 g.bar(-5,-92,5,4,24);g.bar(-4,-92,3,2,22);g.line(2,-90,10,-89,22)
 g.poly([-48,-82,-44,-81,-29,-86,-19,-87,-9,-86,-6,-83,-8,-77,-18,-72,-29,-72,-38,-75],2)
 g.poly([-44,-81,-33,-83,-25,-86,-14,-85,-9,-83,-9,-79,-18,-74,-27,-73,-36,-76],11)
 g.poly([-41,-81,-32,-82,-25,-85,-14,-84,-10,-81,-15,-78,-27,-76,-34,-78],10)
 g.poly([-46,-81,-37,-80,-28,-82,-34,-78,-26,-79,-33,-75,-40,-77],3)
 for(let i=0;i<3;i++)g.route([-28+i*5,-80,-25+i*5,-78,-20+i*5,-81],12)
 g.route([-9,-85,-3,-85,7,-78,15,-75,23,-74,26,-72,23,-69,13,-69,5,-71,-5,-76,-9,-79],1,2)
 g.poly([-8,-85,-4,-84,5,-78,12,-75,23,-73,25,-72,23,-70,13,-70,5,-72,-5,-77,-9,-81],11)
 g.poly([-9,-85,-4,-84,5,-78,15,-74,22,-73,14,-72,4,-75,-6,-79],10)
 g.line(8,-74,20,-71,12);g.bar(19,-73,5,1,9)
 g.edge(1,2)
 b.put(g,0,d+j)
 face(crown,p)
 b.put(crown,v,d+j+duck(n))
}
export function ride(c,p,s){
 const n=rnd(s.actorU*12),d=n===42?1:0
 sprite.clear()
 bicycle(sprite,p,d);bird(sprite,p,d,n)
 sprite.display(c)
}
// The last dark column of the hooked nail, not the centre of the bird.
export const tip=(p,n=36)=>[76+rnd(p.lean*69),-100+rnd(p.nod*48)+rnd(p.bounce/4)+duck(n)]
