import {createScroll} from './scroll.js'
import * as timing from '../beat/stage3b.js'
import * as maya from '../scenes/maya.js'
import * as mughal from '../scenes/mughal.js'
import * as bada from '../scenes/bada.js'
import * as wayang from '../scenes/wayang.js'
import * as ukiyo from '../scenes/ukiyo.js'

export const secondBatch={maya,mughal,bada,wayang,ukiyo}
export const {projection,mount}=createScroll(secondBatch,timing)
