// Iron-stained sandstone. The strata and exfoliation mask are locked to the wall.
import {rng,sheet,line,path,oval,alpha,TAU} from '../../kit/pen.js'
const rand=rng(53399),field=Float32Array.from({length:65536},()=>rand()*2-1)
function N(x,y){
 const a=Math.floor(x),b=Math.floor(y),i=a+256*b
 x-=a;y-=b;x*=x*(3-2*x);y*=y*(3-2*y)
 return (1-y)*(field[i&65535]*(1-x)+field[(i+1)&65535]*x)+y*(field[(i+256)&65535]*(1-x)+field[(i+257)&65535]*x)
}
let base,wear
const W=2000,H=1140
function stone(){
 const r=rng(6621)
 let pores
 base=sheet(W,H,1,c=>{
  const im=c.createImageData(W,H),v=im.data
  pores=c.createImageData(W,H)
  const ps=pores.data
  for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k+=4){
    const m=N(x/280,y/238),t=N(x/94+101,y/84),b=N(x/45,y/36+18)
    const yy=y+x*.056+22*m+12*t+4*b+N(x/6,y/6)*1.45
    const n=N(x/16,yy/12),u=N(x/5.8,yy/5.3),f=N(x/2.2,yy/1.9)
    const strata=N(x/184,yy/10)*.55+N(x/80,yy/3.2)*.29+N(x/60,yy/1.3)*.16
    const haze=N(x/111+22,y/113+37)*.45+.55*m
    const rind=m*.42+t*.35+b*.14+n*.1+u*.08+f*.04
    const ledge=(rind<-.185?-8:0)+(rind<-.4?-10:0)+(rind>.285?8:0)
    const fleck=r()*2-1, grit=r()*2-1
    const dz=5.9*f+7.5*u+10*n+18*strata+fleck*10+grit*6
    const sand=dz+11*t+10*b+12*m+ledge
    const edge=Math.max(0,(Math.abs(x-991)-485)/563)+Math.max(0,(Math.abs(y-556)-326)/324)
    const patina=Math.max(0,Math.min(1,(haze+.15)*1.6)),knot=(r()*1.7+f+u*.7+strata*.6)
    const pit=knot>2.98?32:knot>2.7?15:0,lum=sand-24*edge-pit
    v[k]=213+lum*.81+patina*6;v[k+1]=150+lum+patina*18;v[k+2]=97+lum*.93+patina*21;v[k+3]=255
    ps[k]=v[k];ps[k+1]=v[k+1];ps[k+2]=v[k+2];ps[k+3]=Math.max(0,10+(n*.6+u*.6+f*.65+fleck*.86)*25+pit*4+(fleck>.915&&u>.3?142:0))
  }
  c.putImageData(im,0,0)
  // Broad, partly flaked plates. Lifted edges take the light on one face only.
  for(let n=0;n<255;n++){
    const x=r()*W,y=r()*H,s=4+r()**3*62,a=-.2+r()*.4
    let d=new Path2D()
    for(let q=0;q<16;q++){let th=q/16*TAU,z=s*(.64+r()*.44),dx=z*Math.cos(th)
     d.lineTo(x+dx,y+z*.48*Math.sin(th)+dx*a)}
    d.closePath();path(c,d,r()<.62?'#ebb88226':'#88452218','#f6cc954c',.45+r())
  }
  // Fractures are recursively split polylines, not screen-space noise.
  function fissure(x,y,u,v,w,depth){
    const a=[[x,y]]
    function divide(x0,y0,x1,y1,n){
      if(n<1){a.push([x1,y1]);return}
      let dx=x1-x0,dy=y1-y0,q=(r()-.5)*.36,f=.24+r()*.47
      const X=x0+f*dx+q*dy,Y=y0+f*dy-q*dx
      divide(x0,y0,X,Y,n-1);divide(X,Y,x1,y1,n-1)
    }
    divide(x,y,u,v,6)
    for(let n=1;n<a.length;n++){
     const [x0,y0]=a[n-1],[x1,y1]=a[n],sz=w*(.25+.9*r())*(1-n/86)
     line(c,x0,y0+sz*1.33,x1,y1+sz*1.33,'#ffd59673',sz*.9)
     line(c,x0,y0,x1,y1,'#66392268',sz)
     if(depth>0&&r()<.038)fissure(x1,y1,x1+(r()-.46)*132,y1+(r()-.43)*145,w*.59,depth-1)
    }
  }
  for(let f of [[-11,106,327,254,4.8],[336,-12,501,271,2.9],[771,8,1189,90,2.2],[1393,0,1562,200,4],[2113,353,1619,328,3.8],[2015,872,1681,895,3.1],[134,1133,415,805,4.2],[536,1166,697,927,4.1],[1608,1180,1382,861,3],[24,514,346,449,2.2],[967,1139,956,1016,2]])fissure(...f,2)
  for(let n=0;n<94;n++){
   const x=r()*W,y=r()*H,f=r()*2.7-.99,s=r()*r()*140+19
   fissure(x,y,x+s*Math.cos(f),y+s*Math.sin(f),.37+r()*1.27,0)
  }
  // Large splits in the sandstone expose ochre and a narrow kaolin lip.
  // Allow each thin stratum to disappear, then emerge further along the ledge.
  for(const [X,Y,L,A,sz] of [[70,112,510,.061,1.22],[1110,62,620,-.072,1.3],[1450,428,541,-.081,.69],[85,885,523,.06,.79],[428,1092,629,-.087,1.05],[1269,1002,750,.04,.91]]){
   const q=rng(168+X)
   let last=Y
   for(let i=0;i<L;i+=1.4){
    const t=i/L,f=Math.sin(t*Math.PI)**.5*sz
    const v=Y+A*i+f*(N(i/101,X)*29+N(i/29,Y)*13+N(i/9,17)*5+N(i/3,111)*2)
    const z=Math.abs(f*(N(i/56,69)*11+N(i/21,Y)*3+q()*2.1))
    if(q()>.08){
     line(c,X+i-1.4,last,X+i,v,'#52230f55',.5+z*.33)
     line(c,X+i,v+z*.18,X+i-.9,v+z,'#f9d09859',1.9)
     line(c,X+i,v-z*.1,X+i+.8,v-z*(1+q()*.8),'#8f4f2821',1.4)
    }
    last=v
   }
  }
  // Discontinuous bands of powder and thin mineral inclusions.
  for(let n=0;n<580;n++){
    const x=r()*W,y=r()*H,spread=r()*91+11
    for(let j=0;j<30;j++){
      let k=(r()-.5)*spread,z=r()**3*2+.3,xx=x+k,yy=y+(r()-.5)*22-k*.06
      oval(c,xx,yy,z*(1+r()),z*(.25+r()*.55),r()<.6?'#672f1d39':'#ffdfa87d',null,0,-.14)
    }
  }
 })
 wear=sheet(W,H,1,c=>c.putImageData(pores,0,0))
}
export function wall(c){
 if(!base)stone()
 c.drawImage(base,-500,-70)
}
export function flake(c){if(wear)c.drawImage(wear,-500,-70)}
// Rasterise dry paint once, disperse the edge and remove small irregular islands.
const library=new Map()
export function stamp(c,key,box,draw,power=1,density=1.5){
 const [x,y,w,h]=box
 if(!library.has(key)){
  const plate=sheet(w,h,density,g=>{g.translate(-x,-y);draw(g)})
  const g=plate.getContext('2d'),W=plate.width,H=plate.height,d=g.getImageData(0,0,W,H),v=d.data,source=v.slice()
  const random=rng(key.split('').reduce((a,b)=>Math.imul(a,33)+b.charCodeAt(0),16801))
  for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++){
    const idx=(j*W+i)*4
    const xx=i/density,yy=j/density
    const r=random()-.5, b=N(xx*.38,yy*.38)
    const dx=Math.round((r*.92+b)*power*density*.77),dy=Math.round((random()-.5+N(yy*.44+34,xx*.43))*power*density*.7)
    const k=idx+(dx+W*dy)*4
    if(!source[k+3]){v[idx+3]=0;continue}
    let n=N(xx*.087+34,yy*.105+52),q=N(xx*.94,yy*.94)
    const dust=.77*q+b*.7+r+n*.59
    const a=1-Math.min(.9,Math.max(0,.072+Math.max(0,dust)*.17+(dust>1.25?.51:0)+r*.125)*power),f=power*(n*11+q*14+r*21)
    v[idx]=source[k]+f;v[idx+1]=source[k+1]+f;v[idx+2]=source[k+2]+f*.82;v[idx+3]=source[k+3]*a
  }
  g.putImageData(d,0,0);library.set(key,plate)
 }
 c.drawImage(library.get(key),x,y,w,h)
}
