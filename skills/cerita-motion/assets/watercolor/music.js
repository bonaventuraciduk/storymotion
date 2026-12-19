// Ten-second miniature in D. Offline stereo synthesis, no samples.
const fs=require('fs'),rate=48000,N=rate*10
const {sin,cos,PI,exp,pow,floor,min,max,sqrt}=Math
let seed=83373
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const L=new Float64Array(N),R=new Float64Array(N),tau=2*PI
function voice(start,dur,pan,amp,fn){
 let j=Math.round(start*rate),n=Math.min(N-j,Math.round(dur*rate)),a=amp*sqrt(1-pan),b=amp*sqrt(1+pan)
 for(let i=0;i<n;i++){
   let z=fn(i/rate)*min(1,(n-i)/1200)
   L[i+j]+=a*z;R[i+j]+=b*z
 }
}
const hz=n=>440*pow(2,(n-69)/12)
function bell(s,key,v=.07,p=0,d=.63,shine=1){
 let f=tau*hz(key)
 voice(s,5*d,p,v,t=>{
  let u=f*t,rel=t/d
  let base=sin(u+.21*sin(u*2.01)*exp(-rel*8))*.75+.25*sin(1.0018*u)
  let bright=.22*sin(2.008*u)*exp(-rel*1.7)+.145*sin(3.96*u)*exp(-rel*4.3)+.065*sin(5.24*u)*exp(-rel*10)
  return (1-exp(-t*240))*(base+bright*shine)*exp(-rel)
 })
}
function chord(s,keys,d,v){
 for(let [j,key] of keys.entries()){
  let f=hz(key)*tau
  for(let n of [-1,1]){
   let p=random()*tau
   voice(s+j*.018,d,n*(.31+.22*random()),v/(1+.16*j),t=>{
    let a=t*f*(1+.0023*n)+p+.072*sin(t*29+p)
    let env=pow(sin(PI*t/d),1.1)
    return env*(sin(a)+.24*sin(2*a)+.095*sin(3*a)+.04*sin(4*a))
   })
  }
 }
}
chord(0,[47,54,62,69],3.54,.024)
chord(1.95,[43,50,59,66],3.15,.021)
chord(4.02,[40,52,59,66,67],2.07,.016)
chord(5.17,[45,52,59,62,64],2.01,.022)
chord(6.61,[38,50,57,62,66,73],3.35,.032)
chord(7.49,[45,57,64,69],2.45,.013)
for(let [s,k,v,p,d] of [
 [.09,59,.068,-.21,1.04],[.17,66,.034,.24],[.41,74,.067,.1,.92],[1.08,73,.053,.04],[1.46,69,.052,-.08],
 [2.03,55,.064,-.29,1.18],[2.1,62,.038,.08],[2.39,71,.072,.28],[2.86,74,.059,.18],
 [3.16,78,.06,.11],[3.92,81,.054,0,.76],
 [4.26,52,.061,-.11,.97],[4.43,59,.036,-.2],[4.71,76,.055,.1],[5.09,78,.057,.21],[5.43,81,.067,.35],
 [5.68,57,.048,-.25,1.12],[5.93,83,.05,.41],[6.23,81,.045,.31],[6.49,76,.054,.17],[6.68,73,.051,.06],
 [6.91,50,.107,-.16,1.11],[6.93,62,.071,.06,1.05],[6.96,69,.047,-.22],[7,74,.078,.08,1.28],
 [7.23,78,.054,.32],[7.49,81,.053,-.09],[8.12,86,.055,.01,.87],[8.21,57,.049,-.25,1.06],
 [8.56,81,.044,-.24],[8.83,78,.044,.25],[9.08,74,.043,0,.62]
])bell(s,k,v,p,d)
for(let [s,keys,pan] of [[2.06,[86,90,93,95,98],.61],[3.76,[90,93,98],.05],[4.74,[88,90,95],.43],[6.9,[86,90,93,98,102,105,98,93,90,86],0],[8.13,[93,98,102],-.22]]){
 keys.forEach((k,i)=>bell(s+i*.075+random()*.031,k,.009+random()*.009,pan+random()*.56-.28,.32,.6))
}
// Air and tiny brush strokes
function wind(start,len,gain,p,cut){
 let low=0,sub=0
 voice(start,len,p,gain,t=>{
  low+=cut*(random()*2-1-low);sub+=.007*(low-sub)
  return (low-sub)*pow(sin(PI*t/len),2)
 })
}
for(let n of [-1,1]){
 wind(0,10,.027,n*.82,.048)
 wind(1.84,2.2,.026,n*.28+.42,.096)
 wind(6.02,1.48,.067,n*.49,.056)
 wind(7.08,2.83,.027,n*.77,.088)
}
for(let s of [3.13,3.46,4.28,7.98,8.48])wind(s,.21,.028,.07,.149)
for(let [s,h] of [[8.51,107],[9.14,138]])voice(s,.24,-.05,.035,t=>sin(tau*h*(t-.84*t*t))*exp(-t*19)*(1-exp(-t*111)))
// Stereo room with a diffuse tail
const wetL=new Float64Array(N),wetR=new Float64Array(N)
for(let [index,d] of [1487,1873,2131,2633,3259,3701,4441,4831,5279,6091,6911,7993].entries()){
 let line=new Float64Array(d),y=0
 for(let i=0;i<N;i++){
  let k=i%d
  y=.35*y+.65*line[k]
  line[k]=(index%2?L[i]:R[i])+y*.67
  wetL[i]+=y*(index%3===0?-.053:.068)
  wetR[i]+=y*(index%4===0?-.061:.07)
 }
}
let peak=0
for(let i=0;i<N;i++){
 let e=min(1,i/2400,(N-i)/20400)
 L[i]=(L[i]+wetL[i])*e;R[i]=(R[i]+wetR[i])*e
 peak=max(peak,Math.abs(L[i]),Math.abs(R[i]))
}
let wav=Buffer.alloc(44+4*N)
wav.write('RIFF');wav.writeUInt32LE(36+N*4,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16)
wav.writeUInt16LE(1,20);wav.writeUInt16LE(2,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*4,28)
wav.writeUInt16LE(4,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(4*N,40)
for(let i=0;i<N;i++){
 wav.writeInt16LE(Math.round(L[i]*26000/peak),44+i*4)
 wav.writeInt16LE(Math.round(R[i]*26000/peak),46+i*4)
}
fs.writeFileSync('score.wav',wav)
