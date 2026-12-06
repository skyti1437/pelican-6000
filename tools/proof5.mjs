import {browser,result} from './env.mjs'
import {page,png} from './page.mjs'
import {start} from '../src/beat/timeline.js'
import fs from 'node:fs'
import {svgAt} from '../src/scenes/code/model.js'
import {story} from '../src/beat/final.js'
const dest=result+'/final/review'
fs.mkdirSync(dest,{recursive:true})
process.env.PELICAN_HTML='out/final/放映页.html'
const b=await browser()
try{
 const p=await page(b)
 for(const [title,t] of [['扉页',1.42],['二十幕展墙',128.4],['发布会',134.78],['空席',136.98]]){
  fs.writeFileSync(dest+'/'+title+'.png',await png(p,t))
 }
 fs.writeFileSync(dest+'/骑行图.svg',svgAt(story(19,3.95).p))
 async function contact(file,cols,w,panes){
  let data=await p.evaluate(({panes,cols,w})=>{
   const canvas=document.createElement('canvas'),h=w*9/16,bh=28
   canvas.width=w*cols;canvas.height=(h+bh)*Math.ceil(panes.length/cols)
   const c=canvas.getContext('2d');c.imageSmoothingQuality='high';c.fillStyle='#142528';c.fillRect(0,0,canvas.width,canvas.height)
   for(const [j,[t,title]] of panes.entries()){
     window.film.renderAt(t)
     const x=j%cols*w,y=Math.floor(j/cols)*(h+bh)
     c.drawImage(window.film.canvas,x,y,w,h)
     c.font='500 14px "PingFang SC",sans-serif';c.fillStyle='#f6e4c8';c.fillText(title,x+11,y+h+20)
     c.textAlign='right';c.fillStyle='#b0c6c4';c.font='13px Menlo';c.fillText(t.toFixed(2)+' s',x+w-10,y+h+19);c.textAlign='left'
   }
   return canvas.toDataURL('image/jpeg',.947)
  },{panes,cols,w})
  fs.writeFileSync(dest+'/'+file+'.jpg',Buffer.from(data.split(',')[1],'base64'))
 }
 const windowNames=await p.evaluate(()=>window.film.labels.map((v,i)=>String(i+1).padStart(2,'0')+' '+v))

 await contact('开篇试印',4,448,[0,.5,1.4,1.9,2.12,2.3,2.52,2.76,3.02,3.28,3.47,3.64,3.82,4.1,4.4,5].map(t=>[t,'扉页与岩壁']))
 await contact('展墙与空席',4,448,[124.93,125,125.23,125.73,125.92,126.3,126.65,127.02,128.3,130.66,132.51,134.12,135.97,136.4,136.53,136.9833].map(u=>[u,u<129.6?'展墙拉远':'发布会']))
 const hero=[3.05,3.05,3.05,3.15,2.17,3.06,3.2,3.1,3,3,3.15,3.1,3.05,3.1,2.75,3.15,3.1,3.15,3.13,3.95]
 const panels=[[1.43,'序章'],...hero.map((u,i)=>[start(i)+u,windowNames[i]]),[128.44,'展墙'],[134.8,'新闻发布会'],[136.54,'席位后方']]
 const snap=t=>Math.round(t*60)/60
 const sampled=panels.map(([t,id])=>[snap(t),id])
 await contact('全片接触表',4,560,sampled)
 fs.writeFileSync(dest+'/选帧.json',JSON.stringify(sampled,null,2))
 for(let q=0;q<3;q++)await contact('过框-'+(1+q),5,384,Array.from({length:7},(_,n)=>7*q+n).flatMap(i=>[-.55,-.15,0,.15,.55].map(d=>[start(i)+d,i===20?'尾声':windowNames[i]])))
 await contact('影子通电',4,512,[88.55,88.87,88.983333,89,89.05,89.18,89.41,89.72,90.72,92,92.25,92.5].map(t=>[snap(t),'影子与荧光']))
 console.log('4 stills, 7 contact sheets, 1 SVG')
}finally{await b.close()}
