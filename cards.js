const CP=[['#7928ca','#ff0080'],['#f7971e','#d4145a'],['#0072ff','#00c6ff'],['#11998e','#38ef7d'],['#ff6a00','#ee0979'],['#ff0080','#7928ca']];
const cim=(s,z)=>s&&s.coverArt?IM[art(s.coverArt,z)]||null:null;
const txt=(c,t,x,y,f,fill,al,a)=>{c.font=f;c.fillStyle=fill;c.textAlign=al||'left';c.textBaseline='top';c.globalAlpha=a==null?1:a;c.fillText(t,x,y);c.globalAlpha=1};
const tf=(c,t,f,w)=>{c.font=f;return fit(c,t,w)};
const shOn=c=>{c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=60;c.shadowOffsetY=24},shOff=c=>{c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0};
function imgR(c,im,x,y,w,h,r){shOn(c);c.fillStyle='#000';rr(c,x,y,w,h,r);c.fill();shOff(c);c.save();rr(c,x,y,w,h,r);c.clip();if(im)c.drawImage(im,x,y,w,h);else{const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,.1)');c.fillStyle=g;c.fillRect(x,y,w,h)}c.restore()}
function cbg(c,pal,im){
 const i=Math.max(0,CP.indexOf(pal)),sl=S[i]||S[0];
 const state=mkSt(OPT.fx,sl.fx);
 state.pal=state.tgt=((OPT.art&&im&&palFromImg(im))||sl.pa||sl.p).map(hx);
 c.save();
 frame(c,1080,1920,3100+i*600,state);
 c.restore();
 c.fillStyle='rgba(4,3,16,.34)';
 c.fillRect(0,0,1080,1920)
}
const foot=c=>txt(c,'NAVIDROME WRAPPED '+D.yr,540,1830,'bold 34px system-ui','#fff','center',.7);
function card1(c){const T=D.T;cbg(c,CP[0],cim(T[0],600));txt(c,'MY '+D.yr+' IN SONGS',540,110,'bold 48px system-ui','#fff','center',.85);imgR(c,cim(T[0],600),190,200,700,700,40);
txt(c,tf(c,T[0].title,'bold 74px system-ui',940),540,930,'bold 74px system-ui','#fff','center');txt(c,tf(c,T[0].artist+'  -  '+T[0].playCount+' plays','40px system-ui',940),540,1030,'40px system-ui','#fff','center',.8);
T.slice(1,5).forEach((s,i)=>{const y=1130+i*148;c.fillStyle='rgba(255,255,255,.14)';rr(c,80,y,920,128,26);c.fill();txt(c,String(i+2),120,y+34,'bold 54px system-ui','#fff','left',.7);imgR(c,cim(s,160),210,y+14,100,100,16);txt(c,tf(c,s.title,'bold 38px system-ui',620),340,y+24,'bold 38px system-ui','#fff');txt(c,tf(c,s.artist+' - '+s.playCount+'x','28px system-ui',620),340,y+74,'28px system-ui','#fff','left',.75)});foot(c)}
function card2(c){const A=D.arS;cbg(c,CP[1],cim(A[0],600));txt(c,'MY TOP ARTIST',540,110,'bold 48px system-ui','#fff','center',.85);
shOn(c);c.fillStyle='#000';c.beginPath();c.arc(540,560,320,0,6.283);c.fill();shOff(c);
c.save();c.beginPath();c.arc(540,560,320,0,6.283);c.clip();const im=cim(A[0],600);if(im)c.drawImage(im,220,240,640,640);else{c.fillStyle='rgba(255,255,255,.25)';c.fillRect(220,240,640,640)}c.restore();
c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=10;c.beginPath();c.arc(540,560,335,0,6.283);c.stroke();
let sz=120;const nm=D.ar[0][0];while(sz>50){c.font='bold '+sz+'px system-ui';if(c.measureText(nm).width<=940)break;sz-=6}
txt(c,nm,540,960,'bold '+sz+'px system-ui','#fff','center');txt(c,D.ar[0][1]+' plays',540,1090,'46px system-ui','#fff','center',.8);
D.ar.slice(1,5).forEach((a,i)=>{const y=1220+i*135;c.fillStyle='rgba(255,255,255,.16)';rr(c,170,y,740,100,50);c.fill();txt(c,tf(c,(i+2)+'   '+a[0],'bold 42px system-ui',680),540,y+27,'bold 42px system-ui','#fff','center')});foot(c)}
function card3(c){cbg(c,CP[2],null);txt(c,'THIS YEAR I LISTENED FOR',540,230,'bold 48px system-ui','#fff','center',.85);
const n=D.mins.toLocaleString();let sz=320;while(sz>80){c.font='bold '+sz+'px system-ui';if(c.measureText(n).width<=940)break;sz-=10}
const g=c.createLinearGradient(0,330,0,330+sz);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,.6)');txt(c,n,540,330,'bold '+sz+'px system-ui',g,'center');
txt(c,'MINUTES',540,330+sz*1.05,'bold 84px system-ui','#fff','center');txt(c,'about '+(D.mins/1440).toFixed(1)+' days of music',540,330+sz*1.05+120,'42px system-ui','#fff','center',.8);
const bx=[[D.plays.toLocaleString(),'TOTAL PLAYS'],[D.uniq.toLocaleString(),'UNIQUE SONGS'],[D.ge[0]?D.ge[0][0]:'-','TOP GENRE'],[D.dec,'TOP DECADE']];
bx.forEach((b,i)=>{const x=80+(i%2)*470,y=1010+Math.floor(i/2)*240;c.fillStyle='rgba(255,255,255,.16)';rr(c,x,y,450,210,30);c.fill();txt(c,tf(c,b[0],'bold 62px system-ui',400),x+225,y+45,'bold 62px system-ui','#fff','center');txt(c,b[1],x+225,y+135,'bold 28px system-ui','#fff','center',.7)});
c.fillStyle='#fff';rr(c,140,1540,800,120,60);c.fill();txt(c,D.pers,540,1568,'bold 58px system-ui','#222','center');foot(c)}
function card4(c){cbg(c,CP[3],null);txt(c,'MY SOUND',540,110,'bold 48px system-ui','#fff','center',.85);const cl=['#ffffff','#ffd54a','#ff6a9a','#6ae0ff','#b28dff'],G=D.ge,tot=G.reduce((a,g)=>a+g[1],0)||1;let a=-Math.PI/2;c.lineWidth=150;c.lineCap='butt';
G.forEach((g,i)=>{const sw=g[1]/tot*6.2832;c.strokeStyle=cl[i];c.beginPath();c.arc(540,620,270,a+.02,a+sw-.02);c.stroke();a+=sw});
if(G[0]){txt(c,tf(c,G[0][0],'bold 64px system-ui',340),540,570,'bold 64px system-ui','#fff','center');txt(c,'#1 genre',540,650,'34px system-ui','#fff','center',.75)}
G.forEach((g,i)=>{const y=1010+i*125;c.fillStyle=cl[i];c.beginPath();c.arc(130,y+45,24,0,6.283);c.fill();txt(c,tf(c,g[0],'bold 50px system-ui',640),185,y+18,'bold 50px system-ui','#fff');txt(c,Math.round(g[1]/D.plays*100)+'%',1000,y+18,'bold 50px system-ui','#fff','right')});foot(c)}
function card5(c){cbg(c,CP[4],null);const T=D.T,mono='ui-monospace,Menlo,Consolas,monospace',k='#222';c.save();c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=50;c.shadowOffsetY=20;c.fillStyle='#f7f4ea';c.beginPath();c.moveTo(130,150);c.lineTo(950,150);c.lineTo(950,1650);for(let x=950;x>130;x-=41){c.lineTo(x-20.5,1695);c.lineTo(x-41,1650)}c.closePath();c.fill();c.restore();
txt(c,'NAVIDROME',540,200,'bold 72px '+mono,k,'center');txt(c,'WRAPPED '+D.yr+' RECEIPT',540,285,'34px '+mono,k,'center',.7);
const dash=y=>{c.fillStyle=k;for(let x=190;x<890;x+=24)c.fillRect(x,y,12,3)};dash(360);
txt(c,'ITEM',190,385,'bold 30px '+mono,k);txt(c,'PLAYS',890,385,'bold 30px '+mono,k,'right');dash(440);
T.forEach((s,i)=>{const y=475+i*120;txt(c,tf(c,(i+1)+'. '+s.title,'bold 36px '+mono,560),190,y,'bold 36px '+mono,k);txt(c,s.playCount+'x',890,y,'bold 36px '+mono,k,'right');txt(c,tf(c,s.artist,'28px '+mono,560),190,y+50,'28px '+mono,k,'left',.6)});
dash(1100);[['TOTAL PLAYS',D.plays.toLocaleString()],['MINUTES',D.mins.toLocaleString()],['TOP ARTIST',D.ar[0][0]],['TYPE',D.pers]].forEach((r,i)=>{const y=1130+i*70;txt(c,r[0],190,y,'bold 32px '+mono,k);txt(c,tf(c,r[1],'bold 32px '+mono,430),890,y,'bold 32px '+mono,k,'right')});
dash(1425);c.fillStyle=k;let x=230,i=0;while(x<850){const w=3+((D.mins*(i+3))%7);c.fillRect(x,1470,w,110);x+=w+4+((i*5)%5);i++}
txt(c,'THANK YOU FOR LISTENING',540,1600,'28px '+mono,k,'center',.7);foot(c)}
// The Spotify-style summary: top artist art, both top-5 lists, minutes and genre on one card.
function card0(c){const A=D.arS,acc=OPT.style==='wrapped'&&window.wrappedLook?wrappedLook().c:['#ffd54a','#ff6a9a','#6ae0ff','#b28dff'];cbg(c,CP[5],cim(A[0],600));
c.save();c.translate(540,470);c.rotate(-.06);c.fillStyle=acc[0];rr(c,-345,-345,690,690,36);c.fill();c.restore();imgR(c,cim(A[0],600),210,140,660,660,28);
c.fillStyle='rgba(8,6,18,.8)';rr(c,44,900,992,800,44);c.fill();txt(c,'MY '+D.yr+' WRAPPED',540,850,'900 40px system-ui',acc[1],'center');
const col=(x,title,rows)=>{txt(c,title,x,940,'bold 34px system-ui','#fff','left',.7);rows.slice(0,5).forEach((t,i)=>{const y=1000+i*80;txt(c,String(i+1),x,y,'900 44px system-ui',acc[i%4]);txt(c,tf(c,t,'bold 40px system-ui',390),x+50,y+2,'bold 40px system-ui','#fff')})};
col(80,'TOP ARTISTS',D.ar.map(a=>a[0]));col(570,'TOP SONGS',D.T.map(s=>s.title));
txt(c,'MINUTES LISTENED',80,1460,'bold 34px system-ui','#fff','left',.7);txt(c,tf(c,D.mins.toLocaleString(),'900 110px system-ui',460),80,1510,'900 110px system-ui',acc[1]);
txt(c,'TOP GENRE',570,1460,'bold 34px system-ui','#fff','left',.7);txt(c,tf(c,D.ge[0]?D.ge[0][0]:'-','900 72px system-ui',440),570,1530,'900 72px system-ui',acc[2]);
foot(c)}
function drawCards(){const cs=document.querySelectorAll('.sc');[card0,card1,card2,card3,card4,card5].forEach((f,i)=>{if(cs[i]){const c=cs[i].getContext('2d');c.clearRect(0,0,1080,1920);c.save();f(c);c.restore()}})}
async function loadCardImgs(){const u=new Set();D.T.forEach((s,i)=>s.coverArt&&u.add(art(s.coverArt,i?160:600)));D.arS.forEach((s,i)=>s.coverArt&&u.add(art(s.coverArt,i?160:600)));await Promise.all([...u].map(async x=>{IM[x]=await imgFor(x)}));drawCards()}
