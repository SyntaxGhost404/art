// Both paper grains below start as arrays of numbers. No photograph or scanned
// material is used. The noise is fixed across editions so the print is repeatable.
import {deflateSync,crc32} from 'node:zlib'
import {num,point as xy,rng,label,tr,path as p,ink,line as l,paths as pp,lines as ll,el,dot,lin,rad,rect,inPath,group,blur,def} from './studio.mjs'

function block(type,data){
 const x=Buffer.alloc(12+data.length)
 x.writeUInt32BE(data.length)
 x.write(type,4,'ascii')
 data.copy(x,8)
 x.writeUInt32BE(crc32(x.subarray(4,x.length-4)),x.length-4)
 return x
}
function paperStrip(width,height,sample) {
 const header=Buffer.alloc(13)
 header.writeUInt32BE(width,0)
 header.writeUInt32BE(height,4)
 header[8]=8 // 8-bit monochrome
 const data=Buffer.alloc((width+1)*height)
 for(let y=0;y<height;y++){
  const row=(width+1)*y
  for(let x=0;x<width;x++){
   let v=sample(x,y)
   data[row+1+x]=Math.max(0,Math.min(255,Math.round(v)))
  }
 }
 let png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),block('IHDR',header),block('IDAT',deflateSync(data,{level:9})),block('IEND',Buffer.alloc(0))])
 return 'data:image/png;base64,'+png.toString('base64')
}
function fleecy(r,w,h,dx,dy=dx){
 const W=Math.ceil(w/dx)+3,H=Math.ceil(h/dy)+3
 const field=Float32Array.from({length:W*H},()=>r(-1,1))
 return (x,y)=>{
  const u=x/dx,v=y/dy, i=Math.floor(u),j=Math.floor(v)
  let a=u-i,b=v-j
  a=a*a*(3-2*a)
  b=b*b*(3-2*b)
  const k=i+j*W
  return ((1-a)*field[k]+a*field[k+1])*(1-b)+((1-a)*field[k+W]+a*field[k+W+1])*b
 }
}
export function grain(){
 let r=rng(23350)
 const W=1344,H=1944
 const fields=[[3.9,4.6,17],[7,7,16],[11,17,14],[29,27,14],[48,54,18],[93,91,19],[169,146,14],[268,296,17],[1.5,8,8],[24,2,3.5]].map(([dx,dy,weight])=>[fleecy(r,W,H,dx,dy),weight])
 const map=paperStrip(W,H,(x,y)=>{
  let v=0
  for(let i=0;i<fields.length;i++)v+=fields[i][0](x,y)*fields[i][1]
  let n=(r()+r()+r()-1.5)
  return 77+v+n*49+(r()<.016?r(-104,97):0)
 })
 let a='<image id="paper-mottling" x="24" y="25" width="856" height="1234" preserveAspectRatio="none" opacity=".048" xlink:href="'+map+'"/>\n'
 let fine=paperStrip(768,768,()=>92+(r()+r()-.99)*160)
 const dust=def('fineGrain','<pattern id="fineGrain" patternUnits="userSpaceOnUse" width="213" height="213" patternTransform="translate(17.1 6.3)"><image x="0" y="0" width="213" height="213" preserveAspectRatio="none" xlink:href="'+fine+'"/></pattern>\n')
 a+=rect(23,24,858,1236,dust,.026)
 return a
}

function foxing(){
 const r=rng(74321)
 // Scattered pits in the ink. Offset, dry edges keep the spots from looking uniform.
 let a='',b='',c=''
 for(let i=0;i<725;i++){
  let x=r(29,875),y=r(27,1257),s=r(.25,.76)
  if(r()<.19)s*=r(1,3.7)
  let d=r(.6,1.4)
  let k=r()>.29?'101c17':'c2c5a5'
  let opacity=s>1.32?r(.038,.119):r(.07,.24)
  let shadow='M'+xy(x-s,y)+'q'+xy(s*.19,-s*1.14*d)+' '+xy(s*1.22,-s*.79*d)+'t'+xy(s*.74,s*.21*d)+'q'+xy(s*.43,s*.94*d)+' '+xy(-s*.9,s*1.41*d)+'l'+xy(-s*.89,-s*.22*d)+'Z'
  a+=p(shadow,k,opacity)
  if(s>1.32){
   a+=l('M'+xy(x-.85*s,y+.49*s)+'l'+xy(.87*s,.51*s)+' '+xy(.79*s,-.36*s),'a9b5af',s*.4,opacity*.54)
  }
 }
 let stains=[[595.6,106.4,2,.48],[52.6,239.8,2.31,.2],[655,34,4.3,.22],[395,198,3.4,.15],[307,309,2.4,.16],[596.3,344.5,1,.24],[740.2,396,2.2,.22],[523,479,2.2,.22],[611.5,485.2,1.6,.15],[762,468.4,1.7,.24],[755,510,2.4,.22],[35,382,3.9,.37],[47.6,403.8,2.3,.32],[38.2,391.4,2,.22],[43,336.7,2.9,.19],[36,332,2.1,.27],[135.6,691.1,1.2,.12],[650.2,722.6,1.8,.29],[654.5,733,2.1,.2],[91,748.4,1.7,.18],[64,919.4,2.9,.18],[866.3,821.9,2.4,.22],[476.6,933.1,1.9,.28],[662.5,923.3,1.2,.3],[713,1087,3,.26],[268.6,1097.4,2.2,.21],[255.4,1096.3,2.7,.23],[335.1,1087,1.7,.24],[561,1057,2.4,.29],[507,1152,2.4,.16],[604,1185.2,2.2,.26],[320.7,1196,1.2,.19],[547.9,1204.7,1.5,.22],[719.1,1204,1.1,.27],[80.1,1187.3,1.6,.21],[703.4,866.8,1.2,.18]]
 for(const [x,y,s,op] of stains){
  b+=el(x,y,s,s*r(.48,.98),'0b1613',op*.61)
  b+=el(x-r(.05,.37)*s,y-.25*s,.67*s,.48*s,'07110e',op*.78)
  b+=el(x+.31*s,y+s*.72,.88*s,.34*s,'b4b5a2',op*.59)
  for(let j=0;j<7;j++){
   let u=x+r(-1.4,1.4)*s,v=y+r(-1.4,1.4)*s
   c+=dot(u,v,r(.12,.49)*s,j%4?'08130e':'aac6b4',op*r(.22,.87))
  }
 }
 let d=''
 for(let i=0;i<410;i++){
  let x=r(32,874),y=r(31,1249),len=r(1,8),angle=r(0,Math.PI),j=r(-.46,.46)
  d+=l('M'+xy(x,y)+'q'+xy(.5*len*Math.cos(angle)+j,.5*len*Math.sin(angle)+j)+' '+xy(len*Math.cos(angle),len*Math.sin(angle)),r()<.58?'0d1511':'e3d9b7',r(.14,.51),r(.03,.12))
 }
 return label('Foxing',blur(.51,a,.84,1)+blur(1.06,b,.73,1)+blur(.46,c,.82,1)+d)
}
function creases(){
 let d='M711.8 15.4 L741 43.5 L748.1 52 L770.6 75.7 L785.9 94.3 L806.9 116.1 L809.8 121.9 L823.7 135.4 L829.2 139.8 L837.9 150.1 L858.6 171.7 L880.2 197.1'
 let a=blur(3.44,l(d,'16201b',5.2,.39))
 a+=blur(1.04,pp([
 [lin('foldShade',721,28,871,186,'0c1410:0.67 0b1513:0.51 17221e:0.42 0d1917:0.17'),'M715.1 18.4L746.6 51.3L766.3 69.4L789 96 L806.6 114.4 L809.6 120.1 L835.8 145.1 L865.5 176.8 L881.9 194.6 L885 199.6 L872.3 187.7 L852.6 165 L836.9 149.9 L824.4 137.8 L807.6 121.5 L802 114 L782.5 93.6 L755.9 65.9 L730.4 39.2 L715.2 27.4Z'],
 ['677365','M712.2 20.6 L734.7 41.3 L757.4 66.1 L776.9 86.2 L802.7 114.9 L828.9 143.8 L811.6 126.6 L791.3 105.8 L761 72.5 L733.6 44.4Z',.21],
 ['74897f','M799.5 111.8 L810 125.7 L824 139.9 L837.9 151.6 L862.6 177.7 L880.9 199.6 L870.4 190 L850.1 168.1 L832 150.3 L817.7 139.2Z',.15]
 ]))
 a+=blur(.54,ll([
 ['141e18',.8,'M721.3 27.1 L739.4 44.9 L754.1 60.8 L770 76.8 L780 88.3 M805 115L811.2 125.6 L839.6 152.4 L850.7 164.2',.37],
 ['a5ab96',.54,'M724.1 32.9 L738.4 48.3 L751.2 60.8 M760.7 71.6L777.1 89.4 M792 104.7L810.8 126 M822.7 136.3L839.7 153.7 L867.1 182.8',.17]
 ]))
 a+=blur(1.6,ll([
 ['0d1814',1.9,'M880 40.4 Q847 36.1 835.1 30.8 L830.1 25.2 M874.3 187L875.8 676 M871.2 27L872.5 63.2',.43],
 ['afb49a',1.1,'M819.4 22.7 L855.6 36.5 L878.5 37.4 M869.9 58.2L871 126.5 M870.7 137.6 L871.8 164 M874.9 294.5 L875.6 551 M875.6 576 L874.2 652.4',.16],
 ['071512',1.8,'M33.1 29.5 Q27.9 49.7 28.7 138.4 M25.3 1235.9L42.2 1257.4 M853.7 1255.5L874.3 1249.9 L876.9 1238.9',.3]
 ]),1,2)
 return label('Corner fold',a)
}
export function wear(){
 let a=blur(2.5,pp([
 ['1e2621','M27 327.7L39.2 329.9L48.2 336.8L55.8 353.2L44 351L37 342.5L32 348L34.1 359L30 356.6Z',.32],
 ['111917','M30 376L37 379.4L46.2 397.2L40.2 396.2L42.6 408.3L35.9 403L33.6 395.1Z',.27],
 ['182421','M742.7 506L759.1 501.9L763.7 511.7L749.3 516.6L757 508.9Z',.24],
 ['15201b','M644.7 718.3L660.4 729L677.8 742.6L655.8 733L646.2 731.8Z',.24],
 ['11241c','M701.4 1089.3L710.5 1081.8L719.6 1093.8L711.8 1091.1L716.3 1097Z',.19],
 ['9da893','M77.5 1063.3L92.3 1049L83.2 1054.3L95.3 1044.8L99.9 1047.9L83 1064.6Z',.1],
 ['9ab8a5','M740.1 514.7L752.5 514.2L751.3 507L759.1 513.2L748.1 523Z',.13],
 ['284138','M803.6 763.3L842.9 741.9L810 764.6L796.1 763.9Z',.26]
 ]),1,2)
 a+=blur(.92,ll([
 ['16201c',1.3,'M31.9 361.1L39.7 355.7L42.6 349.7 M45.7 329.9 L51 332 M30.8 396.4L39.2 390L42.1 393.8 M630.2 714.1 L645.1 723.8 M767.7 503.5L762.9 499L754.1 498.7',.28],
 ['a3b4a3',1.4,'M744.4 518.3L751.7 514L756.6 514L754.1 509.5 M679.4 686L691 676.8 M634.2 909.1L656.6 898.1 M757.7 794.4L784 780.4 M801.3 775.2L839.9 746.3 M51 377.9L61.4 387.1 M854.6 657.2L867.8 640.6',.088]
 ]),1,2)
 a+=foxing()+creases()
 return a
}
