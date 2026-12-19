const {createCanvas, loadImage, Path2D}=require('@napi-rs/canvas')
const fs=require('fs')
process.chdir(__dirname)
const {spawn}=require('child_process')
const {once}=require('events')
const {sin,cos,exp,PI,sqrt,abs,min,max,floor,pow}=Math
const tau=2*PI, clamp=t=>max(0,min(1,t)), mix=(a,b,k)=>a+(b-a)*k
function smooth(t){t=clamp(t);return t*t*(3-2*t)}
const fade=(t,a,b)=>smooth((t-a)/(b-a)), bell=(t,c,w)=>exp(-(((t-c)/w)**2))
function keys(t,...q){
 for(let j=2;j<q.length;j+=2)if(t<q[j])return mix(q[j-1],q[j+1],fade(t,q[j-2],q[j]))
 return q.at(-1)
}
let rng=1234567
function rnd(){rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng/4294967296}
const dust=Array.from({length:300},()=>Array.from({length:8},rnd))
const W=+(process.argv[2]||1280),H=W*9/16
const canvas=createCanvas(W,H),c=canvas.getContext('2d')
let forest,leaves,rig
async function load(){
 ;[forest,leaves,rig]=await Promise.all(['forest','leaves','piko'].map(n=>loadImage(n+'.png')))
 if(rig.width!==1254||rig.height!==1254)throw Error("Update sprite coordinates for your atlas")
}
function place(x,y,a=0,sx=1,sy=sx){c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(sx,sy)}
function end(){c.restore()}
function wash(x,y,w,h,rgb,strength,mode='source-over'){
 if(strength<.002)return
 place(x,y,0,w,h)
 c.globalCompositeOperation=mode
 let g=c.createRadialGradient(0,0,0,0,0,1)
 for(let [p,k] of [[0,1],[.32,.69],[.63,.2],[1,0]])g.addColorStop(p,'rgba('+rgb+','+clamp(strength*k)+')')
 c.fillStyle=g;c.fillRect(-1,-1,2,2);end()
}
const glow=(x,y,w,h,k)=>wash(x,y,w,h,'255,157,42',k,'screen')
const shadow=(x,y,w,h,k)=>wash(x,y,w,h,'53,30,72',k,'multiply')
function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
function paint(path,fill,line,width=1){
 let q=new Path2D(path)
 if(fill){c.fillStyle=fill;c.fill(q)}
 if(line){c.strokeStyle=line;c.lineWidth=width;c.lineCap='round';c.stroke(q)}
}
function spark(x,y,r,k=1,a=0){
 if(r<.3||k<.01)return
 place(x,y,a,r,r*1.18)
 c.globalAlpha*=clamp(k)
 glow(0,0,2.4,2.4,.5)
 paint('M0 -1 Q.07 -.08 1 0 Q.08 .07 0 1 Q-.08 .07 -1 0 Q-.08 -.07 0 -1','#ffe598')
 dot(0,0,.19,'#fffde1');end()
}
function star(x,y,r,a,k=1){
 place(x,y,a,r)
 c.globalAlpha*=clamp(k)
 glow(0,0,3.1,3.1,.67)
 c.beginPath()
 for(let i=0;i<10;i++){
   let v=i*PI/5,R=i%2?.54:1
   c.lineTo(R*sin(v),-R*cos(v))
 }
 c.closePath();c.lineJoin='round'
 c.strokeStyle='#dc8431';c.lineWidth=.105;c.stroke()
 c.strokeStyle='#ffd356';c.lineWidth=.065;c.stroke()
 let g=c.createLinearGradient(0,-1,0,1)
 g.addColorStop(0,'#fffde2');g.addColorStop(.62,'#fff7ac');g.addColorStop(1,'#ffce5c')
 c.fillStyle=g;c.fill()
 glow(0,0,1.2,1.2,.38)
 end()
}

function frame(t){
 const pull=fade(t,7.65,10)
 const camH=keys(t,0,1120,3.9,946,5.7,1030,7.6,1040)+pull*612
 const cx=keys(t,0,0,2.5,120,4.4,22,5.85,-95,7.4,0)
 const cy=keys(t,0,480,4,493,6.2,422,7.8,452)-pull*101
 const zoom=H/camH
 c.resetTransform()
 c.fillStyle='#423665';c.fillRect(0,0,W,H)
 // Distant tree line moves slower than the clearing.
 let bgH=H*(1.035+(1652/camH-1)*.66),bgW=bgH*1672/941
 let top=H/2+(921-cy)*zoom-.831*bgH
 c.drawImage(forest,W/2-bgW/2-.5*cx*zoom,top,bgW,bgH)
 c.fillStyle='rgba(28,16,68,'+(.19-.08*pull)+')';c.fillRect(0,0,W,H)
 place(W/2,H/2,0,zoom)
 c.translate(-cx,-cy)
 for(let i=0;i<190;i++){
   let [u,v,s,k,b,d,j]=dust[i]
   let x=(u-.5)*3240+18*sin(t*.91+v*26)+cx*.24
   let y=919-v*1444+14*cos(t*.81+u*21)-t*8*d
   if(abs(x-cx)>camH||abs(y-cy)>camH*.55)continue
   let a=(.53+.46*sin(t*(1.5+2*j)+u*45))*(.5+.42*b)
   if(i%4===0)spark(x,y,4+s*10,a)
   else {glow(x,y,8+10*s,8+10*s,a*.5);dot(x,y,1.2+s*2.8,'rgba(255,226,147,'+a+')')}
 }

 const breath=sin(3.4*t)
 const hop=94*bell(t,7.24,.21)+45*bell(t,8.29,.19)
 const lean=keys(t,0,0,2.8,32,4.3,5,5.6,-48,6.9,0,7.25,14,8.05,-10,9.6,0)
 const angle=keys(t,0,-.08,1.4,.02,2.7,.24,4.24,-.02,5.65,-.26,6.74,.073,7.23,-.12,8.5,.09,10,-.045)
 const stretch=1+.019*breath-.088*bell(t,6.93,.16)+hop*.00036-.052*bell(t,7.55,.11)
 const y=918-hop
 const headY=y-511*stretch
 const light=fade(t,6.68,7.03)
 shadow(43,918,469,58,.68-hop*.003)
 shadow(0,914,211,17,.75-hop*.006)
 place(138,y-35,.1+.146*sin(t*3-.71)+.12*light*sin(t*7),.64)
 c.drawImage(rig,756,581,490,673,-130,-650,490,673)
 end()
 place(0,y,0,.761,.757*stretch)
 c.transform(1,0,-lean/493,1,0,0)
 c.drawImage(rig,33,633,609,621,-307,-604,609,621)
 end()
 shadow(lean,headY+122,222,61,.31)
 place(lean,headY,angle,.803)
 c.drawImage(rig,183,0,858,575,-452,-418,858,575)
 c.drawImage(rig,399,575,416,47,-236,157,416,47)
 end()
 const sx=keys(t,0,1150,1.85,992,3.6,239,4.27,25,5.74,-533,6.9,0,8.22,0)+18*sin(4*t)*(1-light)
 const sy=keys(t,0,15,2.34,184,3.39,296,4.27,422,5.74,199,6.9,592)+22*sin(5*t)*(1-light)
 const x=mix(sx,lean*.74,light),h=mix(sy,y-337*stretch,light)
 const flare=bell(t,7.025,.173)
 glow(x,h,240+480*flare,220+432*flare,.42+.38*flare)
 star(x,h,34+2*sin(5*t)+16*light+17*flare, .17*sin(5*t)+tau*fade(t,4.48,5.9),fade(t,1.76,2.08))
 for(let [u,v,z,k,j] of dust.slice(0,54)){
   const age=t-6.82-v*.31
   if(age<0)continue
   const radius=(1-exp(-age*1.63))*(171+z*592)
   spark(radius*cos(tau*u),563+radius*sin(tau*u)*.69-age*105,3+k*12,fade(age,2.9,.1),j+.3*age)
 }
 end()
 let fw=W*(1.05+(1652/camH-1)*.35)
 c.drawImage(leaves,W/2-fw/2-cx*zoom*1.23,H-fw*941/1672+H*(.081-.05*pull+.008*sin(t*2)),fw,fw*941/1672)
 place(W/2,H/2,0,W*.7,H*.77)
 let g=c.createRadialGradient(0,0,.46,0,0,1)
 g.addColorStop(0,'rgba(23,9,49,0)');g.addColorStop(1,'rgba(23,9,49,.39)')
 c.fillStyle=g;c.fillRect(-1,-1,2,2)
 end()
}
async function run(){
 await load()
 if(process.argv[3]==='movie'){
   if(fs.existsSync('Piko-'+H+'p.mp4'))throw Error('Output already exists')
   const ff=spawn('ffmpeg',['-loglevel','error','-n','-f','rawvideo','-pixel_format','rgba','-video_size',W+'x'+H,'-framerate','24','-i','-','-i','score.wav','-c:v','libx264','-preset','veryfast','-crf','15','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-movflags','+faststart','Piko-'+H+'p.mp4'],{stdio:['pipe','inherit','inherit']})
   for(let i=0;i<240;i++){
     frame(i/24)
     if(!ff.stdin.write(canvas.data()))await once(ff.stdin,'drain')
     if(i%24===0)console.log(i,Date.now(),Math.round(process.memoryUsage().rss/1e6))
   }
   ff.stdin.end()
   let [exit]=await once(ff,'close')
   process.exitCode=exit
 }else{
   for(let t of process.argv.slice(3)){
    frame(+t)
    fs.writeFileSync('test-'+t+'.png',canvas.toBuffer('image/png'))
   }
 }
}
run().catch(e=>{console.error(e);process.exitCode=1})
