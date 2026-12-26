// 장구 리듬 놀이: 노래에 맞춰 궁·덕을 친다. 노래는 모두 오래된 전래·고전 곡(저작권 없음)
import * as K from './core.js';import * as M from './models.js';import {note,drum} from './sound.js';
const{T,game,view,add,ball,egg,cyl,cone,tor,box,disc,star,heart,grp,bake,sign,decal,tw,go,zoom,after,hop,ez,boom,puff,ok,sfx,rnd,pick,clamp,lerp,FX,V}=K;
const{friend,hero,pals}=M;
const q=s=>s.split(' ').map(n=>{const[a,b]=n.split(':');return[+a,+(b||1)]});
/* 음:박자, b 빠르기, m 한 마디 박자, c 반주 음(마디를 cl박자씩 나눔) */
const SONG=[
 {t:'작은 별',b:100,m:4,cl:2,n:q('60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2 67 67 65 65 64 64 62:2 65 65 64 64 62 62 60:2'),c:[48,48,53,48,53,48,43,48,48,53,48,43,53,48,43,48]},
 {t:'나비야',b:108,m:4,cl:2,n:q('67 64 64:2 65 62 62:2 60 62 64 65 67 67 67:2 67 64 64:2 65 62 62:2 60 64 67 67 60:4'),c:[48,48,43,43,48,43,48,48,48,48,43,43,48,48,48,48]},
 {t:'아리랑',b:92,m:3,cl:3,n:q('67:1.5 69:.5 67:.5 69:.5 72:1.5 74:.5 72:.5 74:.5 76 74:.5 76:.5 72:.5 69:.5 67:1.5 69:.5 67:.5 69:.5 72:1.5 74:.5 72:.5 74:.5 76:.5 74:.5 72:.5 69:.5 67:.5 69:.5 72:1.5 74:.5 72 72:3'),c:[48,48,45,48,48,43,48,48]},
 {t:'징글벨',b:126,m:4,cl:2,n:q('64 64 64:2 64 64 64:2 64 67 60:1.5 62:.5 64:4 65 65 65:1.5 65:.5 65 64 64 64:.5 64:.5 67 67 65 62 60:4'),c:[48,48,48,48,48,48,48,48,53,53,48,48,43,43,48,48]},
 {t:'환희의 노래',b:120,m:4,cl:2,n:q('64 64 65 67 67 65 64 62 60 60 62 64 64:1.5 62:.5 62:2 64 64 65 67 67 65 64 62 60 60 62 64 62:1.5 60:.5 60:2'),c:[48,48,48,43,48,48,48,43,48,48,48,43,48,48,43,48]}];
/* 반 박자 한 칸: G 궁, D 덕, B 둘 다(덩) */
const PT={2:{4:['G...G...'],3:['G.....']},3:{4:['G.G.G...','G.G.G.G.'],3:['G.G...','G.G.G.']},4:{4:['G.G.D...','G.D.G.D.','G.G.D.D.'],3:['G...D.','G.G.D.']},5:{4:['G.D.G.DD','B.D.G.D.','G.GDG.D.','B.DDG.D.'],3:['B..DG.','G.DDG.','B.D.G.']}};
const WIN={2:.42,3:.32,4:.23,5:.17},LEAD={2:3.2,3:2.8,4:2.5,5:2.1};
const jang=()=>bake(grp(cyl(.28,.62,.85,'#d8402f',-.43,0,0).ro(0,0,Math.PI/2),cyl(.62,.28,.85,'#d8402f',.43,0,0).ro(0,0,Math.PI/2),cyl(.7,.7,.09,'#fff6e2',-.88,0,0).ro(0,0,Math.PI/2),cyl(.7,.7,.09,'#fff6e2',.88,0,0).ro(0,0,Math.PI/2),tor(.68,.06,'#7a4a24',-.86,0,0).ro(0,Math.PI/2),tor(.68,.06,'#7a4a24',.86,0,0).ro(0,Math.PI/2),...[0,1,2,3,4,5,6,7].map(i=>cyl(.025,.025,1.72,i%2?'#2fa36b':'#ffd21f',0,Math.sin(i*.785)*.6,Math.cos(i*.785)*.6).ro(0,0,Math.PI/2))));
const TY={G:['#ff7a1f','궁'],D:['#1f8fd6','덕'],B:['#8a4fd6','덩']};
const coin=(k,big)=>{const[c,s]=TY[k],g=grp(bake(grp(cyl(.6,.6,.2,'#ffffff',0,0,0).ro(Math.PI/2),cyl(.5,.5,.24,c,0,0,0).ro(Math.PI/2)))),d=decal(s,.92,{ol:null});d.position.z=.14;g.add(d);return g.sc(big?1.3:1)};
function make(A){const two=A>3;return{quiet:1,ev:['','나비야에 맞춰 둥둥!','얼쑤! 아리랑 장단!','눈 오는 날 징글벨!','다 함께 축제 합주!'],
 init(r){const S=K.S,G=S.G=SONG[r],bt=60/(G.b*(A===2?.86:A===3?.93:1));S.bt=bt;M.land('forest',{cx:6.5,cz:4.5,far:22});const X0=S.X0=K.PT?-1.9:-3.6;
  let b=0;S.nt=G.n.map(([p,d])=>{const o={p,t:b*bt,d:d*bt};b+=d;return o});S.end=b*bt;S.bs=G.c.map((p,i)=>({p,t:i*G.cl*bt}));S.bc=[];for(let i=0;i<b;i++)S.bc.push({t:i*bt,a:i%G.m===0});
  S.a=[];const ps=PT[A][G.m],bars=b/G.m;for(let i=0;i<bars;i++){const p=ps[(i+r)%ps.length];if(i===bars-1&&A>2)break;[...p].forEach((k,j)=>{if(k!=='.')S.a.push({k,t:(i*G.m+j/2)*bt})})}
  if(A>2){S.roll={t:(b-G.m)*bt,e:(b-.75)*bt,n:0};const w=(S.roll.e-S.roll.t);S.roll.o=add(bake(grp(box(1,.95,.24,'#ffd21f',.5,0,0,.1))),40,1,2.2);S.roll.w=w}
  S.sp=(K.PT?6:9)/LEAD[A];for(const q of S.a){q.o=add(coin(q.k,q.k==='B'),40,1,2.2);q.o.visible=false}
  add(bake(grp(box(26,1.5,.3,'#5a3a86',0,1,2,.1),box(26,.14,.36,'#ffd21f',0,1.78,2,.05),box(26,.14,.36,'#ffd21f',0,.22,2,.05),box(15,1.3,4.6,'#c98a4a',0,.45,-1,.12),box(15.3,.14,4.9,'#a9713f',0,1.08,-1,.05))));
  S.rg=add(grp(tor(.72,.09,'#ffffff',0,0,0,{em:'#ffffff',ei:.5}),tor(.54,.04,'#ffd21f',0,0,0,{em:'#ffd21f',ei:.5})),X0,1,2.3);
  S.hd=add(grp(jang()),0,1.98,-.55);hero(0,1.15,-1.3);S.h.mode='pull';S.h.busy=1;S.dn=pals().map((k,i)=>{const f=add(friend(k,{s:.86}),(i<2?-1:1)*(K.PT?1.15+i%2*1.1:2.3+i%2*1.7),1.15,-1.7-(i%2)*.6);f.x0=f.position.x;f.busy=1;return f});
  S.lt=[];for(let i=0;i<8;i++){const m=ball(.27,'#8a80a8',(i-3.5)*(K.PT?.72:1.35),5.35+Math.abs(i-3.5)*-.12,-2.5,{em:'#000000',ei:1});m.material=m.material.clone();m.userData.own=1;S.lt.push(add(m))}
  S.T=-4*bt-1.1;S.cn=0;S.hit=0;S.co=0;S.mx=0;S.ci=-1;view({x:0,y:2.7,z:0,w:K.PT?6.4:12,h:6.7,p:.15});K.pad(two?[{k:'left',t:'궁',lab:1},{k:'right',t:'덕',lab:1}]:[{k:'jump',t:'둥!',big:1}]);
  K.ask(two?`노래는 ${G.t}! 동그라미가 하얀 고리에 오면 궁은 왼쪽, 덕은 오른쪽을 쳐요.`+(A===5?' 덩은 아무거나 쳐도 돼요!':''):`노래는 ${G.t}! 동그라미가 하얀 고리에 오면 둥, 북을 쳐요!`)},
 key(k){this.beat(!two?'G':k==='left'?'G':k==='right'?'D':'*')},tap(x,y){this.beat(two?x<K.W/2?'G':'D':'G')},
 word(s,c){const S=K.S;if(S.wd)K.world.remove(S.wd);const w=S.wd=add(sign(s,1.15,{w:512,fg:c}),S.X0+(K.PT?.5:0),2.65,2.3);w.position.y=2.3;go(w,w.position.x,2.75,2.3,.2,()=>after(.25,()=>w.visible=false),ez.out)},
 beat(k){const S=K.S;if(k==='*')k='G';drum(k);S.hd.scale.set(1.08,.92,1.08);zoom(S.hd,1,.16);S.rg.scale.setScalar(1.25);zoom(S.rg,1,.15);const h=S.h;h[k==='D'?'aR':'aL'].rotation.x=-2.2;
  const R=S.roll;if(R&&S.T>R.t-.15&&S.T<R.e+.15){R.n++;boom(S.X0,1,2.4,7);if(R.n%4===0)this.word(R.n+'번!','#ffd21f');sfx('get',R.n%10);S.co++;return}
  let q=null,d=WIN[A];for(const n of S.a){if(n.off)continue;const e=Math.abs(n.t-S.T);if(e<d&&(A<4||n.k==='B'||n.k===k)){d=e;q=n}}
  if(!q)return;q.off=1;q.o.visible=false;S.hit++;S.co++;S.mx=Math.max(S.mx,S.co);const g=d<WIN[A]*.45;boom(S.X0,1,2.4,g?18:9,[TY[q.k][0],'#ffffff','#ffd21f']);this.word(g?'얼쑤!':'좋다!',g?'#ffd21f':'#ffffff');
  if(S.co%8===0){sfx('found');K.ui.msg(S.co+'번 이어서 성공! 신난다!');for(let i=0;i<4;i++)after(i*.12,()=>boom(rnd(-4,4),3.6+rnd(0,1.3),-2,18,FX,6));K.quake(.12)}},
 upd(dt,l){const S=K.S,g=S.G;if(l&&!S.fin)return;S.T+=dt;const Tm=S.T,LA=.1;
  if(!S.fin){const c=Math.floor(Tm/S.bt)+4;if(Tm<0&&c>=0&&c!==S.ci){S.ci=c;K.ui.msg(['하나','둘','셋','넷'][c]||'');sfx('count')}
  if(!window.__mute){for(const n of S.nt)if(!n.d0&&n.t<Tm+LA){n.d0=1;note(n.p+(A===2?0:0),n.d,Math.max(0,n.t-Tm),K.round)}for(const n of S.bs)if(!n.d0&&n.t<Tm+LA){n.d0=1;note(n.p,g.cl*S.bt*.8,Math.max(0,n.t-Tm),'b')}for(const n of S.bc)if(!n.d0&&n.t<Tm+LA){n.d0=1;note(n.a?1:0,.05,Math.max(0,n.t-Tm),'h')}}
  for(const n of S.a){if(n.off)continue;const x=S.X0+(n.t-Tm)*S.sp;n.o.visible=x<9;n.o.position.x=x;n.o.position.y=1+Math.abs(Math.sin((Tm/S.bt)*Math.PI))*.08;if(Tm-n.t>WIN[A]){n.off=1;S.co=0;const o=n.o;hop(o,x-1.4,-1.5,2.6,.6,.5,()=>o.visible=false)}}
  const R=S.roll;if(R){const a=Math.max(S.X0,S.X0+(R.t-Tm)*S.sp),e=S.X0+(R.e-Tm)*S.sp;R.o.position.x=a;R.o.scale.x=Math.max(.01,e-a);R.o.visible=e>a&&a<9;if(!R.s&&Tm>R.t-.35){R.s=1;K.ui.msg('마구마구 두드려요! 두구두구두구!')}}
  if(Tm>S.end+.5){S.fin=1;const n=S.a.length,p=S.hit/n;ok(p>.85?'얼쑤! 최고의 장구 솜씨예요!':p>.5?'신나는 장단이었어요! '+S.hit+'번 맞췄어요.':'끝까지 신나게 쳤어요!')}}
  const lv=S.fin?5:1+Math.min(4,S.co/4|0),bp=Math.abs(Math.sin(Tm/S.bt*Math.PI));S.dn.forEach((f,i)=>{const on=i<lv-1||S.fin;f.position.y=1.15+(on?bp*.55:bp*.06);f.mode=S.fin?'cheer':on?(Math.floor(Tm/S.bt/4)+i)%2?'wave':'cheer':'idle';if(on)f.face(Math.sin(Tm/S.bt*Math.PI/2+i)*.6)});if(!S.fin)S.h.position.y=1.15+bp*.1;
  const n=S.fin?8:Math.min(8,S.co/2|0);S.lt.forEach((m,i)=>{const c=i<n?FX[i%6]:'#8a80a8';m.material.color.set(c);m.material.emissive.set(i<n?c:'#000000');m.material.emissiveIntensity=.55;m.scale.setScalar(.27*(i<n?1+bp*.15:1))})},
 hint(){const S=K.S,R=S.roll;if(R&&S.T>R.t&&S.T<R.e)return{pad:two?'left':'jump'};const n=S.a.find(n=>!n.off);return n&&n.t-S.T<.6?{pad:!two?'jump':n.k==='D'?'right':'left',now:n.t-S.T<.03}:null}}}
const TT={2:'둥둥 아기 장구',3:'덩실덩실 장구 놀이',4:'얼쑤! 장구 리듬',5:'신나는 장구 한마당'};
for(const A of[2,3,4,5])game(A,'drum'+A,TT[A],'노래에 맞춰 북을 둥둥','','장구 명인!',make(A));
