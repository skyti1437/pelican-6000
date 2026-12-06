// Compose a thumbnail from live scene functions and the film's final SVG rig.
import {build} from 'esbuild'
import {browser,onlyLocal} from './env.mjs'
import fs from 'node:fs'
const out='out/covers'
fs.mkdirSync(out,{recursive:true})
const js=(await build({entryPoints:['src/main/cover.js'],bundle:true,write:false,format:'iife',loader:{'.png':'dataurl'}})).outputFiles[0].text
const b=await browser()
try{
 const p=await b.newPage()
 await onlyLocal(p)
 await p.addScriptTag({content:js});await p.evaluate(()=>window.ready)
 for(const [w,h,kind] of [[1920,1080,'16x9'],[1440,1080,'4x3']]){
  const pairs=await p.evaluate(({w,h})=>window.poster(w,h),{w,h})
  for(const [key,url] of Object.entries(pairs)){
   if(key==='proof'&&w===1440)continue
   fs.writeFileSync(out+'/'+key+'-'+kind+'.jpg',Buffer.from(url.split(',')[1],'base64'))
  }
 }
 console.log('Two cover sizes rendered in',out)
}finally{await b.close()}
process.exit(0)
