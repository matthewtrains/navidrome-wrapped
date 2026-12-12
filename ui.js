let VOL=parseFloat(localStorage.getItem('vol'));if(!(VOL>=0&&VOL<=1))VOL=.9;
const toHex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
function palFromImg(im){try{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,24,24);const d=x.getImageData(0,0,24,24).data,bins={};
for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),sat=mx?(mx-mn)/mx:0,l=(mx+mn)/510;if(l<.12||l>.92)continue;const k=(r>>5)+','+(g>>5)+','+(b>>5),e=bins[k]||(bins[k]={n:0,r:0,g:0,b:0,s:0});e.n++;e.r+=r;e.g+=g;e.b+=b;e.s+=sat}
const arr=Object.values(bins).map(e=>({c:[e.r/e.n,e.g/e.n,e.b/e.n],w:e.n*(.4+e.s/e.n*1.6)})).sort((a,b)=>b.w-a.w),out=[];
for(const e of arr){if(out.every(o=>Math.hypot(o[0]-e.c[0],o[1]-e.c[1],o[2]-e.c[2])>70))out.push(e.c);if(out.length===3)break}
if(!out.length)return null;while(out.length<3)out.push(out[out.length-1].map(v=>Math.min(255,v*.8+30)));
return out.map(c=>{const m=Math.max(...c),f=m<200?200/Math.max(m,1):1;return toHex(c.map(v=>v*f))})}catch(e){return null}}
async function applyArt(){const seen={};for(const sl of S){const s=sl.s;if(!s||!s.coverArt)continue;const u=art(s.coverArt,64);if(!(u in seen)){const im=await imgFor(u);seen[u]=im?palFromImg(im):null}sl.pa=seen[u]}if(cur>=0&&S[cur]&&S[cur].pa)L.tgt=S[cur].pa.map(hx)}
function placePill(el){const b=el.querySelector('button.on'),p=el.querySelector('.pill');if(!b||!p)return;p.style.width=b.offsetWidth+'px';p.style.transform='translateX('+b.offsetLeft+'px)'}
function setTabs(el,v){el.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===String(v)));placePill(el)}
function openDr(){if(!S.length)return;drOpen=true;const d=$('#dr'),c=(S[cur]&&(S[cur].pa||S[cur].p))||['#ff0080'];$('#drp').style.transform='';d.style.setProperty('--a1',c[0]);d.classList.add('open');hap(10);$('#drq').value='';setTabs($('#drt'),DR.t);setTabs($('#drn'),DR.n);drRender();requestAnimationFrame(()=>{placePill($('#drt'));placePill($('#drn'))})}
function closeDr(){drOpen=false;$('#dr').classList.remove('open');$('#drp').style.transform=''}
function drRender(){const n=DR.n,t=DR.t,q=($('#drq').value||'').trim().toLowerCase();let a=[];
if(t==='songs')a=D.ts.slice(0,n).map(s=>({s,t:s.title,sub:s.artist+' - '+s.playCount+' plays',n:s.playCount}));
else if(t==='artists')a=tally(D.songs,s=>s.artist).slice(0,n).map(x=>({s:D.best(s=>s.artist===x[0]),t:x[0],sub:x[1]+' plays',n:x[1]}));
else a=tally(D.songs,s=>s.album&&s.album+'||'+s.artist).slice(0,n).map(x=>{const p=x[0].split('||');return{s:D.best(s=>s.album===p[0]),t:p[0],sub:p[1]+' - '+x[1]+' plays',n:x[1]}});
const mx=a.length?a[0].n:1;a=a.map((r,i)=>({...r,k:i+1})).filter(r=>!q||(r.t+' '+r.sub).toLowerCase().includes(q));
const l=$('#drl');l.classList.remove('swap');void l.offsetWidth;l.classList.add('swap');
l.innerHTML=a.map((r,i)=>`<div class='dri' data-id='${esc(r.s.id)}' style='--i:${Math.min(i,14)};--w:${Math.max(4,r.n/mx*100).toFixed(1)}%'><span class='drk'>${r.k}</span>${img(r.s,96)}<div class='drm'><b>${esc(r.t)}</b><small>${esc(r.sub)}</small><i class='drb'><u></u></i></div><span class='eq'><s></s><s></s><s></s></span></div>`).join('')||'<p class=fine>Nothing matches.</p>';
drMark();l.scrollTop=0}
function drMark(){document.querySelectorAll('.dri').forEach(e=>e.classList.toggle('now',!!curSong&&e.dataset.id===curSong.id))}
function initDrSwipe(){const p=$('#drp'),g=$('#grab');let y0=null,dy=0;g.addEventListener('pointerdown',e=>{if(innerWidth>=900)return;y0=e.clientY;dy=0;p.style.transition='none';try{g.setPointerCapture(e.pointerId)}catch(x){}});
g.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);p.style.transform='translateY('+dy+'px)'});
const en=()=>{if(y0==null)return;y0=null;p.style.transition='';if(dy>120)closeDr();else p.style.transform=''};g.addEventListener('pointerup',en);g.addEventListener('pointercancel',en)}
function volLabel(){const m=$('#mute');if(m)m.textContent=muted||VOL===0?'Muted':VOL<.4?'Low':'Sound'}
function setVol(v,save){VOL=Math.max(0,Math.min(1,v));if(save!==false)localStorage.setItem('vol',String(VOL));const s=$('#vs');if(s){s.value=Math.round(VOL*100);s.style.setProperty('--p',Math.round(VOL*100)+'%')}const a=LP.a[LP.i];if(a&&!a.paused&&!muted){clearInterval(a._f);a.volume=VOL}volLabel()}
function initUI(){setVol(VOL,false);
$('#vs').oninput=e=>{const v=e.target.value/100;if(muted&&v>0)mute();setVol(v)};
$('#drt').onclick=e=>{const b=e.target.closest('button');if(!b)return;DR.t=b.dataset.v;setTabs($('#drt'),DR.t);drRender()};
$('#drn').onclick=e=>{const b=e.target.closest('button');if(!b)return;DR.n=+b.dataset.v;setTabs($('#drn'),DR.n);drRender()};
$('#drq').oninput=()=>drRender();
$('#drl').onclick=e=>{const r=e.target.closest('.dri');if(r&&ID[r.dataset.id]){play(ID[r.dataset.id]);hap(6)}};
$('#dr').onclick=e=>{if(e.target.id==='dr')closeDr()};
initDrSwipe();addEventListener('resize',()=>{if(drOpen){placePill($('#drt'));placePill($('#drn'))}})}
