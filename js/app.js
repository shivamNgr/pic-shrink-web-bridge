'use strict';
const IC=new Image();
const cv=document.getElementById('c'),x=cv.getContext('2d'),DUR=30,P='#8b7cff',OK='#5ee6c4',W='#f4f4fa',G='#9c9fba';
const cl=v=>Math.max(0,Math.min(1,v)),E=v=>1-Math.pow(1-cl(v),4),IO=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2},mix=(a,b,p)=>a+(b-a)*p,go=(t,a,d=.8)=>E((t-a)/d),io=(t,a,d)=>IO((t-a)/d);
function rr(a,b,w,h,r,f,s){x.beginPath();x.roundRect(a,b,Math.max(0,w),Math.max(0,h),Math.max(0,r));if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=2.5;x.stroke()}}
function txt(s,a,b,z,c=W,al='center',w=800){x.font=`${w} ${z}px Manrope,system-ui,sans-serif`;x.fillStyle=c;x.textAlign=al;x.textBaseline='middle';x.fillText(s,a,b)}
function fx(a,dx,dy,k,cx,cy,fn){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(cx+dx,cy+dy);x.scale(k,k);x.translate(-cx,-cy);fn();x.restore()}
let K=1;const rv=(t,at,fn,dy=60)=>{const p=cl((t-at)/.9),e=1-Math.exp(-6*p)*Math.cos(7*p)*(1-p);fx(cl(p*2.5),0,(1-e)*dy,1,0,0,fn)};
/* shadows ignore the canvas transform, so scale them for 4K */
function shade(a,b,w,h,r,f,blur=70,c='#0008'){const k=K;x.save();x.shadowColor=c;x.shadowBlur=blur*k;x.shadowOffsetY=blur*.4*k;rr(a,b,w,h,r,f);x.restore()}
const grad=(a,w)=>{const g=x.createLinearGradient(a,0,a+w,0);g.addColorStop(0,'#9586ff');g.addColorStop(1,'#6a5ae6');return g};
function card(a,b,w,h){shade(a,b,w,h,52,'#181a2b');rr(a,b,w,h,52,0,'#2b2e47')}
function btn(s,a,b,w,h,t,at){const d=cl((t-at)/.35),k=1-.035*Math.sin(d*Math.PI);fx(1,0,0,k,a+w/2,b+h/2,()=>{shade(a,b,w,h,36,grad(a,w),40,'#6a5ae655');txt(s,a+w/2,b+h/2,44)})}
/* touch pointer: glides in, presses at time "at", leaves */
function touch(t,at,x0,y0,x1,y1){const a=go(t,at-1,.3)*(1-cl((t-at-.45)/.3));if(a<=0)return;const p=io(t,at-.9,.8),d=cl((t-at)/.5),px=mix(x0,x1,p),py=mix(y0,y1,p);
 x.save();x.globalAlpha*=a;if(d>0&&d<1){x.strokeStyle=`rgba(255,255,255,${.6*(1-d)})`;x.lineWidth=4;x.beginPath();x.arc(px,py,34+d*70,0,7);x.stroke()}
 x.fillStyle='#ffffff55';x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(px,py,34-7*Math.sin(cl((t-at+.1)/.3)*Math.PI),0,7);x.fill();x.stroke();x.restore()}
function head(t,a,b){[[a,210,84,W,800,.05],[b,310,40,G,600,.3]].forEach(([s,y,z,c,w,at])=>{x.font=`${w} ${z}px Manrope,system-ui,sans-serif`;const ws=s.split(' '),m=ws.map(v=>x.measureText(v).width),sp=z*.26;let px=540-(m.reduce((p,q)=>p+q,0)+sp*(ws.length-1))/2;
 ws.forEach((v,i)=>{x.save();x.beginPath();x.rect(px-8,y-z*.75,m[i]+16,z*1.5);x.clip();txt(v,px,y+(1-go(t,at+i*.07,.7))*z*1.4,z,c,'left',w);x.restore();px+=m[i]+sp})})}
function slider(label,val,y,p){txt(label,130,y,36,W,'left');txt(val,950,y,36,'#b9b0ff','right');rr(130,y+46,820,10,5,'#2e3149');rr(130,y+46,820*p,10,5,P);shade(130+820*p-23,y+28,46,46,23,'#fff',14)}
function icon(cx,cy,s){const r=s*.23;shade(cx-s/2,cy-s/2,s,s,r,'#0d0b22',90,'#6a4cff66');x.save();rr(cx-s/2,cy-s/2,s,s,r);x.clip();x.drawImage(IC,cx-s/2,cy-s/2,s,s);x.restore();rr(cx-s/2,cy-s/2,s,s,r,0,'#ffffff1f')}
/* a drawn document page */
function page(a,b,w,h,o={}){x.save();x.beginPath();x.rect(a,b,w,h);x.clip();x.fillStyle=o.bg||'#e4e0d6';x.fillRect(a,b,w,h);const k=w/600,ink=o.ink||'#2b2b33';
 const T=(s,px,py,z,c=ink,al='left')=>txt(s,a+px*k,b+py*k,z*k,c,al),L=(px,py,n)=>rr(a+px*k,b+py*k,n*k,10*k,5*k,ink+'70');
 x.strokeStyle=ink+'88';x.lineWidth=3*k;x.strokeRect(a+24*k,b+24*k,w-48*k,h-48*k);T('IMPORTANT DOCUMENT',300,90,38,ink,'center');L(150,128,300);
 T('Applicant details',60,205,30);['Name','Date of birth','Address','ID number'].forEach((s,i)=>{T(s,60,260+i*48,23);L(260,255+i*48,270-i%2*60)});
 T('Declaration',60,490,30);for(let i=0;i<4;i++)L(60,535+i*36,i==3?270:480-i%2*30);
 x.strokeStyle='#b5303a';x.lineWidth=5*k;x.beginPath();x.arc(a+450*k,b+730*k,58*k,0,7);x.stroke();T('ORIGINAL',450,730,19,'#b5303a','center');
 x.strokeStyle='#24357a';x.lineWidth=4*k;x.beginPath();x.moveTo(a+70*k,b+730*k);x.bezierCurveTo(a+130*k,b+660*k,a+120*k,b+790*k,a+185*k,b+715*k);x.bezierCurveTo(a+215*k,b+690*k,a+200*k,b+750*k,a+270*k,b+712*k);x.stroke();T('Signature',70,775,20);x.restore()}
const LOOK=[['Original',{}],['Vivid',{bg:'#e4d3bb',ink:'#1d120a'}],['Warm',{bg:'#e8cfa4',ink:'#46301c'}],['Cool',{bg:'#c4d0dc',ink:'#1f2c40'}],['B&W',{bg:'#f4f4f4',ink:'#050505'}]];

const S=[
[0,t=>{const p=go(t,.1,1.4);fx(p,0,(1-p)*30,mix(.9,1,p),540,780,()=>icon(540,780,380));rv(t,.7,()=>txt('Pic Shrink',540,1130,112));rv(t,1,()=>txt('Doc Scanner',540,1235,46,G,'center',600))}],
[3.5,t=>{rv(t,.1,()=>txt('Your documents,',540,860,92));rv(t,.35,()=>txt('ready to send.',540,975,92,'#a99fff'));rv(t,.9,()=>txt('Processed entirely on your device',540,1130,38,G,'center',600))}],
[6.5,t=>{head(t,'Add your pages','Capture with the camera or pick from gallery');rv(t,.25,()=>{card(90,660,900,720);txt('Add photos',140,750,50,W,'left');
 [['Camera',140],['Gallery',560]].forEach(([s,a],i)=>rv(t,.5+i*.12,()=>{const on=!i&&t>2;rr(a,830,380,350,40,on?'#2b2857':'#212439',on?P:'#343855');const c=a+190;x.strokeStyle='#b9b0ff';x.lineWidth=9;x.lineJoin='round';
  rr(c-55,918,110,86,18,0,'#b9b0ff');x.beginPath();if(!i)x.arc(c,961,23,0,7);else{x.moveTo(c-46,993);x.lineTo(c-5,950);x.lineTo(c+22,978);x.lineTo(c+46,960)}x.stroke();txt(s,c,1100,42)}));
 rr(140,1220,800,112,34,'#212439');txt('Cancel',540,1277,38,G)},90);touch(t,2,760,1500,330,1010)}],
[10,t=>{head(t,'Crop with precision','Straighten and trim every page');const s=io(t,.8,1.3),c=io(t,1.3,1.2);rv(t,.2,()=>{card(90,450,900,1240);
 x.save();x.translate(540,900);x.rotate(.09*(1-s));page(-300,-390,600,780);x.restore();
 const a=mix(215,258,c),b=mix(485,535,c),w=mix(650,564,c),h=mix(830,730,c);x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(a,b,w,h);x.lineWidth=1.5;x.strokeStyle='#ffffff66';for(let i=1;i<3;i++){x.strokeRect(a+w*i/3,b,0,h);x.strokeRect(a,b+h*i/3,w,0)}
 for(const [u,v] of [[0,0],[1,0],[0,1],[1,1]])rr(a+w*u-18,b+h*v-18,36,36,11,'#fff');
 slider('Tilt',Math.round(5*(1-s))+'°',1350,mix(.64,.5,s));btn('Done',340,1500,400,110,t,2.8)},90);touch(t,2.8,800,1750,620,1555)}],
[13.5,t=>{head(t,'Smaller files','Control quality and dimensions');const s=io(t,.9,1.8);rv(t,.2,()=>{card(90,450,900,1240);page(140,500,800,520);
 slider('Quality',Math.round(mix(100,60,s))+'%',1085,mix(1,.6,s));txt('File size',540,1225,32,G,'center',600);txt(Math.round(mix(773,214,s))+' KB',540,1320,112);
 rr(130,1405,820,10,5,'#2e3149');rr(130,1405,mix(820,227,s),10,5,OK);rv(t,2.7,()=>txt('72% smaller',540,1470,40,OK),20);txt('Example values',540,1673,22,G,'center',600);btn('Compress & resize',140,1540,800,112,t,3.3)},90);touch(t,3.3,850,1780,660,1596)}],
[17.5,t=>{head(t,'Enhance readability','Filters and fine adjustments');const step=Math.max(0,t-.7)/.75,n=Math.min(4,Math.floor(step)),p=io(step%1,0,.6);rv(t,.2,()=>{card(90,450,900,1240);
 page(140,500,800,620,LOOK[Math.max(0,n-1)][1]);x.save();x.globalAlpha*=n?p:1;page(140,500,800,620,LOOK[n][1]);x.restore();
 LOOK.forEach(([s,o],i)=>{const a=140+i*165;page(a,1155,140,140,o);rr(a,1155,140,140,14,0,i==n?P:'#343855');txt(s,a+70,1335,28,i==n?W:G)});
 ['Brightness','Contrast','Saturation'].forEach((s,i)=>{const v=.5+.1*(i<2?io(t,1+i*.4,1):0);slider(s,Math.round(v*200),1400+i*90,v)})},90)}],
[21,t=>{head(t,'Create one PDF','Combine all your pages');const m=io(t,1.3,.9);rv(t,.2,()=>{card(90,450,900,1240);
 [0,1].forEach(i=>rv(t,.35+i*.15,()=>{x.save();x.translate(mix(330+i*420,540,m),830);x.rotate((i?.04:-.04)*(1-m));shade(-170,-230,340,460,6,'#cfc8bd',40);page(-170,-230,340,460);x.restore()},70));
 rv(t,2,()=>{rr(385,1015,310,86,24,'#e5484d');txt('PDF, 2 pages',540,1059,34)},20);
 [['Page size','A4',140],['Orientation','Auto',555]].forEach(([l,v,a],i)=>rv(t,.6+i*.1,()=>{txt(l,a,1210,32,G,'left',600);rr(a,1245,385,108,28,'#10121f','#2b2e47');txt(v,a+36,1301,40,W,'left')}));
 btn('Create PDF',140,1480,800,128,t,3)},90);touch(t,3,850,1780,660,1545)}],
[25,t=>{rv(t,.05,()=>{card(120,650,840,620);x.beginPath();x.arc(540,820,88,0,7);x.fillStyle='#1c3a3e';x.fill();const p=io(t,.3,.6);
 x.strokeStyle=OK;x.lineWidth=16;x.lineCap='round';x.lineJoin='round';x.setLineDash([170,400]);x.lineDashOffset=170*(1-p);x.beginPath();x.moveTo(500,822);x.lineTo(529,851);x.lineTo(584,794);if(p>0)x.stroke();x.setLineDash([]);
 txt('PDF saved',540,985,64);txt('Downloads / PicShrink',540,1065,36,G,'center',600);btn('Share',170,1130,740,104,t,9)},60)}],
[27,t=>{rv(t,.05,()=>icon(540,600,300),30);rv(t,.25,()=>{txt('Pic Shrink',540,910,108);txt('Doc Scanner',540,1010,46,G,'center',600)});rv(t,.55,()=>txt('Scan, compress and create PDFs.',540,1180,42,W,'center',600));
 rv(t,.75,()=>txt('Your files stay on your device.',540,1250,42,OK,'center',600));rv(t,1.3,()=>txt('Made in India 🇮🇳',540,1420,34,G,'center',600))}]];
let VW=1080,VH=1920,DPR=1,DOCK=0;
const TR=['','zoom','slide','iris','flip','sweep','slide','iris','zoom'];
function draw(t){let i=S.length-1;while(S[i][0]>t)i--;const l=t-S[i][0];
 const top=30*DPR,av=VH-DOCK-top,s=Math.min(VW/990,av/1610),ox=VW/2-540*s,oy=top+(av-1580*s)/2-150*s;K=s;
 x.setTransform(1,0,0,1,0,0);x.fillStyle='#0b0a1c';x.fillRect(0,0,VW,VH);
 [[.2,.25,'139,124,255',.26],[.85,.7,'94,230,196',.1],[.5,1,'139,124,255',.2]].forEach(([u,v,c,a],n)=>{const gx=VW*(u+.12*Math.sin(t*.21+n*2)),gy=VH*(v+.08*Math.cos(t*.21+n)),r=Math.max(VW,VH)*.55,g=x.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,VW,VH)});
 for(let n=0;n<34;n++){const h=(n*.618)%1,y=VH*(1-(((t/DUR)*(1+n%3)+n*.137)%1));dot(VW*h+Math.sin(t*.6+n)*14*DPR,y,(1+n%3*.7)*DPR,`rgba(190,180,255,${.12+.2*h})`)}
 const bw=Math.min(VW-24*DPR,460*DPR),sw=bw/S.length;S.forEach(([a],n)=>{const end=n<S.length-1?S[n+1][0]:DUR,px=(VW-bw)/2+n*sw;rr(px,10*DPR,sw-4*DPR,3*DPR,2*DPR,'#ffffff2a');rr(px,10*DPR,(sw-4*DPR)*cl((t-a)/(end-a)),3*DPR,2*DPR,'#fff')});
 x.setTransform(s,0,0,s,ox,oy);
 const run=(n,u)=>{x.save();S[n][1](u);x.restore()};
 if(!i||l>=.8){run(i,l);return}
 const p=IO(l/.8),d=S[i][0]-S[i-1][0],o=()=>run(i-1,d),n=()=>run(i,l),m=TR[i],wide=VW/s;
 if(m==='zoom'){fx(1-p,0,0,1+p*.4,540,960,o);fx(p,0,0,.72+.28*p,540,960,n)}
 else if(m==='slide'){fx(1-p,-p*wide*.7,0,1-.15*p,540,960,o);fx(cl(p*2),(1-p)*wide,0,.85+.15*p,540,960,n)}
 else if(m==='iris'){fx(1-p,0,0,1-.1*p,540,960,o);const r=p*Math.hypot(VW,VH)/s;x.save();x.beginPath();x.arc(540,1100,r,0,7);x.fillStyle='#100e28';x.fill();x.clip();n();x.restore();x.strokeStyle=`rgba(139,124,255,${1-p})`;x.lineWidth=30*(1-p)+2;x.beginPath();x.arc(540,1100,r,0,7);x.stroke()}
 else if(m==='flip'){const c=Math.cos(p*3.14159);x.save();x.translate(540,960);x.transform(Math.max(.001,Math.abs(c)),(c>0?1:-1)*.12*(1-Math.abs(c)),0,1,0,0);x.translate(-540,-960);c>0?o():n();x.restore()}
 else{const e=mix(540-wide/2-500,540+wide/2+500,p),half=(left,fn)=>{x.save();x.beginPath();const f=left?-9000:9000;x.moveTo(f,-3000);x.lineTo(e+600,-3000);x.lineTo(e-600,4500);x.lineTo(f,4500);x.clip();fn();x.restore()};half(false,o);half(true,n);
  for(const [w,c] of [[60,'#8b7cff55'],[8,'#5ee6c4']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(e+600,-3000);x.lineTo(e-600,4500);x.stroke()}}}
function dot(a,b,r,c){x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=c;x.fill()}
/* runtime */
const audio=document.getElementById('music'),snd=document.getElementById('sound'),cta=document.getElementById('cta');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let base=performance.now(),raf,T=still?29:0;
function size(){DPR=Math.min(devicePixelRatio||1,2);VW=cv.width=innerWidth*DPR;VH=cv.height=innerHeight*DPR;DOCK=(innerHeight-cta.getBoundingClientRect().top)*DPR;draw(T)}
function loop(now){T=audio.paused?((now-base)/1000)%DUR:audio.currentTime%DUR;T=Math.max(0,T);draw(T);cta.classList.toggle('hl',T>27.5);raf=requestAnimationFrame(loop)}
function label(){const on=!audio.paused;snd.textContent=on?'Music on':'Play music';snd.setAttribute('aria-pressed',on)}
snd.onclick=async()=>{if(audio.paused){audio.currentTime=T;try{await audio.play()}catch(e){}}else{base=performance.now()-audio.currentTime*1000;audio.pause()}label()};
let resume=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=!audio.paused;audio.pause();cancelAnimationFrame(raf)}else{base=performance.now()-T*1000;if(resume)audio.play().catch(()=>{});label();if(!still)raf=requestAnimationFrame(loop)}});
addEventListener('resize',size);
function start(){size();if(!still){base=performance.now();raf=requestAnimationFrame(loop)}}
IC.onload=IC.onerror=()=>Promise.race([Promise.all([document.fonts.load('800 50px Manrope'),document.fonts.load('600 50px Manrope')]),new Promise(r=>setTimeout(r,1500))]).then(start,start);IC.src='assets/icon.webp';
