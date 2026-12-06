import {TAU,SPEED,clamp} from '../beat/timeline.js'
export const wheel=96, axles=[-148,168], CRANK=37, bb=-91, A=104,B=98
const vec=(x,y)=>({x,y})
export function leg(phase,j){
 const phi=phase*TAU+j*Math.PI+.42
 const pedal=vec(CRANK*Math.cos(phi),bb+CRANK*Math.sin(phi))
 const tilt=.17*Math.cos(phi-.42)+.05
 const hip=vec(-40+j*5,-241+2.2*Math.sin(phase*TAU*2+.5))
 const ankle=vec(pedal.x-15*Math.cos(tilt)+7*Math.sin(tilt),pedal.y-15*Math.sin(tilt)-7*Math.cos(tilt))
 const dx=ankle.x-hip.x,dy=ankle.y-hip.y,d=Math.hypot(dx,dy)
 if(d>A+B||d<Math.abs(A-B))throw Error('Unreachable pedal')
 const a=(A*A-B*B+d*d)/(2*d),h=Math.sqrt(A*A-a*a)
 const knee=vec(hip.x+(a*dx+h*dy)/d,hip.y+(a*dy-h*dx)/d)
 return {pedal,tilt,hip,ankle,knee,phi}
}
export function pose(phase,t,dist=phase*SPEED){
 const b=phase*TAU, eye=Math.min(1,Math.abs(((t+1.16)%4.3)-2.15)*12)
 return {phase,t,legs:[leg(phase,0),leg(phase,1)],spin:dist/wheel,lean:.014*Math.sin(b-.56),
  blink:clamp(eye,.065,1),bounce:2.2*Math.sin(2*b+.5),nod:.026*Math.cos(b)+.037*Math.sin(t*1.7),lift:Math.sin(b-.22)*2}
}
