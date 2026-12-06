import {start,DURATION} from './timeline.js'
import {duration,originalTime,handle} from './cuts.js'
export {duration,originalTime}
const single=i=>[[start(i)-handle,start(i+1)+handle]]
export const modes={
 reel:[[start(15)-handle,start(20)+handle]],
 arcade:single(15),chat:single(16),vapor:single(17),code:single(19),
 full:[[0,DURATION]]
}
export const poster=4.65
