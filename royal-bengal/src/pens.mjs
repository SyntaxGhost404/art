// Drawing coordinates for the 16:9 key art, in units of 1/1600 of the width.
const resources=new Map()
let counter=0
export const n=v=>Math.round(v*100)/100
export const xy=(x,y)=>n(x)+' '+n(y)
export const pt=a=>xy(a[0],a[1])
export const mix=(a,b,t)=>a+(b-a)*t
export const range=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
export const radian=deg=>deg*Math.PI/180
export const pick=(r,a)=>a[Math.floor(r()*a.length)]
export function seed(s){
 return function random(a=0,b=1){s=(Math.imul(s,1664525)+1013904223)>>>0;return a+(b-a)*s/4294967296}
}
export function tint(c,d,t){
 return [0,2,4].map(i=>Math.round(range(mix(parseInt(c.slice(i,i+2),16),parseInt(d.slice(i,i+2),16),t),0,255)).toString(16).padStart(2,'0')).join('')
}
const colour=c=>c==='none'||c[0]==='#'||c.startsWith('url(') ? c : '#'+c
const op=a=>a===1?'':' opacity="'+Math.round(1000*a)/1000+'"'
const ext=a=>a?' '+a:''
export const define=(id,s)=>{if(resources.has(id)&&resources.get(id)!==s)throw new Error('duplicate definition '+id);resources.set(id,s);return 'url(#'+id+')'}
export const group=(s,a=1,extra='')=>'<g'+op(a)+ext(extra)+'>'+s+'</g>\n'
export const tr=(t,s,a=1)=>group(s,a,'transform="'+t+'"')
export const move=(x,y,s,angle=0,scale=1)=>tr('translate('+xy(x,y)+') rotate('+n(angle)+') scale('+n(scale)+')',s)
export const label=(id,title,s,more='')=>group(s,1,'id="'+id+'" inkscape:label="'+title+'"'+ext(more))
export const layer=(id,title,s)=>label(id,title,'\n'+s,'inkscape:groupmode="layer"')
export const p=(d,c,a=1,extra='')=>'<path fill="'+colour(c)+'" d="'+d+'"'+op(a)+ext(extra)+'/>\n'
export const ink=(d,c,w=1,k='010205',a=1,more='')=>p(d,c,a,'stroke="'+colour(k)+'" stroke-width="'+n(w)+'"'+ext(more))
export const line=(d,c,w=1,a=1,more='')=>ink(d,'none',w,c,a,more)
export const pp=data=>data.map(([c,d,a,e])=>p(d,c,a,e)).join('')
export const ll=data=>data.map(([c,w,d,a,e])=>line(d,c,w,a,e)).join('')
export const el=(x,y,rx,ry,c,a=1,extra='')=>'<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(rx)+'" ry="'+n(ry)+'" fill="'+colour(c)+'"'+op(a)+ext(extra)+'/>\n'
export const dot=(x,y,r,c,a=1)=>el(x,y,r,r,c,a)
export const box=(x,y,w,h,c,a=1)=>'<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+colour(c)+'"'+op(a)+'/>\n'
export const clip=(d,s,id='mask-'+ ++counter,rule='nonzero')=>{
 define(id,'<clipPath id="'+id+'" clipPathUnits="userSpaceOnUse"><path d="'+d+'" clip-rule="'+rule+'"/></clipPath>\n')
 return group(s,1,'clip-path="url(#'+id+')"')
}
function stops(colors){
 if(typeof colors==='string')colors=colors.split(' ')
 return colors.map((v,i)=>{const [f,c,a=1]=Array.isArray(v)?v:[i/(colors.length-1),...v.split(':')];return '<stop offset="'+f+'" stop-color="'+colour(c)+'"'+(a==1?'':' stop-opacity="'+a+'"')+'/>'}).join('')
}
export const lin=(id,x,y,u,v,colors)=>define(id,'<linearGradient id="'+id+'" x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" gradientUnits="userSpaceOnUse">'+stops(colors)+'</linearGradient>\n')
export const rad=(id,x,y,rx,ry,colors,angle=0)=>define(id,'<radialGradient id="'+id+'" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate('+xy(x,y)+') rotate('+n(angle)+') scale('+xy(rx,ry)+')">'+stops(colors)+'</radialGradient>\n')
export const poly=points=>'M'+points.map(pt).join(' ')+'Z'
export const stroke=points=>'M'+points.map(pt).join(' ')
// Cubic pen with independently tapered ends. The two sides follow the same
// centreline, each cubic control displaced along the local normal.
export function nib(v,w,w2=w,start=0,end=0){
 let [x,y,a,b,c,d,u,t]=v
 function off(x,y,u,v,r){
  const l=Math.hypot(u,v)||1
  return [x-v*r/l,y+u*r/l]
 }
 const at=(x,y,dx,dy,z)=>pt(off(x,y,dx,dy,z))
 return 'M'+at(x,y,a-x,b-y,start)+'C'+at(a,b,c-x,d-y,.66*w)+' '+at(c,d,u-a,t-b,.66*w2)+' '+at(u,t,u-c,t-d,end)
   +(end?'L'+at(u,t,u-c,t-d,-end):'')+'C'+at(c,d,u-a,t-b,-.66*w2)+' '+at(a,b,c-x,d-y,-.66*w)+' '+at(x,y,a-x,b-y,-start)+'Z'
}
export function quill(v,w,col,a=1,w2=w){return p(nib(v,w,w2),col,a)}
export function point(v,t){
 const z=1-t,k=z*z*z,m=3*z*z*t,b=3*z*t*t,q=t*t*t
 return [k*v[0]+m*v[2]+b*v[4]+q*v[6],k*v[1]+m*v[3]+b*v[5]+q*v[7]]
}
export function edge(v,t,offset){
 const [x,y]=point(v,t)
 const [a,b]=point(v,t+.0005)
 let len=Math.hypot(a-x,b-y)||1
 return [x+(y-b)*offset/len,y+(a-x)*offset/len]
}
// Flexible dry brush. Each knot contains position and full width.
export function ribbon(nodes,r=null,rough=0,step=2){
 const a=[],b=[]
 for(let i=1;i<nodes.length;i++){
  const p0=nodes[Math.max(0,i-2)],p1=nodes[i-1],p2=nodes[i],p3=nodes[Math.min(i+1,nodes.length-1)]
  const count=Math.max(2,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/step))
  const f=(v,t)=>p1[v]+.5*t*(p2[v]-p0[v]+t*(2*p0[v]-5*p1[v]+4*p2[v]-p3[v]+t*(-p0[v]+3*p1[v]-3*p2[v]+p3[v])))
  for(let j=i===1?0:1;j<=count;j++){
   const t=j/count,x=f(0,t),y=f(1,t),dx=f(0,t+.0001)-x,dy=f(1,t+.0001)-y
   const len=Math.hypot(dx,dy)||1
   const w=Math.max(0,f(2,t)*.5)
   const l=w*(r?r(1-rough,1+rough):1),h=w*(r?r(1-rough,1+rough):1)
   a.push([x+dy*l/len,y-dx*l/len]);b.push([x-dy*h/len,y+dx*h/len])
  }
 }
 return poly(a.concat(b.reverse()))
}
export function reset(){counter=0;resources.clear()}
export function svg(content,viewport=[0,0,1600,900],width=viewport[2],description="An illustrated study for Feludar Goyendagiri."){
 let [x,y,w,h]=viewport
 const s='<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="'+width+'" height="'+n(width*h/w)+'" viewBox="'+[x,y,w,h].join(' ')+'" version="1.1" stroke-linejoin="round" stroke-linecap="round">\n<title>Feludar Goyendagiri · Royal Bengal Rahasya</title>\n<desc>'+description.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</desc>\n<defs>\n'+[...resources.values()].join('')+'</defs>\n'+content+'</svg>\n'
 return s
}

// Place the control points of the pen strokes on the section. This operates
// on the drawing before rasterisation. Sections only take absolute pairs.
export function plane(at) {
 const pair=/(-?(?:\d*\.)?\d+) (-?(?:\d*\.)?\d+)/g
 function contour(d) {
  if (/[a-zHVAT]/.test(d)) throw Error('Use absolute coordinate pairs in a section')
  return d.replace(pair,(_,x,y)=>xy(...at(+x,+y)))
 }
 const draw=marks=>marks.replace(/ d="([^"]+)"/g,(_,d)=>' d="'+contour(d)+'"')
 function radius(x,y,rx,ry){
  const a=at(x-rx,y),b=at(x+rx,y),c=at(x,y-ry),d=at(x,y+ry)
  return [(b[0]-a[0])*.5,(d[1]-c[1])*.5]
 }
 return {
  contour,draw,
  lin:(id,x,y,u,v,c)=>lin(id,...at(x,y),...at(u,v),c),
  rad:(id,x,y,w,h,c,ang)=>rad(id,...at(x,y),...radius(x,y,w,h),c,ang),
  el:(x,y,w,h,c,a)=>el(...at(x,y),...radius(x,y,w,h),c,a),
  dot:(x,y,r,c,a)=>el(...at(x,y),r*.94,r,c,a)
 }
}
