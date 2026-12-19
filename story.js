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

const prevExtra=extraSlides;
extraSlides=function(list,D,songs,yr){prevExtra(list,D,songs,yr);if(OPT.legacyStory)return;try{countdown(list,D)}catch(e){console.warn('story',e)}};

// Share the visible card through the phone's share sheet, or download it where sharing files is unavailable.
async function shareCard(){const i=cardIdx(),cv=document.querySelectorAll('.sc')[i];if(!cv)return;
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!blob)return;const file=new File([blob],'my-wrapped-'+D.yr+'-'+(i+1)+'.png',{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'My Navidrome Wrapped '+D.yr});return 'shared'}}catch(e){if(e&&e.name==='AbortError')return 'cancelled'}
 dl();return 'downloaded'}
window.shareCard=shareCard;
const prevBtns=HT.btns;HT.btns=it=>prevBtns(it).replace("<button onclick='dl()'>Download card</button>","<button class='shr' onclick='shareCard()'>Share card</button><button onclick='dl()'>Download</button>");
const box=document.getElementById('dbg');
if(box){const row=document.createElement('label');row.className='chk';row.innerHTML='<input type="checkbox" id="legacyStory"> Original story layout (before the redesign)';const input=row.querySelector('input');input.checked=!!OPT.legacyStory;input.onchange=()=>{OPT.legacyStory=input.checked;saveOpt()};box.querySelector('summary').after(row)}
})();
