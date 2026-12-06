import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import fs from 'node:fs'
import path from 'node:path'
import {result,fm,frameRate,probe,browser} from './env.mjs'
import {page} from './page.mjs'
const review=result+'/review',cache=path.resolve('.cache/render')
fs.mkdirSync(cache,{recursive:true})
const prefix=['-hide_banner','-loglevel','error','-nostdin','-y']
const threadCount=Number(process.env.ENCODE_THREADS||3)
function encodeTo(file,rate,master){
 const filter=master?'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd,format=yuv420p':'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709:flags=bicubic,format=yuv420p'
 const proc=spawn(fm,[...prefix,'-f','image2pipe','-vcodec',master?'png':'mjpeg','-framerate',String(rate),'-threads','1','-i','pipe:0',
   '-vf',filter,
   '-an','-c:v','libx264','-preset',master?'fast':'veryfast','-threads',String(threadCount),'-crf',master?'15':'16','-g',String(rate*2),'-keyint_min',String(rate),'-pix_fmt','yuv420p',
   '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',file],{stdio:['pipe','ignore','inherit']})
 let err;proc.stdin.on('error',e=>err=e)
 const done=once(proc,'close')
 return {write:async b=>{if(err)throw err;if(!proc.stdin.write(b))await once(proc.stdin,'drain')},
  finish:async()=>{proc.stdin.end();let [exit]=await done;if(exit||err)throw err||new Error('ffmpeg failed '+exit+' '+file)}}
}
export async function part(b,file,from,to,rate,compare=false,existingPage=null,master=false){
 const p=existingPage??await page(b),enc=encodeTo(file,rate,master),n=Math.round((to-from)*rate),st=Date.now()
 try{
  for(let j=0;j<n;j++){
   const data=await p.evaluate(({frame,t,compare,master})=>{
    const f=window.film
    f.renderAt(t)
    let canvas=f.canvas
    if(compare){
     if(!window.dual){
       const create=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
       window.dual=create(1920,1080);window.even=create(1920,1080)
     }
     if(frame%2===0)window.even.getContext('2d').drawImage(f.canvas,0,0)
     const g=window.dual.getContext('2d');g.imageSmoothingQuality='high'
     g.fillStyle='#102127';g.fillRect(0,0,1920,1080)
     for(let k=0;k<2;k++){
      let x=32+k*940,src=k===0?window.even:f.canvas
      g.fillStyle='#f6e7cf';g.font='500 42px Baskerville,serif';g.fillText(k===0?'30 fps':'60 fps',x,66)
      g.textAlign='right';g.fillStyle='#b1c4be';g.font='22px "PingFang SC"';g.fillText('埃及壁画   →   汉画像石拓片',x+916,62);g.textAlign='left'
      g.drawImage(src,x,95,916,515.25);g.drawImage(src,634,602,656,258,x,631,916,360)
     }
     g.fillStyle='#c3d1c9';g.font='23px "PingFang SC"';g.fillText('同一机位  ·  上方全景，下方为轮组与踩踏细节',33,1044)
     g.textAlign='right';g.font='24px Menlo';g.fillStyle='#efb981';g.fillText(t.toFixed(3)+' s',1887,1044);g.textAlign='left'
     canvas=window.dual
    }
    return (master?canvas.toDataURL():canvas.toDataURL('image/jpeg',.965)).split(',')[1]
   },{frame:j,t:(Math.round(from*rate)+j)/rate,compare,master})
   await enc.write(Buffer.from(data,'base64'))
   if(j>0&&j%(master?120:450)===0)console.log(path.basename(file),j+'/'+n,((Date.now()-st)/j).toFixed(1)+'ms/frame')
  }
 }finally{if(!existingPage)await p.close();await enc.finish()}
 const stream=probe(file).streams[0]
 if(Number(stream.nb_frames)!==n||stream.width!==1920||stream.height!==1080)throw Error('unexpected output '+JSON.stringify(stream))
 console.log(path.basename(file),n,'frames',((Date.now()-st)/1000).toFixed(1)+'s',Math.round(fs.statSync(file).size/1024)+' KB')
}
export async function produce(b,task){
 if(task==='compare'){
  await Promise.all([part(b,review+'/平移-30fps.mp4',14,20,30),part(b,review+'/平移-60fps.mp4',14,20,60),part(b,review+'/帧率对照.mp4',14,20,60,true)])
  return
 }
 const rate=frameRate,split=[0,17,35,53,71,89,107,125,137]
 const pieces=split.slice(1).map((v,i)=>({from:split[i],to:v,file:cache+'/pass-'+i+'-'+rate+'.mp4'}))
 let queue=pieces.slice()
 async function worker(instance){
   while(queue.length){
    const {from,to,file}=queue.shift()
    if(process.env.RESUME==='1'&&fs.existsSync(file)){
      try{if(+probe(file).streams[0].nb_frames===(to-from)*rate){console.log('resume',file);continue}}catch{}
    }
    await part(instance,file,from,to,rate)
   }
 }
 await Promise.all(Array.from({length:Number(process.env.WORKERS||3)},async(_,i)=>{
   const inst=i===0?b:await browser()
   try{await worker(inst)}finally{if(i>0)await inst.close()}
 }))
 const list=cache+'/cuts.txt',out=result+'/6000年鹈鹕-阶段一无声样片.mp4'
 fs.writeFileSync(list,pieces.map(z=>"file '"+path.basename(z.file)+"'").join('\n')+'\n')
 execFileSync(fm,[...prefix,'-f','concat','-safe','0','-i',list,'-c','copy','-an','-movflags','+faststart',out])
 const check=probe(out)
 console.log(JSON.stringify({file:out,duration:check.format.duration,count:check.streams[0].nb_frames,rate:check.streams[0].r_frame_rate,streams:check.streams.length}))
}
