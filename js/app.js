'use strict';
const IC=new Image();
const cv=document.getElementById('c'),x=cv.getContext('2d'),DUR=30,P='#d65332',OK='#527b55',W='#25251f',G='#747166';
const cl=v=>Math.max(0,Math.min(1,v)),E=v=>1-Math.pow(1-cl(v),4),IO=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2},mix=(a,b,p)=>a+(b-a)*p,go=(t,a,d=.8)=>E((t-a)/d),io=(t,a,d)=>IO((t-a)/d);
function rr(a,b,w,h,r,f,s){x.beginPath();x.roundRect(a,b,Math.max(0,w),Math.max(0,h),Math.max(0,r));if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=2.5;x.stroke()}}
function txt(s,a,b,z,c=W,al='center',w=800){x.font=`${w} ${z}px Manrope,system-ui,sans-serif`;x.fillStyle=c;x.textAlign=al;x.textBaseline='middle';x.fillText(s,a,b)}
function fx(a,dx,dy,k,cx,cy,fn){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(cx+dx,cy+dy);x.scale(k,k);x.translate(-cx,-cy);fn();x.restore()}
let K=1;const rv=(t,at,fn,dy=60)=>{const p=cl((t-at)/.9),e=1-Math.exp(-6*p)*Math.cos(7*p)*(1-p);fx(cl(p*2.5),0,(1-e)*dy,1,0,0,fn)};
/* shadows ignore the canvas transform, so scale them for 4K */
function shade(a,b,w,h,r,f,blur=70,c='#0008'){const k=K;x.save();x.shadowColor=c;x.shadowBlur=blur*k;x.shadowOffsetY=blur*.4*k;rr(a,b,w,h,r,f);x.restore()}
const grad=(a,w)=>{const g=x.createLinearGradient(a,0,a+w,0);g.addColorStop(0,'#e36b48');g.addColorStop(1,'#bd492f');return g};
function card(a,b,w,h){shade(a,b,w,h,52,'#fbf9f3',42,'#51432b22');rr(a,b,w,h,52,0,'#d8d1c4')}
function btn(s,a,b,w,h,t,at){const d=cl((t-at)/.35),k=1-.035*Math.sin(d*Math.PI);fx(1,0,0,k,a+w/2,b+h/2,()=>{shade(a,b,w,h,36,grad(a,w),40,'#6a5ae655');txt(s,a+w/2,b+h/2,44)})}
/* touch pointer: glides in, presses at time "at", leaves */
function touch(t,at,x0,y0,x1,y1){const a=go(t,at-1,.3)*(1-cl((t-at-.45)/.3));if(a<=0)return;const p=io(t,at-.9,.8),d=cl((t-at)/.5),px=mix(x0,x1,p),py=mix(y0,y1,p);
 x.save();x.globalAlpha*=a;if(d>0&&d<1){x.strokeStyle=`rgba(255,255,255,${.6*(1-d)})`;x.lineWidth=4;x.beginPath();x.arc(px,py,34+d*70,0,7);x.stroke()}
 x.fillStyle='#d6533222';x.strokeStyle='#d65332';x.lineWidth=4;x.beginPath();x.arc(px,py,34-7*Math.sin(cl((t-at+.1)/.3)*Math.PI),0,7);x.fill();x.stroke();x.restore()}
function head(t,a,b){[[a,210,84,W,800,.05],[b,310,40,G,600,.3]].forEach(([s,y,z,c,w,at])=>{x.font=`${w} ${z}px Manrope,system-ui,sans-serif`;const ws=s.split(' '),m=ws.map(v=>x.measureText(v).width),sp=z*.26;let px=540-(m.reduce((p,q)=>p+q,0)+sp*(ws.length-1))/2;
 ws.forEach((v,i)=>{x.save();x.beginPath();x.rect(px-8,y-z*.75,m[i]+16,z*1.5);x.clip();txt(v,px,y+(1-go(t,at+i*.07,.7))*z*1.4,z,c,'left',w);x.restore();px+=m[i]+sp})})}
function slider(label,val,y,p){txt(label,130,y,36,W,'left');txt(val,950,y,36,'#786ce9','right');rr(130,y+46,820,10,5,'#d8d1c4');rr(130,y+46,820*p,10,5,P);shade(130+820*p-23,y+28,46,46,23,'#fff',14)}
function icon(cx,cy,s){const r=s*.23;shade(cx-s/2,cy-s/2,s,s,r,'#ffffff',90,'#6a4cff66');x.save();rr(cx-s/2,cy-s/2,s,s,r);x.clip();x.drawImage(IC,cx-s/2,cy-s/2,s,s);x.restore();rr(cx-s/2,cy-s/2,s,s,r,0,'#ffffff99')}
/* a drawn document page */
function page(a,b,w,h,o={}){x.save();x.beginPath();x.rect(a,b,w,h);x.clip();x.fillStyle=o.bg||'#f1eee7';x.fillRect(a,b,w,h);const k=w/600,ink=o.ink||'#2b2b33';
 const T=(s,px,py,z,c=ink,al='left')=>txt(s,a+px*k,b+py*k,z*k,c,al),L=(px,py,n)=>rr(a+px*k,b+py*k,n*k,10*k,5*k,ink+'70');
 x.strokeStyle=ink+'88';x.lineWidth=3*k;x.strokeRect(a+24*k,b+24*k,w-48*k,h-48*k);T('IMPORTANT DOCUMENT',300,90,38,ink,'center');L(150,128,300);
 T('Applicant details',60,205,30);['Name','Date of birth','Address','ID number'].forEach((s,i)=>{T(s,60,260+i*48,23);L(260,255+i*48,270-i%2*60)});
 T('Declaration',60,490,30);for(let i=0;i<4;i++)L(60,535+i*36,i==3?270:480-i%2*30);
 x.strokeStyle='#c34c59';x.lineWidth=5*k;x.beginPath();x.arc(a+450*k,b+730*k,58*k,0,7);x.stroke();T('ORIGINAL',450,730,19,'#c34c59','center');
 x.strokeStyle='#59658b';x.lineWidth=4*k;x.beginPath();x.moveTo(a+70*k,b+730*k);x.bezierCurveTo(a+130*k,b+660*k,a+120*k,b+790*k,a+185*k,b+715*k);x.bezierCurveTo(a+215*k,b+690*k,a+200*k,b+750*k,a+270*k,b+712*k);x.stroke();T('Signature',70,775,20);x.restore()}
const LOOK=[['Original',{}],['Vivid',{bg:'#e4d3bb',ink:'#1d120a'}],['Warm',{bg:'#e8cfa4',ink:'#46301c'}],['Cool',{bg:'#c4d0dc',ink:'#1f2c40'}],['B&W',{bg:'#f4f4f4',ink:'#050505'}]];

function toolRow(y,title,sub,mark,selected=false){
 rr(130,y,820,142,28,selected?'#f2d9d0':'#fbf9f3',selected?'#d65332':'#d8d1c4');
 rr(154,y+25,92,92,25,'#f5e2d8');
 txt(mark,200,y+71,43,'#d65332');
 txt(title,280,y+57,36,W,'left',800);
 txt(sub,280,y+98,23,G,'left',600);
 txt('›',900,y+72,42,G);
}
function thumb(x0,y0,w,h,variant=0){
 rr(x0,y0,w,h,12,variant%2?'#e9e3d8':'#f5e2d8','#d8d1c4');
 x.save();x.translate(x0+w/2,y0+h/2);x.scale(w/600,h/780);page(-300,-390,600,780,{bg:variant%2?'#e9e3d8':'#fffdf8',ink:'#514b40'});x.restore();
}
function fileRow(y,name,meta,num){
 rr(150,y,780,105,20,'#fffdf8','#d8d1c4');
 thumb(168,y+12,78,80,num);
 txt(name,270,y+42,27,W,'left',800);txt(meta,270,y+76,21,G,'left',600);
 rr(830,y+31,65,42,16,'#e5f0e5');txt('✓',862,y+52,26,OK);
}
const S=[
[0,t=>{const p=go(t,.1,1.4);fx(p,0,(1-p)*30,mix(.9,1,p),540,780,()=>icon(540,780,380));rv(t,.7,()=>txt('Pic Shrink',540,1130,112));rv(t,1,()=>txt('Image Tools',540,1235,46,G,'center',600))}],
[3.3,t=>{rv(t,.1,()=>txt('Everything you need',540,760,76));rv(t,.35,()=>txt('for your documents.',540,865,76,P));rv(t,.9,()=>txt('One simple workspace for images and PDFs',540,1010,32,G,'center',600));rv(t,1.4,()=>txt('Private by design · On-device processing',540,1090,28,OK,'center',600))}],
[6.2,t=>{head(t,'Choose your tool','Five focused tools in one place');rv(t,.2,()=>{card(90,410,900,1260);toolRow(470,'Compress & Resize','Quality, dimensions, crop and filters','↘',true);toolRow(635,'Image to PDF','Combine photos with page settings','PDF');toolRow(800,'Edit PDF','Reorder, crop and resize pages','✎');toolRow(965,'View PDF','Read, zoom and share documents','▤');toolRow(1130,'PDF to Image','Export selected pages as JPG or PNG','▧');txt('PROJECTS',170,1375,22,G,'left',800);txt('SETTINGS',910,1375,22,G,'right',800)},80)}],
[10,t=>{head(t,'Compress & resize','Add multiple images from camera or gallery');rv(t,.2,()=>{card(90,410,900,1280);txt('Add your images',150,485,35,W,'left');fileRow(535,'Receipt_01.jpg','2.4 MB · 3024 × 4032',0);fileRow(655,'Document_02.png','1.8 MB · 2480 × 3508',1);fileRow(775,'Notes_03.jpg','3.1 MB · 3000 × 4000',2);txt('QUALITY',150,945,25,G,'left');slider('Quality','72%',1000,.72);txt('DIMENSIONS (PX)',150,1120,25,G,'left');rr(150,1160,365,80,18,'#fffdf8','#d8d1c4');rr(555,1160,365,80,18,'#fffdf8','#d8d1c4');txt('Width  1600',332,1200,25,W);txt('Height  2133',737,1200,25,W);rr(150,1280,780,75,18,'#f5e2d8');txt('Crop   ·   Filters   ·   JPG / WebP / PNG',540,1318,27,P);btn('Compress & resize',150,1410,780,115,t,2.1)},90);touch(t,2.1,830,1660,520,1465)}],
[13.8,t=>{head(t,'Crop and enhance','Fine-tune every image before exporting');rv(t,.2,()=>{card(90,410,900,1280);thumb(180,480,720,600,1);rr(235,535,610,490,0,0,'#d65332');for(let i=1;i<3;i++){x.strokeStyle='#d6533270';x.lineWidth=2;x.beginPath();x.moveTo(235+610*i/3,535);x.lineTo(235+610*i/3,1025);x.moveTo(235,535+490*i/3);x.lineTo(845,535+490*i/3);x.stroke()}txt('FILTER PRESETS',150,1155,24,G,'left');['Original','Vivid','Warm','B&W','Noir'].forEach((v,i)=>{rr(150+i*158,1200,140,75,16,i===2?'#f2d9d0':'#e9e3d8',i===2?P:'#d8d1c4');txt(v,220+i*158,1238,22,i===2?P:W)});slider('Brightness','108',1340,.58);slider('Contrast','104',1450,.54)},90);touch(t,2,850,1550,780,1015)}],
[17.1,t=>{head(t,'Build a PDF','Arrange pages and choose your output');rv(t,.2,()=>{card(90,410,900,1280);txt('Your PDF pages',150,485,35,W,'left');[0,1,2].forEach((n)=>{const px=155+n*285;thumb(px,555,245,350,n);rr(px,555,245,350,12,0,'#d8d1c4');txt('≡',px+215,935,32,G);txt('PAGE '+(n+1),px+122,975,22,G)});txt('Page size',150,1080,25,G,'left');rr(150,1120,350,80,18,'#fffdf8','#d8d1c4');txt('A4',325,1160,28,W);txt('Quality',560,1080,25,G,'left');rr(560,1120,360,80,18,'#fffdf8','#d8d1c4');txt('High',740,1160,28,W);btn('Create PDF',150,1290,770,110,t,2.1);txt('Save · Share · Export',540,1470,27,OK)},90);touch(t,2.1,830,1660,540,1340)}],
[20.7,t=>{head(t,'Work with PDFs','Edit pages or export them as images');rv(t,.2,()=>{card(90,410,900,1280);toolRow(470,'Edit PDF','Reorder · Crop · Resize','✎',true);toolRow(635,'View PDF','Pinch to zoom · Share','▤');toolRow(800,'PDF to Image','Choose pages · JPG or PNG','▧');txt('OUTPUT PREVIEW',150,1015,25,G,'left');[0,1].forEach(n=>{thumb(190+n*380,1060,300,360,n);txt(n?'PAGE 2':'PAGE 1',340+n*380,1450,22,G)});txt('Export selected pages at your chosen resolution',540,1530,24,G)},90)}],
[24.1,t=>{head(t,'Your files stay yours','Private by design');rv(t,.2,()=>{card(120,540,840,860);rr(390,650,300,300,150,'#e5f0e5');x.strokeStyle=OK;x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(465,805);x.lineTo(520,860);x.lineTo(625,735);x.stroke();txt('100% ON DEVICE',540,1050,42,OK);txt('Processing happens on your device.',540,1130,31,W);txt('Save projects and return to your work.',540,1210,27,G);rr(220,1300,640,80,20,'#f5e2d8');txt('No account · No cloud upload',540,1340,28,P)},60)}],
[27,t=>{rv(t,.05,()=>icon(540,600,300),30);rv(t,.25,()=>{txt('Pic Shrink',540,910,108);txt('Scan · Compress · Create PDFs',540,1010,42,G,'center',600)});rv(t,.75,()=>txt('A complete image and PDF toolkit.',540,1170,36,W,'center',600));rv(t,1.3,()=>txt('Download free on Google Play',540,1280,35,P,'center',800))}]
];
let VW=1080,VH=1920,DPR=1,DOCK=0;
const TR=['','zoom','slide','iris','flip','sweep','slide','iris','zoom'];
function draw(t){let i=S.length-1;while(S[i][0]>t)i--;const l=t-S[i][0];
 const top=30*DPR,av=VH-DOCK-top,s=Math.min(VW/990,av/1610),ox=VW/2-540*s,oy=top+(av-1580*s)/2-150*s;K=s;
 x.setTransform(1,0,0,1,0,0);x.fillStyle='#f2efe7';x.fillRect(0,0,VW,VH);
 [[.2,.25,'139,124,255',.26],[.85,.7,'94,230,196',.1],[.5,1,'139,124,255',.2]].forEach(([u,v,c,a],n)=>{const gx=VW*(u+.12*Math.sin(t*.21+n*2)),gy=VH*(v+.08*Math.cos(t*.21+n)),r=Math.max(VW,VH)*.55,g=x.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,VW,VH)});
 for(let n=0;n<34;n++){const h=(n*.618)%1,y=VH*(1-(((t/DUR)*(1+n%3)+n*.137)%1));dot(VW*h+Math.sin(t*.6+n)*14*DPR,y,(1+n%3*.7)*DPR,`rgba(190,180,255,${.12+.2*h})`)}
 const bw=Math.min(VW-24*DPR,460*DPR),sw=bw/S.length;S.forEach(([a],n)=>{const end=n<S.length-1?S[n+1][0]:DUR,px=(VW-bw)/2+n*sw;rr(px,10*DPR,sw-4*DPR,3*DPR,2*DPR,'#d7dbe7');rr(px,10*DPR,(sw-4*DPR)*cl((t-a)/(end-a)),3*DPR,2*DPR,'#fff')});
 x.setTransform(s,0,0,s,ox,oy);
 const run=(n,u)=>{x.save();S[n][1](u);x.restore()};
 if(!i||l>=.8){run(i,l);return}
 const p=IO(l/.8),d=S[i][0]-S[i-1][0],o=()=>run(i-1,d),n=()=>run(i,l),m=TR[i],wide=VW/s;
 if(m==='zoom'){fx(1-p,0,0,1+p*.4,540,960,o);fx(p,0,0,.72+.28*p,540,960,n)}
 else if(m==='slide'){fx(1-p,-p*wide*.7,0,1-.15*p,540,960,o);fx(cl(p*2),(1-p)*wide,0,.85+.15*p,540,960,n)}
 else if(m==='iris'){fx(1-p,0,0,1-.1*p,540,960,o);const r=p*Math.hypot(VW,VH)/s;x.save();x.beginPath();x.arc(540,1100,r,0,7);x.fillStyle='#100e28';x.fill();x.clip();n();x.restore();x.strokeStyle=`rgba(214,83,50,${1-p})`;x.lineWidth=30*(1-p)+2;x.beginPath();x.arc(540,1100,r,0,7);x.stroke()}
 else if(m==='flip'){const c=Math.cos(p*3.14159);x.save();x.translate(540,960);x.transform(Math.max(.001,Math.abs(c)),(c>0?1:-1)*.12*(1-Math.abs(c)),0,1,0,0);x.translate(-540,-960);c>0?o():n();x.restore()}
 else{const e=mix(540-wide/2-500,540+wide/2+500,p),half=(left,fn)=>{x.save();x.beginPath();const f=left?-9000:9000;x.moveTo(f,-3000);x.lineTo(e+600,-3000);x.lineTo(e-600,4500);x.lineTo(f,4500);x.clip();fn();x.restore()};half(false,o);half(true,n);
  for(const [w,c] of [[60,'#8b7cff55'],[8,'#5ee6c4']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(e+600,-3000);x.lineTo(e-600,4500);x.stroke()}}}
function dot(a,b,r,c){x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=c;x.fill()}
/* runtime */
const audio=document.getElementById('music'),snd=document.getElementById('sound'),cta=document.getElementById('cta');
let base=performance.now(),raf,T=0;
function size(){DPR=Math.min(devicePixelRatio||1,2);VW=cv.width=innerWidth*DPR;VH=cv.height=innerHeight*DPR;DOCK=(innerHeight-cta.getBoundingClientRect().top)*DPR;draw(T)}
function loop(now){T=((now-base)/1000)%DUR;T=Math.max(0,T);draw(T);raf=requestAnimationFrame(loop)}
function label(){const on=!audio.paused;snd.setAttribute('aria-pressed',on);snd.querySelector('.sound-label').textContent=on?'On':'Music'}
snd.onclick=async()=>{if(audio.paused){audio.currentTime=T;try{await audio.play()}catch(e){}}else{base=performance.now()-audio.currentTime*1000;audio.pause()}label()};
let resume=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=!audio.paused;audio.pause();cancelAnimationFrame(raf)}else{base=performance.now()-T*1000;if(resume)audio.play().catch(()=>{});label();raf=requestAnimationFrame(loop)}});
addEventListener('resize',size);
function start(){size();base=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
IC.onload=IC.onerror=()=>Promise.race([Promise.all([document.fonts.load('800 50px Manrope'),document.fonts.load('600 50px Manrope')]),new Promise(r=>setTimeout(r,1500))]).then(start,start);IC.src='assets/icon.webp';
