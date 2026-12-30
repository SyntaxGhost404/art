// Profile construction. The measurements of the head were made on a
// 514-unit front elevation. Each station sets out its new position from
// left to right, and the rise above the eye line. The cheek turns away
// much faster at the far edge. The chin swings farther around than the ear.
import {mix,range} from './pens.mjs'

function section(rows) {
 return x=>{
  let k=1
  while (k+1<rows.length && x>rows[k][0]) k++
  const a=rows[k-1],b=rows[k],t=(x-a[0])/(b[0]-a[0])
  return [mix(a[1],b[1],t),mix(a[2],b[2],t)]
 }
}
const brow=section([
 [30,22,-8],[58,35,-13],[80,43,-19],[115,61,-26],
 [165,96,-34],[214,135,-40],[250,164,-43],[292,202,-44],
 [330,242,-43],[370,288,-39],[405,344,-27],[431,395,-6],[455,434,6]
])
const chin=section([
 [74,8,-24],[104,34,-31],[145,65,-37],[179,96,-40],
 [222,133,-41],[250,158,-42],[291,204,-40],[332,250,-37],
 [372,308,-28],[410,377,-17],[435,416,-4]
])
export function cheek(x,y) {
 const t=range((y-350)/187)
 const [u,v]=brow(x),[w,h]=chin(x)
 return [mix(u,w,t),y+mix(v,h,t)]
}

const crest=section([
 [20,14,-8],[34,21,-13],[55,29,-19],[75,38,-25],
 [130,70,-35],[205,129,-45],[272,185,-44],[337,251,-36],
 [378,304,-23],[404,342,-7],[423,377,13],[450,426,19],[476,461,23]
])
export function hair(x,y) {
 const [u,v]=crest(x),t=range((y-19)/167)
 return [mix(x-12,u,t),y+v*t]
}
const lips=section([
 [147,63,-46],[170,80,-49],[211,111,-49],[247,139,-50],
 [272,163,-50],[306,199,-48],[340,239,-45]
])
export function muzzle(x,y){
 const [u,v]=lips(x)
 const t=range((y-509)/98)
 return [u+t*17,y+v+t*5]
}
