// 17 • Instant Messaging. Only the received attachment runs at 8 fps.
// stage3d has already included the nudge in the cyclist's position.
import {sheet,withState} from '../kit/pen.js'
import {soft} from '../beat/timeline.js'
import {prepare} from './chat/codec.js'
import {seaDesk,hands} from './chat/shell.js'
import {initBird,actor} from './chat/courier.js'
import {initSea} from './chat/postcard.js'
import {initFrame,windowArt,windowBells} from './chat/window.js'
export {actor}
let desktop
export async function init(){
 if(desktop)return
 prepare();initBird();initSea();initFrame()
 desktop=sheet(2000,1140,1.27,c=>{c.translate(500,70);seaDesk(c)})
}
function inWindow(c,s,draw){
 const n=s.shake??{x:0,y:0}
 const mount=soft(.1,1.55,s.u)*(1-soft(4.55,5.92,s.u))
 // The attachment's lower rail follows the through-road at both bindings.
 withState(c,()=>{c.translate(n.x,n.y);draw(c,s,56*(1-mount)*504/479)})
}
export function paint(c,s){
 c.drawImage(desktop,-500,-70,2000,1140)
 hands(c,s.u)
 inWindow(c,s,windowArt)
}
export function overlay(c,s){
 inWindow(c,s,windowBells)
}
