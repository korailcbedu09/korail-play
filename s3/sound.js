// 소리: 마림바·우쿨렐레 느낌의 직접 지은 음악과 효과음, 음성 안내
export const store={get(k,d){try{const v=localStorage.getItem('korail3_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('korail3_'+k,JSON.stringify(v))}catch(e){}}};
export const opt={voice:store.get('voice','f'),music:store.get('music',true),who:store.get('who','bear')};
let AC=null,mainG,musG,nb;
export function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const c=AC.createDynamicsCompressor();c.connect(AC.destination);mainG=AC.createGain();mainG.gain.value=.55;mainG.connect(c);musG=AC.createGain();musG.gain.value=.2;musG.connect(c);nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){return}}if(AC.state==='suspended')AC.resume().catch(()=>{})}
const midi=n=>440*2**((n-69)/12);
function tone(ty,a,b,d,v=.3,at=0,out){if(!AC)return;const s=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(a,s);if(b&&b!==a)o.frequency.exponentialRampToValueAtTime(Math.max(20,b),s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.005);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(out||mainG);o.start(s);o.stop(s+d+.03)}
function nz(d,a,b,v=.3,at=0,ty='bandpass',q=1,out){if(!AC)return;const s=AC.currentTime+at,n=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();n.buffer=nb;n.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(a,s);f.frequency.exponentialRampToValueAtTime(Math.max(40,b),s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);n.connect(f);f.connect(g);g.connect(out||mainG);n.start(s,Math.random()*.5);n.stop(s+d)}
const mar=(n,v=.35,at=0,out)=>{const f=midi(n);tone('sine',f,f,.42,v,at,out);tone('sine',f*4,f*4,.09,v*.35,at,out)};        // 마림바
const bel=(n,v=.25,at=0,out)=>{const f=midi(n);tone('sine',f,f,.8,v,at,out);tone('sine',f*2.76,f*2.76,.3,v*.25,at,out)};    // 종
const uke=(n,v=.16,at=0,out)=>{const f=midi(n);tone('triangle',f,f,.2,v,at,out);tone('sawtooth',f,f,.05,v*.3,at,out)};      // 뜯는 줄
const run=(ns,st,f=mar,v=.32)=>ns.forEach((n,i)=>n&&f(n,v,i*st));
const F={
 tap(){mar(79,.3)},start(){run([67,72,76,79,84],.08)},ok(){run([72,76,79,84,88],.09,bel);run([60,64,67],.09)},
 clear(){run([72,72,72,76,79,0,76,79,84],.13,mar,.4);run([48,0,55,0,60,0,55,60,48],.13,mar,.4);run([88,91,96],.12,bel,.18)},
 no(){tone('sine',330,230,.18,.35);tone('sine',260,180,.24,.35,.16)},back(){tone('sine',500,260,.18,.3)},
 star(){bel(88,.22);bel(95,.2,.07)},get(i=0){const m=[72,74,76,79,81,84,86,88,91,93][i%10];mar(m,.4);bel(m+12,.14,.03)},
 pick(){tone('sine',420,700,.1,.35)},drop(){tone('sine',420,180,.12,.45);nz(.05,700,300,.2)},
 jump(){tone('sine',280,760,.22,.38);tone('triangle',280,760,.2,.12)},land(){tone('sine',150,70,.1,.55);nz(.05,600,250,.2)},boing(i=0){tone('triangle',170+i*40,460+i*90,.28,.4);tone('sine',340+i*80,200+i*40,.2,.2,.12)},
 pop(){tone('sine',420,1300,.08,.5);nz(.04,3000,5000,.2)},open(){nz(.12,900,2600,.25);run([76,79,83,88],.06,bel,.2)},
 step(){nz(.04,900,500,.12)},climb(){tone('sine',360,520,.08,.35)},whoosh(){nz(.7,500,2600,.35);tone('sine',900,260,.7,.15)},splash(){nz(.4,1000,3200,.45);tone('sine',520,170,.22,.3)},
 chick(){tone('sine',1800,2500,.07,.2);tone('sine',2000,2700,.07,.2,.11)},tug(){tone('triangle',200,310,.12,.4);nz(.08,500,900,.3)},pluck(){tone('sine',200,900,.14,.5);nz(.1,1200,500,.35)},
 swim(){for(let i=0;i<3;i++)tone('sine',500+Math.random()*500,1100+Math.random()*500,.06,.1,i*.06)},jelly(){tone('sine',200,420,.12,.35);tone('sine',420,240,.16,.3,.12)},
 train(){[659,831].forEach(f=>{tone('triangle',f,f,.2,.16);tone('triangle',f,f,.5,.16,.28)})},chug(){nz(.1,420,260,.4);nz(.08,800,500,.2,.12)},
 peek(){tone('sine',700,1000,.09,.25);tone('sine',1000,800,.1,.2,.1)},found(){run([79,84,88],.07,bel,.25)},burner(){nz(.18,700,900,.16)},
 water(){nz(.14,2600,3400,.12);tone('sine',700+Math.random()*600,1300,.05,.07)},clean(){tone('sine',900,1700,.1,.25)},
 engine(){tone('sawtooth',90,190,.4,.12);nz(.25,250,500,.2)},boost(){tone('sawtooth',160,640,.5,.13);nz(.5,700,3000,.3)},bump(){tone('sine',170,70,.18,.6);nz(.1,700,250,.35)},skid(){nz(.12,2200,1700,.1,0,'bandpass',5)},
 roll(){nz(.1,260,300,.12)},hole(){tone('sine',700,160,.4,.4);run([79,84],.1,bel,.2)},glow(i=0){bel([72,76,79,84,86,88][i%6],.25)},
 shutter(){nz(.03,4000,3000,.5);nz(.04,2500,1500,.45,.08)},rope(){nz(.13,700,1800,.2)},swing(){nz(.4,400,900,.12)},grab(){tone('triangle',300,220,.09,.35);nz(.05,1500,700,.3)},
 slide(){nz(.28,1500,900,.25)},click(){tone('square',520,620,.04,.1);nz(.03,2000,1200,.3)},block(i=0){mar(60+[0,2,4,5,7,9,11,12][i%8],.4);nz(.04,900,400,.2)},unblock(){tone('sine',400,250,.1,.35)},
 throw(){tone('sine',300,900,.25,.3);nz(.2,800,2200,.2)},hit(){tone('sine',220,80,.2,.6);run([84,88,91],.05,bel,.2)},laugh(){[0,.13,.26].forEach((a,i)=>tone('triangle',300-i*30,240-i*30,.1,.3,a))},rain(){nz(.4,3000,1800,.25);tone('sine',300,200,.2,.2)},
 power(){run([67,71,74,79,83,86],.05,bel,.22);tone('sawtooth',200,900,.35,.06)},event(){run([72,0,76,79],.09);run([84,88],.1,bel,.18)},thunder(){nz(.8,900,80,.6,0,'lowpass');nz(.1,4000,1500,.3)},egg(){nz(.07,2400,900,.45,0,'bandpass',3)},spring(){tone('triangle',180,1100,.4,.4);tone('sine',360,1500,.4,.2,.03)},
 chime(){run([91,96],.1,bel,.3)},oops(){run([79,76],.11,bel,.24)},
 count(){mar(72,.4)},gogo(){mar(84,.45);bel(84,.2)}
};
let lastN={};export function sfx(n,a){if(!AC||window.__mute)return;const now=AC.currentTime;if(now-(lastN[n]??-1)<.045)return;lastN[n]=now;try{F[n](a)}catch(e){}}
/* 배경 음악: 섬마다 직접 지은 한 곡. 숫자는 음높이, 점은 쉼 (8분음표 64칸) */
const TN={
 1:{b:104,m:'67 . 72 . 76 . 74 72 69 . 72 . 74 . . . 67 . 72 . 76 79 76 72 74 . 71 . 72 . . . 76 . 77 . 79 . 77 76 74 . 76 . 72 . . . 69 . 71 72 74 . 71 . 72 . 67 . 72 . . .',c:'48 48 53 55 48 48 55 48 57 55 53 53 53 55 48 48'},
 2:{b:108,m:'72 . 76 . 79 . . . 77 . 74 . 71 . . . 72 . 76 . 79 . 81 . 79 . . . . . . . 81 . 79 . 77 . . . 79 . 77 . 76 . . . 74 . 76 . 74 . 71 . 72 . . . 72 . . .',c:'48 48 55 55 48 53 48 48 53 53 48 48 55 55 48 48'},
 3:{b:116,m:'69 . 72 74 . 77 . 74 72 . 69 . 67 . . . 65 . 69 72 . 74 . 72 70 . 67 . 69 . . . 74 . 77 79 . 81 . 79 77 . 74 . 72 . . . 70 . 69 67 . 64 . 67 65 . . . 65 . . .',c:'53 53 48 48 50 50 46 48 46 46 53 53 46 48 53 53'},
 4:{b:126,m:'62 . 69 . 66 . 69 . 71 . 69 . 66 . . . 64 . 71 . 67 . 71 . 73 . 71 . 69 . . . 74 . 73 71 . 69 . 66 67 . 69 . 71 . . . 69 . 67 66 . 64 . 61 62 . 66 . 62 . . .',c:'50 50 55 50 52 52 57 57 55 55 50 50 57 57 50 50'},
 5:{b:134,m:'76 . . 79 83 . 81 79 78 . 74 . 71 . . . 72 . . 76 79 . 78 76 74 . 71 . 67 . . . 69 . 71 . 72 . 76 . 74 . 72 . 71 . . . 69 71 72 . 71 . 66 . 67 . . . 71 . . .',c:'52 52 47 47 48 48 43 43 45 45 47 47 50 50 43 43'}};
let mi=null;
const VR=[[1,0],[.88,-2],[1.05,2],[.92,5],[1.16,0]];
export function music(age,n=0,r=0){if(mi){clearInterval(mi);mi=null}lastSong=[age,n,r];if(!age||!opt.music||!AC||window.__mute)return;const u=TN[age],m=u.m.split(' '),c=u.c.split(' ').map(Number),tr=(age===1?0:(n%3)*2-2)+VR[r][1],sp=60/u.b/2/VR[r][0];let i=0,at=AC.currentTime+.15;
 mi=setInterval(()=>{if(!AC||document.hidden)return;const now=AC.currentTime;if(at<now)at=now+.05;while(at<now+.35){const d=at-now,s=i%64,b=c[s>>2]+tr,sw=s%2?sp*.12:0;
  if(m[s]!=='.'){const q=+m[s]+tr;if(r===0)mar(q,.5,d+sw,musG);else if(r===1){tone('triangle',midi(q),0,sp*2.2,.34,d+sw,musG);tone('sine',midi(q-12),0,sp*2.2,.2,d+sw,musG)}else if(r===2){uke(q,.42,d+sw,musG);uke(q,.2,d+sw+sp*.5,musG)}else if(r===3)bel(q+12,.3,d+sw,musG);else{mar(q,.45,d+sw,musG);mar(q+7,.16,d+sw,musG);tone('square',midi(q),0,.12,.1,d+sw,musG)}if((i>>6)%2&&r!==3)bel(+m[s]+12+tr,.12,d+sw,musG)}
  if(s%4===0){tone('sine',midi(b-12),0,sp*3,.75,d,musG)}if(s%4===2){const q=[b+12,b+12+(minor(b,tr,age)?3:4),b+19];q.forEach((k,j)=>uke(k,.2,d+j*.012,musG))}
  if(s%2)nz(.04,8000,7000,.12,d+sw,'highpass',1,musG);if(r===4&&s%4===0){tone('sine',150,45,.13,.8,d,musG)}if(r===4?s%4===2:s%8===4)nz(.09,1900,1300,.2,d,'bandpass',1,musG);at+=sp;i++}},90)}
const minor=(b,tr,age)=>({1:[57],2:[],3:[50],4:[52],5:[52,45,47]}[age]||[]).includes(b-tr);
let lastSong=[0,0,0];export const remusic=()=>music(...lastSong);
/* 음성 */
let KO=[];const vs=()=>{try{KO=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang))}catch(e){}};if('speechSynthesis'in window){vs();try{speechSynthesis.onvoiceschanged=vs}catch(e){}}
const ML=/injoon|hyunsu|minsu|bongjin|gookmin|minho|jinho|\bmale|남성|남자/i;let sid=0,warm=0;
export function unlock(){audio();if(!warm&&'speechSynthesis'in window){warm=1;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}}
export function say(s,age=3){const id=++sid;if(window.__mute||opt.voice==='x'||!('speechSynthesis'in window))return;const end=()=>{if(id===sid&&musG)musG.gain.value=.2};
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='ko-KR';const m=KO.find(v=>ML.test(v.name)),f=KO.find(v=>!ML.test(v.name)),v=opt.voice==='m'?(m||f):(f||m);if(v)u.voice=v;u.rate=age<4?.88:.96;u.pitch=opt.voice==='m'?(m?1:.55):1.2;u.onend=u.onerror=end;if(musG)musG.gain.value=.07;setTimeout(()=>{if(id===sid)try{speechSynthesis.speak(u)}catch(e){end()}},40);setTimeout(end,1800+s.length*240)}catch(e){end()}}
/* 리듬 놀이: 가락·반주·장구 */
export function note(p,d,at,k){if(!AC||window.__mute)return;if(k==='b'){tone('sine',midi(p-12),0,Math.min(1,d),.4,at);uke(p+12,.12,at);uke(p+19,.1,at+.02);uke(p+12,.1,at+d*.6)}else if(k==='h')nz(.05,p?6500:8500,6000,p?.12:.06,at,'highpass');else if(k===3){bel(p+12,.26,at);mar(p+12,.2,at)}else if(k===2){tone('triangle',midi(p),0,d*1.1+.15,.3,at);tone('sine',midi(p+12),0,d+.1,.08,at)}else{mar(p+12,.42,at);if(k===4)bel(p+24,.12,at)}}
export function drum(k){if(!AC||window.__mute)return;if(k==='D'){nz(.05,2600,1500,.5,0,'bandpass',1.5);tone('triangle',420,300,.07,.4)}else{tone('sine',150,62,.24,.9);nz(.04,500,200,.35)}}
