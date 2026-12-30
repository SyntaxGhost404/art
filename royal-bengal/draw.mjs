// Draw the three editions using only the local pen, brush and paper modules.
// The artwork has a 1600 × 900 coordinate system and a native 4K page.
import {mkdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {reset,svg} from './src/pens.mjs'
import {poster,pair,solo,scene,heading} from './src/poster.mjs'

export const name='Feludar-Goyendagiri'
const full=[0,0,1600,900]
const hero='In a cobalt jacket, a bearded Feluda aims a revolver against a Royal Bengal tiger’s eye. Ivy frames the forest reflected in its amber iris.'
const friend=' A young Jatayu, wearing slim glasses and a patterned green waistcoat, looks up from below his arm.'
const brother=' At the far right, a clean-shaven Topshe in a maroon polo looks to the left.'
const words=' Large green and tiger-striped gold letters to the left read FELUDAR GOYENDAGIRI.'

function write(path,make,description,view=full,width=3840){
 reset()
 const data=svg(make(),view,width,description)
 const ids=[...data.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
 const unique=new Set(ids)
 for(const [,key] of data.matchAll(/url\(#([^)]+)\)/g)){
  if(!unique.has(key))throw new Error('Missing resource '+key+' in '+path)
 }
 if(unique.size!==ids.length)throw new Error('Duplicate id in '+path)
 if(/\b(?:NaN|Infinity|undefined)\b/.test(data.replace(/data:image[^"]+/g,'')))throw new Error('Invalid coordinates in '+path)
 writeFileSync(path,data)
 console.log(path,'·',data.match(/<path /g).length,'paths ·',ids.length,'named elements')
}

export function draw(){
 mkdirSync('output',{recursive:true})
 write('output/'+name+'.svg',poster,hero+friend+brother+words)
 write('output/'+name+'-duo.svg',pair,hero+friend+words)
 write('output/'+name+'-solo.svg',solo,hero+words)
}

// The portrait details are independent high-resolution renderings of the
// original vectors. The print plates share the same viewBox as the poster.
export function plates(){
 mkdirSync('build',{recursive:true})
 write('build/Feluda-detail.svg',poster,'A three-quarter portrait of Feluda in his raised cobalt collar.',[1235,42,364,364],2160)
 write('build/Jatayu-detail.svg',poster,'Jatayu looks up, light catching his glasses and embroidered collar.',[1123,399,214,214],2160)
 write('build/Topshe-detail.svg',poster,'Topshe glances to the left, wearing a maroon polo.',[1366,466,206,206],2160)
 write('build/scene.svg',scene,hero+friend+brother)
 write('build/heading.svg',heading,words.trim())
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 draw()
 if(process.argv.includes('--plates'))plates()
}
