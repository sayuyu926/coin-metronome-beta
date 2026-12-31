/* Draws the app icon, a pixel metronome with a coin for its weight, and writes icons/*.png.   node tools/icons.cjs */
'use strict';
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),OUT=path.join(__dirname,'../icons');
const draw=(size,scale)=>{const N=48,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),box=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
  // night sky down to the hills
  ['#1c2558','#22306a','#2a3c7d','#34509a','#4169b4'].forEach((f,i)=>box(0,i*8,N,8,f));box(0,39,N,9,'#3c7a45');for(let x=0;x<N;x++){const h=Math.max(1,Math.round(2+1.6*Math.sin(x/5)+Math.sin(x/2.3)));box(x,40-h,1,h,'#3c7a45');box(x,40-h,1,1,'#7cba55')}
  for(const [x,y] of [[5,6],[12,14],[41,5],[36,15],[44,20],[4,23],[24,3]])box(x,y,1,1,'#ffe9a6');
  const art=document.createElement('canvas');art.width=art.height=N;const a=art.getContext('2d'),dot=(x,y,f)=>{a.fillStyle=f;a.fillRect(x,y,1,1)},O='#2b1626';
  // the wooden case
  for(let y=9;y<=39;y++){const w=Math.round(5+(y-9)*.27);for(let x=-w;x<=w;x++)dot(24+x,y,Math.abs(x)===w||y===9||y===39?O:x<-w+3?'#d98a4a':x>w-3?'#7a3c22':'#a9572e')}
  for(let y=13;y<=31;y++){const w=Math.round(2+(y-13)*.27);for(let x=-w;x<=w;x++)dot(24+x,y,Math.abs(x)===w||y===13||y===31?'#5a2a1a':'#f6e2b4')}
  for(let y=16;y<=28;y+=3){dot(22,y,'#c79a5b');dot(23,y,'#c79a5b')}
  for(let x=-15;x<=15;x++)for(let y=36;y<=40;y++)dot(24+x,y,Math.abs(x)===15||y===36||y===40?O:y===37?'#d98a4a':'#8a4526');
  for(let x=20;x<=28;x++)for(let y=33;y<=34;y++)dot(x,y,'#f2b93b');
  // the pendulum
  for(let y=5;y<=33;y++){const x=Math.round(24+(33-y)*.36);for(const [d,f] of [[-1,O],[0,'#e9edf6'],[1,'#8d95a8'],[2,O]])dot(x+d,y,f)}
  // its weight: a coin
  const cx=31,cy=14,R=7.4;for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++){const d=Math.hypot(x,y);if(d<=R)dot(cx+x,cy+y,d>R-1.1?O:d>R-2.3?(x+y<0?'#ffe08a':'#b9761f'):d>R-3.1?'#d9962c':'#f2b93b')}
  ['...#...','...#...','#######','.#####.','.#####.','##...##'].forEach((r,j)=>[...r].forEach((p,i)=>p==='#'&&dot(cx-3+i,cy-3+j,'#fff6d2')));
  const z=document.createElement('canvas');z.width=z.height=size;const k=z.getContext('2d');k.imageSmoothingEnabled=false;k.drawImage(c,0,0,size,size);const s=size*scale;k.drawImage(art,(size-s)/2,(size-s)/2,s,s);return z.toDataURL('image/png').split(',')[1]};
(async()=>{fs.mkdirSync(OUT,{recursive:true});const b=await chromium.launch(),p=await b.newPage();
  for(const [name,size,scale] of [['icon-192',192,1],['icon-512',512,1],['maskable-512',512,.78],['apple-touch-icon',180,.95],['favicon',48,1]])fs.writeFileSync(path.join(OUT,name+'.png'),Buffer.from(await p.evaluate(`(${draw})(${size},${scale})`),'base64'));
  await b.close()})();
