/* 놀이사이트 공통 목소리: 미리 만들어 둔 AI 합성 음성 한 가지를 세 시즌이 함께 쓴다.
   문장을 마침표·느낌표·물음표에서 나눠 voice/ 묶음 파일에서 찾아 차례로 들려준다.
   음성: Supertonic 3 (Supertone Inc., OpenRAIL-M), 기계로 만든 음성임 */
(function(){
const base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'')+'voice/';
let ac=null,out=null,seq=0,live=[],idx=null;const packs={},bufs=new Map();
/* 시즌마다 따로 저장하던 켜기·끄기를 하나로 합친다. 예전에 꺼 둔 기기는 꺼진 채로 둔다 */
let on=(()=>{try{const v=localStorage.getItem('korail_voice');if(v)return v!=='off'}catch(e){}return true})();
const index=()=>idx||(idx=fetch(base+'index.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{idx=null;throw e}));
function ctx(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}out=ac.createGain();out.gain.value=1;out.connect(ac.destination)}catch(e){return null}}if(ac.state!=='running')ac.resume().catch(()=>{});return ac}
function split(t){t=t.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣ0-9A-Za-z .,!?]/g,'').replace(/\s+/g,' ');const o=[];for(const p of t.match(/[^.!?]+[.!?]*/g)||[]){const c=p.replace(/[.!?\s,]+$/,'').trim();if(c&&/[가-힣]/.test(c))o.push(c+(p.slice(c.length).includes('?')?'?':''))}return o}
const pack=n=>packs[n]||(packs[n]=fetch(base+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{delete packs[n];throw e}));
const dec=b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n));
async function clip(k){let b=bufs.get(k);if(b)return b;const e=(await index())[k];if(!e){console.warn('[voice] 없는 문장:',k);return null}b=await dec((await pack(e[0])).slice(e[1],e[1]+e[2]));if(bufs.size>150)bufs.delete(bufs.keys().next().value);bufs.set(k,b);return b}
function stop(){seq++;const L=live;live=[];for(const s of L){try{s.g.gain.setTargetAtTime(0,ac.currentTime,.015);s.n.stop(ac.currentTime+.08)}catch(e){}s.end()}}
/* 끝나면 풀리는 Promise. 새 말이 나오면 앞의 말은 멈춘다 */
async function say(t){stop();if(!on||window.__mute||!ctx())return;const id=seq;
 try{const L=await Promise.race([Promise.all(split(t).map(k=>clip(k).catch(()=>null))),new Promise(r=>setTimeout(r,6000))]);
  if(id!==seq||!L)return;let at=ac.currentTime+.03;const w=[];
  for(const b of L){if(!b)continue;const n=ac.createBufferSource(),g=ac.createGain();n.buffer=b;n.connect(g);g.connect(out);n.start(at);const d=at+b.duration-ac.currentTime;at+=b.duration+.1;
   w.push(new Promise(r=>{const s={n,g,end:r};live.push(s);n.onended=()=>{live=live.filter(q=>q!==s);r()};setTimeout(r,d*1000+1500)}))}
  await Promise.all(w)}catch(e){}}
const set=v=>{on=!!v;try{localStorage.setItem('korail_voice',on?'on':'off')}catch(e){}if(!on)stop()};
window.KVoice={say,stop,set,split,unlock:ctx,get on(){return on}};
index().catch(()=>{});
document.addEventListener('pointerdown',ctx,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();
