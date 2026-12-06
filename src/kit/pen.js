export const paper='#f5edda', ink='#182f32', rust='#a5492c', blue='#2a6063'
export const Song='"Songti SC","STSong","Songti TC","Noto Serif CJK SC","SimSun",serif'
export const Serif='Baskerville, "Hoefler Text", Georgia, serif'
export const Sans='"Avenir Next","PingFang SC","Helvetica Neue",sans-serif'
export const TAU=Math.PI*2
export function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
export function withState(c,fn){ c.save();fn(c);c.restore() }
export function alpha(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=Math.min(1,a);fn(c);c.restore()}
export function line(c,x,y,v,w,color,lw=1){c.beginPath();c.moveTo(x,y);c.lineTo(v,w);c.lineWidth=lw;c.strokeStyle=color;c.stroke()}
export function rect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
export function oval(c,x,y,rx,ry,fill,stroke,lw=1,theta=0){c.beginPath();c.ellipse(x,y,rx,ry,theta,0,TAU);paint(c,null,fill,stroke,lw)}
export function dot(c,x,y,r,fill,stroke,lw=1){oval(c,x,y,r,r,fill,stroke,lw)}
export function paint(c,p,fill,stroke,lw){if(fill){c.fillStyle=fill;p?c.fill(p):c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;p?c.stroke(p):c.stroke()}}
export function path(c,d,fill,stroke,lw=1){const p=typeof d==="string"?new Path2D(d):d;paint(c,p,fill,stroke,lw);return p}
export function text(c,s,x,y,size,font,color,align="left",weight="normal",track=0,max=0){
 c.save();c.font=weight+" "+size+"px "+font;c.fillStyle=color;c.textAlign=align;c.textBaseline="alphabetic"
 if(track)c.letterSpacing=track+"px"
 if(max)c.fillText(s,x,y,max);else c.fillText(s,x,y)
 c.restore()
}
export function sheet(w,h,scale,draw){
 const el=document.createElement('canvas');el.width=Math.round(w*scale);el.height=Math.round(h*scale)
 const c=el.getContext('2d',{willReadFrequently:true});c.scale(scale,scale);c.lineCap='round';c.lineJoin='round';draw(c);return el
}
export function hatch(c,d,angle,step,width,col,box){
 c.save();c.clip(typeof d==='string'?new Path2D(d):d);c.translate(box[0],box[1]);c.rotate(angle)
 let R=box[2];c.beginPath();for(let x=-R;x<=R;x+=step){c.moveTo(x,-R);c.lineTo(x,R)}
 c.strokeStyle=col;c.lineWidth=width;c.stroke();c.restore()
}
let grain
export function grainPaper(c,w,h,strength=1){
 if(!grain) grain=sheet(480,480,1,g=>{
   const rand=rng(72),d=g.createImageData(480,480)
   for(let j=0;j<d.data.length;j+=4){const z=Math.round(128+48*(rand()+rand()+rand()-1.5));d.data[j]=z+2;d.data[j+1]=z;d.data[j+2]=z-3;d.data[j+3]=255}g.putImageData(d,0,0)
   for(let j=0;j<1400;j++){let x=rand()*480,y=rand()*480;line(g,x,y,x+rand()*6-2,y+rand()*3-1.5,rand()<.58?'#5c5243':'#e1dac9',.3+rand()*.65)}
 })
 c.save();c.globalCompositeOperation="soft-light";c.globalAlpha=.34*strength;c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,w,h);c.restore()
}
export function rule(c,x,y,w,color){
 line(c,x-w/2,y,x-11,y,color,1.15);line(c,x+11,y,x+w/2,y,color,1.15)
 c.save();c.translate(x,y);c.rotate(Math.PI/4);rect(c,-3.2,-3.2,6.4,6.4,color);c.restore()
}
let graphite
export async function setPlate(src){graphite=new Image();graphite.src=src;await graphite.decode()}
export function pencil(c,x,y,w,h,a=1,part=0){
 if(!graphite)return
 c.save(); c.globalAlpha*=a;c.globalCompositeOperation='multiply'
 c.drawImage(graphite,0,part*112,960,112,x,y,w,h);c.restore()
}
