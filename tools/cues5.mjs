// Align short excerpts from the decoded soundtrack against the uncompressed
// master. A short search around each cue reveals a misplaced audio edit even
// when both tracks have the expected duration.
import {result,fm} from './env.mjs'
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const d=result+'/final/',r=d+'review/',qa=JSON.parse(fs.readFileSync(r+'音画与编码验证.json'))
const wav=fs.readFileSync(d+'六千年鹈鹕-立体声配乐.wav').subarray(44)
const audio=execFileSync(fm,['-v','error','-xerror','-i',d+'6000年鹈鹕.mp4','-map','0:a:0','-ar','48000','-ac','2','-f','f32le','-'],{maxBuffer:56e6})
const pcm=new Float32Array(audio.buffer,audio.byteOffset,audio.length/4)
function align(cue){
 const t=cue.at??cue.t,first=Math.round(t*48000)
 const events=[]
 for(let lag=-48;lag<=48;lag++){
  let p=0,q=0,dot=0
  for(let j=0;j<6000;j+=2){
   for(let ch=0;ch<2;ch++){
    const x=wav.readIntLE((first+j)*6+ch*3,3)/8388608,y=pcm[2*(first+j+lag)+ch]
    p+=x*x;q+=y*y;dot+=x*y
   }
  }
  events.push({lag,r:dot/Math.sqrt(p*q)})
 }
 const best=events.reduce((a,b)=>b.r>a.r?b:a)
 return {t,frame:cue.frame,name:cue.tag??'frame-'+cue.plate,lagSamples:best.lag,correlation:best.r,zeroLag:events[48].r}
}
const rows=[...qa.downbeats,...qa.cues].map(align)
const worst=rows.slice().sort((a,b)=>a.zeroLag-b.zeroLag)[0]
const summary={checks:rows.length,rate:48000,window:6000,maxLagSamples:Math.max(...rows.map(x=>Math.abs(x.lagSamples))),worst}
console.log(summary,rows.filter(r=>r.name==='coin'||r.name==='lastBell'))
fs.writeFileSync(r+'声画落点.json',JSON.stringify({summary,rows},null,2))
assert(summary.maxLagSamples<=2&&worst.zeroLag>.9)
