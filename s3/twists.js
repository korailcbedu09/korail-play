// 판마다 달라지는 사건과 변신: 원래 놀이(games3~5)에 덧붙인다
import * as K from './core.js';import * as M from './models.js';
const{T,GAMES,add,ball,egg,cyl,cone,tor,box,disc,star,heart,grp,bake,sign,tw,go,zoom,after,hop,ez,boom,puff,ok,ask,hint,tell,sfx,near,rnd,ri,pick,shuf,clamp,lerp,col,jo,FX,V,P,item,has,power,scr}=K;
const{friend,pals,NM}=M;
/* 원래 동작 앞뒤에 끼워 넣기: tap이 true를 돌려주면 원래 동작을 막는다 */
function twist(id,ev,o){const g=GAMES.find(g=>g.id===id);g.ev=ev;const B={};for(const k of['init','upd','tap','hint'])B[k]=g[k];
 for(const k in o)if(!['init','upd','tap','hint','pre'].includes(k))g[k]=o[k];
 if(o.init)g.init=function(r){B.init.call(this,r);o.init.call(this,r,K.S)};if(o.upd||o.pre)g.upd=function(dt,l){const r=K.round,S=K.S;o.pre&&o.pre.call(this,dt,l,r,S);B.upd&&B.upd.call(this,dt,l);o.upd&&o.upd.call(this,dt,l,r,S)};
 if(o.tap)g.tap=function(x,y){if(!o.tap.call(this,x,y,K.S))B.tap&&B.tap.call(this,x,y)};if(o.hint)g.hint=function(){const h=o.hint.call(this,K.S);return h===undefined?B.hint.call(this):h}}
const bird=(c='#3fb8ff')=>{const g=grp(bake(grp(egg(.42,.34,.3,c,0,0,0),ball(.24,c,.34,.2,0),cone(.08,.2,'#ffb01f',.62,.18,0).ro(0,0,-1.57),ball(.045,'#2b1a16',.45,.27,.18),egg(.26,.12,.2,'#ffffff',.05,-.16,.08),egg(.22,.08,.14,c,-.46,.08,0))));g.w=[1,-1].map(s=>{const w=egg(.2,.05,.4,'#ffffff',0,.1,s*.42);g.add(w);return w});g.fl=t=>g.w.forEach((w,i)=>w.rotation.x=Math.sin(t*12)*.7*(i?1:-1));return g};

/* ── 3세 ── */
twist('dive',['','보물 상자와 열쇠!','고래가 진주를 뿜어요!','별 자석을 찾아요!','커다란 문어 아저씨!'],{
 pearl(x,y,to){const S=K.S,o=add(grp(ball(.27,'#ffffff',0,0,0,{em:'#fff2ff',ei:.35}),tor(.36,.04,'#ffc0d6',0,0,0)),x,y,.2);const q={o,p:rnd(0,6),off:1};S.a.push(q);const X=clamp(to[0],-S.w,S.w),Y=clamp(to[1],1.2,S.b);hop(o,X,Y,0,.8,.7,()=>q.off=0)},
 init(r,S){if(r===1||r===4){S.n+=3;S.key=add(grp(bake(grp(tor(.2,.07,'#ffd21f',0,.25,0),box(.1,.55,.1,'#ffd21f',0,-.15,0,.02),box(.24,.1,.1,'#ffd21f',.1,-.36,0,.02),box(.18,.1,.1,'#ffd21f',.08,-.2,0,.02)))),(S.x>0?-1:1)*S.w*.8,S.b,0);S.box=add(bake(grp(box(1.3,.7,.9,'#b5622a',0,.36,0,.08),cyl(.45,.45,1.3,'#c9732e',0,.7,0).ro(0,0,1.571),box(.2,1.05,.98,'#ffd21f',0,.55,0,.04))),-S.w*.75,0,.2)}
  if(r===2){S.n+=5;S.wh=add(grp(bake(grp(egg(2.4,1.25,1.2,'#4a78d8',0,0,0),egg(2,.8,1.05,'#e8f2ff',.1,-.5,.12),ball(.1,'#2b1a16',1.5,.1,1),egg(.16,.09,.05,'#ff9aa8',1.3,-.25,1.12),egg(.9,.16,.5,'#4a78d8',-2.5,.5,0).ro(0,0,-.6),egg(.5,.12,.3,'#3a62bc',.2,-.7,1.1).ro(.5)))),-9,3.6,-1.8);after(1.5,()=>{hint('고래다! 진주를 뿜어 줘요!');sfx('found')})}
  if(r===4){S.n+=4;const c='#ff7a8f',o=S.oc=add(grp(bake(grp(egg(1.05,1.1,.9,c,0,1.3,0),ball(.14,'#2b1a16',-.35,1.25,.82),ball(.14,'#2b1a16',.35,1.25,.82),egg(.18,.12,.06,'#b3323f',0,.95,.88),egg(.2,.1,.05,'#ffb0bc',-.65,1.02,.68),egg(.2,.1,.05,'#ffb0bc',.65,1.02,.68)))),S.w*.55,.1,-.3);S.lg=[];for(let i=0;i<6;i++){const m=egg(.18,.6,.18,c,(i-2.5)*.34,.3,.1);o.add(m);S.lg.push(m)}S.oh=0}
  if(r>1)item('magnet',S.w*.3,S.b*.75,0,()=>power('magnet',6,'별 자석! 진주가 졸졸!'),1)},
 upd(dt,l,r,S){if(l)return;if(S.wh){S.wh.position.x+=dt*2.3;S.wh.position.y=S.b*.6+Math.sin(K.t*1.5)*.3;if((S.wn||0)<5&&S.wh.position.x>-S.w*.8+(S.wn||0)*S.w*.4){S.wn=(S.wn||0)+1;const p=S.wh.position;sfx('splash');boom(p.x,p.y+1.3,0,10,['#d8f8ff','#ffffff']);this.pearl(p.x,p.y+1.3,[p.x+rnd(-1.5,1.5),rnd(1.3,S.b)])}}
  if(has('magnet'))for(const q of S.a)if(!q.off){const p=q.o.position,d=Math.hypot(p.x-S.x,p.y-S.y);if(d<5){p.x+=(S.x-p.x)/d*4.5*dt;p.y+=(S.y-p.y)/d*4.5*dt}}
  if(S.key){const k=S.key.position;if(!S.hk){S.key.rotation.y+=dt*2;if(Math.hypot(k.x-S.x,k.y-S.y)<1){S.hk=1;sfx('found');hint('열쇠다! 보물 상자로 가요!');boom(S.key,0,14)}}else{k.x=lerp(k.x,S.x+.5,dt*6);k.y=lerp(k.y,S.y+.9,dt*6);const b=S.box.position;if(!S.op&&Math.hypot(b.x-S.x,.9-S.y)<1.5){S.op=1;S.key.visible=false;sfx('open');boom(S.box,1,30);hint('보물 상자가 열렸어요!');for(let i=0;i<3;i++)this.pearl(b.x,1,[b.x+(i-.2)*1.3+.6,2+i*.8])}}}
  if(S.oc){S.lg.forEach((m,i)=>m.rotation.z=Math.sin(K.t*3+i)*.35);const o=S.oc.position;if(S.oh<2&&!(S.ot>K.t)&&Math.hypot(o.x-S.x,o.y+1.2-S.y)<1.5){S.oh++;S.ot=K.t+1.2;sfx('jelly');boom(S.oc,1.3,18,['#ff7a8f','#ffffff']);hint(S.oh===1?'간질간질! 문어가 웃어요. 한 번 더!':'문어가 진주를 선물했어요!');for(let i=0;i<2;i++)this.pearl(o.x,1.6,[rnd(-S.w,S.w),rnd(2,S.b)]);tw(S.oc.position,{x:-o.x},.9)}S.oc.scale.y=1+Math.sin(K.t*3)*.05}},
 hint(S){if(S.a.some(q=>!q.off))return;const f=(x,y)=>({v:[S.x,S.y,0],to:[x,y,0]});if(S.key&&!S.hk)return f(S.key.position.x,S.key.position.y);if(S.key&&!S.op)return f(S.box.position.x,1.1);if(S.oc&&S.oh<2)return f(S.oc.position.x,1.2);return null}});

twist('board',['','기차가 흔들흔들 움직여요!','쿨쿨, 잠꾸러기 손님!','여기저기 뛰어다녀요!','잠꾸러기와 춤추는 기차!'],{
 init(r,S){if(r===2||r===4)S.a.forEach((q,i)=>{if(i%2===0||r===2){q.sl=1;q.o.mode='sad';q.z=add(sign('쿨쿨',.9,{fg:'#8fd8ff'}),q.hx+.3,2.5,q.hz)}});if(r)item('wand',K.PT?0:4.6,3.1,.5,()=>{const q=S.a.find(q=>!q.done&&q!==S.d);if(q){hint('요술 호루라기! 삑!');sfx('train');q.sl=0;if(q.z)q.z.visible=false;this.seat(q,S.c.find(c=>c.k===q.k))}})},
 tap(x,y,S){const q=near(S.a.filter(q=>!q.done),x,y,.8);if(q&&q.sl){q.sl=0;q.z.visible=false;sfx('peek');q.o.mode='cheer';tell(NM[q.k]+' 일어났어요! 이제 끌어서 태워요.');after(.8,()=>{if(q.o.mode==='cheer'&&!K.lock)q.o.mode='idle'});boom(q.o,1.8,8);return true}},
 upd(dt,l,r,S){if((r===1||r===4)&&!S.go&&!l&&!(S.stop>K.t)){S.ph=(S.ph||0)+dt;S.T.position.x=Math.sin(S.ph*.8)*(K.PT?.45:1.3);S.lo.spin(Math.cos(S.ph*.8)*dt*3)}
  if(r===3)S.a.forEach((q,i)=>{if(q.done||q===S.d||S.hops&&S.hops.has(q.o))return;const a=K.t*1.3+i*2;q.o.position.x=q.hx+Math.sin(a)*.6;q.o.position.y=.05+Math.abs(Math.sin(a*3))*.4});S.a.forEach(q=>{if(q.z)q.z.position.y=2.5+Math.sin(K.t*2)*.12})},
 hint(S){const q=S.a.find(q=>!q.done&&q.sl);if(q&&!S.d)return{o:q.o,h:.8}}});

twist('hide',['','엉뚱한 친구가 나와요!','숨은 곳이 바뀌어요!','들키면 도망가요!','빙글빙글 숨바꼭질 대작전!'],{
 init(r,S){if(r)item('wand',K.PT?1.8:5,3,1,()=>{hint('요술 안경! 숨은 친구가 다 보여요!');S.see=K.t+4})},
 tap(x,y,S){if(K.round<3||S.w)return;const q=near(S.a,x,y,.8,110);if(!q||q.b||q.k!==S.q[S.i]||q.f.rn)return;const e=pick(S.a.filter(e=>e!==q&&!e.k&&!e.out&&!e.b));if(!e)return;const f=q.f,k=q.k;f.rn=1;S.w=1;q.k=null;q.f=null;q.b=1;sfx('laugh');hint('앗, '+jo(NM[k],'이','가')+' 도망가요! 어디로 갔을까?');f.mode='run';f.position.y=0;hop(f,(q.x+e.x)/2,0,Math.max(q.z,e.z)+1.2,1.4,.5,()=>hop(f,e.x,0,e.z-.8,1.6,.6,()=>{e.k=k;e.f=f;e.out=0;f.mode='idle';f.face(0);S.w=0;q.b=0}));return true},
 upd(dt,l,r,S){if(S.see>K.t)for(const q of S.a)if(q.k&&!q.out&&!q.b)q.f.position.y=.15;if((r===2||r===4)&&!l&&!S.w){S.sw=(S.sw||0)+dt;if(S.sw>4.2){S.sw=0;const[a,b]=shuf(S.a.filter(q=>!q.b));if(!b||a.out&&b.out)return;S.w=1;sfx('swing');hint('자리가 바뀌어요! 잘 봐요!');const A=[a.x,a.z];[[a,b.x,b.z,.5],[b,...A,1.4]].forEach(([q,x,z,h])=>{q.x=x;q.z=z;hop(q.o,x,0,z,h,.9);if(q.k&&q.f)tw(q.f.position,{z:z-.8},.9)});after(1,()=>S.w=0)}}},
 hint(S){if(S.w)return null}});

twist('air',['','심술쟁이 먹구름!','새들이 별을 물고 가요!','휘이잉, 바람이 불어요!','반짝반짝 별비가 내려요!'],{
 init(r,S){S.cl=[];S.it=1.5;if(r===4)S.n=14},
 pre(dt,l,r,S){if(r===4&&S.sp>.75)S.sp=.75},
 upd(dt,l,r,S){if(l)return;S.it-=dt;if((r===1||r===4)&&S.it<0){S.it=r===1?3.2:4.5;const o=add(grp(bake(M.cloud(1,'#77739c')),ball(.07,'#2b1a16',-.2,0,.55),ball(.07,'#2b1a16',.2,0,.55)),K.PT?4.5:8,rnd(1.6,5.2),0);S.cl.push({o})}
  if(r&&!S.im&&K.t){S.tt=(S.tt||0)+dt;if(S.tt>4){S.im=item('magnet',K.PT?4:7.5,3.6,0,()=>power('magnet',8,'별 자석! 별이 따라와요!'),1)}}if(S.im&&!S.im.off){S.im.o.position.x-=dt*1.8;if(S.im.o.position.x<-9)S.im.off=1}
  for(const c of S.cl){const p=c.o.position;p.x-=dt*2;if(Math.random()<dt*7)puff(p.x+rnd(-.6,.6),p.y-.5,.1,{c:'#8fd8ff',vy:-1,l:.5,s:.07});if(!c.h&&Math.abs(p.x-S.b.position.x)<1.2&&Math.abs(p.y-S.y-1.4)<1.6){c.h=1;S.vy=-3.5;sfx('rain');K.quake(.3);hint('앗, 차가워! 먹구름은 피해요.');boom(p.x,p.y,.3,16,['#6fc8ff','#a8e0ff'],3)}}
  if(r===2)S.a.forEach((q,i)=>{if(q.off)return;if(!q.bd){q.bd=bird(pick(['#3fb8ff','#ff7fa8','#6fdc5a']));q.bd.scale.set(-1,1,1);q.bd.position.y=.85;const g=grp(q.o,q.bd);g.position.copy(q.o.position);q.s=q.o;q.o.position.set(0,0,0);K.world.add(g);q.o=g;q.y0=g.position.y}q.bd.fl(K.t);q.o.position.y=clamp(q.y0+Math.sin(K.t*2.2+i*2)*1.1,.9,5.2);q.o.rotation.y=0;q.s.rotation.y+=dt*2});
  if(r===3){S.wd=(S.wd||0)+dt;const w=S.wd%5;if(w<1.5){if(!S.wo){S.wo=1;S.dr=pick([-1,1]);sfx('whoosh');hint(S.dr>0?'바람이 위로 불어요!':'바람이 아래로 불어요!')}S.y=clamp(S.y+S.dr*1.7*dt,.4,5);if(Math.random()<.5)puff(rnd(-4,4),rnd(1,6),.4,{c:'#ffffff',vx:-6,vy:S.dr*3,g:0,l:.6,s:.07})}else S.wo=0}
  if(has('magnet'))for(const q of S.a)if(!q.off){const p=q.o.position,b=S.b.position;p.x+=(b.x-p.x)*dt*1.8;const y=(S.y+.9-p.y)*dt*2.4;p.y+=y;if(q.y0)q.y0+=y}}});

twist('wash',['','비누 거품이 보글보글!','춤추면서 씻어요!','진흙이 또 튀었어요!','커다란 기차 목욕!'],{
 init(r,S){if(r===1||r===3)S.foam=1;if(r===4)ask('흙투성이 기차예요! 쏴아, 물을 뿌려서 반짝반짝 닦아 줘요!');if(r)item('giant',K.PT?1.9:3.6,3.6,.3,()=>power('giant',6,'왕 물총! 쏴아아!'))},
 upd(dt,l,r,S){if(l)return;if(r===2||r===4)S.fr.forEach((f,i)=>{f.x0=f.x0??f.position.x;f.position.x=f.x0+Math.sin(K.t*1.4+i*1.5)*(r===4?.5:.45);f.position.y=.1+Math.abs(Math.sin(K.t*(r===4?2:3)+i))*(r===4?.12:.35);if(r===2)f.face(Math.sin(K.t*1.2+i)*.35)});
  if(r===3&&!S.sp&&S.a.filter(q=>q.off).length>=2){S.sp=1;sfx('splash');K.quake();hint('철퍼덕! 진흙이 또 튀었어요!');S.a.filter(q=>q.off).forEach(q=>{q.off=0;q.l=1;q.fm=0;q.o.visible=true;q.o.scale.setScalar(1);q.o.children.forEach((c,i)=>c.visible=!i);boom(q.o,0,8,['#7a4a24','#8f5a2e'],3);const f=q.o.parent;f.mode='idle'})}}});

const RAMP=()=>bake(grp(box(2,.12,1.4,'#ff9a2e',0,.32,0,.04).ro(.42),box(2,.12,.3,'#ffffff',0,.62,-.62,.04).ro(.42)));
twist('drive',['','점프대로 붕 날아요!','손님을 태워 주세요!','미끌미끌 얼음길!','날개 달고 하늘 드라이브!'],{
 init(r,S){S.ob=[];S.ps=0;const n=S.n+2,ks=pals();for(let i=1;i<n;i++){const z=-18.5-i*9,x=pick([-1.6,0,1.6]);if(r===1&&i%2||r===4&&i%4===1)S.ob.push({t:'ramp',o:add(RAMP(),x,0,z)});if(r===2&&i%3===1&&i<8){const f=add(friend(ks[(i/3|0)%4],{s:.8}),x>0?2.1:-2.1,0,z);f.mode='wave';f.snapTo(0);S.ob.push({t:'pas',o:f})}if(r===3&&i%2){const o=add(disc(1.25,'#a8e8ff',x,.05,z));S.ob.push({t:'ice',o})}}
  if(r>=3)item('magnet',1.5,1.2,-30,()=>power('magnet',8,'별 자석! 별이 쏙쏙!'),1);if(r===4)item('wings',-1.2,1.2,-24,()=>{power('wings',9,'날개다! 하늘을 달려요!');S.fly=9},1)},
 upd(dt,l,r,S){S.fly=Math.max(0,(S.fly||0)-dt);if(S.jp){S.jv-=11*dt;S.ky+=S.jv*dt;if(S.ky<=0){S.ky=0;S.jp=0;sfx('land');K.quake(.12);puff(S.x,.2,S.z,{c:'#e8d0a0',vy:2})}}else S.ky=lerp(S.ky||0,S.fly>0?2.1:0,Math.min(1,dt*2.5));V.y=1.1+(S.ky||0)*.6;S.sp=lerp(S.sp||0,0,Math.min(1,dt*3));
  for(const q of S.a){if(q.off)continue;q.o.position.y=lerp(q.o.position.y,.95+(S.fly>.5?2:0),dt*3);if(has('magnet')){const p=q.o.position;if(p.z<S.z&&p.z>S.z-9)p.x=lerp(p.x,S.x,dt*3)}}
  if(l)return;for(const q of S.ob){const p=q.o.position;if(p.z>S.z+3)q.u=0;if(q.u||q.off||Math.abs(p.z-S.z)>1||Math.abs(p.x-S.x)>1.35||S.ky>.6)continue;q.u=1;if(q.t==='ramp'){S.jp=1;S.jv=6.4;S.ky=.05;sfx('spring');hint('붕! 날았다!');boom(S.x,.6,S.z,14);tw(S,{sp:0},.01)}
   else if(q.t==='ice'){S.sp=6.283;sfx('skid');hint('빙그르르! 미끄러워요!')}else{q.off=1;S.ps++;sfx('found');hint(jo(NM[q.o.kind],'이','가')+' 탔어요! 출발!');const f=q.o;f.mode='sit';f.busy=1;f.free=1;S.k.attach(f);tw(f.position,{x:[0,-.42,.42][S.ps%3],y:1.05+(S.ps>3)*.6,z:-.95},.35);tw(f.scale,{x:.5,y:.5,z:.5},.35);f.rotation.set(0,0,0)}}}});

/* ── 4세 ── */
twist('tilt',['','열쇠로 뚜껑을 열어요!','별 세 개를 모아요!','오르락내리락 울타리!','열쇠와 울타리 대작전!'],{
 init(r,S){const p=S.q.p,e=S.e,lid=()=>{S.lid=add(cyl(.62,.62,.16,'#8a8fa8',e[0],.06,e[1]));S.B.add(S.lid)};S.pk=[];if(r===1||r===4){lid();const k=grp(bake(grp(tor(.2,.07,'#ffd21f',0,.25,0),box(.1,.5,.1,'#ffd21f',0,-.12,0,.02),box(.24,.1,.1,'#ffd21f',.1,-.3,0,.02))));k.position.set(p[r===1?0:1][0],.55,p[r===1?0:1][1]);S.B.add(k);S.pk.push(k)}
  if(r===2){lid();for(const i of[0,1,3]){const k=star(.8);k.position.set(p[i][0],.5,p[i][1]);S.B.add(k);S.pk.push(k)}}
  if(r>2){const[a,b]=r===3?[[-1.05,1.26,-1.05,3.2],0]:[[-3.2,1.25,-1.25,1.25],0],w={x0:Math.min(a[0],a[2])-.14,x1:Math.max(a[0],a[2])+.14,z0:Math.min(a[1],a[3])-.14,z1:Math.max(a[1],a[3])+.14};w.m=box(w.x1-w.x0,.6,w.z1-w.z0,'#ff5b7f',(w.x0+w.x1)/2,.24,(w.z0+w.z1)/2,.1);S.B.add(w.m);S.w.push(w);S.gt=w}
  if(r>1)item('magnet',K.PT?0:4.7,3.6,K.PT?-3.6:-2,()=>power('magnet',7,'자석 구슬! 길을 찾아가요!'));S.pn=S.pk.length},
 upd(dt,l,r,S){if(S.gt){const u=(K.t%4)>1.8;const p=S.b.position,w=S.gt,in_=p.x+.4>w.x0&&p.x-.4<w.x1&&p.z+.4>w.z0&&p.z-.4<w.z1;if(u!==!!w.up&&!(in_&&!u)){w.up=u;sfx('click')}w.m.position.y=lerp(w.m.position.y,w.up?-.5:.24,dt*9)}
  if(l)return;for(const k of S.pk){k.rotation.y+=dt*3;if(k.visible&&Math.hypot(k.position.x-S.b.position.x,k.position.z-S.b.position.z)<.75){k.visible=false;sfx('found');boom(k,.2,14);if(!--S.pn){hint(r===2?'별을 다 모았어요! 뚜껑이 열렸어요.':'찰칵! 뚜껑이 열렸어요.');sfx('open');tw(S.lid.position,{y:3},.4);zoom(S.lid,.01,.45);S.lid=null}else hint('별 하나! 더 모아 봐요.')}}},
 hint(S){if(S.lid&&S.pn&&S.wp>=S.q.p.length-1&&S.pk.some(k=>k.visible)){const k=S.pk.find(k=>k.visible),p=S.b.position,[x,y]=scr(S.B),z=Math.min(K.W,K.H)*.3,d=Math.hypot(k.position.x-p.x,k.position.z-p.z)||1;return{px:[x+(k.position.x-p.x)/d*z*.7,y+(k.position.z-p.z)/d*z*.7],hold:true}}}});

twist('path',['','친구가 먼저 건너가요!','거꾸로 반짝여요!','밟으면 와장창 얼음 발판!','길고 긴 별빛 길!'],{
 init(r,S){if(r===2){S.rev=1;S.msg='이번에는 끝에서부터 거꾸로 반짝여요. 잘 기억하세요!'}if(r===1||r===3){S.gd=add(friend(pals()[0],{s:.8}),1.7,.45,S.z(0)+2);S.gd.snapTo(Math.PI);if(r===1)S.msg='친구가 먼저 건너가요. 어디를 밟는지 잘 보고 따라가요!'}if(r===3)for(const L of S.t)for(const q of L){q.ice=1;q.o.material.color.set('#bdf0ff')}
  if(r>1)item('wings',K.PT?-2.2:-3.4,2.4,S.z(0)+1,()=>{if(S.busy||S.i>=S.n){power('wings',4);S.wg=1}else this.wing(S)})},
 wing(S){power('wings',4,'날개다! 한 칸은 훨훨!');const q=S.t[S.i][S.path[S.i]],[x,y]=scr(q.o);this.tap(x,y)},
 lead(i,c){const S=K.S;if(!S.gd||S.i)return;hop(S.gd,S.t[i][c].o.position.x,.55,S.z(i)+.1,1.1,.4,()=>{if(i===S.n-1)after(.3,()=>hop(S.gd,-1.6,.45,S.z(S.n)-.2,1.2,.5,()=>{S.gd.face(0);S.gd.mode='wave'}))})},
 upd(dt,l,r,S){if(S.wg&&!S.busy&&!l&&S.i<S.n){S.wg=0;this.wing(S)}if(r===3)S.t.forEach((L,i)=>L.forEach(q=>{if(q.on&&S.i>i+1&&!q.br){q.br=1;sfx('egg');boom(q.o,.3,18,['#bdf0ff','#ffffff']);q.o.visible=false}if(!q.on&&!q.o.material.emissive.getHex())q.o.material.color.set('#bdf0ff')}));
  if(r===4&&Math.random()<dt*2){const q=pick(pick(S.t));puff(q.o.position.x+rnd(-.5,.5),.7,q.o.position.z,{c:'#fff3a0',vy:1.5,g:0,s:.07,l:.9})}}});

twist('photo',['','폴짝! 뛰는 순간을 찰칵!','씽씽 카트를 탄 친구!','덤불 뒤에 숨은 친구!','다 함께 모여 단체 사진!'],{
 init(r,S){if(r===2)S.a.forEach((q,i)=>{const k=M.kart(FX[i]);k.scale.setScalar(.9);k.position.y=-.32;q.o.add(k);q.kt=k;q.o.position.y=.3;q.v*=1.5;q.o.mode='sit'});if(r===4){S.grp=1;S.q=S.q.slice(0,1);S.gt=0}if(r)item('clock',K.PT?1.6:4.6,3.6,1,()=>power('clock',8,'느린 시계! 모두 느릿느릿!'))},
 tap(x,y,S){if(!S.gather)return;sfx('shutter');K.ui.flash();if(S.gather<2){tell('조금만 기다려요. 다 모이면 찰칵!');return true}S.w8=1;S.gather=3;after(.1,()=>{K.draw();const[a,b]=scr([0,.9,3]),z=Math.min(K.H*.82,K.W*.96),d=K.ren.getPixelRatio();K.ui.photo(K.ren.domElement,(a-z/2)*d,(b-z*.58)*d,z*d,'우리 모두!');sfx('found');hint('찰칵! 단체 사진 완성!')});after(2.6,()=>{K.ui.photo();ok('모두 함께 멋진 사진을 찍었어요!')});return true},
 upd(dt,l,r,S){if(l)return;S.a.forEach((q,i)=>{if(q.stop)return;const o=q.o;if(q.kt)q.kt.spin(dt*6);if(r===1){const s=Math.sin(K.t*3+i*1.7);o.position.y=Math.max(0,s)*1.3;o.air=s>0}if(r===3){const u=(K.t*.5+i*.37)%1;o.position.y=u<.4?-1.15:lerp(o.position.y,0,dt*8)}});
  if(r===3)for(const q of S.a)if(q.stop&&!S.hops?.has(q.o))q.o.position.y=0;
  if(S.grp&&S.i===1&&!S.gather&&!S.w8){S.gather=1;tell('다 함께 모여요! 다 모이면 톡, 찰칵!');S.a.forEach((q,i)=>{q.stop=1;q.o.mode='run';const x=col(i,S.a.length,K.PT?.95:1.25);q.o.face(Math.sign(x-q.o.position.x)*1.4);go(q.o,x,0,3+(i%2)*.6,1.5,()=>{q.o.mode='cheer';q.o.face(0);if(i===S.a.length-1){S.gather=2;sfx('get',5)}})})}},
 q(){const S=K.S;if(S.grp&&S.i>=1)return;ask(({1:'폴짝 뛰는 ',2:'카트를 탄 ',3:'숨어 있는 '}[K.round]||'')+jo(NM[S.q[S.i]],'을','를')+' 찾아 찰칵 찍어 주세요!')},
 hint(S){if(S.gather)return S.gather===2?{v:[0,1,3]}:null;if(K.round===3){const q=S.a.find(q=>q.k===S.q[S.i]);if(q&&q.o.position.y<-.5)return null}}});
{const g=GAMES.find(g=>g.id==='photo'),B=g.tap;/* 단체 사진 판: 첫 사진 뒤 끝내지 않고 모두 모인다 */g.tap=function(x,y){const S=K.S;if(S.grp&&S.q.length===1)S.q.push('group');B.call(this,x,y)}}

twist('rope',['','친구가 함께 뛰어요!','빨라졌다 느려졌다!','줄이 꼭대기에서 멈칫!','모두 함께 불꽃 줄넘기!'],{
 init(r,S){S.jm=[];if(r===1||r===4){const ks=pals().slice(2);S.jm=ks.slice(0,r===4?2:1).map((k,i)=>{const f=add(friend(k,{s:.8}),i?1.05:-1.05,0,-.5);f.busy=1;return f})}if(r===2)S.cb=()=>{S.P=S.P>1.8?1.5:2.2;hint(S.P<1.8?'빠르게!':'느리게!')};if(r===3)S.cb=()=>{S.tm=Math.random()<.6?2.1:1};if(r===4)S.cb=()=>{for(let i=0;i<3;i++)after(i*.12,()=>boom(rnd(-3,3),3.6+rnd(0,1),-1,18,FX,6));sfx('hit')};
  if(r)item('wings',K.PT?-1.9:-3.8,3.7,0,()=>power('wings',7,'날개다! 더 오래 떠 있어요!'))},
 upd(dt,l,r,S){S.jm.forEach((f,i)=>{f.position.y=S.y*(.9+i*.1);f.air=S.y>0});if(r===4)S.b.forEach((b,i)=>b.scale.setScalar(.085+Math.sin(K.t*8+i)*.03))}});

twist('vine',['','사이사이 별을 주워요!','덩굴이 앞뒤로 움직여요!','빨간 덩굴은 툭 끊어져요!','커다란 풍선 덩굴!'],{
 init(r,S){S.sr=[];if(r)for(let i=0;i<S.n;i++)for(let j=0;j<3;j++)S.sr.push(add(star(.62),i*S.G+S.G*(.3+j*.2),3.4+(j===1)*.5,0));if(r===3)S.on=k=>{S.bk=k%2?6.5:null;if(S.bk)tell('빨간 덩굴이에요! 끊어지기 전에 노란색일 때 휙!')};if(r===4){const v=S.v[S.n-1];v.bl=1;v.g.add(bake(grp(egg(1.5,1.7,1.5,'#ff5b7f',0,1.4,0),egg(.3,1.6,1.51,'#ffffff',0,1.45,.02))));S.on=k=>{if(k===S.n-1){S.b=1;after(.3,()=>{hint('풍선이 두둥실 떠올라요!');sfx('whoosh');S.up=1;const g=v.g.position;tw(g,{x:g.x+S.G-.6,y:g.y+1.6},2.2,()=>{const h=S.h;S.i=-2;h.free=0;h.rotation.set(0,Math.PI/2,0);hop(h,S.n*S.G-.1,1.75,0,.6,.8,()=>{h.mode='cheer';h.face(0);ok('풍선을 타고 정글을 건넜어요!')});tw(g,{y:g.y+9},2)})})}}}
  if(r>1)item('wings',K.PT?-1.4:-2.4,5.2,.4,()=>{power('wings',6,'날개다! 두 번 훨훨!');S.fly=1;if(!S.b){S.ok=1;this.tap()}})},
 upd(dt,l,r,S){for(const s of S.sr){s.rotation.y+=dt*3;if(s.visible&&Math.hypot(s.position.x-S.h.position.x,s.position.y-S.h.position.y-.9)<1.2){s.visible=false;sfx('get',S.sk=(S.sk||0)+1);boom(s,0,8)}}
  if(r===2)S.v.forEach((v,i)=>{if(i)v.g.position.x=i*S.G+Math.sin(K.t*.9+i*2)*.55});if(r===4&&!S.up){const v=S.v[S.n-1];v.g.position.y=7.4+Math.sin(K.t*1.5)*.15}
  if(r===3&&!l)S.v.forEach((v,i)=>{if(i%2&&!(i===S.i&&S.ok)){v.m.material.color.set('#e8402f')}});if(S.bk&&S.i>=0&&!S.b){S.bk-=dt;if(S.bk<2&&Math.random()<dt*8)sfx('step');if(S.bk<=0){S.bk=null;S.ok=0;sfx('egg');this.tap()}}}});

/* ── 5세 ── */
twist('race',['','점프대로 하늘을 붕!','변신 방울을 먹어요!','별똥별이 쿵쿵!','왕 카트와 마지막 승부!'],{
 init(r,S){S.ob=[];S.ky=0;const e=S.L-14;if(r===1||r===4)for(let z=-24;z>-e;z-=27)S.ob.push({t:'ramp',x:pick([-1.9,0,1.9]),z,w:1.7});if(r>=2)for(let z=-19,i=0;z>-e;z-=26,i++)item(['giant','magnet','wings'][i%3],pick([-1.9,0,1.9]),1.3,z,()=>{const k=['giant','magnet','wings'][i%3];power(k,5,{giant:'왕 카트 변신! 쿵쿵!',magnet:'번개 자석! 씽!',wings:'날개 카트! 훨훨!'}[k]);S.bs=Math.max(S.bs,k==='giant'?.6:2.4)},1);
  for(const q of S.ob){const o=add(RAMP(),q.x,0,q.z);o.scale.set(1.25,1.2,1.2)}if(r===4){const q=S.rv[1];q.k.scale.setScalar(1.75);q.k.add(bake(grp(cyl(.3,.26,.2,'#ffd21f',0,2.05,-.18),...[0,1,2,3,4].map(i=>cone(.09,.24,'#ffd21f',Math.cos(i*1.257)*.22,2.25,-.18+Math.sin(i*1.257)*.22)))));q.v+=.5;S.msg='왕관 쓴 왕 카트가 나타났어요! 변신 방울을 먹고 이겨 봐요.'}S.mt=2.5},
 upd(dt,l,r,S){if(S.jp){S.jv-=12*dt;S.ky+=S.jv*dt;if(S.ky<=0){S.ky=0;S.jp=0;sfx('land');K.quake(.15);S.bs=Math.max(S.bs,.7)}}else S.ky=lerp(S.ky,has('wings')?1.8:0,Math.min(1,dt*3));V.y=1.2+S.ky*.6;
  if(l||S.st>0)return;for(const q of S.ob){if(!q.u&&Math.abs(q.z-S.z)<1.1&&Math.abs(q.x-S.x)<q.w&&S.ky<.5){q.u=1;S.jp=1;S.jv=7.4;S.ky=.05;S.bs=1.2;sfx('spring');hint('붕! 하늘을 날았다!');boom(S.x,.7,S.z,18)}}
  if(has('magnet'))for(const q of S.it)if(!q.off&&q.t==='star'&&q.z<S.z&&q.z>S.z-10){q.x=lerp(q.x,S.x,dt*4);q.o.position.x=q.x}
  if(r===3||r===4){S.mt-=dt;if(S.mt<0){S.mt=rnd(1.8,2.8);const x=pick([-2.9,-1,1,2.9]),z=S.z-20,w=add(disc(1.1,'#ff5b5b',x,.03,z,{op:.55})),m=add(star(1.5,'#ff9a2e'),x+5,13,z-3);tw(m.rotation,{z:12},1.3);tw(m.position,{x,y:.7,z},1.3,()=>{sfx('hit');boom(x,.6,z,24,['#ff9a2e','#ffd21f','#ffffff'],6);if(Math.abs(S.z-z)<9)K.quake(.2);w.visible=false;m.rotation.set(0,0,0);S.it.push({t:'rock',x,z,o:m})},ez.in)}}}});

{const g=GAMES.find(g=>g.id==='rail');g.go0=g.go}
twist('rail',['','비켜 주세요, 병아리!','기차 색이 바뀌어요!','선로가 저절로 찰칵!','무지개 기차 대작전!'],{
 init(r,S){if(r===1||r===3){S.v+=.15}if(r)item('clock',K.PT?3:4.4,2.4,3,()=>power('clock',10,'느린 시계! 기차가 천천히 가요!'))},
 go(){const S=K.S,r=K.round;K.unpower();S.fp=0;S.cc=0;S.bz=null;if(S.an){S.an.visible=false;S.an=null}this.go0();if(r===1||r===4&&S.i===1){const a=S.an=add(r===1?M.chick():M.hen(),0,.12,S.N.a.z+1.7);a.scale.setScalar(1.05);S.bz=1;S.msg0=1}},
 tap(x,y,S){if(S.bz&&near([S.an],x,y,.5,100)){S.bz=null;const a=S.an;sfx('chick');hint('삐약! 비켜 줘서 고마워!');hop(a,a.position.x+3,0,a.position.z+.6,1.2,.6);return true}},
 upd(dt,l,r,S){if(!S.blk)S.blk=u=>{if(!S.bz||S.sg[4]!=='a'||S.t.position.z>S.an.position.z+1.35)return false;if(S.bz===1){S.bz=2;sfx('train');tell('병아리가 선로에 있어요! 톡 눌러 비켜 달라고 해요.')}return true};if(l||S.dn||S.w>0)return;if(S.an&&S.bz)S.an.rotation.y=Math.sin(K.t*3)*.6;
  if((r===2||r===4&&S.i===0)&&!S.cc&&S.sg[4]==='a'&&S.u>.9&&S.cs.length>1){S.cc=1;const o=ri(0,S.cs.length-2);const n=o>=S.q[S.i]?o+1:o;S.q[S.i]=n;const c=S.cs[n],p=S.t.position.clone(),y=S.t.rotation.y;K.world.remove(S.t);S.t=add(M.loco(c[0]),p.x,p.y,p.z);S.t.scale.setScalar(.62);S.t.rotation.y=y;sfx('power');boom(S.t,.8,24,[c[0],'#ffffff']);ask('변신! '+c[1]+' 기차가 됐어요. '+c[1]+' 역으로!')}
  if((r===3)&&!S.fp&&S.sg[4]==='a'&&S.u>1.2){S.fp=1;const q=pick(Object.values(S.N));q.d^=1;this.aim(q);sfx('click');boom(q.o,.4,12);tell('앗, 선로가 저절로 바뀌었어요! 길을 다시 봐요.')}},
 hint(S){if(S.bz)return S.bz===2?{o:S.an,h:.5}:null}});

twist('word',['','구름이 둥실둥실 움직여요!','글자 풍선이 둥둥!','글자가 자리를 바꿔요!','비밀 이름을 맞혀요!'],{
 init(r,S){if(r===2)S.t.flat().forEach((q,i)=>{const c=q.o.children[0];c.visible=false;const b=bake(grp(egg(.72,.78,.62,FX[i%6],0,.3,0),cone(.12,.16,FX[i%6],0,-.52,0)));q.o.add(b);q.o.children[1].position.set(0,.75,.62);q.bl=b});if(r)item('wand',K.PT?-2.3:-4.2,2.4,1.6,()=>{S.gl=2;hint('요술봉! 맞는 글자가 반짝여요!')})},
 upd(dt,l,r,S){S.t.forEach((L,i)=>{L.forEach((q,j)=>{if(q.on||S.b&&i===S.i)return;const x0=q.cx??(q.cx=q.o.position.x);if(r===1)q.o.position.x=x0+Math.sin(K.t*1.1+i*1.5)*(K.PT?.35:.9);if(r===2)q.o.position.y=Math.sin(K.t*1.7+i+j*2)*.35});
   if((r===3||r===4)&&i===S.i&&!S.b&&!l){S.sw=(S.sw||0)+dt;if(S.sw>3.2){S.sw=0;const[a,b]=shuf(L);sfx('swing');const x=a.cx;a.cx=b.cx;b.cx=x;S.b=1;hop(a.o,a.cx,0,a.o.position.z,.9,.5);hop(b.o,b.cx,0,b.o.position.z,.3,.55,()=>S.b=0)}}});
  if(S.gl&&S.i<S.t.length){const q=S.t[S.i].find(q=>q.s===S.word[S.i]);if(q&&!q.on){if(Math.random()<.4)puff(q.o.position.x+rnd(-.8,.8),.9,q.o.position.z+.4,{c:'#ffd21f',vy:2,s:.1,l:.6});S.g0=S.g0??S.i;if(S.i-S.g0>=2)S.gl=0}}},
 hint(S){if(S.b)return null}});

twist('build',['','같이 쌓으면 성이 돼요!','빙글빙글 도는 모양!','커튼이 닫혀요, 기억해요!','하늘까지 왕 성 쌓기!'],{
 init(r,S){if(r===3||r===4){const n=S.n;S.cu=bake(grp(box(n+.7,3.6,.16,'#ff5b7f',0,1.8,n/2+.4,.06),box(.16,3.6,n+.7,'#ff5b7f',-n/2-.4,1.8,0,.06),box(.16,3.6,n+.7,'#ff5b7f',n/2+.4,1.8,0,.06),box(n+1,.2,n+1,'#ffd21f',0,3.65,0,.06)));S.cu.position.y=9;S.cu.visible=false;S.A.add(S.cu);S.ct=7;S.cc=0;S.msg='7초 동안 잘 봐요! 커튼이 닫히면 기억해서 쌓아요. 커튼을 누르면 다시 보여요.'}if(r)item('wand',K.PT?2.7:0,4.2,K.PT?1:-.5,()=>{hint('요술봉! 두 개를 쌓아 줄게요.');for(let j=0;j<2;j++)after(j*.45,()=>{const i=S.a.findIndex((v,k)=>v<S.h0[k]);if(i>=0&&!S.dn&&!K.lock){const m=S.m;S.m=0;S.t[i].o.position.y=S.a[i]*.95;const[x,y]=scr(S.t[i].o);this.tap(x,y);S.m=m}})})},
 tap(x,y,S){if(S.cc){const p=S.A.getWorldPosition(new T.Vector3());p.y+=1.4;const[a,b]=scr(p);if(Math.hypot(a-x,b-y)<Math.min(120,K.W*.2)){this.open(S);return true}}},
 open(S){S.cc=0;S.ct=5;sfx('open');tw(S.cu.position,{y:9},.5,()=>S.cu.visible=false)},
 upd(dt,l,r,S){if(r===2){S.A.rotation.y=K.t*.55}if(S.cu&&!l&&!S.dn&&!S.cc){S.ct-=dt;if(S.ct<=0){S.cc=1;S.cu.visible=true;S.cu.position.y=6;sfx('whoosh');tw(S.cu.position,{y:0},.5);tell('커튼이 닫혔어요! 기억해서 쌓아 봐요.')}}if(S.dn&&S.cc)this.open(S)}});

twist('king',['','번개 칸을 조심해요!','꼬마 구름이 나타났다!','별이 두 개씩 휙휙!','거대해진 구름 대왕!'],{
 init(r,S){S.zt=3;if(r===4){S.big=1;S.k.scale.setScalar(1.35);S.k.position.z=-10}if(r===2||r===4)S.mn=[-1,1].map(s=>{const m=add(grp(bake(M.cloud(.6,'#a8a2d8')),ball(.07,'#2b1a16',-.14,.02,.35),ball(.07,'#2b1a16',.14,.02,.35)),s*4,1,-4);m.s=s;return m});if(r)item('giant',K.PT?-1.9:-4,3,1.4,()=>{power('giant',9,'커다란 몸! 비도 끄떡없어요!');S.gi=1})},
 upd(dt,l,r,S){if(l||S.fin)return;if(S.mn)S.mn.forEach((m,i)=>{const a=K.t*.9+i*3.14;m.position.set(Math.cos(a)*(K.PT?2.3:3.6),1.5+Math.sin(a*2)*.5,-4+Math.sin(a)*2);if(Math.random()<dt*5)puff(m.position.x,m.position.y-.3,m.position.z,{c:'#8fd8ff',vy:-1,s:.06,l:.5})});
  if(r===1||r===4){S.zt-=dt;if(S.zt<0&&!S.zz){const i=(S.ln+(S.b.some(q=>q.t&&q.i===S.ln)?1:0))%3;S.zz=add(box(K.PT?1.5:1.9,.12,13,'#ffe14d',S.X(i),.06,-2.6,.04,{op:.75}));sfx('peek');tell('번개가 와요! 노란 칸에서 피해요.');after(1.4,()=>{if(K.lock||S.fin)return;sfx('thunder');K.quake(.4);K.ui.flash();for(let j=0;j<7;j++)boom(S.X(i),.5,2-j*1.7,6,['#ffe14d','#ffffff']);if(S.ln===i&&!has('giant')){S.h.mode='sad';hint('찌릿! 괜찮아요, 다시 해 봐요.');after(.9,()=>S.h.mode='idle')}else hint('잘 피했어요!');S.zz.visible=false;S.zz=null;S.zt=rnd(3.5,5)})}}
  if(r===3&&S.b.length&&S.nw!==S.x2&&S.b.some(q=>q.t&&q.u>.35)){S.x2=S.nw;const q=S.b.find(q=>q.t),i=pick([0,1,2].filter(i=>!S.b.some(b=>b.i===i)).concat(S.b.length>2?[]:[]));if(i!=null){const m=add(star(1.15,'#ff9fe0'),S.k.position.x,3.2,-7.4);S.b.push({o:m,i,t:1,u:-.05,x:S.k.position.x});sfx('throw')}}}});
