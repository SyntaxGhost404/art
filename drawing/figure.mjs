import {resting,raised,smoke} from './hands.mjs'
import {neck,shawl} from './shawl.mjs'
import {kurta} from './kurta.mjs'
import {trousers,crossing} from './trousers.mjs'
import {head} from './portrait.mjs'
import {feet} from './feet.mjs'
import {chair} from './upholstery.mjs'
export function figure(smile=false){return chair()+feet()+trousers()+kurta()+resting()+crossing()+neck()+shawl()+raised()+head(smile)+smoke()}
