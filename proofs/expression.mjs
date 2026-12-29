import fs from 'node:fs'
let s=fs.readFileSync('proofs/beforeSmile.mjs','utf8')
s=s.replace('function eyes()', 'function eyes(smile)')
s=s.replace(" a+=pp([\n [lin('browLight'", " let lids=a\n a=pp([\n [lin('browLight'")
s=s.replace("return label('Expression and eyes',a)",`return label('Expression and eyes',lids+tr(smile?'translate(1.5 -8) rotate(-.75 160 192)':'translate(0 -.85)',a))`)
s=s.replace('let features=eyes()','let features=eyes(smile)')
s=s.replace("let [u,v,j]","let [u,v,j]")
s=s.replace("let left=", "let left=")
s=s.replace("let x=i?212:107, y=i?211.7:211", "let x=i?212:107, y=i?211.8:211.3")
s=s.replace("let b=dot(x,y,11.2", "let b=dot(x,y,10.7")
s=s.replace("b+=dot(x-.4,y-.2,6.9", "b+=dot(x-.4,y-.2,6.45")
s=s.replace("smile?.743:.874", "smile?.755:.867")
s=s.replace("M149 177 L158 189", "M149 177 L158 189")
s=s.replace("let c=ink(jaw", "let c=ink(jaw")
s=s.replace("function planes(){", "function planes(smile){")
s=s.replace("return label('Lamp planes',c+",`if(smile){
  a+=pp([
   ['cc8453','M126 175 L154 168 L166 177 L167 194 L150 205 L138 198Z',.65],
   ['a96737','M157 180 L171 177 L187 173 L180 197 L169 207 L161 195Z',.39],
   [rad('cheekLit',89,239,41,31,'ffcc8f f7bc81:0.71 f5a668:0'),'M55 230 Q82 205 111 219 L133 246 L105 275 L72 280Z',.95],
   ['ed9b61','M58 238L76 233L98 234L118 237L116 243L100 255L78 268L72 268Z',.51],
   ['f1be7d','M71 249L82 235L111 232L126 237L103 248Z',.57],
   ['ffc68b','M68 239 L85 229 L111 230 L121 237 L104 241 L75 247Z',.64],
   ['5c3320','M195 240 L211 230 L246 226 L258 234 L245 258 L220 261Z',.75],
   ['814931','M199 239 L220 230 L244 228 L251 239 L219 249 L212 248Z',.63],
   ['462318','M195 246 L220 260 L249 254 L230 275 L227 287 L206 263Z',.65],
   ['e9ac70','M94 302 L84 271 L89 263 L99 264 L107 256 L98 284Z',.74]
  ])
 }
 return label('Lamp planes',c+`)
s=s.replace("ears()+planes()+features+mouth(smile)+beard(smile)+nose()+hair()",`ears()+planes(smile)+features+mouth(smile)+beard(smile)+tr(smile?'translate(-3.8 -1.5) scale(1.024 1.006)':'translate(-1.7 0) scale(1.009 1)',nose())+hair()`)
s=s.replace("return tr('translate(440.2 504.0) rotate(1.7) scale(.222 .225) translate(-160 -212)',portrait(smile))",`return tr('translate(440.2 504.0) rotate('+(smile?4.5:1.7)+') scale(.225 .225) translate(-160 -212)',portrait(smile))`)
s=s.replace("['894123','M128 246 Q110 262 97 284 L106 261Z',.61]","['894123','M127 245 Q107 256 97 284 L106 268Z',.56]")
s=s.replace("['663120','M115 251 Q99 266 91 290 L95 271Z',.54]", "['663120','M115 251 Q99 266 91 290 L95 277Z',.46]")
s=s.replace("['803e28','M69 214 L83 219 L78 220Z',.61]", "['803e28','M69 214 L83 219 L78 220Z',.61],['833d25','M65 219 L82 220 L87 223Z',.64],['9c512f','M73 218L98 228L111 227L99 230L87 227Z',.64],['301c15','M232 222L250 219L241 222L254 222L230 226Z',.64]")
s=s.replace("M111 226 L126 223 L134 219 L136 220 L128 224Z", "M111 226 L126 223 L134 219 L136 220 L128 224Z")
s=s.replace("M99 296 Q126 297 159 303 L224 294 L213 308 Q188 332 156 330 Q120 329 99 296","M98 293 Q126 295 159 303 L224 291 L213 309 Q186 333 156 330 Q120 329 98 293")
s=s.replace("M105 295 Q144 300 154 302 Q199 299 217 294 L212 300 Q205 311 180 316 Q146 322 120 310 Q111 306 105 295","M103 292 Q137 297 154 302 Q197 298 218 292 L212 300 Q204 311 180 316 Q146 322 120 310 Q111 306 103 292")
s=s.replace("L213 312 L215 297 L210 296 L187 298 L165 302 L146 302 L118 297 L107 296 L109 311", "L213 312 L216 293 L207 292 L183 297 L165 301 L146 301 L117 295 L105 293 L108 311")
s=s.replace("M102 282 L224 282 L212 302 Q162 310 103 302Z","M102 282 L224 282 L212 300 Q164 309 103 301Z")
s=s.replace("M124 317 L143 323 L153 323 L158 326 L141 325Z","M122 315 L143 322 L153 322 L164 325 L141 325Z")
s=s.replace("b+=p('M102 282",`b+=pp([['e0b58a','M115 306L148 313L169 312L209 305L194 311L168 316L146 316L129 313Z',.21],['ffdfab','M148 306 L152 306 L155 313 L147 312Z',.38]])
  b+=p('M102 282`)
fs.writeFileSync('drawing/portrait.mjs',s)
