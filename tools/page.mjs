import {onlyLocal} from './env.mjs'
import {pathToFileURL} from 'node:url'
import path from 'node:path'
export async function page(browser){
 let p=await browser.newPage();await onlyLocal(p)
 await p.goto(pathToFileURL(path.resolve(process.env.PELICAN_HTML||'preview/放映页.html')).href,{waitUntil:'load'})
 await p.evaluate(()=>window.ready)
 if(!await p.evaluate(()=>!!window.film))throw Error('No film')
 return p
}
export async function png(p,t,width=1920){
 const b=await p.evaluate(({t,width})=>{
  const f=window.film;f.renderAt(t)
  if(width===1920)return f.canvas.toDataURL()
  let el=document.createElement('canvas');el.width=width;el.height=Math.round(width*9/16);let c=el.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(f.canvas,0,0,width,el.height)
  return el.toDataURL()
 },{t,width})
 return Buffer.from(b.split(',')[1],'base64')
}
