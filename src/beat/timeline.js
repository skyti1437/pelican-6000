export const WIDTH=1920, HEIGHT=1080, DURATION=137, DOWNBEAT=1, BEAT=.5, BAR=2
export const FIRST=5, SPAN=6, END=125, GROUND=805, STEP=1000, SPEED=STEP/SPAN
export const TAU=Math.PI*2, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
export const mix=(a,b,u)=>a+(b-a)*u
export function smooth(a,b,x){let u=clamp((x-a)/(b-a)); return u*u*(3-2*u)}
export function soft(a,b,x){let u=clamp((x-a)/(b-a)); return u*u*u*(10+u*(-15+6*u))}
export function current(t){return t<FIRST?-1:t>=END?20:Math.floor((t-FIRST)/SPAN)}
export const start=i=>FIRST+i*SPAN
// A constant-speed road, with a half-second ramp as the book illustration wakes up.
// Integrate the velocity so it matches the first panel in position and derivative.
export function distance(t){
  if(t>=2.5)return (t-FIRST)*SPEED
  let u=clamp((t-1.5))
  return SPEED*(-3+u*u*u*(1-u*.5))
}
export function clock(t){
  const x=distance(t),i=current(t),u=t-start(i), crossing=Math.abs(t-(FIRST+Math.round((t-FIRST)/SPAN)*SPAN))
  const enter=soft(2.1,FIRST,t),kick=1-smooth(0,1.16,crossing)
  const center=960+480*(1-enter)-85*enter*Math.sin((t-FIRST)*Math.PI/3)**2
  const zoom=mix(1.09,1.018+.046*kick,enter)
  return {t,i,u,x,zoom,center,road:mix(779,852,enter)+enter*4*kick,phase:x/SPEED}
}
export const chapters=[
 ['序章',0],...Array.from({length:20},(_,i)=>[String(i+1).padStart(2,'0'),start(i)]),['尾声',125]
]
