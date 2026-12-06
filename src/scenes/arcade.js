import {gap,story} from '../beat/stage3d.js'
import {Bits,rnd} from './arcade/pixels.js'
import {initPort,port} from './arcade/port.js'
import {ride,tip} from './arcade/rider.js'
import {initQuay,road,wake} from './arcade/quay.js'
import {doubloon,lettering,readout,reward} from './arcade/type.js'

const sky=new Bits(508,255,-128,-2),bonus=new Bits(126,96,-63,-59)
let cx,cy
export const coins=u=>u>=3?1:0
export function init(){
 initPort();initQuay();lettering()
 const s=story(15,3),[x,y]=tip(s.p)
 // At the apex the nail meets the near edge, nine dots to the left of centre.
 cx=rnd(s.x/4)+x+9;cy=rnd((s.y-1)/4)+y
}
export function paint(c,s){
 const v=s.actorU,span=gap(v),n=rnd(12*v)
 port(sky,s)
 road(sky,s,span.left,span.right);wake(sky,s)
 if(!coins(v)){
  // The disc hovers clear of the beacon until the breakwater catches up.
  const x=Math.min(cx+rnd((span.center-510)/4),rnd(247+(3-v)*17))
  doubloon(sky,x,cy+rnd(1.5*Math.sin(n*Math.PI/6)),n-36)
 }
 readout(sky,s,coins(v));sky.display(c,0,1)
}
export const actor=ride
export function overlay(c,s){
 if(!coins(s.actorU)||s.actorU>=4)return
 bonus.clear();reward(bonus,s,0,0)
 bonus.display(c,cx*4,1+cy*4,s.freeze?3:4)
}
