import fs from 'node:fs'
import {browser,onlyLocal} from './env.mjs'
// Three graphite swatches for pressure marks underneath the contact shadows, print ornaments and the opening sketch.
const b=await browser(true)
try{
 const p=await b.newPage();await onlyLocal(p)
 p.on('console',m=>{if(m.type()==='error')console.warn(m.text())})
 await p.addScriptTag({path:'node_modules/p5/lib/p5.min.js'})
 await p.addScriptTag({path:'node_modules/p5.brush/dist/p5.brush.js'})
 const pic=await p.evaluate(()=>new Promise((resolve,reject)=>{
   let finished=false;setTimeout(()=>{if(!finished)reject(new Error('pencil plate time limit'))},18000)
   new p5(s=>{
     brush.instance(s)
     s.setup=()=>{s.createCanvas(960,336,s.WEBGL);s.pixelDensity(1);s.noLoop()}
     s.draw=()=>{
       s.randomSeed(308);s.noiseSeed(73);s.background(255)
       s.translate(-480,-168)
       for(let i=0;i<42;i++){
         const y=54+s.randomGaussian(0,9)
         brush.set(i%4===0?'charcoal':'HB',i%3===0?'#9d7750':'#585246',s.random(.7,1.9))
         brush.line(s.random(16,390),y,s.random(575,944),y+s.random(-6,6))
       }
       for(let i=0;i<8;i++){
         brush.set(i%2?'HB':'2B','#a44423',s.random(1.1,2.2));brush.line(16+s.random(200),170+s.random(-3,3),944-s.random(110),164+s.random(-5,5))
       }
       for(let i=0;i<208;i++){
         const x=s.random(26,907),y=284+s.random(-27,34);brush.set('HB','#403a31',s.random(.6,1.4))
         brush.line(x,y,x+s.random(6,22),y-s.random(6,20))
       }
       setTimeout(()=>{finished=true;resolve(s.canvas.toDataURL('image/png'))},70)
     }
   })
 }))
 fs.mkdirSync('src/kit/plates',{recursive:true});fs.writeFileSync('src/kit/plates/pencil.png',Buffer.from(pic.split(',')[1],'base64'))
 console.log('p5 + p5.brush graphite impressions',pic.length)
}finally{await b.close()}
