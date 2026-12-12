const $=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
let cfg={url:'',user:'',pass:''},S=[],cur=-1,elapsed=0,paused=false,muted=false,ID={},D={},curSong=null,rec=false,cancelled=false,lastVid=null,demo=false,pending=null,homeOn=true,RS=1,drOpen=false;const DUR=9000,VD=7000,VW=1080,VH=1920,DR={t:'songs',n:25};
const hex=s=>[...new TextEncoder().encode(s)].map(b=>b.toString(16).padStart(2,'0')).join('');
const qs=(o={})=>new URLSearchParams({u:cfg.user,p:'enc:'+hex(cfg.pass),v:'1.16.1',c:'wrapped',f:'json',...o});
const base=()=>cfg.url.replace(/[/]+$/,'')+'/rest/';
const art=(id,sz)=>base()+'getCoverArt?'+qs({id,size:sz}),stream=id=>base()+'stream?'+qs({id});
async function api(ep,p={}){const r=await fetch(base()+ep+'?'+qs(p));const j=(await r.json())['subsonic-response'];if(j.status!=='ok')throw new Error(j.error&&j.error.message||'API error');return j}
const hap=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
function pickFx(mood,prev){const pool=LIB.filter(e=>e.mood===mood&&e!==prev),all=LIB.filter(e=>e!==prev),src=Math.random()<.75&&pool.length?pool:all;return src[Math.floor(Math.random()*src.length)]}
function assignFx(){let prev=null;S.forEach(s=>{s.fx=pickFx(s.m,prev);prev=s.fx})}
function shuf(){if(!S.length)return;assignFx();setFx(L,S[cur<0?0:cur].fx);fxLabel()}
const blobs=Array.from({length:6},(_,i)=>({x:Math.random(),y:Math.random(),r:.35+Math.random()*.3,a0:Math.random()*6.28,s:.00015+Math.random()*.0003,i}));
const dots=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),z:Math.random()}));
const mkSt=(mode,fx)=>({pal:[[255,0,128],[121,40,202],[0,114,255]],tgt:[[255,0,128],[121,40,202],[0,114,255]],mode,fx,prev:null,t0:0,lr:.03});
const L=mkSt(localStorage.getItem('fxmode')||'varied',LIB[0]);
function setFx(st,n,t){if(n!==st.fx){st.prev=st.fx;st.fx=n;st.t0=t==null?performance.now():t}}
const BEAT={v:0,ac:null,an:null,buf:null,s:0};
function beatInit(){if(BEAT.ac)return;BEAT.ac=new (window.AudioContext||window.webkitAudioContext)();BEAT.an=BEAT.ac.createAnalyser();BEAT.an.fftSize=256;BEAT.an.smoothingTimeConstant=.6;BEAT.buf=new Uint8Array(BEAT.an.frequencyBinCount);BEAT.an.connect(BEAT.ac.destination)}
function beatHook(a){if(!OPT.beat||a._ms)return;try{beatInit();a._ms=BEAT.ac.createMediaElementSource(a);a._ms.connect(BEAT.an);if(BEAT.ac.state==='suspended')BEAT.ac.resume()}catch(e){}}
function beatTick(){if(!OPT.beat||!BEAT.an){BEAT.v*=.9;return}BEAT.an.getByteFrequencyData(BEAT.buf);let b=0;for(let i=1;i<7;i++)b+=BEAT.buf[i];b/=6*255;BEAT.s=BEAT.s*.96+b*.04;const imp=Math.max(0,b-BEAT.s*1.05)*3.2;BEAT.v=Math.max(Math.min(1,imp),BEAT.v*.88)}
function morphBlobs(c,W,H,t,pal,bt){const m=Math.min(W,H),N=9;for(let k=0;k<3;k++){const cx0=W*(.5+Math.cos(t*.00011*(k+1)+k*2.1)*.28),cy0=H*(.5+Math.sin(t*.00009*(k+2)+k*1.7)*.3),R=m*(.34+k*.06)*(1+bt*.12),pts=[];for(let i=0;i<N;i++){const a=i/N*6.2832,r=R*(1+.28*Math.sin(t*.0008*(1+k*.3)+i*1.9+k*2.3)+.14*Math.sin(t*.0013+i*3.1));pts.push([cx0+Math.cos(a)*r,cy0+Math.sin(a)*r])}
c.beginPath();for(let i=0;i<N;i++){const p0=pts[i],p1=pts[(i+1)%N],mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2;if(i===0){const pl=pts[N-1];c.moveTo((pl[0]+p0[0])/2,(pl[1]+p0[1])/2)}c.quadraticCurveTo(p0[0],p0[1],mx,my)}c.closePath();const g=c.createRadialGradient(cx0,cy0,0,cx0,cy0,R*1.3);g.addColorStop(0,col(pal[k%3],.55));g.addColorStop(1,col(pal[(k+1)%3],.12));c.fillStyle=g;c.fill()}}
function frame(c,W,H,t,st){st.pal=st.pal.map((q,i)=>q.map((v,k)=>v+(st.tgt[i][k]-v)*st.lr));
c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#050505';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';
const ba=st.mode==='classic'?.55:.38,bt=OPT.beat?BEAT.v:0;
blobs.forEach(b=>{const a=b.a0+t*b.s,x=(b.x+Math.cos(a+b.i)*.25)*W,y=(b.y+Math.sin(a*1.3+b.i)*.25)*H,r=b.r*Math.max(W,H)*.6*(1+bt*.35),q=st.pal[b.i%3];const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col(q,ba));g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H)});
if(OPT.morph)morphBlobs(c,W,H,t,st.pal,bt);
if(st.mode!=='classic'){const k=Math.min(1,(t-st.t0)/900);if(st.prev&&k<1)runFx(st.prev,c,W,H,t,st.pal,1-k);runFx(st.fx,c,W,H,t,st.pal,k*(1+bt*.5))}
dots.forEach(d=>{const y=(((d.y-t*(.00002+d.z*.00004))%1)+1)%1;c.fillStyle=`rgba(255,255,255,${.15+d.z*.4})`;c.beginPath();c.arc(d.x*W+Math.sin(t/1500+d.x*9)*W*.012,y*H,(1+d.z*3)*W/1100,0,6.283);c.fill()});
c.globalCompositeOperation='source-over';c.globalAlpha=1}
const cv=$('#bg'),cx=cv.getContext('2d'),STG=$('#stage');let W,H;function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
function draw(t){beatTick();if(!rec)frame(cx,W,H,t,L);if(OPT.beat&&!homeOn)STG.style.transform='scale('+(1+BEAT.v*.012).toFixed(4)+')';else if(STG.style.transform)STG.style.transform='';requestAnimationFrame(draw)}requestAnimationFrame(draw);
function toggleFx(){L.mode=L.mode==='classic'?'varied':'classic';OPT.fx=L.mode;localStorage.setItem('fxmode',L.mode);saveOpt();fxLabel()}
function fxLabel(){$('#fxb').textContent='FX: '+(L.mode==='classic'?'Classic':'Varied');$('#fxn').textContent=L.mode==='classic'||cur<0?(L.mode==='classic'&&cur>=0?'classic effects':''):(S[cur]?S[cur].fx.name:'')}
const LP={a:[new Audio(),new Audio()],i:0,mode:false};
function fade(a,to,stop){clearInterval(a._f);a._f=setInterval(()=>{const d=to-a.volume;if(Math.abs(d)<.05){a.volume=to;clearInterval(a._f);if(stop)a.pause()}else a.volume=Math.max(0,Math.min(1,a.volume+Math.sign(d)*.05))},60)}
function play(s){if(!s||rec)return;if(curSong&&curSong.id===s.id&&!muted)return;curSong=s;chip(s);if(muted||demo)return;const old=LP.a[LP.i];LP.i=1-LP.i;const a=LP.a[LP.i];if(OPT.beat)a.crossOrigin='anonymous';a.src=stream(s.id);beatHook(a);a.volume=0;a.onloadedmetadata=()=>{if(s.duration>60)a.currentTime=s.duration*.3};a.play().catch(()=>{});fade(a,.9);fade(old,0,true)}
function chip(s){$('#chip').style.display='flex';$('#chipimg').src=s.coverArt?art(s.coverArt,80):'';$('#chiptxt').textContent=s.title+' - '+s.artist}
function mute(){muted=!muted;$('#mute').textContent=muted?'Sound off':'Sound on';if(muted)LP.a.forEach(a=>fade(a,0,true));else{const s=curSong;curSong=null;play(s)}}
const img=(s,sz)=>s&&s.coverArt?`<img class='art' loading='lazy' src='${esc(art(s.coverArt,sz||120))}'>`:`<div class='art'></div>`;
const hero=s=>s&&s.coverArt?`<img class='hero' src='${esc(art(s.coverArt,600))}'>`:`<div class='hero'></div>`;
const row=(s,i,t,sub)=>`<div class='row' data-id='${esc(s.id)}'><span class='rk'>${i+1}</span>${img(s)}<div><b>${esc(t)}</b><small>${esc(sub)}</small></div></div>`;
const kinH=t=>{let i=0;return String(t).split(' ').map(w=>`<span class='w'>${[...w].map(ch=>`<span style='--i:${i++}'>${esc(ch)}</span>`).join('')}</span>`).join(' ')};
const HT={h1:it=>it.kin?`<h1 class='kn'>${kinH(it.t)}</h1>`:`<h1>${esc(it.t)}</h1>`,h2:it=>it.vo?'':`<h2>${esc(it.t)}</h2>`,big:it=>it.n!=null?`<div class='big' data-n='${it.n}'>0</div>`:`<div class='big'>${esc(it.t)}</div>`,hero:it=>hero(it.s),rows:it=>`<div>${it.a.map((r,i)=>row(r.s,i,r.t,r.sub)).join('')}</div>`,bars:it=>`<div>${it.a.map(g=>`<div class='gl'>${esc(g.t)} <small>${esc(g.sub)}</small><div class='gb' style='width:${Math.max(8,g.v*100)}%'></div></div>`).join('')}</div>`,
cards:()=>`<div id='cw'><div id='cards'>${[0,1,2,3,4].map(()=>`<canvas class='sc' width='1080' height='1920'></canvas>`).join('')}</div><div id='cd'><i class='on'></i><i></i><i></i><i></i><i></i></div></div>`,
btns:()=>`<div><button onclick='cs(-1)'>&lsaquo;</button><button onclick='dl()'>Download card</button><button onclick='cs(1)'>&rsaquo;</button><button onclick='makeVideo()'>Make video</button><button onclick='show(0)'>Replay</button></div>`};
function tally(a,k){const m={};a.forEach(s=>{const x=k(s);if(x)m[x]=(m[x]||0)+s.playCount});return Object.entries(m).sort((p,q)=>q[1]-p[1])}
function build(songs,yr){ID={};songs.forEach(s=>ID[s.id]=s);
const plays=songs.reduce((a,s)=>a+s.playCount,0),mins=Math.round(songs.reduce((a,s)=>a+s.playCount*(s.duration||0),0)/60);
const ts=[...songs].sort((a,b)=>b.playCount-a.playCount),T=ts.slice(0,5),best=f=>ts.find(f)||ts[0];
const ar=tally(songs,s=>s.artist).slice(0,5),al=tally(songs,s=>s.album&&s.album+'||'+s.artist).slice(0,5),ge=tally(songs,s=>s.genre).slice(0,5),dec=tally(songs,s=>s.year&&Math.floor(s.year/10)*10+'s')[0];
const a0=ar[0][0],aS=best(s=>s.artist===a0),al0=al[0]?al[0][0].split('||')[0]:'',alS=best(s=>s.album===al0),gS=ge[0]?best(s=>s.genre===ge[0][0]):T[0],dS=dec?best(s=>s.year&&Math.floor(s.year/10)*10+'s'===dec[0]):T[1]||T[0];
const share=T.reduce((a,s)=>a+s.playCount,0)/plays,ng=new Set(songs.map(s=>s.genre).filter(Boolean)).size;
const pers=share>.15?['The Repeater','You find a song you love and wear it out.']:ng>=10?['The Explorer','Your taste roams across '+ng+' genres.']:['The Loyalist','You know what you like and stay true to it.'];
const gmax=ge.length?ge[0][1]:1;D={yr,T,ar,ge,mins,plays,pers:pers[0],uniq:songs.length,dec:dec?dec[0]:'-',arS:ar.map(a=>best(s=>s.artist===a[0])),ts,songs,best};
S=[{m:'h',p:['#ff0080','#7928ca','#00c6ff'],s:T[2]||T[0],items:[{k:'h2',t:String(yr)},{k:'h1',t:'Your Wrapped'},{k:'h2',t:'Turn your sound up.'}]},
{m:'c',p:['#00c6ff','#0072ff','#7928ca'],s:T[1]||T[0],items:[{k:'h2',t:'This year you listened for'},{k:'big',n:mins},{k:'h2',t:'minutes. That is about '+(mins/1440).toFixed(1)+' days across '+plays.toLocaleString()+' plays.'}]},
{m:'h',p:['#f7971e','#d4145a','#ff0080'],s:aS,items:[{k:'h2',t:'Your top artist'},{k:'hero',s:aS},{k:'h1',t:a0},{k:'h2',t:ar[0][1]+' plays'}]},
{m:'h',p:['#11998e','#38ef7d','#0072ff'],s:best(s=>s.artist===(ar[1]||ar[0])[0]),items:[{k:'h1',t:'Top Artists'},{k:'rows',a:ar.map(a=>({s:best(s=>s.artist===a[0]),t:a[0],sub:a[1]+' plays'}))}]},
{m:'c',p:['#8e2de2','#4a00e0','#ff0080'],s:T[0],items:[{k:'h1',t:'Top Songs'},{k:'rows',a:T.map(s=>({s,t:s.title,sub:s.artist+' - '+s.playCount+' plays'}))}]},
{m:'c',p:['#ee0979','#ff6a00','#f7971e'],s:alS,items:[{k:'h2',t:'Your top album'},{k:'hero',s:alS},{k:'h1',t:al0},{k:'h2',t:al[0]?al[0][0].split('||')[1]:''}]},
{m:'c',p:['#4a00e0','#00c6ff','#11998e'],s:alS,items:[{k:'h1',t:'Top Albums'},{k:'rows',a:al.map(a=>{const n=a[0].split('||');return{s:best(s=>s.album===n[0]),t:n[0],sub:n[1]+' - '+a[1]+' plays'}})}]},
{m:'h',p:['#ff0080','#f7971e','#7928ca'],s:gS,items:[{k:'h1',t:'Top Genres'},{k:'bars',a:ge.map(g=>({t:g[0],sub:g[1]+' plays',v:g[1]/gmax}))}]},
{m:'h',p:['#00c6ff','#7928ca','#ee0979'],s:dS,items:[{k:'h2',t:'Your sound lives in the'},{k:'big',t:dec?dec[0]:'?'},{k:'h2',t:dec?dec[1]+' plays from that decade':''}]},
{m:'c',p:['#38ef7d','#0072ff','#8e2de2'],s:T[3]||T[0],items:[{k:'h2',t:'Your listening personality'},{k:'h1',t:pers[0]},{k:'h2',t:pers[1]}]},
{m:'h',p:['#ff0080','#ff6a00','#7928ca'],s:T[0],items:[{k:'h2',t:'Your number one song'},{k:'hero',s:T[0]},{k:'h1',t:T[0].title,kin:!!OPT.kin},{k:'h2',t:T[0].artist+' - '+T[0].playCount+' plays'}]},
{m:'h',p:['#7928ca','#ff0080','#00c6ff'],s:T[0],items:[{k:'h1',t:'That is a wrap'},{k:'h2',vo:1,t:mins.toLocaleString()+' minutes - '+a0+' - '+T[0].title},{k:'cards'},{k:'btns'}]}];
assignFx();
$('#stage').innerHTML=S.map((s,i)=>`<div class='slide${i===S.length-1?' last':''}'>${s.items.map(it=>HT[it.k](it)).join('')}</div>`).join('');$('#bars').innerHTML=S.map(()=>'<span><i></i></span>').join('');
$('#cards').addEventListener('scroll',()=>{const k=cardIdx();document.querySelectorAll('#cd i').forEach((d,j)=>d.classList.toggle('on',j===k))});
drawCards();loadCardImgs();show(0);if(OPT.art)applyArt()}
function show(i){cur=i;elapsed=0;const sl=document.querySelectorAll('.slide'),bs=document.querySelectorAll('#bars i');sl.forEach((e,k)=>e.classList.toggle('on',k===i));bs.forEach((b,k)=>b.style.width=k<i?'100%':'0');L.tgt=(S[i].pa||S[i].p).map(hx);setFx(L,S[i].fx);fxLabel();play(S[i].s);
sl[i].querySelectorAll('[data-n]').forEach(e=>{const n=+e.dataset.n,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1600);e.textContent=Math.round(n*(1-Math.pow(1-k,3))).toLocaleString();if(k<1)requestAnimationFrame(f)})(t0)})}
function go(d){if(cur<0||!S.length)return;const n=cur+d;if(n<0)return show(0);if(n>=S.length)return;show(n)}
let last=0;function tick(t){const dt=Math.min(t-last,100);last=t;if(cur>=0&&!rec){if(!paused&&!drOpen&&cur<S.length-1){elapsed+=dt;if(elapsed>=DUR)go(1)}const b=document.querySelectorAll('#bars i')[cur];if(b)b.style.width=(cur===S.length-1?100:elapsed/DUR*100)+'%'}requestAnimationFrame(tick)}requestAnimationFrame(tick);
let hold,held=false;const st=$('#stage');st.addEventListener('pointerdown',()=>{held=false;hold=setTimeout(()=>{paused=true;held=true},250)});addEventListener('pointerup',()=>{clearTimeout(hold);paused=false});
st.addEventListener('click',e=>{if(held){held=false;return}if(e.target.closest('button,#cw'))return;const r=e.target.closest('.row');if(r){play(ID[r.dataset.id]);return}hap(8);go(e.clientX<innerWidth*.35?-1:1)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&drOpen){closeDr();return}if(homeOn||cur<0||!S.length||drOpen)return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);if(e.key===' ')paused=!paused});
(function(){let d=null;document.addEventListener('mousedown',ev=>{const c=ev.target.closest('#cards');if(c)d={x:ev.clientX,s:c.scrollLeft,c}});addEventListener('mousemove',ev=>{if(d){d.c.style.scrollSnapType='none';d.c.scrollLeft=d.s-(ev.clientX-d.x)}});addEventListener('mouseup',()=>{if(d){d.c.style.scrollSnapType='';d=null}})})();
const IC={};function imgFor(u){if(!IC[u])IC[u]=new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});return IC[u]}
const IM={};
const toHex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
function palFromImg(im){try{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,24,24);const d=x.getImageData(0,0,24,24).data,bins={};
for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),sat=mx?(mx-mn)/mx:0,l=(mx+mn)/510;if(l<.12||l>.92)continue;const k=(r>>5)+','+(g>>5)+','+(b>>5),e=bins[k]||(bins[k]={n:0,r:0,g:0,b:0,s:0});e.n++;e.r+=r;e.g+=g;e.b+=b;e.s+=sat}
const arr=Object.values(bins).map(e=>({c:[e.r/e.n,e.g/e.n,e.b/e.n],w:e.n*(.4+e.s/e.n*1.6)})).sort((a,b)=>b.w-a.w),out=[];
for(const e of arr){if(out.every(o=>Math.hypot(o[0]-e.c[0],o[1]-e.c[1],o[2]-e.c[2])>70))out.push(e.c);if(out.length===3)break}
if(!out.length)return null;while(out.length<3)out.push(out[out.length-1].map(v=>Math.min(255,v*.8+30)));
return out.map(c=>{const m=Math.max(...c),f=m<200?200/Math.max(m,1):1;return toHex(c.map(v=>v*f))})}catch(e){return null}}
async function applyArt(){const seen={};for(const sl of S){const s=sl.s;if(!s||!s.coverArt)continue;const u=art(s.coverArt,64);if(!(u in seen)){const im=await imgFor(u);seen[u]=im?palFromImg(im):null}sl.pa=seen[u]}if(cur>=0&&S[cur]&&S[cur].pa)L.tgt=S[cur].pa.map(hx)}
function openDr(){if(!S.length)return;drOpen=true;$('#dr').style.display='flex';hap(10);drRender()}
function closeDr(){drOpen=false;$('#dr').style.display='none'}
function drRender(){const n=DR.n,t=DR.t;let a=[];if(t==='songs')a=D.ts.slice(0,n).map(s=>({s,t:s.title,sub:s.artist+' - '+s.playCount+' plays'}));else if(t==='artists')a=tally(D.songs,s=>s.artist).slice(0,n).map(x=>({s:D.best(s=>s.artist===x[0]),t:x[0],sub:x[1]+' plays'}));else a=tally(D.songs,s=>s.album&&s.album+'||'+s.artist).slice(0,n).map(x=>{const p=x[0].split('||');return{s:D.best(s=>s.album===p[0]),t:p[0],sub:p[1]+' - '+x[1]+' plays'}});
$('#drl').innerHTML=a.map((r,i)=>row(r.s,i,r.t,r.sub)).join('')||'<p class="fine">Nothing to show.</p>';document.querySelectorAll('#drt button').forEach(b=>b.classList.toggle('on',b.dataset.v===DR.t));document.querySelectorAll('#drn button').forEach(b=>b.classList.toggle('on',b.dataset.v===String(DR.n)))}
const F={h1:'bold 96px system-ui',h2:'500 46px system-ui'};
function wrap(c,t,w){const o=[];let l='';String(t).split(' ').forEach(wd=>{const x=l?l+' '+wd:wd;if(c.measureText(x).width>w&&l){o.push(l);l=wd}else l=x});if(l)o.push(l);return o}
function fit(c,t,w){t=String(t);if(c.measureText(t).width<=w)return t;while(t.length>1&&c.measureText(t+'...').width>w)t=t.slice(0,-1);return t+'...'}
function layout(c,items){return items.filter(it=>it.k!=='btns'&&it.k!=='cards').map(it=>{let h=0,Ls=[];if(it.k==='h1'){c.font=F.h1;Ls=wrap(c,it.t,940);h=Ls.length*104}else if(it.k==='h2'){c.font=F.h2;Ls=wrap(c,it.t,940);h=Ls.length*60}else if(it.k==='big')h=360;else if(it.k==='hero')h=520;else if(it.k==='rows')h=it.a.length*146-16;else if(it.k==='bars')h=it.a.length*112;return{it,h,Ls}})}
const ez=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3);
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function renderSlide(c,sl,p){if(!sl._L)sl._L=layout(c,sl.items);const tot=sl._L.reduce((a,o)=>a+o.h+36,-36);let y=(VH-tot)/2;c.textAlign='center';c.textBaseline='top';
sl._L.forEach((o,i)=>{const it=o.it,a=ez((p-i*160)/700);c.save();c.globalAlpha=a;c.translate(0,(1-a)*70);c.fillStyle='#fff';
if(it.k==='h1'&&it.kin){c.font=F.h1;c.textAlign='left';let gi=0;o.Ls.forEach((l,j)=>{const w=c.measureText(l).width,x0=VW/2-w/2,yy=y+j*104;for(let q=0;q<l.length;q++){const ch=l[q],cxp=x0+c.measureText(l.slice(0,q)).width,cw=c.measureText(ch).width,ca=ez((p-300-gi*45)/600);gi++;c.save();c.globalAlpha=a*ca;c.translate(cxp+cw/2,yy+48);c.scale(1+(1-ca)*1.2,1+(1-ca)*1.2);c.rotate((1-ca)*-.14);c.fillText(ch,-cw/2,-48);c.restore()}});c.textAlign='center'}
else if(it.k==='h1'){c.font=F.h1;o.Ls.forEach((l,j)=>c.fillText(l,VW/2,y+j*104))}
else if(it.k==='h2'){c.font=F.h2;c.globalAlpha=a*.9;o.Ls.forEach((l,j)=>c.fillText(l,VW/2,y+j*60))}
else if(it.k==='big'){const tx=it.n!=null?Math.round(it.n*ez(p/1600)).toLocaleString():it.t;c.font='bold 340px system-ui';const w=c.measureText(tx).width,sz=Math.min(340,340*940/w);c.font='bold '+sz+'px system-ui';c.textBaseline='middle';c.fillText(tx,VW/2,y+180)}
else if(it.k==='hero'){const im=it.s&&it.s.coverArt?IM[art(it.s.coverArt,600*RS)]:null,x=(VW-520)/2;c.save();rr(c,x,y,520,520,28);c.clip();if(im)c.drawImage(im,x,y,520,520);else{c.fillStyle='rgba(255,255,255,.2)';c.fillRect(x,y,520,520)}c.restore()}
else if(it.k==='rows'){it.a.forEach((r,j)=>{const yy=y+j*146,x=70;c.fillStyle='rgba(255,255,255,.14)';rr(c,x,yy,940,130,24);c.fill();c.textAlign='left';c.fillStyle='rgba(255,255,255,.7)';c.font='bold 54px system-ui';c.fillText(String(j+1),x+30,yy+36);const im=r.s&&r.s.coverArt?IM[art(r.s.coverArt,120*RS)]:null;c.save();rr(c,x+110,yy+15,100,100,14);c.clip();if(im)c.drawImage(im,x+110,yy+15,100,100);else{c.fillStyle='rgba(255,255,255,.2)';c.fillRect(x+110,yy+15,100,100)}c.restore();c.fillStyle='#fff';c.font='bold 40px system-ui';c.fillText(fit(c,r.t,670),x+235,yy+22);c.globalAlpha=a*.75;c.font='30px system-ui';c.fillText(fit(c,r.sub,670),x+235,yy+74);c.globalAlpha=a});c.textAlign='center'}
else if(it.k==='bars'){it.a.forEach((g,j)=>{const yy=y+j*112,x=70;c.textAlign='left';c.font='bold 44px system-ui';c.fillText(fit(c,g.t+'  -  '+g.sub,940),x,yy);c.fillStyle='#fff';rr(c,x,yy+62,Math.max(30,940*g.v*ez((p-300)/1000)),26,13);c.fill()});c.textAlign='center'}
c.restore();y+=o.h+36})}
const closeVid=()=>{$('#vo').style.display='none';cancelled=true},saveVid=()=>{if(!lastVid)return;const a=document.createElement('a');a.href=lastVid.url;a.download='my-wrapped.mp4';a.click()};
const yieldUI=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});
function loadLib(us){return new Promise((res,rej)=>{if(window.Mp4Muxer)return res();let i=0;const nx=()=>{if(i>=us.length)return rej(new Error('Could not load the mp4-muxer library'));const s=document.createElement('script');s.src=us[i++];s.onload=res;s.onerror=nx;document.head.appendChild(s)};nx()})}
async function decodeSong(song){const r=await fetch(base()+'stream?'+qs({id:song.id,format:'mp3',maxBitRate:192}));if(!r.ok)throw new Error('stream '+r.status);const ab=await r.arrayBuffer();return await new OfflineAudioContext(2,1,48000).decodeAudioData(ab)}
async function mixAudio(vm){const SR=48000,tot=S.length*VD/1000+.5,off=new OfflineAudioContext(2,Math.ceil(tot*SR),SR),bufs={},segs=[];
S.forEach((sl,i)=>{const l=segs[segs.length-1];if(l&&l.song.id===sl.s.id)l.n++;else segs.push({song:sl.s,start:i*VD/1000,n:1})});
for(const g of segs){if(!(g.song.id in bufs)){vm.textContent='Fetching audio: '+g.song.title;try{bufs[g.song.id]=demo?null:await decodeSong(g.song)}catch(e){bufs[g.song.id]=null}}}
let ok=0;segs.forEach((g,gi)=>{const b=bufs[g.song.id];if(!b)return;const last=gi===segs.length-1,dur=g.n*VD/1000+(last?0:.5),o0=Math.max(0,Math.min(b.duration*.3,b.duration-dur-.1)),src=off.createBufferSource(),gn=off.createGain(),end=g.start+dur,fo=last?1.2:.5;src.buffer=b;src.connect(gn);gn.connect(off.destination);gn.gain.setValueAtTime(0,g.start);gn.gain.linearRampToValueAtTime(.9,g.start+.5);gn.gain.setValueAtTime(.9,Math.max(g.start+.5,end-fo));gn.gain.linearRampToValueAtTime(0,end);src.start(g.start,o0,dur);ok++});
vm.textContent='Mixing audio...';return ok?await off.startRendering():null}
function makeVideo(){if(rec||!S.length)return;closeDr();cancelled=false;$('#vo').style.display='flex';$('#vsave').style.display='none';const vm=$('#vmsg');
if(!window.VideoEncoder||!window.OfflineAudioContext){$('#vpick').style.display='none';vm.textContent='This browser has no WebCodecs support. Use current Chrome, Edge or Safari.';return}
$('#vpick').style.display='flex';vm.textContent='Choose a quality. 4K takes several times longer and makes a much larger file.'}
async function startVideo(sc){if(rec||!S.length)return;
cancelled=false;rec=true;RS=sc;const W2=VW*sc,H2=VH*sc;$('#vpick').style.display='none';LP.a.forEach(a=>{clearInterval(a._f);a.pause();a.volume=0});curSong=null;$('#vsave').style.display='none';const vm=$('#vmsg'),pv=$('#vc').getContext('2d');let err=null;
try{vm.textContent='Loading encoder...';await loadLib(['https://cdn.jsdelivr.net/npm/mp4-muxer@5/build/mp4-muxer.js','https://unpkg.com/mp4-muxer@5/build/mp4-muxer.js']);
vm.textContent='Loading cover art...';const urls=new Set();S.forEach(sl=>sl.items.forEach(it=>{if(it.k==='hero'&&it.s&&it.s.coverArt)urls.add(art(it.s.coverArt,600*sc));if(it.k==='rows')it.a.forEach(r=>r.s&&r.s.coverArt&&urls.add(art(r.s.coverArt,120*sc)))}));
await Promise.all([...urls].map(async u=>{IM[u]=await imgFor(u)}));S.forEach(s=>s._L=null);
let abuf=null;try{abuf=await mixAudio(vm)}catch(e){abuf=null}
let ac=null;if(abuf&&window.AudioEncoder){for(const cd of [['mp4a.40.2','aac'],['opus','opus']]){try{const sp=await AudioEncoder.isConfigSupported({codec:cd[0],sampleRate:48000,numberOfChannels:2,bitrate:192000});if(sp.supported){ac=cd;break}}catch(e){}}}
let vcfg=null;const cl=sc>1?['avc1.640033','avc1.4d0033','avc1.640032']:['avc1.640028','avc1.4d0028','avc1.42002a','avc1.420028'],br=sc>1?32000000:9000000;
for(const cd of cl){const cf={codec:cd,width:W2,height:H2,bitrate:br,framerate:30};try{const sp=await VideoEncoder.isConfigSupported(cf);if(sp.supported){vcfg=cf;break}}catch(e){}}
if(!vcfg)throw new Error(sc>1?'This browser or GPU cannot encode 4K H.264. Try Full HD.':'H.264 encoding is not supported in this browser');
const target=new Mp4Muxer.ArrayBufferTarget(),muxer=new Mp4Muxer.Muxer({target,video:{codec:'avc',width:W2,height:H2},audio:ac?{codec:ac[1],numberOfChannels:2,sampleRate:48000}:undefined,fastStart:'in-memory',firstTimestampBehavior:'offset'});
if(ac){vm.textContent='Encoding audio...';const ae=new AudioEncoder({output:(ch,mt)=>muxer.addAudioChunk(ch,mt),error:e=>{err=e}});ae.configure({codec:ac[0],sampleRate:48000,numberOfChannels:2,bitrate:192000});const L0=abuf.getChannelData(0),R0=abuf.getChannelData(1),cs0=4800;for(let o=0;o<abuf.length;o+=cs0){const n=Math.min(cs0,abuf.length-o),d=new Float32Array(n*2);d.set(L0.subarray(o,o+n),0);d.set(R0.subarray(o,o+n),n);const ad=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(o/48000*1e6),data:d});ae.encode(ad);ad.close()}await ae.flush();ae.close()}
const ve=new VideoEncoder({output:(ch,mt)=>muxer.addVideoChunk(ch,mt),error:e=>{err=e}});ve.configure(vcfg);
const fc=document.createElement('canvas');fc.width=W2;fc.height=H2;const vx=fc.getContext('2d'),V=mkSt(L.mode,S[0].fx);V.lr=.06;V.pal=(S[0].pa||S[0].p).map(hx);V.tgt=(S[0].pa||S[0].p).map(hx);
const fps=30,N=Math.ceil(S.length*VD/1000*fps),t00=performance.now();let si=-1;
for(let f=0;f<N;f++){if(cancelled||err)break;const t=f*1000/fps,i=Math.min(S.length-1,Math.floor(t/VD));
if(i!==si){si=i;V.tgt=(S[i].pa||S[i].p).map(hx);setFx(V,S[i].fx,t)}
vx.setTransform(sc,0,0,sc,0,0);frame(vx,VW,VH,t,V);const sl=S[i];renderSlide(vx,sl,t-i*VD);
for(let k=0;k<S.length;k++){const bw=(VW-60)/S.length;vx.fillStyle='rgba(255,255,255,.3)';vx.fillRect(30+k*bw,40,bw-8,8);vx.fillStyle='#fff';vx.fillRect(30+k*bw,40,(bw-8)*(k<i?1:k===i?(t-i*VD)/VD:0),8)}
vx.globalAlpha=.8;vx.fillStyle='#fff';vx.font='32px system-ui';vx.textAlign='center';vx.textBaseline='top';vx.fillText(fit(vx,sl.s.title+' - '+sl.s.artist,940),VW/2,VH-110);vx.globalAlpha=1;
const vf=new VideoFrame(fc,{timestamp:Math.round(f*1e6/fps),duration:Math.round(1e6/fps)});ve.encode(vf,{keyFrame:f%60===0});vf.close();
while(ve.encodeQueueSize>(sc>1?3:8))await yieldUI();
if(f%6===0){pv.drawImage(fc,0,0,270,480);const el=(performance.now()-t00)/1000,eta=f?Math.round(el/f*(N-f)):0;vm.textContent='Rendering '+(sc>1?'4K ':'')+Math.round(f/N*100)+'%  -  about '+eta+'s left';await yieldUI()}}
if(err)throw err;if(cancelled){try{ve.close()}catch(e){}return}
vm.textContent='Finishing MP4...';await ve.flush();ve.close();muxer.finalize();
const blob=new Blob([target.buffer],{type:'video/mp4'});lastVid={url:URL.createObjectURL(blob)};vm.textContent='Done - '+(blob.size/1048576).toFixed(1)+' MB, '+W2+'x'+H2+' H.264'+(ac?' + audio':' (no audio)');$('#vsave').style.display='inline-block';saveVid()}
catch(e){vm.textContent='Video export failed: '+(e&&e.message?e.message:e)}
finally{rec=false;RS=1;$('#vpick').style.display='flex';if(!homeOn&&cur>=0)show(cur)}}
function cardIdx(){const e=$('#cards'),c=e.querySelector('.sc'),w=(c?c.clientWidth:0)+16;return w>16?Math.max(0,Math.min(4,Math.round(e.scrollLeft/w))):0}
function cs(d){const e=$('#cards'),c=e.querySelector('.sc');e.scrollBy({left:d*(c.clientWidth+16),behavior:'smooth'})}
function dl(){const i=cardIdx(),c=document.querySelectorAll('.sc')[i];c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-wrapped-card-'+(i+1)+'.png';a.click()})}
const OPT=Object.assign({range:'all',music:'on',fx:localStorage.getItem('fxmode')||'varied',art:true,morph:false,beat:false,kin:false},JSON.parse(localStorage.getItem('nd2')||'{}'));
const saveOpt=()=>localStorage.setItem('nd2',JSON.stringify(OPT)),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PALS=[['#ff0080','#7928ca','#00c6ff'],['#f7971e','#d4145a','#ff0080'],['#11998e','#38ef7d','#0072ff'],['#8e2de2','#4a00e0','#ff0080'],['#ee0979','#ff6a00','#f7971e'],['#00c6ff','#0072ff','#7928ca']];
let ht=null;function homeLoop(on){clearInterval(ht);if(on){const f=()=>{L.tgt=PALS[Math.floor(Math.random()*PALS.length)].map(hx);setFx(L,LIB[Math.floor(Math.random()*LIB.length)])};f();ht=setInterval(f,7000)}}
function pane(n){[1,2,3].forEach(i=>$('#p'+i).style.display=i===n?'block':'none');document.querySelectorAll('#stp b').forEach((b,i)=>b.classList.toggle('on',i<n))}
function syncSeg(){document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===OPT[g.dataset.k])))}
const helpHtml=()=>`<p>This page is on HTTPS, and browsers treat requests to a plain http server as mixed content. You have three ways to deal with that.</p><p><b>A. Allow it in the browser.</b> Recent Chrome asks permission to reach your local network, and Allow lifts the mixed content block for those requests. Otherwise open the lock icon, then Site settings, and set Insecure content to Allow. This is per browser.</p><p><b>B. Serve Navidrome over HTTPS</b> with a reverse proxy and a real certificate, such as Caddy, Nginx Proxy Manager or Tailscale HTTPS.</p><p><b>C. Run this page locally</b> on http://localhost, which browsers treat as trustworthy.</p><p><b>CORS.</b> Whichever you pick, your server must allow this site. Add this header in the proxy (${esc(location.origin)}):</p><pre>Caddy:\n  header Access-Control-Allow-Origin ${esc(location.origin)}\n\nNginx:\n  add_header Access-Control-Allow-Origin ${esc(location.origin)} always;</pre><p>Enter the full address, for example https://music.example.com, with nothing after it.</p>`;
function readCfg(){cfg={url:$('#u').value.trim(),user:$('#n').value.trim(),pass:$('#p').value}}
async function diag(){const out=[];let url;try{url=new URL(cfg.url)}catch(e){return{ok:false,out:[['bad','That does not look like a full address. Start with https:// or http://']]}}
const local=['localhost','127.0.0.1'].includes(url.hostname),mixed=location.protocol==='https:'&&url.protocol==='http:'&&!local;
out.push(['ok',url.protocol==='https:'?'Secure connection (HTTPS)':'Plain http connection']);
if(mixed)out.push(['info','This page is HTTPS and your server is plain http. If the browser asks to access devices on your local network, choose Allow.']);
try{await api('ping');out.push(['ok','Server reachable and cross-origin access allowed']);out.push(['ok','Logged in as '+cfg.user])}
catch(e){let m=e.message||'Login failed',help=false;if(e instanceof TypeError){m=mixed?'The browser blocked the request or the server could not be reached. For an http server, open the lock icon in the address bar, choose Site settings, and set Local network access (or Insecure content) to Allow, then reload. Otherwise check the address and CORS.':'Could not reach the server. It may be offline, unreachable from this device, or blocking cross-origin requests (CORS).';help=true}else if(e.name==='SyntaxError'){m='The server answered, but not with Navidrome data. Check the address and remove any path such as /app.';help=true}out.push(['bad',m]);return{ok:false,out,help}}
return{ok:true,out}}
async function connect(){demo=false;readCfg();const b=$('#go1');b.disabled=true;b.textContent='Checking...';$('#diag').innerHTML='';const r=await diag();$('#diag').innerHTML=r.out.map(o=>`<div class='${o[0]}'>${esc(o[1])}</div>`).join('');if(r.help)$('#help').open=true;b.disabled=false;b.textContent=r.ok?'Continue':'Try again';
if(r.ok){localStorage.setItem('nd',JSON.stringify({url:cfg.url,user:cfg.user,rm:$('#rm').checked}));if($('#rm').checked)localStorage.setItem('ndp',hex(cfg.pass));else localStorage.removeItem('ndp');await sleep(600);pane(2)}}
function demoSongs(){const r=mulb(42),A=['Neon Harbor','Velvet Static','Paper Satellites','Glass Orchard','Midnight Cartographers','The Quiet Engines','Solar Lanterns','Cobalt Parade'],G=['Synthwave','Indie Rock','Electronic','Dream Pop','Alt Rock','Ambient'],W1=['Echoes','Neon','Paper','Hollow','Golden','Static','Velvet','Lunar','Wild','Silver'],W2=['Skyline','Heart','Signal','Garden','Motion','Static','Tides','Parade','Machine','Lights'],out=[];let id=1;
A.forEach((a,ai)=>{const na=2+Math.floor(r()*2);for(let al=0;al<na;al++){const alb=W1[Math.floor(r()*10)]+' '+W2[Math.floor(r()*10)],nt=6+Math.floor(r()*5);for(let t=0;t<nt;t++)out.push({id:'d'+id++,title:W1[Math.floor(r()*10)]+' '+W2[Math.floor(r()*10)],artist:a,album:alb,genre:G[(ai+al)%G.length],year:1985+Math.floor(r()*40),duration:150+Math.floor(r()*150),playCount:Math.floor(Math.pow(r(),3)*90)})}});return out.filter(s=>s.playCount>0)}
function setSteps(k){document.querySelectorAll('#sl li').forEach((li,i)=>{li.className=i<k?'done':i===k?'act':''})}
async function buildIt(){pane(3);$('#ready').style.display='none';$('#prog').style.display='block';$('#perr').textContent='';$('#pback').style.display='none';setSteps(0);$('#ptxt').textContent='';const pb=$('#pb i');pb.style.width='3%';
try{let songs;if(demo){await sleep(300);setSteps(1);songs=demoSongs();pb.style.width='60%';await sleep(500)}else{await api('ping');setSteps(1);let total=0;try{const s=await api('getScanStatus');total=(s.scanStatus&&s.scanStatus.count)||0}catch(e){}
songs=[];let off=0;const q=String.fromCharCode(34).repeat(2);while(true){const j=await api('search3',{query:q,songCount:500,songOffset:off,artistCount:0,albumCount:0});const s=(j.searchResult3&&j.searchResult3.song)||[];songs.push(...s);off+=500;$('#ptxt').textContent=songs.length.toLocaleString()+' tracks read';pb.style.width=Math.min(90,total?songs.length/total*90:Math.min(80,songs.length/150))+'%';if(s.length<500)break}}
setSteps(2);const yr=new Date().getFullYear();songs=songs.filter(s=>s.playCount>0&&(OPT.range!=='year'||(s.played&&new Date(s.played).getFullYear()===yr)));
if(!songs.length)throw new Error(OPT.range==='year'?'No tracks were played this year. Go back and choose All time.':'No played tracks found. Play some music in Navidrome first.');
pb.style.width='100%';await sleep(300);setSteps(4);const hrs=Math.round(songs.reduce((a,s)=>a+s.playCount*(s.duration||0),0)/3600);pending={songs,yr};
$('#t1').textContent=songs.length.toLocaleString();$('#t2').textContent=new Set(songs.map(s=>s.artist)).size.toLocaleString();$('#t3').textContent=hrs.toLocaleString();$('#prog').style.display='none';$('#ready').style.display='block'}
catch(e){$('#perr').textContent=(e&&e.message)||'Something went wrong';$('#pback').style.display='block'}}
function playNow(){if(!pending)return;if(LP.mode!==!!OPT.beat){LP.a.forEach(a=>{clearInterval(a._f);a.pause();a.removeAttribute('src')});LP.a=[new Audio(),new Audio()];LP.mode=!!OPT.beat}$('#home').style.display='none';homeOn=false;homeLoop(false);muted=OPT.music==='off';$('#mute').textContent=muted?'Sound off':'Sound on';L.mode=OPT.fx;fxLabel();build(pending.songs,pending.yr);$('#mute').style.display='block';$('#lst').style.display='block';$('#ctl').style.display='block'}
function goHome(){if(rec)return;closeDr();LP.a.forEach(a=>{clearInterval(a._f);a.pause()});curSong=null;cur=-1;S=[];pending=null;$('#stage').innerHTML='';$('#bars').innerHTML='';['#chip','#mute','#lst','#ctl'].forEach(s=>$(s).style.display='none');$('#fxn').textContent='';$('#vo').style.display='none';STG.style.transform='';homeOn=true;$('#home').style.display='flex';pane(1);homeLoop(true)}
function init(){const sv=JSON.parse(localStorage.getItem('nd')||'{}');$('#u').value=sv.url||'';$('#n').value=sv.user||'';if(sv.rm){$('#rm').checked=true;try{const h=localStorage.getItem('ndp')||'';if(h)$('#p').value=new TextDecoder().decode(Uint8Array.from(h.match(/../g).map(x=>parseInt(x,16))))}catch(e){}}
L.mode=OPT.fx;fxLabel();syncSeg();$('#helpbody').innerHTML=helpHtml();
document.querySelectorAll('.seg[data-k]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;OPT[g.dataset.k]=b.dataset.v;if(g.dataset.k==='fx'){L.mode=b.dataset.v;localStorage.setItem('fxmode',L.mode);fxLabel()}saveOpt();syncSeg()}));
document.querySelectorAll('#dbg input[data-o]').forEach(i=>{i.checked=!!OPT[i.dataset.o];i.onchange=()=>{OPT[i.dataset.o]=i.checked;saveOpt()}});
$('#drt').onclick=e=>{const b=e.target.closest('button');if(!b)return;DR.t=b.dataset.v;drRender()};
$('#drn').onclick=e=>{const b=e.target.closest('button');if(!b)return;DR.n=+b.dataset.v;drRender()};
$('#drl').onclick=e=>{const r=e.target.closest('.row');if(r&&ID[r.dataset.id])play(ID[r.dataset.id])};
$('#dr').onclick=e=>{if(e.target.id==='dr')closeDr()};
$('#go1').onclick=()=>{if($('#go1').textContent==='Continue'&&!$('#diag').querySelector('.bad')){pane(2);return}connect()};
$('#demo').onclick=()=>{demo=true;cfg={url:'',user:'demo',pass:''};pane(2)};
$('#back2').onclick=()=>{demo=false;pane(1)};$('#go2').onclick=buildIt;$('#pback').onclick=()=>pane(2);$('#playbtn').onclick=playNow;
$('#pwb').onclick=()=>{const p=$('#p');p.type=p.type==='password'?'text':'password';$('#pwb').textContent=p.type==='password'?'Show':'Hide'};
['#u','#n','#p'].forEach(s=>$(s).addEventListener('input',()=>{$('#go1').textContent='Connect';$('#diag').innerHTML=''}));
$('#home').addEventListener('keydown',e=>{if(e.key!=='Enter')return;const v=n=>$('#p'+n).style.display==='block';if(v(1))$('#go1').click();else if(v(2))$('#go2').click();else if(v(3)&&$('#ready').style.display==='block')$('#playbtn').click()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
pane(1);homeLoop(true)}
init();
