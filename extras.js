// Extend the story without depending on when the dynamic Space script arrives.
function experiment(key,label){
 const row=document.createElement('label');
 row.className='chk';
 const input=document.createElement('input');
 input.type='checkbox';
 input.id=key;
 input.checked=!!OPT[key];
 input.onchange=()=>{OPT[key]=input.checked;saveOpt()};
 row.append(input,' '+label);
 $('#dbg').append(row)
}
experiment('mosaic','Album-art mosaic');

// The demo has no server. Give each fictional album a local record sleeve.
function demoCover(i){
 const c=document.createElement('canvas');
 c.width=c.height=320;
 const x=c.getContext('2d'),h=i*137.5;
 x.fillStyle='hsl('+h+' 68% 36%)';x.fillRect(0,0,320,320);
 x.translate(160,160);x.rotate(i*.73);
 for(let j=0;j<8;j++){
  x.fillStyle='hsl('+(h+90+j*9)+' 87% '+(40+j*6)+'%)';
  x.beginPath();x.arc(j*14-60,0,154-j*17,0,Math.PI*2);x.fill()
 }
 return c
}
// Demo covers behave like server art: same URL-style lookup everywhere, no network.
const DEMO_ART={};
window.demoArt=id=>DEMO_ART[id]||(DEMO_ART[id]=demoCover(+String(id).slice(5)).toDataURL('image/jpeg',.86));
async function prepareCovers(songs){
 if(!OPT.mosaic&&!OPT.yearPalette)return [];
 const albums=new Map();
 for(const s of songs){
  if(!s.album||(!demo&&!s.coverArt))continue;
  const id=s.albumId||JSON.stringify([s.albumArtist||s.artist,s.album]);
  if(!albums.has(id))albums.set(id,{song:s,plays:0});
  albums.get(id).plays+=s.playCount
 }
 const top=[...albums.values()].sort((a,b)=>b.plays-a.plays).slice(0,16);
 const covers=await Promise.all(top.map(async({song},i)=>{
  const image=await imgFor(art(song.coverArt,320));
  return image?{image,song}:null
 }));
 return covers.filter(Boolean)
}

// Both outputs use the same square drawing, including gutters and clipping.
experiment('yearPalette','Palette of your year');
function coverPalette(covers){
 const colors=[],samples=[];
 for(const {image} of covers){
  const choices=palFromImg(image)||[];
  const color=choices.find(v=>colors.every(other=>Math.hypot(...hx(v).map((n,i)=>n-hx(other)[i]))>65));
  if(color){colors.push(color);samples.push({image})}
  if(colors.length===5)break
 }
 return {colors,covers:samples}
}
function drawSquare(c,it){
 if(it.colors){
  const h=900/it.colors.length;
  it.colors.forEach((color,i)=>{
   const y=h*i;
   c.fillStyle=color;rr(c,0,y,900,h-12,(h-12)/2);c.fill();
   c.fillStyle='#11111d';rr(c,32,y+h/2-45,265,78,39);c.fill();
   txt(c,color.toUpperCase(),164,y+h/2-30,'bold 44px monospace','#fff','center');
   imgR(c,it.covers[i].image,900-h+16,y+10,h-32,h-32,(h-32)/2)
  });
  return
 }
 const n=Math.floor(Math.sqrt(it.covers.length)),size=900/n;
 it.covers.slice(0,n*n).forEach(({image},i)=>{
  const x=i%n*size+5,y=Math.floor(i/n)*size+5;
  c.save();rr(c,x,y,size-10,size-10,18);c.clip();
  const w=Math.min(image.width,image.height);
  c.drawImage(image,(image.width-w)/2,(image.height-w)/2,w,w,x,y,size-10,size-10);
  c.restore()
 })
}
HT.sleeves=it=>{
 const c=document.createElement('canvas');c.width=c.height=900;
 drawSquare(c.getContext('2d'),it);
 return '<img style="width:min(78vw,46vh,440px)" alt="Album covers" src="'+c.toDataURL()+'">'
};
const beforeSleeves=renderSlide;
renderSlide=function(c,sl,p){
 const it=sl.items.find(i=>i.k==='sleeves');
 if(!it)return beforeSleeves(c,sl,p);
 c.save();c.globalAlpha=ez(p/650);
 c.fillStyle='#09091999';rr(c,35,315,1010,1290,60);c.fill();
 txt(c,sl.items[0].t,540,388,'bold 78px system-ui','#fff','center',ez(p/650));
 txt(c,sl.items[2].t,540,1450,'42px system-ui','#fff','center',ez(p/650));
 c.translate(90,510);drawSquare(c,it);c.restore()
};
function bonusSlide(title,body,caption,song){
 S.splice(S.length-2,0,{m:'c',p:['#5033cc','#ef4894','#38dcc1'],s:song,
  items:[{k:'h1',t:title},body,{k:'h2',t:caption}]})
}
experiment('climber','Biggest climber (requires last year’s snapshot)');
function biggestClimber(raw,base,yr){
 if(base?.y!==yr-1||!base.c)return;
 const shared=raw.filter(s=>base.c[s.id]>0&&s.playCount>0);
 function ranks(count){
  const result=new Map();
  let rank=0,last;
  shared.slice().sort((a,b)=>count(b)-count(a)).forEach((s,i)=>{
   if(count(s)!==last)rank=i+1;
   last=count(s);result.set(s.id,rank)
  });
  return result
 }
 const before=ranks(s=>Number(base.c[s.id])),now=ranks(s=>s.playCount);
 let best;
 for(const song of shared){
  const from=before.get(song.id),to=now.get(song.id),gain=from-to;
  if(gain>(best?.gain||0)&&song.playCount>base.c[song.id])best={song,from,to,gain}
 }
 return best
}
experiment('gems','Hidden gems (2–5 plays)');
function hiddenGems(sorted){
 const seen=new Set(),rows=[];
 for(const s of sorted.slice(5)){
  if(s.playCount<2||s.playCount>5||seen.has(s.artist))continue;
  seen.add(s.artist);
  rows.push({s,t:s.title,sub:s.artist+' · '+s.playCount+' plays'});
  if(rows.length===4)break
 }
 return rows
}
experiment('coverage','Library coverage');
const beforeExtras=extraSlides;
extraSlides=function(slides,data,songs,yr){
 beforeExtras(slides,data,songs,yr);
 if(OPT.climber&&!demo){
  const win=biggestClimber(SNAP.raw,SNAP.base,yr);
  if(win)bonusSlide('Biggest climber',{k:'h2',t:win.song.title+' · '+win.song.artist},
   'Lifetime rank: #'+win.from+' to #'+win.to+' since '+(yr-1),win.song)
 }
 if(OPT.gems){
  const rows=hiddenGems(data.ts);
  if(rows.length)bonusSlide('Hidden gems',{k:'rows',a:rows},'Just 2–5 plays each. Worth another spin?',rows[0].s)
 }
 if(OPT.coverage&&pending?.librarySize){
  const total=pending.librarySize,played=songs.length;
  const percent=Math.floor(1000*played/total)/10;
  bonusSlide('Library coverage',{k:'big',t:percent+'%'},
   played.toLocaleString()+' of '+total.toLocaleString()+' tracks played '+(OPT.range==='year'?'this year':'all time'),data.T[0])
 }
 const covers=pending?.covers||[];
 if(OPT.yearPalette){
  const palette=coverPalette(covers);
  if(palette.colors.length>=2)bonusSlide('Palette of your year',{k:'sleeves',...palette},
   'Colors sampled from your top albums',covers[0].song)
 }
 if(OPT.mosaic&&covers.length>=4){
  const n=Math.floor(Math.sqrt(covers.length));
  bonusSlide('On your shelf',{k:'sleeves',covers},n*n+' albums in heavy rotation',covers[0].song)
 }
};

experiment('artistCard','Top artist trading card download');
const standardButtons=HT.btns;
HT.btns=it=>standardButtons(it).replace('</div>',OPT.artistCard?
 '<button id="artistDownload" onclick="downloadArtist()">Artist card PNG</button></div>':'</div>');

async function artistCanvas(){
 const canvas=document.createElement('canvas');
 canvas.width=1000;canvas.height=1400;
 const c=canvas.getContext('2d'),[name,plays]=D.ar[0],song=D.arS[0];
 const tracks=D.ts.filter(s=>s.artist===name),year=D.yr;
 const state=mkSt(OPT.fx,S[0].fx);
 const image=song.coverArt?await imgFor(art(song.coverArt,800)):null;
 frame(c,1000,1400,3600,state);
 c.fillStyle='#090913db';rr(c,36,36,928,1328,56);c.fill();
 c.strokeStyle='#ffe495';c.lineWidth=6;c.stroke();
 const label=(t,y,size,color='#fff')=>{
  const f='bold '+size+'px system-ui';
  txt(c,tf(c,t,f,810),500,y,f,color,'center')
 };
 label('NO. 01   /   TOP ARTIST   /   '+year,85,36,'#ffe495');
 if(image)imgR(c,image,100,176,800,800,38);
 else{
  c.fillStyle='#5633c9';rr(c,100,176,800,800,38);c.fill();
  label([...name][0].toUpperCase(),350,380)
 }
 label(name,1000,76);
 label(plays.toLocaleString()+' plays   /   '+tracks.length+' tracks',1110,42,'#ffe495');
 label('Top track: '+song.title,1190,36);
 label('NAVIDROME WRAPPED',1290,26,'#ffe495');
 return canvas
}
async function downloadArtist(){
 const canvas=await artistCanvas();
 canvas.toBlob(blob=>{
  if(!blob)return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='wrapped-top-artist.png';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 })
}

(function effectsGallery(){
 const box=document.createElement('details');
 box.id='gallery';
 box.innerHTML=`<summary>Effects gallery</summary>
 <p>Pin effects to use them for your story and Shuffle FX. Classic visuals need Varied backgrounds to show individual effects.</p>
 <input type="search" aria-label="Find effect" placeholder="Find by number or name">
 <label class="chk"><input type="checkbox"> Pinned only</label>
 <div class="galleryGrid"></div>
 <div class="galleryPager"><button>Previous</button><output></output><button>Next</button></div>`;
 $('#dbg').append(box);
 const [query,only]=box.querySelectorAll('input'),grid=box.querySelector('.galleryGrid');
 const [prev,next]=box.querySelectorAll('button'),count=box.querySelector('output');
 let page=0;
 const pins=new Set(Array.isArray(OPT.pins)?OPT.pins:[]);
 const originalPick=pickFx;
 pickFx=function(mood,last){
  const pool=LIB.filter(fx=>pins.has(fx.id));
  if(!pool.length)return originalPick(mood,last);
  const choices=pool.length>1?pool.filter(fx=>fx!==last):pool;
  return choices[Math.floor(Math.random()*choices.length)]
 };
 function render(){
  if(!box.open)return;
  const term=query.value.toLowerCase().trim();
  const list=LIB.filter(fx=>(!only.checked||pins.has(fx.id))&&
   (!term||(/^[0-9]+$/.test(term)?String(fx.id)===term:fx.name.toLowerCase().includes(term))));
  const pages=Math.max(1,Math.ceil(list.length/6));
  page=Math.max(0,Math.min(page,pages-1));
  prev.disabled=!page;next.disabled=page===pages-1;
  count.textContent=list.length?(page+1)+' / '+pages:'No matches';
  grid.replaceChildren();
  for(const fx of list.slice(page*6,page*6+6)){
   const button=document.createElement('button'),preview=document.createElement('canvas');
   preview.width=216;preview.height=300;
   frame(preview.getContext('2d'),216,300,4200,mkSt('varied',fx));
   const label=OPT.style==='classic'?fx.name:({poster:'Poster',scifi:'Space',wrapped:'Wrapped'}[OPT.style]||'Effect')+' #'+fx.id;
   button.setAttribute('aria-pressed',String(pins.has(fx.id)));
   button.append(preview,(pins.has(fx.id)?'Pinned: ':'Pin: ')+label);
   button.onclick=()=>{
    if(pins.has(fx.id))pins.delete(fx.id);else pins.add(fx.id);
    OPT.pins=[...pins];saveOpt();render()
   };
   grid.append(button)
  }
 }
 box.ontoggle=render;
 prev.onclick=()=>{page--;render()};
 next.onclick=()=>{page++;render()};
 query.oninput=only.onchange=()=>{page=0;render()};
 $('#dbg').addEventListener('change',render);
 window.addEventListener('load',render)
})();
