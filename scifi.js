(function(){
const rn=i=>((Math.sin(i*91.7+3.1)*43758.5453)%1+1)%1;
function scifiFrame(c,W,H,t,st){
st.pal=st.pal.map((q,i)=>q.map((v,k)=>v+(st.tgt[i][k]-v)*st.lr));
const th=theme(st.pal),A=a=>pc(th.a1[0],1,.6,a),B=a=>pc(th.a2[0],1,.62,a),bt=OPT.beat?BEAT.v:0,u=Math.min(W,H)/800,hy=H*.62,bgc=pc(th.bg[0],.7,.12);
c.globalCompositeOperation='source-over';c.globalAlpha=1;c.setLineDash([]);
const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02030a');g.addColorStop(.62,bgc);g.addColorStop(1,'#04050c');c.fillStyle=g;c.fillRect(0,0,W,H);
for(let i=0;i<90;i++){const x=rn(i)*W,y=rn(i+500)*hy,r=(.6+rn(i+900)*1.6)*u;c.fillStyle='rgba(255,255,255,'+(.25+.6*Math.abs(Math.sin(t*.0015+i))).toFixed(3)+')';c.fillRect(x,y,r,r)}
const R=Math.min(W,H*.9)*.24*(1+bt*.05),sx=W/2;
c.save();c.beginPath();c.rect(0,0,W,hy);c.clip();
const sg=c.createLinearGradient(0,hy-R*1.4,0,hy+R*.6);sg.addColorStop(0,B(1));sg.addColorStop(1,A(1));c.fillStyle=sg;c.beginPath();c.arc(sx,hy-R*.2,R,0,6.2832);c.fill();
c.fillStyle=bgc;for(let j=1;j<=6;j++){const h=j*R*.022;c.fillRect(sx-R,hy-j*R*.16-h,R*2,h)}
c.restore();
c.save();c.beginPath();c.rect(0,hy,W,H-hy);c.clip();
const fg=c.createLinearGradient(0,hy,0,H);fg.addColorStop(0,bgc);fg.addColorStop(1,'#04050c');c.fillStyle=fg;c.fillRect(0,hy,W,H-hy);
const f=(t*.0004)%1;c.lineWidth=Math.max(1,1.6*u);
for(let i=0;i<16;i++){const p=(i+f)/16,y=hy+(H-hy)*Math.pow(p,2.3);c.strokeStyle=A(.15+.7*p);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
c.strokeStyle=B(.55);for(let k=-14;k<=14;k++){c.beginPath();c.moveTo(sx+k*W*.02,hy);c.lineTo(sx+k*W*.17,H);c.stroke()}
c.restore();
const hg=c.createLinearGradient(0,hy-H*.07,0,hy+H*.03);hg.addColorStop(0,A(0));hg.addColorStop(.7,A(Math.min(1,.55+bt*.3)));hg.addColorStop(1,A(0));c.fillStyle=hg;c.fillRect(0,hy-H*.07,W,H*.1);
const rx=W*.84,ry=H*.17,rr=Math.min(W,H)*.1;c.lineWidth=Math.max(1,2*u);
c.strokeStyle=A(.45);c.setLineDash([10*u,16*u]);c.lineDashOffset=-t*.02;c.beginPath();c.arc(rx,ry,rr,0,6.2832);c.stroke();
c.strokeStyle=B(.4);c.setLineDash([4*u,10*u]);c.lineDashOffset=t*.03;c.beginPath();c.arc(rx,ry,rr*.72,0,6.2832);c.stroke();
c.setLineDash([]);c.strokeStyle=A(.5);c.beginPath();c.arc(rx,ry,rr*1.15,t*.0006,t*.0006+1.4);c.stroke();
c.fillStyle='rgba(0,0,0,.14)';const sp=Math.max(3,4*u);for(let y=0;y<H;y+=sp*2)c.fillRect(0,y,W,sp);
c.globalAlpha=1}
const _fr3=frame;frame=function(c,W,H,t,st){if(OPT.style==='scifi')return scifiFrame(c,W,H,t,st);return _fr3(c,W,H,t,st)};
const _ex3=extraSlides;extraSlides=function(S,D,songs,yr){const s=OPT.style;if(s==='scifi')OPT.style='classic';try{_ex3(S,D,songs,yr)}finally{OPT.style=s}};
try{if(!localStorage.getItem('v15d')){OPT.style='classic';localStorage.setItem('v15d','1');saveOpt()}}catch(e){}
if(!OPT.style)OPT.style='classic';
const vs=document.getElementById('vstyle');if(vs){vs.innerHTML=`<option value='classic'>Classic (glow and particles), default</option><option value='poster'>Poster (flat color and big shapes)</option><option value='scifi'>Sci-fi (neon grid and HUD rings)</option>`;vs.value=OPT.style;vs.onchange=()=>{OPT.style=vs.value;saveOpt()}}
})();
