// Render a working proof of any named piece at an arbitrary scale.
import {execFileSync} from 'node:child_process'
import {writeFileSync,mkdirSync} from 'node:fs'
import {svg,box,reset} from './src/pens.mjs'
const [,,subject='poster',tag=subject.replace(':','-'),size='1600',...parts]=process.argv
const [file,exported]=subject.split(':')
const mod=await import('./src/'+file+'.mjs')
const [width,view]=[+size,parts.length===4?parts.map(Number):mod.view||[0,0,1600,900]]
const out=process.env.PROOF_DIR||'proofs'
mkdirSync(out,{recursive:true})
reset()
let layer=mod[exported||file]()
const data=svg(box(-30,-30,1690,980,'161d1b')+layer,view,width)
if(/\b(NaN|undefined|Infinity)\b/.test(data))throw Error('Bad path')
writeFileSync(out+'/'+tag+'.svg',data)
execFileSync('inkscape',[out+'/'+tag+'.svg','--export-png-color-mode=RGB_8','-o',out+'/'+tag+'.png'],{stdio:'pipe'})
console.log(tag,data.length,data.match(/<path /g)?.length,'paths')
