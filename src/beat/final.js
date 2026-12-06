import {story as previous} from './stage3d.js'
import {soft,smooth,mix,FIRST,SPAN,HEIGHT,STEP} from './timeline.js'
export * from './stage3d.js'
export const edgeZoom=1.108
export function story(i,u,freeze=false){
 const s=previous(i,u,freeze)
 if(freeze||s.focus===1)return s
 // Pivot on the projected cyclist as the aperture closes. Keep the original
 // close-ups and puppet timings. The top and bottom now clear the matte.
 const distance=Math.abs(s.t-(FIRST+SPAN*Math.round((s.t-FIRST)/SPAN)))
 const enter=soft(1.85,3.2,s.t),aperture=edgeZoom-.025*smooth(0,1.16,distance)
 const k=s.k+(1-s.focus)*enter*(aperture-s.z.zoom)
 for(const key of ['ax','l','r'])s[key]=s.z.center+(s[key]-s.z.center)*k/s.k
 // During the Song pullback the optical axis still follows the tiny bird.
 // Translate only the exposed portion of the road until the zoom is over.
 if(s.close>0){
  const base=s.k/Math.exp(Math.log(5.08)*s.close)
  const level=(HEIGHT-STEP*(base+k-s.k))*.5
  s.ay=mix(level+s.y*base,774,s.close)-s.y*s.k
 }else s.ay=mix(s.ay,(HEIGHT-STEP*k)*.5,enter)
 s.k=k
 // The ochre plate has a 70-unit bleed below the road during the book turn.
 if(i===0&&s.t<FIRST)s.bleed=69
 return s
}
