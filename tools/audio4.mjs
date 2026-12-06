import {browser,onlyLocal,root,result} from './env.mjs'
import fs from 'node:fs'
import {build} from 'esbuild'
import {score,palette} from '../audio/score.js'
import {SR} from '../audio/voices.js'
import {tapeSpec} from '../audio/tape.js'
import {mix} from '../audio/mix.js'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const dir=result+'/stage-4',review=dir+'/review'
fs.mkdirSync(review,{recursive:true})
const script=`
import {prepare,render} from './audio/engine.js'
window.make=async()=>{
 const t=performance.now(),bank=await prepare(false),prepared=performance.now()
 const master=await render(bank)
 window.prints={master,...bank.tape}
 const durations={}
 for(let [k,v] of Object.entries(prints))if(v.length)durations[k]=v.duration
 let loopError=0
 for(let ch=0;ch<2;ch++){
  let a=prints.music.getChannelData(ch)
  for(let k=1;k<4;k++)for(let i=0;i<12000-prints.xf;i++){
   loopError=Math.max(loopError,Math.abs(a[120000+i]-a[120000+12000*k+i]))
  }
 }
 return {prepareMs:Math.round(prepared-t),renderMs:Math.round(performance.now()-prepared),patches:bank.samples.size,events:bank.events.length,mb:bank.size/1048576,durations,loopError}
}
window.readPCM=(name,first)=>{
 const a=prints[name],n=Math.min(a.length-first,96000),channels=[a.getChannelData(0),a.getChannelData(1)]
 const b=new Uint8Array(n*6)
 let k=0
 for(let j=0;j<n;j++)for(let v=0;v<2;v++){
  let q=channels[v][first+j]
  if(!Number.isFinite(q)||Math.abs(q)>=1)throw Error('Out of range '+name+' '+q+' at '+(first+j))
  let x=Math.round(q*8388607)
  b[k++]=x&255;b[k++]=x>>8&255;b[k++]=(x>>16)&255
 }
 let z='';for(let i=0;i<b.length;i+=16384)z+=String.fromCharCode(...b.subarray(i,i+16384))
 return btoa(z)
}
`
const js=(await build({stdin:{contents:script,resolveDir:root},bundle:true,write:false,format:'iife'})).outputFiles[0].text
function header(n){
 const b=Buffer.alloc(44);b.write('RIFF');b.writeUInt32LE(36+n*6,4);b.write('WAVEfmt ',8)
 b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22)
 b.writeUInt32LE(SR,24);b.writeUInt32LE(6*SR,28);b.writeUInt16LE(6,32);b.writeUInt16LE(24,34)
 b.write('data',36);b.writeUInt32LE(n*6,40);return b
}
const b=await browser()
try{
 const p=await b.newPage();await onlyLocal(p);await p.addScriptTag({content:js})
 const stats=await p.evaluate(()=>window.make());console.log(stats)
 assert.equal(stats.durations.master,137);assert.equal(stats.loopError,0)
 for(const [k,file] of [['master','六千年鹈鹕-立体声配乐'],['raw','review/18-商场原带-151.2BPM'],['plain','review/18-降速未跳针'],['music','review/18-蒸汽波-120BPM']]){
  const n=Math.round(stats.durations[k]*SR),name=dir+'/'+file+'.wav'
  const fd=fs.openSync(name,'w'),hash=createHash('sha256')
  try{
   fs.writeSync(fd,header(n))
   for(let j=0;j<n;j+=96000){
    const data=Buffer.from(await p.evaluate((name,j)=>window.readPCM(name,j),k,j),'base64')
    hash.update(data);fs.writeSync(fd,data)
   }
  }finally{fs.closeSync(fd)}
  assert.equal(fs.statSync(name).size,44+n*6);stats[k+'SHA256']=hash.digest('hex')
 }
 const events=score()
 fs.writeFileSync(review+'/乐谱与拟音.json',JSON.stringify({sampleRate:SR,channels:2,bits:24,tempo:120,palette,tapeSpec,mix,events}))
 fs.writeFileSync(review+'/离线渲染.json',JSON.stringify(stats,null,2))
 console.log('24-bit / 48 kHz',stats.masterSHA256)
}finally{await b.close()}
