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
