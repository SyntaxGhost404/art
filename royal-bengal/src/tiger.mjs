import {iris} from './iris.mjs'
import {reflections} from './reflections.mjs'
import {silver,lids} from './lids.mjs'
import {layer,box} from './pens.mjs'
export const view=[423,38,899,805]
export function tiger(){
 return layer('silver','03 • Silver guard hairs',silver())
       +layer('iris','04 • Tiger iris',iris())
       +layer('grove','05 • Tropical forest',reflections())
       +layer('eyelids','06 • Eyelids and catchlights',lids())
}
