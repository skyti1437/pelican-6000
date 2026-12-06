import {fm,result} from './env.mjs'
import {execFileSync,spawnSync} from 'node:child_process'
import fs from 'node:fs'
import {palette} from '../audio/score.js'
import {SR} from '../audio/voices.js'
const dir=result+'/stage-4',track=dir+'/六千年鹈鹕-立体声配乐.wav'
const read=(a,n=1)=>Math.round(a*10**n)/10**n
export function meter(f,from=0,end=137){
 const r=spawnSync(fm,['-hide_banner','-nostdin','-nostats','-ss',String(from),'-t',String(end-from),'-i',f,'-af','ebur128=peak=true:framelog=verbose','-f','null','-'],{encoding:'utf8',maxBuffer:1e7})
 if(r.status)throw Error(r.stderr.slice(-700))
 let z=r.stderr.split('Summary:').at(-1)
 const pick=k=>Number(z.match(new RegExp(k+':\\s*([-0-9.]+)'))?.[1])
 const lu=pick('I'),tp=pick('Peak'),lra=pick('LRA')
 if(!Number.isFinite(lu+tp+lra))throw Error(z)
 return {lu,tp,lra}
}
if(process.argv[1].endsWith('meter4.mjs')){
 const rows=palette.map((name,i)=>{
  const from=i?5+6*(i-1):0,to=i===21?137:i?from+6:5
  return {id:i,name,from,to,...meter(track,from,to)}
 })
 const all=meter(track)
 console.log('LUFS / dBTP / range',all)
 console.log(rows.map(r=>r.id+' '+r.name+' '+r.lu+' / '+r.tp).join('\n'))
 fs.writeFileSync(dir+'/review/分幕响度.json',JSON.stringify({all,rows},null,2))
}
