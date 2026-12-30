import {n,xy,pt,mix,range,seed,pick,poly,p,pp,line,ll,ink,el,dot,group,tr,label,layer,clip,lin,rad,box,nib,quill,ribbon,point,edge,tint,radian} from './pens.mjs'
// Split a single cubic brush sweep into tufts, broken calligraphic marks
// and hairs. Each guide specifies the direction and the spread at each end.
export function comb(r,v,h0,h1,count,inks,thick=1,opacity=1,swing=0.32){
 const byInk=inks.map(()=>'')
 for(let i=0;i<count;i++){
  const index=Math.floor(r(0,inks.length)),length=r(.15,.56)+(r()<.15?.38:0)
  const t=r(-.05,1.08-length),o=r(-1,1),bend=r(-swing,swing)
  let hs=(h0+h1)*.5
  const f=(k,l)=>edge(v,t+length*k,(o+bend*(k-.5)+l)*mix(h0,h1,t+length*k))
  const a=f(0,0),b=f(.31,r(-.1,.1)),c=f(.69,r(-.08,.08)),d=f(1,0)
  const width=r(.31,1.72)*thick*(r()<.09?2.2:1)
  byInk[index]+=nib([...a,...b,...c,...d],width*r(.4,1.25),width*r(.4,1.3))
 }
 return byInk.map((d,i)=>d?p(d,inks[i],opacity):'').join('')
}
export function sweeps(guides){
 return guides.map(([col,width,v,alpha=1,end=width])=>quill(v,width,col,alpha,end)).join('')
}
export function flocks(r,guides,inks,count,thick=1,opacity=1,swing=.32){
 return guides.map(([v,h0,h1,wt=1])=>comb(r,v,h0,h1,Math.ceil(wt*count),inks,thick,opacity,swing)).join('')
}
