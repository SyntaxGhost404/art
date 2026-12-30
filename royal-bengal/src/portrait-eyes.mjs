import {group,plane,tr,p,pp,line,ll,label,ink,el,dot,clip,lin,rad,box,edge,nib,xy,pick,seed} from './pens.mjs'

// Keep the socket broad. The lit side is a little more open and the
// other eye sits slightly higher as the face turns.
const nearEye={x:126.2,y:214.15,u:125,v:212,w:.89,h:.82}
const farEye={x:228.9,y:212.32,u:230,v:211,w:.921,h:.82}
const place=({x,y,u,v,w,h},s)=>tr('translate('+xy(x,y)+') scale('+w+' '+h+') translate('+xy(-u,-v)+')',s)
const socketsPen=plane((a,b)=>{
 const {x,y,u,v,w,h}=a<180?nearEye:farEye
 return [x+(a-u)*w,y+(b-v)*h]
})

// Both eyes look back along the barrel. The lid on the far side catches
// just enough cool sky light to separate it from the side of the nose.
function eye(near){
 const key=near?'eye-near':'eye-far'
 const cut=near?'M92 215 Q112 198 144 209 L157 216 Q141 223 119 222 Q104 222 92 215Z':
  'M204 215 C218 201 244 197 257 211 Q244 220 224 220 L206 217Z'
 const x=near?116.68:219.25,y=near?208.5:208.48,R=near?11.48:10.95
 const random=seed(near?52207:22875)
 let c=p(cut,lin(key+'-white',x-23,y,x+37,y+4,near?'856152 bdd1d2 dfedef 9eb8c2 926259':'4c2215 667576 9ab9c2 90a1aa dec3b8'))
 c+=pp(near?[
 ['e0f0ef','M126 215 L139 211 L150 215 L140 219 L126 220Z',.57],
 ['ce725a','M149 212 L160 217 L152 220 L144 219Z',.82],
 ['93a3aa','M104 212 L110 217 L112 222 L99 219Z',.63]
 ]:[
 ['d8e7ea','M232 211 L246 206 L252 212 L245 214 L233 216Z',.65],
 ['d67b5c','M204 216 L208 211 L215 216 L208 220Z',.66]
 ])
 c+=el(x,y,R,R*1.06,'040605')
 c+=el(x,y,R*.93,R*.99,rad(key,x-2,y+4,R,R,'87532d 512910 351b0c 130c08 010306'))
 for(let i=0;i<102;i++){
  const a=i/102*2*Math.PI,b=Math.cos(a),d=Math.sin(a)
  const u=R*random(.61,.78),v=R*random(.8,.91)
  c+=line('M'+xy(x+u*b,y+u*d)+'L'+xy(x+v*b,y+v*d),pick(random,['1d120b','e3b484','0b0a07','d28d50','613418']),random(.14,.42),random(.11,.46))
 }
 c+=el(x-.32,y-.14,R*.701,R*.745,'010203')
 c+=box(x-40,y-20,102,38,lin(key+'-shade',x,y-8,x+1,y+8,'191017:0.89 0e1113:0.34 0c0d12:0.09 24242c:0'))
 c+=el(x-1.9,y-2,5.3,2.2,'94aecc',.2)
 c+=dot(x-2.42,y+(near?1.13:1.23),near?2.11:1.96,near?'ffffff':'ecf7ff')
 c+=dot(x+1.45,y+(near?.36:.47),.91,'ffffff',.92)
 c+=line('M'+xy(x+4.85,y+6.32)+'l-2.67 1.17',near?'efaf77':'d28f60',.74,.71)
 c+=p(near?'M132 221 L144 217 L141 220Z':'M234 217 L246 214 L242 216Z','edf7ff',.91)
 return ink(cut,'351207',1.53,'180a06')+clip(cut,c,key+'-lid')
}

export function gaze(){
 let a=pp([
 [rad('near-orbit',132,206,59,35,'3c1913 72331e a34627:0.81 c86c42:0'),'M65 193 L145 169 L168 201 L165 245 L75 240Z'],
 ['b4603f','M76 207 Q94 179 132 187 L152 191 L157 190 L165 197 L174 201 L168 220 L159 229 L152 219 L130 214 L106 214 L88 212Z'],
 ['6d2c17','M93 201 L117 191 L161 195 L169 205 L156 219 L142 215 L130 210 L106 211Z'],
 ['431d14','M105 204 L125 196 L153 199 L162 211 L155 219 L146 210 L125 206Z'],
 ['bc6845','M75 208 L92 194 L116 193 L135 201 L114 201 L103 207 L89 217 L77 219 L85 214Z'],
 ['e2956a','M76 205 Q91 194 119 196 L109 199 L97 201 L86 211 L79 212Z'],
 ['f6ba90','M77 201 L95 194 L106 196 L95 197 L84 202Z'],
 ['542717','M93 214 Q112 190 150 207 L160 216 L146 211 L119 207 L105 211Z'],
 ['a95838','M90 212 Q111 194 144 206 L122 204 L108 206Z'],
 ['e38c62','M103 206 L117 201 L131 203 L123 205Z'],
 // The lower lid has a broad crescent on the lit side.
 ['a14e35','M88 216 L115 217 L154 212 L164 218 L158 226 L161 224 Q150 240 117 236 L101 231Z'],
 ['793521','M96 216 L121 219 L154 213 L161 219 Q144 232 118 229 L101 225Z'],
 ['b8593d','M101 221 L121 223 L145 218 L158 215 L154 222 L146 226 L150 226 L137 232 L117 231 L112 227Z'],
 ['d97a55','M95 218 L115 225 L139 223 L151 219 L141 227 L123 229 L105 226Z'],
 ['f6ab82','M89 219 L107 228 L112 235 L103 231 L98 226Z M123 234 L139 232 L151 227 L146 232 L125 237Z'],
 ['fcd0ad','M94 220 L108 226 L106 229 L100 226Z'],
 ['8b4029','M111 230 Q133 239 154 225 L145 233 L130 235Z',.8],
 // Keep the reflected cheek light just below the far lower lid.
 ['55241a','M190 208 L203 189 L240 183 L265 181 L266 197 L259 205 L265 214 L244 222 L212 222Z'],
 ['2e150b','M195 209 L205 195 L242 187 L262 190 L261 197 L252 199 L261 211 L240 214 L212 220Z'],
 ['7e3a27','M206 199 Q231 187 254 194 L261 202 L254 201 L242 198 L224 201 L206 207Z'],
 ['b1593b','M216 198 Q237 187 257 197 L244 196 L236 194 L233 196Z'],
 ['30150e','M201 214 Q217 193 244 198 L257 207 L253 210 L223 206 L204 218Z'],
 ['79341e','M212 207 Q235 193 252 204 L234 201 L228 204Z'],
 ['ad6748','M224 202 L238 198 L246 202 L234 201Z'],
 ['5b2c1c','M199 216 L213 208 L242 211 L261 208 L264 214 L254 219 L256 223 L231 232 L205 227Z'],
 ['843c28','M207 217 L237 216 L258 210 L249 221 L240 222 L231 228 L214 225Z'],
 ['b16349','M216 218 L236 218 L253 213 L244 221 L229 223Z'],
 ['eaa079','M245 218 L258 211 L261 215 L256 220 L244 224Z'],
 ['ffdfbc','M254 213 L259 212 L254 219 L248 220Z']
 ])
 const irises=place(nearEye,eye(true))+place(farEye,eye(false))
 let lids=pp([
 ['050503','M87 215 Q108 197 135 204 Q153 208 159 217 L154 216 C136 204 111 204 96 216 L93 215 L90 217Z'],
 ['180905','M91 215 Q108 203 119 205 L108 208 L96 217Z M151 214 L158 214 L159 219 L154 216Z'],
 ['482215','M93 215 Q117 230 157 215 L155 218 Q123 230 101 221Z'],
 ['1b0e07','M101 219 L112 222 Q132 224 150 218 L147 221 L125 224 L111 223Z'],
 ['080705','M201 216 C211 202 237 193 256 207 L261 211 L255 212 Q242 200 218 208 L206 216Z'],
 ['27100a','M205 216 Q236 224 258 210 L260 211 L251 217 L237 220 L217 220Z'],
 ['e28d6b','M151 216 L156 215 L159 217 L154 219Z M204 215 L209 212 L213 218 L207 217Z'],
 ['ffe3c5','M95 219 L106 223 L110 228 L101 224Z M204 218 L216 221 L219 225 L209 222Z M236 220 L250 217 L243 221 L234 222Z'],
 ['fff5e2','M96 220 L104 223 L106 225Z M114 224 L126 224 L120 226Z M209 220 L215 221 L216 223Z M226 221 L231 221 L229 222Z']
 ])
 lids+=ll([
 ['512619',1.07,'M90 209 Q107 193 136 201 M145 204 L154 210 M204 209 Q223 194 242 198 M249 201 L255 205',.8],
 ['ffe3c3',1.05,'M105 224 L110 226 M119 225 L129 225 M137 223 L146 221 M216 222 L225 222 M241 221 L250 217',.86],
 ['240f08',.63,'M92 213 L88 211 M90 214 L87 211 M256 209 L258 206 M258 211 L262 208',.88],
 ['9e4c33',1.27,'M101 229 Q126 244 149 232 M252 221 Q240 230 226 229',.64]
 ])
 return label('gaze','Looking along the barrel',a+irises+socketsPen.draw(lids))
}

export function brows(){
 const r=seed(33055)
 let a=pp([
 // Pinch at the bridge, with the outer ends lifting as the
 // inner ends bear down on the lids.
 ['87351f','M78 195 Q103 178 129 187 L143 187 L150 190 L157 188 L164 191 L166 198 L163 206 L157 208 L145 202 L116 193 L104 196 L95 191Z'],
 ['30140b','M78 196 Q91 184 114 184 L129 187 L126 185 L143 189 L153 190 L161 189 Q168 197 163 202 L155 204 L137 200 L140 203 L120 196 L113 197 L91 191Z'],
 ['060504','M85 192 L102 185 L128 188 L125 185 L143 191 L160 191 L164 197 L161 202 L145 201 L147 203 L133 198 L125 198 L113 194 L106 195 L109 193 L94 190Z'],
 ['5d291b','M190 197 L203 190 L213 185 L216 188 L240 181 L246 183 L255 179 L261 183 L254 192 L235 196 L213 196 L202 205 L195 204Z'],
 ['1a0d08','M191 197 L203 193 L211 188 L210 191 L224 184 L225 186 L239 183 L246 185 L259 181 Q257 188 246 193 L235 192 L239 194 L222 194 L203 201 L196 202Z'],
 ['050404','M195 197 L206 193 L210 194 L230 184 L232 187 L242 185 L245 187 L256 184 L251 189 L241 191 L234 189 L222 193 L217 192 L207 198 L208 196 L197 201Z']
 ])
 for(const near of [true,false]){
  const guide=near?[164,200,135,197,100,178,79,196]:[194,200,220,187,248,189,258,183]
  const tones=near?['090604','100b09','030504','362118','422619','1b0904']:['050606','181308','110b08','251309','080604','180f08']
  const marks=tones.map(()=>'')
  for(let i=0;i<288;i++){
   const t=r()**.96, h=(r()+r()-1)*(3.4+4.6*Math.sin(3.55*t))*(1-.55*t)
   const [x,y]=edge(guide,t,h),l=r(3.4,8.6)
   const dx=l*(near?-1:1)*(.16+.97*Math.sin(2.58*t)+r(-.29,.31))
   const dy=l*(-.9+(near?1.62:.48)*t+r(-.36,.21))
   const j=Math.floor(r(0,marks.length))
   marks[j]+=nib([x,y,x+.2*dx,y+.7*dy-.42,x+.71*dx,y+.88*dy-1.31,x+dx,y+dy],r(.3,.94),r(.21,.85))
  }
  a+=marks.map((d,i)=>p(d,tones[i],near?.72:.79)).join('')
 }
 return label('feluda-brows','Concentrated gaze',group(a,.938))
}
