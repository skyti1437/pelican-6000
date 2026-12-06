// X   Wayang Kulit   ·   the handles are animated on sixes, the lamp is continuous.
import {stage,stageInit} from './wayang/screen.js'
import {puppet,prime} from './wayang/puppet.js'
import {audience} from './wayang/audience.js'
export function init(){stageInit();prime()}
export function paint(c,s){stage(c,s);audience(c,s)}
export const actor=puppet
