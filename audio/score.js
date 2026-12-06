// Hook: D–A–C–A / G–F–E–D. Times in seconds, four beats per bar.
import {start} from '../src/beat/timeline.js'
import {impact} from '../src/beat/gestures3b.js'
import {SR} from './voices.js'
export const themes=[
 [[0,62,.32],[.375,69,.104],[.5,72,.32],[.875,69,.26],[1.25,67,.19],[1.5,65,.39]],
 [[0,65,.19],[.25,67,.16],[.5,69,.56],[1.125,72,.095],[1.25,74,.3],[1.625,72,.26]],
 [[0,69,.34],[.375,67,.1],[.5,65,.39],[1,64,.19],[1.25,60,.15],[1.5,62,.41]],
 [[0,62,.56],[.75,69,.21],[1,72,.55],[1.625,69,.3]],
 [[0,67,.68],[.75,65,.2],[1,64,.38],[1.5,62,.47]],
 [[0,69,.24],[.375,72,.1],[.5,74,.37],[1,76,.2],[1.25,74,.22],[1.5,69,.41]],
 [[0,62,.19],[.25,65,.17],[.5,69,.18],[.75,72,.19],[1,69,.34],[1.375,67,.1],[1.5,65,.21],[1.75,64,.19]],
 [[0,69,.49],[.625,67,.11],[.75,65,.19],[1,60,.5],[1.625,62,.3]],
 [[0,62,.42],[.5,69,.21],[.75,72,.21],[1,69,.39],[1.5,67,.2],[1.75,65,.17]],
 [[0,70,.31],[.375,69,.11],[.5,65,.32],[1,67,.15],[1.25,69,.16],[1.5,64,.38]],
 [[0,74,.54],[.625,72,.12],[.75,69,.38],[1.25,67,.2],[1.5,65,.36]],
 [[0,65,.35],[.375,64,.11],[.5,62,1.24]]
]
export const palette=['序章 · 低音弦乐','手鼓与吟唱','竖琴','编钟','琵琶','古琴','笛与锣鼓','陶笛与木鼓','西塔琴与塔布拉鼓','箫','甘美兰','三味线','弦乐群','滑音弦乐','钢琴与管风琴','正弦波与电子管','四声道芯片','合成铃声','商场磁带','流行节拍','钢琴与合成器','合奏与车铃']
const dry=new Set(['square','pulse','triangle','chipNoise','coin','hum','scope','sine','shutter','switch','chain','key','hat','kick','rain','paper'])
export function score(){
 const all=[]
 let scene=0,b=0,limit=5
 const set=i=>{scene=i;b=i===0?0:start(i-1);limit=i===0?5:i===21?12:6}
 function add(at,voice,n,d,g,pan=0,wet=null,tag='',opts={}){
  const tail=[15,16,17,21].includes(scene)?0:.12
  d=Math.min(d,limit-at+tail)
  if(d<.008)throw Error('Invalid note '+[scene,at,voice,d])
  all.push({scene,at:Math.round((at+b)*SR)/SR,voice,n,d:Math.round(d*10000)/10000,g,pan,wet:wet??(dry.has(voice)?0:.21),tag,...opts})
 }
 function phrase(voice,seq,level,shift=0,pan=0,sustain=.02,wet=null,decor=null){
  seq.forEach((id,i)=>{
   if(id==null)return
   const bar=typeof id==='number'?themes[id]:id
   bar.forEach(([u,n,len],j)=>{
    const p={t:2*i+u,n:n+shift,d:len+sustain,g:level*(j===0?1:j%3===1?.78:.89),pan,wet,opts:{}}
    decor?.(p,j,i)
    if(p.d>.008)add(p.t,voice,p.n,p.d,p.g,p.pan,p.wet,j===0&&i===0?'theme':'',p.opts)
   })
  })
 }
 function chord(at,v,ns,d,vol,spread=.36,delay=0,wet=.18){
  ns.forEach((n,i)=>add(at+i*delay,v,n,d-i*delay,vol*(1-.075*i),spread*(2*i/Math.max(1,ns.length-1)-1),wet))
 }
 function figure(v,ns,t,dt,d,g,pan,wet=.2){
  ns.forEach((n,j)=>{if(n!==null)add(t+j*dt,v,n,d,g*(j%2?.76:1),pan+.044*(j%3-1),wet)})
 }
 function beats(v,arr,n,d,g,pan=0,wet=.1){
  arr.forEach((x,j)=>{let [t,w=1,delta=0]=Array.isArray(x)?x:[x]
   add(t,v,n+delta,d,g*w,pan+(j%2?.04:-.04),wet,'',{variant:j%2})})
 }
 const bass=(v,ns,d,g,pan=0)=>figure(v,ns,0,.5,d,g,pan,.12)
 const stroke=(u,g=.014,side=.12)=>add(u,'chain',87,.082,g,side,0)
 const bell=(t,g=.061,d=.81,pan=.14,tag='bell')=>add(t,'bell',86,d,g,pan,.135,tag)
 set(0)
 chord(0,'cello',[38,45,50],1.68,.045,.5,.009,.31)
 add(.04,'paper',45,.51,.015,-.4,0);add(.21,'strings',57,1.03,.034,.28,.39)
 add(1,'pizz',38,.85,.125,0,.31,'subtitle')
 chord(1,'cello',[38,50,53],1.37,.052,.4,0,.28)
 add(1.036,'gong',55,1.3,.023,-.32,.41)
 for(let [t,n,d] of [[1,50,.68],[1.75,57,.23],[2,60,.67],[2.75,57,.22],[3,55,.48],[3.5,53,.41],[4,52,.42],[4.5,50,.47]])add(t,'cello',n,d,.068,-.09,.21)
 chord(2.01,'strings',[53,57,60],.88,.026,.42,.012,.37)
 chord(3,'strings',[43,55,58],.93,.027,.46,.011,.39)
 chord(4,'strings',[45,52,61],.98,.032,.48,.009,.37)
 add(2.43,'paper',48,.48,.018,.4,0)
 for(let j=0;j<5;j++)stroke(2.5+j*.5,.013)
 bell(4.52,.037,.56,.2,'departure')
 set(1)
 phrase('choir',[3,4,8],.094,-12,-.1,.052,.37)
 chord(0,'choir',[38,45],2.04,.038,.44,.036,.39)
 chord(2,'choir',[41,48],1.95,.034,.38,.054,.32)
 chord(4,'choir',[38,45],1.8,.032,.5,.01,.32)
 beats('frame',[0,[.75,.62,7],1,[1.375,.34,5],[1.75,.68,10],2,[2.5,.64,7],3,[3.75,.6,7],4,4.75,5,[5.5,.59,7],[5.75,.72,3]],42,.54,.102,-.12,.22)
 beats('shaker',[.25,.625,1.25,1.625,2.25,2.625,3.25,3.625,4.25,4.625,5.25,5.625],80,.17,.017,.39,.13)
 beats('rim',[.5,1.5,2.5,[2.86,.5],3.5,4.5,[5.5,.78,4]],65,.2,.042,.29,.19)
 add(2.14,'wood',74,.18,.036,.42,.12,'herd')
 set(2)
 phrase('harp',[0,1,2],.118,0,.08,.57,.33)
 ;[[38,45,53,57,60,57,53,45],[34,41,50,53,57,53,50,41],[36,43,52,55,45,52,50,45]].forEach((a,i)=>figure('harp',a,2*i,.25,.79,.061,-.32,.28))
 figure('harp',[53,57,62,65,69,74],2.32,.056,.81,.039,.47,.32)
 add(2.6,'wood',72,.14,.043,.34,.08,'pose')
 figure('harp',[81,77,74,69,65],5.56,.081,.37,.037,.29,.31)
 set(3)
 phrase('bronze',[3,10,4],.075,-12,.09,.69,.41,(p,j,i)=>{p.pan=-.33+.13*((i+j)%6)})
 bass('bronze',[38,null,45,null,41,null,48,null,36,null,38,null],1.29,.057,-.27)
 beats('frame',[0,1.5,2,3.5,4,5.5],39,.49,.069,.19,.3)
 for(let t=0;t<5.9;t+=.5){add(t+.095,'wood',63,.166,.023,.35,.18);add(t+.245,'rim',66,.115,.015,-.25,.13)}
 add(2,'gong',49,1.42,.034,.12,.39,'procession')
 set(4)
 phrase('pipa',[6,5,7],.097,0,-.03,.22,.22)
 for(let t of [0,2,4]){
  figure('pipa',[t===2?46:50,57,62,57,53,57,60,57],t,.25,.31,.046,-.4,.15)
  figure('pipa',[62,65,69,74],t+.94,.022,.17,.028,.34)
 }
 for(let j=0;j<8;j++)add(2.53+j*.078,'pipa',74,.19,.044-j*.002,.33,.27,j===0?'ribbon':'',{variant:j%2})
 add(3.38,'paper',67,.49,.013,.48,0)
 set(5)
 phrase('qin',[3,[[0,67,.71],[.94,65,.44],[1.57,64,.41]],11],.108,-12,-.13,1.04,.43,(p,j,i)=>p.opts.variant=+(j===1&&i!==2))
 for(let [t,n] of [[0,38],[1.5,45],[2.5,43],[4,41],[4.49,38]])add(t,'qin',n,1.31,.057,.21,.38)
 add(.1,'rain',54,5.65,.008,.57,.14)
 add(2.54,'xiao',69,1.07,.026,.44,.61,'find')
 add(3.25,'qin',81,.92,.033,.33,.41)
 set(6)
 phrase('dizi',[0,5,2],.078,0,.06,.049,.24,(p,j,i)=>{if(j===0&&i===1)p.opts.bend=-2})
 for(let i=0;i<3;i++){
  figure('pipa',[[50,57,65,57],[46,53,62,53],[48,55,52,50]][i],i*2,.5,.37,.058,-.34)
  beats('frame',[i*2,i*2+1,[i*2+1.75,.54,7]],43,.36,.069,0,.14)
  beats('rim',[i*2+.5,[i*2+1.5,.75,2]],71,.15,.03,.4,.2)
 }
 add(2,'gong',58,1.2,.04,.32,.35,'bridge');add(4.5,'gong',65,.88,.022,-.23,.34)
 set(7)
 phrase('ocarina',[8,1,7],.083,0,-.05,.03,.29,(p,j,i)=>{if(j===1)p.opts.bend=-1})
 for(let j=0;j<6;j++){
  add(j,'wood',j%2?59:54,.34,.08,-.38,.23,'count')
  add(j+.365,'wood',69,.16,.04,.44,.18)
  add(j+.75,'wood',65,.23,.047,.26,.26)
  add(j+.5,'frame',j%2?45:38,.39,.059,-.12,.21)
 }
 add(.025,'ocarina',50,1.82,.021,.44,.43)
 add(3.07,'ocarina',57,1.58,.026,-.36,.39)
 set(8)
 phrase('sitar',[0,10,9],.089,0,.06,.47,.34)
 for(let t of [0,2,4]){
  figure('sitar',[38,45,50,57],t,.5,.95,.041,-.42,.37)
  beats('bayan',[t,[t+.75,.61],[t+1.5,.8]],43,.49,.074,-.15,.21)
  beats('tabla',[t+.25,t+.5,[t+.875,.56,5],t+1.25,t+1.625,t+1.75],59,.22,.062,.33,.14)
 }
 figure('sitar',[69,72,74,77,76,74,72],2.455,.073,.28,.039,.42,.26)
 set(9)
 phrase('xiao',[3,[[.21,67,.64],[1.15,65,.72]],11],.086,-12,-.05,.09,.43,(p,j,i)=>{if(i===1&&!j)p.opts.bend=-3})
 add(0,'qin',38,1.79,.051,-.37,.34)
 add(1.985,'drop',77,.46,.038,.41,.46,'eye')
 add(4,'qin',45,1.04,.044,.38,.3);add(4.5,'qin',38,1.54,.061,.23,.39)
 set(10)
 phrase('gamelan',[8,6,2],.071,-12,.06,.51,.28)
 for(let i=0;i<3;i++){
  add(2*i,'gong',[43,41,38][i],1.91,.046,-.25,.41)
  figure('gamelan',[[62,69,65,69,62,65,69,72],[65,69,72,69,62,65,62,60],[60,67,64,67,62,57,53,57]][i],.005+2*i,.25,.22,.034,.38,.19)
  beats('wood',[i*2+.2,i*2+.7,i*2+1.2,i*2+1.7],69,.134,.022,-.49,.13)
 }
 beats('frame',[0,1,[1.75,.54],2,2.5,3,4,5,5.75],41,.31,.052,.03,.17)
 set(11)
 phrase('shamisen',[0,9,7],.089,0,.035,.16,.24)
 figure('shamisen',[38,45,50,null,41,48,53,48,36,43,38,45],0,.5,.42,.063,-.28)
 add(.66,'rain',60,4.7,.016,-.52,.2)
 add(1.26,'rain',60,4.08,.011,.56,.21,'',{variant:1})
 for(let t of [1.84,2.14,2.77,3.46])add(t,'drop',87,.16,.009,Math.sin(t*11)*.53,.24)
 add(impact,'drop',81,.29,.043,-.09,.26,'raindrop')
 add(impact+.038,'splash',65,.26,.018,.21,.18)
 set(12)
 phrase('strings',[3,5,10],.076,0,.07,.13,.44)
 for(let [i,notes] of [[0,[38,45,53,60]],[1,[34,41,50,57]],[2,[36,43,52,55]]]){
  chord(i*2,'cello',notes.slice(0,2),2.08,.049,.38,.018,.34)
  chord(i*2,'strings',notes.slice(2),1.97,.029,.37,.026,.43)
  for(let k=0;k<8;k++){
   let t=i*2+k*.25
   add(t,'pizz',notes[[0,1,2,3,2,1,3,2][k]]+12,.38,.037,Math.sin(t*1.736)*.68,.32,k===0?'orbit':'')
  }
 }
 set(13)
 phrase('strings',[0,null,4],.066,0,-.22,.12,.38)
 chord(0,'cello',[38,45,53],2.17,.045,.4,.015,.38)
 bell(2,.073,.64,.07,'screamBell')
 for(let [i,n] of [62,69,73,79].entries())add(2.04+.009*i,'shriek',n,.84+i*.057,.042-i*.004,-.57+.37*i,.33,i===0?'startle':'')
 add(2.065,'frame',38,.46,.078,.07,.34)
 add(2.16,'cello',46,1.97,.055,.26,.43,'',{bend:4})
 add(2.67,'strings',58,1.14,.043,-.29,.45,'',{bend:7})
 chord(4,'cello',[36,43,52],.96,.041,.37,.008,.33)
 chord(5,'cello',[33,45,49],1.07,.044,.37,.008,.33)
 set(14)
 phrase('upright',[0,9,2],.107,0,.14,.19,.18)
 for(let [i,root] of [38,34,33].entries()){
  const t=i*2,third=i===0?3:4
  chord(t,'organ',[root,root+7,root+12],1.92,.029,.47,0,.32)
  for(let k of [0,1]){
   add(t+k,'upright',root+7*k,.53,.091,-.22,.16)
   chord(t+k+.5,'upright',[root+12,root+12+third,root+19],.29,.045,.27,.009,.18)
   add(t+k+.02,'step',47,.27,.017,-.29+k*.56,.29,'stair')
  }
 }
 for(let j=0;j<6;j++)add(5.25+.125*j,'upright',57+j,.19,.053,.12,.22)
 add(5.78,'rewind',60,.216,.021,-.03,0)
 set(15)
 add(0,'zap',50,.31,.087,.06,.07,'power')
 add(0,'hum',35.213,5.97,.023,-.14,0)
 phrase('sine',[6,null,8],.071,0,.04,-.014,0)
 figure('sine',[38,45,50,45],0,.5,.27,.064,-.21,0)
 add(1.978,'switch',74,.111,.052,-.34,0,'contact')
 add(2,'scope',69,.5,.09,.18,0,'fault')
 add(2,'scope',65.13686286,.5,.048,-.41,0)
 add(2.5,'sine',74,.25,.083,.09,0,'reset')
 add(2.5,'switch',79,.08,.042,.36,0)
 figure('sine',[69,67,65,64,62],2.75,.25,.213,.073,-.12,0)
 figure('sine',[38,45,50,57,50,45,48,49],4,.25,.16,.054,-.24,0)
 // Exactly two pulse generators, one triangle and one noise register.
 // The coin temporarily borrows the second pulse channel.
 set(16)
 const chip=(t,v,n,d,g,ch,tag='',variant=0)=>add(t,v,n,d,g,[.12,-.18,0,.08][ch],0,tag,{channel:ch,variant})
 for(let [i,id] of [0,1,2].entries())for(let [j,[u,n,d]] of themes[id].entries()){
  const t=2*i+u
  chip(t,'square',n,Math.max(.04,d-.009),.053*(j%2?.8:1),0,!t?'theme':'')
 }
 for(let k=0;k<48;k++){
  const t=k*.125,bar=Math.floor(k/16)
  const notes=[[50,57,62,65],[46,53,57,62],[48,55,60,64]][bar]
  if(k<20||k>=28)chip(t,'pulse',notes[k%4]+(k%8===7?12:0),.078,.024,1)
  else if(k<24)chip(t,'pulse',[65,69,72,76][k-20],.084,.035,1,k===20?'jump':'')
  else chip(t,'coin',[86,93,89,98][k-24],k===24?.101:.076,.044,1,k===24?'coin':'')
  if(!(k%2)){
   const pitch=(k>=44?38:notes[0]-12)+[0,12,7,0,12,7,0,7][(k/2)%8]
   chip(t,'triangle',pitch,.21,.083,2)
  }
  const hit=k%8===4
  if(!(k%2)||k===31||k===45||k===47)chip(t,'chipNoise',60,hit?.108:.062,k===28?.049:hit?.032:.015,3,k===28?'land':'',+hit)
 }
 set(17)
 phrase('midi',[8,1,2],.084,0,.14,.08,.15)
 bass('sub',[38,45,50,45,34,41,46,53,36,43,38,45],.38,.065)
 for(let j=0;j<3;j++){
  figure('midi',[[57,62,65,69],[53,57,62,65],[55,60,64,67]][j],j*2+.25,.5,.27,.042,-.33)
  add(2*j+.5,'notify',74,.27,.047,.42,.13,'message')
  add(2*j+.61,'notify',81,.29,.042,.31,.12)
 }
 add(1.39,'notify',77,.27,.054,.22,.21,'received')
 for(let j=0;j<3;j++){
  const t=3+j*.2
  add(t,'notify',j%2?81:86,.184,.075-j*.009,.5,.13,j?'nudge':'shake')
  add(t+.1,'notify',74,.093,.055-j*.008,-.49,.12)
  add(t,'switch',69,.093,.025,.16,0)
 }
 beats('key',[.05,.15,.29,.74,1.05,1.18,2.28,2.48,2.69,4.04,4.16,4.42,5.09,5.17,5.42],68,.052,.017,-.3,0)
 set(18)
 add(0,'tape',0,6,1,0,0,'tapeStart')
 set(19)
 phrase('pluck',[6,5,2],.089,0,.06,.17,.18)
 bass('sub',[38,38,45,50,34,46,41,45,36,43,38,45],.43,.088)
 for(let j=0;j<3;j++){
  const t=2*j
  beats('kick',[t,t+.75,t+1,[t+1.75,.64]],35,.35,.126,0,0)
  beats('clap',[t+.5,t+1.5],62,.19,.047,-.06,.05)
  for(let k=0;k<8;k++)add(t+k*.25,'hat',85,.092,k%2?.019:.009,k%2?.36:-.34,0)
  const tones=[[53,57,60,64],[50,53,57,60],[52,55,60,62]][j]
  chord(t+.23,'pad',tones,1.66,.022,.57,.005,.2)
 }
 for(let i=0;i<7;i++)add(2.18+.108*i,'pop',[65,69,72,74,77,81,84][i],.117,.033-i*.002,i%2?.32:-.32,.067,i?'':'like')
 add(5.66,'rewind',61,.335,.025,.15,0)
 set(20)
 phrase('piano',[0,1,11],.121,0,.063,.76,.29)
 for(let [i,ns] of [[0,[38,45,53,60]],[1,[34,41,50,57]],[2,[38,45,52,53]]]){
  chord(i*2,'pad',ns,1.93,.031,.48,.018,.32)
  figure('piano',[ns[0],ns[1],ns[2],ns[3],ns[2],ns[1]],2*i,.31,.91,.042,-.34,.24)
 }
 for(let t of [.12,.37,.63,.88,1,1.18,1.38,1.7,1.92,2.16,2.42,2.77,3,3.35,3.49,3.64,3.74,4.35,4.43,4.5,4.58,4.66,4.75]){
  add(t,'key',t>=4.35?73:69,.061,.016,-.41,0,t===.12?'plot':'')
 }
 add(3,'glass',81,.77,.035,.43,.21,'eyeLight')
 add(3.74,'glass',86,.63,.034,.48,.24,'plotted')
 add(4.81,'switch',68,.11,.024,-.36,0,'closed')
 figure('glass',[62,65,69,72,74,77,81,86],5,.125,.62,.04,.39,.23)
 // Finale. Octave doublings converge on the same motif, then thin out
 // during the dolly. A shutter releases after the music, then silence.
 set(21)
 const desks=[['choir',-12,.026],['harp',0,.031],['bronze',-12,.019],['pipa',0,.019],['qin',-12,.022],['dizi',0,.021],['ocarina',0,.023],['sitar',0,.015],['xiao',-12,.018],['gamelan',-12,.014],['shamisen',0,.012],['strings',0,.037],['cello',-12,.04],['upright',0,.017],['organ',-12,.015],['sine',0,.009],['square',0,.005],['midi',0,.009],['ep',0,.025],['sax',-12,.016],['pluck',0,.013],['piano',0,.034]]
 desks.forEach(([v,oct,g],i)=>{
  for(let [bar,id] of [0,1,2].entries())for(let [j,[t,n,d]] of themes[id].entries()){
   if(j>0&&((i%3+bar+j)%3===0||bar===2&&i%2))continue
   const natural=['strings','cello','xiao','dizi','choir','sax','sine','square','ocarina','organ'].includes(v)
   add(bar*2+t+(i%5)*.003,v,n+oct,d+(natural?.038:.32),g*(j?.76:1)*[1,.87,.56][bar],-.77+1.54*((i*7)%22)/21,.21,(j===0&&bar===0)?'ensemble':'')
  }
 })
 for(let j=0;j<3;j++){
  const t=j*2,r=[38,34,36][j],g=[1,.81,.5][j]
  add(t,'fretless',r,1.14,.076*g);add(t+1,'cello',j===2?38:r+7,1.08,.052*g)
  add(t,'frame',41,.39,.07*g,-.19,.28);add(t+.5,'tabla',57,.29,.04*g,.27,.1)
  add(t+1,'bayan',43,.41,.048*g,-.15,.2);add(t+1.5,'wood',67,.18,.032*g,.46,.18)
  add(t,'kick',35,.29,.054*g,0,0)
 }
 chord(5.5,'strings',[38,45,50,53,57],2.36,.029,.65,.02,.32)
 chord(5.5,'piano',[38,50,57,62,69],2.51,.035,.58,.026,.35)
 for(let [j,t] of [6,7,8].entries())add(t,'shutter',63,.211,.085-j*.008,[-.55,.42,.1][j],.119,'flash',{variant:j})
 add(11.5,'bell',86,.495,.111,.09,0,'lastBell')
 // A separate ratchet pulse marks each turn of the crank in selected bars.
 for(let i of [1,2,3,4,6,7,8,10,11,12,14,17,19,20]){
  set(i)
  for(let u of [.5,1.5,2.5,3.5,4.5,5.5])stroke(u,[1,6,10,19].includes(i)?.014:.008,u%2===.5?-.25:.25)
 }
 return all.sort((a,b)=>a.at-b.at)
}
