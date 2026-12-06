import {browser,onlyLocal} from './env.mjs'
import fs from 'node:fs'
const b=await browser(true)
try{
 const p=await b.newPage();await onlyLocal(p)
 await p.addScriptTag({path:'node_modules/p5/lib/p5.min.js'})
 await p.addScriptTag({path:'node_modules/p5.brush/dist/p5.brush.js'})
 const data=await p.evaluate(()=>new Promise((ok,fail)=>{
  let timer=setTimeout(()=>fail(Error('brush plate timeout')),45000)
  new p5(s=>{
   brush.instance(s)
   s.setup=()=>{s.createCanvas(768,768,s.WEBGL);s.pixelDensity(1);s.noLoop()}
   s.draw=()=>{
    s.randomSeed(9186);s.noiseSeed(36);s.background(255);s.translate(-384,-384)
    const R=(a,b)=>s.random(a,b)
    for(let i=0;i<4;i++){
      let x=96+i*192
      // Drop-shaped texture strokes curve around each crag.
      for(let n=0;n<24;n++){
       const a=R(-22,18),d=R(0,24),ink=n%2?'#35332d':'#756e5b'
       brush.set(n%3===0?'charcoal':'2B',ink,R(.8,3.5))
       brush.spline([[x+a*.4,16+d,.2],[x+a,63+d,R(.5,1.6)],[x+a*.66+i*4,100+d,R(.6,1.25)],[x+i*5+R(-10,14),168-d*.44,.04]],.55)
      }
      for(let n=0;n<12;n++){
       const a=R(-10,10),y=195+R(10,40)
       brush.set(n%3===0?'charcoal':'2B','#322d27',R(.65,1.6))
       brush.spline([[x-48+a,342,.19],[x-19+a,282,1],[x-25+a,244,.72],[x+21+a,y,1.5],[x+53+a,260,.15]],.17)
      }
      for(let n=0;n<96;n++){
        const a=R(-67,67),y=478+R(-28,28)+a*a/240
        brush.set(n%4?'charcoal':'HB',n%3?'#373928':'#141c18',R(.55,1.68))
        brush.line(x+a,y,x+a+R(1,12),y+R(-10,2))
      }
      for(let n=0;n<34;n++){
        let a=R(-14,14)
        brush.set(n%4?'2B':'charcoal','#22251e',R(.85,2.3))
        brush.spline([[x-77+R(0,31),690+a,.2],[x-24,674+a,1.2],[x+17,672+a*.8,.8],[x+R(44,84),643+a*1.48,.03]],.62)
      }
    }
    setTimeout(()=>{clearTimeout(timer);ok(s.canvas.toDataURL())},40)
   }
  })
 }))
 fs.writeFileSync('src/kit/plates/ink.png',Buffer.from(data.split(',')[1],'base64'))
 console.log('Four-by-four brush plate',data.length)
}finally{await b.close()}
