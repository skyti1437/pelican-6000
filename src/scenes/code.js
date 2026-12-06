import {draw,init} from './code/plotter.js'
import {paint,handles as overlay} from './code/editor.js'
import {alpha} from '../kit/pen.js'
import {smooth} from '../beat/timeline.js'
import {story} from '../beat/stage3d.js'
export {paint,init,overlay}
export function actor(c,p,s){draw(c,p,s.freeze?6:s.u)}
export const finale={
 tile(c,t,still){
  c.save();c.beginPath();c.rect(0,0,1000,1000);c.clip()
  paint(c,story(19,6))
  alpha(c,smooth(125.87,126.48,t),()=>c.drawImage(still,0,0,1000,1000))
  c.restore()
 },
 actor(c,p){draw(c,p,6)}
}
