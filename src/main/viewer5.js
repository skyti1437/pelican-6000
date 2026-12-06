import {mount} from './scroll5.js'
import {attachSound} from './playback.js'
attachSound(async canvas=>{
 const film=await mount(canvas)
 // Build the twenty small prints, stationery and drypoint while the canvas
 // is still hidden. The transport paints exposure zero before revealing it.
 film.renderAt(128.4)
 film.renderAt(124.5)
 return film
})
