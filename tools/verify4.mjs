import {fm,fp,probe,result} from './env.mjs'
import {execFileSync,spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {meter} from './meter4.mjs'
import {SR,toneKey,note} from '../audio/voices.js'
import {score} from '../audio/score.js'
import {tapeSpec} from '../audio/tape.js'
import {start} from '../src/beat/timeline.js'
import {impact} from '../src/beat/gestures3b.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const finalCut=process.argv.includes('--final')
const d=result+(finalCut?'/final':'/stage-4'),r=d+'/review/',wav=d+'/六千年鹈鹕-立体声配乐.wav'
const main=d+(finalCut?'/6000年鹈鹕.mp4':'/六千年鹈鹕-第四阶段有声样片.mp4')
const compact=d+(finalCut?'/6000年鹈鹕-轻量版.mp4':'/全片-轻量有声预览.mp4')
const demo=d+(finalCut?'/6000年鹈鹕-静音审看.mp4':'/42秒配乐试听.mp4')
const src=result+'/stage-3d/全片-二十幕无声工作版.mp4'
const read=f=>fs.readFileSync(f),hash=a=>createHash('sha256').update(a).digest('hex')
const sound=read(wav).subarray(44),events=score()
const previous=finalCut?null:JSON.parse(read(result+'/stage-3d/review/编码验证.json'))
const qa={sampleRate:SR,bits:24,channels:2,frames:8220,seconds:137,score:events.length,files:[]}
const data=(a,i,ch=0)=>a.readIntLE(6*i+3*ch,3)/8388607
assert.equal(hash(sound),JSON.parse(read(r+'离线渲染.json')).masterSHA256)
assert.equal(sound.length,137*SR*6)
const powers=(start,end,pcm=sound)=>{
 let n=0,s=0,peak=0
 for(let j=Math.round(start*SR);j<Math.round(end*SR);j++){
  for(let ch=0;ch<2;ch++){
   const x=data(pcm,j,ch);s+=x*x;n++;peak=Math.max(peak,Math.abs(x))
  }
 }
 return {rms:Math.sqrt(s/n),peak}
}
qa.downbeats=Array.from({length:21},(_,i)=>{
 const t=start(i),on=events.filter(e=>e.scene===i+1&&e.at===t),p=powers(t,t+.16)
 assert(on.length&&p.rms>.006,'silent binding '+(i+1))
 return {plate:i+1,t,frame:Math.round(t*60),sample:t*SR,voices:on.map(e=>e.voice),...p}
})
const marks=[['subtitle',1],['raindrop',65+impact],['screamBell',79],['power',89],['fault',91],['reset',91.5],['jump',97.5],['coin',98],['land',98.5],['shake',104],['tapeStart',107],['like',115.18],['eyeLight',122],['closed',123.81],['flash',131],['flash',132],['flash',133],['lastBell',136.5]]
qa.cues=marks.map(([tag,t])=>{
 const e=events.find(a=>a.tag===tag&&Math.abs(a.at-t)<1/SR)
 assert(e,'missing '+tag)
 const p=powers(e.at,Math.min(e.at+.12,137))
 assert(p.rms>.001,tag)
 return {tag,at:e.at,frame:Math.round(e.at*60),sample:Math.round(e.at*SR),...p}
})
qa.silence=powers(133.84,136.49)
assert(qa.silence.peak<1e-5)
assert.equal(events.filter(e=>e.at>=133.84).length,1)
const chips=events.filter(e=>e.scene===16)
qa.channels=[]
for(let ch=0;ch<4;ch++){
 const z=chips.filter(e=>e.channel===ch)
 assert(z.length>0&&z.every((e,j)=>j===0||e.at>=z[j-1].at+z[j-1].d-1/SR))
 qa.channels.push({ch,voices:[...new Set(z.map(e=>e.voice))],count:z.length})
}
assert(chips.every(e=>e.channel>=0&&e.channel<4&&e.wet===0))
const stems=result+'/stage-4/review/'
const music=read(stems+'18-蒸汽波-120BPM.wav').subarray(44),plain=read(stems+'18-降速未跳针.wav').subarray(44)
const raw=read(stems+'18-商场原带-151.2BPM.wav').subarray(44)
const ref=music.subarray(120000*6,(132000-228)*6)
const hashes=Array.from({length:4},(_,i)=>hash(music.subarray((120000+12000*i)*6,(132000-228+12000*i)*6)))
assert.equal(new Set(hashes).size,1)
assert(plain.subarray(168000*6,250000*6).equals(music.subarray(168000*6,250000*6)))
qa.tape={...tapeSpec,printedTempo:tapeSpec.bpm*tapeSpec.rate,loopFrames:15,loopSamples:12000,joinSamples:228,identicalInteriorSHA256:hashes[0],beats:[]}
for(let i=0;i<12;i++){
 const t=i/2,at=i*60/tapeSpec.bpm,p=powers(at,at+.095,raw),q=powers(t,t+.095,music)
 assert(p.rms>.008&&q.rms>.008)
 qa.tape.beats.push({beat:i+1,raw:at,screenTime:107+t,warped:t,frame:(107+t)*60,rawRMS:p.rms,warpedRMS:q.rms})
}
const streamHash=f=>execFileSync(fm,['-v','error','-i',f,'-map','0:v:0','-c','copy','-f','hash','-hash','sha256','-'],{encoding:'utf8'}).trim()
qa.videoHash=streamHash(main)
if(finalCut){
 assert.equal(hash(sound),hash(read(result+'/stage-4/六千年鹈鹕-立体声配乐.wav').subarray(44)))
 qa.previewHash=streamHash(compact)
 assert.equal(qa.previewHash,streamHash(demo))
 const audioHash=f=>execFileSync(fm,['-v','error','-i',f,'-map','0:a:0','-c','copy','-f','hash','-hash','sha256','-'],{encoding:'utf8'}).trim()
 qa.audioHash=audioHash(main)
 assert.equal(qa.audioHash,audioHash(compact))
}else{
 assert.equal(hash(read(src)),previous.outputs.full.sha256)
 assert.equal(qa.videoHash,streamHash(src))
}
console.log('Picture packets',qa.videoHash,'silence',qa.silence)
for(let [f,seconds,w,h] of [[main,137,1920,1080],[compact,137,1280,720],finalCut?[demo,137,1280,720]:[demo,42,1120,630]]){
 const p=probe(f),[v,a]=p.streams,silent=finalCut&&f===demo
 assert.equal(p.streams.length,silent?1:2)
 assert.equal(v.codec_name,'h264')
 assert.equal(v.pix_fmt,'yuv420p')
 assert(v.color_space==='bt709'&&v.color_transfer==='bt709'&&v.color_primaries==='bt709')
 assert(v.width===w&&v.height===h&&+v.nb_frames===seconds*60&&v.r_frame_rate==='60/1')
 assert(+v.duration===seconds&&+v.start_time===0)
 if(!silent)assert(+a.sample_rate===SR&&a.channels===2&&a.codec_name==='aac'&&+a.start_time===0&&Math.abs(+a.duration-seconds)<.002)
 const pts=execFileSync(fp,['-loglevel','error','-select_streams','v:0','-show_entries','packet=pts','-of','csv=p=0',f],{encoding:'utf8'}).trim().split('\n').map(Number).sort((x,y)=>x-y)
 const ticks=+v.time_base.split('/')[1]/60
 assert.equal(pts.length,seconds*60);assert(pts.every((v,i)=>v===ticks*i))
 const test=spawnSync(fm,['-hide_banner','-nostdin','-nostats','-xerror','-threads','4','-i',f,'-vf','blackdetect=d=0.014:pix_th=0.042:pic_th=0.98','-f','null','-'],{encoding:'utf8'})
 assert(test.status===0&&!test.stderr.includes('black_start:'),test.stderr.slice(-950))
 const integrated=silent?null:meter(f,0,seconds)
 if(!silent)assert(integrated.tp<-.8&&integrated.lu>=-20&&integrated.lu<-13)
 qa.files.push({name:f.split('/').at(-1),w,h,seconds,frames:pts.length,video:v.codec_name,audio:a?.codec_name??null,sampleRate:a?+a.sample_rate:null,sha256:hash(read(f)),integrated})
 console.log(qa.files.at(-1).name,integrated)
}
// Decode the delivered AAC. Check every beat in PCM with the encoder's
// priming removed by the MP4 edit list, not just the container duration.
const pcm=execFileSync(fm,['-v','error','-i',main,'-vn','-af','atrim=end_sample=6576000','-ac','2','-ar','48000','-f','s24le','-'],{maxBuffer:45e6})
assert.equal(pcm.length,sound.length)
const correlations=[]
for(let j=0;j<274;j++){
 const n=j*24000
 let dot=0,p=0,q=0
 for(let i=n;i<n+24000;i+=2){
  let x=data(sound,i),y=data(pcm,i)
  p+=x*x;q+=y*y;dot+=x*y
 }
 if(p>.0001)correlations.push({t:j/2,r:dot/Math.sqrt(p*q)})
}
qa.aac={blocks:correlations.length,worst:correlations.sort((a,b)=>a.r-b.r)[0]}
assert(qa.aac.worst.r>.94,JSON.stringify(qa.aac))
qa.master=meter(wav)
fs.writeFileSync(r+'音画与编码验证.json',JSON.stringify(qa,null,2))
console.log('Pass. AAC vs PCM',qa.aac,'master',qa.master)
