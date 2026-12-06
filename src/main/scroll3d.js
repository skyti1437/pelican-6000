import {createScroll} from './scroll.js'
import {thirdBatch} from './scroll3c.js'
import * as timing from '../beat/stage3d.js'
import * as arcade from '../scenes/arcade.js'
import * as chat from '../scenes/chat.js'
import * as vapor from '../scenes/vapor.js'
import * as code from '../scenes/code.js'
import {ignition} from './ignition.js'

export const fourthBatch={...thirdBatch,arcade,chat,vapor,code}
export const {projection,mount}=createScroll(fourthBatch,timing,ignition,code.finale)
