// 큰 모험: 옆으로 달리는 점프 게임. 섬(나이)마다 하나, 다섯 스테이지, 마지막은 젤리 대장
import * as K from './core.js';import * as M from './models.js';
const{T,game,view,add,ball,egg,cyl,cone,tor,box,disc,star,heart,grp,bake,mesh,sign,tw,go,zoom,after,hop,ez,boom,puff,ok,ask,hint,sfx,rnd,ri,pick,shuf,clamp,lerp,FX,V,has,held}=K;
const{friend,hero,pals,NM}=M;
/* 나이별 조절: v 속도, gap 구멍 폭, n 구간 수, auto 저절로 달리기, step 낮은 턱은 저절로 폴짝 */
const LV={2:{th:'garden',v:3.1,gap:0,n:5,auto:1,step:1},3:{th:'sea',v:3.7,gap:1.5,n:6,step:1},4:{th:'forest',v:4.3,gap:2,n:8},5:{th:'star',v:4.8,gap:2.5,n:10}};
const JV=10.6,G=24,HW=.32,HH=1.5;
const jelly=(c='#ff8fc0',s=1)=>{const g=bake(grp(egg(.52,.46,.48,c,0,.42,0),egg(.6,.16,.54,c,0,.14,0),ball(.09,'#ffffff',-.2,.72,.3),ball(.1,'#2b1a16',-.17,.48,.43),ball(.1,'#2b1a16',.17,.48,.43),ball(.035,'#ffffff',-.14,.53,.52),ball(.035,'#ffffff',.2,.53,.52),egg(.08,.05,.03,'#7a2b50',0,.32,.49),egg(.07,.04,.03,'#ffd0e4',-.33,.34,.38),egg(.07,.04,.03,'#ffd0e4',.33,.34,.38)));return grp(g).sc(s)};
const chestnut=()=>{const g=grp(ball(.42,'#7a4a24',0,0,0));for(let i=0;i<16;i++){const a=i*2.4,y=1-(i+.5)/8,r=Math.sqrt(1-y*y),d=new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),c=cone(.09,.28,'#a8703a');c.position.copy(d).multiplyScalar(.48);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);g.add(c)}return bake(g)};
const boxM=used=>bake(grp(box(1,1,1,used?'#c9b79a':'#ffb01f',0,0,0,.14),...(used?[]:[star(.6,'#ffffff',0,0,.5),box(1.03,.14,1.03,'#ff7a1f',0,.4,0,.05),box(1.03,.14,1.03,'#ff7a1f',0,-.4,0,.05)])));
const crateM=()=>bake(grp(box(1,1,1,'#d99a55',0,0,0,.1),box(1.02,.14,1.02,'#a9713f',0,.3,0,.04),box(1.02,.14,1.02,'#a9713f',0,-.3,0,.04)));
/* 스테이지마다 새로 나오는 구간 */
const PLAN={2:[['stars','step','box'],['spring','box','jelly'],['hill','step','jelly'],['box','spring','hill','jelly'],['step','box','spring']],
 3:[['stars','box','step','jelly'],['spring','gap','box','jelly'],['float','gap','hill','box'],['gap','jelly','spring','box','float'],['gap','box','jelly','spring']],
 4:[['box','jelly','gap','step','stars'],['spring','gap','box','jelly','hill'],['float','gap','jelly','box','stairs'],['mover','box','jelly','gap','hill'],['mover','float','spring','box','jelly']],
 5:[['box','jelly','gap','stairs','jelly'],['spring','gap','box','nut','hill'],['float','stairs','jelly','gap','box'],['mover','nut','box','float','gap'],['mover','float','stairs','nut','spring','box']]};
function make(A){const L=LV[A];return{
 ev:['','스프링으로 구름 위까지!',A===2?'언덕을 폴짝폴짝!':'둥둥 구름 다리!',A>3?'움직이는 발판!':'깜짝 상자가 가득!','젤리 대장이 나타났다!'],
 init(r){const S=K.S,c={g:M.gc(L.th),s:M.TH[L.th].soil};S.A=A;S.R=[];S.st=[];S.en=[];S.mv=[];S.sp=[];S.n=0;const g=grp();let X=-14,x=7,h=0;
  const solid=(x0,x1,y0,y1,o={})=>{const q={x0,x1,y0,y1,...o};S.R.push(q);return q};
  const deco=(a,b,y)=>{for(let q=a+.8;q<b-.6;q+=rnd(1.9,3))g.add((Math.random()<.55?M.flower(pick(['#ff7fa8','#ffffff','#ffb03f','#b48cff']),.8):L.th==='sea'?M.rock(.35,'#d9b98a'):M.bush(.45,L.th==='star'?'#8f7bf0':undefined)).at(q,y,-1.15))};
  const ground=(a,b,y)=>{const l=b-a;g.add(box(l,.55,3.4,c.g[0],(a+b)/2,y-.27,0,.18),box(l,.16,3.5,c.g[1],(a+b)/2,y-.52,0,.07),box(l-.14,4.4,3,c.s,(a+b)/2,y-2.75,0,.16));for(let q=a+.9;q<b-.5;q+=1.9)g.add(ball(rnd(.12,.2),'#ffffff',q,y-rnd(1.1,2.2),1.46).sc(.16,.12,.05));solid(a,b,y-6,y);deco(a,b,y)};
  const S1=(x,y)=>S.st.push(add(star(.62),x,y,0)),row=(x,y,n,d=1)=>{for(let i=0;i<n;i++)S1(x+i*d,y)},arc=(x,w,y,n=5)=>{for(let i=0;i<n;i++)S1(x+w*i/(n-1),y+Math.sin(i/(n-1)*Math.PI)*1.2)};
  const crate=(x,y)=>{const o=add(crateM(),x,y+.5,0);S.R.push({x0:x-.5,x1:x+.5,y0:y,y1:y+1,o,cr:1})},gift=(x,y,k)=>{const o=add(boxM(),x,y+.5,0);S.R.push({x0:x-.5,x1:x+.5,y0:y,y1:y+1,o,bx:k})};
  const foe=(x,y,a,b,k='j')=>S.en.push({o:add(k==='n'?chestnut():jelly(pick(['#ff8fc0','#8fd06a','#7fb8ff'])),x,y,0),k,x0:a,x1:b,y,v:k==='n'?-2:-(A===2?.5:.8+A*.06)});
  const lift=[k=>'giant',k=>A>3?'wings':'giant',k=>'magnet'];let gi=0,flat=X;const next=()=>['giant','','wings','','magnet','',''][gi++%7];
  const flush=b=>{ground(flat,b,h);flat=b};
  const C={stars(){row(x+1,1+h,3);row(x+4.5,2.4+h,3);x+=8},
   step(){flush(x+1.5);h+=1;const a=x+1.5;ground(a,a+4,h);flat=a+4;row(a+1,h+1,3);h-=1;x=a+6},
   hill(){flush(x+1);h+=A===2?.9:1.1;x+=1;row(x+1.5,h+1,3);x+=6;if(h>2.1){flush(x);h=0}},
   box(){row(x+.5,1+h,2);const y=h+2.55;gift(x+3,y,next()||'star');if(A>2){crate(x+4,y);gift(x+5,y,'star')}if(A>3)crate(x+6,y);if(A>2)foe(x+6.5,h,x+3,x+7.5);x+=9},
   jelly(){foe(x+4,h,x+1.5,x+7);if(A>3)foe(x+6,h,x+4.5,x+8);row(x+3,h+2.5,3);x+=9},
   spring(){const s=x+2;const o=add(bake(grp(cyl(.5,.55,.16,'#7a62c4',0,.08,0),tor(.38,.07,'#e6e9f5',0,.24,0).ro(Math.PI/2),tor(.38,.07,'#e6e9f5',0,.4,0).ro(Math.PI/2),cyl(.52,.52,.14,'#ff4f4f',0,.54,0))),s,h,0);S.sp.push({x:s,y:h+.6,o});const y=h+4.3;for(let i=0;i<2;i++){const a=s+2.1+i*3.1;g.add(M.cloud(1.15).at(a,y-.3,0));solid(a-1.35,a+1.35,y-.4,y,{one:1});row(a-.8,y+1,3,.8)}row(s,h+2.2,3,.01);S.st.splice(-3,3).forEach((o,i)=>{o.position.set(s,h+2+i*1.1,0);S.st.push(o)});x+=14},
   gap(){flush(x+2);const w=L.gap+rnd(0,.35);arc(x+2-.3,w+.6,h+1.7);x+=2+w;flat=x;x+=4},
   stairs(){flush(x+1.5);x+=1.5;const h0=h;for(let i=1;i<4;i++){ground(x,x+1.7,h0+i);S1(x+.85,h0+i+1);x+=1.7}const w=1.8;arc(x,w,h0+4.3,4);x+=w;flat=x;h=h0;x+=5},
   float(){flush(x+2);x+=2;let y=h+.5;const n=A===3?2:3;for(let i=0;i<n;i++){const a=x+(A===3?2:2.6)+i*(A===3?3.3:3.9);y=h+.6+(i%2)*.7;g.add(M.cloud(1.2,i%2?'#ffe3f4':'#ffffff').at(a,y-.3,0));solid(a-1.4,a+1.4,y-.4,y,{one:1});row(a-.7,y+1,2,1.4)}x+=(A===3?2:2.6)+(n-1)*(A===3?3.3:3.9)+(A===3?2:2.7);flat=x;x+=4},
   mover(){flush(x+2);x+=2;const w=8.5,o=add(bake(grp(box(2.8,.36,2,'#ff7a59',0,-.18,0,.12),box(2.84,.12,2.04,'#ffffff',0,-.2,0,.05),ball(.2,'#ffd21f',-1.1,-.36,.8),ball(.2,'#ffd21f',1.1,-.36,.8))),x+1.6,h,0),q=solid(x+.2,x+3,h-.36,h,{one:1,o});S.mv.push({q,a:x+1.6,b:x+w-1.6,g0:x,g1:x+w});row(x+2.5,h+2.1,4,1.2);x+=w;flat=x;x+=4},
   nut(){foe(x+7,h+.45,x+1,x+9,'n');row(x+2,h+2.6,4,1.2);x+=11}};
  const P=PLAN[A][r];for(let i=0;i<L.n+Math.min(2,r);i++)C[P[i%P.length]]();
  S.bossAt=null;if(r===4){S.bossAt=x+2;S.arena=[x,x+13];x+=15}if(h){flush(x);h=0}ground(flat,x+34,0);S.goal=x+4;S.len=x;
  g.add(box(9,.5,2,'#f4f0ff',S.goal+3.5,.02,-2.7,.08),cyl(.12,.12,3,'#ffffff',S.goal-.6,1.5,-1.6),cyl(.12,.12,3,'#ffffff',S.goal+7,1.5,-1.6),box(9,.3,2.6,'#ff4f4f',S.goal+3.2,3.1,-1.9,.1));add(bake(g));const sg=add(sign('도착역',1.1,{w:512,bg:'#2a6fd6',ol:null}),S.goal+3.2,3.9,-1);
  S.rl=add(M.rails(44,S.goal+13,-.4));S.tr=add(grp(),S.goal+3.2,0,-.4);const wg=M.wagon('#ffb01f'),lo=M.loco('#2a6fd6');lo.position.x=2.6;S.tr.add(wg,lo);S.lo=lo;S.wg=wg;const f=friend(pals()[0],{s:.8});f.position.set(3.0-.95,1.95,0);f.mode='wave';f.free=1;f.position.set(-.45,.45,0);S.tr.add(f);
  M.land(L.th,{cx:4,cz:5.5,far:24,len:S.len+14,fl:false,front:-7});if(L.th!=='star'){const w=mesh(new T.PlaneGeometry(S.len+130,60).rotateX(-Math.PI/2),K.round===3?'#bfe4f5':'#2fb0d6',S.len/2,-3.2,-10);w.userData.own=1;w.castShadow=false;add(w)}
  hero(0,0,0).snapTo(Math.PI/2);S.vx=S.vy=0;S.gr=1;S.dir=1;S.safe=[0,0];if(r===4){const b=S.bo=add(jelly('#b07cff'),S.bossAt+6,0,0);b.add(bake(grp(cyl(.3,.25,.18,'#ffd21f',0,.95,0),...[0,1,2,3,4].map(i=>cone(.09,.22,'#ffd21f',Math.cos(i*1.257)*.22,1.12,Math.sin(i*1.257)*.22)))));b.scale.setScalar(2.5);S.hp=3;S.bw=1}
  view({x:2,y:2.3,z:0,w:K.PT?7.4:13.5,h:K.PT?8.4:7.2,p:.13,s:7});K.pad(L.auto?[{k:'jump',t:'점프',big:1}]:[{k:'left',t:'왼쪽'},{k:'right',t:'오른쪽'},{k:'jump',t:'점프',act:1}]);if(!r)ask(L.auto?'친구가 달려요! 화면을 톡 누르면 폴짝! 별 상자를 머리로 쿵!':'화살표로 달리고 점프! 별 상자는 머리로 쿵, 젤리는 위에서 꾹 밟아요!');else if(r<4)ask([,'스프링을 밟으면 슈웅! 구름 위 별까지 가요.',A===2?'언덕이 나와요. 톡톡 눌러 폴짝폴짝!':'구름 다리를 하나씩 건너요. 떨어져도 방울이 구해 줘요!',A>3?'움직이는 발판이 가까이 오면 점프해서 타요!':'별 상자를 머리로 쿵! 뭐가 나올까요?'][r]);else ask('마지막 스테이지! 젤리 대장 머리를 세 번 콩콩콩 밟아요!')},
 key(k){if(k==='jump'||k==='up')K.S.want=.16},tap(){K.S.want=.16},
 jump(v=JV){const S=K.S;S.gr=0;S.on=null;S.vy=v;S.want=0;S.h.air=1;sfx('jump')},
 star(o){const S=K.S;o.visible=false;sfx('get',S.n%10);S.n++;boom(o,0,7)},
 hurt(x){const S=K.S;if(S.inv>0)return;S.inv=1.6;S.kb=.35;S.vx=x>S.h.position.x?-4.5:4.5;S.vy=5;S.gr=0;S.h.mode='sad';sfx('bump');hint('앗! 젤리는 위에서 밟아요.')},
 pop(e){const S=K.S;e.off=1;sfx('hit');boom(e.o,.4,18);const o=e.o;tw(o.scale,{x:1.4,y:.15,z:1.4},.12,()=>after(.18,()=>o.visible=false));for(let i=0;i<2;i++){const s=add(star(.5),o.position.x,o.position.y+.5,0);S.st.push(s);s.fly=1;hop(s,o.position.x+(i?1.1:-.2),e.y+(e.k==='n'?.4:1),0,1.3,.45,()=>s.fly=0)}},
 bump(q){const S=K.S;tw(q.o.position,{y:q.y0+.85},.07,()=>tw(q.o.position,{y:q.y0+.5},.18,null,ez.back));for(const e of S.en)if(!e.off&&Math.abs(e.o.position.x-(q.x0+.5))<.9&&Math.abs(e.y-q.y1)<.6)this.pop(e);
  if(q.cr){if(has('giant')){q.dead=1;q.o.visible=false;sfx('egg');boom(q.o,0,20,['#d99a55','#a9713f'])}else sfx('block',2);return}if(q.used){sfx('bump');return}q.used=1;const x=q.x0+.5,k=q.bx;after(.1,()=>{K.world.remove(q.o);q.o=add(boxM(1),x,q.y0+.5,0)});
  if(k==='star'){sfx('open');const n=A===2?1:3;for(let i=0;i<n;i++){const s=add(star(.6),x,q.y1+.4,0);after(i*.12,()=>go(s,x,q.y1+1.7,0,.22,()=>this.star(s),ez.out))}}else{sfx('event');hint('변신 방울이다! 가서 잡아요.');const it=K.item(k,x,q.y1+.7,0,null,1);S.it=it;it.y=q.y1+.7}},
 upd(dt,l){const S=K.S,h=S.h,p=h.position,L=LV[A];for(const s of S.st)if(s.visible)s.rotation.y+=dt*3;
  for(const m of S.mv){const u=(1-Math.cos(K.t*.75))/2,x=lerp(m.a,m.b,u),d=x-m.q.o.position.x;m.q.o.position.x=x;m.q.x0=x-1.4;m.q.x1=x+1.4;m.d=d;if(S.on===m.q&&S.gr&&!l)p.x+=d}
  if(!l&&!S.end){S.inv=Math.max(0,(S.inv||0)-dt);h.visible=!(S.inv>0)||Math.sin(K.t*30)>-.3;S.want=(S.want||0)-dt;S.kb=Math.max(0,(S.kb||0)-dt);
   for(const e of S.en){if(e.off)continue;const o=e.o.position;o.x+=e.v*dt;if(o.x<e.x0){o.x=e.x0;e.v=Math.abs(e.v)}if(o.x>e.x1){o.x=e.x1;e.v=-Math.abs(e.v)}if(e.k==='n')e.o.rotation.z-=e.v*dt/.45;else{const s=Math.sin(K.t*7+e.x0);e.o.scale.set(1-s*.07,1+s*.1,1-s*.07);e.o.rotation.y=e.v>0?.7:-.7}}
   if(S.bub)return;let want=0;if(L.auto){want=S.bo&&S.hp>0&&p.x>S.bossAt?0:1}else want=(held.right?1:0)-(held.left?1:0);if(want)S.dir=want;if(!S.kb)S.vx=lerp(S.vx,want*L.v,Math.min(1,dt*(S.gr?12:7)));
   if(S.bo&&S.hp>0){S.bw-=dt;const b=S.bo.position,near=p.x>S.bossAt-3;S.bi=Math.max(0,(S.bi||0)-dt);const big=[0,1.5,2,2.5][S.hp];if(near&&S.bw<0&&!(S.hops&&S.hops.has(S.bo))){S.bw=1.7-S.A*.08;const to=clamp(b.x+clamp(p.x-b.x,-2.2,2.2),S.arena[0]+3,S.arena[1]);hop(S.bo,to,0,0,1.1+S.A*.12,.75,()=>{sfx('bump');K.quake(.15);boom(b.x,.2,.5,8,['#ffffff','#e0c8ff'],3)})}S.bo.visible=!(S.bi>0)||Math.sin(K.t*35)>-.3;
    if(!S.bw0&&near){S.bw0=1;sfx('thunder');hint('젤리 대장이다! 머리를 콩 밟아요!')}
    if(!S.gr&&A<5&&Math.abs(b.x-p.x)<4&&(S.vy<5||L.auto))S.vx=lerp(S.vx,clamp((b.x-p.x)*(A===2?3.2:2),-6,6),Math.min(1,dt*(A===2?12:6)));
    if(!(S.bi>0)&&Math.abs(b.x-p.x)<.55*big+.2&&p.y<b.y+.95*big){if(S.vy<0&&p.y>b.y+.42*big){S.hp--;S.bi=1.1;S.vy=11;S.vx=b.x>p.x?-3:3;S.h.air=1;sfx('hit');K.quake(.35);boom(b.x,b.y+1.8,0,34,FX,7);hint(['젤리 대장이 항복! 이제 친구 하자!','콩! 한 번만 더!','콩! 두 번 남았어요!'][S.hp]);if(S.hp)zoom(S.bo,[0,1.5,2][S.hp],.4);else{S.bo.visible=true;S.bi=0;zoom(S.bo,.9,.5);S.pal=1;sfx('found');for(let i=0;i<10;i++){const s=add(star(.62),b.x,2,0);s.fly=1;S.st.push(s);hop(s,b.x+(i-3)*.9,1+(i%2)*.8,0,2.5,.7,()=>s.fly=0)}}}else if(A>2)this.hurt(b.x)}}
   if(S.pal){const b=S.bo.position;b.x=lerp(b.x,p.x-1.3,dt*3);b.y=Math.abs(Math.sin(K.t*6))*.4}
   const y=p.y;let nx=p.x+S.vx*dt,hit=0;nx=Math.max(-3,nx);if(S.bo&&S.hp>0)nx=Math.min(nx,S.arena[1]+1);
   for(const q of S.R){if(q.one||q.dead||y+.06>=q.y1||y+HH-.1<=q.y0)continue;if(nx+HW>q.x0&&nx-HW<q.x1){if(p.x<=q.x0+.01){nx=q.x0-HW;hit=1}else if(p.x>=q.x1-.01){nx=q.x1+HW;hit=-1}}}
   if(hit&&S.gr&&L.step&&want===hit)this.jump(8.4);p.x=nx;
   if(S.gr)S.co=.1;else S.co=(S.co||0)-dt;if(S.want>0&&(S.gr||S.co>0&&S.vy<=0))this.jump();else if(S.want>0&&has('wings')){S.vy=7;S.want=0;sfx('swing')}
   S.vy=Math.max(-15,S.vy-(has('wings')&&S.vy<0?9:G)*dt);let ny=y+S.vy*dt,gr=0,on=null;for(const q of S.R){if(q.dead||p.x+HW-.06<=q.x0||p.x-HW+.06>=q.x1)continue;if(S.vy<=0&&y>=q.y1-.14&&ny<=q.y1){ny=q.y1;gr=1;on=q}else if(S.vy>0&&!q.one&&y+HH<=q.y0+.12&&ny+HH>=q.y0){ny=q.y0-HH;S.vy=-1.5;this.bump(q)}}
   if(gr){if(!S.gr){h.air=0;h.sq=.16;if(S.vy<-6)sfx('land')}S.vy=0;S.on=on}else if(S.gr)h.air=1;S.gr=gr;p.y=ny;if(gr&&on&&!on.one&&!on.bx&&!on.cr&&p.x>on.x0+.7&&p.x<on.x1-.7)S.safe=[p.x,ny];
   if(!S.kb&&h.mode!=='cheer')h.mode=Math.abs(S.vx)>.6?'run':'idle';h.face(S.dir>0?Math.PI/2:-Math.PI/2);if(gr&&Math.abs(S.vx)>2&&Math.random()<dt*5)puff(p.x-S.dir*.3,p.y+.1,.2,{c:'#ffffff',s:.09,vy:1,l:.4});
   for(const s of S.sp)if(S.vy<=0&&Math.abs(s.x-p.x)<.65&&p.y<s.y+.1&&p.y>s.y-.75){this.jump(15.4);sfx('spring');boom(s.x,s.y,0,12);const o=s.o;tw(o.scale,{y:.45},.07,()=>tw(o.scale,{y:1},.35,null,ez.back))}
   for(const s of S.st){if(!s.visible||s.fly)continue;const q=s.position,dx=p.x-q.x,dy=p.y+.8-q.y,d=Math.hypot(dx,dy);if(has('magnet')&&d<4){q.x+=dx/d*9*dt;q.y+=dy/d*9*dt}if(d<.85)this.star(s)}
   for(const e of S.en){if(e.off)continue;const o=e.o.position,dy=p.y-e.y+(e.k==='n'?.45:0);if(Math.abs(o.x-p.x)>.75||dy>.95||dy<-1.3)continue;if(has('giant')||A===2)this.pop(e);else if(e.k!=='n'&&S.vy<0&&dy>.2){this.pop(e);S.vy=7.5;h.air=1}else this.hurt(o.x)}
   if(p.y<-3.4){S.bub=1;S.inv=0;h.visible=true;sfx('splash');boom(p.x,-3,0,20,['#ffffff','#8fe3ff']);const b=M.bubble();h.add(b);h.air=1;hint('괜찮아! 방울이 구해 줬어요.');hop(h,S.safe[0],S.safe[1],0,3.4,1.1,()=>{h.remove(b);sfx('pop');h.air=0;S.vx=S.vy=0;S.gr=1;S.bub=0;S.want=0;S.inv=1})}
   if(p.x>=S.goal&&S.gr&&!(S.bo&&S.hp>0)){S.end=1;h.visible=true;h.face(0);K.unpower();sfx('train');const T0=S.tr.position;hop(h,T0.x+.45,.45,-.4,1.8,.6,()=>{S.tr.attach(h);h.mode='wave';S.dep=1;boom(h,1.6,24);after(.5,()=>ok('별 '+S.n+'개를 모아 도착했어요! 기차 출발!'))})}
  }
  if(S.dep){S.tv=Math.min(6,(S.tv||0)+dt*2.6);S.tr.position.x+=S.tv*dt;S.lo.spin(S.tv*dt*3);S.wg.spin(S.tv*dt*3);if(Math.random()<dt*8){sfx('chug');puff(S.tr.position.x+3.3,2.2,-.4,{vy:2,g:-1,s:.28,l:1})}V.x=S.tr.position.x-S.tv*.3+1}
  else{V.x=p.x+(K.PT?1.1:2.4)*(S.dir||1);V.y=2.3+Math.max(-.6,p.y-1.2)*.8}},
 /* 도움 손과 자동 점검이 함께 쓰는 길잡이 */
 ai(){const S=K.S,p=S.h.position,o={right:1,jump:0};if(S.bub||S.end)return{};if(S.bo&&S.hp>0&&p.x>S.bossAt-1){const d=S.bo.position.x-p.x;return{right:d>.4,left:d<-.4,jump:S.gr&&Math.abs(d)<3&&!(S.bi>0)}}
  const m=S.mv.find(m=>p.x>m.g0-2.2&&p.x<m.g1);if(m){const q=m.q;if(S.on===q&&S.gr){const e=m.g1-q.x1;if(p.x<q.x1-.75)return{right:1};return e<.55?{right:1,jump:1}:{}}if(S.gr){if(p.x<m.g0-.75)return{right:1};return q.x0-m.g0<.5?{right:1,jump:1}:{}}return{right:p.x<q.x0+(q.x1-q.x0)*.6||m.g1-q.x1<1.1}}
  if(!S.gr){const below=S.R.some(q=>p.x>q.x0+.2&&p.x<q.x1-.2&&q.y1<=p.y+.1);const nx=S.R.filter(q=>q.x0>p.x-.1&&!q.bx&&!q.cr&&q.y1<p.y+1.5).sort((a,b)=>a.x0-b.x0)[0];const c=S.R.find(q=>q.one&&!S.mv.some(m=>m.q===q)&&Math.abs((q.x0+q.x1)/2-p.x)<.35&&p.y<q.y1+2.4&&p.y>q.y1);if(c)return{};return o}
  if(S.on&&S.on.one&&!S.mv.some(m=>m.q===S.on)&&S.R.some(q=>!q.one&&q.y1>p.y-6&&q.x0<S.on.x1+.3&&q.x1>S.on.x1+1.5)&&!S.R.some(q=>q.one&&q.x0>S.on.x1&&q.x0<S.on.x1+2.5))return o;const wall=S.R.some(q=>!q.one&&!q.dead&&q.x0>p.x&&q.x0-p.x<1.2&&q.y1>p.y+.1&&q.y0<p.y+1.4),edge=S.on&&S.on.x1-p.x<.42&&!S.R.some(q=>q!==S.on&&!q.dead&&q.x0<=S.on.x1+.1&&q.x1>S.on.x1+.2&&Math.abs(q.y1-p.y)<.9),foe=S.en.some(e=>!e.off&&e.o.position.x>p.x&&e.o.position.x-p.x<(e.k==='n'?1.9:1.7)&&Math.abs(e.y-p.y)<.8);if(wall||edge||foe)o.jump=1;return o},
 hint(){const a=this.ai();if(LV[A].auto)return{pad:'jump'};return a.jump?{pad:'jump'}:a.right?{pad:'right',hold:true}:a.left?{pad:'left',hold:true}:null}}}
const T1={2:'아장아장 큰 모험',3:'바다 섬 점프 모험',4:'숲속 점프 대탐험',5:'별빛 왕국 점프 모험'};
for(const A of[2,3,4,5])game(A,'adv'+A,T1[A],'달리고, 뛰고, 콩 밟는 큰 모험','',T1[A]+' 성공!',make(A));
