import {browser,result} from './env.mjs'
import {page} from './page.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const dir=result+(process.argv.includes('--final')?'/final':'/stage-4')
process.env.PELICAN_HTML=dir+'/放映页.html'
const b=await browser()
try{
 const p=await page(b),errors=[],remote=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))remote.push(r.url())})
 const tr=()=>p.evaluate(()=>{
  let t=window.transport
  return {t:t.t,frame:t.frame,playing:t.playing,mode:t.mode,epoch:t.job?.epoch,scheduled:t.job?.scheduled,ctx:t.context?.state,song:document.getElementById('instrument').textContent}
 })
 const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
 const initial=await tr()
 assert(initial.t===0&&!initial.playing&&initial.mode==='full')
 await p.click('#play');await p.waitForFunction(()=>window.transport.t>.24)
 await p.click('#play');const frozen=await tr();await pause(160)
 assert(!frozen.playing&&frozen.t===(await tr()).t)
 const rows=[]
 for(let id of ['early','world','drama','screen','tape','outro','full']){
  await p.click('[data-cut="'+id+'"]')
  await p.waitForFunction(()=>!!window.transport.job)
  await pause(140)
  const start=await tr()
  assert(start.playing&&start.mode===id&&start.scheduled>0)
  await p.keyboard.press('Space');const end=await tr();assert(!end.playing)
  rows.push({id,start,end})
 }
 const jump=await p.evaluate(async()=>{
  const $=id=>document.getElementById(id),t=window.transport
  $('scene').value='18';$('scene').dispatchEvent(new Event('change'))
  const start=t.t;$('play').click()
  $('scrub').value='109.75';$('scrub').dispatchEvent(new Event('input'))
  const seek=t.job?.from
  $('mute').click();await new Promise(r=>setTimeout(r,100))
  const off=t.bus.gain.value
  $('mute').click();await new Promise(r=>setTimeout(r,100))
  const on=t.bus.gain.value
  $('volume').value='.34';$('volume').dispatchEvent(new Event('input'))
  await new Promise(r=>setTimeout(r,110))
  const vol=t.bus.gain.value
  t.pause()
  t.set(98)
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'.'}))
  const frame=t.frame
  document.dispatchEvent(new KeyboardEvent('keydown',{key:','}))
  const back=t.frame
  t.choose('tape',7.95,true);await new Promise(r=>setTimeout(r,440))
  return {start,seek,off,on,vol,frame,back,stopped:!t.playing,until:t.t,last:t.frame}
 })
 assert.equal(jump.start,107);assert.equal(jump.seek,109.75)
 assert(jump.off<.0001&&jump.on>.84&&Math.abs(jump.vol-.34)<.001)
 assert(jump.frame===5881&&jump.back===5880&&jump.stopped&&jump.last===6839&&jump.until===114,JSON.stringify(jump))
 const layout=[]
 for(const [width,height] of [[1440,904],[390,844],[320,650]]){
  await p.setViewport({width,height,deviceScaleFactor:1})
  const row=await p.evaluate(()=>{
   window.transport.set(110.15)
   const nav=document.querySelector('nav'),el=document.querySelector('main'),bar=document.querySelector('.sound')
   return {width:innerWidth,body:document.documentElement.scrollWidth,nav:nav.scrollWidth-nav.clientWidth,bar:bar.scrollWidth-bar.clientWidth,main:el.getBoundingClientRect().width}
  })
  layout.push(row)
  if(width>=390)await p.screenshot({path:dir+'/review/放映页-'+width+'.jpg',quality:92})
  assert(row.body<=width&&row.nav<=1&&row.bar<=1,JSON.stringify(row))
 }
 assert(!remote.length&&!errors.length)
 fs.writeFileSync(dir+'/review/放映操作.json',JSON.stringify({initial,rows,jump,layout,remote,errors},null,2))
 console.log('PASS real player',jump,layout)
}finally{await b.close()}
// All files have been flushed and browser children have closed.
process.exit(0)
