// Synthetic single notes. All delay lines, hammers, air and metallic modes
// start from a deterministic excitation. No instrument samples are loaded.
import {fault} from '../src/beat/oscillator.js'
import {soft,clamp,TAU} from '../src/beat/timeline.js'
export const SR=48000
export const hz=n=>440*Math.pow(2,(n-69)/12)
const sin=Math.sin,exp=Math.exp,pow=Math.pow
function random(seed){let v=seed|0;return ()=>((v=(Math.imul(v,1664525)+1013904223)|0)>>>0)/2147483648-1}
export function noise(seed,n){
 const rng=random(seed),a=new Float32Array(n)
 for(let i=0;i<n;i++)a[i]=rng()
 return a
}
const specs={
 harp:[1,.62,.32,.21,.1,.15,.045,.068,.036],
 qin:[1,.76,.2,.34,.13,.1,.14,.075,.13,.045,.07],
 pipa:[.78,1,.65,.4,.4,.24,.33,.25,.14,.065,.13,.086,.13,.06],
 shamisen:[.82,.8,.73,1,.38,.65,.41,.16,.23,.38,.24,.18,.085,.13,.2,.09,.12],
 sitar:[.76,.81,.95,.65,.84,.33,.69,.26,.45,.51,.15,.28,.22,.33,.19,.16,.21],
 piano:[1,.6,.37,.16,.18,.09,.13,.067,.051,.026,.019],
 upright:[1,.76,.55,.32,.22,.32,.08,.19,.074,.056,.07,.025],
 pizz:[1,.56,.18,.2,.1,.11,.075,.14],
 mallet:[1,.23,.035]
}
const resonances={
 bronze:[[1,.76,1.2],[1.006,.28,.87],[1.501,.16,.74],[2.006,1,.78],[2.76,.5,.52],[3.44,.28,.38],[4.29,.22,.32],[5.45,.12,.19],[7.26,.1,.16]],
 gamelan:[[1,1,.63],[1.014,.58,.47],[2.68,.84,.26],[3.83,.36,.18],[5.17,.27,.12],[6.93,.21,.13],[8.71,.15,.08]],
 gong:[[.51,.81,.8],[1,1,1.02],[1.035,.74,.85],[1.53,.57,.59],[1.953,.61,.54],[2.16,.69,.39],[2.75,.5,.36],[3.16,.26,.31],[4.17,.32,.41],[5.81,.2,.36],[7.45,.21,.19],[8.86,.1,.28]],
 wood:[[1,1,.086],[1.955,.25,.055],[3.96,.46,.044],[5.93,.2,.02],[8.34,.22,.014]],
 bell:[[1,.64,.39],[1.006,.52,.33],[1.51,.25,.22],[2.013,.58,.3],[2.72,.41,.13],[3.68,.17,.18],[4.31,.1,.15],[5.24,.05,.078]],
 drop:[[1,1,.085],[2.52,.28,.048],[3.03,.31,.041]],
 key:[[1,.7,.011],[1.23,.43,.023],[2.3,.25,.015],[3.2,.28,.012]],
 rim:[[1,1,.063],[1.53,.77,.029],[2.53,.53,.031],[3.91,.39,.016]]
}
// Decaying, slightly stretched partials with per-partial start phases.
function mode(a,f,level,decay,phase=0,delay=0){
 if(f>18400||level===0)return
 const d=TAU*f/SR,m=exp(-1/(decay*SR)),q=2*Math.cos(d)*m,z=m*m
 let x=sin(phase)*level,y=sin(phase-d)*level/m
 const k=Math.round(delay*SR),end=Math.min(a.length,k+Math.ceil(7*SR*decay))
 for(let i=k;i<end;i++){a[i]+=x;const w=q*x-z*y;y=x;x=w}
}
function air(a,rng,gain,decay,bright=.5,delay=0){
 let lo=0,hi=0
 const k=Math.round(delay*SR)
 for(let i=k;i<Math.min(a.length,k+decay*SR*7);i++){
  let x=rng();lo+=.049*(x-lo);hi+=bright*(x-hi)
  a[i]+=(hi-lo)*gain*exp(-(i-k)/(SR*decay))
 }
}
function string(a,f,v,d,rng,variant){
 const modes=specs[v],sustain={piano:.92,upright:.59,harp:.8,qin:.67,pipa:.28,sitar:.53,shamisen:.245,pizz:.19,mallet:.35}[v]
 const stretch={piano:.00011,upright:.000155,harp:.000036,qin:.000052,pipa:.00014,sitar:.000044,shamisen:.000077,pizz:.00006,mallet:.0001}[v]
 const keyed=v==='piano'||v==='upright'
 const buzz=v==='sitar'||v==='shamisen'
 for(let j=0;j<modes.length;j++){
  const h=j+1,l=modes[j],r=v==='mallet'?[1,3.96,9.42][j]:h*Math.sqrt(1+stretch*h*h)
  const q=f*r*(1+rng()*.00046),tau=sustain*(keyed?pow(270/f,.24):1)/(1+.19*j)
  const phase=rng()*.7+(j%3===0?.35:0)
  mode(a,q,l,tau,phase)
  if(keyed||v==='harp'||v==='pipa')mode(a,q*(v==='upright'?1.0038:1.0016),l*.47,tau*.9,phase+.4,.0023)
  if(v==='sitar'&&j<7)mode(a,f*(j+1.002),l*.39,tau*1.33,-phase,.021)
 }
 if(buzz||v==='qin'||v==='pipa'){
  // A short fractional-delay string filters its own pluck. Nonlinear bridge
  // contact adds the gently rasping upper spectrum of the two long lutes.
  let delay=SR/f-.5,n=Math.floor(delay),frac=delay-n
  const ring=Float32Array.from({length:n+1},()=>rng()),damp=pow(.001,1/(f*sustain*3.7))
  let read=0,prev=0,r=0
  for(let i=0;i<a.length;i++){
   const next=(read+1)%ring.length,s=ring[read]*frac+ring[next]*(1-frac)
   const lp=.5*(s+prev);prev=s;ring[read]=lp*damp;read=next
   const b=buzz?Math.max(0,lp-.048):0
   r+=.48*(b-r)
   a[i]+=lp*(buzz?2.6:1.38)+(b-r)*5.7
  }
 }
 if(v==='qin'&&variant===1){
  // The left hand slides up after the attack.
  let phase=0
  for(let i=0;i<a.length;i++){
   let t=i/SR;phase+=TAU*f*(1-.065*(1-soft(.02,.145,t))+.005*sin(t*28))/SR
   a[i]=a[i]*.5+sin(phase)*1.06*exp(-t/.68)
  }
 }
 if(keyed){
  mode(a,104, .09,.055,.1);mode(a,221,.041,.063,-.4)
  air(a,rng,.15,.012,.22)
 }else air(a,rng,buzz?.83:.29,.008,v==='harp'?.24:.59)
}
function metal(a,f,v,d,rng){
 for(const [r,l,t] of resonances[v])mode(a,f*r,l,t,rng()*1.7)
 air(a,rng,v==='bell'?.65:.5,v==='gong'?.042:.006,.69)
 if(v==='bell')mode(a,876,.18,.016,-.5)
}
const bowed={strings:[1,.76,.54,.3,.22,.18,.22,.13,.08,.1,.065,.06,.04,.05,.03],cello:[1,.85,.58,.24,.38,.43,.26,.2,.24,.12,.13,.09,.18,.07,.056,.072],organ:[1,.65,.35,.46,.15,.24,.075,.11,.065],choir:[1,.65,.53,.42,.37,.24,.22,.18,.14,.09,.05,.072,.033,.029,.04],xiao:[1,.24,.14,.07,.09,.057,.025,.018],dizi:[1,.49,.35,.2,.18,.11,.14,.12,.08,.07,.02],ocarina:[1,.12,.034,.021],pad:[1,.24,.17,.086,.042,.026],shriek:[1,.79,.67,.46,.39,.28,.2,.19,.12,.093,.076,.067]}
// Build bandlimited wavetables, then vary the pitch of each desk independently.
const tables=new Map(),wlen=2048
function wave(v,f,k){
 const key=v+':'+Math.round(f)+':'+k
 if(tables.has(key))return tables.get(key)
 const y=new Float32Array(wlen+1),spec=bowed[v]
 for(let j=0;j<spec.length;j++){
  let h=j+1,q=h*f,g=spec[j]
  if(q>15100)continue
  if(v==='choir'){
   const form=(center,s)=>exp(-.5*((q-center)/s)**2)
   g=(.055+form(k%2?590:780,105)*1.75+form(k%2?1010:1240,112)*1.5+form(2480,180)*.63)/Math.sqrt(h)
  }
  if(v==='strings'||v==='cello')g*=.78+.52*exp(-(((q-510)/150)**2))+.6*exp(-(((q-2350)/580)**2))
  for(let i=0;i<wlen;i++)y[i]+=g*sin(TAU*h*i/wlen+.34*Math.cos(h*2.3+k))
 }
 y[wlen]=y[0];tables.set(key,y);return y
}
function wind(a,f,v,d,rng,bend,variant){
 const section=['cello','strings','choir','pad','shriek'].includes(v)
 const blown=v==='ocarina'||v==='dizi'||v==='xiao'
 const n=section?4:v==='organ'?2:1
 const vibrato={strings:.0035,cello:.004,choir:.006,xiao:.004,dizi:.005,ocarina:.002,shriek:.022,pad:.001,organ:.00035}[v]
 for(let k=0;k<n;k++){
  const y=wave(v,f,k),step=wlen*f*(1+(k-(n-1)/2)*(v==='choir'?.0033:.0026))/SR
  let ph=(rng()+1)*.5*wlen
  const w=TAU*(4.7+rng()*.47),z=rng()*3,b=rng()*.003
  for(let i=0;i<a.length;i++){
   const t=i/SR
   let dt=1+vibrato*sin(w*t+z)*soft(.025,.18,t)+b*sin(9.3*t+z)
   if(blown||v==='choir')dt-=.019*exp(-t/.038)
   if(bend)dt*=pow(2,bend*(1-soft(0,.115,t))/12)
   if(v==='shriek')dt*=pow(2,(6*soft(.005,.19,t)-8.4*soft(.2,.65,t)+1.35*sin(t*21+k*.32))/12)
   ph+=step*dt;ph-=Math.floor(ph/wlen)*wlen
   const j=ph|0,x=y[j]+(ph-j)*(y[j+1]-y[j])
   a[i]+=x*(1+.054*sin(t*12.3+z)+.055*sin(t*6.2+z))/Math.sqrt(n)
  }
 }
 if(blown||v==='choir'||section){
  let lo=0,hi=0,res=0
  const grit=blown?(v==='xiao'?.145:.086):v==='choir'?.019:.039
  for(let i=0;i<a.length;i++){
   let x=rng();lo+=.103*(x-lo);hi+=.64*(x-hi)
   res+=.014*(x-res)
   a[i]+=(hi-lo)*grit+res*.09
  }
  if(blown)air(a,rng,.38,.041,.48)
 }
}
function electric(a,f,v,d,rng,bend,variant){
 let ph=0,sub=0,phase=0,lp=0,hp=0
 const inc=TAU*f/SR
 for(let i=0;i<a.length;i++){
  const t=i/SR
  let ratio=1,x=0
  if(v==='sax')ratio+=.0053*sin(t*33)*soft(.055,.23,t)-.043*exp(-t/.034)
  if(v==='fretless')ratio+=.0042*sin(t*26)-.059*exp(-t/.018)
  if(bend)ratio*=pow(2,bend*(1-soft(0,Math.min(.16,d*.7),t))/12)
  if(v==='scope')ratio*=pow(2,(-10+5.6*sin(52*t)+2*sin(147*t))*fault(2+t)/12)
  ph+=inc*ratio
  switch(v){
   case 'ep':
    x=(sin(ph+(.36+2.32*exp(-t/.082))*sin(2.001*ph))+.19*sin(ph*1.002+.25*sin(3*ph))+.19*sin(4.002*ph)*exp(-t/.071))*exp(-t/.76);break
   case 'sax':
    hp+=.17*(rng()-hp);x=.67*sin(ph+(.77+.39*sin(6*t)+.64*exp(-t/.044))*sin(ph+.38*sin(2.006*ph)))+.36*sin(ph*2+.38*sin(ph))+.31*sin(3*ph+.94)+hp*.11;break
   case 'fretless':x=Math.tanh(1.14*sin(ph+.29*sin(ph))+.37*sin(ph*2)+.13*sin(ph*3)+.13*exp(-t/.05)*sin(5*ph))*exp(-t/.84);break
   case 'sub':x=(sin(ph)+.31*sin(ph*2)+.13*sin(ph*3))*exp(-t/.66);break
   case 'square':case 'pulse':case 'triangle':case 'coin':{
    const z=ph/TAU%1
    if(v==='triangle')x=1-4*Math.abs(z-.5)
    else{x=z<(v==='pulse'?.25:.5)?1:-1;if(v==='pulse')x+=.5}
    lp+=.53*(x-lp);x=lp*(.7+.3*exp(-t/.065))
    break
   }
   case 'scope':x=sin(ph)+.25*sin(ph*1.25)*fault(2+t)+.07*sin(2*ph);break
   case 'hum':x=sin(ph)+.29*sin(ph*2)+.14*sin(3*ph)+.034*rng();break
   case 'sine':x=sin(ph)+.087*sin(ph*2);break
   case 'notify':x=sin(ph+1.08*exp(-t/.041)*sin(ph*3.01))*exp(-t/.114)+.19*sin(ph*2)*exp(-t/.06);break
   case 'midi':x=(sin(ph+.63*sin(2*ph))+.28*sin(ph*3.001))*exp(-t/.31);break
   case 'pluck':x=(sin(ph+1.47*exp(-t/.083)*sin(ph))+.32*sin(2.01*ph)+.19*sin(3.002*ph))*exp(-t/.23);break
   case 'glass':x=sin(ph+.48*sin(ph*3.009)*exp(-t/.125))*exp(-t/.53)+.14*sin(ph*4.01)*exp(-t/.19);break
   default:throw Error('Unknown electronic voice '+v)
  }
  a[i]=x
 }
}
const drums=new Set(['frame','tabla','bayan','kick','snare','chipNoise','hat','shaker','chain','shutter','clap','gated','switch','paper','rain','rewind','step','zap','splash','pop'])
function percussion(a,f,v,d,rng,variant){
 if(v==='shutter'||v==='switch'||v==='chain'||v==='step'){
  const strike=(at,g,q)=>{
   air(a,rng,g*1.86,.0045,.79,at);air(a,rng,g*.7,.012,.3,at)
   for(let [r,l,t] of [[.87,.55,.011],[1.36,.45,.022],[2.7,.17,.013],[4.76,.31,.017]])mode(a,r*q,l*g,t,rng(),at)
  }
  if(v==='shutter'){
   strike(0,.92,514);strike(.009,.42,1980);strike(.049,.88,342);strike(.08,.31,897)
   air(a,rng,.24,.047,.45,.014);mode(a,132,.5,.05,.11)
  }else if(v==='step'){strike(0,.39,389);mode(a,82,.85,.074,.1);air(a,rng,.73,.09,.17)}
  else if(v==='switch'){strike(0,.78,677);strike(.029,.41,1185)}
  else{strike(0,.44,1875);strike(.014,.21,2611);strike(.036,.12,1319)}
  return
 }
 let phase=0,prev=0,upper=0,lower=0,last=0,chip=1,delay=0
 for(let i=0;i<a.length;i++){
  let t=i/SR,x=rng(),y=0
  upper+=.65*(x-upper);lower+=.044*(x-lower);let hiss=x-upper,band=upper-lower
  switch(v){
   case 'kick':
    phase+=TAU*(f+143*exp(-t/.027)+111*exp(-t/.0042))/SR
    y=Math.tanh((1.26*sin(phase)+.11*sin(2*phase))*1.34)*exp(-t/.106)+hiss*.49*exp(-t/.004);break
   case 'frame':case 'tabla':case 'bayan':{
    const box=v==='frame',bass=v==='bayan',r=bass?1-.18*sin(t*17):1
    phase+=TAU*f*(r+.52*exp(-t/.023))/SR
    y=(sin(phase)+.5*sin(phase*(box?1.51:2.002))+.28*sin(phase*(box?2.17:3.004)))*exp(-t/(bass?.18:box?.12:.095))
    y+=band*1.25*exp(-t/(box?.033:.016))+.41*sin(phase*4.96)*exp(-t/.043);break
   }
   case 'gated':case 'snare':
    phase+=TAU*(174+89*exp(-t/.022))/SR
    y=(sin(phase)+.42*sin(phase*1.79))*exp(-t/.048)+band*1.74*exp(-t/.068)+hiss*.7*exp(-t/.089)
    if(v==='gated')y+=(band*.46+hiss*.24)*soft(.015,.035,t)*(1-soft(.108,.149,t))
    break
   case 'hat':case 'shaker':y=(hiss*2+.18*band)*exp(-t/(v==='hat'?.027:.044))*(v==='shaker'?soft(0,.021,t):1);break
   case 'clap':y=(band+.29*hiss)*(.68*exp(-t/.092)+1.42*((t<.044)?exp(-(t%.013)/.003):0));break
   case 'chipNoise':
    if(i%5===0)chip=(chip>>1)|(((chip^(chip>>1))&1)<<14)
    y=((chip&1)-.5)*exp(-t/(variant?.059:.022));break
   case 'pop':
    phase+=TAU*f*(1+.81*soft(0,.067,t))/SR
    y=sin(phase)*exp(-t/.039)+.16*sin(2*phase)*exp(-t/.019);break
   case 'zap':
    phase+=TAU*(88+1250*exp(-t/.047))/SR
    y=(.56*sin(phase+.45*sin(.48*phase))+1.03*band*exp(-t/.047))*exp(-t/.094);break
   case 'splash':case 'paper':case 'rewind':case 'rain':{
    const z=t/d
    const curve=v==='paper'?(.3+.72*Math.abs(sin(t*18)))*Math.sqrt(Math.max(0,sin(z*Math.PI))):v==='rewind'?soft(0,.9,z):v==='splash'?exp(-t/.11):.63+.23*sin(t*4.5)
    prev+=.16*(lower-prev)
    y=((lower-prev)*2+.084*band+hiss*.086)*curve
    if(v==='rewind'){
     phase+=TAU*(118+522*z*z)/SR;y=.63*y+.13*sin(phase)*curve
    }
    break
   }
  }
  a[i]=y
 }
}
const attack={strings:.083,cello:.065,choir:.125,organ:.018,xiao:.049,dizi:.023,ocarina:.033,pad:.11,shriek:.031,sax:.035,fretless:.009,hum:.045,rain:.26,ep:.005,piano:.003,harp:.003,qin:.002,triangle:.002,shaker:.005}
const release={strings:.21,cello:.19,choir:.23,organ:.098,xiao:.093,dizi:.067,ocarina:.063,pad:.18,shriek:.12,sax:.06,fretless:.066,hum:.14,rain:.34,square:.0025,pulse:.002,triangle:.003,coin:.003,sine:.022,scope:.014,chipNoise:.003,sub:.028,bell:.084,shutter:.015}
export const toneKey=e=>[e.voice,e.n,e.d,e.bend||0,e.variant||0].join('/')
export function note(e){
 const {voice:v,n,d,bend=0,variant=0}=e,f=hz(n)
 let seed=5381;for(let c of toneKey(e))seed=(Math.imul(seed,33)^c.charCodeAt(0))|0
 const rng=random(seed),a=new Float32Array(Math.round(d*SR))
 if(specs[v])string(a,f,v,d,rng,variant)
 else if(resonances[v])metal(a,f,v,d,rng)
 else if(bowed[v])wind(a,f,v,d,rng,bend,variant)
 else if(drums.has(v))percussion(a,f,v,d,rng,variant)
 else electric(a,f,v,d,rng,bend,variant)
 const up=Math.min(attack[v]??.00135,d*.23),down=Math.min(release[v]??.041,d*.39)
 let peak=0,local=0,rms=0,z=0,count=0
 // Calibrate the most energetic 55 ms so a short hammer can coexist
 // with a held flute. Remove DC before the release and close at zero.
 for(let i=0;i<a.length;i++){
  const t=i/SR;z+=.00158*(a[i]-z)
  const x=a[i]=(a[i]-z)*Math.min(1,t/up)*soft(0,down,(a.length-1-i)/SR)
  peak=Math.max(peak,Math.abs(x));local+=x*x;count++
  if(count===2640||i===a.length-1&&a.length<2640){rms=Math.max(rms,Math.sqrt(local/count));count=0;local=0}
 }
 if(!(rms>1e-10&&Number.isFinite(peak)))throw Error('Silent or invalid patch '+toneKey(e))
 const scale=Math.min(1/rms,5/peak)
 for(let i=0;i<a.length;i++)a[i]*=scale
 return a
}
export function buffer(a){const b=new AudioBuffer({length:a.length,sampleRate:SR,numberOfChannels:1});b.copyToChannel(a,0);return b}
export function impulse(seconds,decay,seed,brightness=.31){
 const length=Math.ceil(SR*seconds),b=new AudioBuffer({length,sampleRate:SR,numberOfChannels:2})
 for(let k=0;k<2;k++){
  let rng=random(seed+k*817),y=b.getChannelData(k),z=0,q=0,energy=0
  for(let i=0;i<length;i++){
   let t=i/SR;z+=brightness*(rng()-z);q+=.033*(z-q)
   const r=y[i]=(z-q)*soft(.011,.034,t)*exp(-t*decay/seconds)*(1-soft(.92,1,t/seconds))
   energy+=r*r
  }
  for(let i=0;i<length;i++)y[i]*=.73/Math.sqrt(energy)
  for(let [t,w] of [[.019,.24],[.033,.18],[.047,.15],[.067,.11],[.088,.082]])y[Math.round((t+.004*rng())*SR)]+=w
 }
 return b
}
