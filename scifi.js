(function(){
const rn=i=>((Math.sin(i*91.7+3.1)*43758.5453)%1+1)%1;
const mk=s=>{let a=s>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const hs=v=>{v=String(v);let h=7;for(let i=0;i<v.length;i++)h=(h*31+v.charCodeAt(i))|0;return Math.abs(h)%9973+1};
const RC={};
function recipe(id){if(RC[id])return RC[id];const r=mk(id*7919+13),f=(a,b)=>a+(b-a)*r();
return RC[id]={sd:id*1.37+5,hero:Math.floor(r()*12),side:r()>.5?1:0,hy:f(.15,.85),S:f(.8,1.3),dh:r()<.4?f(-.4,.4):0,nn:2+Math.floor(r()*4),na:f(.12,.3),ns:Math.floor(f(60,200)),ast:r()<.4,sat:r()<.35,astro:r()<.25,warp:r()<.4,stn:r()<.2,ms:r()<.12,pl2:r()<.5,band:r()<.3,nC:1+Math.floor(r()*4),sp:f(.7,1.5),ck:f(5000,12000),pc:[r(),r(),r()],ba:f(0,3.14)}}
function planetBody(c,px,py,R,cols,t,bands){const pg=c.createRadialGradient(px-R*.35,py-R*.35,R*.1,px,py,R);pg.addColorStop(0,cols[0]);pg.addColorStop(.3,cols[1]);pg.addColorStop(1,cols[2]);c.fillStyle=pg;c.beginPath();c.arc(px,py,R,0,6.2832);c.fill();c.save();c.beginPath();c.arc(px,py,R,0,6.2832);c.clip();if(bands)for(let b=0;b<11;b++){const y=py-R+b*R*.19+Math.sin(t*.0004+b)*R*.02;c.fillStyle=b%2?'rgba(255,255,255,.14)':'rgba(0,0,0,.16)';c.fillRect(px-R,y,R*2,R*.1)}const sh=c.createRadialGradient(px-R*.5,py-R*.5,R*.4,px+R*.2,py+R*.2,R*1.25);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.85)');c.fillStyle=sh;c.fillRect(px-R,py-R,R*2,R*2);c.restore()}
function ship(c,type,s,t,A,bt,sd){c.save();c.lineCap='round';
const tr=c.createLinearGradient(-s,0,-s*9,0);tr.addColorStop(0,A(.35));tr.addColorStop(1,A(0));c.strokeStyle=tr;c.lineWidth=s*.22;c.beginPath();c.moveTo(-s,0);c.lineTo(-s*9,0);c.stroke();
const fl=s*(1+.5*Math.sin(t*.03+sd)+bt*.8);
if(type===0){const fg=c.createLinearGradient(-.8*s,0,-.8*s-fl,0);fg.addColorStop(0,A(.95));fg.addColorStop(1,A(0));c.fillStyle=fg;c.beginPath();c.moveTo(-.75*s,-.18*s);c.lineTo(-.75*s-fl,0);c.lineTo(-.75*s,.18*s);c.fill();
const g=c.createLinearGradient(0,-s,0,s);g.addColorStop(0,'#d5deec');g.addColorStop(.5,'#6b7a93');g.addColorStop(1,'#2b3445');c.fillStyle=g;c.beginPath();[[1.2,0],[.2,-.25],[-.6,-.9],[-.85,-.9],[-.5,-.2],[-.8,0],[-.5,.2],[-.85,.9],[-.6,.9],[.2,.25]].forEach((p,i)=>i?c.lineTo(p[0]*s,p[1]*s):c.moveTo(p[0]*s,p[1]*s));c.closePath();c.fill();c.fillStyle='rgba(140,230,255,.9)';c.beginPath();c.ellipse(.35*s,0,.3*s,.1*s,0,0,6.2832);c.fill()}
else if(type===1){for(let j=-1;j<=1;j++){const fg=c.createLinearGradient(-1.5*s,0,-1.5*s-fl,0);fg.addColorStop(0,A(.9));fg.addColorStop(1,A(0));c.fillStyle=fg;c.fillRect(-1.5*s-fl,j*.2*s-.06*s,fl,.12*s)}
const g=c.createLinearGradient(0,-.35*s,0,.35*s);g.addColorStop(0,'#aab4c6');g.addColorStop(1,'#3a4358');c.fillStyle=g;c.beginPath();c.roundRect(-1.5*s,-.35*s,3*s,.7*s,.3*s);c.fill();c.fillStyle='#8892a6';c.beginPath();c.roundRect(-.3*s,-.6*s,.9*s,.3*s,.1*s);c.fill();
for(let i=0;i<10;i++){c.fillStyle='rgba(255,230,140,'+(.5+.5*Math.sin(t*.004+i*1.7+sd)).toFixed(2)+')';c.fillRect(-1.2*s+i*.22*s,-.05*s,.08*s,.08*s)}c.fillStyle=A(.8);c.fillRect(-1.4*s,.15*s,2.7*s,.05*s)}
else if(type===2){const ug=c.createRadialGradient(0,.3*s,0,0,.3*s,s*1.3);ug.addColorStop(0,A(.4));ug.addColorStop(1,A(0));c.fillStyle=ug;c.fillRect(-1.4*s,-s,2.8*s,2.6*s);
const g=c.createLinearGradient(0,-.3*s,0,.3*s);g.addColorStop(0,'#e4e9f2');g.addColorStop(1,'#59647a');c.fillStyle=g;c.beginPath();c.ellipse(0,0,1.1*s,.3*s,0,0,6.2832);c.fill();c.fillStyle='rgba(150,235,255,.55)';c.beginPath();c.ellipse(0,-.12*s,.5*s,.4*s,0,Math.PI,0);c.fill();
for(let i=0;i<7;i++){const on=Math.floor(t*.006+i)%3===0;c.fillStyle=on?'#fff56a':'#ff7ad9';c.beginPath();c.arc((-.85+i*.28)*s,.08*s,.05*s,0,6.2832);c.fill()}}
else if(type===3){const fg=c.createLinearGradient(-.9*s,0,-.9*s-fl*1.3,0);fg.addColorStop(0,'#fff3a0');fg.addColorStop(.4,'#ff9a3c');fg.addColorStop(1,'rgba(255,60,0,0)');c.fillStyle=fg;c.beginPath();c.moveTo(-.9*s,-.22*s);c.lineTo(-.9*s-fl*1.3,0);c.lineTo(-.9*s,.22*s);c.fill();
c.fillStyle='#d92f3a';c.beginPath();c.moveTo(-.5*s,-.35*s);c.lineTo(-1.1*s,-.8*s);c.lineTo(-.9*s,-.35*s);c.moveTo(-.5*s,.35*s);c.lineTo(-1.1*s,.8*s);c.lineTo(-.9*s,.35*s);c.fill();
const g=c.createLinearGradient(0,-.35*s,0,.35*s);g.addColorStop(0,'#fff');g.addColorStop(1,'#aab3c4');c.fillStyle=g;c.beginPath();c.moveTo(1.3*s,0);c.quadraticCurveTo(.6*s,-.38*s,.3*s,-.35*s);c.lineTo(-.9*s,-.35*s);c.lineTo(-.9*s,.35*s);c.lineTo(.3*s,.35*s);c.quadraticCurveTo(.6*s,.38*s,1.3*s,0);c.fill();
c.fillStyle='#d92f3a';c.beginPath();c.moveTo(1.3*s,0);c.quadraticCurveTo(.9*s,-.28*s,.7*s,-.3*s);c.lineTo(.7*s,.3*s);c.quadraticCurveTo(.9*s,.28*s,1.3*s,0);c.fill();c.fillStyle='#5ec8ff';c.beginPath();c.arc(.1*s,0,.17*s,0,6.2832);c.fill()}
else if(type===4){const fg=c.createLinearGradient(-s,0,-s-fl,0);fg.addColorStop(0,'#bfe6ff');fg.addColorStop(1,'rgba(80,140,255,0)');c.fillStyle=fg;c.beginPath();c.moveTo(-s,-.15*s);c.lineTo(-s-fl,0);c.lineTo(-s,.15*s);c.fill();
c.fillStyle='#2a2f3d';c.beginPath();c.moveTo(.3*s,0);c.lineTo(-.9*s,-1*s);c.lineTo(-.9*s,1*s);c.closePath();c.fill();c.fillStyle='#f4f6fa';c.beginPath();c.ellipse(0,0,1.1*s,.28*s,0,0,6.2832);c.fill();c.fillStyle='#1b1f2b';c.beginPath();c.ellipse(.85*s,0,.28*s,.2*s,0,0,6.2832);c.fill();c.fillStyle='#f4f6fa';c.beginPath();c.moveTo(-.6*s,-.2*s);c.lineTo(-1*s,-.7*s);c.lineTo(-.9*s,-.1*s);c.fill()}
else{c.fillStyle='#8a93a6';c.beginPath();c.arc(0,0,.4*s,0,6.2832);c.fill();c.strokeStyle='#cfd6e4';c.lineWidth=s*.08;c.beginPath();c.ellipse(.2*s,0,.15*s,.55*s,0,0,6.2832);c.stroke();c.beginPath();c.moveTo(-.4*s,0);c.lineTo(-1*s,-.5*s);c.moveTo(-.4*s,0);c.lineTo(-1*s,.5*s);c.stroke();c.fillStyle=Math.floor(t*.004)%2?'#ff4a4a':'#552222';c.beginPath();c.arc(-1*s,-.5*s,.1*s,0,6.2832);c.fill()}
c.restore()}
function sat(c,s,t){c.save();c.rotate(Math.sin(t*.0004)*.5);c.fillStyle='#d6b24a';c.fillRect(-.4*s,-.4*s,.8*s,.8*s);for(const d of[-1,1]){const x0=d>0?.5*s:-1.7*s,g=c.createLinearGradient(0,-.3*s,0,.3*s);g.addColorStop(0,'#2a5bd7');g.addColorStop(1,'#1a2f7a');c.fillStyle=g;c.fillRect(x0,-.3*s,1.2*s,.6*s);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=Math.max(.5,s*.03);for(let i=1;i<4;i++){c.beginPath();c.moveTo(x0+i*.3*s,-.3*s);c.lineTo(x0+i*.3*s,.3*s);c.stroke()}}c.fillStyle='#ccd';c.beginPath();c.arc(0,-.4*s,.2*s,Math.PI,0);c.fill();c.restore()}
function astro(c,s,t){c.save();c.rotate(t*.0002);c.strokeStyle='#e8ecf4';c.lineCap='round';c.lineWidth=s*.26;c.beginPath();c.moveTo(-.2*s,.35*s);c.lineTo(-.45*s,.95*s);c.moveTo(.2*s,.35*s);c.lineTo(.5*s,.9*s);c.moveTo(-.35*s,-.1*s);c.lineTo(-.7*s,.3*s);c.moveTo(.35*s,-.1*s);c.lineTo(.7*s,-.3*s);c.stroke();
c.fillStyle='#8c95a8';c.fillRect(-.55*s,-.4*s,.3*s,.7*s);c.fillStyle='#f2f5fa';c.beginPath();c.roundRect(-.35*s,-.45*s,.7*s,.9*s,.25*s);c.fill();c.beginPath();c.arc(0,-.75*s,.38*s,0,6.2832);c.fill();
const vg=c.createLinearGradient(0,-.9*s,0,-.6*s);vg.addColorStop(0,'#3a4a7a');vg.addColorStop(1,'#10152e');c.fillStyle=vg;c.beginPath();c.ellipse(.05*s,-.75*s,.26*s,.2*s,0,0,6.2832);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-.05*s,-.85*s,.1*s,.05*s);c.restore()}
function station(c,s,t){c.save();c.fillStyle='#b9c2d4';c.fillRect(-.12*s,-.9*s,.24*s,1.8*s);for(const d of[-1,1]){c.fillStyle='#2a5bd7';c.fillRect(d>0?.12*s:-1.1*s,-.5*s,.98*s,.18*s);c.fillRect(d>0?.12*s:-1.1*s,.32*s,.98*s,.18*s)}c.strokeStyle='#8c97ad';c.lineWidth=s*.12;c.beginPath();c.ellipse(0,0,.7*s,.7*s,0,0,6.2832);c.stroke();c.lineWidth=s*.04;const a=t*.0005;for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a+i*1.5708)*.7*s,Math.sin(a+i*1.5708)*.7*s);c.stroke()}c.fillStyle='#e9eef8';c.beginPath();c.arc(0,0,.16*s,0,6.2832);c.fill();c.restore()}
function scene(c,W,H,t,rc,th,bt,al){
if(OPT.lowPower){
 rc={...rc,ns:Math.ceil(rc.ns/4),nn:1,nC:0,ast:false,warp:false,band:false};
 t*=.18;bt=0;
}
if(!(al>0))return;
const mn=Math.min(W,H),u=mn/800,sd=rc.sd,dh=rc.dh,hh=h=>(h+dh+1)%1,A=a=>pc(hh(th.a1[0]),1,.62,a),B=a=>pc(hh(th.a2[0]),1,.6,a),C3=a=>pc(hh(th.a3[0]),.9,.55,a),side=rc.side,S=rc.S,hx=side?W*.8:W*.2,hy=H*rc.hy;
c.save();c.globalAlpha=al;c.lineCap='round';
c.globalCompositeOperation='lighter';
for(let i=0;i<rc.nn;i++){const q=sd*.37+i*5.1,cx=W*(.1+.8*rn(q+10))+Math.sin(t*.00008+i*2)*W*.05,cy=H*(.05+.9*rn(q+20))+Math.cos(t*.00007+i)*H*.04,r=mn*(.5+.35*rn(q+30)),col=[A,B,C3][i%3],ng=c.createRadialGradient(cx,cy,0,cx,cy,r);ng.addColorStop(0,col(rc.na+bt*.05));ng.addColorStop(1,col(0));c.fillStyle=ng;c.fillRect(cx-r,cy-r,r*2,r*2)}
if(rc.band){c.save();c.translate(W/2,H/2);c.rotate(rc.ba-1.57);const bh=mn*.35,bg=c.createLinearGradient(0,-bh,0,bh);bg.addColorStop(0,A(0));bg.addColorStop(.5,B(.16));bg.addColorStop(1,A(0));c.fillStyle=bg;c.fillRect(-W,-bh,W*2,bh*2);for(let i=0;i<70;i++){c.fillStyle='rgba(255,255,255,'+(.2+.5*rn(i+sd)).toFixed(2)+')';const s=u*(.6+rn(i+7)*1.2);c.fillRect((rn(i+sd*2)-.5)*W*1.6,(rn(i+sd*3)-.5)*bh*1.6,s,s)}c.restore()}
c.globalCompositeOperation='source-over';
for(let i=0;i<rc.ns;i++){const x=rn(i+sd)*W,y=rn(i+500+sd)*H,r=(.5+rn(i+900)*1.5)*u;c.fillStyle='rgba(255,255,255,'+(.2+.7*Math.abs(Math.sin(t*.0013+i*1.7))).toFixed(3)+')';c.fillRect(x,y,r,r)}
if(rc.pl2){const px=side?W*.15:W*.85,py=H*(rc.hy>.5?.18:.82),R=mn*.05*(.8+rc.pc[0]),h2=rc.pc[1];planetBody(c,px,py,R,[pc(h2,.5,.8),pc(h2,.7,.5),pc(h2,.7,.1)],t,rc.pc[2]>.5)}
const hero=rc.hero;
if(hero===0){const R=mn*.2*S,px=hx,py=hy,tl=side?.35:-.35;
const ring=(f,e)=>{c.lineWidth=R*.2;c.strokeStyle=B(.55);c.beginPath();c.ellipse(px,py,R*1.9,R*.5,tl,f,e);c.stroke();c.lineWidth=R*.05;c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(px,py,R*1.65,R*.43,tl,f,e);c.stroke()};
ring(Math.PI,Math.PI*2);planetBody(c,px,py,R,['#fff',A(1),pc(hh(th.a1[0]),.8,.18)],t,true);ring(0,Math.PI);
const ma=t*.0003,mx=px+Math.cos(ma)*R*2.5,my=py+Math.sin(ma)*R*.7-R*.6,mr=R*.13;if(Math.sin(ma)>0||Math.abs(mx-px)>R*1.1){const mg=c.createRadialGradient(mx-mr*.3,my-mr*.3,mr*.1,mx,my,mr);mg.addColorStop(0,'#e8e8f0');mg.addColorStop(1,'#4a4a5a');c.fillStyle=mg;c.beginPath();c.arc(mx,my,mr,0,6.2832);c.fill()}}
else if(hero===1){const R=Math.max(W*.9,mn*.8),px=W*(.3+.4*rc.pc[0]),py=H*.86+R;const pg=c.createRadialGradient(px,py-R*.8,R*.1,px,py,R);pg.addColorStop(0,'#3d8bff');pg.addColorStop(.5,'#1646a8');pg.addColorStop(1,'#050d2b');c.fillStyle=pg;c.beginPath();c.arc(px,py,R,0,6.2832);c.fill();
c.save();c.beginPath();c.arc(px,py,R,0,6.2832);c.clip();c.fillStyle='rgba(60,170,90,.55)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(px+(rn(sd+i*3)-.5)*R*1.6,py-R*.92+rn(sd+i*7)*R*.14,R*(.1+rn(sd+i)*.15),R*.03,0,0,6.2832);c.fill()}
c.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<7;i++){const cx=((rn(sd+i*5)*W*1.5+t*.01*u*(1+i%3))%(W*1.5))-W*.25;c.beginPath();c.ellipse(cx,py-R*.95+rn(sd+i*9)*R*.12,W*.12,R*.015,0,0,6.2832);c.fill()}c.restore();
c.strokeStyle='rgba(120,190,255,.55)';c.lineWidth=5*u;c.beginPath();c.arc(px,py,R,0,6.2832);c.stroke();c.strokeStyle='rgba(120,190,255,.14)';c.lineWidth=26*u;c.stroke()}
else if(hero===2){const bx=hx,by=hy,r=mn*.07*S;c.globalCompositeOperation='lighter';
for(let i=0;i<14;i++){c.strokeStyle=(i%2?A:B)(.5-i*.03);c.lineWidth=r*.1;c.setLineDash([r*.6,r*.3]);c.lineDashOffset=-t*.02*(1+i*.1);c.beginPath();c.ellipse(bx,by,r*(1.5+i*.16),r*(.4+i*.045),-.3,0,6.2832);c.stroke()}c.setLineDash([]);
const gg=c.createRadialGradient(bx,by,r,bx,by,r*3);gg.addColorStop(0,A(.35));gg.addColorStop(1,A(0));c.fillStyle=gg;c.fillRect(bx-r*3,by-r*3,r*6,r*6);
c.globalCompositeOperation='source-over';c.fillStyle='#000';c.beginPath();c.arc(bx,by,r,0,6.2832);c.fill();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=r*.07;c.beginPath();c.arc(bx,by,r*1.04,0,6.2832);c.stroke()}
else if(hero===3){const sx=hx,sy=hy,r=mn*.1*S;c.globalCompositeOperation='lighter';const g1=c.createRadialGradient(sx,sy,r*.5,sx,sy,mn*.55);g1.addColorStop(0,'rgba(255,210,120,.55)');g1.addColorStop(1,'rgba(255,120,60,0)');c.fillStyle=g1;c.fillRect(sx-mn*.55,sy-mn*.55,mn*1.1,mn*1.1);
c.strokeStyle='rgba(255,220,150,.4)';c.lineWidth=2*u;for(let i=0;i<16;i++){const a=i/16*6.2832+t*.00015,l=r*(1.8+.8*Math.sin(t*.001+i*2));c.beginPath();c.moveTo(sx+Math.cos(a)*r*1.1,sy+Math.sin(a)*r*1.1);c.lineTo(sx+Math.cos(a)*(r+l),sy+Math.sin(a)*(r+l));c.stroke()}
c.globalCompositeOperation='source-over';const g2=c.createRadialGradient(sx-r*.3,sy-r*.3,r*.1,sx,sy,r);g2.addColorStop(0,'#fff8d6');g2.addColorStop(1,'#ffb347');c.fillStyle=g2;c.beginPath();c.arc(sx,sy,r,0,6.2832);c.fill()}
else if(hero===4){const gx=hx,gy=hy,rot=t*.00006,k=S;c.globalCompositeOperation='lighter';const cg=c.createRadialGradient(gx,gy,0,gx,gy,mn*.12*k);cg.addColorStop(0,'rgba(255,255,255,.8)');cg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=cg;c.fillRect(gx-mn*.12*k,gy-mn*.12*k,mn*.24*k,mn*.24*k);
for(let arm=0;arm<3;arm++)for(let j=0;j<110;j+=OPT.lowPower?4:1){const a=j*.15+arm*2.0944+rot,r=j*mn*.0033*k,s=(1.2+rn(j+arm*100)*1.6)*u;c.fillStyle=(arm%2?B:A)((1-j/110)*.85);c.fillRect(gx+Math.cos(a)*r-s/2,gy+Math.sin(a)*r*.5-s/2,s,s)}c.globalCompositeOperation='source-over'}
else if(hero===5){const R=mn*.2*S,px=hx,py=hy;planetBody(c,px,py,R,['#ffb27a','#c2411b','#2a0b06'],t,false);c.save();c.beginPath();c.arc(px,py,R,0,6.2832);c.clip();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,170,60,'+(.55+.2*Math.sin(t*.003)).toFixed(2)+')';c.lineWidth=R*.025;for(let i=0;i<9;i++){let x=px+(rn(sd+i)-.5)*R,y=py+(rn(sd+i+9)-.5)*R;c.beginPath();c.moveTo(x,y);for(let j=0;j<6;j++){x+=(rn(sd+i*7+j)-.5)*R*.5;y+=(rn(sd+i*5+j+3)-.5)*R*.5;c.lineTo(x,y)}c.stroke()}c.restore();c.strokeStyle='rgba(255,100,40,.45)';c.lineWidth=R*.05;c.beginPath();c.arc(px,py,R,0,6.2832);c.stroke()}
else if(hero===6){const R=mn*.2*S,px=hx,py=hy;planetBody(c,px,py,R,['#f4f4f6','#9a9aa8','#2e2e3a'],t,false);c.save();c.beginPath();c.arc(px,py,R,0,6.2832);c.clip();for(let i=0;i<14;i++){const cx=px+(rn(sd+i)-.5)*R*1.6,cy=py+(rn(sd+i+20)-.5)*R*1.6,cr=R*(.05+rn(sd+i+40)*.12);c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.arc(cx,cy,cr,0,6.2832);c.fill();c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=cr*.2;c.beginPath();c.arc(cx,cy,cr,2.4,4.6);c.stroke()}c.restore()}
else if(hero===7){const cx=hx,cy=hy,r0=mn*.12*S,a=t*.0004;c.globalCompositeOperation='lighter';[[0,mn*.07*S,'255,230,170'],[3.1416,mn*.045*S,'150,190,255']].forEach(q=>{const x=cx+Math.cos(a+q[0])*r0,y=cy+Math.sin(a+q[0])*r0*.45,r=q[1],g=c.createRadialGradient(x,y,r*.3,x,y,r*4);g.addColorStop(0,'rgba('+q[2]+',.7)');g.addColorStop(1,'rgba('+q[2]+',0)');c.fillStyle=g;c.fillRect(x-r*4,y-r*4,r*8,r*8);c.fillStyle='#fff';c.beginPath();c.arc(x,y,r,0,6.2832);c.fill()});c.globalCompositeOperation='source-over'}
else if(hero===8){const cx=hx,cy=hy,r=mn*.02*S,a=t*.002;c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const q=((t*.0003+i/3)%1);c.strokeStyle=B((1-q)*.4);c.lineWidth=2*u;c.beginPath();c.arc(cx,cy,q*mn*.25*S,0,6.2832);c.stroke()}
for(let b=0;b<2;b++){const ang=a+b*3.1416,L=mn*.7,g=c.createLinearGradient(cx,cy,cx+Math.cos(ang)*L,cy+Math.sin(ang)*L);g.addColorStop(0,A(.7));g.addColorStop(1,A(0));c.fillStyle=g;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ang-.05)*L,cy+Math.sin(ang-.05)*L);c.lineTo(cx+Math.cos(ang+.05)*L,cy+Math.sin(ang+.05)*L);c.closePath();c.fill()}
const g=c.createRadialGradient(cx,cy,0,cx,cy,r*6);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(cx-r*6,cy-r*6,r*12,r*12);c.globalCompositeOperation='source-over'}
else if(hero===9){const cx=hx,cy=hy,m=mn*.4*S;c.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const q=((i/16+t*.0002)%1),r=q*q*m+mn*.01,rot=t*.0005+i*.4;c.strokeStyle=(i%2?A:B)(q*.8);c.lineWidth=Math.max(1,q*5*u);c.beginPath();c.arc(cx,cy,r,rot,rot+4.5);c.stroke()}c.globalCompositeOperation='source-over';const g=c.createRadialGradient(cx,cy,0,cx,cy,mn*.05);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(cx-mn*.05,cy-mn*.05,mn*.1,mn*.1)}
else if(hero===10){const cx=hx,cy=hy;c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const q=((t*.00008+i*.33)%1),R=q*mn*.35*S;c.strokeStyle=B((1-q)*.5);c.lineWidth=Math.max(1,mn*.02*(1-q));c.beginPath();c.arc(cx,cy,R,0,6.2832);c.stroke();for(let j=0;j<50;j++){const a=rn(j+i*60+sd)*6.2832,rr=R*(.85+.3*rn(j+i*13)),s=u*(1+2*rn(j));c.fillStyle=A(.5*(1-q));c.fillRect(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,s,s)}}const g=c.createRadialGradient(cx,cy,0,cx,cy,mn*.06);g.addColorStop(0,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(cx-mn*.06,cy-mn*.06,mn*.12,mn*.12);c.globalCompositeOperation='source-over'}
else{const R=mn*.26*S,px=hx,py=hy;planetBody(c,px,py,R,['#ffe7c2','#c9803f','#3a2210'],t,true);c.save();c.beginPath();c.arc(px,py,R,0,6.2832);c.clip();c.fillStyle='rgba(190,60,40,.75)';c.beginPath();c.ellipse(px+R*.2,py+R*.25,R*.22,R*.12,0,0,6.2832);c.fill();c.strokeStyle='rgba(255,230,200,.5)';c.lineWidth=R*.02;c.stroke();c.restore();for(let i=0;i<3;i++){const a=t*.0004*(1+i*.6)+i*2,mx=px+Math.cos(a)*R*(1.4+i*.35),my=py+Math.sin(a)*R*(.25+i*.08),mr=R*(.06+i*.02);c.fillStyle=['#d8d2c6','#9aa7b8','#c9a98a'][i];c.beginPath();c.arc(mx,my,mr,0,6.2832);c.fill()}}
if(rc.ast){for(let i=0;i<9;i++){const x=((rn(i+sd)*W+t*(.008+rn(i+3)*.02)*u*8)%(W+240))-120,y=H*(.5+.35*rn(i+9+sd)),r=u*(6+rn(i+20)*16),rt=t*.0004*(rn(i+30)-.5)*4;c.save();c.translate(x,y);c.rotate(rt);const ag=c.createLinearGradient(-r,-r,r,r);ag.addColorStop(0,'#9a8f84');ag.addColorStop(1,'#3b3631');c.fillStyle=ag;c.beginPath();for(let v=0;v<8;v++){const a=v/8*6.2832,rr=r*(.7+.4*rn(i*9+v));v?c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fill();c.restore()}}
if(rc.sat){const x=((t*.012*u*8+rn(sd)*W)%(W+300))-150;c.save();c.translate(x,H*(.08+.1*rn(sd+6)));sat(c,u*14,t);c.restore()}
if(rc.stn){const x=W*(1.1-((t*.00004*rc.sp+rn(sd+3))%1)*1.3);c.save();c.translate(x,H*(.25+.5*rn(sd+4)));station(c,u*40,t);c.restore()}
if(rc.astro){c.save();c.translate(W*(.15+.7*rn(sd+8))+Math.sin(t*.0003)*W*.04,H*(.2+.6*rn(sd+9))+Math.cos(t*.00025)*H*.03);astro(c,u*22,t);c.restore()}
if(rc.warp){const wx=W*.5,wy=H*.42,fly=t*.00012*(1+bt*3);for(let i=0;i<60;i++){const ang=rn(i+300)*6.2832,ph=(rn(i+400)+fly)%1,d1=ph*ph*mn*.95,d2=d1+mn*(.015+.09*bt+.04*ph)*ph;c.strokeStyle=(i%3?'rgba(255,255,255,':'rgba(160,220,255,')+(ph*.9).toFixed(3)+')';c.lineWidth=Math.max(.8,ph*2.2*u);c.beginPath();c.moveTo(wx+Math.cos(ang)*d1,wy+Math.sin(ang)*d1);c.lineTo(wx+Math.cos(ang)*d2,wy+Math.sin(ang)*d2);c.stroke()}}
if(rc.ms){const x=W*(1.3-((t*.00002*rc.sp+rn(sd+5))%1)*1.7),y=H*(.12+.2*rn(sd+6));c.save();c.globalAlpha=al*.6;c.translate(x,y);c.scale(-1,1);ship(c,2,mn*.22,t,A,bt,sd);c.restore()}
for(let k=0;k<rc.nC;k++){const P=(9000+rn(sd+k*11)*6000)/rc.sp,off=rn(sd*3+k)*P,tt=t+off,n=Math.floor(tt/P),loc=(tt%P)/P;if(loc>.6)continue;const pr=loc/.6,dir=rn(sd*7+k*13+n)>.5?1:-1,y0=H*(.1+.8*rn(sd*5+k*3+n)),sl=(rn(sd*11+k+n*3)-.5)*.5,x=dir>0?-.2*W+pr*1.4*W:1.2*W-pr*1.4*W,y=y0+(pr-.5)*H*sl,ty=Math.floor(rn(sd+k*17+n*5)*6),s=mn*(.03+.05*rn(sd+k+n*9));
c.save();c.translate(x,y);if(ty===2){c.rotate(Math.sin(t*.002+k)*.06);if(dir<0)c.scale(-1,1)}else{c.scale(dir,1);c.rotate(Math.atan2(H*sl,1.4*W))}ship(c,ty,s,t,A,bt,sd+k);c.restore()}
const ck=((t+rn(sd)*rc.ck)%rc.ck)/rc.ck;if(ck<.2*7000/rc.ck+.03){const pr=Math.min(1,ck/(.2*7000/rc.ck+.03)),hx2=W*(1.05-pr*1.2),hy2=H*(.08+pr*.3),tl=mn*.3,cgd=c.createLinearGradient(hx2,hy2,hx2+tl,hy2-tl*.35);cgd.addColorStop(0,'rgba(255,255,255,.95)');cgd.addColorStop(1,'rgba(255,255,255,0)');c.strokeStyle=cgd;c.lineWidth=3*u;c.beginPath();c.moveTo(hx2,hy2);c.lineTo(hx2+tl,hy2-tl*.35);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(hx2,hy2,3.2*u,0,6.2832);c.fill()}
c.restore()}
const eid=fx=>{if(!fx||fx.id==null)return 1;const n=Number(fx.id);return(isFinite(n)&&n>0)?((Math.floor(n)-1)%500)+1:hs(fx.id)};
function scifiFrame(c,W,H,t,st){
if(OPT.lowPower && st===L){
 if(st.lastSpace===st.fx && t-st.lastPaint<80)return;
 st.lastPaint=t;st.lastSpace=st.fx;
}
st.pal=st.pal.map((q,i)=>q.map((v,k)=>v+(st.tgt[i][k]-v)*st.lr));
const th=theme(st.pal),bt=OPT.beat?BEAT.v:0;
c.globalCompositeOperation='source-over';c.globalAlpha=1;c.setLineDash([]);
const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#010208');g.addColorStop(.6,pc(th.bg[0],.6,.07));g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,W,H);
let k=st.prev&&!OPT.lowPower?Math.min(1,(t-st.t0)/900):1;if(!isFinite(k))k=1;
if(st.prev&&k<1)scene(c,W,H,t,recipe(eid(st.prev)),th,bt,1-k);
scene(c,W,H,t,recipe(eid(st.fx)),th,bt,st.prev?k:1);c.globalAlpha=1}
try{if(typeof LIB!=='undefined'&&typeof gen==='function'&&LIB.length<500)for(let i=LIB.length;i<500;i++)LIB.push(gen(i+1))}catch(e){console.warn('lib500',e)}
const _fr3=frame;frame=function(c,W,H,t,st){if(OPT.style==='scifi')return scifiFrame(c,W,H,t,st);return _fr3(c,W,H,t,st)};
const _ex3=extraSlides;extraSlides=function(S,D,songs,yr){const s=OPT.style;if(s==='scifi')OPT.style='classic';try{_ex3(S,D,songs,yr)}finally{OPT.style=s}};
try{if(!localStorage.getItem('v15d')){OPT.style='classic';localStorage.setItem('v15d','1');saveOpt()}}catch(e){}
if(!OPT.style)OPT.style='classic';
const vs=document.getElementById('vstyle');if(vs){vs.innerHTML=`<option value='classic'>Classic (glow and particles), default</option><option value='poster'>Poster (flat color and big shapes)</option><option value='scifi'>Space (ships, planets, black holes)</option>`;vs.value=OPT.style;vs.onchange=()=>{OPT.style=vs.value;saveOpt()}}
window.__spaceRecipe=recipe;
const low=document.createElement('label');
low.className='chk';
low.innerHTML='<input id="lowPower" type="checkbox"> Low power / reduced motion (Space)';
$('#dbg').append(low);
const input=low.firstChild;
if(OPT.lowPower==null)OPT.lowPower=matchMedia('(prefers-reduced-motion: reduce)').matches;
input.checked=OPT.lowPower;
input.onchange=()=>{OPT.lowPower=input.checked;saveOpt()};
})();
