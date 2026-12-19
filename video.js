const closeVid=()=>{$('#vo').style.display='none';cancelled=true},saveVid=()=>{if(!lastVid)return;const a=document.createElement('a');a.href=lastVid.url;a.download='my-wrapped.mp4';a.click()};
const yieldUI=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});
function loadLib(us){return new Promise((res,rej)=>{if(window.Mp4Muxer)return res();let i=0;const nx=()=>{if(i>=us.length)return rej(new Error('Could not load the mp4-muxer library'));const s=document.createElement('script');s.src=us[i++];s.onload=res;s.onerror=nx;document.head.appendChild(s)};nx()})}
function makeVideo(){if(rec||!S.length)return;closeDr();cancelled=false;$('#vo').style.display='flex';$('#vsave').style.display='none';const vm=$('#vmsg');
if(!window.VideoEncoder){$('#vpick').style.display='none';vm.textContent='This browser has no WebCodecs support. Use current Chrome, Edge or Safari.';return}
$('#vpick').style.display='flex';vm.textContent='Choose a quality. Videos are silent. 4K takes several times longer and makes a much larger file.'}
async function startVideo(sc){if(rec||!S.length)return;
cancelled=false;rec=true;RS=sc;const W2=VW*sc,H2=VH*sc;$('#vpick').style.display='none';LP.a.forEach(a=>{clearInterval(a._f);a.pause();a.volume=0});curSong=null;$('#vsave').style.display='none';const vm=$('#vmsg'),pv=$('#vc').getContext('2d');let err=null;
try{vm.textContent='Loading encoder...';await loadLib(['https://cdn.jsdelivr.net/npm/mp4-muxer@5/build/mp4-muxer.js','https://unpkg.com/mp4-muxer@5/build/mp4-muxer.js']);
vm.textContent='Loading cover art...';const urls=new Set();S.forEach(sl=>sl.items.forEach(it=>{if((it.k==='hero'||it.k==='rank')&&it.s&&it.s.coverArt)urls.add(art(it.s.coverArt,600*sc));if(it.k==='rows')it.a.forEach(r=>r.s&&r.s.coverArt&&urls.add(art(r.s.coverArt,120*sc)))}));
await Promise.all([...urls].map(async u=>{IM[u]=await imgFor(u)}));S.forEach(s=>s._L=null);
let vcfg=null;const cl=sc>1?['avc1.640033','avc1.4d0033','avc1.640032']:['avc1.640028','avc1.4d0028','avc1.42002a','avc1.420028'],br=sc>1?32000000:9000000;
for(const cd of cl){const cf={codec:cd,width:W2,height:H2,bitrate:br,framerate:30};try{const sp=await VideoEncoder.isConfigSupported(cf);if(sp.supported){vcfg=cf;break}}catch(e){}}
if(!vcfg)throw new Error(sc>1?'This browser or GPU cannot encode 4K H.264. Try Full HD.':'H.264 encoding is not supported in this browser');
const target=new Mp4Muxer.ArrayBufferTarget(),muxer=new Mp4Muxer.Muxer({target,video:{codec:'avc',width:W2,height:H2},fastStart:'in-memory',firstTimestampBehavior:'offset'});

const ve=new VideoEncoder({output:(ch,mt)=>muxer.addVideoChunk(ch,mt),error:e=>{err=e}});ve.configure(vcfg);
const fc=document.createElement('canvas');fc.width=W2;fc.height=H2;const vx=fc.getContext('2d'),V=mkSt(L.mode,S[0].fx);V.lr=.06;V.pal=(S[0].pa||S[0].p).map(hx);V.tgt=(S[0].pa||S[0].p).map(hx);
const VDs=S.map(s=>s.vdur||(s.dur?Math.round(s.dur*VD/DUR):VD)),ST=[];let acc=0;VDs.forEach(d=>{ST.push(acc);acc+=d});const fps=30,N=Math.ceil(acc/1000*fps),t00=performance.now();let si=-1;
for(let f=0;f<N;f++){if(cancelled||err)break;const t=f*1000/fps;let i=0;while(i<S.length-1&&t>=ST[i+1])i++;
if(i!==si){si=i;V.tgt=(S[i].pa||S[i].p).map(hx);setFx(V,S[i].fx,t)}
vx.setTransform(sc,0,0,sc,0,0);frame(vx,VW,VH,t,V);const sl=S[i];renderSlide(vx,sl,t-ST[i]);
for(let k=0;k<S.length;k++){const bw=(VW-60)/S.length;vx.fillStyle='rgba(255,255,255,.3)';vx.fillRect(30+k*bw,40,bw-8,8);vx.fillStyle='#fff';vx.fillRect(30+k*bw,40,(bw-8)*(k<i?1:k===i?(t-ST[i])/VDs[i]:0),8)}
vx.globalAlpha=.8;vx.fillStyle='#fff';vx.font='32px system-ui';vx.textAlign='center';vx.textBaseline='top';vx.fillText(fit(vx,sl.s.title+' - '+sl.s.artist,940),VW/2,VH-110);vx.globalAlpha=1;
const vf=new VideoFrame(fc,{timestamp:Math.round(f*1e6/fps),duration:Math.round(1e6/fps)});ve.encode(vf,{keyFrame:f%60===0});vf.close();
while(ve.encodeQueueSize>(sc>1?3:8))await yieldUI();
if(f%6===0){pv.drawImage(fc,0,0,270,480);const el=(performance.now()-t00)/1000,eta=f?Math.round(el/f*(N-f)):0;vm.textContent='Rendering '+(sc>1?'4K ':'')+Math.round(f/N*100)+'%  -  about '+eta+'s left';await yieldUI()}}
if(err)throw err;if(cancelled){try{ve.close()}catch(e){}return}
vm.textContent='Finishing MP4...';await ve.flush();ve.close();muxer.finalize();
const blob=new Blob([target.buffer],{type:'video/mp4'});lastVid={url:URL.createObjectURL(blob)};vm.textContent='Done - '+(blob.size/1048576).toFixed(1)+' MB, '+W2+'x'+H2+' H.264'+' (no audio)';$('#vsave').style.display='inline-block';saveVid()}
catch(e){vm.textContent='Video export failed: '+(e&&e.message?e.message:e)}
finally{rec=false;RS=1;$('#vpick').style.display='flex';if(!homeOn&&cur>=0)show(cur)}}
