import {writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {finish,rect,tr} from './drawing/studio.mjs'
const [,,item='portrait',size='920',...args]=process.argv
const parts={
  portrait: ['portrait',[-52,-29,424,456],'4e5e56'],
  inscription: ['type',[283,1047,353,182],'3f4c47'],
  title: ['type',[400,276,120,75],'374640'],
  lamp: ['room',[78,424,245,571],'4e6057'],
  chair: ['room',[300,500,356,488],'4e6057'],
  figure: ['figure',[300,442,411,579],'4e6057'],
  room: ['room',[0,0,901,1280],'ffe19e'],
  poster: ['poster',[0,0,901,1280],'ffe19e']
}
let [source,box,base]=parts[item]
if(args.length>=4)box=args.splice(0,4).map(Number)
let name='proofs/'+item
let mod=await import('./drawing/'+source+'.mjs')
let drawing=await mod[item](...args)
let svg=finish(rect(...box,base)+drawing,box)
writeFileSync(name+'.svg',svg)
execFileSync('inkscape',[name+'.svg','-o',name+'.png','-w',size],{stdio:'inherit'})
