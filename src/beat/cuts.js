import {start,DURATION,SPAN} from './timeline.js'
export const handle=1.5
export const extracts=[0,4,18].map(i=>[start(i)-handle,start(i)+SPAN+handle])
export const modes={reel:extracts,one:[extracts[0]],five:[extracts[1]],nineteen:[extracts[2]],full:[[0,DURATION]]}
export const duration=ranges=>ranges.reduce((a,[inT,outT])=>a+outT-inT,0)
export function originalTime(ranges,t){
 for(const [a,b] of ranges){
  if(t<b-a)return a+t
  t-=b-a
 }
 return ranges[ranges.length-1][1]-1/60
}
