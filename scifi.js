(function(){
const rn=i=>((Math.sin(i*91.7+3.1)*43758.5453)%1+1)%1;
function scifiFrame(c,W,H,t,st){
st.pal=st.pal.map((q,i)=>q.map((v,k)=>v+(st.tgt[i][k]-v)*st.lr));
const th=theme(st.pal),A=a=>pc(th.a1[0],1,.62,a),B=a=>pc(th.a2[0],1,.6,a),C3=a=>pc(th.a3[0],.9,.55,a),bt=OPT.beat?BEAT.v:0,mn=Math.min(W,H),u=mn/800;
c.globalCompositeOperation='source-over';c.globalAlpha=1;c.setLineDash([]);
const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#010208');g.addColorStop(.6,pc(th.bg[0],.6,.07));g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,W,H);
c.globalCompositeOperation='lighter';
for(let i=0;i<4;i++){const cx=W*(.15+.7*rn(i+10))+Math.sin(t*.00008+i*2)*W*.05,cy=H*(.1+.8*rn(i+20))+Math.cos(t*.00007+i)*H*.04,r=mn*(.55+.3*rn(i+30)),col=[A,B,C3,A][i],ng=c.createRadialGradient(cx,cy,0,cx,cy,r);ng.addColorStop(0,col(.2+bt*.05));ng.addColorStop(1,col(0));c.fillStyle=ng;c.fillRect(cx-r,cy-r,r*2,r*2)}
c.globalCompositeOperation='source-over';
for(let i=0;i<120;i++){const x=rn(i)*W,y=rn(i+500)*H,r=(.5+rn(i+900)*1.5)*u;c.fillStyle='rgba(255,255,255,'+(.2+.7*Math.abs(Math.sin(t*.0013+i*1.7))).toFixed(3)+')';c.fillRect(x,y,r,r)}
const gx=W*.8,gy=H*.2,rot=t*.00006;
c.globalCompositeOperation='lighter';
const cg=c.createRadialGradient(gx,gy,0,gx,gy,mn*.08);cg.addColorStop(0,'rgba(255,255,255,.7)');cg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=cg;c.fillRect(gx-mn*.08,gy-mn*.08,mn*.16,mn*.16);
for(let arm=0;arm<2;arm++)for(let j=0;j<90;j++){const a=j*.17+arm*Math.PI+rot,r=j*mn*.0017,s=(1.2+rn(j+arm*100)*1.4)*u;c.fillStyle=(arm?B:A)((1-j/90)*.85);c.fillRect(gx+Math.cos(a)*r-s/2,gy+Math.sin(a)*r*.5-s/2,s,s)}
c.globalCompositeOperation='source-over';
const px=W*.17,py=H*.8,R=mn*.2,tilt=-.35;
const ring=(from,to)=>{c.lineWidth=R*.2;c.strokeStyle=B(.55);c.beginPath();c.ellipse(px,py,R*1.9,R*.5,tilt,from,to);c.stroke();c.lineWidth=R*.05;c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(px,py,R*1.65,R*.43,tilt,from,to);c.stroke()};
ring(Math.PI,Math.PI*2);
const pg=c.createRadialGradient(px-R*.35,py-R*.35,R*.1,px,py,R);pg.addColorStop(0,'#fff');pg.addColorStop(.25,A(1));pg.addColorStop(1,pc(th.a1[0],.8,.18));c.fillStyle=pg;c.beginPath();c.arc(px,py,R,0,6.2832);c.fill();
c.save();c.beginPath();c.arc(px,py,R,0,6.2832);c.clip();for(let b=0;b<9;b++){const y=py-R+b*R*.23+Math.sin(t*.0004+b)*R*.02;c.fillStyle=(b%2?'rgba(255,255,255,.14)':'rgba(0,0,0,.16)');c.fillRect(px-R,y,R*2,R*.11)}
const sh=c.createRadialGradient(px-R*.5,py-R*.5,R*.4,px+R*.2,py+R*.2,R*1.25);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.85)');c.fillStyle=sh;c.fillRect(px-R,py-R,R*2,R*2);c.restore();
ring(0,Math.PI);
const ma=t*.0003,mx=px+Math.cos(ma)*R*2.5,my=py+Math.sin(ma)*R*.7-R*.6,mr=R*.13;if(Math.sin(ma)>0||Math.abs(mx-px)>R*1.1){const mg=c.createRadialGradient(mx-mr*.3,my-mr*.3,mr*.1,mx,my,mr);mg.addColorStop(0,'#e8e8f0');mg.addColorStop(1,'#4a4a5a');c.fillStyle=mg;c.beginPath();c.arc(mx,my,mr,0,6.2832);c.fill()}
const wx=W*.5,wy=H*.42,fly=t*.00012*(1+bt*3);c.lineCap='round';
for(let i=0;i<70;i++){const ang=rn(i+300)*6.2832,ph=(rn(i+400)+fly)%1,d1=ph*ph*mn*.95,len=mn*(.015+.09*bt+.04*ph)*ph,d2=d1+len;c.strokeStyle=(i%3?'rgba(255,255,255,':'rgba(160,220,255,')+(ph*.9).toFixed(3)+')';c.lineWidth=Math.max(.8,ph*2.2*u);c.beginPath();c.moveTo(wx+Math.cos(ang)*d1,wy+Math.sin(ang)*d1);c.lineTo(wx+Math.cos(ang)*d2,wy+Math.sin(ang)*d2);c.stroke()}
const ck=(t%7000)/7000;if(ck<.2){const pr=ck/.2,hx=W*(1.05-pr*1.2),hy=H*(.08+pr*.3),tl=mn*.3,cgd=c.createLinearGradient(hx,hy,hx+tl,hy-tl*.35);cgd.addColorStop(0,'rgba(255,255,255,.95)');cgd.addColorStop(1,'rgba(255,255,255,0)');c.strokeStyle=cgd;c.lineWidth=3*u;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+tl,hy-tl*.35);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(hx,hy,3.2*u,0,6.2832);c.fill()}
c.globalAlpha=1}
const _fr3=frame;frame=function(c,W,H,t,st){if(OPT.style==='scifi')return scifiFrame(c,W,H,t,st);return _fr3(c,W,H,t,st)};
const _ex3=extraSlides;extraSlides=function(S,D,songs,yr){const s=OPT.style;if(s==='scifi')OPT.style='classic';try{_ex3(S,D,songs,yr)}finally{OPT.style=s}};
try{if(!localStorage.getItem('v15d')){OPT.style='classic';localStorage.setItem('v15d','1');saveOpt()}}catch(e){}
if(!OPT.style)OPT.style='classic';
const vs=document.getElementById('vstyle');if(vs){vs.innerHTML=`<option value='classic'>Classic (glow and particles), default</option><option value='poster'>Poster (flat color and big shapes)</option><option value='scifi'>Space (nebula, planet, warp streaks)</option>`;vs.value=OPT.style;vs.onchange=()=>{OPT.style=vs.value;saveOpt()}}
})();
