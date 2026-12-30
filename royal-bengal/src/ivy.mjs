import {n,xy,pt,mix,range,seed,pick,poly,p,pp,line,ll,ink,el,dot,group,tr,label,layer,clip,lin,rad,box,nib,quill,ribbon,point,edge,tint,radian} from './pens.mjs'
import {sweeps} from './brushes.mjs'
export const view=[0,0,540,316]
// In each lobe the third coordinate is the apex. The two shoulder points
// on either side are where the smaller veins meet the edge of the blade.
const shapes=[
 [
  [[-15,-17],[-10,-36],[2,-55],[12,-35],[15,-16]],
  [[15,-16],[31,-20],[49,-15],[40,-2],[25,9]],
  [[25,9],[34,23],[31,36],[12,31],[1,19]],
  [[1,19],[-15,32],[-34,35],[-33,19],[-26,10]],
  [[-26,10],[-40,2],[-47,-16],[-30,-20],[-15,-17]]
 ],[
  [[-17,-18],[-9,-39],[1,-53],[11,-40],[16,-23]],
  [[16,-23],[30,-26],[46,-24],[43,-7],[33,5]],
  [[33,5],[43,18],[40,34],[17,32],[2,19]],
  [[2,19],[-16,32],[-37,30],[-37,17],[-29,4]],
  [[-29,4],[-43,-5],[-50,-23],[-28,-22],[-17,-18]]
 ],[
  [[-13,-25],[-5,-41],[5,-51],[17,-31],[20,-20]],
  [[20,-20],[36,-25],[47,-21],[44,-8],[35,4]],
  [[35,4],[41,15],[39,28],[18,29],[2,15]],
  [[2,15],[-17,29],[-38,31],[-40,17],[-39,7]],
  [[-39,7],[-48,-7],[-49,-26],[-31,-26],[-13,-25]]
 ],[
  [[-11,-15],[-6,-39],[-4,-54],[8,-32],[12,-17]],
  [[12,-17],[26,-20],[45,-17],[34,-1],[21,6]],
  [[21,6],[32,19],[31,33],[12,27],[-2,16]],
  [[-2,16],[-19,28],[-36,30],[-32,16],[-24,7]],
  [[-24,7],[-37,-3],[-43,-23],[-28,-21],[-11,-15]]
 ]
]
// In the shade, under the moon, around the iris and in silhouette.
const inks=[
 ['061300','102502','152604','1f3706','415615'],
 ['0a1e04','183205','1b3908','2d4c0f','5f7421'],
 ['132400','234509','2e550a','4d6513','609235'],
 ['1a3207','2d5b07','3a7109','618722','83aa4e'],
 ['173708','2f6810','417e1b','69a221','91be57'],
 ['20460b','397811','49902c','86bb4b','aadf77'],
 ['336411','559529','65a531','9fca52','d2ed8b'],
 ['456f0f','6ba72a','7eb33a','b7e565','e0f69c'],
 ['192307','252c08','3e450c','58601a','727a28']
]
const pos=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]
const jitter=(r,u,d)=>[u[0]+r(-d,d),u[1]+r(-d,d)]
const q=(a,b,c,t)=>pos(pos(a,b,t),pos(b,c,t),t)
function bent(r,u,v,width){
 const m=jitter(r,pos(u,v,.35),width),b=jitter(r,pos(u,v,.7),width)
 return [...u,...m,...b,...v]
}

function blade(r,form,size,light){
 const [shade,base,fresh,heart,gleam]=inks[light],detail=size>26,large=size>54
 // Shared corners along the sinuses are only jittered once.
 const notches=form.map(lobe=>jitter(r,lobe[0],3.1))
 let lobes=form.map((l,i)=>[notches[i],jitter(r,l[1],4.4),jitter(r,l[2],4.7),jitter(r,l[3],4),notches[(i+1)%5]])
 let boundary=[],edgeLight='',shadow='',midrib='',minor='',fine='',network='',segments='',tissue='',waxes='',halos=''
 const start=[r(-2.5,2.5),r(-2.5,3)]
 for(const lobe of lobes){
  const top=lobe[2],cv=bent(r,start,top,2.14)
  const faces=[]
  for(let k=0;k<4;k++){
   const a=lobe[k],b=lobe[k+1],control=jitter(r,pos(a,b,.5),3)
   let pts=[],notch=r()<.68?Math.floor(r(2,5)):-1
   const parts=detail?8:4
   for(let i=0;i<parts;i++){
    const z=q(a,control,b,i/parts)
    const s=i===0?z:jitter(r,z,i===notch?1.6:.57)
    if(i===notch&&r()>.46)pts.push(pos(z,start,.069))
    pts.push(s)
   }
   boundary.push(...pts)
   if(r()<.7)edgeLight+=nib(bent(r,a,b,2.07),.89,r(.6,1.6))
   faces.push(...pts)
  }
  // Alternating facets along a fold.
  const middle=point(cv,.54)
  const tor=[...faces.slice(0,Math.ceil(faces.length*.5)),middle,start]
  const alt=[start,middle,...faces.slice(Math.floor(faces.length*.5)),lobe[4]]
  let left=r()<.54
  shadow+=poly(left?tor:alt)
  tissue+=poly(left?alt:tor)
  const weight=(light>=6?1.56:1.01)*r(.63,1.26)
  midrib+=nib(cv,weight*1.48,weight*.49,weight*.45)
  halos+=nib(cv,weight*3.3,weight*1.2,weight*1.3)
  for(let side of [0,1]){
   const first=lobe[side*4]
   const control=lobe[side===0?1:3]
   const count=large?6:detail?5:3
   const branches=[]
   for(let i=0;i<count;i++){
    const t=(i+r(.25,.73))/count
    let u=point(cv,t*.95),v=q(first,control,top,t*.94+.04)
    let dir=bent(r,u,v,2.4)
    minor+=nib(dir,r(.34,.92)*(light>4?1.3:1.1),r(.05,.72))
    if(detail){
     for(let j=0;j<3;j++){
      const h=(j+r(.21,.84))/3,z=point(dir,h)
      const tip=pos(point(cv,t*.83+r(.22,.35)),v,.21+.82*h)
      fine+=nib(bent(r,z,tip,.83),r(.22,.64),.23)
     }
    }
    branches.push(dir)
   }
   if(detail){
    for(let i=1;i<count;i++){
     const previous=branches[i-1],next=branches[i]
     let j=0
     while(j<.94){
      let t=j+r(.08,.36)
      let u=point(previous,j),v=point(next,t),w=point(previous,t)
      let m=jitter(r,pos(u,v,.45),.71),h=jitter(r,pos(v,w,.57),.63)
      network+='M'+pt(u)+'L'+pt(m)+' '+pt(h)+' '+pt(v)
      if(r()>.62)network+='M'+pt(h)+'L'+pt(w)
      if(r()>.68)segments+=poly([u,m,h,w])
      j=t
     }
    }
   }
  }
  waxes+=nib(bent(r,pos(start,lobe[0],.13),pos(lobe[1],top,.4),4),r(.7,2.6),r(3,6))
 }
 let outline=poly(boundary)
 let a=ink(outline,base,light>=6?2.09:1.23,light>=5?gleam:heart,1)
 let paint=p(shadow,shade,.32)+p(tissue,fresh,.34)+p(waxes,fresh,.47)+p(edgeLight,gleam,.43)
 if(detail)paint+=p(segments,heart,.16)+line(network,gleam,.35,light>4?.41:.28)+p(fine,gleam,.64)
 paint+=p(halos,shade,.35)+p(minor,heart,.94)+p(midrib,gleam,light<2?.47:light<4?.63:.89)
 paint+=el(...start,r(1.26,2.44),r(1.16,2.1),gleam,.78)
 if(detail){
  let chips='',bits=''
  const count=large?117:63
  for(let i=0;i<count;i++){
   const x=r(-46,46),y=r(-45,34)
   const h=r(.25,1.17),w=r(.52,1.91)
   const mark=poly([[x-h,y],[x,y-w],[x+h,y],[x-.57,y+h]])
   if(i%3===0)chips+=mark
   else bits+=mark
  }
  paint+=p(chips,gleam,.25)+p(bits,shade,.64)
 }
 return a+clip(outline,paint)
}
export function ivy(r,x,y,w,angle,light=3,f=undefined,stretch=1,opacity=1){
 if(w<14)return leaflet(r,x,y,w,angle,light,stretch,opacity)
 let form=shapes[f===undefined?Math.floor(r(0,4)):f]
 const z=blade(r,form,w,light)
 return tr('translate('+xy(x,y)+') rotate('+n(angle)+') scale('+xy(w/96,w*stretch/96)+') skewX('+n(r(-7.9,7.9))+')',z,opacity)
}
export const cluster=(r,notes)=>notes.map(v=>ivy(r,...v)).join('')
export function sample(){
 const r=seed(1775)
 let a=box(-1,-1,552,340,'080803')
 const tests=[[0,1,2,3,4],[3,4,5,6,7],[2,3,5,6,4]]
 tests.forEach((row,j)=>row.forEach((l,i)=>a+=ivy(r,57+i*106,61+j*105,98-33*(j===2),r(-32,32),l,(i+j)%4)))
 return a
}

function leaflet(r,x,y,w,angle,light,stretch,opacity){
 const [dark,c,f,h,g]=inks[light]
 const vertices=[[0,-51],[11,-37],[15,-20],[33,-24],[49,-18],[34,-1],[22,6],[31,22],[34,35],[15,31],[0,16],[-14,29],[-37,33],[-33,17],[-27,7],[-45,-5],[-47,-22],[-32,-19],[-14,-14],[-9,-37]]
 const d=poly(vertices.map(z=>jitter(r,z,6)))
 const a=ink(d,c,2.2,f)+p('M-1 0 L1 -45 L13 -18 L5 -2 L41 -15 L23 3 L11 3 L31 31 L10 16 L0 4 L-32 28 L-23 6 L-43 -16 L-13 -11Z',h,.28)+line('M0 2 L0 -37 M35 -10 L0 2 L-36 -13 M-28 25 L0 2 L23 24',g,2.4,.58)
 return tr('translate('+xy(x,y)+') rotate('+n(angle)+') scale('+xy(w/96,w*stretch/96)+')',a,opacity)
}
