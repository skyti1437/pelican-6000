import {createScroll} from './scroll.js'
import {secondBatch} from './scroll3b.js'
import * as timing from '../beat/stage3c.js'
import * as starry from '../scenes/starry.js'
import * as scream from '../scenes/scream.js'
import * as nosferatu from '../scenes/nosferatu.js'
import * as scope from '../scenes/scope.js'
import {ignition} from './ignition.js'

export const thirdBatch={...secondBatch,starry,scream,nosferatu,scope}
export const {projection,mount}=createScroll(thirdBatch,timing,ignition)
