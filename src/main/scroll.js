import {mount as mountFilm,lastLeaf} from './film.js'
import {intro} from './opening.js'
import {current,start,smooth,GROUND,STEP} from '../beat/timeline.js'
import * as firstBatch from '../beat/stage3.js'
import {sheet,withState,rect,line} from '../kit/pen.js'
import {panels} from '../scenes/index.js'
import {drawPanel} from '../scenes/proofs.js'
import {rider} from '../rig/pelican.js'
import * as sahara from '../scenes/sahara.js'
import * as egypt from '../scenes/egypt.js'
import * as han from '../scenes/han.js'
import * as tang from '../scenes/tang.js'
import * as song from '../scenes/song.js'
import * as river from '../scenes/river.js'
import * as vertical from '../scenes/vertical.js'

export function createScroll(more={},timing=firstBatch,transition=null,finale=null){
const {story,drawScene,viewClip,curtains,chapterIds}=timing
const scenes={sahara,egypt,han,tang,song,river,vertical,...more}
const art=Object.fromEntries(Object.entries(scenes).map(([id,scene])=>[chapterIds[id],scene]))
const snapshots=[]
function freeze(i){
 if(!art[i])return
 return snapshots[i]??=sheet(1000,1000,.72,c=>{
  const s=story(i,3,true)
  if(i===18){rect(c,0,0,1000,1000,'#060808');viewClip(c,218.75,0,562.5,1000)}
  if(i===4)s.scale=.25
  timing.album?.(c,s)
  drawScene(c,art[i],s)
 })
}
function binding(c,s){
 for(const side of [-1,1]){
  const x=side<0?s.l:s.r
  if(x<-9||x>1929)continue
  withState(c,()=>{
   c.translate(x,s.ay);c.scale(-side*s.k,s.k)
   for(const [y,h] of [[0,GROUND-7],[GROUND+61,134]]){
    rect(c,0,y,6.8,h,'#f6e8cf');line(c,9,y,9,y+h,'#553a27',1.75);line(c,13,y,13,y+h,'#f7e2b8',1)
   }
  })
 }
}
function local(c,s,mode){
 withState(c,()=>{
  viewClip(c,s.l,s.ay,s.r-s.l,(STEP+(s.bleed||0))*s.k)
  c.translate(s.ax,s.ay);c.scale(s.k,s.k);drawScene(c,art[s.i],s,mode)
 })
}
function projection(t){
 const i=Math.max(0,current(t)),s=story(i,t-start(i))
 if(!art[i]){
  const {z}=s
  s.focus=s.close=0;s.k=z.zoom;s.x=z.x-i*STEP
  s.ay=z.road-z.zoom*GROUND;s.l=s.ax=z.center-s.x*z.zoom;s.r=s.l+STEP*z.zoom
 }
 const {k,ay,l,r}=s,pitch=STEP*k,regions=[]
 // Only the active painting opens its margins. Neighbours move with the edges
 // of that painting and keep their own local clocks, even on a backward seek.
 for(let j=Math.max(-1,i-2);j<=Math.min(20,i+2);j++){
  const left=j<i?l+(j-i)*pitch:j===i?l:r+(j-i-1)*pitch
  const right=j===i?r:left+pitch
  if(right<=0||left>=1920)continue
  let panel
  if(art[j]){
   if(j===i)panel=s
   else{
    panel=story(j,t-start(j))
    Object.assign(panel,{ax:left,ay,k,l:left,r:right})
   }
  }
  regions.push({j,left,right,panel})
 }
 return {s,regions,x:s.ax+s.x*k,y:s.ay+s.y*k,scale:s.scale*k}
}
function passage(c,t){
 const i=Math.max(0,current(t))
 if(!art[i]&&!art[i-1]&&!art[i+1])return false
 const {s,regions,x,y,scale}=projection(t)
 if(!regions.some(z=>z.panel)&&!(i===0&&finale?.frontispiece))return false
 for(const {j,left,right,panel} of regions){
  if(panel)local(c,panel,'paint')
  else if(j===-1)(finale?.intro??intro)(c,t,right,s.ay+GROUND*s.k)
  else withState(c,()=>{
   const mid=(left+right)*.5
   c.translate(left,s.ay);c.scale(s.k,s.k)
   if(j===20)(finale?.lastLeaf??lastLeaf)(c,t)
   else drawPanel(c,j,smooth(181,355,Math.min(mid,1920-mid)))
  })
 }
 for(const {panel} of regions)if(panel)binding(c,panel)
 // A continuous silhouette can span two materials during a timed exposure.
 const joined=transition?.(c,{s,regions,x,y,scale})
 // Only paint and materials change at a binding. Both portions of the rider
 // use the same world transform and the same two leg solutions.
 for(const {j,left,right,panel} of regions){
  if(joined?.has(j)||right<x-(j===3?900:630)*scale||left>x+640*scale)continue
  withState(c,()=>{
   viewClip(c,left,0,right-left,1080)
   c.translate(x,y);c.rotate(s.angle||0);c.scale(scale,scale)
   if(panel)art[j].actor(c,s.p,{...panel,p:s.p,angle:s.angle})
   else if(j===-1&&finale?.frontispiece)finale.frontispiece(c,s.p,t)
   else rider(c,s.p,panels[j]?.trim||'#216269',{night:[2,7,11,13,14,15,17,18,19].includes(j)})
  })
 }
 for(const {panel} of regions)if(panel&&art[panel.i].overlay)local(c,panel,'overlay')
 curtains(c,s);return true
}
async function mount(canvas){
 const film=await mountFilm(canvas,{passage,freeze,finale})
 await Promise.all(Object.values(art).map(a=>a.init?.()))
 return film
}
return {projection,mount}
}

export const {projection,mount}=createScroll()
