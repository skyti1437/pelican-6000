import {browser,fm,result} from './env.mjs'
import {page} from './page.mjs'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const dir=result+'/final',review=dir+'/review',film=dir+'/6000年鹈鹕.mp4'
const hero=JSON.parse(fs.readFileSync(review+'/选帧.json'))
const zoom=[31.95,32.45,32.97,33.17,33.30,33.317,33.37,33.48,33.61,33.83,33.95,34.13]
const gates=Array.from({length:21},(_,j)=>5+j*6)
const extra=[0,1.8,2.3,2.85,3.4,3.75,89.05,91.25,98,104,109.75,110.25,124.98,125.35,126,127,131,132,133,136.49,136.85,136.9833]
const n=t=>Math.round(t*60),w=576,h=324,bytes=w*h*3
const frames=[...new Set([...hero.map(x=>x[0]),...zoom,...gates,...extra].map(n))].sort((a,b)=>a-b)
const select=frames.map(i=>'eq(n\\,'+i+')').join('+')
const filter='select='+select+',scale='+w+':'+h+':flags=area+accurate_rnd:in_color_matrix=bt709:in_range=tv:out_range=full,format=rgb24'
const raw=execFileSync(fm,['-v','error','-xerror','-threads','4','-i',film,'-an','-vf',filter,'-fps_mode','passthrough','-f','rawvideo','-'],{maxBuffer:bytes*(frames.length+1)})
assert.equal(raw.length,bytes*frames.length)
process.env.PELICAN_HTML=dir+'/放映页.html'
const b=await browser()
try{
 const p=await page(b),metrics=[]
 await p.evaluate(({w,h})=>{
   const canvas=()=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a}
   const ref=canvas().getContext('2d',{willReadFrequently:true});ref.imageSmoothingQuality='high'
   window.decoded=new Map()
   window.compare=(frame,b64)=>{
    const data=atob(b64),a=canvas(),g=a.getContext('2d'),im=g.createImageData(w,h)
    window.film.renderAt(frame/60)
    ref.drawImage(window.film.canvas,0,0,w,h)
    const src=ref.getImageData(0,0,w,h).data
    let mae=0,sse=0,large=0
    for(let k=0,y=0;k<im.data.length;k+=4){
     for(let j=0;j<3;j++){
      const v=im.data[k+j]=data.charCodeAt(y++),e=Math.abs(v-src[k+j])
      mae+=e;sse+=e*e;large+=Number(e>32)
     }
     im.data[k+3]=255
    }
    g.putImageData(im,0,0)
    window.decoded.set(frame,a)
    return {frame,time:frame/60,mae:mae/data.length,rmse:Math.sqrt(sse/data.length),over32:large/data.length}
   }
 },{w,h})
 for(const [j,f] of frames.entries()){
  const encoded=raw.subarray(j*bytes,(j+1)*bytes).toString('base64')
  metrics.push(await p.evaluate((i,v)=>window.compare(i,v),f,encoded))
 }
 async function contact(name,rows,subhead){
  const jpg=await p.evaluate(({rows,w,h,subhead})=>{
   const mat=38,gap=15,top=143,rh=h+68,W=mat*2+w*4+gap*3,H=top+Math.ceil(rows.length/4)*rh+8
   const a=document.createElement('canvas');a.width=W;a.height=H
   const c=a.getContext('2d');c.fillStyle='#112527';c.fillRect(0,0,W,H)
   function text(s,x,y,font,color='#f8edd2',align='left',space=0){
    c.font=font;c.fillStyle=color;c.textAlign=align;c.letterSpacing=space+'px';c.fillText(s,x,y)
   }
   text('六千年鹈鹕',mat,85,'600 54px "Songti SC",serif','#f7e6c6','left',7)
   text('THE PELICAN TEST',mat+349,83,'25px Baskerville,serif','#d7aa72','left',6)
   text(subhead,W-mat,78,'500 25px "PingFang SC",sans-serif','#dddfcd','right',1.8)
   c.fillStyle='#9a805b';c.fillRect(mat,115,W-2*mat,1.5)
   for(const [j,[frame,id]] of rows.entries()){
    const x=mat+j%4*(w+gap),y=top+Math.floor(j/4)*rh
    c.drawImage(window.decoded.get(frame),x,y)
    const pad=i=>String(i).padStart(2,'0')
    text(id,x+2,y+h+34,'500 22px "PingFang SC",sans-serif','#ecdfbf','left',1)
    text([Math.floor(frame/3600),Math.floor(frame/60)%60,frame%60].map(pad).join(':'),x+w-1,y+h+33,'18px Menlo,monospace','#acc1b7','right',1)
   }
   return a.toDataURL('image/jpeg',.959).split(',')[1]
  },{rows:rows.map(([t,id])=>[n(t),id]),w,h,subhead})
  fs.writeFileSync(name,Buffer.from(jpg,'base64'))
 }
 await contact(dir+'/全片一览.jpg',hero,'二十幕　 /　 2′17″　 /　 60 fps')
 await contact(review+'/宋代山水退镜.jpg',zoom.map(t=>[t,'05　宋代山水']),'巨峰下的骑手　 /　 退镜')
 const worst=metrics.slice().sort((a,b)=>b.mae-a.mae)[0]
 const summary={samples:frames.length,w,h,pixelMetric:'Mean absolute RGB difference, 8-bit',worst,mean:metrics.reduce((v,i)=>v+i.mae,0)/metrics.length}
 fs.writeFileSync(review+'/成片与放映页.json',JSON.stringify({summary,metrics},null,2))
 console.log(summary)
 assert(worst.mae<9&&metrics.every(v=>v.over32<.08))
}finally{await b.close()}
// All files have been flushed and browser children have closed.
process.exit(0)
