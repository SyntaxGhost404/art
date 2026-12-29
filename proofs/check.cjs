const sharp=require('sharp')
const path='proofs/main-x6.png'
async function check(){
const data=await sharp(path).metadata()
console.log(data)
const img=await sharp(path).removeAlpha().raw().toBuffer()
const base=()=>sharp(img,{raw:{width:data.width,height:data.height,channels:3}})
for(let [name,x,y,w,h] of [['head',325,432,198,166],['foot',344,1063,228,39],['address',292,1187,330,33],['bnword',399,278,124,67],['shade',104,455,198,140],['seat',319,738,225,172]])await base().extract({left:6*x,top:6*y,width:w*6,height:h*6}).png().toFile('proofs/'+name+'-6.png')
await base().resize(901,1280).png().toFile('proofs/prepress.png')
}
check()
