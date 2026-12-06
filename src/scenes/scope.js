import {instrument,initCase} from './scope/instrument.js'
import {prepBeam,vectorBird} from './scope/beam.js'
import {operator,initHand} from './scope/operator.js'

export function init(){initCase();prepBeam();initHand()}
export function paint(c,s){instrument(c,s)}
export const actor=vectorBird
export function overlay(c,s){if(!s.freeze)operator(c,s.u)}
