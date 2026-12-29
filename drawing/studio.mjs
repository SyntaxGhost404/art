// Common drawing vocabulary. All coordinates are laid out on a 901 x 1280 sheet.
// The portrait and small lettering have their own, finer coordinate systems.
const defs = new Map()
let clipNo=0
export const num = n => Math.round(n * 1000) / 1000
export const point = (x,y) => num(x)+' '+num(y)
export const ref = v => 'url(#'+v+')'
const colour = v => (v=='none'||v.startsWith('url(')||v.startsWith('#'))?v:v.startsWith('$')?ref(v.slice(1)):'#'+v
const alpha = v => v===1?'':' opacity="'+num(v)+'"'
const tag = v => v?' '+v:''
export const def = (id,s) => {if(!defs.has(id))defs.set(id,s);return '$'+id}
export const group = (s, a=1, extra='') => '<g'+alpha(a)+tag(extra)+'>'+s+'</g>\n'
export const tr = (t,s, a=1) => group(s,a,'transform="'+t+'"')
export const label = (name,s,t='')=>group(s,1,'id="art-'+(name==='ফেলুদা'?'feluda':name.toLowerCase().replace(/\W+/g,'-'))+'" inkscape:label="'+name+'"'+(t?' transform="'+t+'"':''))
export const layer = (name,s) => group('\n'+s,1,'inkscape:groupmode="layer" id="layer-'+name.toLowerCase().replace(/\W+/g,'-')+'" inkscape:label="'+name+'"')
export const path=(d,c,a=1,extra='')=>'<path fill="'+colour(c)+'" d="'+d+'"'+alpha(a)+tag(extra)+'/>\n'
export const line=(d,c,w=1,a=1,extra='')=>path(d,'none',a,'stroke="'+colour(c)+'" stroke-width="'+num(w)+'"'+tag(extra))
export const ink=(d,c,w,outline='171918',a=1,ex='')=>path(d,c,a,'stroke="'+colour(outline)+'" stroke-width="'+num(w)+'"'+tag(ex))
export const rect=(x,y,w,h,c,a=1,r=0,ex='')=>'<rect x="'+num(x)+'" y="'+num(y)+'" width="'+num(w)+'" height="'+num(h)+'"'+(r?' rx="'+num(r)+'"':'')+' fill="'+colour(c)+'"'+alpha(a)+tag(ex)+'/>\n'
export const el=(x,y,rx,ry,c,a=1,ex='')=>'<ellipse cx="'+num(x)+'" cy="'+num(y)+'" rx="'+num(rx)+'" ry="'+num(ry)+'" fill="'+colour(c)+'"'+alpha(a)+tag(ex)+'/>\n'
export const dot=(x,y,r,c,a=1)=>el(x,y,r,r,c,a)
export const paths=(rows)=>rows.map(([c,d,a,ex])=>path(d,c,a,ex)).join('')
export const lines=(rows)=>rows.map(([c,w,d,a,ex])=>line(d,c,w,a,ex)).join('')
export function rng(seed){
  return (a=0,b=1)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296}
}
function stops(s){
  if(typeof s=='string')s=s.split(' ')
  return s.map((t,i)=>{
    let [k,h,a=1]=typeof t=='string'?[i/(s.length-1),...t.split(':')]:t
    return '<stop offset="'+k+'" stop-color="'+colour(h)+'"'+(a==1?'':' stop-opacity="'+a+'"')+'/>'
  }).join('')
}
export const lin=(id,x,y,u,v,s)=>def(id,'<linearGradient id="'+id+'" x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" gradientUnits="userSpaceOnUse">'+stops(s)+'</linearGradient>\n')
export const rad=(id,x,y,u,v,s,angle=0)=>def(id,'<radialGradient id="'+id+'" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate('+x+' '+y+') rotate('+angle+') scale('+u+' '+v+')">'+stops(s)+'</radialGradient>\n')
export const clip=(shape,s,id='crop-'+ ++clipNo)=>{def(id,'<clipPath clipPathUnits="userSpaceOnUse" id="'+id+'">'+shape+'</clipPath>\n');return group(s,1,'clip-path="'+ref(id)+'"')}
export const inPath=(d,s,id)=>clip(path(d,'000000'),s,id)
export const blur=(r,s,a=1,padding=65)=>{
 let id='soft-'+(''+r).replace('.','p')+'-'+padding
 let length=100+2*padding
 def(id,'<filter color-interpolation-filters="sRGB" id="'+id+'" x="-'+padding+'%" y="-'+padding+'%" width="'+length+'%" height="'+length+'%"><feGaussianBlur stdDeviation="'+r+'"/></filter>\n')
 return group(s,a,'filter="'+ref(id)+'"')
}
export function finish(s,box=[0,0,901,1280],meta='Feluda • Prodosh C. Mitter'){
 let [x,y,w,h]=box
 return '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="'+w+'" height="'+h+'" viewBox="'+box.join(' ')+'" stroke-linejoin="round" stroke-linecap="round">\n<title>'+meta+'</title>\n<desc>ফেলুদা • A bearded private investigator in an olive shawl sits with his legs crossed beside a lamp. Above him is the Bengali title, Feluda. The signature reads “Prodosh C. Mitter” with “PRIVATE INVESTIGATOR” and “21 Rajani Sen Road, Ballygunge, Kolkata” below it.</desc>\n<defs>\n'+[...defs.values()].join('')+'</defs>\n'+s+'</svg>\n'
}

// Mix the paint of an individual layer with a measured amount of grey or shade.
// This works on both the solid inks and the stops of that layer's gradients.
export function tones(draw,saturation=1,exposure=1,black=0){
 const n=defs.size
 let s=draw()
 function tint(input){
  return input.replace(/"#([a-fA-F0-9]{6})"/g,(_,hex)=>{
   let col=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16))
   let grey=col[0]*.268+col[1]*.614+col[2]*.118
   col=col.map(c=>Math.min(255,Math.max(0,Math.round((grey+(c-grey)*saturation)*exposure+black*(1-grey/255)))).toString(16).padStart(2,'0'))
   return '"#'+col.join('')+'"'
  })
 }
 for(let [k,v] of [...defs.entries()].slice(n))defs.set(k,tint(v))
 return tint(s)
}

export function reset(){defs.clear();clipNo=0}
