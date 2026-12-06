import {printLandscape,navy,washi,key} from './ukiyo/plate.js'
import {pelican,prep} from './ukiyo/rider.js'
import {walk,shower,cartouche} from './ukiyo/procession.js'
import {soft} from '../beat/timeline.js'
import {axles} from '../rig/pose.js'
import {release,fall,impact} from '../beat/gestures3b.js'
import {alpha,oval,path} from '../kit/pen.js'

let landscape
export function init(){
 landscape??=printLandscape()
 prep()
}
export function paint(c,s){
 c.drawImage(landscape,-500,0,2000,1000)
 shower(c,s.u,false)
 walk(c,s.u)
}
export function actor(c,p,s){
 const wet=soft(.4,1.9,s.u)*(1-soft(4.18,5.61,s.u))
 for(const x of axles){
  oval(c,x,1,31,2.1,'#55482e84')
  alpha(c,wet,()=>{
   // A tiny wake under each tyre, with the same winding rate as the wheel.
   for(let j=0;j<9;j++){
    const v=(p.phase*3+j*.618)%1,l=21+3.7*j
    oval(c,x-4-l*v,1-(5+1.8*j)*Math.sin(Math.PI*v),2.9-1.8*v,1.5-v*.72,washi,navy,.64,.7-1.4*v)
   }
  })
 }
 pelican(c,p,s)
}

export function overlay(c,s){
 shower(c,s.u,true)
 if(s.u>=release&&s.u<4.72){
  const pt=fall(s.u)
  if(pt.y<=805){
   c.save();c.translate(pt.x,pt.y)
   path(c,'M0-14 Q11 0 7.4 6 Q0 14-7.4 6 Q-11 0 0-14Z','#c5e3dc',navy,2.1)
   oval(c,-2,2,1.5,3,'#fff4cd');c.restore()
  }else{
   const t=soft(impact,impact+.3,s.u)
   alpha(c,1-t,()=>{
    const x=fall(impact).x
    oval(c,x,805,7+t*40,2+6*t,null,washi,2.4)
    for(let j=-2;j<3;j++)if(j)oval(c,x+j*(6+t*14),805-Math.sin(t*Math.PI)*(41-10*Math.abs(j)),1.94,3.8,washi,key,.98,j*.38)
   })
  }
 }
 cartouche(c,s.title)
}
