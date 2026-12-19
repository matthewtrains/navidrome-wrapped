const SNAP={raw:[],base:null};
const hostOf=()=>{try{return new URL(cfg.url).host}catch(e){return 'x'}};
const snapKey=y=>'nds|'+hostOf()+'|'+cfg.user+'|'+y;
function snapYears(){const p='nds|'+hostOf()+'|'+cfg.user+'|',o=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(p)){const y=+k.slice(p.length);if(y)o.push(y)}}return o.sort((a,b)=>a-b)}
function snapSave(songs,yr){SNAP.raw=songs;SNAP.base=null;
try{const ys=snapYears().filter(y=>y<yr);if(ys.length){const y=ys[ys.length-1],b=JSON.parse(localStorage.getItem(snapKey(y)));if(b&&b.c){b.y=y;SNAP.base=b}}}catch(e){}
try{const c={};songs.forEach(s=>{if(s.playCount>0)c[s.id]=s.playCount});localStorage.setItem(snapKey(yr),JSON.stringify({t:Date.now(),c}));const ys=snapYears();while(ys.length>3)localStorage.removeItem(snapKey(ys.shift()))}catch(e){}
const n=document.getElementById('snapn');if(n)n.textContent=Object.keys(snapAll()).length}
function yearDelta(songs,yr){const b=SNAP.base;if(!b||b.y!==yr-1||!b.t||b.t<new Date(yr-1,9,1).getTime())return null;return songs.map(s=>({...s,playCount:Math.max(0,s.playCount-(b.c[s.id]||0))})).filter(s=>s.playCount>0)}
function snapAll(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('nds|'))o[k]=localStorage.getItem(k)}return o}
function snapExport(){const b=new Blob([JSON.stringify(snapAll())],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='wrapped-snapshots.json';a.click()}
function snapImport(f){const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);for(const k in o)if(k.startsWith('nds|')&&typeof o[k]==='string')localStorage.setItem(k,o[k])}catch(e){}$('#snapn').textContent=Object.keys(snapAll()).length};r.readAsText(f)}
function medYear(songs){const a=songs.filter(s=>s.year>1900).map(s=>[s.year,s.playCount]).sort((x,y)=>x[0]-y[0]),tot=a.reduce((n,x)=>n+x[1],0);if(!a.length)return null;let c=0;for(const x of a){c+=x[1];if(c>=tot/2)return x[0]}return a[a.length-1][0]}
function clubOf(songs,D,yr){const plays=D.plays,a0=D.ar[0],loy=a0[1]/plays,rep=D.T.reduce((n,s)=>n+s.playCount,0)/plays,arts=new Set(songs.map(s=>s.artist)).size,vr=arts/songs.length,my=medYear(songs),age=my?yr-my:null,deep=songs.filter(s=>s.playCount<=2).reduce((n,s)=>n+s.playCount,0)/plays;
const L=[['The Loyalists','You pick an artist and ride with them all year.',loy*3.2],['The Repeaters','A great song deserves another spin. And another.',rep*4.5],['The Explorers','Always one more artist to find.',vr*2.4],['The Deep Divers','You skip the hits and dig for the b-sides.',deep*1.8]];
if(age!=null){L.push(['The Time Travelers','Your heart lives a few decades back.',age/22]);L.push(['The Newcomers','Fresh releases, fresh obsessions.',age<8?(8-age)/6:0])}
L.sort((x,y)=>y[2]-x[2]);return{club:L[0],loy,rep,vr,my,age}}
function tmSlide(D){const b=SNAP.base,raw=SNAP.raw;if(!b||!raw.length)return null;const top=f=>raw.reduce((m,s)=>f(s)>(m?f(m):-1)?s:m,null),thenSong=top(s=>b.c[s.id]||0),nowSong=top(s=>s.playCount);if(!thenSong||!(b.c[thenSong.id]>0))return null;
const am={};raw.forEach(s=>{am[s.artist]=(am[s.artist]||0)+(b.c[s.id]||0)});const thenArt=Object.entries(am).sort((x,y)=>y[1]-x[1])[0],nowArt=tally(raw,s=>s.artist)[0],gained=raw.reduce((n,s)=>n+Math.max(0,s.playCount-(b.c[s.id]||0)),0);
const same=thenArt[0]===nowArt[0];
return{m:'h',p:['#00c6ff','#7928ca','#11998e'],s:nowSong,items:[{k:'h2',t:'Time machine'},{k:'h1',t:'Since '+b.y},{k:'rows',a:[{s:thenSong,t:'Then: '+thenSong.title,sub:'Top song when you last checked in'},{s:nowSong,t:'Now: '+nowSong.title,sub:'Top song today'},{s:raw.find(s=>s.artist===nowArt[0])||nowSong,t:same?'Still your top artist':'Top artist then: '+thenArt[0],sub:same?nowArt[0]:'Now: '+nowArt[0]}]},{k:'h2',t:gained.toLocaleString()+' plays added since then.'}]}}
function bookSlide(D){const r=mulb(D.yr*31+D.ar[0][0].length*7),pick=a=>a[Math.floor(r()*a.length)],A=['Restless','Golden','Midnight','Electric','Quiet','Endless','Velvet','Wild'],N=['Echoes','Tides','Static','Signals','Harbors','Daydreams'],g=D.ge[0]?D.ge[0][0]:'Sound',art=D.ar[0][0];
const T=['The '+pick(A)+' Year of '+art,D.mins.toLocaleString()+' Minutes of '+g,art+' and the '+pick(A)+' '+pick(N),'A '+pick(A)+' Season of '+g,'The '+pick(N)+' Chronicles'],title=T[Math.floor(r()*T.length)],rom=['I','II','III','IV'];
return{m:'c',p:['#f7971e','#ee0979','#4a00e0'],s:D.T[0],items:[{k:'h2',t:'Your year as a book'},{k:'h1',t:title},{k:'rows',a:D.T.slice(0,4).map((s,i)=>({s,t:'Chapter '+rom[i]+': '+s.title,sub:s.artist}))},{k:'h2',t:'A story in '+D.plays.toLocaleString()+' plays'}]}}
function extraSlides(S,D,songs,yr){try{const c=clubOf(songs,D,yr),arts=new Set(songs.map(s=>s.artist)).size;D.pers=c.club[0];
const traits=[{t:'Artist loyalty',sub:Math.round(c.loy*100)+'% of plays',v:Math.min(1,c.loy*2.5)},{t:'Replay habit',sub:Math.round(c.rep*100)+'% on top 5',v:Math.min(1,c.rep*3.5)},{t:'Variety',sub:arts+' artists',v:Math.min(1,c.vr*2)},{t:'Era',sub:c.my?'mostly the '+Math.floor(c.my/10)*10+'s':'mixed',v:c.my?Math.max(.1,Math.min(1,c.age/40)):.3}];
const club={m:'c',p:['#ffd54a','#ff0080','#7928ca'],s:D.T[3]||D.T[0],items:[{k:'h2',t:'Welcome to the club'},{k:'h1',t:c.club[0]},{k:'h2',t:c.club[1]},{k:'bars',a:traits}]};
const pi=S.findIndex(s=>s.items[0]&&s.items[0].t==='Your listening personality');if(pi>=0)S[pi]=club;else S.splice(S.length-2,0,club);
const tm=demo?null:tmSlide(D);if(tm)S.splice(S.length-2,0,tm);
if(OPT.book)S.splice(S.length-1,0,bookSlide(D))}catch(e){console.warn('extra slides',e)}}
async function savePlaylist(){const b=$('#plb');if(demo){b.textContent='Demo mode has no server';return}const name='Wrapped '+D.yr+' Top 100'+(OPT.range==='year'?' (this year)':'');b.disabled=true;b.textContent='Saving...';
try{let ex=null;try{const j=await api('getPlaylists'),l=(j.playlists&&j.playlists.playlist)||[];ex=(Array.isArray(l)?l:[l]).find(p=>p.name===name)}catch(e){}
const q=qs();if(ex)q.set('playlistId',ex.id);else q.set('name',name);D.ts.slice(0,100).forEach(s=>q.append('songId',s.id));
const r=await fetch(base()+'createPlaylist?'+q),j=(await r.json())['subsonic-response'];if(j.status!=='ok')throw new Error(j.error&&j.error.message||'Server refused');b.textContent=(ex?'Updated ':'Saved ')+name;hap(12)}
catch(e){b.textContent='Could not save: '+(e.message||e)}b.disabled=false;setTimeout(()=>{b.textContent='Save top 100 as a playlist'},4500)}
function initStories(){const st=document.createElement('style');st.textContent='#plb{margin:0;width:100%;flex:none}#snapbox button{display:inline-block;margin:0 4px}';document.head.appendChild(st);
const d=$('#dbg');if(d){const p=d.querySelector('p.fine'),l=document.createElement('label');l.className='chk';l.innerHTML="<input type='checkbox'> Year as a book slide";const i=l.querySelector('input');i.checked=!!OPT.book;i.onchange=()=>{OPT.book=i.checked;saveOpt()};d.insertBefore(l,p);
const box=document.createElement('div');box.className='fine';box.id='snapbox';box.innerHTML="Yearly snapshots on this device: <b id='snapn'>0</b> <button type='button' class='ghost sm' id='snx'>Export</button><button type='button' class='ghost sm' id='sni'>Import</button><input type='file' id='snf' accept='application/json' hidden>";d.insertBefore(box,p);
$('#snapn').textContent=Object.keys(snapAll()).length;$('#snx').onclick=snapExport;$('#sni').onclick=()=>$('#snf').click();$('#snf').onchange=e=>{if(e.target.files[0])snapImport(e.target.files[0])}}
const f=document.querySelector('#p2 > p.fine');if(f)f.textContent+=' Once a snapshot from last year exists, exact yearly counts are used instead.';
const pb=document.createElement('button');pb.id='plb';pb.className='pri';pb.textContent='Save top 100 as a playlist';pb.onclick=savePlaylist;$('#drp').appendChild(pb)}
