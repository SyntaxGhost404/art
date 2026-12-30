import {topshe} from './topshe.mjs'
import {jatayu} from './jatayu.mjs'
import {foreground} from './foreground.mjs'
import {canopy} from './vines.mjs'
import {trailing} from './trailing.mjs'
import {shade} from './shade.mjs'
import {cheek,fringe} from './cheek.mjs'
import {temple,brow} from './brow.mjs'
import {figure} from './figure.mjs'
import {title} from './title.mjs'
import {tiger} from './tiger.mjs'
import {press} from './paper.mjs'
import {box,layer,rad} from './pens.mjs'

export function background(){
 return layer('back','01 • Deep shade',shade()+temple())
       +layer('cheek','02 • Amber cheek',cheek())
       +tiger()
       +layer('stripes','07 • Tiger stripes',brow()+fringe()
        +box(1147,96,409,421,rad('deep-green',1266,282,124,133,'040705 050603:0.85 040601:0')))
       +layer('canopy','08 • Overhead ivy',canopy())
       +layer('bank-ivy','09 • Climbing vines',trailing())
}
export function grain(){return layer('grain','16 • Printed surface',press())}
export function companion(){return layer('jatayu','15 • Oli as Jatayu',jatayu())}
export function younger(){return layer('topshe','14b • Moin as Topshe',topshe())}
export function scene(){return background()+figure()+foreground()+younger()+companion()+grain()}
export function pair(){return background()+figure()+foreground()+companion()+grain()+heading()}
export function solo(){return background()+figure()+foreground()+grain()+heading()}
export function trio(){return figure()+foreground()+younger()+companion()+grain()}
export function duo(){return figure()+foreground()+companion()+grain()}
export function heading(){return layer('heading','17 • Hand lettering',title())}
export function poster(){return scene()+heading()}
export function subject(){return figure()+grain()}
