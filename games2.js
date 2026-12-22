// 만 2세 놀이 15가지: 누르기·문지르기 중심, 틀림이 없다
const FRIENDS=['dino','robot','ghost','alien','frog','duck','chick','turtle'];

game(2,'bubble','팡팡 비눗방울','톡 누르면 터져요','sky','balloon chick dino','비눗방울을 톡톡 눌러 터뜨려요!','비눗방울 팡팡 대장!',{
 init(r){S.goal=5+r;S.a=[];for(let i=0;i<5;i++)this.add(rnd(60,H-30))},
 add(y){S.a.push({x:rnd(34,W-34),y,r:ri(20,27),s:pick(FRIENDS),p:rnd(0,6),v:rnd(16,28)})},
 upd(dt){for(const b of S.a){b.y-=b.v*dt;if(b.y<-30){b.y=H+30;b.x=rnd(34,W-34)}}},
 down(x,y){const b=near(S.a,x,y,40);if(!b)return;S.a.splice(S.a.indexOf(b),1);sfx('pop');boom(b.x,b.y,16,'#d8f6ff');parts.push({x:b.x,y:b.y,vx:0,vy:0,g:0,l:.01,c:'#fff',z:1});S.f={s:b.s,x:b.x,y:b.y};tw(S.f,{y:H+30},.9,()=>0,p=>p*p);this.add(H+30);hit(b.x,b.y)},
 draw(){if(S.f)spr(S.f.s,S.f.x,S.f.y,1);for(const b of S.a){const x=b.x+Math.sin(T*1.5+b.p)*6;spr(b.s,x,b.y,1);ring(x,b.y,b.r,'#ffffff',30,2);ring(x,b.y,b.r-2,'#a8e8ff',24,1);circ(x-b.r*.4,b.y-b.r*.45,3,'#ffffff')}},
 hint(){const b=S.a.filter(b=>b.y>30&&b.y<H-20)[0];return b&&{x:b.x,y:b.y}}});

game(2,'egg','톡톡 알 깨기','누가 나올까?','field','egg dino chick','알을 톡톡 두드려 봐요. 누가 나올까요?','알 깨기 대장!',{
 init(r){GV.l=GV.l||shuf(['dino','chick','turtle','duck','snake']);S.k=GV.l[r];S.n=0;S.c=pick(['wht','pnk','yel','sky']);S.g={y:H-88,s:0}},
 down(x,y){if(S.n>=4||dist(x,y,W/2,H-88)>80)return;S.n++;S.w=T;sfx('crack');boom(W/2+rnd(-20,20),H-100,5,'#ffffff');if(S.n===4){sfx('hatch');boom(W/2,H-90,26);S.open=T;after(.5,()=>ok(jo(NM[S.k],'이','가')+' 나왔어요!'))}},
 draw(){const w=T-(S.w||-9)<.35?Math.sin(T*50)*.1:Math.sin(T*2)*.03,X=W/2,Y=H-88;for(let i=0;i<14;i++)line(X-58+i*8,H-36+(i%3)*4,X-50+i*8,H-46+(i%2)*6,4,i%2?'#c88838':'#e8b050');if(S.open!=null){const j=Math.abs(Math.sin((T-S.open)*7))*14;spr(S.k,X,Y+8-j,4);cx.save();cx.beginPath();cx.rect(0,Y+36,W,60);cx.clip();spr('egg:'+S.c,X,Y,4);cx.restore()}else{spr('egg:'+S.c,X,Y,4,{rot:w});if(S.n>0)[[-6,-30],[4,-18],[-8,-8],[6,2]].slice(0,S.n+1).reduce((a,b)=>(line(X+a[0]*2,Y+a[1],X+b[0]*2,Y+b[1],4,'ink'),b))}for(let i=0;i<14;i++)line(X-60+i*9,H-26+(i%3)*3,X-54+i*9,H-36+(i%2)*4,4,i%2?'#d89840':'#f0c060')},
 hint(){return S.n<4&&{x:W/2,y:H-88}}});

game(2,'train','칙칙폭폭 기차','누르면 달려요','field','train tree house','기차를 톡톡 눌러요. 칙칙폭폭 달려요!','멋진 꼬마 기관사!',{
 init(r){S.st=['단양','영주','안동','영천','경주'][r];S.x=60;S.o=S.x;S.n=0;S.max=5;ask('기차를 톡톡! 다음 역은 '+S.st+'역이에요.',r>0&&false);S.fr=shuf(FRIENDS);sfx('whistle')},
 down(x,y){if(S.n>=S.max)return;S.n++;sfx('chug');const X=this.px(S.n);tw(S,{x:X},.45);for(let i=0;i<5;i++)parts.push({x:S.x+(PT?22:30),y:H-112-i*4,vx:-20-i*6,vy:-20,g:-10,l:.9,c:'#ffffff',z:5+i%3});if(S.n===S.max)after(.6,()=>{sfx('ding');ok(S.st+'역에 도착했어요!')})},
 px(n){return 60+(W-120)*n/S.max},
 draw(){const y=H-52;rect(0,y,W,5,'gry');for(let x=0;x<W;x+=12)rect(x,y+5,7,4,'brn');const sx=W-34;rect(sx-34,y-86,68,24,'ink');rect(sx-32,y-84,64,20,'blu');txt(S.st+'역',sx,y-73,12,'#ffffff');rect(sx-26,y-62,4,62,'drk');rect(sx+22,y-62,4,62,'drk');spr(S.fr[0],sx-8,y-16+(S.cheer?-Math.abs(Math.sin(T*9))*8:0),1);const s=PT?1.5:2,b=Math.abs(Math.sin(T*14))*(tweens.length?2:0);spr('wagon:tea',S.x-(PT?56:76),y-20*s/1.6-6+b,s);spr(S.fr[1],S.x-(PT?56:76),y-(PT?46:60),1);spr('train',S.x,y-20*s/1.6-6-b,s)},
 hint(){return S.n<S.max&&{x:clamp(S.x,40,W-40),y:H-80}}});

game(2,'firework','폭죽 팡팡','밤하늘에 톡','night','rocket star heart','밤하늘을 톡 눌러요. 폭죽이 팡 터져요!','반짝반짝 폭죽 대장!',{
 init(r){S.goal=4+r;S.b=[];S.k=0},
 down(x,y){y=Math.min(y,H-90);y=Math.max(y,40);sfx('launch');const b={x:W/2+(x-W/2)*.6,y:H-10,k:['c','h','s','d'][S.k++%4],c:shuf(FX)};S.b.push(b);tw(b,{x,y},.45,()=>{b.t=T;sfx('boom');sfx('crackle');hit(x,y,'팡!')})},
 draw(){for(const b of S.b){if(b.t==null){rect(b.x-2,b.y,4,8,'yel');rect(b.x-1,b.y+8,2,8,'org');continue}const a=T-b.t;if(a>1.8)continue;const R=54*(1-Math.exp(-a*5));for(let q=1;q<=3;q++)for(let i=0;i<20;i++){const t=i*Math.PI/10;let u=Math.cos(t),v=Math.sin(t);if(b.k==='h'){u=Math.sin(t)**3;v=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16}else if(b.k==='s'){const m=i%4<2?1:.55;u*=m;v*=m}else if(b.k==='d'){const m=1/(Math.abs(u)+Math.abs(v));u*=m;v*=m}if(a<1.2||(i+q)%3===Math.floor(a*6)%3)rect(b.x+u*R*q/3-1,b.y+v*R*q/3+a*a*8,q===3?4:3,q===3?4:3,b.c[q])}}spr('dino',46,H-22,1.5);spr('robot',W-40,H-22,1.5)},
 hint(){return{x:col(S.k%3,3,30),y:80+S.k%2*30}}});

game(2,'feed','냠냠이 밥 주기','맛있게 냠냠','kitchen','monster apple banana','냠냠이가 배고파요. 음식을 입에 쏙 넣어 줘요!','냠냠이가 배불러요!',{
 init(r){S.goal=3+(r>1)+(r>3);const f=shuf(['apple','banana','grape','berry','carrot','cheese','cookie','melon']).slice(0,S.goal);S.items=f.map((s,i)=>({s,x:col(i,S.goal,10),y:H-34,hx:col(i,S.goal,10),hy:H-34}));S.m=0;S.my=PT?120:96},
 eat(o){o.done=1;S.m=T+.6;tw(o,{x:W/2,y:S.my+16},.2,()=>{o.off=1;sfx('chomp');boom(W/2,S.my+18,8,'#ffe0a0');popt('냠!',W/2+50,S.my-20);S.got=(S.got||0)+1;if(S.got>=S.goal)after(.5,()=>{sfx('burp');ok('아, 배부르다! 고마워!')})})},
 down(x,y){dgDown(x,y,34);S.q=[x,y]},move:dgMove,up(x,y){const o=S.d;S.d=null;if(!o)return;if(dist(o.x,o.y,W/2,S.my)<75||dist(x,y,...S.q)<8)this.eat(o);else dgHome(o)},
 draw(){const o=S.m>T,sc=3+(o?Math.sin(T*20)*.12:0);rect(W/2-60,S.my+38,120,6,'brn');spr(o&&Math.sin(T*18)>0?'monster2':'monster',W/2,S.my,sc);for(const i of S.items)if(!i.off){spr(i.s,i.x,i.y,2)}},
 hint(){const o=S.items.find(i=>!i.done);return o&&{x:o.x,y:o.y,x2:W/2,y2:S.my+10}}});

game(2,'wipe','쓱싹 창문 닦기','누가 숨었지?','room','ghost cloud umbrella','창문이 뿌예요. 손가락으로 쓱싹쓱싹 닦아 봐요!','반짝반짝 창문 요정!',{
 init(r){GV.l=GV.l||shuf([...FRIENDS]);S.k=GV.l[r];S.z=PT?20:20;S.w=PT?200:280;S.h=PT?220:160;S.x=(W-S.w)/2;S.y=PT?40:26;S.g=new Set();for(let i=0;i<S.w/S.z;i++)for(let j=0;j<S.h/S.z;j++)S.g.add(i+','+j);S.t=S.g.size;S.s=0},
 wipe(x,y){let n=0;for(const k of S.g){const[i,j]=k.split(',').map(Number);if(dist(S.x+(i+.5)*S.z,S.y+(j+.5)*S.z,x,y)<30){S.g.delete(k);n++}}if(n){if(T-S.s>.12){sfx('squeak');S.s=T}if(Math.random()<.5)parts.push({x,y,vx:rnd(-20,20),vy:-20,g:60,l:.5,c:'#ffffff',z:3})}if(S.g.size<S.t*.22){S.g.clear();sfx('sparkle');ok(jo(NM[S.k],'이','가')+' 안녕, 인사해요!')}},
 down(x,y){S.px=x;S.py=y;this.wipe(x,y)},move(x,y){S.px=x;S.py=y;this.wipe(x,y)},
 draw(){rect(S.x-8,S.y-8,S.w+16,S.h+16,'ink');rect(S.x-6,S.y-6,S.w+12,S.h+12,'#fff4dc');cx.save();cx.beginPath();cx.rect(S.x,S.y,S.w,S.h);cx.clip();rect(S.x,S.y,S.w,S.h,'sky');spr('cloud',S.x+50,S.y+36,1);spr('cloud',S.x+S.w-50,S.y+56,1);rect(S.x,S.y+S.h-30,S.w,30,'#70c860');spr(S.k,W/2,S.y+S.h/2+6+(S.cheer?-Math.abs(Math.sin(T*8))*12:0),4,{rot:S.cheer?Math.sin(T*8)*.1:0});cx.restore();for(const k of S.g){const[i,j]=k.split(',').map(Number),x=S.x+i*S.z,y=S.y+j*S.z;rect(x,y,S.z,S.z,(i+j)%2?'#c4d4e4':'#b4c8dc');rect(x+4,y+5,3,3,'#e4eef8');rect(x+13,y+12,2,4,'#dce8f4')}if(S.px&&!lock){panel(S.px-16,S.py-12,32,24,'yel')}},
 hint(){for(const k of S.g){const[i,j]=k.split(',').map(Number);const y=S.y+(j+.5)*S.z;return{x:S.x+8,y,x2:S.x+S.w-8,y2:y}}}});

game(2,'torch','손전등 탐험','깜깜한 방에서','room','ghost star clock','깜깜해요! 손전등을 움직여 친구를 찾아 톡 눌러요.','깜깜해도 씩씩한 탐험가!',{
 init(r){S.goal=1+Math.min(2,r);S.x=W/2;S.y=H/2;S.f=shuf(FRIENDS).slice(0,S.goal).map((s,i)=>({s,x:col(i,S.goal,30)+rnd(-14,14),y:PT?rnd(80,H-60):rnd(56,H-56)}));S.t=[]},
 hover:1,see(x,y,tap){S.x=x;S.y=y;const o=near(S.f,x,y,30);if(o&&!o.off){if(!o.s1){o.s1=1;sfx('boo')}if(tap||ptr.size){o.off=1;o.t=T;sfx('sparkle');boom(o.x,o.y,16);hit(o.x,o.y-10,'찾았다!')}}},
 down(x,y){this.see(x,y,1)},move(x,y){this.see(x,y)},
 draw(){spr('clock',40,56,2);spr('gift',W-44,H-54,2);spr('umbrella',W-50,70,2);spr('drum',50,H-50,2);for(const o of S.f)spr(o.s,o.x,o.y+(o.off?-Math.abs(Math.sin((T-o.t)*7))*8:0),2);
  if(S.cheer)return;let c=torchC;if(c.width!==W||c.height!==H){c.width=W;c.height=H}const g=c.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.fillStyle='rgba(16,10,40,.93)';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';g.fillStyle='#000';const h=(x,y,r)=>{for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r-j*j));g.fillRect(Math.round(x)-w,Math.round(y)+j,w*2,1)}};h(S.x,S.y,48);for(const o of S.f)if(o.off)h(o.x,o.y,34);cx.drawImage(c,0,0);ring(S.x,S.y,49,'yel',40,2)},
 hint(){const o=S.f.find(o=>!o.off);return o&&{x:o.x,y:o.y}}});
const torchC=document.createElement('canvas');

game(2,'band','둥둥 꼬마 악단','악기를 두드려요','arcade','drum bell maraca','악기를 마음껏 두드려요. 친구가 춤을 춰요!','신나는 꼬마 음악가!',{
 init(r){S.goal=8;S.i=[['drum','kick','red'],['cymbal','cym','yel'],['maraca','shaker','tea'],['bell','bell','pnk']].map((a,i)=>({s:a[0],q:a[1],c:a[2],x:col(i%(PT?2:4),PT?2:4,8),y:PT?H-140+Math.floor(i/2)*86:H-46,w:PT?100:78,h:76,z:2}));S.k=['robot','dino','alien','frog','ghost'][r];S.b=0},
 down(x,y){const b=S.i.find(b=>inb(b,x,y));if(!b)return;b.dn=1;after(.12,()=>b.dn=0);sfx(b.q);S.b=T;S.fl=!S.fl;boom(b.x,b.y-24,6,b.c);hit(b.x,b.y-30,pick(['둥!','짝!','찰!','얍!']))},
 draw(){rect(W/2-70,PT?146:134,140,10,'yel');rect(W/2-70,PT?156:144,140,4,'org');const q=T-S.b<.3||S.cheer;spr(S.k,W/2,(PT?100:92)-(q?Math.abs(Math.sin(T*14))*10:0),3,{flip:S.fl,rot:q?(S.fl?.14:-.14):0});for(const b of S.i)btn(b)},
 hint(){const b=S.i[(S.got||0)%4];return{x:b.x,y:b.y}}});

game(2,'puddle','첨벙첨벙 물웅덩이','오리랑 첨벙','field','duck boots umbrella','물웅덩이를 눌러요. 오리가 첨벙 뛰어요!','첨벙첨벙 물놀이 대장!',{
 init(r){S.goal=4+Math.floor(r/2);S.p=[];const n=5;for(let i=0;i<n;i++)S.p.push({x:PT?col(i%2,2,20)+(i===4?50:0):col(i,n,14),y:PT?130+Math.floor(i/2)*70:(i%2?H-34:H-84)});S.d={x:W/2,y:PT?80:70,j:0};S.rain=[...Array(24)].map(()=>[rnd(0,W),rnd(0,H)])},
 upd(dt){for(const q of S.rain){q[1]+=160*dt;if(q[1]>H){q[1]=0;q[0]=rnd(0,W)}}},
 down(x,y){if(S.j)return;const p=near(S.p,x,y,46);if(!p)return;S.j=1;const o=S.d;sfx('quack');tw(o,{x:p.x,y:p.y-12},.4,()=>{S.j=0;p.off=1;p.t=T;sfx('splash');boom(p.x,p.y,24,'#8adcf8',110);if(S.p.every(p=>p.off))S.p.forEach(p=>p.off=0);hit(p.x,p.y-20,'첨벙!')});tw(o,{j:1},.2,()=>tw(o,{j:0},.2))},
 draw(){for(const p of S.p){const w=p.off?20+Math.sin((T-p.t)*8)*3:30;for(let k=0;k<3;k++){const c=['#2f86c8','#58b4e8','#9adcf8'][k],a=w-k*8;if(a>0)for(let j=-Math.floor(a/3);j<=a/3;j++){const q=Math.sqrt(Math.max(0,1-(j/(a/3))**2))*a;rect(p.x-q,p.y+j,q*2,1,c)}}}for(const q of S.rain)rect(q[0],q[1],1,6,'#d8f4ff');spr('duck',S.d.x,S.d.y-S.d.j*40,2);spr('boots',S.d.x,S.d.y+20-S.d.j*40,1)},
 hint(){const p=S.p.find(p=>!p.off);return p&&!S.j&&{x:p.x,y:p.y}}});

game(2,'snow','데굴데굴 눈사람','눈덩이를 굴려요','snow','snowman hat tree','눈덩이를 데굴데굴 굴려서 크게 만들어요!','눈사람 만들기 박사!',{
 init(r){S.x=60;S.y=H-60;S.r=9;S.t=26+r*2;S.k=0;S.b=[];S.a=0;S.tr=[]},
 roll(x,y){const d=Math.min(40,dist(S.x,S.y,x,y));if(d<1)return;S.x=clamp(x,24,W-24);S.y=clamp(y,60,H-20);S.r+=d*.018;S.a+=d*.05;S.tr.push([S.x,S.y+S.r]);if(S.tr.length>60)S.tr.shift();if(T-(S.s||0)>.13){S.s=T;sfx('crunch')}if(S.r>=S.t-S.k*7&&!S.w){S.w=1;S.b.push(S.r);sfx('thud');S.k++;if(S.k===2){S.done=1;sfx('sparkle');boom(W/2,H-90,24,'#ffffff');after(.4,()=>ok('귀여운 눈사람 완성!'))}else{popt('하나 더!',W/2,60);S.r=9;S.x=60;S.y=H-60;ptr.clear();S.w=0}}},
 down(x,y){if(S.done)return;this.roll(x,y)},move(x,y){if(!S.done)this.roll(x,y)},
 draw(){for(const t of S.tr)rect(t[0]-6,t[1],12,3,'#c4d8ec');if(S.done){spr('snowman',W/2,H-86+(S.cheer?-Math.abs(Math.sin(T*7))*8:0),4);return}if(S.b[0]){disc(W-60,H-40,S.b[0],'#ffffff')}disc(S.x,S.y,S.r,'#ffffff');for(let i=0;i<3;i++)rect(S.x+Math.cos(S.a+i*2.1)*S.r*.55,S.y+Math.sin(S.a+i*2.1)*S.r*.55,3,3,'#a8c4e0')},
 hint(){if(S.done)return;const l=S.x<W/2;return{x:S.x,y:S.y,x2:l?W-40:40,y2:H-50}}});

game(2,'stamp','쿵쿵 도장 찍기','종이에 콩콩','paper','star heart flower','종이에 도장을 콩콩 찍어요!','도장 찍기 예술가!',{
 init(r){S.goal=6;S.m=[];S.set=[['star:yel','star:red','star:blu'],['heart:pnk','heart:red','heart:pur'],['apple','berry','grape'],['dino','robot','alien'],['flower:pnk','butterfly','flower:org']][r]},
 down(x,y){x=clamp(x,46,W-46);y=clamp(y,50,H-40);const s=S.set[S.m.length%3];S.m.push({x,y,s,t:T,a:rnd(-.3,.3)});sfx('stamp');shake=.08;hit(x,y-24,'콩!')},
 draw(){rect(20,20,W-40,H-36,'ink');rect(22,22,W-44,H-40,'#fffaec');for(let y=40;y<H-24;y+=16)rect(26,y,W-52,1,'#e8dcc0');for(const m of S.m){const k=clamp((T-m.t)*8,0,1);spr(m.s,m.x,m.y,2,{rot:m.a,sx:2-k,sy:2-k})}spr(S.set[S.m.length%3],40,H-14,1)},
 hint(){const i=S.m.length;return{x:col(i%3,3,40),y:(i<3?.36:.68)*H}}});

game(2,'water','쑥쑥 꽃 키우기','물을 솔솔','sky','can flower butterfly','화분을 눌러 물을 줘요. 꽃이 쑥쑥 자라요!','꽃을 사랑하는 정원사!',{
 init(r){const n=r<2?2:3;S.p=[...Array(n)].map((_,i)=>({x:col(i,n,10),g:0,h:0,c:pick(['pnk','red','yel','pur','org'])}));S.goal=n;S.c={x:W/2,y:60,r:0}},
 down(x,y){if(S.b)return;const p=near(S.p.map(p=>Object.assign(p,{y:H-80})),x,y,90);if(!p||p.g>=3)return;S.b=1;tw(S.c,{x:p.x+42,y:H-190+(PT?20:36)},.25,()=>{sfx('water');for(let i=0;i<16;i++)after(i*.03,()=>parts.push({x:p.x+rnd(-8,8),y:H-160+(PT?20:30),vx:0,vy:80,g:200,l:.5,c:'#70c8f8',z:3}));tw(S.c,{r:-.5},.15,()=>{p.g++;tw(p,{h:p.g/3},.4,()=>{S.b=0;S.c.r=0;if(p.g===3){p.off=1;sfx('sparkle');boom(p.x,H-130,14);hit(p.x,H-140,'활짝!')}});sfx('grow')})})},
 draw(){for(const p of S.p){if(p.h>.7)spr('flower:'+p.c,p.x,H-72-p.h*34,3);else if(p.g>0)spr('sprout',p.x,H-64-p.h*20,1.5+p.h*2);else circ(p.x,H-62,4,'brn');spr('pot',p.x,H-36,3)}if(S.cheer){spr('butterfly',W/2+Math.sin(T*2)*80,60+Math.sin(T*5)*14,2)}spr('can',S.c.x,S.c.y,2,{rot:S.c.r})},
 hint(){const p=S.p.find(p=>p.g<3);return p&&!S.b&&{x:p.x,y:H-70}}});

game(2,'block','높이높이 블록 쌓기','누르면 쿵!','room','gift dino box','화면을 톡 눌러요. 블록이 쿵 쌓여요!','하늘까지 블록 대장!',{
 init(r){S.goal=4+Math.floor(r/2);S.b=[];S.h=PT?34:26;S.f=pick(FRIENDS)},
 down(){if(S.b.length>=S.goal||S.w)return;S.w=1;const i=S.b.length,b={x:W/2+rnd(-7,7),y:-20,w:100-i*7,c:['red','yel','grn','blu','pur','org'][i%6]};S.b.push(b);tw(b,{y:H-44-S.h*(i+.5)},.45,()=>{S.w=0;sfx('thud');shake=.12;S.t=T;boom(b.x,b.y+12,8,'#ffffff');hit(b.x+60,b.y,'쿵!')},p=>p*p)},
 draw(){const k=T-(S.t||-9);S.b.forEach((b,i)=>{const q=k<.4&&b.y>0?Math.sin(k*30)*(1-k*2.5)*i:0;panel(b.x-b.w/2+q,b.y-S.h/2,b.w,S.h,b.c);rect(b.x-b.w/2+10+q,b.y-3,b.w-20,5,mixc(COL[b.c],'#ffffff',.35))});if(S.cheer){const t=S.b[S.b.length-1];spr(S.f,W/2,t.y-S.h/2-24-Math.abs(Math.sin(T*8))*8,2)}else spr(S.f,44,H-60,2)},
 hint(){return!S.w&&{x:W/2,y:H/2}}});

const PICS=[{n:'집',s:[['r',-50,-10,100,70,'yel'],['p',[[-66,-10],[0,-66],[66,-10]],'red'],['r',-14,20,28,40,'brn'],['c',32,14,12,'sky']]},{n:'물고기',s:[['p',[[-46,0],[-78,-34],[-78,34]],'yel'],['c',0,0,50,'org'],['c',22,-12,11,'#ffffff'],['p',[[-10,-50],[24,-50],[8,-74]],'red']]},{n:'배',s:[['p',[[-70,20],[70,20],[46,58],[-46,58]],'red'],['r',-5,-64,10,84,'brn'],['p',[[8,-60],[60,10],[8,10]],'yel'],['p',[[-8,-44],[-48,10],[-8,10]],'sky']]},{n:'아이스크림',s:[['p',[[-34,10],[34,10],[0,76]],'org'],['c',0,-2,36,'pnk'],['c',0,-40,26,'#fff0b0'],['c',0,-68,9,'red']]},{n:'자동차',s:[['p',[[-44,-6],[-28,-44],[30,-44],[48,-6]],'sky'],['r',-74,-6,148,40,'red'],['c',-42,36,19,'drk'],['c',42,36,19,'drk']]}];
game(2,'paint','색칠 톡톡','톡 하면 색이 쏙','arcade','heart house fish','하얀 그림을 톡톡 눌러요. 예쁜 색이 나와요!','알록달록 꼬마 화가!',{
 init(r){S.p=PICS[r];S.goal=S.p.s.length;S.f=[]},
 inS(s,x,y){x-=W/2;y-=H/2+8;if(s[0]==='r')return x>=s[1]-6&&x<=s[1]+s[3]+6&&y>=s[2]&&y<=s[2]+s[4];if(s[0]==='c')return dist(x,y,s[1],s[2])<s[3]+5;const q=s[1];let n=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>y)!==(q[j][1]>y)&&x<(q[j][0]-q[i][0])*(y-q[i][1])/(q[j][1]-q[i][1])+q[i][0])n=!n;return n},
 mid(s){return s[0]==='r'?[s[1]+s[3]/2,s[2]+s[4]/2]:s[0]==='c'?[s[1],s[2]]:[s[1].reduce((a,p)=>a+p[0],0)/s[1].length,s[1].reduce((a,p)=>a+p[1],0)/s[1].length]},
 down(x,y){const L=S.p.s;for(let i=L.length-1;i>=0;i--)if(!S.f.includes(i)&&this.inS(L[i],x,y)){let cov=false;for(let j=i+1;j<L.length;j++)if(this.inS(L[j],x,y)&&S.f.includes(j)&&L[j][0]==='c')cov=cov;S.f.push(i);sfx('brush');boom(x,y,12,L[i][L[i].length-1]);S.win=jo(S.p.n,'이','가')+' 완성됐어요!';hit(x,y,'쓱!');return}},
 draw(){panel(W/2-100,H/2-84,200,176,'#fffaec');const X=W/2,Y=H/2+8;S.p.s.forEach((s,i)=>{const c=S.f.includes(i)?s[s.length-1]:'#ffffff';if(s[0]==='r'){rect(X+s[1]-2,Y+s[2]-2,s[3]+4,s[4]+4,'ink');rect(X+s[1],Y+s[2],s[3],s[4],c)}else if(s[0]==='c'){circ(X+s[1],Y+s[2],s[3]+2,'ink');circ(X+s[1],Y+s[2],s[3],c)}else{const q=s[1].map(p=>[X+p[0],Y+p[1]]);poly(q,c);q.forEach((p,k)=>line(...p,...q[(k+1)%q.length],3,'ink'))}})},
 hint(){const i=S.p.s.findIndex((s,i)=>!S.f.includes(i));if(i<0)return;const m=this.mid(S.p.s[i]);const X=W/2,Y=H/2+8;for(let y=-80;y<80;y+=5)for(let x=-80;x<80;x+=5){const h=S.p.s.map((s,k)=>k).filter(k=>!S.f.includes(k)&&this.inS(S.p.s[k],X+x,Y+y));if(h[h.length-1]===i&&dist(x,y,...m)<30)return{x:X+x,y:Y+y}}return{x:X+m[0],y:Y+m[1]}}});

game(2,'bowl','데굴데굴 볼링','와르르 쿵','arcade','pin ball trophy','공을 굴려요! 핀이 와르르 넘어져요.','와르르 볼링 대장!',{
 init(r){const n=[3,3,4,5,6][r];S.p=[];let k=0;for(let row=0;k<n;row++)for(let i=0;i<=row&&k<n;i++,k++)S.p.push({x:W/2+(i-row/2)*34,y:(PT?110:86)-row*22,a:0});S.b={x:W/2,y:H-32,r:0}},
 down(x,y){if(S.r)return;S.r=1;sfx('roll');const X=clamp(x,W/2-60,W/2+60),b=S.b;tw(b,{x:X,y:PT?80:60,r:14},.75,()=>{b.off=1;after(.7,()=>{if(S.p.every(p=>p.off))ok('와르르! 모두 넘어졌어요!');else{S.r=0;S.b={x:W/2,y:H-32,r:0};popt('한 번 더!',W/2,H-80)}})},lin)},
 upd(){if(S.r&&!S.b.off)for(const p of S.p)if(!p.off&&dist(p.x,p.y+12,S.b.x,S.b.y)<44){p.off=1;p.d=p.x<S.b.x?-1:1;if(!S.sn||T-S.sn>.2){sfx('pins');S.sn=T}tw(p,{a:p.d*1.6,x:p.x+p.d*22,y:p.y+12},.35);boom(p.x,p.y,6,'#ffffff')}},
 draw(){poly([[W/2-84,H],[W/2+84,H],[W/2+62,30],[W/2-62,30]],'#e8b468');for(let i=-3;i<=3;i++)line(W/2+i*24,H,W/2+i*17.5,30,1,'#c08840');for(const p of S.p.slice().sort((a,b)=>a.y-b.y))spr('pin',p.x,p.y,2,{rot:p.a});if(!S.b.off){disc(S.b.x,S.b.y,17,'blu');for(let i=0;i<3;i++)circ(S.b.x+Math.cos(S.b.r+i)*7,S.b.y+Math.sin(S.b.r+i)*7,1.6,'ink')}},
 hint(){const p=S.p.find(p=>!p.off);return p&&!S.r&&{x:p.x,y:p.y+20}}});
