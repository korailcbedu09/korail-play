// 만 3세 놀이 15가지: 끌기, 간단한 규칙, 짧은 기억
const C5=['red','yel','blu','grn','pnk','pur'];

game(3,'pong1','통통 핑퐁','공을 튕겨요','lab','ball coin robot','막대를 움직여 공을 통통 튕겨요!','통통 핑퐁 선수!',{
 hover:1,init(r){S.goal=3+r;S.p=W/2;S.w=96-r*7;S.b={x:W/2,y:60,vx:pick([-1,1])*(50+r*6),vy:95+r*10}},
 down(x){S.p=x},move(x){S.p=x},
 upd(dt){const b=S.b,n=2;for(let i=0;i<n;i++){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;if(b.x<18||b.x>W-18){b.x=clamp(b.x,18,W-18);b.vx*=-1;sfx('wall')}if(b.y<32){b.y=32;b.vy=Math.abs(b.vy);sfx('wall')}if(b.vy>0&&b.y>H-42&&b.y<H-24&&Math.abs(b.x-S.p)<S.w/2+10){b.vy=-Math.abs(b.vy);b.vx=clamp(b.vx+(b.x-S.p)*1.6,-120,120);b.y=H-43;sfx('ping');boom(b.x,b.y,6);if(hit(b.x,b.y-20))return}if(b.y>H+20){sfx('pong');popt('다시!',W/2,H/2);b.x=S.p;b.y=60;b.vy=Math.abs(b.vy)}}},
 draw(){for(let y=24;y<H;y+=16)rect(W/2-1,y,3,8,'#4c7098');rect(0,18,6,H,'#80a8d0');rect(W-6,18,6,H,'#80a8d0');rect(0,18,W,4,'#80a8d0');panel(clamp(S.p,S.w/2,W-S.w/2)-S.w/2,H-32,S.w,13,'yel');disc(S.b.x,S.b.y,9,'#ffffff')},
 hint(){return{x:clamp(S.b.x,20,W-20),y:H-26,hold:1}}});

const cardDeck=['dino','robot','ghost','alien','frog','rocket','apple','star','car:red','heart','butterfly','mush'];
game(3,'memory','반짝 메모리 카드','짝을 기억해요','arcade','robot robot star','카드를 잘 보고 기억해요. 같은 그림 두 장을 찾아요!','반짝반짝 기억 대장!',{
 init(r){const n=[2,3,3,4,6][r];S.goal=n;const k=shuf(cardDeck).slice(0,n);const cs=PT?(n<=3?2:n===4?2:3):(n===2?4:n===3?3:n===4?4:6),rs=n*2/cs;const cw=Math.min(66,(W-20)/cs-6),ch=Math.min(80,(H-36)/rs-6);S.c=shuf([...k,...k]).map((s,i)=>({s,x:W/2+(i%cs-(cs-1)/2)*(cw+6),y:22+(H-26)/2+(Math.floor(i/cs)-(rs-1)/2)*(ch+6),w:cw,h:ch,f:1}));S.w=1;after(1.8+n*.35,()=>{S.c.forEach(c=>c.f=0);S.w=0;sfx('flip')});S.o=[]},
 down(x,y){if(S.w)return;const c=S.c.find(c=>!c.f&&inb(c,x,y));if(!c)return;c.f=1;c.t=T;sfx('flip');S.o.push(c);if(S.o.length===2){const[a,b]=S.o;S.o=[];S.w=1;after(.45,()=>{if(a.s===b.s){sfx('match');boom(a.x,a.y,10);boom(b.x,b.y,10);a.m=b.m=1;S.w=0;hit((a.x+b.x)/2,(a.y+b.y)/2,'짝!')}else after(.6,()=>{a.f=b.f=0;sfx('flip');S.w=0})})}},
 draw(){for(const c of S.c){const k=c.f&&c.t?clamp((T-c.t)*7,.1,1):1,w=c.w*k;if(c.f){panel(c.x-w/2,c.y-c.h/2,w,c.h,c.m?'#ffe890':'#fffaec');if(k>.6)spr(c.s,c.x,c.y-(c.m?Math.abs(Math.sin(T*5))*3:0),c.w>50?2:1)}else{panel(c.x-c.w/2,c.y-c.h/2,c.w,c.h,'tea');spr('star:yel',c.x,c.y,1)}}},
 hint(){if(S.w)return;const o=S.o[0];const c=o?S.c.find(c=>!c.f&&c.s===o.s):S.c.find(c=>!c.f);return c&&{x:c.x,y:c.y}}});

game(3,'catch','과일 받기','바구니로 쏙쏙','field','apple basket banana','바구니를 움직여 떨어지는 과일을 받아요!','과일 받기 선수!',{
 hover:1,init(r){S.goal=5+r;S.x=W/2;S.f=[];S.n=0;S.v=58+r*9;S.st=[]},
 down(x){S.x=x},move(x){S.x=x},
 upd(dt){S.n-=dt;if(S.n<=0){S.n=1.35-R*.08;S.f.push({s:pick(['apple','banana','grape','berry','melon']),x:rnd(30,W-30),y:-14,a:0})}for(const f of S.f){f.y+=S.v*dt;f.a+=dt;if(f.y>H-46&&f.y<H-20&&Math.abs(f.x-S.x)<44){f.off=1;sfx('catch');S.st.push(f.s);if(hit(f.x,H-60))break}else if(f.y>H+16){f.off=1;sfx('bump')}}S.f=S.f.filter(f=>!f.off)},
 draw(){spr('tree',34,H-72,2);spr('tree',W-34,H-72,2);for(const f of S.f)spr(f.s,f.x,f.y,1.5,{rot:Math.sin(f.a*3)*.2});S.st.slice(-3).forEach((s,i)=>spr(s,S.x-16+i*16,H-46,1));spr('basket',clamp(S.x,40,W-40),H-26,2)},
 hint(){const f=S.f.slice().sort((a,b)=>b.y-a.y)[0];return{x:clamp(f?f.x:W/2,24,W-24),y:H-26,hold:1}}});

game(3,'clouds','구름 징검다리','색깔을 듣고 폴짝','sky','cloud frog star','말하는 색깔 구름으로 폴짝 뛰어요!','폴짝폴짝 구름 여행가!',{
 init(r){S.goal=3+(r>2);S.n=r<2?2:3;S.f={x:W/2,y:H-30,j:0};this.lay(0)},
 lay(s){const c=shuf(C5).slice(0,S.n);S.c=c.map((k,i)=>({k,x:col(i,S.n,10),y:PT?H-140:H-124}));S.t=pick(S.c);S.s=s;ask((CN[S.t.k])+' 구름은 어디 있을까요?')},
 down(x,y){if(S.j)return;const c=near(S.c,x,y,50);if(!c)return;if(c!==S.t){c.r=T;no(CN[S.t.k]+' 구름을 찾아봐요!');return}S.j=1;sfx('jump');tw(S.f,{x:c.x,y:c.y-24},.4,()=>{S.b=T;boom(c.x,c.y,10,c.k);if(!hit(c.x,c.y-44,'폴짝!'))after(.35,()=>{S.old=1;tw(S.f,{y:H-30},.35,()=>{S.j=0;this.lay(S.s+1)})})});tw(S.f,{j:1},.2,()=>tw(S.f,{j:0},.2))},
 draw(){spr('cloud',S.f.x,H-10,2);for(const c of S.c)spr('cloud:'+c.k,c.x+(c.r&&T-c.r<.3?Math.sin(T*50)*3:0),c.y+Math.sin(T*2+c.x)*2,PT&&S.n>2?1.6:2);spr('frog',S.f.x,S.f.y-S.f.j*34,2)},
 hint(){return!S.j&&{x:S.t.x,y:S.t.y}}});

game(3,'fishing','꼬마 낚시왕','낚싯줄을 톡','sea','fish:org boat fish:pnk','바다를 눌러 낚싯줄을 내려요. 물고기를 잡아요!','물고기 낚시왕!',{
 init(r){S.goal=2+Math.min(2,r);S.t=r>1?pick(['org','pnk','grn']):null;S.x=W/2;S.h=0;S.f=[];const cs=['org','pnk','grn'];for(let i=0;i<5+(r>1?1:0);i++){const d=pick([-1,1]);S.f.push({x:rnd(0,W),y:96+i*(H-130)/6,d,v:rnd(16,28)+r*2,c:cs[i%3]})}if(S.t)ask(CN[{org:'org',pnk:'pnk',grn:'grn'}[S.t]]+' 물고기를 잡아 주세요!')},
 upd(dt){for(const f of S.f){if(f.c1)continue;f.x+=f.d*f.v*dt;if(f.x>W+20)f.x=-20;if(f.x<-20)f.x=W+20}
  if(S.go===1){S.h+=170*dt;const q=S.f.find(f=>!f.c1&&Math.abs(f.x-S.x)<20&&Math.abs(f.y-(60+S.h))<11&&(!S.t||f.c===S.t));if(q){q.c1=1;S.k=q;S.go=2;sfx('grab');sfx('reel')}else if(60+S.h>H-24)S.go=2}
  if(S.go===2){S.h-=150*dt;if(S.k){S.k.x=S.x;S.k.y=60+S.h+8}if(S.h<=0){S.h=0;S.go=0;if(S.k){sfx('splash');boom(S.x,56,14,'#a8e8ff');S.f.splice(S.f.indexOf(S.k),1);const c=S.k.c;S.k=null;S.f.push({x:-20,y:rnd(110,H-40),d:1,v:rnd(18,28),c});hit(S.x,70,'잡았다!')}}}},
 down(x){if(S.go)return;S.go=1;S.x=clamp(x,30,W-30);sfx('plop')},
 draw(){rect(0,0,W,46,'#a8e0f0');for(let x=0;x<W;x+=16)rect(x+Math.sin(T*2)*3,44+(x/16%2)*2,12,3,'#ffffff');spr('boat',S.x,38,2);spr('alien',S.x-14,22,1);line(S.x,48,S.x,60+S.h,1,'#ffffff');rect(S.x-1,58+S.h,3,7,'yel');rect(S.x-4,62+S.h,4,3,'yel');for(const f of S.f)spr('fish:'+f.c,f.x,f.y,1.5,{flip:f.d<0&&!f.c1,rot:f.c1?-1.3:0});if(S.t){panel(4,H-34,48,30,'#fffaec');spr('fish:'+S.t,28,H-19,1)}},
 hint(){if(S.go)return;for(const f of S.f){if(S.t&&f.c!==S.t)continue;const t=(f.y-60)/170,x=f.x+f.d*f.v*t;if(x>40&&x<W-40)return{x,y:f.y}}}});

function picOf(k,bgc,w=96,h=96){const c=document.createElement('canvas');c.width=w;c.height=h;const o=cx;cx=c.getContext('2d');cx.imageSmoothingEnabled=false;rect(0,0,w,h,bgc);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)rect(i*w/8,j*h/8,w/8,h/8,mixc(C(bgc),'#ffffff',.25));spr(k,w/2,h/2,Math.floor(Math.min(w,h)/28));cx=o;return c}
game(3,'jigsaw','조각조각 퍼즐','그림을 맞춰요','room','robot box star','조각을 끌어다 그림을 완성해요!','퍼즐 척척박사!',{
 init(r){const k=pick(FRIENDS.filter(f=>f!==GV.p));GV.p=k;S.k=k;const cs=r>2?3:2,rs=2,Z=120;S.im=picOf(k,pick(['sky','#ffd070','#ffb0c8','#b0e8a0']),Z,Z);S.cs=cs;S.rs=rs;S.pw=Z/cs;S.ph=Z/rs;S.bx=PT?W/2-Z/2:28;S.by=PT?30:(H-Z)/2+6;S.goal=cs*rs;S.items=shuf([...Array(cs*rs).keys()]).map((n,i)=>{const x=PT?col(i%3,3,8):W-52-((i%2)*76)-(0),y=PT?200+Math.floor(i/3)*72:(cs*rs>4?46+Math.floor(i/2)*70:78+Math.floor(i/2)*86);return{n,x,y,hx:x,hy:y,tx:S.bx+(n%cs+.5)*S.pw,ty:S.by+(Math.floor(n/cs)+.5)*S.ph}})},
 down(x,y){dgDown(x,y,44)},move:dgMove,up(){const o=S.d;S.d=null;if(!o)return;if(dist(o.x,o.y,o.tx,o.ty)<30){o.done=1;tw(o,{x:o.tx,y:o.ty},.1);sfx('snap');S.win=NM[S.k]+' 그림 완성!';hit(o.tx,o.ty,'착!')}else{if(dist(o.x,o.y,S.bx+60,S.by+60)<80)sfx('bump');dgHome(o)}},
 draw(){panel(S.bx-6,S.by-6,132,132,'#fffaec');cx.globalAlpha=.18;cx.drawImage(S.im,S.bx,S.by);cx.globalAlpha=1;for(let i=1;i<S.cs;i++)rect(S.bx+i*S.pw,S.by,1,120,'gry');rect(S.bx,S.by+60,120,1,'gry');for(const o of S.items.slice().sort((a,b)=>(b.done||0)-(a.done||0))){const x=Math.round(o.x-S.pw/2),y=Math.round(o.y-S.ph/2);if(!o.done)rect(x-2,y-2,S.pw+4,S.ph+4,'ink');cx.drawImage(S.im,(o.n%S.cs)*S.pw,Math.floor(o.n/S.cs)*S.ph,S.pw,S.ph,x,y,S.pw,S.ph)}},
 hint(){const o=S.items.find(i=>!i.done);return o&&{x:o.x,y:o.y,x2:o.tx,y2:o.ty}}});

game(3,'parking','색깔 주차장','같은 색에 쏙','road','car:red car:blu cone2','자동차를 같은 색 주차장에 넣어 주세요!','주차 척척 운전사!',{
 init(r){const n=[2,3,3,4,4][r];S.goal=n;const c=shuf(['red','yel','blu','pnk']).slice(0,n);const pos=shuf(c);S.g=pos.map((k,i)=>({k,x:PT&&n>3?col(i%2,2,14):col(i,n,8),y:PT&&n>3?62+Math.floor(i/2)*62:PT?78:66}));S.items=c.map((k,i)=>({k,s:'car:'+k,x:PT&&n>2?col(i%2,2,14):col(i,n,8),y:PT&&n>2?H-94+Math.floor(i/2)*56:H-38}));S.items.forEach(i=>{i.hx=i.x;i.hy=i.y})},
 down(x,y){if(dgDown(x,y,36))sfx('engine')},move:dgMove,up(){const o=S.d;S.d=null;if(!o)return;const g=near(S.g,o.x,o.y,44);if(g&&g.k===o.k){o.done=1;g.off=1;tw(o,{x:g.x,y:g.y+4},.15);sfx('honk');hit(g.x,g.y-16,'주차!')}else{if(g)no('같은 색을 찾아봐요!');dgHome(o)}},
 draw(){rect(0,H/2-16,W,PT?26:34,'#606880');for(let x=0;x<W;x+=30)rect(x+6,H/2-1,16,3,'#fff4dc');for(const g of S.g){panel(g.x-34,g.y-26,68,52,g.k);rect(g.x-28,g.y-14,56,38,'#4b5268');for(let i=0;i<4;i++)rect(g.x-28,g.y-14+i*4,56,1,'#6c7490')}for(const o of S.items)spr(o.s,o.x,o.y,PT&&S.goal>3?1.6:2)},
 hint(){const o=S.items.find(i=>!i.done);if(!o)return;const g=S.g.find(g=>g.k===o.k);return{x:o.x,y:o.y,x2:g.x,y2:g.y}}});

const SC=[['pnk','딸기'],['brn','초코'],['yel','바나나'],['grn','멜론'],['wht','우유']];
game(3,'icecream','아이스크림 쌓기','똑같이 만들어요','kitchen','cone scoop:pnk scoop:brn','옆에 있는 아이스크림과 똑같이, 아래부터 쌓아요!','아이스크림 요리사!',{
 init(r){S.n=[2,2,3,3,4][r];S.f=shuf(SC).slice(0,r<2?3:4);S.o=[...Array(S.n)].map(()=>pick(S.f)[0]);S.m=[];S.b=S.f.map((f,i)=>({k:f[0],n:f[1],x:col(i,S.f.length,8),y:H-30,w:W/S.f.length-12,h:54,c:'#fffaec'}));S.cy=PT?H-116:H-88},
 down(x,y){if(S.w)return;const b=S.b.find(b=>inb(b,x,y));if(!b)return;b.dn=1;after(.1,()=>b.dn=0);if(b.k!==S.o[S.m.length]){no('옆 그림을 보고, 아래부터 차례로!');return}sfx('scoop');S.w=1;const q={k:b.k,x:b.x,y:b.y};S.m.push(q);const i=S.m.length;tw(q,{x:W*.68,y:S.cy-10-i*17},.3,()=>{S.w=0;sfx('drop');if(i===S.n)ok('맛있는 아이스크림 완성!')})},
 draw(){panel(W*.27-44,24,88,S.cy+18,'#fffaec');txt('이렇게!',W*.27,38,12,'red');spr('cone',W*.27,S.cy+8,1.5);S.o.forEach((k,i)=>spr('scoop:'+k,W*.27,S.cy-10-(i+1)*17,1.5));spr('cone',W*.68,S.cy+8,1.5);if(!S.m.length||S.w)0;S.m.forEach(q=>spr('scoop:'+q.k,q.x,q.y,1.5));if(!S.w&&S.m.length<S.n)ring(W*.68,S.cy-10-(S.m.length+1)*17,14,'#ffffff',14,2);for(const b of S.b){btn(b);spr('scoop:'+b.k,b.x,b.y-7,1.3);txt(b.n,b.x,b.y+17,12)}},
 hint(){if(S.w)return;const b=S.b.find(b=>b.k===S.o[S.m.length]);return b&&{x:b.x,y:b.y}}});

function mkMaze(c,r,loops){const w=[...Array(r)].map(()=>[...Array(c)].map(()=>({r:1,d:1,v:0})));const go=(x,y)=>{w[y][x].v=1;for(const[a,b]of shuf([[1,0],[-1,0],[0,1],[0,-1]])){const X=x+a,Y=y+b;if(X<0||Y<0||X>=c||Y>=r||w[Y][X].v)continue;if(a===1)w[y][x].r=0;if(a===-1)w[y][X].r=0;if(b===1)w[y][x].d=0;if(b===-1)w[Y][x].d=0;go(X,Y)}};go(0,0);for(let i=0;i<loops;i++){const x=ri(0,c-2),y=ri(0,r-2);pick([1,0])?w[y][x].r=0:w[y][x].d=0}return w}
const openM=(m,x,y,a,b)=>{const X=x+a,Y=y+b;if(X<0||Y<0||Y>=m.length||X>=m[0].length)return false;return a===1?!m[y][x].r:a===-1?!m[y][X].r:b===1?!m[y][x].d:!m[Y][x].d};
function bfs(open,s,t,c,r){const key=(x,y)=>y*c+x,prev=new Map([[key(...s),null]]),q=[s];while(q.length){const[x,y]=q.shift();if(x===t[0]&&y===t[1]){const p=[];let k=[x,y];while(k){p.unshift(k);k=prev.get(key(...k))}return p}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=c||Y>=r||prev.has(key(X,Y))||!open(x,y,a,b))continue;prev.set(key(X,Y),[x,y]);q.push([X,Y])}}return null}
function drawMaze(c){for(let y=0;y<S.r;y++)for(let x=0;x<S.c;x++){const X=S.ox+x*S.z,Y=S.oy+y*S.z,m=S.m[y][x];if(m.r&&x<S.c-1)rect(X+S.z-2,Y-2,4,S.z+4,c);if(m.d&&y<S.r-1)rect(X-2,Y+S.z-2,S.z+4,4,c)}rect(S.ox-4,S.oy-4,S.c*S.z+8,4,c);rect(S.ox-4,S.oy+S.r*S.z,S.c*S.z+8,4,c);rect(S.ox-4,S.oy-4,4,S.r*S.z+8,c);rect(S.ox+S.c*S.z,S.oy-4,4,S.r*S.z+8,c)}
const MC=(i,j)=>[S.ox+(i+.5)*S.z,S.oy+(j+.5)*S.z];
game(3,'eatmaze','냠냠 골목길','쿠키를 모두 냠냠','night','monster cookie cookie','가고 싶은 곳을 눌러요. 쿠키를 모두 먹어요!','골목길 냠냠 대장!',{
 init(r){S.c=PT?4:6;S.r=PT?5:4;S.z=PT?52:50;S.ox=(W-S.c*S.z)/2;S.oy=PT?32:26;S.m=mkMaze(S.c,S.r,14);S.p=[0,0];const[x,y]=MC(0,0);S.o={x,y};S.q=[];S.goal=5+r;const cs=shuf([...Array(S.c*S.r-1).keys()].map(i=>i+1)).slice(0,S.goal);S.k=cs.map(i=>({i:i%S.c,j:Math.floor(i/S.c)}))},
 down(x,y){const i=clamp(Math.floor((x-S.ox)/S.z),0,S.c-1),j=clamp(Math.floor((y-S.oy)/S.z),0,S.r-1);const p=bfs((x,y,a,b)=>openM(S.m,x,y,a,b),S.p,[i,j],S.c,S.r);S.q=p?p.slice(1):[];if(!S.mv)this.go()},
 go(){const n=S.q.shift();if(!n){S.mv=0;return}S.mv=1;S.fl=n[0]<S.p[0]?1:n[0]>S.p[0]?0:S.fl;S.p=n;const[x,y]=MC(...n);tw(S.o,{x,y},.2,()=>{const k=S.k.find(k=>!k.off&&k.i===n[0]&&k.j===n[1]);if(k){k.off=1;sfx('munch');sfx('coin');if(hit(x,y,'냠!'))return}else sfx('step');this.go()},lin)},
 draw(){rect(S.ox,S.oy,S.c*S.z,S.r*S.z,'#241a50');drawMaze('#58c8c0');for(const k of S.k)if(!k.off){const[x,y]=MC(k.i,k.j);spr('cookie',x,y+Math.sin(T*4+k.i)*1.5,1)}spr(S.mv&&Math.sin(T*22)>0?'monster2':'monster',S.o.x,S.o.y,1.3,{flip:S.fl})},
 hint(){if(S.mv)return;const k=S.k.find(k=>!k.off);if(!k)return;const[x,y]=MC(k.i,k.j);return{x,y}}});

game(3,'claw','인형 뽑기','집게를 내려요','arcade','claw dino gift','집게가 인형 위에 오면 톡 눌러요!','인형 뽑기 달인!',{
 init(r){const n=PT?3:4;S.t=shuf(['dino','robot','ghost','alien','frog','chick']).slice(0,n).map((s,i)=>({s,x:col(i,n,PT?18:34),y:H-52}));S.g=r>1?pick(S.t):null;S.v=52+r*8;S.d=1;S.x=40;S.h=0;S.goal=r===0||r===2?1:2;if(S.g)ask(jo(NM[S.g.s],'을','를')+' 뽑아 주세요!')},
 upd(dt){if(!S.go){S.x+=S.d*S.v*dt;if(S.x>W-36)S.d=-1;if(S.x<36)S.d=1;if(T-(S.s||0)>.45){S.s=T;sfx('motor')}}else if(S.go===1){S.h+=110*dt;if(S.h>=H-142){S.go=2;const q=S.t.find(t=>!t.off&&Math.abs(t.x-S.x)<24);sfx(q?'grab':'bump');if(q){S.k=q}}}else if(S.go===2){S.h-=90*dt;if(S.k){S.k.x=S.x;S.k.y=60+S.h+40}if(S.h<=0){S.h=0;S.go=0;if(S.k){const k=S.k;S.k=null;if(S.g&&k!==S.g){no(jo(NM[S.g.s],'을','를')+' 찾아봐요!');k.x=k.hx;tw(k,{y:H-52},.4,()=>sfx('drop'));return}k.off=1;boom(k.x,k.y,18);sfx('sparkle');S.win=NM[k.s]+' 인형을 뽑았어요!';if(!hit(k.x,90,'뽑았다!')&&S.g){S.g=pick(S.t.filter(t=>!t.off));ask(jo(NM[S.g.s],'을','를')+' 뽑아 주세요!')}}else popt('다시!',S.x,90)}}},
 down(){if(!S.go){S.go=1;for(const t of S.t)if(t.hx==null)t.hx=t.x;sfx('launch')}},
 draw(){rect(10,18,W-20,H-26,'#8adcf0');rect(10,18,6,H-26,'red');rect(W-16,18,6,H-26,'red');rect(10,18,W-20,12,'red');for(let x=20;x<W-20;x+=14)rect(x,22,5,5,Math.floor(T*3+x/14)%2?'yel':'wht');rect(16,H-28,W-32,20,'pnk');for(let i=0;i<14;i++)circ(24+i*(W-48)/13,H-26,8,i%2?'#ffd0e0':'pnk');rect(16,40,W-32,4,'gry');rect(S.x-10,36,20,10,'drk');rect(S.x-2,46,4,S.h+6,'gry');for(const t of S.t)if(!t.off)spr(t.s,t.x,t.y,2);spr(S.go===2?'clawc':'claw',S.x,62+S.h,2);rect(16,H-22,W-32,14,'#ffd0e0');if(S.g&&!S.cheer){panel(W/2-22,48,44,40,'#fffaec');spr(S.g.s,W/2,68,1)}},
 hint(){if(S.go)return;const t=S.g||S.t.find(t=>!t.off);return t&&Math.abs(S.x-t.x)<8&&{x:W/2,y:H/2}}});

const PATHS=[t=>[t,.5],t=>[t,.5+Math.sin(t*6.3)*.32],t=>[t,Math.abs(((t*2.5)%1)*2-1)*.7+.15],t=>[.5+Math.cos(t*5.6+2.4)*.5*(1-.08*t),.5+Math.sin(t*5.6+2.4)*.45],t=>{const a=t*11,q=.12+.38*t;return[.5+Math.cos(a)*q,.5+Math.sin(a)*q]}];
game(3,'trace','꼬불꼬불 길 따라','길을 따라가요','field','car:yel flower star','자동차를 길을 따라 끝까지 움직여요!','길 찾기 운전왕!',{
 init(r){const f=PATHS[r];S.p=[...Array(61)].map((_,i)=>{const q=f(i/60);return PT?[40+q[1]*(W-80),50+q[0]*(H-100)]:[36+q[0]*(W-72),44+q[1]*(H-90)]});S.i=0;S.s=0;S.d0=['car:red','train','car:blu','wagon:pur','car:yel'][r]},
 go(x,y){let n=0;while(S.i<60&&n<14){const q=S.p[S.i+1];let ok1=false;for(let k=1;k<=5&&S.i+k<=60;k++)if(dist(x,y,...S.p[S.i+k])<17||(dist(x,y,...S.p[S.i+k])<=dist(x,y,...S.p[S.i+k-1])&&dist(x,y,...S.p[S.i+k])<30)){ok1=true}if(!ok1)break;S.i++;n++}if(n){if(T-S.s>.16){S.s=T;sfx('motor')}if(S.i>=60){sfx('honk');ok('도착! 끝까지 잘 왔어요!')}}},
 down(x,y){S.on=dist(x,y,...S.p[S.i])<44;if(S.on){sfx('engine');this.go(x,y)}},move(x,y){if(S.on)this.go(x,y)},
 draw(){for(const q of S.p)circ(q[0],q[1],17,'#5a607c');for(let i=0;i<60;i+=3)circ(...S.p[i],2,i<S.i?'yel':'#fff4dc');spr('house',S.p[60][0],S.p[60][1]-8,1);const[x,y]=S.p[S.i];spr(S.d0,x,y,1)},
 hint(){const a=S.p[S.i],b=S.p[Math.min(60,S.i+4)];return{x:a[0],y:a[1],x2:b[0],y2:b[1]}}});

game(3,'countdown','로켓 발사!','거꾸로 세어요','space','rocket star alien','큰 수부터 거꾸로 눌러요. 로켓이 발사돼요!','우주로 간 로켓 대장!',{
 init(r){S.n=[3,3,4,5,5][r];S.k=S.n;S.b=[];const sp=shuf([...Array(S.n).keys()]);sp.forEach((n,i)=>{const l=i%2;S.b.push({v:n+1,x:PT?(l?W-42:42):(l?W-60-(Math.floor(i/2)%2)*50:60+(Math.floor(i/2)%2)*50),y:(PT?70:58)+Math.floor(i/2)*(PT?72:62),w:46,h:46,c:C5[n]})});S.y=H-74;ask(['','','','셋, 둘, 하나!','넷, 셋, 둘, 하나!','다섯, 넷, 셋, 둘, 하나!'][S.n]+' 거꾸로 눌러요!')},
 down(x,y){if(S.go)return;const b=S.b.find(b=>!b.off&&inb(b,x,y));if(!b)return;if(b.v!==S.k){no(jo(['','하나','둘','셋','넷','다섯'][S.k],'을','를')+' 찾아봐요!');return}b.off=1;sfx('beep');popt(''+b.v,W/2,60);boom(b.x,b.y,8,b.c);S.k--;if(!S.k){S.go=1;sfx('blast');shake=1;tw(S,{y:-80},1.5,()=>ok('로켓 발사! 우주로 슝!'),p=>p*p*p)}},
 draw(){rect(W/2-50,H-16,100,16,'gry');rect(W/2-40,H-20,80,5,'yel');if(!S.go)rect(W/2+26,H-110,5,94,'red');spr('rocket',W/2+(S.go?Math.sin(T*70)*1.5:0),S.y,3);if(S.go){for(let i=0;i<3;i++)circ(W/2+rnd(-8,8),S.y+56+i*9,12-i*3,['#ffffff','yel','org'][i]);if(Math.random()<.7)parts.push({x:W/2+rnd(-30,30),y:H-16,vx:rnd(-50,50),vy:-10,g:0,l:.7,c:'#e8e0f0',z:6})}for(const b of S.b)if(!b.off){btn(b);txt(b.v,b.x,b.y+1,24,'#ffffff','center','ink')}},
 hint(){const b=S.b.find(b=>b.v===S.k&&!b.off);return b&&{x:b.x,y:b.y}}});

game(3,'pump','후후 풍선 불기','꾹 누르고 있어요','sky','balloon:red balloon:yel balloon:blu','꾹 누르면 풍선이 커져요. 점선까지 커지면 손을 떼요!','풍선 불기 대장!',{
 init(r){S.r=10;S.t=[38,46,34,50,42][r]*(PT?1:.95);S.z=[13,12,11,10,9][r];S.c=pick(C5);S.y=H/2-6},
 down(){S.on=1},up(){if(!S.on)return;S.on=0;if(S.r>=S.t-S.z+2){sfx('sparkle');S.fly=1;tw(S,{y:-70},1.4,0,p=>p*p);ok('딱 맞았어요! 풍선이 두둥실!')}else if(S.r>16){popt('조금 더!',W/2,40);ui.msg('조금만 더 불어 볼까요? 꾹 눌러요!')}},
 upd(dt){if(S.on){S.r+=17*dt;if(T-(S.s||0)>.14){S.s=T;sfx('inflate')}if(S.r>S.t+S.z){S.on=0;ptr.clear();sfx('bang');boom(W/2,S.y,40,S.c,160);S.r=10;no('앗, 너무 커졌어요! 점선에서 손을 떼요.')}}},
 draw(){const x=W/2,y=S.y;if(!S.fly)for(let q=-1;q<=1;q+=2)0;line(x,y+S.r,x+Math.sin(T*2)*3,S.fly?y+S.r+40:H-52,2,'#ffffff');poly([[x-6,y+S.r+7],[x+6,y+S.r+7],[x,y+S.r-3]],S.c);disc(x,y,S.r,S.c);if(!S.fly){ring(x,y,S.t,S.r>=S.t-S.z+2?'yel':'#ffffff',34,3)}rect(x-34,H-50,68,14,'drk');panel(x-26,H-40+(S.on?Math.sin(T*30)*3:0),52,34,'red');txt('꾹!',x,H-22,12,'#ffffff');spr('dino',x-(PT?74:110),H-50,2);spr('chick',x+(PT?74:110),H-46,2)},
 hint(){return S.fly?null:{x:W/2,y:H-24,hold:'pump'}}});

game(3,'shapes','모양 쏙쏙 끼우기','구멍에 딱 맞게','lab','key gem:red star:blu','모양을 끌어다 같은 구멍에 쏙 넣어요!','모양 끼우기 박사!',{
 init(r){const n=[2,3,3,4,4][r];S.goal=n;const k=shuf(Object.keys(SHP)).slice(0,n);S.g=shuf(k).map((q,i)=>({k:q,x:PT&&n>3?col(i%2,2,20):col(i,n,14),y:PT&&n>3?74+Math.floor(i/2)*76:PT?100:78}));S.items=k.map((q,i)=>({k:q,c:C5[i],x:col(i,n,14),y:H-(PT?50:40)}));S.items.forEach(i=>{i.hx=i.x;i.hy=i.y});S.R=PT?22:26},
 down(x,y){dgDown(x,y,40)},move:dgMove,up(){const o=S.d;S.d=null;if(!o)return;const g=near(S.g,o.x,o.y,38);if(g&&g.k===o.k){o.done=1;g.off=1;tw(o,{x:g.x,y:g.y},.1);sfx('snap');boom(g.x,g.y,10,o.c);hit(g.x,g.y-10,SHP[o.k]+'!')}else{if(g)no('어떤 구멍에 맞을까요?');dgHome(o)}},
 draw(){const b=PT&&S.goal>3?172:PT?120:96;panel(12,22,W-24,b,'org');for(const g of S.g){shp(g.k,g.x,g.y,S.R+4,'#3c1c30',false);shp(g.k,g.x,g.y+2,S.R+1,'#241028',false)}for(const o of S.items)shp(o.k,o.x,o.y,S.R,o.c)},
 hint(){const o=S.items.find(i=>!i.done);if(!o)return;const g=S.g.find(g=>g.k===o.k);return{x:o.x,y:o.y,x2:g.x,y2:g.y}}});

game(3,'starship','우주 별 줍기','우주선을 움직여요','space','ship star rock','우주선을 움직여서 별을 주워요!','별을 모은 우주 비행사!',{
 hover:1,init(r){S.goal=5+r;S.x=W/2;S.y=H-50;S.tx=S.x;S.ty=S.y;S.s=[...Array(S.goal)].map((_,i)=>({x:rnd(24,W-24),y:rnd(34,H-90),p:i}));S.k=[...Array(r>1?r-1:0)].map(()=>({x:rnd(0,W),y:rnd(50,H-80),vx:rnd(-24,24),vy:rnd(-14,14)}))},
 down(x,y){S.tx=x;S.ty=y;sfx('launch')},move(x,y){S.tx=x;S.ty=y},
 upd(dt){const k=1-Math.exp(-5*dt);S.x+=(S.tx-S.x)*k;S.y+=(S.ty-S.y)*k;for(const s of S.s)if(!s.off&&dist(s.x,s.y,S.x,S.y)<24){s.off=1;sfx('star');boom(s.x,s.y,10,'yel');if(hit(s.x,s.y))return}for(const q of S.k){q.x=(q.x+q.vx*dt+W)%W;q.y=clamp(q.y+q.vy*dt,30,H-20);if(dist(q.x,q.y,S.x,S.y)<24&&!(S.h>T)){S.h=T+1;sfx('bump');q.vx*=-1;S.tx=clamp(S.x+(S.x-q.x)*3,20,W-20);S.ty=clamp(S.y+(S.y-q.y)*3,30,H-20)}}},
 draw(){for(const s of S.s)if(!s.off)spr('starf',s.x,s.y+Math.sin(T*3+s.p)*3,1);for(const q of S.k)spr('rock',q.x,q.y,1.3,{rot:T*.5});if(dist(S.x,S.y,S.tx,S.ty)>6)rect(S.x-3,S.y+22,6,6+Math.sin(T*40)*4,'yel');spr('ship',S.x,S.y,2,{rot:clamp((S.tx-S.x)*.006,-.4,.4)})},
 hint(){const s=S.s.find(s=>!s.off);return s&&{x:s.x,y:s.y}}});
