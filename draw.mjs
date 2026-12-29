import {mkdirSync,writeFileSync} from 'node:fs'
import {finish,reset} from './drawing/studio.mjs'
import {poster,lettering} from './drawing/poster.mjs'

function save(path,make,box){
 reset()
 let svg=finish(make(),box)
 const ids=[...svg.matchAll(/\bid="([^"]+)"/g)].map(v=>v[1])
 const unique=new Set(ids)
 const missing=[...svg.matchAll(/url\(#([^)]+)\)/g)].map(v=>v[1]).filter(id=>!unique.has(id))
 if(missing.length||ids.length!==unique.size||svg.replace(/data:image[^"]+/g,"").match(/NaN|undefined|Infinity/))throw Error('Drawing check failed for '+path+': '+missing.join(','))
 writeFileSync(path,svg)
 console.log(path,svg.match(/<path /g).length+' paths,',ids.length+' named elements')
}
mkdirSync('output',{recursive:true})
mkdirSync('proofs',{recursive:true})
mkdirSync('tmp/pdfs',{recursive:true})
mkdirSync('output/pdf',{recursive:true})
save('output/Feluda.svg',()=>poster('classic'))
save('proofs/Feluda-smile.svg',()=>poster('smile'))
save('proofs/detail.svg',()=>poster('unlettered'),[315,406,216,216])
save('tmp/pdfs/type.svg',lettering)
save('tmp/pdfs/artwork.svg',()=>poster('unlettered'))
