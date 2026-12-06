import {browser,result,probe,fm} from './env.mjs'
import {page} from './page.mjs'
import {part} from './video.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const dir=result+'/final',temp=path.resolve('.cache/final/render')
fs.mkdirSync(temp,{recursive:true})
process.env.PELICAN_HTML=dir+'/放映页.html'
if(!fs.existsSync(dir+'/六千年鹈鹕-立体声配乐.wav'))throw Error('请先运行 npm run audio 和 npm run build')
const version=createHash('sha256').update(fs.readFileSync(process.env.PELICAN_HTML)).update(fs.readFileSync('tools/video.mjs')).digest('hex')
const points=[0,...Array.from({length:21},(_,i)=>5+6*i),131,137]
const jobs=points.slice(1).map((to,n)=>({n,from:points[n],to,file:temp+'/take-'+String(n).padStart(2,'0')+'.mp4'}))
const queue=jobs.slice()
async function worker(){
 let b,p
 try{
  while(queue.length){
   const j=queue.shift(),tag=j.file+'.sha',id=[version,j.from,j.to].join('/')
   let reuse=false
   if(process.env.RESUME!=='0'&&fs.existsSync(tag)&&fs.readFileSync(tag,'utf8')===id&&fs.existsSync(j.file)){
    try{reuse=+probe(j.file).streams[0].nb_frames===60*(j.to-j.from)}catch{}
   }
   if(reuse)continue
   if(!b){b=await browser();p=await page(b)}
   await part(b,j.file,j.from,j.to,60,false,p,true)
   fs.writeFileSync(tag,id)
  }
 }finally{if(b)await b.close()}
}
await Promise.all(Array.from({length:Math.min(queue.length,Number(process.env.WORKERS)||3)},worker))
const src=temp+'/takes.txt',wav=dir+'/六千年鹈鹕-立体声配乐.wav',movie=dir+'/6000年鹈鹕.mp4',compact=dir+'/6000年鹈鹕-轻量版.mp4',mute=dir+'/6000年鹈鹕-静音审看.mp4'
fs.writeFileSync(src,jobs.map(j=>"file '"+path.basename(j.file)+"'").join('\n')+'\n')
const head=['-y','-v','error','-xerror','-nostdin'],audio=['-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart']
const small=['-c:v','libx264','-threads','3','-crf','21','-preset','veryfast','-g','120','-pix_fmt','yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709']
const run=args=>execFileSync(fm,[...head,...args],{stdio:'inherit'})
function check(name,duration,width,height){
 const p=probe(name),[v,a]=p.streams
 assert.equal(p.streams.length,2)
 assert(v.codec_name==='h264'&&v.width===width&&v.height===height&&v.r_frame_rate==='60/1')
 assert(+v.nb_frames===duration*60&&+v.duration===duration)
 assert(a.codec_name==='aac'&&a.channels===2&&+a.sample_rate===48000)
 assert(Math.abs(+a.duration-duration)<.002&&+a.start_time===0&&+v.start_time===0)
 console.log(name.split('/').at(-1),v.nb_frames,'frames',a.duration+'s',Math.round(+p.format.size/1048576)+' MiB')
}
run(['-f','concat','-safe','0','-i',src,'-i',wav,'-map','0:v:0','-map','1:a:0','-c:v','copy',...audio,'-metadata','title=6000 年鹈鹕 · 鹈鹕测试',movie])
check(movie,137,1920,1080)
run(['-threads','3','-i',movie,'-vf','scale=1280:720:flags=lanczos',...small,'-c:a','copy','-movflags','+faststart',compact])
check(compact,137,1280,720)
run(['-i',compact,'-map','0:v:0','-c:v','copy','-an','-movflags','+faststart','-metadata','title=6000 年鹈鹕 · 静音审看',mute])
const silent=probe(mute)
assert(silent.streams.length===1&&+silent.streams[0].nb_frames===8220&&+silent.format.duration===137)
console.log('Silent',silent.streams[0].nb_frames,'frames,',silent.streams.length,'stream')
// All files have been flushed and browser children have closed.
process.exit(0)
