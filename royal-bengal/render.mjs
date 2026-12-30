// Inkscape reads the vector paths at the destination size for every PNG.
// Preserve every original IDAT chunk. Only standard metadata is added.
import {crc32} from 'node:zlib'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {name} from './draw.mjs'

function chunk(type,data){
 const out=Buffer.alloc(data.length+12)
 out.writeUInt32BE(data.length)
 out.write(type,4,'ascii')
 data.copy(out,8)
 out.writeUInt32BE(crc32(out.subarray(4,-4)),out.length-4)
 return out
}

function markPng(source,out,width,height,ppi,title){
 const data=readFileSync(source)
 if(!data.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')) ||
    data.readUInt32BE(16)!==width || data.readUInt32BE(20)!==height ||
    data[24]!==8 || data[25]!==2)throw Error('Unexpected PNG format in '+source)
 const chunks=[data.subarray(0,8)]
 const phy=Buffer.alloc(9)
 const density=Math.round(ppi/.0254)
 phy.writeUInt32BE(density,0)
 phy.writeUInt32BE(density,4)
 phy[8]=1
 for(let pos=8;pos<data.length;){
  const tag=data.toString('ascii',pos+4,pos+8)
  const end=pos+12+data.readUInt32BE(pos)
  if(crc32(data.subarray(pos+4,end-4))!==data.readUInt32BE(end-4))throw Error('Bad CRC in '+source)
  if(!['pHYs','sRGB','gAMA','cHRM','iCCP','tIME','tEXt'].includes(tag))chunks.push(data.subarray(pos,end))
  if(tag==='IHDR'){
   chunks.push(chunk('sRGB',Buffer.from([0])),chunk('pHYs',phy))
   chunks.push(chunk('tEXt',Buffer.from('Title\x00Feludar Goyendagiri | '+title,'latin1')))
  }
  pos=end
 }
 writeFileSync(out,Buffer.concat(chunks))
}

export function run(cmd,args){
 execFileSync(cmd,args,{stdio:'inherit',env:{...process.env,MAGICK_THREAD_LIMIT:'2'}})
}
export function raster(file,destination,width){
 run('inkscape',[file,'--export-png-color-mode=RGB_8','--export-width='+width,'--export-filename='+destination])
}

function render(src,dest,w,h,dpi,caption){
 const temp='build/'+dest+'.png',out='output/'+dest+'.png'
 console.log('Rendering',out,'at',w,'×',h)
 raster(src+'.svg',temp,w)
 markPng(temp,out,w,h,dpi,caption)
}

export function images(){
 mkdirSync('build',{recursive:true})
 for(const [variant,caption] of [
  ['','Royal Bengal Rahasya | Feluda, Jatayu and Topshe'],
  ['-duo','Royal Bengal Rahasya | Feluda and Jatayu'],
  ['-solo','Royal Bengal Rahasya | Feluda']
 ]){
  const edition=name+variant
  const src='output/'+edition
  render(src,edition,7680,4320,320,caption)
  // A separate lightweight viewing copy for mobile and GitHub.
  run('magick',[src+'.png','-filter','Lanczos','-resize','1920x1080','-strip','-sampling-factor','4:4:4','-quality','96',src+'-preview.jpg'])
  render(src,edition+'-4K',3840,2160,320,caption)
 }
 details()
}

export function details(){
 for(const role of ['Feluda','Jatayu','Topshe']){
  const detail=role+'-detail'
  render('build/'+detail,detail,2160,2160,300,role+' | Portrait detail')
 }
}
