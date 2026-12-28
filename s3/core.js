// 시즌 3 공통 엔진: 3D 화면, 카메라, 움직임, 5판 진행, 도움 손
import * as T from './three.min.js';
import {sfx,say,music,store,opt} from './sound.js';
export {T,sfx,say,store,opt};
export const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[ri(0,a.length-1)];
export const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
export const col=(i,n,gap)=>(i-(n-1)/2)*gap;           // n개를 가운데 맞춰 늘어놓을 때 i번째 x
export const jo=(w,a,b)=>w+((w.charCodeAt(w.length-1)-0xac00)%28?a:b); // 이/가, 을/를

/* ── 화면 ── */
export let S={},t=0,W=1,H=1,PT=false,lock=true,cur=null,round=0;
export const GAMES=[];
export function game(age,id,title,desc,ask,win,o){GAMES.push(Object.assign(o,{age,id,title,desc,ask,win,n:GAMES.length}))}
export let ren,scene,camera,world,sun,hemi;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const V={x:0,y:1,z:0,w:10,h:7,p:.4,yaw:0,top:70,bot:90,s:5};
let snap=true,quality=0;
export function view(o){Object.assign(V,{yaw:0,s:5},o);snap=true}
function camUpd(dt){
 const f=35*Math.PI/360,use=Math.max(120,H-V.top-V.bot),k=H/use;
 const d=Math.max(V.h/2/Math.tan(f)*k,V.w/2/(Math.tan(f)*W/H));
 const px=V.x+Math.sin(V.yaw)*Math.cos(V.p)*d,py=V.y+Math.sin(V.p)*d,pz=V.z+Math.cos(V.yaw)*Math.cos(V.p)*d,q=snap?1:1-Math.exp(-V.s*dt),c=camera.position;
 c.set(lerp(c.x,px,q),lerp(c.y,py,q),lerp(c.z,pz,q));look.set(lerp(look.x,V.x,q),lerp(look.y,V.y,q),lerp(look.z,V.z,q));snap=false;
 if(shake>0&&!calm){shake-=dt;c.x+=Math.sin(t*70)*.08;c.y+=Math.cos(t*60)*.06}
 camera.lookAt(look);sun.position.set(look.x+7,look.y+16,look.z+9);sun.target.position.copy(look);sun.target.updateMatrixWorld()}
const look=new T.Vector3();export const camJump=d=>{look.z+=d};let shake=0;export const quake=(s=.3)=>shake=s;
export function initGL(canvas){
 let err;for(const o of[{antialias:true,powerPreference:'high-performance'},{antialias:true},{antialias:false,powerPreference:'low-power'},{antialias:false,precision:'mediump',stencil:false}])try{const c=canvas.cloneNode();canvas.replaceWith(c);canvas=c;ren=new T.WebGLRenderer({canvas,...o});err=null;break}catch(e){err=e}
 if(err){err.gl=1;throw err}
 ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;scene=new T.Scene();camera=new T.PerspectiveCamera(35,1,.5,170);
 hemi=new T.HemisphereLight('#ffffff','#c9b8e8',2.1);scene.add(hemi);sun=new T.DirectionalLight('#fff1d6',2.2);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
 const c=sun.shadow.camera;c.left=c.bottom=-13;c.right=c.top=13;c.near=1;c.far=50;sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=3;scene.add(sun,sun.target);
 world=new T.Group();scene.add(world);initParts();size()}
export function size(){const c=ren.domElement;W=c.clientWidth||1;H=c.clientHeight||1;PT=H>W;ren.setPixelRatio(Math.min(devicePixelRatio||1,[1.75,1.25,1][quality]));ren.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix();camera.setViewOffset(W,H,0,(V.bot-V.top)/2,W,H);snap=true}
export function bars(top,bot){V.top=top;V.bot=bot;size()}

/* ── 재질과 도형: 장난감처럼 부드러운 테두리 빛 ── */
function rim(m,k=.3){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','float rm=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);outgoingLight+=(diffuseColor.rgb*.6+.4)*rm*'+k.toFixed(2)+';\n#include <opaque_fragment>')};return m}
const mats={},geos={};
const bakeM=rim(new T.MeshLambertMaterial({vertexColors:true}));
export function mat(c,o){o=o||{};const k=c+JSON.stringify(o);return mats[k]||(mats[k]=o.flat?new T.MeshBasicMaterial({color:c,transparent:o.op<1,opacity:o.op??1,side:T.DoubleSide,depthWrite:!(o.op<1)}):rim(new T.MeshLambertMaterial({color:c,transparent:o.op<1,opacity:o.op??1,emissive:o.em||'#000000',emissiveIntensity:o.ei??1})))}
const geo=(k,f)=>geos[k]||(geos[k]=f());
export function mesh(g,c,x=0,y=0,z=0,o){const m=new T.Mesh(g,typeof c==='string'?mat(c,o):c);m.position.set(x,y,z);m.castShadow=!(o&&o.op<1);m.receiveShadow=true;m.userData.c=c;if(o&&(o.op<1||o.em||o.flat))m.userData.live=1;return m}
export const ball=(r,c,x,y,z,o)=>mesh(geo('s'+(r>.25?1:0),()=>r>.25?new T.SphereGeometry(1,28,20):new T.SphereGeometry(1,14,10)),c,x,y,z,o).sc(r,r,r);
export const egg=(a,b,d,c,x,y,z,o)=>ball(Math.max(a,b,d),c,x,y,z,o).sc(a,b,d);
export const cyl=(a,b,h,c,x,y,z,o)=>mesh(geo('c'+a+','+b+','+h,()=>new T.CylinderGeometry(a,b,h,24)),c,x,y,z,o);
export const cone=(r,h,c,x,y,z,o)=>mesh(geo('n'+r+','+h,()=>new T.ConeGeometry(r,h,20)),c,x,y,z,o);
export const tor=(r,q,c,x,y,z,o,a=6.2832)=>mesh(geo('t'+r+','+q+','+a,()=>new T.TorusGeometry(r,q,12,36,a)),c,x,y,z,o);
export const disc=(r,c,x,y,z,o)=>{const m=mesh(geo('d'+r,()=>new T.CircleGeometry(r,40).rotateX(-Math.PI/2)),c,x,y,z,o);m.castShadow=false;return m};
function extr(s,d,b,seg=3){const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:seg,curveSegments:8});g.translate(0,0,-(d-2*b)/2);return g}
export const box=(w,h,d,c,x,y,z,r=.12,o)=>{r=Math.min(r,w/2.05,h/2.05,d/2.05);return mesh(geo('b'+[w,h,d,r],()=>{const a=w/2-r,b=h/2-r,q=Math.min(r,a,b),s=new T.Shape();s.moveTo(-a+q,-b);s.lineTo(a-q,-b);s.quadraticCurveTo(a,-b,a,-b+q);s.lineTo(a,b-q);s.quadraticCurveTo(a,b,a-q,b);s.lineTo(-a+q,b);s.quadraticCurveTo(-a,b,-a,b-q);s.lineTo(-a,-b+q);s.quadraticCurveTo(-a,-b,-a+q,-b);return extr(s,d,r)}),c,x,y,z,o)};
export const starG=()=>geo('star',()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.27:.5;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return extr(s,.34,.11,4)});
export const heartG=()=>geo('heart',()=>{const s=new T.Shape();s.moveTo(0,-.45);s.bezierCurveTo(-.75,.1,-.45,.6,0,.25);s.bezierCurveTo(.45,.6,.75,.1,0,-.45);return extr(s,.3,.1,4)});
export const star=(k=1,c='#ffd21f',x,y,z)=>mesh(starG(),c,x,y,z,{em:c,ei:.28}).sc(k,k,k);
export const heart=(k=1,c='#ff5b7f',x,y,z)=>mesh(heartG(),c,x,y,z).sc(k,k,k);
T.Object3D.prototype.sc=function(a,b,c){this.scale.set(a,b??a,c??a);return this};
T.Object3D.prototype.ro=function(a=0,b=0,c=0){this.rotation.set(a,b,c);return this};
T.Object3D.prototype.at=function(a,b,c){this.position.set(a,b,c);return this};
export const grp=(...a)=>{const g=new T.Group();a.flat().forEach(m=>m&&g.add(m));return g};
export const add=(o,x,y,z)=>{if(x!=null)o.position.set(x,y,z);world.add(o);return o};
// 움직이지 않는 조각들을 하나로 합쳐 느린 태블릿에서도 가볍게 그린다
export function bake(g){g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),L=[],live=[];
 g.traverse(m=>{if(m===g)return;if(m.isMesh&&!m.userData.live&&!m.material.map)L.push(m)});let n=0,q=0;for(const m of L){n+=m.geometry.attributes.position.count;q+=m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count}
 const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),I=new Uint32Array(q),v=new T.Vector3(),mx=new T.Matrix4(),c=new T.Color();let o=0,j=0;
 for(const m of L){mx.multiplyMatrices(inv,m.matrixWorld);const e=new T.Matrix4().copy(mx).invert().transpose(),p=m.geometry.attributes.position,k=m.geometry.attributes.normal,x=m.geometry.index,flip=mx.determinant()<0;c.copy(m.material.color);const vc=m.geometry.attributes.color;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mx).toArray(P,(o+i)*3);v.fromBufferAttribute(k,i).transformDirection(e).toArray(N,(o+i)*3);vc?(C[(o+i)*3]=vc.getX(i),C[(o+i)*3+1]=vc.getY(i),C[(o+i)*3+2]=vc.getZ(i)):c.toArray(C,(o+i)*3)}
  const w=x?x.count:p.count;for(let i=0;i<w;i+=3){const a=x?x.getX(i):i,b=x?x.getX(i+1):i+1,d=x?x.getX(i+2):i+2;I[j++]=o+a;I[j++]=o+(flip?d:b);I[j++]=o+(flip?b:d)}o+=p.count}
 for(const m of L)m.parent.remove(m);const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setAttribute('color',new T.BufferAttribute(C,3));G.setIndex(new T.BufferAttribute(I,1));
 const m=new T.Mesh(G,bakeM);m.castShadow=m.receiveShadow=true;m.userData.own=1;g.add(m);return g}
/* 글자판 */
function textTex(s,{fg='#ffffff',bg,ol='#3b2a63',w=256,h=256,z=170}={}){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.beginPath();g.roundRect(6,6,w-12,h-12,Math.min(w,h)*.3);g.fill();g.lineWidth=10;g.strokeStyle='#ffffff';g.stroke()}
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';do{g.font=`${z}px Jua,"Noto Sans KR",sans-serif`;z-=6}while(g.measureText(s).width>w-36&&z>20);if(ol){g.strokeStyle=ol;g.lineWidth=z*.22;g.strokeText(s,w/2,h/2+z*.04)}g.fillStyle=fg;g.fillText(s,w/2,h/2+z*.04);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;return x}
export function sign(s,size=1,o={}){const a=(o.w||256)/(o.h||256),m=new T.Sprite(new T.SpriteMaterial({map:textTex(s,o),transparent:true,depthTest:o.dt??true}));m.scale.set(size*a,size,1);m.userData.own=1;return m}
export function decal(s,size=1,o={}){const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:textTex(s,o),transparent:true,depthWrite:false}));m.userData.own=1;m.userData.live=1;return m}
const faces={};export function face(k,size=1){faces[k]=faces[k]||(()=>{const x=new T.TextureLoader().load(k+'.webp');x.colorSpace=T.SRGBColorSpace;return x})();return new T.Mesh(geo('face',()=>new T.CircleGeometry(.5,32)),mats['f'+k]||(mats['f'+k]=new T.MeshBasicMaterial({map:faces[k]}))).sc(size)}
function free(o){o.traverse(m=>{if(m.userData.own){m.geometry&&!m.isSprite&&m.geometry.dispose();if(m.material!==bakeM){m.material.map&&m.material.map.dispose();m.material.dispose()}}})}

/* ── 반짝이 ── */
const NW=150,WA=[];let wm,WK='',fw=0;
/* 판마다 달라지는 날씨: rain, snow, night */
export function weather(k){WK=k;fw=1;if(!wm)return;wm.visible=!!k;wm.material.color.set(k==='rain'?'#cfeaff':k==='night'?'#fff3a0':'#ffffff')}
function skyUpd(dt){if(!WK)return;const s=WK==='rain'?[.016,.26,.016]:WK==='snow'?[.075,.075,.075]:[.05,.05,.05],v=WK==='rain'?15:WK==='snow'?1.7:-.25;for(let i=0;i<NW;i++){const p=WA[i];p[1]-=v*p[3]*dt;if(p[1]<-4)p[1]+=16;if(p[1]>12)p[1]-=16;const tw=WK==='night'?.4+.6*Math.abs(Math.sin(t*1.7*p[3]+i)):1;cm.compose(cv3.set(look.x+p[0]+(WK==='rain'?0:Math.sin(t*p[3]+i)*.7),look.y+p[1],look.z+p[2]),cq,cs.set(s[0]*tw,s[1]*tw,s[2]*tw));wm.setMatrixAt(i,cm)}wm.instanceMatrix.needsUpdate=true;
 if(WK==='night'&&(fw-=dt)<0&&cur){fw=rnd(1.1,2.2);const x=look.x+rnd(-7,7),y=look.y+rnd(3.5,6),c=pick(FX);for(let i=0;i<20;i++){const a=i*.314;puff(x,y,look.z-11,{vx:Math.cos(a)*3.6,vy:Math.sin(a)*3.6+1,vz:0,g:3,c:i%2?c:'#ffffff',s:.15,l:1.1})}}}
const NP=170,PA=[];let pm,cm=new T.Matrix4(),cq=new T.Quaternion(),cv3=new T.Vector3(),cs=new T.Vector3(),ce=new T.Euler();
function initParts(){wm=new T.InstancedMesh(new T.SphereGeometry(1,6,5),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.85}),NW);wm.frustumCulled=false;wm.visible=false;scene.add(wm);for(let i=0;i<NW;i++)WA.push([rnd(-12,12),rnd(-3,12),rnd(-14,7),rnd(.7,1.3)]);pm=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:'#ffffff'}),NP);pm.frustumCulled=false;const c=new T.Color('#fff');for(let i=0;i<NP;i++){PA.push({l:0});pm.setMatrixAt(i,cm.makeScale(0,0,0));pm.setColorAt(i,c)}scene.add(pm)}
let pi=0;const pc=new T.Color();
export function puff(x,y,z,o={}){const p=PA[pi];Object.assign(p,{x,y,z,vx:0,vy:0,vz:0,g:9,l:.7,s:.12},o);p.m=p.l;pm.setColorAt(pi,pc.set(o.c||'#ffffff'));pm.instanceColor.needsUpdate=true;pi=(pi+1)%NP}
export const FX=['#ffd21f','#ff5b7f','#3fb8ff','#6fdc5a','#ff9a2e','#b07cff'];
export function boom(x,y,z,n=18,cs=FX,v=5){if(x.isObject3D){const p=x.getWorldPosition(new T.Vector3());if(Array.isArray(n)||typeof n==='string'){v=typeof cs==='number'?cs:5;cs=n}else cs=FX;n=z??18;z=p.z;y=p.y+(y||0);x=p.x}for(let i=0;i<n;i++){const a=rnd(0,6.28),e=rnd(-.2,1.4),q=rnd(.5,1)*v;puff(x,y,z,{vx:Math.cos(a)*Math.cos(e)*q,vy:Math.sin(e)*q+1,vz:Math.sin(a)*Math.cos(e)*q,c:pick([].concat(cs)),s:rnd(.08,.17),l:rnd(.5,.95)})}}
function partUpd(dt){for(let i=0;i<NP;i++){const p=PA[i];if(p.l<=0&&!p.on)continue;p.l-=dt;p.on=p.l>0;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const s=p.on?p.s*Math.min(1,p.l/p.m*2):0;cm.compose(cv3.set(p.x,p.y,p.z),cq,cs.set(s,s,s));pm.setMatrixAt(i,cm)}pm.instanceMatrix.needsUpdate=true}

/* ── 시간에 따른 움직임 ── */
let tws=[],tms=[];export const folks=[];
export const ez={io:p=>p*p*(3-2*p),out:p=>1-(1-p)**3,in:p=>p*p,back:p=>1+2.7*(p-1)**3+1.7*(p-1)**2,lin:p=>p,bounce:p=>{const n=7.56,d=2.75;return p<1/d?n*p*p:p<2/d?n*(p-=1.5/d)*p+.75:p<2.5/d?n*(p-=2.25/d)*p+.9375:n*(p-=2.625/d)*p+.984}};
export function tw(o,to,d=.4,cb,e=ez.io){const k={o,to,fr:{},d,cb,e,a:0};for(const p in to)k.fr[p]=o[p];tws=tws.filter(q=>q.o!==o||!Object.keys(q.to).some(p=>p in to)||(q.dead=1,false));tws.push(k);return k}
export const go=(o,x,y,z,d=.4,cb,e)=>tw(o.position,{x,y,z},d,cb,e);
export const zoom=(o,s,d=.3,cb,e=ez.back)=>tw(o.scale,{x:s,y:s,z:s},d,cb,e);
export const after=(d,f)=>{const k={d,f};tms.push(k);return k};
export function hop(o,x,y,z,h=1.4,d=.5,cb){const p=o.position,a=[p.x,p.y,p.z],k={v:0};if(o.f&&(Math.abs(x-p.x)+Math.abs(z-p.z)>.1))o.face(Math.atan2(x-p.x,z-p.z));if(o.f)o.air=1;tws=tws.filter(q=>q.o!==p);S.hops=S.hops||new Map();S.hops.set(o,k);
 tw(k,{v:1},d,()=>{o.position.set(x,y,z);if(o.f){o.air=0;o.sq=.25}S.hops&&S.hops.delete(o);cb&&cb()},ez.lin);k.f=()=>p.set(lerp(a[0],x,k.v),lerp(a[1],y,k.v)+4*h*k.v*(1-k.v),lerp(a[2],z,k.v))}
function timeUpd(dt){for(const k of tws.slice()){if(k.dead)continue;k.a+=dt;const p=Math.min(1,k.a/k.d),e=k.e(p);for(const n in k.to)k.o[n]=lerp(k.fr[n],k.to[n],p===1?1:e);if(p===1){k.dead=1;k.cb&&k.cb()}}tws=tws.filter(k=>!k.dead);
 if(S.hops)for(const k of S.hops.values())k.f();for(const k of tms.slice()){k.d-=dt;if(k.d<=0&&!k.x){k.x=1;k.f()}}tms=tms.filter(k=>!k.x)}

/* ── 화면 좌표와 손가락 ── */
const pv=new T.Vector3(),rc=new T.Raycaster(),pl=new T.Plane(),nd=new T.Vector2();
export function scr(v){pv.copy(v.isObject3D?v.getWorldPosition(pv):v.isVector3?v:pv.set(...v)).project(camera);return[(pv.x+1)*W/2,(1-pv.y)*H/2]}
const up=(o,h)=>{const p=o.getWorldPosition(new T.Vector3());p.y+=h;return p};
export function near(L,x,y,h=.6,r=Math.max(70,Math.min(W,H)*.15)){let k=null;for(const q of L){const o=q.o||q;if(q.off)continue;const[a,b]=scr(up(o,h)),d=Math.hypot(a-x,b-y);if(d<r){r=d;k=q}}return k}
function ray(x,y,n,c){nd.set(x/W*2-1,1-y/H*2);rc.setFromCamera(nd,camera);pl.normal.copy(n);pl.constant=-c;return rc.ray.intersectPlane(pl,new T.Vector3())}
const UP=new T.Vector3(0,1,0),FW=new T.Vector3(0,0,1);
export const onY=(x,y,h=0)=>ray(x,y,UP,h),onZ=(x,y,z=0)=>ray(x,y,FW,z);
export const P={on:false,x:0,y:0};
export function pDown(x,y){if(!cur||lock)return;idle=0;const it=S.items&&near(S.items.filter(q=>!q.touch),x,y,0,70);if(it){take(it);return}P.on=true;P.x=P.sx=x;P.y=P.sy=y;cur.tap&&cur.tap(x,y)}
export function pMove(x,y){P.x=x;P.y=y;if(!cur||lock||!P.on)return;idle=0;cur.move&&cur.move(x,y)}
export const MOOD=['맑은 날','노을 지는 날','비 오고 무지개 뜬 날','눈 오는 날','밤하늘 축제'];
/* ── 변신 방울: 누르거나 닿으면 능력이 생긴다 ── */
const PN={wings:'날개',giant:'커다란 몸',magnet:'별 자석',clock:'느린 시계',wand:'요술봉'};
const wing=(s=1)=>grp([-1,1].flatMap(k=>[egg(.42,.2,.07,'#ffffff',k*.4,.12,0).ro(0,0,k*.55),egg(.3,.15,.06,'#d8f3ff',k*.34,-.08,.02).ro(0,0,k*.1)])).sc(s);
const ICO={wings:()=>wing(.75),giant:()=>grp(cone(.3,.36,'#ff5b5b',0,.2,0),box(.22,.4,.2,'#ff5b5b',0,-.15,0,.05)),magnet:()=>grp(tor(.24,.1,'#ff4f4f',0,.04,0,null,Math.PI),box(.2,.26,.2,'#ff4f4f',-.24,-.08,0,.03),box(.2,.26,.2,'#ff4f4f',.24,-.08,0,.03),box(.21,.12,.21,'#ffffff',-.24,-.25,0,.02),box(.21,.12,.21,'#ffffff',.24,-.25,0,.02)),clock:()=>grp(cyl(.36,.36,.12,'#3fb8ff',0,0,0).ro(Math.PI/2),cyl(.29,.29,.14,'#ffffff',0,0,0).ro(Math.PI/2),box(.05,.22,.04,'#3b2a63',0,.09,.09,.01),box(.16,.05,.04,'#3b2a63',.07,0,.09,.01)),wand:()=>grp(cyl(.045,.045,.6,'#b07cff',.1,-.14,0).ro(0,0,.5),star(.46,'#ffd21f',-.1,.2,0))};
export function item(k,x,y,z,f,touch){const o=add(grp(ball(.58,'#ffffff',0,0,0,{op:.32}),tor(.58,.035,'#ffffff',0,0,0),ICO[k]()),x,y,z),q={o,k,f,touch,y,p:rnd(0,6)};(S.items=S.items||[]).push(q);return q}
export function take(q){if(q.off||lock)return;q.off=1;zoom(q.o,.01,.2,()=>q.o.visible=false,ez.in);sfx('power');boom(q.o,0,24);if(q.f)q.f();else power(q.k)}
export const has=k=>S.pw===k;
export function power(k,d=7,m,v){unpower();S.pw=k;S.pt=d;const h=S.pb||S.h;(v?tell:hint)(m||PN[k]+' 변신!');if(!h)return;S.p0=S.p0||h.scale.x;if(k==='giant')zoom(h,S.p0*1.55,.45);else if(k==='wings'){const w=S.pv=wing(1.25);w.position.set(0,S.pb?1.1:.95,S.pb?-.7:-.42);h.add(w)}else{const w=S.pv=tor(.85,.06,k==='magnet'?'#ff4f4f':'#ffd21f',0,.25,0).ro(Math.PI/2);h.add(w)}}
export function unpower(){if(!S.pw)return;const h=S.pb||S.h;if(h){if(S.pw==='giant')zoom(h,S.p0,.35);if(S.pv)S.pv.parent&&S.pv.parent.remove(S.pv)}S.pv=null;S.pw=null}
function itemUpd(dt){if(S.pw){S.pt-=dt;if(S.pv&&S.pw==='wings')S.pv.children.forEach((c,i)=>c.rotation.y=Math.sin(t*14)*(i<2?.6:-.6));if(S.pt<=0)unpower()}
 for(const q of S.items||[]){if(q.off)continue;q.o.position.y=q.y+Math.sin(t*2+q.p)*.12;q.o.children[2].rotation.y=Math.sin(t*2)*.5;if(q.touch&&!lock&&S.h){const a=q.o.position,b=(S.pb||S.h).getWorldPosition(pv);if(Math.hypot(a.x-b.x,a.y-b.y-.8,(a.z-b.z)*q.touch)<1.35)take(q)}}}
export function pUp(x,y){if(!P.on)return;P.on=false;if(cur&&!lock&&cur.up)cur.up(x,y)}
export const held={};
export function key(k,d=1){if(!cur)return;if(held[k]===!!d)return;held[k]=!!d;if(d&&!lock){idle=0;cur.key&&cur.key(k)}}
/* 끌어 옮기기: 목록 L의 {o,hx,hy,hz}를 바닥 높이 h에서 끈다 */
export const drag={start(L,x,y,h=0,u=.7){const q=near(L.filter(q=>!q.done),x,y,u);if(q){S.d=q;S.dh=h;sfx('pick');tw(q.o.position,{y:h+.5},.15);if(q.o.f)q.o.mode='wave'}return q},
 move(x,y){if(S.d){const v=onY(x,y+30,S.dh);if(v){S.d.o.position.x=v.x;S.d.o.position.z=v.z}}},
 home(q){sfx('back');hop(q.o,q.hx,q.hy||0,q.hz,.8,.4);if(q.o.f)q.o.mode='idle'}};

/* ── 진행 ── */
export let ui;let tok=0,idle=0,stars=store.get('stars',{});export const starOf=()=>stars;export function wipe(){stars={};store.set('stars',stars)}
export const setUI=u=>ui=u;
export function ask(m){S.msg=m;if(lock)return;ui.msg(m);say(m,cur&&cur.age)}
/* 놀이 중 짧은 말: 글자는 화면에 보이고 소리는 '띠링' 효과음으로만 낸다 */
let chT=-9;export function hint(m){ui.msg(m);if(t-chT<.3)return;chT=t;sfx(/^(앗|어이쿠|괜찮|찌릿|여기는 아무도)/.test(m)?'oops':'chime')}
/* 다음에 할 일을 알려 주는 말: 글을 못 읽는 아이를 위해 목소리로 읽는다 */
export function tell(m){ui.msg(m);say(m,cur&&cur.age)}
export function clear(){for(const o of world.children.slice()){free(o);world.remove(o)}tws=[];tms=[];folks.length=0;S={};P.on=false;for(const k in held)held[k]=false;for(const p of PA){p.l=0;p.on=1}ui.pad([]);ui.photo()}
let live=false;
export function startGame(g){tok++;live=false;cur=g;round=0;ui.lamp(0);GV={};next(g,tok,true)}
export let GV={};
function next(g,k,first){lock=true;ui.iris(()=>{if(k!==tok)return;clear();music(g.quiet?0:g.age,g.n,round);g.init(round);live=true;snap=true;idle=0},()=>{if(k!==tok)return;lock=false;if(!S.msg)ask(g.ask);else{ui.msg(S.msg);say(S.msg,g.age)}if(first)sfx('start')},()=>{const e=g.ev&&g.ev[round];if(e&&k===tok){ui.event(round,MOOD[round],e);sfx('event');return true}})}
export function ok(m='참 잘했어요!'){if(lock)return;lock=true;P.on=false;const k=tok,g=cur;round++;ui.lamp(round);ui.msg(m);sfx('ok');let said=false;say(m,g.age).then(()=>said=true);for(const f of folks)if(!f.busy)f.mode='cheer';
 for(let i=0;i<4;i++)after(i*.22,()=>boom(look.x+rnd(-3,3),look.y+rnd(.5,2.5),look.z+1,14));
 const fin=()=>{if(k!==tok)return;if(!said){after(.15,fin);return}if(round<5)next(g,k);else{stars[g.id]=(stars[g.id]||0)+1;store.set('stars',stars);sfx('clear');ui.win(g,stars[g.id]);say(g.win,g.age)}};after(2.1,fin)}
export const pad=L=>ui.pad(L);
export function again(){next(cur,tok)}
export function stopGame(){tok++;live=false;cur=null;lock=true;music(0);KVoice.stop()}
export function scene0(f){clear();f();snap=true}   // 섬 지도처럼 놀이가 아닌 장면
let mapUpd=null;export const onMap=f=>mapUpd=f;

/* ── 매 프레임 ── */
let paused=false;export const pause=v=>paused=v;
let last=0,slow=0,fc=0;window.__speed=1;
export function step(dt){t+=dt;timeUpd(dt);if(cur){if(cur.upd&&live)cur.upd(S.pw==='clock'&&!lock?dt*.5:dt,lock);if(!lock){idle+=dt;const h=idle>6&&!P.on&&cur.hint&&cur.hint();ui.hand(h||null)}else ui.hand(null)}else mapUpd&&mapUpd(dt);
 for(const f of folks)f.f(f,dt,t);itemUpd(dt);partUpd(dt);camUpd(dt);skyUpd(dt)}
export function draw(){ren.render(scene,camera)}
export function frame(now){requestAnimationFrame(frame);if(document.hidden||window.__manual||paused){last=now;return}const raw=(now-last)/1000;last=now;const dt=Math.min(.05,raw)*window.__speed;
 for(let i=0;i<Math.max(1,window.__speed);i++)step(dt/Math.max(1,window.__speed));draw();
 if(raw<.5){slow=slow*.97+raw*.03;if(++fc>90&&slow>.034&&quality<2&&window.__speed===1){quality++;fc=0;if(quality===2)ren.shadowMap.autoUpdate=false,sun.castShadow=false;size()}}}
