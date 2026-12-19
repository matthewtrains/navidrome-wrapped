// Redesign story structure: countdown reveals and tighter pacing.
// Runs after every other extraSlides wrapper, so it sees the finished slide list.
(function(){
const at=(list,title)=>list.findIndex(s=>s.items[0]&&s.items[0].t===title);
const accent=()=>OPT.style==='wrapped'&&window.wrappedLook?wrappedLook().c[1]:'#ffffff';

// Countdown card: a huge outlined rank number with the cover tucked over it.
HT.rank=it=>{const s=it.s;return `<div class="rank"><span class="rank-n">${it.n}</span>${s.coverArt?`<img class="rank-art" alt="" src="${esc(art(s.coverArt,600))}">`:`<div class="rank-art"></div>`}<b>${esc(s.title)}</b><small>${esc(s.artist)} · ${s.playCount.toLocaleString()} plays</small></div>`};
const css=document.createElement('style');css.textContent=`
.rank{position:relative;width:min(84vw,44vh,420px);margin:0 auto;text-align:left}
.rank-n{display:block;position:relative;z-index:0;font-size:min(52vw,30vh,300px);font-weight:900;line-height:.78;letter-spacing:-.06em;color:transparent;-webkit-text-stroke:max(2px,.55vw) var(--wr2,#fff);margin-bottom:-.3em;animation:rkn 1s cubic-bezier(.2,.9,.2,1) both}
body:not(.wr) .rank-n{-webkit-text-stroke-color:#fff}
.rank-art{position:relative;z-index:1;display:block;width:72%;aspect-ratio:1;margin-left:auto;border-radius:14px;object-fit:cover;box-shadow:0 20px 50px #000a;background:#fff2;animation:rka .9s .15s cubic-bezier(.2,.9,.2,1) both}
.rank b{display:block;margin-top:14px;font-size:clamp(1.4rem,6vw,2.2rem);font-weight:900;letter-spacing:-.03em;line-height:1.05}
.rank small{display:block;margin-top:4px;opacity:.8;font-size:1rem}
@keyframes rkn{from{opacity:0;transform:translateX(-30%) scale(1.3)}}
@keyframes rka{from{opacity:0;transform:translateY(40px) rotate(-6deg)}}
@media(prefers-reduced-motion:reduce){.rank-n,.rank-art{animation:none}}`;document.head.appendChild(css);

// The same card for MP4 export.
function drawRank(c,sl,p){const it=sl.items.find(i=>i.k==='rank'),s=it.s,kick=sl.items.find(i=>i.k==='h2'),a=ez(p/700),b=ez((p-150)/800);
 c.save();c.fillStyle='rgba(0,0,10,.24)';c.fillRect(0,0,VW,VH);c.textBaseline='top';
 if(kick){c.globalAlpha=a;c.fillStyle=OPT.style==='wrapped'&&window.wrappedLook?wrappedLook().c[0]:'#fff';c.font='800 40px system-ui';c.textAlign='center';c.letterSpacing='6px';c.fillText(String(kick.t).toUpperCase(),VW/2,300);c.letterSpacing='0px'}
 c.globalAlpha=a;c.textAlign='left';c.font='900 620px system-ui';c.lineWidth=10;c.strokeStyle=accent();c.strokeText(String(it.n),110-(1-a)*260,380);
 const im=s.coverArt?IM[art(s.coverArt,600*RS)]:null,x=360,y=780+(1-b)*60;c.globalAlpha=b;c.save();c.translate(x+310,y+310);c.rotate((1-b)*-.1);imgR(c,im,-310,-310,620,620,30);c.restore();
 c.fillStyle='#fff';c.font='900 84px system-ui';c.fillText(fit(c,s.title,860),110,1450);c.globalAlpha=b*.8;c.font='44px system-ui';c.fillText(fit(c,s.artist+' · '+s.playCount.toLocaleString()+' plays',860),110,1560);
 c.restore()}
const prevRender=renderSlide;
renderSlide=function(c,sl,p){if(sl.items.some(i=>i.k==='rank'))return drawRank(c,sl,p);return prevRender(c,sl,p)};

// #5 to #2 as quick reveals right before the number one song. The list slide is retired.
function countdown(list,D){
 const old=at(list,'Top Songs');if(old>=0)list.splice(old,1);
 const one=at(list,'Your number one song');if(one<0||D.T.length<2)return;
 const reveals=D.T.slice(1,5).map((s,j)=>({m:'h',p:['#ff0080','#7928ca','#00c6ff'],s,dur:4500,motif:'tunnel',items:[{k:'h2',t:'Your top songs'},{k:'rank',n:j+2,s}]})).reverse();
 list.splice(one,0,...reveals)}

// Guess first: three artist choices before the top artist reveal.
HT.guess=it=>`<div class="guess">${it.opts.map(n=>`<button type="button" data-g="${esc(n)}">${esc(n)}</button>`).join('')}</div><p class="guess-msg" aria-live="polite"></p>`;
css.textContent+=`.guess{display:flex;flex-direction:column;gap:10px;width:min(86vw,420px);margin:0 auto}
.guess button{margin:0;width:100%;padding:.95em 1.2em;font:inherit;font-size:1.05rem;font-weight:800;border-radius:16px;background:#ffffffeb;color:#111;transition:transform .2s,background .25s,opacity .25s}
.guess button:hover{transform:translateY(-2px)}.guess.done button{pointer-events:none}.guess.done button:not(.ok){opacity:.35}
.guess button.ok{background:var(--wr3,#3dffb5);color:#111;transform:scale(1.04)}.guess button.no{background:#ff4d6d;color:#fff;opacity:.85!important}
.guess-msg{min-height:1.4em;font-weight:700;font-size:1.1rem;margin:4px 0 0}`;
document.addEventListener('click',e=>{const b=e.target.closest('.guess button');if(!b)return;const box=b.parentElement,sl=S[cur],it=sl&&sl.items.find(i=>i.k==='guess');if(!it||box.classList.contains('done'))return;
 box.classList.add('done');const right=b.dataset.g===it.ans;box.querySelectorAll('button').forEach(x=>{if(x.dataset.g===it.ans)x.classList.add('ok')});if(!right)b.classList.add('no');
 box.nextElementSibling.textContent=right?'Nailed it. You know yourself.':'Close. Let’s see who it really was.';hap(right?[10,40,10]:20);
 const at0=cur;setTimeout(()=>{if(cur===at0)go(1)},1700)});
function drawGuess(c,sl,p){const it=sl.items.find(i=>i.k==='guess'),a=ez(p/700),rev=p>3600,P=OPT.style==='wrapped'&&window.wrappedLook?wrappedLook().c:['#fff','#fff','#3dffb5'];
 c.save();c.fillStyle='rgba(0,0,10,.24)';c.fillRect(0,0,VW,VH);c.textAlign='center';c.textBaseline='top';c.globalAlpha=a;
 c.fillStyle=OPT.style==='wrapped'?P[0]:'#fff';c.font='800 40px system-ui';c.letterSpacing='6px';c.fillText('QUICK QUESTION',VW/2,560);c.letterSpacing='0px';
 c.fillStyle='#fff';c.font='900 92px system-ui';wrap(c,'Who was your top artist?',900).forEach((l,j)=>c.fillText(l,VW/2,640+j*104));
 it.opts.forEach((n,j)=>{const y=930+j*170,b=ez((p-300-j*150)/600),ok=n===it.ans;c.globalAlpha=b*(rev&&!ok?.35:1);c.fillStyle=rev&&ok?P[2]:'rgba(255,255,255,.92)';rr(c,150,y,780,140,36);c.fill();c.fillStyle='#111';c.font='800 50px system-ui';c.textBaseline='middle';c.fillText(fit(c,n,700),VW/2,y+70);c.textBaseline='top'});
 c.restore()}
const prevRender2=renderSlide;renderSlide=function(c,sl,p){if(sl.items.some(i=>i.k==='guess'))return drawGuess(c,sl,p);return prevRender2(c,sl,p)};
function guessSlide(list,D){const top=at(list,'Your top artist');if(top<0||D.ar.length<3)return;const ans=D.ar[0][0],others=D.ar.slice(1).map(a=>a[0]).sort(()=>Math.random()-.5).slice(0,2),opts=[ans,...others].sort(()=>Math.random()-.5);
 list.splice(top,0,{m:'h',p:['#f7971e','#d4145a','#ff0080'],s:D.T[1]||D.T[0],dur:15000,vdur:6000,motif:'spotlight',items:[{k:'h2',t:'Quick question'},{k:'h1',t:'Who was your top artist?'},{k:'guess',opts,ans}]})}


// Tighter pacing: fold the album list and decade slide away, cap bonus slides at three per year.
const BONUS=s=>s.p&&s.p[0]==='#5033cc'||['Your year as a book','Time machine'].includes(s.items[0]&&s.items[0].t);
function pace(list,D){['Top Albums','Your sound lives in the'].forEach(t=>{const i=at(list,t);if(i>=0)list.splice(i,1)});
 if(list[0])list[0].dur=6000;if(OPT.allBonus)return;
 const idx=list.map((s,i)=>BONUS(s)?i:-1).filter(i=>i>=0);if(idx.length<=3)return;
 const r=mulb(D.yr*977),keep=new Set(idx.map(i=>[r(),i]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]));
 for(let k=idx.length-1;k>=0;k--)if(!keep.has(idx[k]))list.splice(idx[k],1)}

// Twelve listener types instead of six. Every signal comes from Navidrome play counts and tags.
const baseClub=clubOf;
clubOf=function(songs,D,yr){const r=baseClub(songs,D,yr);if(OPT.legacyStory)return r;try{
 const plays=D.plays||1,L=[r.club],w=s=>s.playCount,sum=f=>songs.reduce((n,s)=>n+f(s),0);
 const alb={};songs.forEach(s=>{if(!s.album)return;const k=s.albumId||s.album;(alb[k]=alb[k]||[]).push(w(s))});
 // Album listeners play every track about the same amount; hit pickers have one track far ahead of the rest.
 let ev=0,ep=0;Object.values(alb).filter(a=>a.length>=6).forEach(a=>{a.sort((x,y)=>x-y);const p=a.reduce((x,y)=>x+y,0);ev+=p*a[Math.floor(a.length/2)]/a[a.length-1];ep+=p});
 const albumPlays=ep?ev/ep*(ep/plays):0;
 const timed=songs.filter(s=>s.duration),tp=timed.reduce((n,s)=>n+w(s),0)||1,avg=timed.reduce((n,s)=>n+w(s)*s.duration,0)/tp;
 const ys=songs.filter(s=>s.year>1900).flatMap(s=>Array(Math.min(w(s),50)).fill(s.year)).sort((a,b)=>a-b),iqr=ys.length>8?ys[Math.floor(ys.length*.75)]-ys[Math.floor(ys.length*.25)]:0;
 const gn=(D.ge||[]).filter(g=>g[1]/plays>=.06).length,fanSongs=songs.filter(s=>s.artist===D.ar[0][0]).length;
 const extra=[['The Album Purists','Front to back, no shuffle required.',albumPlays*1.1],
  ['The Genre Hoppers','No single sound can hold you for long.',gn/6.5],
  ['The Marathoners','Long tracks, long sessions, no rush.',timed.length?(avg-300)/200:0],
  ['The Short Attention Span','Get in, hit the hook, next song.',timed.length?(210-avg)/70:0],
  ['The Decade Hoppers','Your playlist spans generations.',iqr/24],
  ['The Superfans','You know the deep cuts of your favorite artist.',fanSongs/35]];
 const all=[...L,...extra];
 all.sort((x,y)=>y[2]-x[2]);const win=all[0];
 return Object.assign({},r,{club:win,scores:all.map(x=>[x[0],+x[2].toFixed(2)])})}catch(e){console.warn('clubs',e);return r}};

// New this year and comeback artists, from the yearly play-count snapshots saved in this browser.
function snapOf(y){try{const b=JSON.parse(localStorage.getItem(snapKey(y)));return b&&b.c?b:null}catch(e){return null}}
function discoverSlides(list,D,yr){if(demo||OPT.hideDiscover||!SNAP.raw.length)return;const p1=snapOf(yr-1);if(!p1)return;const p2=snapOf(yr-2);
 const by={};SNAP.raw.forEach(s=>{const a=by[s.artist]=by[s.artist]||{now:0,y1:0,y2:0,top:null};a.now+=s.playCount;a.y1+=p1.c[s.id]||0;if(p2)a.y2+=p2.c[s.id]||0;if(!a.top||s.playCount>a.top.playCount)a.top=s});
 const A=Object.entries(by),slot=Math.max(0,at(list,'Top Artists')+1)||list.length-1,out=[];
 const fresh=A.filter(([,a])=>a.y1===0&&a.now>=5).sort((x,y)=>y[1].now-x[1].now).slice(0,3);
 if(fresh.length)out.push({m:'h',p:['#00f5a0','#00d9f5','#7928ca'],s:fresh[0][1].top,motif:'confetti',items:[{k:'h2',t:'New this year'},{k:'h1',t:fresh[0][0]},
  {k:'rows',a:fresh.map(([n,a])=>({s:a.top,t:n,sub:a.now.toLocaleString()+' plays since you found them'}))},{k:'h2',t:fresh.length>1?'Your three best discoveries of '+yr+'.':'Your best discovery of '+yr+'.'}]});
 if(p2){const back=A.filter(([,a])=>a.y2>=5&&a.y1-a.y2<=1&&a.now-a.y1>=10).sort((x,y)=>(y[1].now-y[1].y1)-(x[1].now-x[1].y1))[0];
  if(back){const [n,a]=back;out.push({m:'h',p:['#f7971e','#ff0080','#4a00e0'],s:a.top,motif:'pulse',items:[{k:'h2',t:'The comeback'},{k:'h1',t:n},
   {k:'rows',a:[{s:a.top,t:'Silent in '+(yr-1),sub:Math.max(0,a.y1-a.y2)+' plays all year'},{s:a.top,t:'Back in '+yr,sub:(a.now-a.y1).toLocaleString()+' plays and counting'}]},{k:'h2',t:'Some artists never really leave.'}]})}}
 if(out.length)list.splice(slot,0,...out)}
const prevExtra=extraSlides;
extraSlides=function(list,D,songs,yr){prevExtra(list,D,songs,yr);if(OPT.legacyStory)return;try{pace(list,D);countdown(list,D);guessSlide(list,D);discoverSlides(list,D,yr)}catch(e){console.warn('story',e)}};

// Share the visible card through the phone's share sheet, or download it where sharing files is unavailable.
async function shareCard(){const i=cardIdx(),cv=document.querySelectorAll('.sc')[i];if(!cv)return;
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!blob)return;const file=new File([blob],'my-wrapped-'+D.yr+'-'+(i+1)+'.png',{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'My Navidrome Wrapped '+D.yr});return 'shared'}}catch(e){if(e&&e.name==='AbortError')return 'cancelled'}
 dl();return 'downloaded'}
window.shareCard=shareCard;
experiment('hideDiscover','Hide the New this year and comeback slides (they need earlier snapshots)');
experiment('allBonus','Show every enabled bonus slide (normally three per year)');
const prevBtns=HT.btns;HT.btns=it=>prevBtns(it).replace("<button onclick='dl()'>Download card</button>","<button class='shr' onclick='shareCard()'>Share card</button><button onclick='dl()'>Download</button>");
const box=document.getElementById('dbg');
if(box){const row=document.createElement('label');row.className='chk';row.innerHTML='<input type="checkbox" id="legacyStory"> Original story layout (before the redesign)';const input=row.querySelector('input');input.checked=!!OPT.legacyStory;input.onchange=()=>{OPT.legacyStory=input.checked;saveOpt()};box.querySelector('summary').after(row)}
})();
