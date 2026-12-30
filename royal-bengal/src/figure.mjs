import {coat} from './coat.mjs'
import {revolver} from './revolver.mjs'
import {portrait} from './portrait.mjs'
import {layer} from './pens.mjs'
export const view=[867,0,733,900]
export function figure(){return layer('costume','10 • Cobalt jacket',coat())+layer('feluda','11 • Portrait',portrait())+layer('weapon','12 • Revolver and hand',revolver())}
