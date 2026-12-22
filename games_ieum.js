// 5세 이음교육 놀이 6가지: 스스로 하기, 할 일 기억, 셈, 기다리기, 정리, 글자 짜기
sp('book',22,24,(g,c='red')=>{g.r(1,1,20,22,c);g.r(1,1,4,22,'ink');g.r(3,1,2,22,'wht');g.r(8,5,10,6,'wht');g.r(9,7,8,1,'drk');g.r(5,21,16,2,'wht')});
sp('pencil',12,30,(g,c='yel')=>{g.r(2,5,8,18,c);g.r(2,1,8,4,'pnk');g.r(2,5,8,2,'gry');g.p([[2,23],[10,23],[6,30]],'skn');g.r(5,27,2,3,'ink');g.r(5,8,1,14,'org')});
sp('eraser',26,16,g=>{g.r(1,2,24,12,'wht');g.r(9,2,16,12,'blu');g.r(12,6,9,3,'wht')});
sp('note',22,24,g=>{g.r(1,2,20,21,'tea');g.r(5,7,12,7,'wht');g.r(7,10,8,1,'drk');for(let i=0;i<5;i++)g.r(3+i*4,0,1,4,'gry')});
sp('rice',28,20,g=>{g.e(14,8,11,7,'#ffffff');g.r(1,9,26,3,'blu');g.p([[2,12],[26,12],[20,19],[8,19]],'blu')});
sp('soup',28,18,g=>{g.e(14,6,13,5,'org');g.p([[1,6],[27,6],[21,17],[7,17]],'wht');g.e(14,6,12,4,'org');g.r(8,4,4,3,'wht');g.r(16,6,4,2,'grn')});
sp('kimchi',26,18,g=>{g.e(13,12,12,5.5,'red');g.e(9,8,6,5,'red');g.e(17,8,6,5,'org');g.r(8,6,6,2,'wht');g.r(15,11,6,2,'wht');g.r(6,12,4,1,'yel')});
sp('palette',28,22,g=>{g.e(14,11,13,10,'#d8a058');g.e(18,16,2.6,2.4,0);g.e(7,9,2.4,2.4,'red');g.e(12,5,2.4,2.4,'yel');g.e(19,5,2.4,2.4,'blu');g.e(23,10,2.2,2.2,'grn')});
sp('mike',18,28,g=>{g.e(9,7,6.5,6.5,'gry');g.r(3,8,12,2,'drk');g.p([[5,13],[13,13],[11,28],[7,28]],'pur')});
sp('kid',24,32,g=>{g.r(1,15,6,11,'red');g.e(13,9,8,8,'skn');g.r(5,1,16,6,'brn');g.r(5,5,3,7,'brn');g.r(16,8,2,3,'ink');g.r(17,13,3,1,'ink');g.r(13,12,2,1,'pnk');g.r(7,17,12,9,'yel');g.r(8,26,4,6,'blu');g.r(14,26,4,6,'blu')});
sp('scarf',24,24,g=>{g.e(12,7,11,6,'red');g.e(12,6,6,2.6,0);g.r(14,9,6,14,'red');g.r(14,14,6,2,'wht');g.r(14,19,6,2,'wht')});
Object.assign(NM,{book:'책',pencil:'연필',eraser:'지우개',note:'공책',scarf:'목도리',ball:'공'});
const iegame=(id,t,d,bg,ic,s,w,o)=>game(5,id,t,d,bg,ic,s,w,Object.assign({ieum:1},o));

const FOOD=[['rice','밥'],['soup','국'],['kimchi','김치'],['fish:org','생선'],['apple','과일']];
iegame('tray','스스로 급식판','밥은 왼쪽, 국은 오른쪽','kitchen','rice soup kimchi','급식판을 스스로 채워요. 이름이 적힌 칸에 음식을 담아요!','스스로 척척 급식 대장!',{
 init(r){const n=[3,4,5,5,5][r];S.goal=n;const w=PT?216:250,h=PT?150:122,x=(W-w)/2,y=PT?34:26;S.box=[x,y,w,h];const top=n-2;S.g=FOOD.slice(0,n).map((f,i)=>({k:f[0],n:f[1],x:i<2?x+w*(i+.5)/2:x+w*(i-2+.5)/top,y:i<2?y+h*.72:y+h*.26,w:i<2?w/2-10:w/top-10,h:i<2?h*.48:h*.4}));S.sh=r<3;S.items=shuf(FOOD.slice(0,n)).map((f,i)=>({k:f[0],x:PT&&n>3?col(i%3,3,10):col(i,n,16),y:PT?(n>3?H-86+Math.floor(i/3)*52:H-56):H-40}));S.items.forEach(i=>{i.hx=i.x;i.hy=i.y})},
 down(x,y){dgDown(x,y,34)},move:dgMove,up(){const o=S.d;S.d=null;if(!o)return;const g=S.g.find(g=>!g.off&&inb(g,o.x,o.y,0));if(g&&g.k===o.k){o.done=1;g.off=1;tw(o,{x:g.x,y:g.y-(g.h>50?4:3)},.12);sfx('plop');S.win='맛있게 잘 먹겠습니다!';hit(g.x,g.y-16,g.n+'!')}else{if(g)no(g.n+' 칸이에요. 이름을 보고 담아요!');dgHome(o)}},
 draw(){const b=S.box;panel(b[0]-6,b[1]-6,b[2]+12,b[3]+12,'#c4ccd8');for(const g of S.g){panel(g.x-g.w/2,g.y-g.h/2,g.w,g.h,'#eaeff6','#7c8798');if(!g.off&&S.sh){cx.globalAlpha=.2;sil(g.k,g.x,g.y-5,1.4,COL.ink);cx.globalAlpha=1}txt(g.n,g.x,g.y+g.h/2-9,12)}for(const o of S.items)spr(o.k,o.x,o.y,o.done?1.5:1.7)},
 hint(){const o=S.items.find(i=>!i.done);if(!o)return;const g=S.g.find(g=>g.k===o.k);return{x:o.x,y:o.y,x2:g.x,y2:g.y}}});

const TODO=[['book:red','책 읽기'],['ball','공놀이'],['palette','그림'],['mike','노래'],['rice','점심'],['pencil','글씨 쓰기']];
iegame('todo','오늘 할 일 기억하기','차례대로 기억해요','room','note pencil ball','오늘 할 일을 차례대로 보고 기억해요!','할 일 척척 기억왕!',{
 init(r){const n=[2,3,3,4,4][r];S.goal=n;const k=shuf(TODO).slice(0,Math.min(6,n+(r>1?2:1)));S.o=shuf(k).slice(0,n);S.show=-1;S.hid=0;S.w=1;const m=k.length,cs=PT?3:m;S.b=k.map((q,i)=>({q,x:col(i%cs,cs,6),y:PT?H-128+Math.floor(i/cs)*78:H-42,w:Math.min(72,W/cs-8),h:68,c:'#fffaec'}));const d=1.25-r*.06;for(let i=0;i<n;i++)after(.5+i*d,()=>{S.show=i;sfx('beep');ui.msg((i+1)+'번, '+S.o[i][1])});after(.9+n*d,()=>{S.hid=1;S.w=0;sfx('curtain');ask('무엇부터 할까요? 차례대로 눌러요!')})},
 down(x,y){if(S.w)return;const b=S.b.find(b=>!b.off&&inb(b,x,y));if(!b)return;const i=S.got||0;if(b.q===S.o[i]){b.off=1;sfx('line',i*2);S.win='오늘 할 일을 모두 기억했어요!';hit(this.px(i),PT?70:62,(i+1)+'번!')}else{no('기억이 안 나면 다시 보여 줄게요.');S.w=1;const g=i;S.show=g;S.hid=0;S.pk=g;after(1.1,()=>{S.hid=1;S.w=0;S.pk=null})}},
 px(i){return col(i,S.goal,PT?10:40)},
 draw(){panel(8,24,W-16,PT?108:98,'#2f6b52','#8c4c2c');txt('오늘 할 일',W/2,36,12,'#ffffff');for(let i=0;i<S.goal;i++){const x=this.px(i),y=PT?82:78,done=i<(S.got||0),vis=done||(!S.hid&&(S.pk!=null?i===S.pk:i<=S.show));const w=Math.min(62,(W-30)/S.goal-6);panel(x-w/2,y-32,w,66,vis?'#fffaec':'#4c8a6e');if(vis){spr(S.o[i][0],x,y-6,1.3);txt(S.o[i][1],x,y+24,12)}else txt(i+1,x,y,24,'#ffffff')}if(!S.w||S.cheer||S.pk!=null)for(const b of S.b){if(b.off)continue;panel(b.x-b.w/2,b.y-b.h/2,b.w,b.h,b.c);spr(b.q[0],b.x,b.y-9,1.4);txt(b.q[1],b.x,b.y+24,12)}else txt('잘 기억해요!',W/2,H-(PT?90:44),24,'#ffffff','center','ink')},
 hint(){return S.w?null:S.b.find(b=>b.q===S.o[S.got||0])}});

const GOODS=[['eraser','지우개'],['pencil','연필'],['note','공책'],['book:blu','그림책'],['ball','공']];
iegame('shop','학교 앞 문구점','동전으로 값을 맞춰요','arcade','pencil coin eraser','물건값만큼 동전을 놓고 계산을 눌러요!','셈 잘하는 꼬마 손님!',{
 init(r){S.it=GOODS[r];S.p=[200,400,600,800,1200][r];S.m=[];S.b=(r<2?[100]:[100,500]).map((v,i)=>({v,x:PT?(r<2?70:46+i*66):(r<2?70:52+i*70),y:H-36,w:PT?58:62,h:54,c:'#fffaec'}));S.b.push({k:1,t:'계산!',x:W-(PT?44:60),y:H-36,w:PT?68:92,h:50,c:'red',tc:'#ffffff'});ask(jo(this.nm(),'은','는')+' '+S.p+'원이에요. 동전을 똑같이 놓아요!')},
 nm(){return S.it[1]},sum(){return S.m.reduce((a,b)=>a+b,0)},
 pos(i){const c=PT?6:8;return[(W-(c-1)*34)/2+(i%c)*34,(PT?176:134)+Math.floor(i/c)*32]},
 coin(v,x,y){disc(x,y,v===500?15:13,v===500?'#d8dfe8':'#e8a858');txt(v,x,y+1,12)},
 down(x,y){const b=S.b.find(b=>inb(b,x,y));if(b){b.dn=1;after(.12,()=>b.dn=0);if(b.k){const s=this.sum();if(s===S.p){sfx('coin');ok('딱 맞아요! '+jo(this.nm(),'을','를')+' 샀어요!')}else no(s<S.p?(S.p-s)+'원이 모자라요. 더 놓아요!':(s-S.p)+'원이 많아요. 동전을 눌러 빼요!')}else if(S.m.length<12){S.m.push(b.v);sfx('coin')}else no('동전이 가득 찼어요. 눌러서 빼요!');return}for(let i=S.m.length-1;i>=0;i--){const q=this.pos(i);if(dist(...q,x,y)<17){S.m.splice(i,1);sfx('pick');return}}},
 draw(){panel(W/2-100,24,200,PT?96:78,'#fffaec');spr(S.it[0],W/2-58,PT?72:62,S.it[0]==='pencil'?1.8:2);txt(this.nm(),W/2+36,PT?52:44,12);txt(S.p+'원',W/2+36,PT?82:72,24,'red');const y=PT?152:117,h=PT?H-226:H-180;panel(8,y,W-16,Math.max(h,66),'#7a4cb0');S.m.forEach((v,i)=>this.coin(v,...this.pos(i)));txt('놓은 돈 '+this.sum()+'원',W/2,PT?136:109,12,'#ffffff','center','ink');for(const b of S.b){btn(b);if(b.v)this.coin(b.v,b.x,b.y+(b.dn?2:0))}},
 hint(){const s=this.sum();if(s===S.p)return S.b[S.b.length-1];if(s>S.p){const q=this.pos(S.m.length-1);return{x:q[0],y:q[1]}}return S.p-s>=500&&S.b[1].v===500?S.b[1]:S.b[0]}});

iegame('hall','사뿐사뿐 복도 걷기','초록에 걷고 빨강에 멈춰요','room','kid bell book','초록불에는 꾹 눌러 걷고, 빨간불에는 손을 떼고 멈춰요!','잘 기다리는 멋진 친구!',{
 init(r){S.x=30;S.st='g';S.t=2.2;S.v=34;S.bad=0},
 down(){S.on=1},up(){S.on=0},
 upd(dt){S.t-=dt;if(S.t<=0){if(S.st==='g'){S.st='y';S.t=.9;sfx('beep')}else if(S.st==='y'){S.st='r';S.t=rnd(1.4,2.2+R*.25);S.bad=0;sfx('ding')}else{S.st='g';S.t=rnd(1.6,2.8)-R*.1;sfx('match')}}
  if(!S.on)return;if(S.st==='r'){S.bad+=dt;if(S.bad>.45){S.on=0;ptr.clear();no('빨간불이에요! 손을 떼고 기다려요.');tw(S,{x:Math.max(30,S.x-24)},.4)}}else{S.x+=S.v*dt;if(T-(S.s||0)>.28){S.s=T;sfx('step')}if(S.x>W-42){S.x=W-42;sfx('bell');boom(W-40,H-80,20);ok('교실에 잘 도착했어요!')}}},
 draw(){const G=H-44;for(let x=20;x<W-70;x+=70){rect(x,G-110,44,40,'ink');rect(x+2,G-108,40,36,'sky');rect(x+21,G-108,2,36,'#fff4dc')}rect(W-62,G-92,46,92,'ink');rect(W-60,G-90,42,90,'#d08840');rect(W-54,G-82,30,24,'sky');circ(W-26,G-42,3,'yel');panel(W-72,G-114,64,20,'#fffaec');txt('1학년',W-40,G-103,12);
  const y=PT?64:48;panel(W/2-62,y-24,124,48,'drk');[['r','red'],['y','yel'],['g','grn']].forEach(([k,c],i)=>{const n=S.st===k;circ(W/2+(i-1)*38,y,15,'ink');circ(W/2+(i-1)*38,y,13,n?c:'#343a4c')});txt({g:'걸어요',y:'곧 멈춰요',r:'멈춰요'}[S.st],W/2,y+40,24,{g:'#a8f0a0',y:'yel',r:'#ff9c88'}[S.st],'center','ink');const w=S.on&&S.st!=='r'||S.cheer;spr('kid',S.x,G-30-(w?Math.abs(Math.sin(T*9))*5:0),2);rect(16,H-14,W-32,8,'ink');rect(18,H-12,(W-36)*clamp((S.x-30)/(W-72),0,1),4,'yel')},
 hint(){return S.st==='g'?{x:W/2,y:H-70,hold:'walk'}:null}});

const BIN=[['학용품','blu',['pencil','eraser','note','book:red']],['옷','pnk',['hat','sock','scarf']],['놀잇감','grn',['ball','robot','car:red']]];
iegame('tidy','내 사물함 정리','끼리끼리 모아요','lab','box pencil hat','같은 종류끼리 상자에 넣어 정리해요!','반짝반짝 정리 대장!',{
 init(r){const n=r<2?2:3,m=[4,4,5,6,7][r];const bs=shuf(BIN).slice(0,n);S.goal=m;S.g=bs.map((b,i)=>({n:b[0],c:b[1],l:b[2],x:col(i,n,8),y:PT?84:70,w:(W-16)/n-10,h:PT?84:72,u:[]}));let k=bs.map(b=>pick(b[2]));const rest=shuf(bs.flatMap(b=>b[2]).filter(q=>!k.includes(q)));k=shuf([...k,...rest.slice(0,m-n)]);const cs=PT?(m>4?4:2):m,rs=Math.ceil(m/cs);S.items=k.map((s,i)=>({s,x:col(i%cs,cs,PT?4:10),y:PT?H-(rs>1?120:60)+Math.floor(i/cs)*66:H-46}));S.items.forEach(i=>{i.hx=i.x;i.hy=i.y})},
 down(x,y){dgDown(x,y,34)},move:dgMove,up(){const o=S.d;S.d=null;if(!o)return;const g=S.g.find(g=>inb(g,o.x,o.y,4));if(g&&g.l.includes(o.s)){o.done=1;const i=g.u.length;g.u.push(o);tw(o,{x:g.x+(i%2?1:-1)*(g.w>80?20:15)*(i<2?1:1),y:g.y+(i<2?-6:14)},.12);o.z=1;sfx('drop');S.win='깨끗하게 정리했어요!';hit(g.x,g.y-20,'쏙!')}else{if(g)no(jo(NM[o.s.split(':')[0]],'은','는')+' 어느 상자에 넣을까요?');dgHome(o)}},
 draw(){for(const g of S.g){panel(g.x-g.w/2,g.y-g.h/2,g.w,g.h,g.c);rect(g.x-g.w/2+6,g.y-g.h/2+24,g.w-12,g.h-32,'#33264f');txt(g.n,g.x,g.y-g.h/2+13,12,'#ffffff','center','ink')}for(const o of S.items)spr(o.s,o.x,o.y,o.z?1:PT?1.6:1.6)},
 hint(){const o=S.items.find(i=>!i.done);if(!o)return;const g=S.g.find(g=>g.l.includes(o.s));return{x:o.x,y:o.y,x2:g.x,y2:g.y}}});

const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
iegame('hangul','뚝딱 글자 공장','자음과 모음이 만나면','night','robot butterfly hat','자음 하나, 모음 하나를 골라 글자를 만들어요!','글자 공장 공장장!',{
 init(r){GV.w=GV.w||[...shuf([['나비','butterfly'],['오리','duck'],['포도','grape'],['모자','hat'],['기차','train']]).slice(0,3),['자동차','car:red'],['바나나','banana']];const[w,s]=GV.w[r];S.wd=w;S.s=s;S.ix=w.split('').map((c,i)=>i).filter(i=>(w.charCodeAt(i)-44032)%28===0);S.ix=r<2?[pick(S.ix)]:S.ix.slice(0,2);S.goal=S.ix.length;S.mk=new Set();this.set()},
 set(){const i=S.ix[S.got||0],c=S.wd.charCodeAt(i)-44032;S.i=i;S.c=CHO[Math.floor(c/588)];S.v=JUNG[Math.floor(c%588/28)];const n=R<2?3:4;const mk=(a,all)=>shuf([a,...shuf(all.split('').filter(q=>q!==a)).slice(0,n-1)]);const y=PT?H-104:H-78;S.b=[...mk(S.c,'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅍㅎ').map((q,k)=>({q,t:0,x:PT?col(k,n,4):col(k,n,4,W/2),y:PT?y:H-34})),...mk(S.v,'ㅏㅓㅗㅜㅣㅑㅕ').map((q,k)=>({q,t:1,x:PT?col(k,n,4):W/2+col(k,n,4,W/2),y:PT?H-36:H-34}))];S.b.forEach(b=>{b.w=PT?48:Math.min(44,W/2/n-6);b.h=PT?52:50});S.p=[null,null];ask(S.wd+'의 "'+S.wd[i]+'" 글자를 만들어요!')},
 down(x,y){if(S.w)return;const b=S.b.find(b=>inb(b,x,y));if(!b)return;S.p[b.t]=b.q;sfx('cmd');if(S.p[0]&&S.p[1]){S.w=1;sfx('robot');after(.45,()=>{S.w=0;const ch=String.fromCharCode(44032+(CHO.indexOf(S.p[0])*21+JUNG.indexOf(S.p[1]))*28);if(ch===S.wd[S.i]){S.mk.add(S.i);sfx('merge');boom(W/2,PT?150:116,18);S.win=S.wd+'! 글자를 만들었어요!';if(!hit(W/2,PT?150:116,ch)){S.w=1;after(.9,()=>{S.w=0;this.set()})}}else{no('"'+ch+'" 글자가 됐네요! 다시 골라 봐요.');S.p=[null,null]}})}},
 draw(){const n=S.wd.length,z=36,x0=W/2-n*z/2+26,y=PT?56:46;panel(x0-64,y-28,n*z+76,56,'#fffaec');spr(S.s,x0-34,y,S.s==='train'?1.1:1.6);for(let i=0;i<n;i++){const X=x0+(i+.5)*z,h=S.ix.includes(i)&&!S.mk.has(i);rect(X-16,y-16,32,32,i===S.i&&h?'red':'ink');rect(X-14,y-14,28,28,h?'#ffffff':'yel');txt(h?'?':S.wd[i],X,y+1,24,h?'gry':'ink')}
  const my=PT?142:120;panel(W/2-92,my-30,184,62,'tea');const q=S.w&&!S.cheer?Math.sin(T*50)*2:0;for(const i of[0,1]){const x=W/2+(i?28:-56)+(i?0:0)+14;panel(x-24,my-22+q,48,46,'#fffaec');txt(S.p[i]||(i?'모음':'자음'),x,my+2+q,S.p[i]?24:12,S.p[i]?'red':'gry')}txt('+',W/2,my+2,24,'#ffffff','center','ink');for(const b of S.b){panel(b.x-b.w/2,b.y-b.h/2,b.w,b.h,S.p[b.t]===b.q?'#ffffff':b.t?'pnk':'yel');txt(b.q,b.x,b.y+1,24)}if(!PT){txt('자음',W/4,H-70,12,'#ffffff','center','ink');txt('모음',W*3/4,H-70,12,'#ffffff','center','ink')}},
 hint(){if(S.w)return;return S.p[0]!==S.c?S.b.find(b=>!b.t&&b.q===S.c):S.b.find(b=>b.t&&b.q===S.v)}});
