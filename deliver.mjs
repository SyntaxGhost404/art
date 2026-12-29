// Final output is rasterised only by Inkscape. Add standard PNG colour and
// resolution metadata without resampling or changing any of the image pixels.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import {crc32} from 'node:zlib'
import './draw.mjs'
function chunk(type,data){
  const c=Buffer.alloc(data.length+12)
  c.writeUInt32BE(data.length)
  c.write(type,4,'ascii')
  data.copy(c,8)
  c.writeUInt32BE(crc32(c.subarray(4,c.length-4)),c.length-4)
  return c
}
function markPng(src,out,width,height){
  const data=readFileSync(src)
  if(data.readUInt32BE(16)!==width||data.readUInt32BE(20)!==height)throw Error('Unexpected rendering size')
  const chunks=[data.subarray(0,8)]
  const density=Buffer.alloc(9)
  const ppm=Math.round(300/.0254)
  density.writeUInt32BE(ppm,0)
  density.writeUInt32BE(ppm,4)
  density[8]=1
  let k=8
  while(k<data.length){
    const tag=data.toString('ascii',k+4,k+8)
    const end=k+12+data.readUInt32BE(k)
    if(crc32(data.subarray(k+4,end-4))!==data.readUInt32BE(end-4))throw Error('Invalid PNG chunk')
    if(!['pHYs','sRGB','gAMA','cHRM','iCCP'].includes(tag))chunks.push(data.subarray(k,end))
    if(tag==='IHDR'){
      chunks.push(chunk('pHYs',density),chunk('sRGB',Buffer.from([0])))
      chunks.push(chunk('tEXt',Buffer.from('Title\x00Feluda | Prodosh C. Mitter - Private Investigator','latin1')))
    }
    k=end
  }
  writeFileSync(out,Buffer.concat(chunks))
}
function render(src,out,width,height){
  const stage='proofs/'+out+'.png'
  execFileSync('inkscape',[src,'--export-png-color-mode=RGB_8','-w',String(width),'-o',stage],{stdio:'inherit'})
  markPng(stage,'output/'+out+'.png',width,height)
  console.log(out,width+' x '+height)
}
render('output/Feluda.svg','Feluda',5406,7680)
render('proofs/detail.svg','Feluda-detail',2160,2160)
render('proofs/Feluda-smile.svg','Feluda-smile',3604,5120)
execFileSync('inkscape',['tmp/pdfs/artwork.svg','--export-png-color-mode=RGB_8','-w','3604','-o','tmp/pdfs/scene.png'],{stdio:'inherit'})
execFileSync('inkscape',['tmp/pdfs/type.svg','-o','tmp/pdfs/type.pdf'],{stdio:'inherit'})
execFileSync('python3',['print.py'],{stdio:'inherit'})
execFileSync('magick',['output/Feluda.png','-filter','Lanczos','-resize','1802x2560','-strip','-sampling-factor','4:4:4','-quality','96','output/Feluda-preview.jpg'],{stdio:'inherit'})
