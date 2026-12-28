// 만 4세 놀이 15가지: 타이밍, 수 세기, 길 찾기, 규칙 지키기
game(4,'brick','와장창 벽돌 깨기','공으로 벽돌을 톡','arcade','ball gem:red gem:yel','막대로 공을 튕겨 벽돌을 모두 깨요!','벽돌 깨기 챔피언!',{
 hover:1,init(r){const cs=PT?5:7,rs=[1,2,2,3,3][r];S.b=[];const w=(W-24)/cs;for(let j=0;j<rs;j++)for(let i=0;i<cs;i++)if(r!==2||(i+j)%2===0)S.b.push({x:12+w*(i+.5),y:34+j*20,w:w-3,h:17,c:C5[(j+i*(r%2))%6]});S.p=W/2;S.w=84-r*5;S.o={x:W/2,y:H-60,vx:60,vy:-(125+r*10)};S.wait=.8},
 down(x){S.p=x},move(x){S.p=x},
 upd(dt){if(S.wait>0){S.wait-=dt;S.o.x=S.p;return}const o=S.o;for(let q=0;q<3;q++){const d=dt/3;o.x+=o.vx*d;o.y+=o.vy*d;if(o.x<10||o.x>W-10){o.x=clamp(o.x,10,W-10);o.vx*=-1;sfx('wall')}if(o.y<24){o.y=24;o.vy=Math.abs(o.vy)}
  if(o.vy>0&&o.y>H-38&&o.y<H-20&&Math.abs(o.x-S.p)<S.w/2+8){o.vy=-Math.abs(o.vy);o.vx=clamp((o.x-S.p)*3.4,-130,130);sfx('ping')}
  if(o.y>H+12){sfx('pong');popt('다시!',W/2,H/2);o.x=S.p;o.y=H-60;o.vy=-Math.abs(o.vy);S.wait=.8;return}
  for(const b of S.b)if(!b.off&&Math.abs(o.x-b.x)<b.w/2+7&&Math.abs(o.y-b.y)<b.h/2+7){b.off=1;if(Math.abs(o.x-b.x)/b.w>Math.abs(o.y-b.y)/b.h)o.vx=Math.abs(o.vx)*Math.sign(o.x-b.x);else o.vy=Math.abs(o.vy)*Math.sign(o.y-b.y);sfx('brick');boom(b.x,b.y,10,b.c);if(S.b.every(b=>b.off)){ok('벽돌을 모두 깼어요!');return}break}}},
 draw(){for(const b of S.b)if(!b.off)panel(b.x-b.w/2,b.y-b.h/2,b.w,b.h,b.c);panel(clamp(S.p,S.w/2,W-S.w/2)-S.w/2,H-30,S.w,12,'tea');disc(S.o.x,S.o.y,7,'#ffffff')},
 hint(){const b=S.b.find(b=>!b.off),a=b?clamp((b.x-S.o.x)*.12,-24,24):0;return{x:clamp(S.o.x-a,16,W-16),y:H-24,hold:1}}});

game(4,'cups','요리조리 컵 놀이','공은 어디 있을까?','room','cup:red ball cup:blu','공이 든 컵을 잘 보고 있다가 찾아요!','눈이 번쩍 관찰왕!',{
 init(r){S.c=[0,1,2].map(i=>({i,x:col(i,3,PT?6:30),y:H/2+30,u:0,c:['red','blu','pur'][i]}));S.b=ri(0,2);S.w=1;S.y0=H/2+30;const n=r+2,d=.62-r*.05;after(.5,()=>{tw(S.c[S.b],{u:50},.3);after(1.1,()=>{tw(S.c[S.b],{u:0},.3,()=>sfx('drop'));for(let k=0;k<n;k++)after(.6+k*(d+.12),()=>{const[a,b]=shuf(S.c);sfx('swish');const ax=a.x,bx=b.x;a.z=1;tw(a,{x:bx},d);tw(b,{x:ax},d);a.sw=T;b.sw=T;a.dd=1;b.dd=-1;a.du=b.du=d});after(.75+n*(d+.12),()=>{S.w=0;ask('공은 어느 컵에 있을까요?')})})})},
 down(x,y){if(S.w)return;const c=near(S.c,x,y,56);if(!c)return;S.w=1;sfx('pick');tw(c,{u:50},.3,()=>{if(c.i===S.b){sfx('reveal');boom(c.x,c.y+20,20);ok('찾았다! 여기 있었네요!')}else{no('여기는 없네요! 다시 찾아봐요.');tw(c,{u:0},.4,()=>S.w=0)}})},
 draw(){rect(0,S.y0+34,W,H,'#b86c40');rect(0,S.y0+34,W,5,'#e09860');const b=S.c[S.b];const pos=c=>c.y+(c.sw!=null&&T-c.sw<c.du?Math.sin((T-c.sw)/c.du*Math.PI)*22*c.dd:0);for(const c of S.c.slice().sort((a,b)=>pos(a)-pos(b))){const y=pos(c);if(c===b&&c.u>2)spr('ball',c.x,y+22,1.5);spr('cup:'+c.c,c.x,y-c.u,PT?2:2.4)}spr('ghost',W/2,PT?80:52,2)},
 hint(){return S.w?null:{x:S.c[S.b].x,y:S.c[S.b].y}}});

game(4,'dinorun','달려라 공룡','선인장을 폴짝','desert','dino cactus coin','공룡이 달려요! 선인장이 오면 톡 눌러 뛰어넘어요.','달리기 챔피언 공룡!',{
 init(r){S.goal=4+r;S.y=0;S.v=0;S.o=[];S.n=1.2;S.s=100+r*13;S.x=0},
 down(){if(S.y<=0){S.v=265;sfx('jump')}},
 upd(dt){S.x+=S.s*dt;S.y+=S.v*dt;S.v-=560*dt;if(S.y<=0){if(S.y<0&&S.v<-100)sfx('stomp');S.y=0;S.v=0}S.n-=dt;if(S.n<=0){S.n=rnd(1.9,2.6)-R*.1;S.o.push({x:W+20,k:pick(['cactus','cactus','rock'])})}for(const o of S.o){o.x-=S.s*dt;const X=60;if(!o.h&&!o.p&&Math.abs(o.x-X)<20&&S.y<24){o.h=1;sfx('bump');shake=.2;S.hit=T;popt('콩!',X,H-120,'#ffffff')}if(!o.h&&!o.p&&o.x<X-22){o.p=1;sfx('coin');if(hit(X,H-130,'폴짝!'))return}}S.o=S.o.filter(o=>o.x>-30)},
 draw(){const G=H-44;for(let i=0;i<4;i++){const x=((i*W/3-S.x*.3)%(W+80)+W+80)%(W+80)-40;spr('cloud',x,50+(i%2)*24,1)}for(let i=0;i<10;i++){const x=((i*44-S.x)%(W+40)+W+40)%(W+40)-20;rect(x,G+14+(i%3)*8,10,2,'#c08840')}for(const o of S.o)spr(o.k,o.x,G-(o.k==='rock'?12:20)+4,1.5);const b=S.hit&&T-S.hit<.6;if(!(b&&Math.sin(T*40)>0))spr('dino',60,G-22-S.y+(S.y<=0?Math.abs(Math.sin(T*14))*3:0),2)},
 hint(){const o=S.o.find(o=>!o.p&&!o.h&&o.x>60);return o&&o.x<60+S.s*.24+14&&S.y<=0?{x:W/2,y:H/2}:null}});

game(4,'asteroid','운석을 막아라','우주를 지켜요','space','ship rock rocket','우주선을 움직여 떨어지는 운석을 맞혀요!','우주를 지킨 대장!',{
 hover:1,init(r){S.goal=6+r;S.x=W/2;S.a=[];S.l=[];S.n=.4;S.f=0;S.v=30+r*6},
 down(x){S.x=x},move(x){S.x=x},
 upd(dt){S.n-=dt;S.f-=dt;if(S.n<=0){S.n=1.25-R*.1;S.a.push({x:rnd(26,W-26),y:-20,r:rnd(0,6),w:rnd(-12,12)})}if(S.f<=0){S.f=.34;S.l.push({x:S.x,y:H-54});sfx('laser')}for(const l of S.l)l.y-=280*dt;for(const a of S.a){a.y+=S.v*dt;a.x=clamp(a.x+a.w*dt,20,W-20);a.r+=dt;for(const l of S.l)if(!l.off&&!a.off&&dist(l.x,l.y,a.x,a.y)<22){l.off=a.off=1;sfx('explode');boom(a.x,a.y,16,pick(['org','yel','#ffffff']));if(hit(a.x,a.y,'쾅!'))return}if(a.y>H-20&&!a.off){a.off=1;sfx('bump');shake=.15}}S.a=S.a.filter(a=>!a.off);S.l=S.l.filter(l=>!l.off&&l.y>-10)},
 draw(){for(const l of S.l){rect(l.x-2,l.y-6,4,12,'yel');rect(l.x-1,l.y-5,2,8,'#ffffff')}for(const a of S.a)spr('rock',a.x,a.y,1.5,{rot:a.r});rect(S.x-3,H-14,6,5+Math.sin(T*40)*4,'org');spr('ship',clamp(S.x,20,W-20),H-36,2)},
 hint(){const a=S.a.slice().sort((a,b)=>b.y-a.y)[0];return{x:clamp(a?a.x+a.w*.4:W/2,20,W-20),y:H-36,hold:1}}});

game(4,'caterpillar','꼬물꼬물 애벌레','사과를 먹으면 길어져요','field','worm apple seg:grn','가고 싶은 쪽을 눌러요. 사과를 먹으면 길어져요!','세상에서 제일 긴 애벌레!',{
 init(r){S.goal=4+r;S.z=PT?26:27;S.c=Math.floor((W-8)/S.z);S.r=Math.floor((H-28)/S.z);S.ox=(W-S.c*S.z)/2;S.oy=22;S.b=[[2,2],[1,2],[0,2]];S.d=[1,0];S.t=0;S.s=.34-r*.02;this.put()},
 put(){do{S.a=[ri(1,S.c-2),ri(1,S.r-2)]}while(S.b.some(b=>b[0]===S.a[0]&&b[1]===S.a[1]))},
 down(x,y){const[h,k]=MC(...S.b[0]),a=x-h,b=y-k;const d=Math.abs(a)>Math.abs(b)?[Math.sign(a),0]:[0,Math.sign(b)];if(d[0]===-S.d[0]&&d[1]===-S.d[1])return this.turn();if(!d[0]&&!d[1])return;S.d=d;sfx('flip')},
 turn(){const h=S.b[0];S.d=S.d[0]?[0,h[1]>S.r/2?-1:1]:[h[0]>S.c/2?-1:1,0];sfx('flip')},
 upd(dt){S.t+=dt;if(S.t<S.s)return;S.t=0;const h=S.b[0],n=[(h[0]+S.d[0]+S.c)%S.c,(h[1]+S.d[1]+S.r)%S.r];S.b.unshift(n);if(n[0]===S.a[0]&&n[1]===S.a[1]){sfx('munch');sfx('coin');const[x,y]=MC(...n);if(hit(x,y,'냠!'))return;this.put()}else S.b.pop()},
 draw(){for(let j=0;j<S.r;j++)for(let i=0;i<S.c;i++)rect(S.ox+i*S.z,S.oy+j*S.z,S.z,S.z,(i+j)%2?'#9cd878':'#b0e48c');const[a,b]=MC(...S.a);spr('apple',a,b+Math.sin(T*4),1);for(let i=S.b.length-1;i>0;i--){const[x,y]=MC(...S.b[i]);spr('seg:'+(i%2?'yel':'grn'),x,y+Math.sin(T*8+i)*1.5,1.4)}const[x,y]=MC(...S.b[0]);spr('worm',x,y,1.5);const e=[x+S.d[0]*22,y+S.d[1]*22];circ(...e,3,'red')},
 hint(){const h=S.b[0],dx=S.a[0]-h[0],dy=S.a[1]-h[1],w=dx?[Math.sign(dx),0]:[0,Math.sign(dy)];if(w[0]===S.d[0]&&w[1]===S.d[1])return;const[x,y]=MC(...h);if(w[0]===-S.d[0]&&w[1]===-S.d[1]){return{x:clamp(x+w[0]*30,2,W-2),y:clamp(y+w[1]*30,2,H-2)}}return{x:clamp(x+w[0]*40,2,W-2)||1,y:clamp(y+w[1]*40,2,H-2)}}});

const SONG=[60,60,67,67,69,69,67,65,65,64,64,62,62,60,67,67,65,65,64,64,62,67,67,65,65,64,64,62,60,60,67,67,69,69,67,65,65,64,64,62,62,60];
game(4,'rhythm','리듬 톡톡','작은 별에 맞춰','arcade','starf drum bell','음표가 동그라미에 오면 톡! 작은 별 노래를 연주해요.','리듬 천재 연주자!',{
 init(r){S.goal=7+Math.min(1,r)*0;S.i0=[0,7,14,21,28][r];S.q=0;S.n=[];S.t=.5;S.v=78+r*7;S.y=H-46;S.fl=[0,0,0]},
 upd(dt){S.t-=dt;if(S.t<=0&&S.q<S.goal-(S.got||0)+S.n.length*0&&S.n.length<4&&(S.got||0)+S.n.length<S.goal){const i=(S.got||0)+S.n.length,m=SONG[S.i0+i];S.n.push({m,l:m<63?0:m<67?1:2,y:10,i});S.t=1.05-R*.05}for(const n of S.n)n.y+=S.v*dt;const f=S.n[0];if(f&&f.y>S.y+34){for(const n of S.n)n.off=1;S.n=[];S.t=.4;popt('다시!',W/2,H/2)}},
 down(x){const l=clamp(Math.floor(x/(W/3)),0,2);S.fl[l]=T+.15;const n=S.n.find(n=>n.l===l&&Math.abs(n.y-S.y)<34);if(n&&n===S.n[0]){S.n.shift();sfx('note',n.m);boom(col(l,3),S.y,14,['red','yel','blu'][l]);hit(col(l,3),S.y-34,'톡!')}else sfx('lane',l)},
 draw(){for(let l=0;l<3;l++){const x=col(l,3),c=['red','yel','blu'][l];cx.globalAlpha=.4;rect(x-W/6+4,18,W/3-8,H-18,c);cx.globalAlpha=1;circ(x,S.y,26,'ink');circ(x,S.y,23,S.fl[l]>T?'#ffffff':c);circ(x,S.y,15,'ink')}line(W/3,18,W/3,H,2,'ink');line(W*2/3,18,W*2/3,H,2,'ink');for(const n of S.n)spr('starf',col(n.l,3),n.y,1.6)},
 hint(){const n=S.n[0];return n&&Math.abs(n.y-S.y)<9?{x:col(n.l,3),y:S.y}:null}});

game(4,'maze','보물 미로','길을 찾아 보물로','lab','ghost gift key','손가락으로 유령을 끌어서 보물까지 가요!','미로 탈출 대장!',{
 init(r){const a=[[4,3],[5,4],[6,4],[7,5],[8,5]][r];[S.c,S.r]=PT?[a[1],a[0]]:a;S.z=Math.floor(Math.min((W-20)/S.c,(H-34)/S.r));S.ox=(W-S.c*S.z)/2;S.oy=24+(H-30-S.r*S.z)/2;S.m=mkMaze(S.c,S.r,0);S.p=[0,0];const[x,y]=MC(0,0);S.o={x,y};S.v=new Set(['0,0'])},
 down(x,y){this.move(x,y)},
 move(x,y){for(let k=0;k<3;k++){const[a,b]=MC(...S.p),dx=x-a,dy=y-b;if(Math.max(Math.abs(dx),Math.abs(dy))<S.z*.55)return;const c=Math.abs(dx)>Math.abs(dy)?[[Math.sign(dx),0],[0,Math.sign(dy)]]:[[0,Math.sign(dy)],[Math.sign(dx),0]];const lim=[Math.abs(dx),Math.abs(dy)];let mv=null;for(const d of c)if((d[0]?lim[0]:lim[1])>S.z*.55&&(d[0]||d[1])&&openM(S.m,...S.p,...d)){mv=d;break}if(!mv){if(T-(S.b||0)>.5&&Math.max(...lim)<S.z*1.2){S.b=T;sfx('bump')}return}S.p=[S.p[0]+mv[0],S.p[1]+mv[1]];S.v.add(S.p+'');const[X,Y]=MC(...S.p);tw(S.o,{x:X,y:Y},.08,0,lin);sfx('step');if(S.p[0]===S.c-1&&S.p[1]===S.r-1){sfx('reveal');boom(X,Y,24,'yel');ok('보물을 찾았어요!');return}}},
 draw(){rect(S.ox,S.oy,S.c*S.z,S.r*S.z,'#f8e4b0');for(const v of S.v){const[x,y]=MC(...v.split(',').map(Number));circ(x,y,4,'#f0b060')}drawMaze('#8c3c68');const[x,y]=MC(S.c-1,S.r-1);spr('gift',x,y,S.z>42?1.4:1);spr('ghost',S.o.x,S.o.y+Math.sin(T*4),S.z>42?1.4:1)},
 hint(){const p=bfs((x,y,a,b)=>openM(S.m,x,y,a,b),S.p,[S.c-1,S.r-1],S.c,S.r);if(!p||p.length<2)return;const a=MC(...S.p),b=MC(...p[1]);return{x:a[0],y:a[1],x2:b[0],y2:b[1]}}});

game(4,'chute','낙하산 착륙','섬에 살포시','sea','plane chute:red robot','비행기가 섬 위에 오면 톡! 낙하산을 내려요.','멋진 착륙 비행사!',{
 init(r){S.goal=2;S.x=-20;S.v=60+r*8;S.d=1;S.g={x:rnd(80,W-80),w:46-r*4,d:1};S.k=pick(['robot','dino','alien'])},
 upd(dt){S.x+=S.v*S.d*dt;if(S.x>W+20)S.d=-1;if(S.x<-20)S.d=1;if(T-(S.s||0)>.5){S.s=T;sfx('plane')}if(R>1){S.g.x+=S.g.d*(8+R*3)*dt;if(S.g.x>W-60)S.g.d=-1;if(S.g.x<60)S.g.d=1}const p=S.p;if(p){p.y+=(p.y>90?46:90)*dt;if(p.y>90&&!p.o){p.o=1;sfx('chute')}if(p.y>H-66){S.p=null;if(Math.abs(p.x-S.g.x)<S.g.w){boom(p.x,p.y,18);sfx('sparkle');S.ld={x:p.x-S.g.x,t:T};hit(p.x,p.y-20,'착륙!')}else{sfx('splash');boom(p.x,H-40,20,'#a8e8ff');no('첨벙! 섬 위에서 눌러 봐요.')}}}},
 down(){if(!S.p&&S.x>10&&S.x<W-10){S.p={x:S.x,y:56};sfx('launch')}},
 draw(){rect(0,0,W,H-46,'#8cd8f0');spr('cloud',60,90,1);spr('cloud',W-60,120,1);rect(0,H-40,W,40,'#2f86c8');for(let x=0;x<W;x+=16)rect(x+Math.sin(T*2)*3,H-42+(x/16%2)*2,12,3,'#ffffff');const g=S.g;for(let j=0;j<16;j++){const w=g.w*(1-j*j/400);rect(g.x-w,H-34-j,w*2,1,j>11?'grn':'#f0d088')}ring(g.x,H-46,10,'red',12,3);spr('tree',g.x-g.w+8,H-66,1);if(S.ld)spr(S.k,g.x+S.ld.x,H-60-(T-S.ld.t<1?Math.abs(Math.sin(T*9))*6:0),1);spr('plane',S.x,44,1.5,{flip:S.d<0});if(S.p){if(S.p.o)spr('chute:red',S.p.x,S.p.y-24,1.5);spr(S.k,S.p.x,S.p.y,1)}},
 hint(){if(S.p)return;const t=(90-56)/90+(H-66-90)/46;let gx=S.g.x,d=S.g.d;if(R>1)for(let i=0;i<t*30;i++){gx+=d*(8+R*3)/30;if(gx>W-60)d=-1;if(gx<60)d=1}return Math.abs(S.x-gx)<7?{x:W/2,y:H/2}:null}});

game(4,'tower','흔들흔들 탑 쌓기','딱 맞춰 쿵','night','box gift star','블록이 가운데 오면 톡! 탑을 높이 쌓아요.','하늘 높이 탑 쌓기 왕!',{
 init(r){S.goal=4+Math.floor(r/2);S.h=PT?32:26;S.w=[92,86,80,74,68][r];S.b=[{x:W/2,y:H-30-S.h/2,w:S.w+20,c:'drk'}];this.nw()},
 nw(){S.c={x:W/2,y:46,p:rnd(0,3),c:C5[S.b.length%6]};S.f=0},
 upd(dt){if(!S.f){S.c.p+=dt*(1.3+R*.13);S.c.x=W/2+Math.sin(S.c.p)*(W/2-50)}},
 down(){if(S.f)return;S.f=1;const l=S.b[S.b.length-1],c=S.c,gap=Math.abs(c.x-l.x);if(gap<S.w*.48){tw(c,{y:l.y-S.h},.35,()=>{sfx('thud');shake=.12;const pf=gap<8;if(pf)sfx('coin');S.b.push({x:c.x,y:c.y,w:S.w,c:c.c});boom(c.x,c.y+12,10,'#ffffff');if(!hit(c.x,c.y-20,pf?'딱 맞아!':'쿵!'))this.nw()},p=>p*p)}else{sfx('launch');tw(c,{y:H+40},.6,()=>{sfx('bump');popt('다시!',W/2,H/2);this.nw()},p=>p*p)}},
 draw(){rect(0,H-32,W,32,'#3c2c60');const B=b=>{panel(b.x-(b.w||S.w)/2,b.y-S.h/2,b.w||S.w,S.h,b.c);const w=b.w||S.w;for(let i=0;i<3;i++)rect(b.x-w/2+w*(i+.5)/3-5,b.y-5,10,9,'yel')};S.b.forEach(B);if(!lock){line(S.c.x,18,S.c.x,S.c.y-S.h/2,2,'gry');if(!S.f)for(let y=S.c.y+26;y<S.b[S.b.length-1].y-20;y+=10)rect(S.c.x-1,y,2,4,'#ffffff')}if(!lock||S.f)if(!S.cheer)B(S.c);if(S.cheer)spr('starf',S.b[S.b.length-1].x,S.b[S.b.length-1].y-S.h/2-16,2)},
 hint(){return!S.f&&Math.abs(S.c.x-S.b[S.b.length-1].x)<6?{x:W/2,y:H/2}:null}});

game(4,'bridge','뚝딱 다리 놓기','딱 맞는 길이는?','sky','car:red log train','끊어진 길에 딱 맞는 길이의 나무판을 골라요!','다리 놓기 건축가!',{
 init(r){const u=PT?18:26;S.u=u;const n=ri(3,5+(r>2?1:0));S.n=n;const d=r<2?2:1;let o=shuf([n-d,n,n+d]);if(o.includes(0))o=[1,n,n+1];S.gy=PT?150:H-120;S.x0=W/2-n*u/2;S.items=o.map((l,i)=>({l,x:PT?W/2:col(i,3,4),y:PT?H-98+i*38:H-24,w:l*u}));if(!PT){const tot=o.reduce((a,b)=>a+b*u,0),g=(W-tot)/4;if(g>4){let x=g;S.items.forEach(i=>{i.x=x+i.w/2;x+=i.w+g})}else{S.items.forEach((i,k)=>{i.x=k===2?W/2:col(k,2,8);i.y=k===2?H-16:H-46})}}S.items.forEach(i=>{i.hx=i.x;i.hy=i.y});S.cx=PT?26:36},
 try(o){if(o.l===S.n){o.done=1;tw(o,{x:W/2,y:S.gy+4},.2,()=>{sfx('snap');after(.2,()=>{sfx('engine');tw(S,{cx:W-30},1.3,()=>{sfx('honk');ok('딱 맞아요! 다리를 건넜어요!')},lin)})})}else{const m=o.l<S.n?'조금 짧아요! 더 긴 것을 골라요.':'조금 길어요! 더 짧은 것을 골라요.';tw(o,{x:W/2,y:S.gy-16},.2,()=>{no(m);dgHome(o)})}},
 down(x,y){if(S.go)return;const o=S.items.filter(i=>!i.done).find(i=>Math.abs(x-i.x)<i.w/2+8&&Math.abs(y-i.y)<17);if(!o)return;S.d=o;o.ox=x-o.x;o.oy=y-o.y;S.q=[x,y];sfx('pick')},move:dgMove,
 up(x,y){const o=S.d;S.d=null;if(!o)return;if(Math.abs(o.y-S.gy)<44||dist(x,y,...S.q)<8)this.try(o);else dgHome(o)},
 draw(){const x1=S.x0+S.n*S.u;rect(0,S.gy+10,W,40,'#58b4e8');for(let x=0;x<W;x+=14)rect(x+Math.sin(T*2)*3,S.gy+22+(x/14%2)*8,9,2,'#c8f0ff');rect(0,S.gy,S.x0,50,'#b87848');rect(0,S.gy,S.x0,7,'grn');rect(x1,S.gy,W-x1,50,'#b87848');rect(x1,S.gy,W-x1,7,'grn');rect(0,S.gy+50,W,H,'#f0c070');for(let i=0;i<=S.n;i++)rect(S.x0+i*S.u-1,S.gy+12,2,6,'#ffffff');spr('house',W-(PT?18:26),S.gy-15,1);for(const o of S.items){panel(o.x-o.w/2,o.y-7,o.w,15,'#e09850');for(let i=1;i<o.l;i++)rect(o.x-o.w/2+i*S.u-1,o.y-5,2,11,'brn')}spr('car:red',S.cx,S.gy-12,PT?1:1.5)},
 hint(){const o=S.items.find(i=>i.l===S.n&&!i.done);return o&&!tweens.length&&{x:o.x,y:o.y}}});

game(4,'kick','슛! 골인','골키퍼를 피해요','stadium','ball keeper trophy','골키퍼가 없는 쪽을 눌러 슛!','슛돌이 축구왕!',{
 init(r){S.goal=2+(r>1)+(r>3);S.k={x:W/2,d:1};S.v=54+r*9;S.b={x:W/2,y:H-40,z:2};S.gw=PT?200:250;S.gy=PT?70:44;S.gh=PT?84:74},
 upd(dt){if(S.sv)return;S.k.x+=S.k.d*S.v*dt;const m=S.gw/2-26;if(S.k.x>W/2+m)S.k.d=-1;if(S.k.x<W/2-m)S.k.d=1},
 down(x,y){if(S.go||y>H-70)return;S.go=1;sfx('shoot');const X=clamp(x,W/2-S.gw/2+14,W/2+S.gw/2-14),Y=clamp(y,S.gy+14,S.gy+S.gh-10);tw(S.b,{x:X,y:Y,z:1.2},.45,()=>{const rs=()=>{S.b={x:W/2,y:H-40,z:2};S.go=0;S.sv=0};if(Math.abs(X-S.k.x)<26){S.sv=1;sfx('save');no('골키퍼가 막았어요! 빈 곳을 노려요.');tw(S.b,{y:H-90,x:X+40},.4,rs)}else{sfx('goal');boom(X,Y,20);if(!hit(X,Y,'골인!'))after(.6,rs)}},lin)},
 draw(){const x=W/2-S.gw/2,y=S.gy;rect(x,y,S.gw,S.gh,'#2a7a40');for(let i=0;i<S.gw;i+=10)rect(x+i,y,1,S.gh,'#c8e8d0');for(let j=0;j<S.gh;j+=10)rect(x,y+j,S.gw,1,'#c8e8d0');rect(x-5,y-5,S.gw+10,5,'#ffffff');rect(x-5,y-5,5,S.gh+5,'#ffffff');rect(x+S.gw,y-5,5,S.gh+5,'#ffffff');rect(0,y+S.gh,W,2,'#ffffff');spr('keeper',S.k.x,y+S.gh-28,2);spr('ball',S.b.x,S.b.y,S.b.z,{rot:S.go?T*12:0})},
 hint(){if(S.go)return;let kx=S.k.x+S.k.d*S.v*.45;return{x:kx>W/2?W/2-S.gw/2+24:W/2+S.gw/2-24,y:S.gy+30}}});

const TOP=[['mush','버섯'],['pepper','피망'],['cheese','치즈'],['berry','딸기']];
game(4,'pizza','주문하신 피자요','개수만큼 올려요','kitchen','mush pepper cheese','주문을 잘 보고 토핑을 올려요. 다 되면 완성을 눌러요!','꼬마 피자 요리사!',{
 init(r){S.f=shuf(TOP).slice(0,3);const k=r<1?1:r<3?2:3,mx=r<2?3:r<4?4:5;S.o=S.f.map((f,i)=>i<k?ri(r>2?2:1,mx):0);S.m=[];S.px=PT?W/2:W/2-6;S.py=PT?176:H/2+8;S.pr=PT?62:66;S.b=S.f.map((f,i)=>({i,x:PT?col(i,4,2):W-38,y:PT?H-34:46+i*50,w:PT?52:60,h:PT?52:46,c:'#fffaec',s:f[0],z:1.5}));S.b.push({i:9,x:PT?col(3,4,2):W-38,y:PT?H-34:200,w:PT?52:60,h:PT?52:40,c:'red',t:'완성!',tc:'#ffffff'});ask(S.f.map((f,i)=>S.o[i]?f[1]+' '+CNT[S.o[i]]+' 개':0).filter(Boolean).join('! ')+'! 모두 올려 주세요!')},
 pos(i){const a=i*2.4,q=i===0?0:14+Math.sqrt(i)*13;return[S.px+Math.cos(a)*q,S.py+Math.sin(a)*q]},
 down(x,y){const b=S.b.find(b=>inb(b,x,y));if(b){b.dn=1;after(.12,()=>b.dn=0);if(b.i===9){const n=S.f.map((f,i)=>S.m.filter(m=>m===i).length);const w=n.findIndex((v,i)=>v!==S.o[i]);if(w<0){sfx('sizzle');ok('주문하신 피자 나왔습니다!')}else no(S.f[w][1]+(n[w]<S.o[w]?'이 모자라요. 더 올려요!':'이 너무 많아요. 눌러서 덜어요!').replace(/^이/,['버섯','피망'].includes(S.f[w][1])?'이':'가'))}else if(S.m.length<15){S.m.push(b.i);sfx('plop');S.pt=T}return}for(let i=S.m.length-1;i>=0;i--){const[a,c]=this.pos(i);if(dist(a,c,x,y)<13){S.m.splice(i,1);sfx('pick');return}}},
 draw(){const R0=S.pr;circ(S.px,S.py,R0+12,'#8898a8');circ(S.px,S.py,R0+2,'ink');circ(S.px,S.py,R0,'#d89048');circ(S.px,S.py,R0-7,'red');circ(S.px,S.py,R0-10,'#ffd868');S.m.forEach((m,i)=>spr(S.f[m][0],...this.pos(i),1));const ox=PT?W/2-100:8,oy=PT?26:26,w=PT?200:84,h=PT?70:150;panel(ox,oy,w,h,'#fffaec');txt('주문서',ox+w/2,oy+13,12,'red');let k=0;S.o.forEach((n,i)=>{if(!n)return;const X=PT?ox+22+k*64:ox+24,Y=PT?oy+44:oy+44+k*40;spr(S.f[i][0],X,Y,PT?.9:1);txt('×'+n,X+(PT?29:34),Y,24);k++});S.b.forEach(btn)},
 hint(){for(let i=0;i<3;i++){const n=S.m.filter(m=>m===i).length;if(n<S.o[i])return{x:S.b[i].x,y:S.b[i].y};if(n>S.o[i]){const[x,y]=this.pos(S.m.lastIndexOf(i));return{x,y}}}return{x:S.b[3].x,y:S.b[3].y}}});

game(4,'diff','다른 곳을 찾아라','두 그림을 비교해요','paper','clock apple clock','두 그림에서 다른 곳을 찾아 눌러요!','다른 그림 찾기 탐정!',{
 init(r){S.goal=[2,2,3,3,4][r];S.w=PT?W-20:W/2-14;S.h=PT?(H-40)/2-3:H-32;S.a=PT?[[10,20],[10,26+S.h]]:[[8,24],[W/2+6,24]];const n=6+Math.floor(r/2),cs=PT?4:3,rs=Math.ceil(n/cs);const k=shuf(['apple','robot','star','clock','tree','duck','mush','car:red','heart','rocket','house','key','gift','bell','ghost','carrot']);const cells=shuf([...Array(cs*rs).keys()]).slice(0,n);S.it=cells.map((c,i)=>({x:(c%cs+.5)*S.w/cs+rnd(-5,5),y:(Math.floor(c/cs)+.5)*S.h/rs+rnd(-4,4),a:k[i],b:k[i]}));shuf([...Array(n).keys()]).slice(0,S.goal).forEach((i,j)=>{S.it[i].df=1;S.it[i].b=j%3===2?null:k[n+j]});S.bg=pick(['#a8e0f0','#ffe0a0','#c8f0b0'])},
 down(x,y){for(const[a,b]of S.a){const i=near(S.it.map(i=>Object.assign(i,{})),x-a,y-b,27);if(i){if(i.df&&!i.fd){i.fd=1;sfx('find');boom(x,y,12,'yel');hit(x,y-10,'찾았다!')}else if(!i.df){sfx('bump');popt('똑같아!',x,y-10,'#ffffff')}return}}},
 draw(){S.a.forEach(([a,b],q)=>{panel(a-3,b-3,S.w+6,S.h+6,S.bg);for(let i=0;i<12;i++)rect(a+(i*37)%S.w,b+(i*53)%S.h,3,3,'#ffffff');for(const i of S.it){const k=q?i.b:i.a;if(k)spr(k,a+i.x,b+i.y,k==='house'||k==='tree'||k==='rocket'||k.startsWith('car')?1.2:1.5);if(i.fd)ring(a+i.x,b+i.y,24,'red',26,3)}})},
 hint(){const i=S.it.find(i=>i.df&&!i.fd);return i&&{x:S.a[1][0]+i.x,y:S.a[1][1]+i.y}}});

game(4,'logs','통나무 건너기','강을 폴짝폴짝','sea','frog log flower','통나무가 앞에 오면 톡 눌러 폴짝 뛰어요!','강 건너기 탐험가!',{
 init(r){const n=2+Math.min(2,r);S.n=n;S.top=44;S.bot=H-26;S.lh=(S.bot-S.top)/(n+1);S.l=[...Array(n)].map((_,i)=>{const d=i%2?-1:1,v=(26+r*4+i*4)*d,g=PT?150:160;return{y:S.bot-S.lh*(i+1),v,o:[0,1,2].map(k=>k*g+rnd(0,30))}});S.f={x:W/2,y:S.bot,j:0};S.i=0},
 span(){return(PT?150:160)*3},
 lx(l,o){const s=this.span();return((o%s)+s)%s-60},
 upd(dt){for(const l of S.l)l.o=l.o.map(o=>o+l.v*dt);if(S.i>0&&!S.j){const l=S.l[S.i-1];S.f.x+=l.v*dt;if(S.f.x<10||S.f.x>W-10){this.fall()}}},
 fall(){sfx('splash');boom(S.f.x,S.f.y,18,'#a8e8ff');popt('첨벙!',W/2,H/2,'#ffffff');S.i=0;S.j=0;S.f={x:W/2,y:S.bot,j:0}},
 down(){if(S.j)return;S.j=1;sfx('hop');const l=S.l[S.i],y=l?l.y:S.top;tw(S.f,{j:1},.13,()=>tw(S.f,{j:0},.13));tw(S.f,{y},.27,()=>{S.j=0;if(!l){sfx('sparkle');boom(S.f.x,S.f.y,20);ok('강을 다 건넜어요!');return}const o=l.o.find(o=>Math.abs(this.lx(l,o)-S.f.x)<48);if(o!=null){S.i++;sfx('drop')}else this.fall()},lin)},
 draw(){rect(0,18,W,S.top+4,'grn');rect(0,S.bot-10,W,60,'grn');rect(0,S.top+20,W,3,'#c8e88a');for(const l of S.l){for(let x=0;x<W;x+=30)rect(x+Math.sin(T+l.y)*5,l.y+16,14,2,'#8cd8f0');for(const o of l.o)spr('log',this.lx(l,o),l.y+4,1.6)}for(let i=0;i<5;i++)spr('flower:'+C5[i],20+i*(W-40)/4,S.top-6,1);spr('frog',S.f.x,S.f.y-8-S.f.j*14,1.5+S.f.j*.4)},
 hint(){if(S.j)return;const l=S.l[S.i];if(!l)return{x:W/2,y:H/2};const v=S.i>0?0:0;const o=l.o.find(o=>Math.abs(this.lx(l,o)+l.v*.27-(S.f.x+v))<30);return o!=null?{x:W/2,y:H/2}:S.x9}});

game(4,'seesaw','시소 균형 맞추기','양쪽을 똑같이','field','dino apple robot','사과를 올려서 시소를 똑바로 맞춰요!','균형 맞추기 박사!',{
 init(r){S.l=[2,3,4,5,6][r]+(r<2?0:ri(-1,1));S.r=0;S.a=.3;S.k=pick(['dino','robot','monster','alien']);S.b=[{t:'+ 사과',s:0,x:W/2+(PT?56:70),y:H-24,w:PT?100:120,h:38,c:'red',tc:'#ffffff',d:1},{t:'- 빼기',x:W/2-(PT?56:70),y:H-24,w:PT?100:120,h:38,c:'#fffaec',d:-1}];ask(jo(NM[S.k],'은','는')+' 사과 몇 개와 무게가 같을까요?')},
 down(x,y){const b=S.b.find(b=>inb(b,x,y));if(!b)return;b.dn=1;after(.12,()=>b.dn=0);if(b.d>0?S.r<9:S.r>0){S.r+=b.d;S.t=T;sfx(b.d>0?'plop':'pick');sfx('creak')}},
 upd(dt){const g=clamp((S.r-S.l)*.09,-.34,.34);S.a+=(-g-S.a)*Math.min(1,dt*5);if(S.r===S.l&&T-S.t>.9){sfx('ding');ok('딱 맞아요! 사과 '+CNT[S.l]+' 개와 무게가 같아요!')}},
 draw(){const X=W/2,Y=H-(PT?110:98),L=PT?92:120,a=S.a,cx1=Math.cos(a)*L,sy=Math.sin(a)*L;poly([[X,Y],[X+24,Y+44],[X-24,Y+44]],'org');line(X-cx1,Y+sy,X+cx1,Y-sy,8,'ink');line(X-cx1,Y+sy,X+cx1,Y-sy,5,'yel');spr(S.k,X-cx1*.8,Y+sy*.8-32,2);txt('?',X-cx1*.8,Y+sy*.8-68,24,'#ffffff','center','ink');const bx=X+cx1*.74,by=Y-sy*.74;for(let i=0;i<S.r;i++)spr('apple',bx+(i%3-1)*21,by-13-Math.floor(i/3)*19,1);txt(S.r+'개',bx,by-26-Math.floor(Math.max(0,S.r-1)/3)*19-8,12,'#ffffff','center','ink');circ(X,Y,5,'red');S.b.forEach(btn)},
 hint(){return S.r===S.l?null:S.r<S.l?S.b[0]:S.b[1]}});
