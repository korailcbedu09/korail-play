// 입체 모형: 동물 친구 다섯, 섬 풍경, 기차·카트·채소 같은 소품
import {T,S,t,cur,round,hemi,sun,weather,tor as _t,add,ball,egg,cyl,cone,tor,box,disc,star,heart,grp,bake,mat,mesh,rnd,ri,pick,shuf,lerp,clamp,scene,opt,folks,world,sfx} from './core.js';
export const KIND=['bear','rabbit','penguin','fox','squirrel'],NM={bear:'곰',rabbit:'토끼',penguin:'펭귄',fox:'여우',squirrel:'다람쥐'};
const PI=Math.PI;
const SK={bear:['#a8662f','#f3cf9b','#2f6fc4'],rabbit:['#fff6ee','#ffffff','#ffd02e'],penguin:['#3d4260','#ffffff','#e8392f'],fox:['#f5822a','#fff0dc','#3fa34d'],squirrel:['#b9793f','#ffe3bd','#8a4f24']};
/* 동물 친구: 발밑이 원점, 앞은 +z, 키 약 2 */
export function friend(k,o={}){
 const[c,lt,ac]=SK[k],g=new T.Group(),b=new T.Group(),hd=new T.Group(),eyes=new T.Group();g.add(b);
 const body=grp(egg(.4,.44,.36,k==='rabbit'?ac:k==='bear'?ac:c,0,.62,0));
 if(k==='bear'){body.add(star(.26,'#ffd21f',0,.68,.35),tor(.24,.07,ac,0,.98,0).ro(PI/2))}
 if(k==='rabbit')body.add(egg(.36,.25,.33,lt,0,.86,.02),box(.09,.34,.05,ac,-.17,.88,.31,.02).ro(-.25),box(.09,.34,.05,ac,.17,.88,.31,.02).ro(-.25),ball(.05,'#fff6ee',-.17,.76,.37),ball(.05,'#fff6ee',.17,.76,.37),ball(.13,lt,0,.5,-.4));
 if(k==='penguin'||k==='fox'||k==='squirrel')body.add(egg(.3,.36,.3,lt,0,.6,.1));
 if(k==='penguin'||k==='fox')body.add(tor(.27,.09,ac,0,.98,0).ro(PI/2),egg(.09,.2,.06,ac,.14,.8,.34).ro(0,0,.2));
 b.add(bake(body));
 // 머리
 const h=grp(egg(.56,.52,.5,c,0,0,0));
 if(k==='bear')h.add(egg(.25,.2,.16,lt,0,-.13,.42),ball(.19,c,-.42,.38,0),ball(.19,c,.42,.38,0),ball(.11,lt,-.42,.38,.12),ball(.11,lt,.42,.38,.12),egg(.45,.26,.42,ac,0,.36,-.06),egg(.2,.06,.2,ac,0,.42,-.44));
 if(k==='rabbit')h.add(egg(.17,.12,.1,'#ffffff',0,-.14,.44),egg(.13,.42,.09,c,-.24,.78,0).ro(0,0,.16),egg(.07,.3,.04,'#ff9fb0',-.25,.78,.075).ro(0,0,.16),egg(.13,.42,.09,c,.26,.76,0).ro(0,0,-.3),egg(.07,.3,.04,'#ff9fb0',.27,.76,.075).ro(0,0,-.3),egg(.13,.09,.07,ac,.2,.47,.24).ro(0,0,.5),egg(.13,.09,.07,ac,.42,.4,.22).ro(0,0,-.7),ball(.06,'#e8a800',.31,.44,.28));
 if(k==='penguin')h.add(egg(.29,.34,.2,lt,-.17,-.04,.33),egg(.29,.34,.2,lt,.17,-.04,.33),egg(.12,.07,.14,'#ffb01f',0,-.06,.52),tor(.17,.05,'#ffc62e',-.2,.4,.3).ro(-.7),tor(.17,.05,'#ffc62e',.2,.4,.3).ro(-.7),cyl(.15,.15,.05,'#cfe9f5',-.2,.4,.3).ro(PI/2-.7),cyl(.15,.15,.05,'#cfe9f5',.2,.4,.3).ro(PI/2-.7),tor(.53,.045,'#7a4a2a',0,.24,-.04).ro(PI/2-.32));
 if(k==='fox')h.add(egg(.27,.22,.2,lt,-.25,-.18,.3),egg(.27,.22,.2,lt,.25,-.18,.3),egg(.16,.13,.18,lt,0,-.13,.44),...[-1,1].flatMap(s=>[cone(.2,.5,c,s*.34,.52,0).ro(0,0,-s*.3),cone(.11,.32,lt,s*.33,.5,.09).ro(.1,0,-s*.3),cone(.095,.2,'#5a3320',s*.387,.68,0).ro(0,0,-s*.3)]));
 if(k==='squirrel')h.add(egg(.3,.26,.2,lt,-.2,-.16,.32),egg(.3,.26,.2,lt,.2,-.16,.32),ball(.15,c,-.38,.42,0),ball(.15,c,.38,.42,0),ball(.09,lt,-.38,.43,.09),ball(.09,lt,.38,.43,.09),egg(.05,.1,.26,ac,0,.45,.18).ro(.5),egg(.045,.09,.2,ac,-.16,.42,.2).ro(.5),egg(.045,.09,.2,ac,.16,.42,.2).ro(.5),egg(.06,.14,.05,c,0,.58,0));
 const mz=k==='penguin'?0:1,ez=k==='bear'?.44:.45;
 if(mz)h.add(egg(.075,.055,.05,k==='rabbit'?'#ff8fa3':'#4a2a1c',0,-.03,k==='rabbit'?.54:.6),egg(.12,.1,.05,'#b3323f',0,-.23,k==='rabbit'?.5:.53),egg(.08,.05,.05,'#ff8fa3',0,-.27,k==='rabbit'?.52:.555));
 h.add(egg(.09,.06,.03,'#ffa3a8',-.38,-.12,.38),egg(.09,.06,.03,'#ffa3a8',.38,-.12,.38));hd.add(bake(h));
 for(const s of[-1,1])eyes.add(egg(.068,.095,.04,'#2b1a16',s*.2,0,0),ball(.026,'#ffffff',s*.2+.02,.035,.035));bake(eyes);eyes.position.set(0,.07,ez+(k==='penguin'?.05:0)+(k==='squirrel'?.03:0));hd.add(eyes);hd.position.y=1.42;b.add(hd);
 const lim=(x,y,cc,rx,ry,rz)=>{const p=new T.Group();p.position.set(x,y,0);p.add(bake(grp(egg(rx,ry,rz,cc,0,-ry*.8,0),k==='rabbit'||k==='bear'?ball(rx*1.05,c,0,-ry*1.5,.02):null)));b.add(p);return p};
 const ak=k==='fox'?'#6b3d25':k==='bear'?ac:c,aL=lim(-.36,.9,ak,.12,.24,.12),aR=lim(.36,.9,ak,.12,.24,.12),lL=new T.Group(),lR=new T.Group(),fc=k==='penguin'?'#ffa51f':k==='fox'?'#6b3d25':c;
 for(const[p,s]of[[lL,-1],[lR,1]]){p.position.set(s*.2,.32,0);p.add(bake(grp(egg(.14,.2,.15,k==='penguin'?c:k==='rabbit'?ac:c,0,-.1,0),egg(.16,.1,.22,fc,0,-.22,.06))));b.add(p)}
 let tail=null;if(k==='fox'){tail=grp(egg(.17,.17,.42,c,0,0,-.38),egg(.13,.13,.17,lt,0,0,-.76));tail.position.set(0,.5,-.28);tail.rotation.x=.5}
 if(k==='squirrel'){tail=grp(egg(.2,.45,.2,c,0,.35,-.22),ball(.25,c,0,.82,-.3),egg(.09,.4,.09,lt,0,.4,-.42),ball(.13,c,0,.98,-.1));tail.position.set(0,.4,-.26)}
 if(tail){bake(tail);b.add(tail)}
 Object.assign(g,{kind:k,b,hd,eyes,aL,aR,lL,lR,tail,mode:'idle',ph:rnd(0,6),sq:0,yaw:0,ty:0,f:anim,face(a){g.ty=a},snapTo(a){g.ty=g.yaw=a}});if(o.s)g.scale.setScalar(o.s);folks.push(g);return g}
function anim(g,dt,t){const p=t+g.ph,m=g.air?'air':g.mode,{b,hd,aL,aR,lL,lR}=g;if(!g.spin){let d=g.ty-g.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));g.yaw+=d*Math.min(1,dt*10)}if(!g.free)g.rotation.y=g.yaw;
 let A=[0,.12],B=[0,-.12],L=0,R=0,y=0,hz=0,hx=0,bx=0;g.sq=Math.max(0,g.sq-dt*1.4);
 if(m==='idle'){A=[Math.sin(p*2)*.08,-.18];B=[-Math.sin(p*2)*.08,.18];hz=Math.sin(p*1.3)*.05}
 else if(m==='walk'||m==='run'){const w=m==='run'?13:9,s=Math.sin(p*w);L=s*.9;R=-s*.9;A=[-s*.9,-.15];B=[s*.9,.15];y=Math.abs(Math.cos(p*w))*.09;bx=m==='run'?.16:.05}
 else if(m==='air'){A=[-.4,-2.3];B=[-.4,2.3];L=.5;R=-.5}
 else if(m==='cheer'){const s=Math.abs(Math.sin(p*6));y=s*.5;A=[0,-2.6+s*.3];B=[0,2.6-s*.3];L=s*.3;R=-s*.3;hz=Math.sin(p*6)*.1}
 else if(m==='wave'){B=[-.2,2.5+Math.sin(p*9)*.35];A=[0,-.18];hz=.08}
 else if(m==='sit'){L=R=-1.45;A=[-1.1,-.1];B=[-1.1,.1]}
 else if(m==='swim'){const s=Math.sin(p*7);A=[-2.6+s*.4,-.2];B=[-2.6-s*.4,.2];L=s*.6;R=-s*.6;hx=-.5}
 else if(m==='hang'){A=[0,-2.95];B=[0,2.95];L=Math.sin(p*3)*.3;R=-L}
 else if(m==='pull'){A=[-1.3,-.1];B=[-1.3,.1];bx=-.25}
 else if(m==='sad'){hx=.35;A=[.1,-.05];B=[.1,.05]}
 const k=Math.min(1,dt*18),q=(o,x,z)=>{o.rotation.x=lerp(o.rotation.x,x,k);if(z!=null)o.rotation.z=lerp(o.rotation.z,z,k)};q(aL,...A);q(aR,...B);q(lL,L);q(lR,R);q(hd,hx,hz);q(b,bx);b.position.y=lerp(b.position.y,m==='sit'?-.22:y,k);
 const s=g.sq*Math.sin(g.sq*22),br=m==='idle'?Math.sin(p*2.4)*.012:0;b.scale.set(1+s,1-s+br,1+s);g.eyes.scale.y=(p%3.7)<.12||m==='cheer'&&(p%1.4)<.5?.15:1;if(g.tail)g.tail.rotation.z=Math.sin(p*(m==='idle'?2.5:8))*.22}
export function hero(x=0,y=0,z=0,o){const h=friend(opt.who,o);S.h=h;return add(h,x,y,z)}
export const pals=()=>shuf(KIND.filter(k=>k!==opt.who));

/* ── 풍경 ── */
export const TH={garden:{sky:['#4db8ff','#d8f5ff'],g:['#84dc55','#76cf47'],hill:['#6cc647','#9be36c'],soil:'#c98f52'},sea:{sky:['#33b3f5','#d6fbff'],g:['#ffe6ad','#fbdc9a'],hill:['#3fc3d8','#8be3e6'],water:'#25bcd4',soil:'#e8bd74'},forest:{sky:['#69c7e8','#fff0c2'],g:['#63bd5c','#57b051'],hill:['#3f9d5a','#6cc06a'],soil:'#a9713f'},star:{sky:['#3a3aa6','#ff9fc6'],g:['#b89cf5','#ab8def'],hill:['#7d6fe0','#a78cf0'],soil:'#7a5bbd'},deep:{sky:['#0f86c9','#0a4d94'],g:['#e8d39a','#dcc58a'],hill:['#1a78b8','#2a92c4'],soil:'#c9ae72'}};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;return x};
const tc={};
/* 판마다 하늘·빛·날씨·땅이 바뀐다 (지도는 언제나 맑은 날) */
export const md=()=>cur?round:0;
const SKY={star:[0,['#5a2f96','#ffb27a'],['#123a7a','#7ff0c8'],['#6a86e0','#f0e8ff'],['#14143f','#6a4ab8']],deep:[0,['#e08a5a','#6a3f8a'],['#14b0a4','#0a5a78'],['#8fd6f0','#3f86c8'],['#1a2a70','#0c1244']],x:[0,['#ff8f5a','#ffe3a0'],['#7fb4d8','#e4f4fa'],['#a4c8ea','#f6fbff'],['#1a1f66','#6a5ac8']]};
const LI=[['#ffffff',2.1,'#fff1d6',2.2],['#ffe6d6',1.9,'#ffb46a',2.7],['#e6f2ff',2.1,'#f4f8ff',1.7],['#f4f8ff',2.2,'#ffffff',1.9],['#a8b2ff',1.9,'#dfe4ff',1.7]];
export const gc=n=>md()===3&&n!=='star'&&n!=='deep'?['#ffffff','#e3eef9']:TH[n].g;
const TC=c=>md()===1?{'#4fb63e':'#e8792a','#63c94c':'#f7992f','#7ed95f':'#ffbd4a','#2f8f55':'#c9622a','#38a162':'#e07b30','#49b874':'#f29a3c'}[c]||c:md()===3?{'#4fb63e':'#cfe3f2','#63c94c':'#e4f0fa','#7ed95f':'#ffffff','#2f8f55':'#7fb0a0','#38a162':'#b9d9d4','#49b874':'#ffffff'}[c]||c:c;
export function rainbow(x,y,z,s=1){return grp(['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'].map((c,i)=>_t(9-i*.55,.29,c,0,0,0,null,Math.PI))).sc(s,s,s*.3).at(x,y,z)}
export function sky(n){const m=md(),q=(SKY[n]||SKY.x)[m]||TH[n].sky,l=LI[m];hemi.color.set(l[0]);hemi.intensity=l[1];sun.color.set(l[2]);sun.intensity=l[3];weather(n==='deep'?(m===4?'night':''):['','','rain','snow','night'][m]);scene.background=tc['s'+n+m]=tc['s'+n+m]||cv(8,256,g=>{const l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,q[0]);l.addColorStop(.62,q[1]);g.fillStyle=l;g.fillRect(0,0,8,256)});scene.fog=new T.Fog(q[1],n==='deep'?18:34,n==='deep'?60:95)}
function check(n){const k='g'+n+(gc(n)!==TH[n].g);return tc[k]=tc[k]||(()=>{const x=cv(128,128,g=>{const[a,b]=gc(n);g.fillStyle=a;g.fillRect(0,0,128,128);g.fillStyle=b;g.fillRect(0,0,64,64);g.fillRect(64,64,64,64)});x.wrapS=x.wrapT=T.RepeatWrapping;return x})()}
const gm={};
export function floor(n,r=70,y=0){const k=n+r+(gc(n)!==TH[n].g);gm[k]=gm[k]||(()=>{const x=check(n).clone();x.repeat.set(r/2,r/2);x.needsUpdate=true;return[new T.CircleGeometry(r,64).rotateX(-PI/2),new T.MeshLambertMaterial({map:x})]})();const m=new T.Mesh(...gm[k]);m.receiveShadow=true;return add(m,0,y,0)}
export function tree(k=0,s=1){const g=grp(cyl(.16,.22,.9,'#9a6236',0,.45,0));
 if(k===0)g.add(ball(.85,TC('#4fb63e'),0,1.55,0),ball(.6,TC('#63c94c'),-.5,1.25,.2),ball(.55,TC('#63c94c'),.5,1.35,.15),ball(.5,TC('#7ed95f'),.05,2.15,.1));
 if(k===1)g.add(cone(1,1.1,TC('#2f8f55'),0,1.2,0),cone(.8,1,TC('#38a162'),0,1.8,0),cone(.55,.9,TC('#49b874'),0,2.4,0));
 if(k===2)g.add(ball(.8,'#ff9ec2',0,1.6,0),ball(.55,'#ffb7d2',-.5,1.35,.2),ball(.55,'#ffc9de',.45,1.4,.2),ball(.42,'#ffd8e8',.05,2.15,.1));
 return g.sc(s)}
export function palm(s=1){const g=grp();for(let i=0;i<6;i++)g.add(cyl(.13,.17,.42,i%2?'#b98046':'#a9703a',.05*i*i*.35,.2+i*.38,0).ro(0,0,-.05*i));const x=.44,y=2.35;for(let i=0;i<7;i++){const a=i*PI*2/7;g.add(egg(.72,.07,.2,i%2?'#3fb45a':'#56c86a',x+Math.cos(a)*.6,y-.08,Math.sin(a)*.6).ro(0,-a,-.35))}g.add(ball(.15,'#7a4a2a',x+.16,y-.16,.12),ball(.15,'#7a4a2a',x-.14,y-.18,.14));return g.sc(s)}
export const flower=(c='#ff7fa8',s=1)=>{const g=grp(cyl(.03,.03,.4,'#3f9d46',0,.2,0),ball(.1,'#ffd21f',0,.45,.03));for(let i=0;i<5;i++){const a=i*1.2566;g.add(egg(.1,.1,.05,c,Math.cos(a)*.14,.45+Math.sin(a)*.14,0))}return g.sc(s)};
export const rock=(s=1,c='#a7b0c0')=>grp(egg(.7,.5,.6,c,0,.3,0),egg(.4,.32,.4,c,.5,.18,.2)).sc(s);
export const bush=(s=1,c='#55bb48')=>grp(ball(.5,c,0,.35,0),ball(.4,c,-.45,.25,.05),ball(.4,c,.45,.27,.05)).sc(s);
export const cloud=(s=1,c='#ffffff')=>grp(ball(.6,c,0,0,0),ball(.45,c,-.6,-.1,0),ball(.48,c,.62,-.08,0),ball(.4,c,.25,.3,0),egg(1.05,.28,.45,c,0,-.25,0)).sc(s);
export const crystal=(c='#7fe0ff',s=1)=>grp(cyl(0,.26,1.1,c,0,.75,0),cyl(.26,.12,.3,c,0,.05,0),cyl(0,.15,.6,'#ffd0f0',.32,.35,.1).ro(0,0,-.3)).sc(s);
export const coral=(c='#ff6f91',s=1)=>grp(egg(.13,.6,.13,c,0,.5,0),egg(.1,.4,.1,c,-.28,.5,0).ro(0,0,.5),egg(.1,.35,.1,c,.28,.65,0).ro(0,0,-.5),ball(.13,c,-.45,.8,0),ball(.12,c,.45,.92,0)).sc(s);
export function island(n,r=4,x=0,y=0,z=0){const c=TH[n];return grp(cyl(r,r*.96,.5,c.g[0],x,y-.25,z),cyl(r*.95,r*.45,r*.7,c.soil,x,y-.5-r*.35,z),cyl(r*1.0,r*1.0,.12,c.hill[1],x,y-.02,z))}
/* 풍경 한 벌: 가운데 cx·앞뒤 cz 만큼 비워 두고 둘레를 꾸민다 */
export function land(n,{cx=6,cz=4,far=26,front=3,dens=1,len=0,fl=true,x0=0}={}){sky(n);const c=TH[n],g=new T.Group();
 if(fl){if(n==='sea'){const w=mesh(new T.CircleGeometry(90,48).rotateX(-PI/2),c.water,0,-.32,0);w.castShadow=false;w.userData.own=1;add(w);const R=Math.max(cx,cz)+7+len/2;add(cyl(R,R+1.6,.6,gc(n)[0],0,-.3,0)).position.x=x0+len/2;add(disc(R+2.3,'#bff3f2',x0+len/2,-.3,0))}else floor(n)}
 const L=x0-14-cx,Rr=x0+len+14+cx;
 if(n!=='star')for(let x=L-14;x<Rr+14;x+=rnd(7,11))g.add(egg(rnd(5,8),rnd(3,6.5),4,md()===3&&n!=='deep'&&n!=='star'?['#dfeaf6','#f4f9ff'][ri(0,1)]:c.hill[ri(0,1)],x,-.6,-far-rnd(2,9)));
 for(let i=0;i<(8+len/6)*dens;i++){const cl=cloud(rnd(1.2,2.6),n==='star'?'#ffd9ec':'#ffffff');cl.position.set(rnd(L-10,Rr+10),rnd(9,17),-far-rnd(-6,14));if(n!=='deep')g.add(cl)}
 if(md()===2&&n!=='deep')g.add(rainbow(x0+len/2+3,-1,-far-4,1.5));if(md()===4&&n!=='deep')for(let i=0;i<10+len*.4;i++){const x=rnd(L,Rr),z=-cz-rnd(1.5,5);g.add(cyl(.05,.06,1.9,'#5a4a80',x,.95,z));add(ball(.3,pick(['#ffd21f','#ff8f5a','#ff9fe0','#8fe8ff']),x,2.05,z,{em:'#ffb84a',ei:.55}))}
 const spot=(m,q)=>{for(let k=0;k<20;k++){const x=rnd(L,Rr),z=rnd(-far+6,front);if(z>-cz-q&&x>x0-cx-q&&x<x0+len+cx+q)continue;if(n==='sea'&&fl){const R=Math.max(cx,cz)+6+len/2;if(Math.hypot(x-x0-len/2,z)>R)continue}m.position.set(x,0,z);m.rotation.y=rnd(-.5,.5);g.add(m);return}};
 const N=(16+len*.7)*dens;
 for(let i=0;i<N;i++){if(n==='garden')spot(tree(pick([0,0,2]),rnd(.9,1.5)),1);if(n==='forest')spot(tree(pick([1,1,0]),rnd(1.1,1.9)),1);if(n==='sea')spot(palm(rnd(1,1.5)),1);if(n==='star')spot(pick([()=>crystal(pick(['#7fe0ff','#ffd21f','#ff9fe0']),rnd(.8,1.5)),()=>tree(2,rnd(.8,1.2))])(),1);if(n==='deep')spot(coral(pick(['#ff6f91','#ffb03f','#c07cff','#ff8f5a']),rnd(.8,1.7)),.4)}
 for(let i=0;i<N*1.6;i++){if(n==='garden'||n==='forest')spot(pick([()=>flower(pick(['#ff7fa8','#ffffff','#ffb03f','#b48cff']),rnd(.9,1.3)),()=>bush(rnd(.6,1))])(),.2);if(n==='sea'||n==='deep')spot(rock(rnd(.3,.7),n==='sea'?'#d9b98a':'#5f86a8'),.2);if(n==='star')spot(flower(pick(['#fff3a0','#8fe8ff','#ffb0dc']),rnd(.9,1.3)),.2)}
 if(n==='star')for(let i=0;i<34;i++)g.add(ball(rnd(.06,.16),'#fffbe0',rnd(L-16,Rr+16),rnd(7,24),-far-10));
 world.add(bake(g));return g}

/* ── 소품 ── */
export function wheel(r=.32,w=.2,c='#3a3350'){const g=grp(cyl(r,r,w,c),cyl(r*.55,r*.55,w+.03,'#ffd21f'),cyl(r*.2,r*.2,w+.06,'#ffffff'));g.children.forEach(m=>m.rotation.z=PI/2);const q=bake(g);return q}
export function kart(c='#ff4f4f',who){const g=new T.Group(),b=grp(box(1.15,.34,1.9,c,0,.36,0,.15),box(.9,.3,.5,c,0,.5,.85,.14),box(1.3,.16,.3,'#ffffff',0,.3,1.08,.07),box(.95,.5,.22,c,0,.7,-.72,.1),box(1.35,.1,.36,'#ffffff',0,1.02,-.86,.04),cyl(.05,.05,.4,'#ffffff',-.45,.8,-.86),cyl(.05,.05,.4,'#ffffff',.45,.8,-.86),ball(.1,'#fff6b0',-.32,.5,1.08),ball(.1,'#fff6b0',.32,.5,1.08),cyl(.1,.13,.3,'#8a8fa8',-.3,.35,-1).ro(PI/2),cyl(.1,.13,.3,'#8a8fa8',.3,.35,-1).ro(PI/2),tor(.18,.04,'#3a3350',0,.82,.38).ro(-.5));g.add(bake(b));
 g.w=[[-.65,.62],[.65,.62],[-.65,-.62],[.65,-.62]].map(([x,z])=>{const w=wheel(.32,.26);w.position.set(x,.32,z);g.add(w);return w});if(who){const f=friend(who,{s:.78});f.mode='sit';f.busy=1;f.free=1;f.position.set(0,.42,-.18);g.add(f);g.who=f}
 g.spin=v=>g.w.forEach(w=>w.rotation.x+=v);return g}
/* 기차: 원점은 바닥 가운데, 앞은 +x */
export function loco(c='#2a6fd6'){const g=new T.Group();g.add(bake(grp(box(2.3,.3,1.1,'#3a3350',0,.42,0,.1),box(.95,1.25,1.1,c,-.6,1.15,0,.16),box(1.15,.18,1.25,'#ffd21f',-.6,1.85,0,.08),cyl(.46,.46,1.3,c,.5,1,0).ro(0,0,PI/2),cyl(.5,.5,.14,'#ffd21f',.2,1,0).ro(0,0,PI/2),cyl(.4,.4,.1,'#ffffff',1.17,1,0).ro(0,0,PI/2),ball(.09,'#2b1a16',1.22,1.08,-.14),ball(.09,'#2b1a16',1.22,1.08,.14),ball(.07,'#ff9aa8',1.2,.9,-.24),ball(.07,'#ff9aa8',1.2,.9,.24),cyl(.15,.12,.45,'#3a3350',.75,1.6,0),cyl(.22,.15,.16,'#ffd21f',.75,1.86,0),ball(.16,'#ffd21f',.25,1.5,0),box(.55,.45,1.14,'#d6f3ff',-.6,1.35,0,.08),box(.25,.3,1.05,'#ff4f4f',1.15,.38,0,.1))));
 g.w=[];for(const x of[-.75,0,.75])for(const z of[-.55,.55]){const w=wheel(x<0?.36:.3,.14);w.rotation.y=PI/2;const q=grp(w);q.position.set(x,.34,z);g.add(q);g.w.push(w)}g.spin=v=>g.w.forEach(w=>w.rotation.x+=v);return g}
export function wagon(c='#ff9a2e'){const g=new T.Group();g.add(bake(grp(box(2,.24,1.1,'#3a3350',0,.4,0,.08),box(1.95,.62,.14,c,0,.82,.5,.06),box(1.95,.62,.14,c,0,.82,-.5,.06),box(.14,.62,1,c,-.92,.82,0,.06),box(.14,.62,1,c,.92,.82,0,.06),box(2.05,.12,.2,'#ffffff',0,1.14,.5,.05),box(2.05,.12,.2,'#ffffff',0,1.14,-.5,.05),cyl(.07,.07,.5,'#3a3350',1.2,.4,0).ro(0,0,PI/2))));g.w=[];for(const x of[-.6,.6])for(const z of[-.55,.55]){const w=wheel(.3,.14);w.rotation.y=PI/2;const q=grp(w);q.position.set(x,.32,z);g.add(q);g.w.push(w)}g.spin=v=>g.w.forEach(w=>w.rotation.x+=v);return g}
export function rails(L,x=0,z=0){const g=grp();for(let i=-L/2;i<L/2;i+=.7)g.add(box(.28,.1,1.7,'#a9703a',i,.05,0,.04));g.add(box(L,.1,.1,'#8a8fa8',0,.14,.5,.03),box(L,.1,.1,'#8a8fa8',0,.14,-.5,.03));return bake(g).at(x,0,z)}
export function chick(){const g=new T.Group();g.add(bake(grp(egg(.34,.32,.34,'#ffd93b',0,.36,0),ball(.27,'#ffe260',0,.78,.05),cone(.09,.18,'#ff8f1f',0,.76,.36).ro(PI/2),ball(.045,'#2b1a16',-.12,.84,.27),ball(.045,'#2b1a16',.12,.84,.27),egg(.08,.18,.2,'#ffc51f',-.33,.4,0),egg(.08,.18,.2,'#ffc51f',.33,.4,0),egg(.09,.04,.13,'#ff8f1f',-.12,.05,.06),egg(.09,.04,.13,'#ff8f1f',.12,.05,.06),egg(.04,.09,.04,'#ffc51f',0,1.06,.03))));return g}
export function hen(){const g=new T.Group();g.add(bake(grp(egg(.6,.55,.7,'#ffffff',0,.68,0),egg(.36,.42,.34,'#ffffff',0,1.3,.4),cone(.12,.25,'#ff9a1f',0,1.28,.8).ro(PI/2),ball(.1,'#e8392f',0,1.72,.36),ball(.12,'#e8392f',0,1.74,.5),ball(.09,'#e8392f',0,1.7,.63),egg(.08,.13,.06,'#e8392f',0,1.08,.72),ball(.055,'#2b1a16',-.15,1.4,.7),ball(.055,'#2b1a16',.15,1.4,.7),egg(.14,.32,.42,'#f1ecff',-.58,.75,-.05),egg(.14,.32,.42,'#f1ecff',.58,.75,-.05),egg(.3,.36,.2,'#ffffff',0,1.05,-.6).ro(-.5),egg(.12,.05,.18,'#ff9a1f',-.22,.06,.08),egg(.12,.05,.18,'#ff9a1f',.22,.06,.08))));return g}
export function leaves(c='#3fae4c'){const g=grp();for(let i=0;i<5;i++){const a=(i-2)*.38;g.add(egg(.07,.36,.05,i%2?'#59c765':c,Math.sin(a)*.24,.3*Math.cos(a),(i%2)*.08-.04).ro(0,0,-a))}return g}
export const VEG={당근:()=>grp(cone(.3,1.1,'#ff8a1f',0,-.5,0).ro(PI),ball(.29,'#ff8a1f',0,.02,0).sc(.29,.14,.29),box(.2,.03,.05,'#e06f0c',.14,-.3,.2,.01),box(.2,.03,.05,'#e06f0c',-.1,-.55,.15,.01),leaves()),무:()=>grp(egg(.34,.55,.34,'#ffffff',0,-.42,0),egg(.3,.2,.3,'#a8e07a',0,-.05,0),cone(.12,.4,'#ffffff',0,-1,0).ro(PI),leaves()),비트:()=>grp(ball(.4,'#c2306f',0,-.35,0),cone(.1,.4,'#c2306f',0,-.82,0).ro(PI),leaves('#8a3a5a')),고구마:()=>grp(egg(.3,.5,.28,'#b5476f',0,-.42,0),egg(.2,.33,.2,'#c25a80',.24,-.62,0).ro(0,0,.6),leaves()),감자:()=>grp(egg(.36,.32,.32,'#d9ab63',-.12,-.35,0),egg(.26,.24,.24,'#e5bd7a',.28,-.55,.05),leaves())};
export const apple=(s=1)=>grp(egg(.42,.38,.42,'#ff4b4b',0,.4,0),cyl(.03,.03,.22,'#7a4a2a',0,.85,0),egg(.14,.05,.08,'#59c765',.14,.88,0).ro(0,0,.4)).sc(s);
export const balloonM=(c='#ff5b7f',s=1)=>grp(egg(.5,.6,.5,c,0,1.6,0),cone(.1,.14,c,0,.98,0),cyl(.015,.015,.95,'#ffffff',0,.45,0)).sc(s);
export const carM=(c='#ff4f4f',s=1)=>grp(box(1.8,.5,.95,c,0,.5,0,.18),box(1,.5,.85,'#d6f3ff',-.08,.92,0,.18),box(.95,.12,.88,c,-.08,1.17,0,.05),...[[-.55,.45],[.55,.45],[-.55,-.45],[.55,-.45]].map(([x,z])=>cyl(.26,.26,.2,'#3a3350',x,.27,z).ro(PI/2)),ball(.1,'#fff6b0',.9,.55,.25)).sc(s);
export function fish(c='#ff9a2e'){const g=new T.Group();g.add(bake(grp(egg(.5,.34,.2,c,0,0,0),cone(.28,.4,c,-.6,0,0).ro(0,0,-PI/2).sc(1,1,.35),ball(.07,'#2b1a16',.28,.08,.17),egg(.07,.3,.21,'#ffffff',.05,0,0),egg(.18,.12,.04,'#ffffff',-.02,.34,0))));return g}
export function jelly(c='#ff9fe0'){const g=grp(egg(.55,.5,.55,c,0,0,0,{op:.8}),ball(.06,'#3a2050',-.17,.0,.5),ball(.06,'#3a2050',.17,.0,.5));g.l=[];for(let i=0;i<5;i++){const m=egg(.06,.4,.06,c,(i-2)*.2,-.55,0,{op:.75});g.add(m);g.l.push(m)}return g}
export function gate(txt){return grp(cyl(.16,.2,3,'#ffffff',-1.6,1.5,0),cyl(.16,.2,3,'#ffffff',1.6,1.5,0),box(3.8,.8,.3,'#ff4f4f',0,3.1,0,.14),ball(.22,'#ffd21f',-1.6,3.7,0),ball(.22,'#ffd21f',1.6,3.7,0))}
export function flag(c='#ff4f4f'){return grp(cyl(.07,.07,2.6,'#ffffff',0,1.3,0),ball(.14,'#ffd21f',0,2.66,0),box(1,.62,.08,c,.52,2.2,0,.04),cyl(.4,.45,.2,'#8a8fa8',0,.1,0))}
export function bubble(r=1.25){return ball(r,'#c8f4ff',0,1,0,{op:.38})}
