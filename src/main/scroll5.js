import {createScroll} from './scroll.js'
import {fourthBatch} from './scroll3d.js'
import * as timing from '../beat/final.js'
import {ignition} from './ignition.js'
import {finish} from './finishing.js'
export const {projection,mount}=createScroll(fourthBatch,timing,ignition,finish)
