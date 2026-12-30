// Small reproducible, monochrome ink screens. A screen is calculated here
// from numbers and written to the SVG inline. There are no external assets.
import {deflateSync,crc32} from 'node:zlib'
import {n,seed,range,box,group,define} from './pens.mjs'

function chunk(tag,body){
 const data=Buffer.alloc(body.length+12)
 data.writeUInt32BE(body.length,0)
 data.write(tag,4,'ascii')
 body.copy(data,8)
 data.writeUInt32BE(crc32(data.subarray(4,-4)),body.length+8)
 return data
}
function pixels(w,h,brush,alpha=false){
 const header=Buffer.alloc(13)
 header.writeUInt32BE(w,0)
 header.writeUInt32BE(h,4)
 header[8]=8
 header[9]=alpha?3:0
 const screen=Buffer.alloc((w+1)*h)
 for(let y=0;y<h;y++){
  let i=y*(w+1)+1
  for(let x=0;x<w;x++)screen[i+x]=Math.round(range(brush(x,y),0,255))
 }
 const data=[Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header)]
 if(alpha)data.push(chunk('PLTE',Buffer.alloc(768,alpha==='light'?255:0)),chunk('tRNS',Buffer.from(Array.from({length:256},(_,i)=>i))))
 data.push(chunk('IDAT',deflateSync(screen,{level:9})),chunk('IEND',Buffer.alloc(0)))
 return 'data:image/png;base64,'+Buffer.concat(data).toString('base64')
}
// Smooth noise grid. Different spacings along and across the hairs help keep
// the print stipple visible without turning the surface into a checkerboard.
function flecks(r,w,h,dx,dy,drift=0){
 const W=Math.ceil((w+Math.abs(drift)*h)/dx)+4,H=Math.ceil(h/dy)+4
 const grid=Float32Array.from({length:W*H},()=>r(-1,1))
 return (x,y)=>{
  let u=(x+drift*y-Math.min(0,drift*h))/dx,v=y/dy
  const i=Math.floor(u),j=Math.floor(v)
  u-=i;v-=j
  u*=u*(3-2*u);v*=v*(3-2*v)
  const k=i+j*W
  return ((1-u)*grid[k]+u*grid[k+1])*(1-v)+((1-u)*grid[k+W]+u*grid[k+W+1])*v
 }
}

export function stipple(){
 const r=seed(72234),w=960,h=2250
 const a=flecks(r,w,h,3.75,4.9,-.36),b=flecks(r,w,h,7.4,5,.3)
 const c=flecks(r,w,h,1.82,2.2),d=flecks(r,w,h,3.3,33,-.34)
 const e=flecks(r,w,h,2.18,16,-.6),f=flecks(r,w,h,17,14)
 const pen=pixels(w,h,(x,y)=>{
  // A slightly distressed screen in two directions, with misregistration.
  let i=(x*.847+y*.532)*.69+1.82*f(x,y)+.2*Math.sin(.027*x+.01*y)
  let j=(y*.847-x*.532)*.75+1.66*d(x,y)
  const dot=(Math.cos(i)+Math.cos(j))
  const amount=.77+.165*Math.sin(.012*y+.008*x)-.19*Math.cos(.016*x)
  let v=127+amount*(dot*41+81*a(x,y)+65*b(x,y)+89*c(x,y)+12*d(x,y)+30*e(x,y)+23*f(x,y)+r(-19,19))
  return range(v,8,255)*range((w-x)/105)
 },true)
 return '<image id="stippling" x="-2" y="-3" width="387" height="907" preserveAspectRatio="none" xlink:href="'+pen+'"/>\n'
}

// A pair of ink screens, one for shadow and a much lighter one for the
// tooth of the paper. The tones of the art remain editable below them.
const transfer=new Map()
function plate(id,side,width,height,key,isWhite=false){
 if(!transfer.has(id)){
  const r=seed(key)
  const near=flecks(r,side,side,2.21,2.81,-.33)
  const middle=flecks(r,side,side,4.3,4.1,.17)
  const far=flecks(r,side,side,12.5,15,-.12)
  const dry=flecks(r,side,side,1.23,1.27,.12)
  const dots=pixels(side,side,(x,y)=>{
   const rough=58*r(-1,1)+79*dry(x,y)+88*near(x,y)+65*middle(x,y)+27*far(x,y)
   return isWhite? Math.max(0,rough*1.31+49) : Math.max(0,rough*1.19+78)
  },isWhite?'light':'dark')
  transfer.set(id,'<pattern id="'+id+'" patternUnits="userSpaceOnUse" width="'+width+'" height="'+height+'"><image x="0" y="0" width="'+width+'" height="'+height+'" preserveAspectRatio="none" xlink:href="'+dots+'"/></pattern>\n')
 }
 return define(id,transfer.get(id))
}
export function inkDots(){
 return plate('charcoal',1050,343,348,4156)
}
export function press(){
 const bright=plate('fibre',868,286,282,9173,true)
 return box(-3,-3,1606,906,inkDots(),.096)+box(-3,-3,1606,906,bright,.014)
}
