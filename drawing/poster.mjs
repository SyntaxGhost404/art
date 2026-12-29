import {layer,clip,group,def,label,rect,tones} from './studio.mjs'
import {wall,windowShape,sheet,shadows,lamp,chair} from './room.mjs'
import {feet} from './feet.mjs'
import {trousers,crossing} from './trousers.mjs'
import {kurta} from './kurta.mjs'
import {neck,shawl} from './shawl.mjs'
import {raised,resting,smoke} from './hands.mjs'
import {head} from './portrait.mjs'
import {title,inscription} from './type.mjs'
import {grain,wear} from './paper.mjs'
export function poster(version='classic'){
 const smile=version.includes('smile')
 const clean=version.includes('clean')
 def('framing','<clipPath id="framing" clipPathUnits="userSpaceOnUse">'+windowShape()+'</clipPath>\n')
 const framed=s=>group(s,1,'clip-path="url(#framing)"')
 let s=layer('01 • Gold border',sheet())
       +layer('02 • Green wall',framed(tones(wall,1.025,.994,-.34)))
       +layer('03 • Cast shadows',framed(tones(shadows,1.04,1,-2)))
       +layer('04 • Lamp and cabinet',tones(lamp,.96,.985,-2.3))
       +layer('05 • Armchair',tones(chair,.93,.975,-1.6))
       +layer('06 • Sandals',tones(feet,.8,.92,-.7))
       +layer('07 • Trousers',tones(trousers,.84,1.01,-1.2))
       +layer('08 • Kurta',tones(kurta,.83,.971,-.25))
       +layer('09 • Hand on armrest',tones(resting,.79,.924,-1.3))
       +layer('10 • Crossed knee',tones(crossing,.84,.986,-.6))
       +layer('11 • Shawl',tones(neck,.86,.926,-1.9)+tones(shawl,.88,.96,-.7))
       +layer('12 • Raised arm',tones(raised,.82,.964,-1.3))
       +layer('13 • Portrait',tones(()=>head(smile),.91,.977,-2.1))
       +layer('14 • Smoke',smoke())
 if(!clean)s+=layer('15 • Crease and wear',framed(wear()))+layer('16 • Paper grain',framed(grain()))
 if(!version.includes('unlettered'))s+=lettering()
 return s
}
export function lettering(){
 return layer('17 • Title',title())+layer('18 • Signature and address',inscription())
}
