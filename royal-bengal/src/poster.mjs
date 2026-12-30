import {shade} from './shade.mjs'
import {cheek,fringe} from './cheek.mjs'
import {temple,brow} from './brow.mjs'
import {figure} from './figure.mjs'
import {title} from './title.mjs'
import {tiger} from './tiger.mjs'
import {box,layer} from './pens.mjs'
export function background(){return layer('back','01 • Deep shade',shade()+temple())+layer('cheek','02 • Amber cheek',cheek())+tiger()+layer('stripes','07 • Tiger stripes',brow()+fringe())}
export function poster(){return background()+figure()+layer('heading','15 • Hand lettering',title())}
