// 공통 엔진: 화면, 소리, 음성, 5판 진행, 도움 손
let W=360,H=240,K=3,PT=false,cv,cx,S={},GV={},T=0,cur=null,R=0,lock=true,playing=false,tok=0,idle=0,shake=0;
let tweens=[],timers=[],parts=[],pops=[];
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[ri(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const col=(i,n,m=0,w=W)=>m+(w-2*m)*(i+.5)/n; // n칸 중 i번째 가운데
const store={get(k,d){try{const v=localStorage.getItem('korail2_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('korail2_'+k,JSON.stringify(v))}catch(e){}}};
const opt={voice:store.get('voice','f'),music:store.get('music',true)};
let stars=store.get('stars',{});

/* ── 소리: 8비트 합성음 ── */
let AC=null,mainG,musG,nbuf;
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const c=AC.createDynamicsCompressor();c.connect(AC.destination);mainG=AC.createGain();mainG.gain.value=.5;mainG.connect(c);musG=AC.createGain();musG.gain.value=.16;musG.connect(c);nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nbuf.getChannelData(0);let h=0;for(let i=0;i<d.length;i++){if(i%3==0)h=Math.random()*2-1;d[i]=h}}catch(e){return null}}if(AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function tone(type,f0,f1,d,v=.3,at=0,out){if(!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(out||mainG);o.start(t);o.stop(t+d+.03)}
function nz(d,f0,f1,v=.3,at=0,type='bandpass',q=1){if(!AC)return;const t=AC.currentTime+at,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nbuf;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(Math.max(40,f1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(g);g.connect(mainG);s.start(t);s.stop(t+d)}
const seq=(ty,fs,st,d,v=.2)=>fs.forEach((f,i)=>f&&tone(ty,f,f,d,v,i*st));
const midi=n=>440*2**((n-69)/12);
const SFX={
 coin(){tone('square',988,988,.08,.2);tone('square',1319,1319,.35,.2,.08)},
 start(){seq('square',[392,523,659,784],.09,.16)},
 ok(){seq('square',[523,659,784,1047],.08,.2,.2);seq('triangle',[262,330,392,523],.08,.25,.3)},
 clear(){seq('square',[523,523,523,659,784,0,659,784,1047],.12,.22,.2);seq('triangle',[131,0,196,0,262,0,196,262,262],.12,.25,.35);[0,.3,.6,.9].forEach(a=>nz(.3,4000,1000,.1,a))},
 no(){tone('triangle',300,220,.16,.3);tone('triangle',240,170,.22,.3,.16)},
 tap(){tone('square',700,900,.05,.12)},pick(){tone('triangle',420,640,.09,.3)},drop(){tone('triangle',500,260,.1,.35);nz(.05,900,400,.15)},snap(){nz(.04,3000,2000,.3);tone('square',880,1175,.09,.15,.03)},
 pop(){tone('sine',380+Math.random()*300,1500,.08,.5);nz(.04,3000,6000,.2)},
 crack(){nz(.07,2600,900,.5,0,'bandpass',3);nz(.05,1800,700,.4,.06,'bandpass',3)},hatch(){SFX.crack();seq('triangle',[784,988,1175,1568],.07,.14,.3)},
 chug(){nz(.13,500,250,.5);nz(.09,900,500,.25,.13)},whistle(){[740,932].forEach(f=>{tone('square',f,f,.22,.1);tone('square',f,f,.5,.1,.3)})},ding(){tone('triangle',1319,1319,.5,.35);tone('triangle',1047,1047,.7,.35,.25)},
 launch(){tone('sine',300,1500,.4,.22)},boom(){nz(.7,1400,90,.6,0,'lowpass');nz(.4,5000,2500,.12,.12)},crackle(){for(let i=0;i<7;i++)nz(.03,5000,4000,.2,.1+i*.06)},
 chomp(){nz(.06,900,400,.5);tone('square',220,140,.07,.2);nz(.06,1000,400,.5,.14);tone('square',240,150,.07,.2,.14)},burp(){tone('sawtooth',130,85,.3,.2)},
 squeak(){tone('sine',900+Math.random()*500,1500+Math.random()*400,.09,.14)},sparkle(){[0,.05,.1,.15].forEach((a,i)=>tone('triangle',1568*(1+i*.2),0,.16,.16,a))},boo(){tone('triangle',330,520,.18,.35);tone('triangle',520,390,.25,.35,.18)},
 kick(){tone('sine',170,45,.25,.9);nz(.03,1500,600,.3)},cym(){nz(.6,8000,6000,.4,0,'highpass')},shaker(){nz(.06,6500,6000,.4);nz(.08,6500,6000,.4,.1)},bell(){tone('sine',1568,1568,.9,.35);tone('sine',3140,3140,.4,.12)},
 splash(){nz(.35,900,3200,.45);tone('sine',500,180,.2,.25)},quack(){tone('sawtooth',480,360,.1,.16);tone('sawtooth',450,330,.13,.16,.13)},
 crunch(){nz(.08,2200+Math.random()*900,1300,.22)},stamp(){tone('sine',140,60,.12,.8);nz(.05,700,300,.35)},water(){for(let i=0;i<6;i++)tone('sine',600+Math.random()*700,1200+Math.random()*600,.06,.13,i*.07);nz(.45,3500,2500,.1)},grow(){tone('triangle',262,784,.35,.3)},
 thud(){tone('sine',150,50,.2,.9);nz(.08,500,150,.4)},brush(){nz(.16,1800,3200,.22);tone('triangle',pick([523,587,659,784]),0,.16,.25,.05)},roll(){nz(.7,180,260,.55,0,'lowpass')},pins(){for(let i=0;i<7;i++){tone('triangle',500+Math.random()*700,300,.07,.3,i*.045);nz(.04,2500,1200,.25,i*.05)}},
 ping(){tone('square',480,480,.06,.25)},pong(){tone('square',240,240,.08,.25)},wall(){tone('square',360,360,.04,.18)},flip(){nz(.07,1500,3500,.25);tone('triangle',500,700,.06,.2)},match(){seq('square',[659,880],.09,.2)},
 catch(){tone('square',520,1040,.1,.18)},hop(){tone('square',260,620,.14,.16)},reel(){for(let i=0;i<6;i++)nz(.025,2500,2000,.3,i*.05)},plop(){tone('sine',260,90,.12,.6);nz(.12,1200,500,.2,.05)},
 engine(){tone('sawtooth',80,190,.3,.22);nz(.2,300,500,.2)},honk(){tone('square',392,392,.1,.13);tone('square',392,392,.18,.13,.15)},scoop(){tone('triangle',330,200,.14,.4);tone('sine',800,1100,.08,.15,.1)},munch(){tone('square',pick([330,370,415]),180,.06,.18)},
 motor(){tone('sawtooth',110,120,.2,.1)},grab(){nz(.05,2500,1000,.4);tone('square',180,120,.08,.25,.04)},beep(){tone('square',880,880,.12,.2)},blast(){nz(1.4,200,1500,.7,0,'lowpass');tone('sawtooth',60,240,1.2,.2)},
 inflate(){tone('sine',240,300,.09,.2);nz(.09,1200,1700,.12)},bang(){nz(.2,2500,300,.7);tone('sine',200,60,.12,.5)},star(){tone('square',1047,1568,.1,.14);tone('triangle',2093,0,.2,.15,.06)},bump(){tone('triangle',160,90,.12,.5)},
 brick(){tone('square',660+Math.random()*260,900,.06,.2);nz(.05,3000,1500,.2)},swish(){nz(.14,900,2600,.3)},reveal(){seq('triangle',[523,784,1047],.07,.18,.3)},jump(){tone('square',220,720,.2,.16)},stomp(){tone('sine',120,60,.08,.4)},
 laser(){tone('square',1500,300,.12,.09)},explode(){nz(.35,1600,120,.55,0,'lowpass');tone('square',200,50,.2,.18)},step(){tone('triangle',190,150,.04,.18)},plane(){tone('sawtooth',95,100,.3,.1)},chute(){nz(.25,600,1500,.35)},
 stone(){tone('triangle',200,95,.12,.6);nz(.06,1200,500,.35)},shoot(){tone('sine',180,70,.13,.8);nz(.06,1600,700,.3)},goal(){nz(1,1300,1600,.4,0,'bandpass',.6);seq('square',[784,784,1047],.1,.18,.16)},save(){tone('triangle',200,130,.16,.5)},
 sizzle(){nz(.25,5000,4500,.2)},find(){seq('square',[988,1319,1568],.05,.12,.16)},creak(){tone('sawtooth',180,240,.18,.1);tone('sawtooth',230,170,.2,.1,.15)},
 curtain(){nz(.35,700,2200,.3)},turn(){tone('square',300,400,.05,.16);nz(.04,2000,1200,.3)},flow(){for(let i=0;i<14;i++)tone('sine',400+Math.random()*900,900+Math.random()*900,.08,.14,i*.07)},pen(){nz(.12,2500,3500,.25);tone('triangle',440,520,.08,.25,.05)},pen2(){nz(.12,2000,1500,.25);tone('triangle',330,280,.08,.25,.05)},
 cmd(){tone('square',587,784,.07,.16)},robot(){tone('square',330,440,.06,.14);tone('square',523,392,.07,.14,.08)},slide(){nz(.1,600,1000,.35);tone('triangle',250,320,.07,.3)},
 gems(n=3){for(let i=0;i<Math.min(n,8);i++)tone('square',523*2**([0,2,4,7,9,12,14,16][i]/12),0,.12,.16,i*.05)},line(i=0){tone('triangle',midi(60+[0,2,4,5,7,9,11,12,14,16,17,19,21,23,24][i%15]),0,.3,.4)},toggle(){tone('square',620,740,.05,.15)},merge(){tone('sawtooth',200,800,.25,.15);tone('square',1047,1047,.2,.16,.24)},
 skid(){nz(.25,2600,1500,.3,0,'bandpass',6)},cannon(){tone('sine',130,35,.35,1);nz(.3,1200,120,.6,0,'lowpass')},hands(){[0,.18,.36].forEach((a,i)=>tone('square',[440,440,660][i],0,.1,.16,a))},
 lane(i=0){tone('square',[523,659,784][i],0,.12,.15)},note(m){tone('square',midi(m),0,.24,.2);tone('triangle',midi(m-12),0,.3,.3)}
};
function sfx(n,a){if(AC&&!window.__mute)try{SFX[n](a)}catch(e){}}
/* 배경 음악: 직접 지은 짧은 네 곡(연령별), 놀이마다 조와 빠르기를 바꾼다 */
const TUNES={2:{b:96,m:'60 . 64 . 67 . 64 . 65 . 69 . 67 . . . 64 . 62 . 60 . 62 . 64 . 67 . 62 . 60 . . .',c:[48,53,48,43]},3:{b:112,m:'67 . 67 69 72 . 69 . 67 . 64 . 60 . 62 . 64 . 64 67 69 . 67 . 62 . 64 . 60 . . .',c:[48,48,45,43]},4:{b:128,m:'69 . 72 . 76 72 69 . 67 . 71 . 74 71 67 . 65 . 69 . 72 69 65 . 64 68 71 . 76 . . .',c:[45,43,41,40]},5:{b:138,m:'62 65 69 . 74 . 72 69 70 . 67 . 65 . 64 . 62 65 69 . 72 . 74 76 77 . 76 73 74 . . .',c:[50,46,50,45]}};
let mus=null;
function music(on,g){if(mus){clearInterval(mus.i);mus=null}if(!on||!opt.music||!AC||window.__mute)return;const u=TUNES[g.age],ms=u.m.split(' '),tr=(g.n*5)%7-3,sp=60/(u.b+(g.n%4)*4)/2;let i=0,t=AC.currentTime+.15;const wave=['square','triangle','square'][g.n%3];
 mus={};mus.i=setInterval(()=>{if(!AC||document.hidden)return;if(t<AC.currentTime)t=AC.currentTime+.05;while(t<AC.currentTime+.35){const at=t-AC.currentTime,s=i%32,c=u.c[s>>3]+tr;if(ms[s]!=='.')tone(wave,midi(+ms[s]+tr),0,sp*1.5,.35,at,musG);if(s%4===0)tone('triangle',midi(c),0,sp*2.4,.8,at,musG);if(s%4===2)tone('triangle',midi(c+7),0,sp*1.4,.5,at,musG);t+=sp;i++}},90)}
/* ── 음성 안내 ── */
let KOV=[];function voices(){try{KOV=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang))}catch(e){}}
if('speechSynthesis'in window){voices();try{speechSynthesis.onvoiceschanged=voices}catch(e){}}
const MALE=/injoon|hyunsu|minsu|bongjin|gookmin|minho|jinho|\bmale|남성|남자/i;
let sayId=0;
function say(t,cb){const id=++sayId;let fin=false;const end=()=>{if(!fin){fin=true;if(musG)musG.gain.value=.16;cb&&cb()}};
 if(window.__mute||opt.voice==='x'||!('speechSynthesis'in window)){end();return}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';const m=KOV.find(v=>MALE.test(v.name)),f=KOV.find(v=>!MALE.test(v.name));const v=opt.voice==='m'?(m||f):(f||m);if(v)u.voice=v;u.rate=cur&&cur.age<4?.88:.96;u.pitch=opt.voice==='m'?(m?1:.55):1.25;u.onend=end;u.onerror=end;if(musG)musG.gain.value=.05;setTimeout(()=>{if(id===sayId)try{speechSynthesis.speak(u)}catch(e){end()}else end()},40)}catch(e){end()}
 setTimeout(end,1800+t.length*240)}
/* ── 그리기 ── */
function spr(n,x,y,s=1,o){const c=getSpr(n);cx.save();if(o&&o.a!=null)cx.globalAlpha=o.a;cx.translate(Math.round(x),Math.round(y));if(o){if(o.rot)cx.rotate(o.rot);if(o.flip)cx.scale(-1,1);if(o.sx)cx.scale(o.sx,o.sy||1)}const w=c.width*s,h=c.height*s;cx.drawImage(c,-Math.round(w/2),-Math.round(h/2),w,h);cx.restore()}
function sil(n,x,y,s,c){const k='~'+n+c;let q=CACHE[k];if(!q){const o=getSpr(n);q=document.createElement('canvas');q.width=o.width;q.height=o.height;const g=q.getContext('2d');g.drawImage(o,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,o.width,o.height);CACHE[k]=q}cx.drawImage(q,Math.round(x-q.width*s/2),Math.round(y-q.height*s/2),q.width*s,q.height*s)}
const C=c=>COL[c]||c;
function rect(x,y,w,h,c){cx.fillStyle=C(c);cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function panel(x,y,w,h,c,b='ink'){rect(x+1,y,w-2,h,b);rect(x,y+1,w,h-2,b);rect(x+2,y+2,w-4,h-4,c);rect(x+2,y+2,w-4,2,mixc(c,'#ffffff',.5));rect(x+2,y+h-4,w-4,2,mixc(c,'#3a1050',.3))}
function circ(x,y,r,c){cx.fillStyle=C(c);x=Math.round(x);y=Math.round(y);for(let j=-Math.floor(r);j<=r;j++){const w=Math.round(Math.sqrt(Math.max(0,r*r-j*j)));cx.fillRect(x-w,y+j,w*2+1,1)}}
function disc(x,y,r,c){circ(x,y,r+1,'ink');circ(x,y,r,c);circ(x-r*.35,y-r*.4,Math.max(1,r*.22),mixc(c,'#ffffff',.65))}
function ring(x,y,r,c,n=24,z=3){cx.fillStyle=C(c);for(let i=0;i<n;i++){const a=i*2*Math.PI/n;cx.fillRect(Math.round(x+Math.cos(a)*r-z/2),Math.round(y+Math.sin(a)*r-z/2),z,z)}}
function line(x1,y1,x2,y2,z,c,gap=0){cx.fillStyle=C(c);const n=Math.max(1,Math.ceil(dist(x1,y1,x2,y2)/(gap||Math.max(1,z/2))));for(let i=0;i<=n;i++)cx.fillRect(Math.round(x1+(x2-x1)*i/n-z/2),Math.round(y1+(y2-y1)*i/n-z/2),z,z)}
function poly(q,c){cx.fillStyle=C(c);cx.beginPath();q.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.fill()}
function txt(s,x,y,z=12,c='ink',al='center',ol){cx.font=`${z>=24||ol?'700 ':''}${z}px Galmuri,"Noto Sans KR",sans-serif`;cx.textAlign=al;cx.textBaseline='middle';x=Math.round(x);y=Math.round(y);if(ol){cx.fillStyle=C(ol);const d=z/12;for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1],[1,-1],[-1,-1]])cx.fillText(s,x+a*d,y+b*d)}cx.fillStyle=C(c);cx.fillText(s,x,y)}
function btn(b){panel(b.x-b.w/2,b.y-b.h/2+(b.dn?2:0),b.w,b.h,b.c||'yel');if(b.s)spr(b.s,b.x,b.y-(b.t?6:0),b.z||1);if(b.t)txt(b.t,b.x,b.y+(b.s?b.h/2-9:1),b.fs||12,b.tc||'ink')}
const inb=(b,x,y,m=3)=>Math.abs(x-b.x)<=b.w/2+m&&Math.abs(y-b.y)<=b.h/2+m;
const near=(a,x,y,r)=>{let k=null,d=r;for(const o of a){if(o.off)continue;const q=dist(o.x,o.y,x,y);if(q<d){d=q;k=o}}return k};
const SHP={circle:'동그라미',square:'네모',tri:'세모',star:'별',heart:'하트',hexa:'육각형'};
function shp(k,x,y,r,c,ol=true){const q=(r)=>k==='square'?[[-1,-1],[1,-1],[1,1],[-1,1]].map(p=>[x+p[0]*r*.86,y+p[1]*r*.86]):k==='tri'?[[x,y-r],[x+r,y+r*.8],[x-r,y+r*.8]]:k==='hexa'?[0,1,2,3,4,5].map(i=>[x+Math.cos(i*Math.PI/3)*r,y+Math.sin(i*Math.PI/3)*r]):k==='star'?[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,z=i%2?r*.48:r*1.1;return[x+Math.cos(a)*z,y+Math.sin(a)*z]}):null;
 const f=(r,c)=>{if(k==='circle')circ(x,y,r,c);else if(k==='heart'){circ(x-r*.47,y-r*.3,r*.52,c);circ(x+r*.47,y-r*.3,r*.52,c);poly([[x-r*.97,y-r*.1],[x+r*.97,y-r*.1],[x,y+r]],c)}else poly(q(r),c)};if(ol)f(r+2,'ink');f(r,c)}
/* 배경: 디더링 하늘 + 장소 */
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],BGC={};
function bgImg(n){const k=n+W+'x'+H;if(BGC[k])return BGC[k];const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),o=cx;cx=g;
 const grad=(a,b,y0=0,y1=H,n=5)=>{const cs=[...Array(n)].map((_,i)=>mixc(a,b,i/(n-1)));for(let y=y0;y<y1;y++)for(let x=0;x<W;x+=1){const v=(y-y0)/(y1-y0)*(n-1),i=Math.min(n-1,Math.floor(v)+((v%1)*16>BAY[(y%4)*4+x%4]?1:0));g.fillStyle=cs[i];g.fillRect(x,y,1,1)}};
 const G=H-44,sd=i=>{const v=Math.sin(i*127.1+n.length*31.7)*43758.5;return v-Math.floor(v)};
 const starsky=()=>{for(let i=0;i<70;i++){const x=sd(i)*W,y=sd(i+99)*H,z=i%9===0?2:1;rect(x,y,z,z,['#ffffff','#ffe9a8','#a8d8ff'][i%3])}};
 const hills=(y,c,a,f)=>{for(let x=0;x<W;x++){const h=y+Math.sin(x*f)*a+Math.sin(x*f*2.3+1)*a*.4;rect(x,h,1,H-h,c)}};
 const cl=(x,y,s)=>spr('cloud',x,y,s,{a:.9});
 if(n==='sky'){grad('#5cb8e8','#d8f2f0');cl(W*.2,50,1);cl(W*.78,78,1);cl(W*.5,30,1);hills(G+4,'#8cd47c',7,.03);hills(G+18,'#5cba5c',5,.045)}
 else if(n==='field'){grad('#78ccec','#f4f0c0',0,G);cl(W*.75,36,1);cl(W*.25,58,1);hills(G-24,'#a0d888',10,.02);rect(0,G,W,60,'#60bc58');rect(0,G,W,3,'#8ce070');for(let i=0;i<40;i++)rect(sd(i)*W,G+8+sd(i+50)*32,3,2,i%4?'#48a048':'#ffe070')}
 else if(n==='sea'){grad('#48c0d8','#1a4e9a');for(let i=0;i<16;i++)circ(sd(i)*W,sd(i+30)*H,1+i%3,'#90e4ec');rect(0,H-18,W,18,'#e8cc88');for(let i=0;i<30;i++)rect(sd(i+7)*W,H-15+sd(i)*12,2,1,'#c8a058');for(let i=0;i<7;i++){const x=sd(i+3)*W;for(let j=0;j<5;j++)rect(x+(j%2)*2,H-20-j*6,3,7,'#1f8f74')}}
 else if(n==='space'){grad('#191040','#43206c');starsky();disc(W*.83,46,20,'org');rect(W*.83-30,46,60,3,'yel');disc(W*.12,H*.62,9,'tea')}
 else if(n==='night'){grad('#101a48','#5a3c88');starsky();disc(W*.84,38,15,'#fff0b0');for(let i=0;i<W/26;i++){const h=24+sd(i)*44;rect(i*26,H-20-h,24,h+20,'#221a48');for(let y=0;y<h-8;y+=9)for(let x=0;x<3;x++)if(sd(i*9+y+x)>.45)rect(i*26+4+x*7,H-14-h+y,3,4,'#ffd860')}rect(0,H-20,W,20,'#171038')}
 else if(n==='snow'){grad('#90b8e8','#e8f2fc');for(let i=0;i<5;i++)spr('tree',sd(i)*W,G-8+(i%2)*8,1);hills(G+4,'#ffffff',5,.03);for(let i=0;i<50;i++)rect(sd(i)*W,sd(i+40)*H,2,2,'#ffffff')}
 else if(n==='room'){rect(0,0,W,H,'#f4d494');for(let x=0;x<W;x+=16)rect(x,0,8,H,'#f0c880');for(let y=8;y<G;y+=24)for(let x=(y%48?4:12);x<W;x+=32)rect(x,y,3,3,'#e8a860');rect(0,G,W,60,'#b86c40');rect(0,G-5,W,5,'#fff4dc');for(let i=0;i<4;i++)rect(0,G+11*i,W,1,'#8c4c2c')}
 else if(n==='kitchen'){rect(0,0,W,H,'#d4efe6');for(let y=0;y<G;y+=20)for(let x=0;x<W;x+=20)if((x+y)/20%2)rect(x,y,20,20,'#bfe4d8');rect(0,G,W,60,'#e89058');rect(0,G,W,4,'#fff0d0')}
 else if(n==='desert'){grad('#f8a860','#ffe8b0',0,G);disc(W*.8,44,16,'#fff0a0');hills(G-20,'#e8a458',12,.02);rect(0,G,W,60,'#e8b868');rect(0,G,W,3,'#fbdc98');for(let i=0;i<30;i++)rect(sd(i)*W,G+8+sd(i+9)*30,4,1,'#c08840')}
 else if(n==='stadium'){grad('#2f8f48','#57b860',0,H,3);for(let i=0;i<8;i+=2)rect(0,H*i/8,W,H/8,'#46a852')}
 else if(n==='road'){rect(0,0,W,H,'#6cc060');for(let i=0;i<50;i++)rect(sd(i)*W,sd(i+20)*H,3,2,'#4ea048')}
 else if(n==='lab'){rect(0,0,W,H,'#28405c');for(let x=0;x<W;x+=20)rect(x,0,1,H,'#345474');for(let y=0;y<H;y+=20)rect(0,y,W,1,'#345474')}
 else if(n==='arcade'){rect(0,0,W,H,'#5a1c4c');for(let i=0;i<46;i++){const x=sd(i)*W,y=sd(i+20)*H,k=['#f8c030','#25a89c','#f2842c','#e85c8c'][i%4];if(i%3===0)circ(x,y,3,k);else if(i%3===1)rect(x,y,8,2,k);else{rect(x,y,2,8,k);rect(x+2,y+6,4,2,k)}}rect(0,0,W,H,'rgba(50,10,46,.55)')}
 else if(n==='paper'){rect(0,0,W,H,'#f0b858');for(let i=0;i<40;i++)rect(sd(i)*W,sd(i+8)*H,2,2,'#e0a040')}
 cx=o;return BGC[k]=c}
/* ── 효과 ── */
const FX=['#f8c030','#e8432e','#46b04a','#3f7be0','#f284ae','#ffffff'];
function boom(x,y,n=14,c,v=90){for(let i=0;i<n;i++){const a=Math.random()*7,s=rnd(.3,1)*v;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,g:120,l:rnd(.4,.8),c:C(c||pick(FX)),z:ri(2,4)})}}
function confetti(){for(let i=0;i<50;i++)parts.push({x:rnd(0,W),y:rnd(-40,0),vx:rnd(-15,15),vy:rnd(60,130),g:40,l:2,c:pick(FX),z:ri(2,4)})}
function popt(t,x,y,c='yel'){pops.push({t,x:clamp(x,30,W-30),y:clamp(y,24,H-8),l:.9,c})}
function tw(o,to,d,cb,ez){const f={};for(const k in to)f[k]=o[k];tweens.push({o,f,to,d,t:0,cb,ez:ez||(p=>1-(1-p)**2)})}
const lin=p=>p,bnc=p=>p<.7?(p/.7)**2:1-Math.sin((p-.7)/.3*Math.PI)*.1;
function after(s,fn){timers.push({t:s,fn})}
/* ── 진행 ── */
const PRAISE=['잘했어요!','우아, 멋져요!','성공이에요!','대단해요!','해냈어요!'];
function ask(t,quiet){S.msg=t;ui.msg(t);if(!quiet)say(t)}
function hit(x,y,t){S.got=(S.got||0)+1;popt(t||'+'+S.got,x,y);if(S.got>=S.goal){ok(S.win);return true}}
function ok(m){if(lock)return;lock=true;const k=tok;let a=0;const go=()=>{if(k===tok&&++a===2)next()};if(R<4){sfx('ok');confetti()}else sfx('ok');ui.lamp(R+1);S.cheer=1;after(1.3,go);const p=typeof m==='string'?m:pick(PRAISE);ui.msg(p);setTimeout(()=>{if(k===tok)say(p,go);},window.__mute?0:250)}
let lastNo=0;function no(m){sfx('no');shake=.25;ui.msg(m||'괜찮아요, 다시 해 봐요!');if(m&&T-lastNo>1||T<lastNo){lastNo=T;say(m)}}
function next(){tok++;R++;if(R>=5)clear();else round()}
function round(){S={};T=0;lastNo=-9;timers=[];tweens=[];parts=[];pops=[];idle=0;ptr.clear();lock=false;cur.init(R);if(!S.msg)ask(cur.say,R>0)}
function clear(){lock=true;music(false);sfx('clear');confetti();stars[cur.id]=(stars[cur.id]||0)+1;store.set('stars',stars);ui.clear();say(cur.win+' 별 하나를 받았어요!')}
function startGame(g){tok++;cur=g;R=0;GV={};playing=true;ui.lamp(0);resize(true);sfx('start');music(true,g);round()}
function stopGame(){tok++;playing=false;lock=true;cur=null;music(false);sayId++;try{speechSynthesis.cancel()}catch(e){}}
function step(dt){T+=dt;idle+=dt;shake=Math.max(0,shake-dt);
 for(const t of timers.slice()){t.t-=dt;if(t.t<=0){const i=timers.indexOf(t);if(i>=0){timers.splice(i,1);t.fn();if(!playing)return}}}
 for(const w of tweens.slice()){if(!tweens.includes(w))continue;w.t+=dt;const p=Math.min(1,w.t/w.d);for(const k in w.to)w.o[k]=w.f[k]+(w.to[k]-w.f[k])*w.ez(p);if(p>=1){tweens.splice(tweens.indexOf(w),1);w.cb&&w.cb()}}
 parts=parts.filter(p=>(p.l-=dt)>0);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt}
 pops=pops.filter(p=>(p.l-=dt)>0);for(const p of pops)p.y-=22*dt;
 if(!lock&&cur&&cur.upd)cur.upd(dt)}
function draw(){if(!cur)return;cx.setTransform(K,0,0,K,0,0);cx.imageSmoothingEnabled=false;if(shake>0)cx.translate(Math.round(Math.sin(shake*60)*2),0);cx.drawImage(bgImg(cur.bg),0,0);cur.draw();
 if(S.goal){const n=S.goal,w=n>12?6:9,x0=W/2-n*w/2;rect(x0-4,3,n*w+7,11,'ink');for(let i=0;i<n;i++)rect(x0+i*w,5,w-2,7,i<(S.got||0)?'yel':'#5a4a78')}
 for(const p of parts)rect(p.x,p.y,p.z,p.z,p.c);for(const p of pops)txt(p.t,p.x,p.y,24,p.c,'center','ink');
 if(!lock&&idle>7&&cur.hint){const h=cur.hint();if(h&&h.x!=null){const u=(idle*.8)%1.4,q=h.x2!=null?clamp((u-.2)/.8,0,1):0;const x=h.x+(h.x2!=null?(h.x2-h.x)*q:0),y=h.y+(h.y2!=null?(h.y2-h.y)*q:0)+(h.x2==null?Math.abs(Math.sin(idle*5))*5:0);spr('hand',clamp(x+4,12,W-12),clamp(y+16,12,H-10),1)}}}
let lastF=0;function frame(t){requestAnimationFrame(frame);if(!playing||window.__manual){lastF=t;return}const dt=Math.min(.05,(t-lastF)/1000||0);lastF=t;step(dt);draw()}
/* ── 입력 ── */
const ptr=new Map();
const at=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]};
function pDown(x,y,id=1){idle=0;if(lock||!cur)return;ptr.set(id,[x,y]);cur.down&&cur.down(x,y,id)}
function pMove(x,y,id=1){if(lock||!cur)return;if(ptr.has(id)){idle=0;ptr.set(id,[x,y]);cur.move&&cur.move(x,y,id)}else if(cur.hover&&cur.move){cur.move(x,y,id)}}
function pUp(x,y,id=1){if(!ptr.has(id))return;ptr.delete(id);if(cur&&cur.up&&!lock)cur.up(x,y,id)}
/* 끌어다 놓기 공통 */
function dgDown(x,y,r=30){const o=near(S.items.filter(i=>!i.done),x,y,r);if(o){S.d=o;o.ox=x-o.x;o.oy=y-o.y;S.items.push(S.items.splice(S.items.indexOf(o),1)[0]);sfx('pick')}return o}
function dgMove(x,y){if(S.d){S.d.x=clamp(x-S.d.ox,8,W-8);S.d.y=clamp(y-S.d.oy,8,H-8)}}
function dgHome(o){tw(o,{x:o.hx,y:o.hy},.25)}
function resize(fresh){if(!cv)return;const b=document.getElementById('crt').getBoundingClientRect(),p=b.height>b.width*1.05,o=PT;PT=p;if(fresh||o!==p){W=p?240:Math.round(clamp(240*b.width/b.height,330,430)/2)*2;H=p?Math.round(clamp(240*b.height/b.width,300,390)/2)*2:240}const s=Math.min(b.width/W,b.height/H);cv.style.width=Math.floor(W*s)+'px';cv.style.height=Math.floor(H*s)+'px';K=clamp(Math.ceil(s*Math.min(2,devicePixelRatio||1)),2,6);cv.width=W*K;cv.height=H*K;if(playing&&o!==PT&&cur&&!lock){tok++;round()}}
const GAMES=[];
function game(age,id,t,d,bg,ic,sayT,win,o){GAMES.push(Object.assign({age,id,t,d,bg,ic:ic.split(' '),say:sayT,win,n:GAMES.length},o))}
