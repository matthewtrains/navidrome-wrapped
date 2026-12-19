// Redesign: one Wrapped look per year. Every slide shares the same palette and shape
// language, and each background motif matches what the slide is about.
(function(){
const LOOKS=[
 {name:'Afterglow',bg:'#0c0816',c:['#ff4fd8','#ffb000','#3dffb5','#6c5bff']},
 {name:'Signal',bg:'#06111a',c:['#c6ff3d','#2ee6ff','#ff5a36','#f4f1ff']},
 {name:'Bloom',bg:'#140712',c:['#ff7a59','#ffd23f','#ff3d8b','#7cf5ff']},
 {name:'Tide',bg:'#050d1c',c:['#47b4ff','#a2ff6b','#ff6ad5','#ffe66d']},
 {name:'Ember',bg:'#120806',c:['#ff8a00','#ff2e63','#ffe14a','#9b8cff']},
 {name:'Prism',bg:'#0a0a12',c:['#b7ff00','#ff4dff','#00e5c7','#ff9b42']}
];
const yearOf=()=>(D&&D.yr)||new Date().getFullYear();
const look=y=>LOOKS[((y%LOOKS.length)+LOOKS.length)%LOOKS.length];
window.wrappedLook=()=>look(yearOf());
const MOTIFS=['pulse','clock','spotlight','bands','blobs','grooves','tunnel','confetti','dots'];
const NAMES={pulse:'pulse rings',clock:'minute clock',spotlight:'spotlight',bands:'ranked bands',blobs:'genre blobs',grooves:'vinyl grooves',tunnel:'countdown tunnel',confetti:'confetti',dots:'dot wave'};
const rn=i=>((Math.sin(i*127.1+311.7)*43758.5453)%1+1)%1;
const alpha=(hex,a)=>{const n=hx(hex);return 'rgba('+n[0]+','+n[1]+','+n[2]+','+a+')'};
let grain=null;
function grainPattern(c){
 if(!grain){grain=document.createElement('canvas');grain.width=grain.height=160;const g=grain.getContext('2d'),d=g.createImageData(160,160);
  for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=22}g.putImageData(d,0,0)}
 return c.createPattern(grain,'repeat')
}
// Each motif draws into a W x H canvas. P is the year look, k fades it in, s seeds variety.
const DRAW={
 pulse(c,W,H,t,P,s,b,low){const cx=W/2,cy=H*.46,m=Math.max(W,H);const n=low?5:9;
  const rings=[];for(let i=0;i<n;i++)rings.push([((i/n)+t*.00006)%1,i]);rings.sort((x,y)=>y[0]-x[0]);
  for(const [q,i] of rings){const r=q*m*.75*(1+b*.06);c.fillStyle=P.c[(i+Math.floor(s))%4];c.beginPath();c.arc(cx,cy,r,0,6.2832);c.fill();
   c.fillStyle=P.bg;c.beginPath();c.arc(cx,cy,Math.max(0,r-m*.035),0,6.2832);c.fill()}},
 clock(c,W,H,t,P,s,b,low){const cx=W/2,cy=H*.5,R=Math.min(W,H)*.46,a=t*.0004+s;c.lineCap='round';
  for(let i=0;i<60;i++){const ang=i/60*6.2832,l=i%5?R*.06:R*.14;c.strokeStyle=alpha(P.c[3],i%5?.35:.8);c.lineWidth=Math.max(2,R*(i%5?.008:.018));c.beginPath();c.moveTo(cx+Math.cos(ang)*(R-l),cy+Math.sin(ang)*(R-l));c.lineTo(cx+Math.cos(ang)*R,cy+Math.sin(ang)*R);c.stroke()}
  c.fillStyle=alpha(P.c[0],.85);c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R*.82,a,a+1.1+b*.3);c.closePath();c.fill();
  c.strokeStyle=P.c[1];c.lineWidth=R*.05;c.beginPath();c.arc(cx,cy,R*1.12,-1.5708,-1.5708+((t*.00012)%1)*6.2832);c.stroke()},
 spotlight(c,W,H,t,P,s,b,low){const n=3;
  for(let i=0;i<n;i++){const x0=W*(.15+.35*i),sw=Math.sin(t*.0005+i*2+s)*.35,len=H*1.3,w=W*(.28+b*.04);c.save();c.translate(x0,-H*.05);c.rotate(sw);
   const g=c.createLinearGradient(0,0,0,len);g.addColorStop(0,alpha(P.c[i%4],.9));g.addColorStop(1,alpha(P.c[i%4],0));c.fillStyle=g;c.beginPath();c.moveTo(-W*.02,0);c.lineTo(W*.02,0);c.lineTo(w,len);c.lineTo(-w,len);c.closePath();c.fill();c.restore()}
  c.fillStyle=alpha(P.c[1],.55);c.beginPath();c.ellipse(W/2,H*.93,W*.55,H*.06,0,0,6.2832);c.fill()},
 bands(c,W,H,t,P,s,b,low){c.save();c.translate(W/2,H/2);c.rotate(-.35);const n=low?6:9,bh=H*.09;
  for(let i=0;i<n;i++){const y=(i-n/2)*bh*1.25,x=((t*.04*(i%2?1:-1)*(1+i*.1)+rn(i+s)*W)%(W*2))-W;c.fillStyle=P.c[i%4];rr(c,x-W*1.2,y,W*1.6,bh,bh/2);c.fill();rr(c,x+W*.6,y,W*1.6,bh,bh/2);c.fill()}
  c.restore()},
 blobs(c,W,H,t,P,s,b,low){const n=low?4:6,m=Math.min(W,H);
  for(let i=0;i<n;i++){const x=W*(.5+.42*Math.sin(t*.00011*(1+i*.3)+i*2.1+s)),y=H*(.5+.42*Math.cos(t*.00009*(1+i*.2)+i*1.7)),r=m*(.22+.12*rn(i))*(1+b*.08);
   c.fillStyle=P.c[i%4];c.beginPath();for(let j=0;j<=24;j++){const a=j/24*6.2832,rr2=r*(1+.12*Math.sin(a*3+t*.001+i));const px=x+Math.cos(a)*rr2,py=y+Math.sin(a)*rr2;j?c.lineTo(px,py):c.moveTo(px,py)}c.fill()}},
 grooves(c,W,H,t,P,s,b,low){const cx=W/2,cy=H*.88,R=Math.max(W,H)*.62,a=t*.0008;c.fillStyle='#000';c.beginPath();c.arc(cx,cy,R,0,6.2832);c.fill();
  for(let i=0;i<(low?14:28);i++){const r=R*(.25+.75*i/(low?14:28));c.strokeStyle=alpha(P.c[i%4],i%3?.25:.6);c.lineWidth=Math.max(1.5,R*.006);c.beginPath();c.arc(cx,cy,r,a+i*.4,a+i*.4+2.2);c.stroke()}
  c.fillStyle=P.c[Math.floor(s)%4];c.beginPath();c.arc(cx,cy,R*.22,0,6.2832);c.fill();c.fillStyle=P.bg;c.beginPath();c.arc(cx,cy,R*.03,0,6.2832);c.fill()},
 tunnel(c,W,H,t,P,s,b,low){const cx=W/2,cy=H*.45,n=low?6:10,m=Math.max(W,H);c.lineJoin='round';
  for(let i=n-1;i>=0;i--){const q=((i/n)+t*.00025)%1,z=q*q,w=m*1.1*z,h=w*1.1;c.strokeStyle=alpha(P.c[i%4],.25+.7*q);c.lineWidth=Math.max(2,m*.02*z*(1+b));c.save();c.translate(cx,cy);c.rotate(q*.6+s);rr(c,-w/2,-h/2,w,h,w*.18);c.stroke();c.restore()}},
 confetti(c,W,H,t,P,s,b,low){const n=low?30:70,u=Math.min(W,H)/90;
  for(let i=0;i<n;i++){const x=(rn(i+s)*W*1.2+Math.sin(t*.001+i)*u*4)%W,y=((rn(i+50)*H+t*(.05+rn(i+9)*.08)*u)%(H+40*u))-20*u,r=t*.002*(rn(i+3)-.5)*4;
   c.save();c.translate(x,y);c.rotate(r+i);c.fillStyle=P.c[i%4];const k=i%3;if(k===0)c.fillRect(-u*2,-u,u*4,u*2);else if(k===1){c.beginPath();c.arc(0,0,u*1.6,0,6.2832);c.fill()}else{c.beginPath();c.moveTo(0,-u*2);c.lineTo(u*2,u*1.5);c.lineTo(-u*2,u*1.5);c.fill()}c.restore()}},
 dots(c,W,H,t,P,s,b,low){const g=Math.min(W,H)/(low?9:14);
  for(let y=g/2;y<H;y+=g)for(let x=g/2;x<W;x+=g){const w=Math.sin(x*.01+y*.008+t*.0016+s),r=g*(.12+.3*(w*.5+.5))*(1+b*.2);c.fillStyle=P.c[Math.floor((x+y)/g)%4];c.globalAlpha=.25+.6*(w*.5+.5);c.beginPath();c.arc(x,y,r,0,6.2832);c.fill()}c.globalAlpha=1}
};
function motifOf(fx){if(fx&&fx.motif)return fx;const id=fx&&fx.id!=null?Number(fx.id)||1:1;return{motif:MOTIFS[(id-1)%MOTIFS.length],seed:id*.37}}
function layer(c,W,H,t,fx,P,k,b,low){const f=motifOf(fx);c.save();c.globalAlpha=k;DRAW[f.motif](c,W,H,t,P,f.seed||0,b,low);c.restore()}
function wrappedFrame(c,W,H,t,st){
 const low=!!OPT.lowPower;
 if(low&&st===L){if(st.lastW===st.fx&&t-st.lastPaint<80)return;st.lastPaint=t;st.lastW=st.fx}
 const P=look(yearOf()),b=OPT.beat?BEAT.v:0;
 c.save();c.globalCompositeOperation='source-over';c.globalAlpha=1;c.setLineDash([]);c.fillStyle=P.bg;c.fillRect(0,0,W,H);
 let k=st.prev&&!low?Math.min(1,(t-st.t0)/700):1;if(!isFinite(k))k=1;
 if(st.prev&&k<1)layer(c,W,H,t,st.prev,P,1-k,b,low);
 layer(c,W,H,t,st.fx,P,st.prev?k:1,b,low);
 // Keep centered text readable over the brightest shapes.
 const v=c.createRadialGradient(W/2,H*.48,0,W/2,H*.48,Math.max(W,H)*.6);v.addColorStop(0,alpha(P.bg,.62));v.addColorStop(.55,alpha(P.bg,.38));v.addColorStop(1,alpha(P.bg,.1));c.fillStyle=v;c.fillRect(0,0,W,H);
 if(!low){c.fillStyle=grainPattern(c);c.fillRect(0,0,W,H)}
 c.restore()
}
const prevFrame=frame;
frame=function(c,W,H,t,st){if(OPT.style==='wrapped')return wrappedFrame(c,W,H,t,st);return prevFrame(c,W,H,t,st)};

// Pick a motif from what the slide says, unless a slide asked for one.
function guessMotif(sl){const t=(sl.items.find(i=>i.t)||{}).t||'',k=sl.items.map(i=>i.k);
 if(sl.motif)return sl.motif;if(/Your Wrapped|^\d{4}$/.test(t)&&sl===S[0])return 'pulse';
 if(/listened for|minutes/i.test(t))return 'clock';if(/top artist|guess/i.test(t))return 'spotlight';
 if(/genre/i.test(t)||k.includes('gbub')||k.includes('garc')||k.includes('stack'))return 'blobs';
 if(/club|sound lives|personality|decade/i.test(t))return 'grooves';if(k.includes('rank'))return 'tunnel';
 if(/wrap/i.test(t)||k.includes('cards'))return 'confetti';if(k.includes('rows')||/album|song/i.test(t))return 'bands';return 'dots'}
const prevAssign=assignFx;
assignFx=function(){if(OPT.style!=='wrapped')return prevAssign();S.forEach((s,i)=>{const m=guessMotif(s);s.fx={id:9000+i,motif:m,seed:Math.random()*8,name:NAMES[m]}})};
// Home screen cycles through the motifs instead of the classic library.
const prevHome=homeLoop;
homeLoop=function(on){clearInterval(window._wht);if(OPT.style!=='wrapped')return prevHome(on);prevHome(false);if(on){let i=0;const f=()=>{setFx(L,{id:8000+i,motif:MOTIFS[i%MOTIFS.length],seed:i,name:NAMES[MOTIFS[i%MOTIFS.length]]});i++};f();window._wht=setInterval(f,6000)}else clearInterval(window._wht)};

// Kicker labels and heavier headings make every slide read like part of one campaign.
const css=document.createElement('style');css.textContent=`
body.wr .storyBody h1{font-weight:900;letter-spacing:-.045em}
body.wr .storyBody>h2:first-child{text-transform:uppercase;letter-spacing:.16em;font-size:clamp(.8rem,2.6vw,1.05rem);font-weight:800;color:var(--wr1);opacity:1}
body.wr .storyBody .big{color:var(--wr2)}
`;document.head.appendChild(css);
function applyLook(){const on=OPT.style==='wrapped',P=look(yearOf());document.body.classList.toggle('wr',on);document.body.style.setProperty('--wr1',P.c[0]);document.body.style.setProperty('--wr2',P.c[1]);document.body.style.setProperty('--wr3',P.c[2])}
// Poster adds its own interstitial slides for any non-classic style. Keep the Wrapped story lean.
const prevEx=extraSlides;extraSlides=function(a,b,c,d){const s=OPT.style;if(s==='wrapped')OPT.style='classic';try{prevEx(a,b,c,d)}finally{OPT.style=s}};
const prevShow=show;show=function(i){applyLook();return prevShow(i)};

// Add the style to the picker after every style script has run, and make it this branch's default.
function addOption(){const vs=document.getElementById('vstyle');if(!vs)return;if(!vs.querySelector('option[value=wrapped]')){const o=document.createElement('option');o.value='wrapped';o.textContent='Wrapped (one bold look per year), default';vs.prepend(o);[...vs.options].forEach(op=>{if(op.value==='classic')op.textContent='Classic (glow and particles)'})}
 try{if(!localStorage.getItem('rd1')){OPT.style='wrapped';localStorage.setItem('rd1','1');saveOpt()}}catch(e){}
 vs.value=OPT.style;vs.onchange=()=>{OPT.style=vs.value;saveOpt();applyLook();if(homeOn)homeLoop(true)};applyLook();if(homeOn&&OPT.style==='wrapped')homeLoop(true)}
if(document.readyState==='complete')addOption();else addEventListener('load',addOption);
window.__wrapped={LOOKS,MOTIFS,wrappedFrame,guessMotif};
})();
