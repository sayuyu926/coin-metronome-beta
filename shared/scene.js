/* 場景：背景、天空、天氣、河流、角色、金幣和音符。角色素材由作者提供，底圖放在 assets/。 */
const Scene = (() => {
  const TAU=Math.PI*2, cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mixn=(a,b,t)=>a+(b-a)*t;
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t), css=(c,a=1)=>`rgba(${c.map(Math.round).join()},${a})`;
  const rnd=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return [c,g]};
  const base=document.currentScript?.src?.replace(/[^/]*$/,'')||'', store={};
  const img=n=>{let i=store[n];if(!i){i=store[n]=new Image();i.src=base+'assets/'+n+'.webp'}return i.complete&&i.naturalWidth?i:null};

  /* sky colours, top to horizon, and the light that falls on the world */
  const SKY={night:['#0b1030','#141d49','#22306a','#3a4a86'],dawn:['#4a5b9e','#a77fae','#f0a58a','#ffd9a0'],day:['#3f8fdc','#6db4ec','#a3d6f5','#dff2f6'],dusk:['#3b3f86','#8c5796','#e97f64','#ffc56e'],grey:['#6d7f92','#8798a8','#a5b2bd','#c4cdd2'],greyn:['#12172b','#1b2238','#282f47','#363e57']};
  const LIGHT={night:[92,106,178],dawn:[255,214,196],day:[255,255,255],dusk:[255,190,150],grey:[196,206,218]};
  const PLACE={forest:{gy:-60,w:800},town:{gy:-20,w:960},river:{gy:-80,w:960}};
  /* windows and lamps in the 960×540 artwork: x, y, glow radius, half width and half height of the pane */
  const LAMP={town:[[10,250,30,10,18],[97,250,32,20,18],[282,193,26,12,16],[620,158,26,12,15],[725,158,26,12,15],[633,247,32,18,20],[716,381,34,17,20],[847,286,28,14,16],[855,386,28,14,16],[86,380,32,18,18],[380,340,62,0,0],[573,370,62,0,0],[478,290,46,0,0],[322,404,40,0,0]],river:[[601,172,30,9,14],[612,228,34,11,16],[719,226,30,10,13]],forest:[]};

  const glow=(g,x,y,r,c,a)=>{const k=g.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,css(c,a));k.addColorStop(.45,css(c,a*.38));k.addColorStop(1,css(c,0));g.fillStyle=k;g.fillRect(x-r,y-r,r*2,r*2)};

  /* ---------- coin: shaded pixel by pixel ---------- */
  const GOLD=['#5b2a12','#94501a','#c97a1f','#eba82f','#ffcf4a','#ffe98a','#fffbe0'].map(hex), coins={};
  const star=(x,y)=>{const a=Math.atan2(y,x)+Math.PI/2,r=Math.hypot(x,y),k=TAU/5,m=Math.abs(((a%k)+k)%k-k/2)/(k/2);return r<mixn(.23,.56,m**1.15)};
  const coin=(R,f)=>{const key=R*16+f;if(coins[key])return coins[key];const S=R*2+8,[c,g]=mk(S,S),d=g.createImageData(S,S),a=f/8*Math.PI,w=Math.max(.16,Math.abs(Math.cos(a))),th=Math.sin(a)*R*.24,cx=S/2-.5,q=(1-w);
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){const ny=(y-cx)/R,fx=(x-cx+th/2)/(R*w),bx=(x-cx-th/2)/(R*w),r=Math.hypot(fx,ny),inB=Math.hypot(bx,ny)<=1||(Math.abs(x-cx)<=Math.abs(th)/2&&Math.abs(ny)<=1);let v=-1;
      if(r<=1){const l=-(fx*.55+ny*.84);if(r>.93)v=1;else if(r>.76)v=3.3+l*2.3;else if(r>.69)v=1.8-l*.8;else{v=3.4+l*1.1;if(star(fx/.95,ny/.95))v=star(fx/.95-.09/w,ny/.95-.09)?5.2+l*.5:5.9;else if(star(fx/.95-.1/w,ny/.95-.1))v=1.9}if(r<.9&&Math.abs(fx+ny*.9+.35)<.1+q*.2)v+=.9}
      else if(inB)v=(y%3==0?1.3:2.2)-ny*.7;
      if(v>=0){const p=GOLD[cl(Math.round(v),0,6)],i=(y*S+x)*4;d.data.set([...p,255],i)}}
    const s=d.data,o=new Uint8Array(S*S);for(let i=0;i<S*S;i++)o[i]=s[i*4+3]>0;for(let y=1;y<S-1;y++)for(let x=1;x<S-1;x++){const i=y*S+x;if(!o[i]&&(o[i-1]||o[i+1]||o[i-S]||o[i+S]))s.set([52,20,14,255],i*4)}
    g.putImageData(d,0,0);return coins[key]=c};

  /* ---------- real note and rest shapes ---------- */
  const INK={3:['#fff3c4','#f2b632'],2:['#ffffff','#8fd3dc'],1:['#ffffff','#d9dfee'],0:['#e6e4f2','#a9a7c6']}, glyphs={};let fontOK=false;
  try{const f=new FontFace('Notes',`url(${base}assets/notes.woff2)`);f.load().then(()=>{document.fonts.add(f);fontOK=true;for(const k in glyphs)delete glyphs[k]})}catch{}
  /* Each denominator slot is shown in the meter's actual note value, not the
     BPM reference unit. Group-only pulses combine 2/3 cells into ordinary or
     dotted notes; longer irregular groups use tied notes. */
  const noteParts=(denom,span)=>{const parts=[];let left=span;while(left>0&&parts.length<16){let best={n:1,d:denom,dot:false};for(const d of [1,2,4,8,16,32,64,128])for(const dot of [false,true]){const n=denom/d*(dot?1.5:1);if(Number.isInteger(n)&&n<=left&&n>best.n)best={n,d,dot}}parts.push(best);left-=best.n}return parts};
  const note=(lv,denom,sub,span=1)=>{
    denom=[1,2,4,8,16,32].includes(+denom)?+denom:4;sub=Math.max(1,Math.min(4,sub||1));span=Math.max(1,Math.min(16,span||1));
    const key=[lv,denom,sub,span,fontOK].join();if(glyphs[key])return glyphs[key];
    const n=lv&&span==1?sub:1,parts=noteParts(denom,span),gap=n>1?19:parts.some(p=>p.dot)?42:31,
      W=38+gap*(n>1?n:parts.length),H=78,[m,a]=mk(W,H);
    a.fillStyle='#fff';a.strokeStyle='#fff';
    const F=(t,x,y,s=46)=>{a.font=s+'px Notes';a.fillText(String.fromCharCode(t),x,y)};
    /* A small geometric fallback covers glyphs not included in the existing
       Bravura subset. The normal quarter/eighth/sixteenth shapes still use it. */
    const head=(x,y,hollow=false,wide=false)=>{a.beginPath();a.ellipse(x+9,y,wide?10:8,5.8,-.16,0,TAU);
      if(hollow)a.ellipse(x+9,y,wide?6:4.8,2.7,-.16,0,TAU);a.fill('evenodd')};
    const flag=(x,y)=>{a.beginPath();a.moveTo(x,y);a.quadraticCurveTo(x+13,y+9,x+7,y+21);a.quadraticCurveTo(x+10,y+10,x,y+7);a.closePath();a.fill()};
    const drawNote=(d,x,dot=false)=>{
      const glyph={4:0xE1D5,8:0xE1D7,16:0xE1D9}[d];
      if(fontOK&&glyph)F(glyph,x,62);
      else{head(x,56,d<=2,d==1);if(d>1){a.fillRect(x+15,15,2,42);for(let b=0;b<Math.max(0,Math.log2(d/4));b++)flag(x+16,15+b*7)}}
      if(dot){a.beginPath();a.arc(x+29,54,2.8,0,TAU);a.fill()}
    };
    const drawRest=(d,x,dot=false)=>{
      const glyph={4:0xE4E5,8:0xE4E6,16:0xE4E7}[d];
      if(fontOK&&glyph)F(glyph,x+4,46);
      else if(d<=2){a.fillRect(x+1,39,25,2);a.fillRect(x+6,d==1?41:33,15,6)}
      else if(d==4){a.lineWidth=5;a.beginPath();a.moveTo(x+16,13);a.lineTo(x+11,27);a.lineTo(x+19,37);a.lineTo(x+9,48);a.lineTo(x+15,61);a.stroke()}
      else{const flags=Math.max(1,Math.log2(d/4)),top=20;for(let b=0;b<flags;b++){const y=top+b*7;a.beginPath();a.ellipse(x+9,y,4.5,3.5,0,0,TAU);a.fill();a.beginPath();a.moveTo(x+11,y);a.quadraticCurveTo(x+19,y-3,x+21,y-8);a.lineWidth=2;a.stroke()}a.beginPath();a.moveTo(x+21,top-8);a.lineTo(x+12,66);a.lineWidth=2.5;a.stroke()}
      if(dot){a.beginPath();a.arc(x+29,40,2.8,0,TAU);a.fill()}
    };
    if(n>1){const actual=denom*(n==3?2:n),x0=10,sw=2,hw=13,top=16,beams=Math.max(0,Math.log2(actual/4));
      if(beams){for(let i=0;i<n;i++){if(fontOK)F(0xE0A4,x0+i*gap,62);else head(x0+i*gap,56);a.fillRect(x0+i*gap+hw-1,top,sw,45)}
        for(let b=0;b<beams;b++)a.fillRect(x0+hw-1,top+b*7,(n-1)*gap+sw,4)}
      else for(let i=0;i<n;i++)drawNote(actual,x0+i*gap);
      if(n==3){if(!beams){a.fillRect(x0,8,12,2);a.fillRect(x0+2*gap-5,8,15,2);a.fillRect(x0,8,2,7);a.fillRect(x0+2*gap+8,8,2,7)}
        if(fontOK)F(0xE883,x0+gap+hw-6,13,30);else{a.font='bold 14px sans-serif';a.fillText('3',x0+gap+4,13)}}
    }else{
      for(let i=0;i<parts.length;i++){const x=10+i*gap,p=parts[i];lv?drawNote(p.d,x,p.dot):drawRest(p.d,x,p.dot);
        if(lv&&i<parts.length-1){a.lineWidth=2.1;a.beginPath();a.moveTo(x+11,64);a.quadraticCurveTo(x+gap/2+11,75,x+gap+11,64);a.stroke()}}
    }
    const src=a.getImageData(0,0,W,H).data,[c,g]=mk(W,H),d=g.createImageData(W,H),[hi,lo]=INK[lv].map(hex),on=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&src[(y*W+x)*4+3]>110;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(on(x,y))d.data.set([...(!on(x-1,y)||!on(x,y-1)?hi:mix(hi,lo,cl(y/H*1.5))).map(Math.round),255],i);else{let e=0;for(let q=-2;q<=2;q++)for(let p=-2;p<=2;p++)if(p*p+q*q<6&&on(x+p,y+q))e=1;if(e)d.data.set([38,24,48,255],i)}}
    g.putImageData(d,0,0);const ks=Object.keys(glyphs);if(ks.length>200)delete glyphs[ks[0]];return glyphs[key]=c};

  /* ---------- clouds: lit from above, four tones ---------- */
  const puffs={};const cloud=(seed)=>{if(puffs[seed])return puffs[seed];const W=210,H=86,[c,g]=mk(W,H),d=g.createImageData(W,H),b=[];const n=7+Math.floor(rnd(seed)*4);for(let i=0;i<n;i++){const u=i/(n-1);b.push([30+u*150,62-Math.sin(u*Math.PI)*22*rnd(seed+i+3)-4,13+Math.sin(u*Math.PI)*17*(.6+rnd(seed+i*7)*.5)])}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=-1;for(const [bx,by,r] of b){const dx=x-bx,dy=(y-by)*1.15,q=Math.hypot(dx,dy)+(rnd(x*3.1+y*17.7)-.5)*1.6;if(q<r&&y<68){const v=.62-(dy/r)*.42-(dx/r)*.16;best=Math.max(best,v)}}if(best>=0){const t=[.45,.66,.85,1][cl(Math.floor((best+(x+y)%2*.07)*4-.35),0,3)];d.data.set([255*t,255*t,255*t,255],(y*W+x)*4)}}
    g.putImageData(d,0,0);return puffs[seed]=c};
  const tinted={};const tintCloud=(seed,col,key)=>{const k=seed+key;if(tinted[k])return tinted[k];const s=cloud(seed),[c,g]=mk(s.width,s.height);g.drawImage(s,0,0);g.globalCompositeOperation='multiply';g.fillStyle=css(col);g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(s,0,0);const ks=Object.keys(tinted);if(ks.length>60)delete tinted[ks[0]];return tinted[k]=c};

  const Scene=(canvas,size=null)=>{ const g=canvas.getContext('2d',{alpha:false});let W=960,H=500,zoom=1,T=0,last=0,D=0,lastPos=null,pops=[],dust=[],fish=null,seen=-1,flash=0,nextFlash=6,wx=null,cloudA=0,sprites={},bgc={key:''},mir=null,mirg=null;
    /* one drop, pixel by pixel in its own axis: a point that swells into a round end */
    const CW=[0,2,14,8,2,10,8],sweat=(x0,y0,ang,dist,z)=>{const L=23*z,rr=6.8*z,c=Math.cos(ang),n=Math.sin(ang),x1=x0-c*dist,y1=y0+n*dist,at=(px,py)=>{const dx=px-x1,dy=py-y1,a=-dx*c+dy*n,b=dx*n+dy*c,q=L-rr;if(a<0)return 9;const w=a<q?rr*Math.pow(a/q,1.25):Math.sqrt(Math.max(0,rr*rr-(a-q)**2));return a>L?9:Math.abs(b)-w};
      const cx=Math.round(x1-c*L/2),cy=Math.round(y1+n*L/2),m=Math.ceil(L*.75)+2;for(let y=cy-m;y<=cy+m;y++)for(let x=cx-m;x<=cx+m;x++){const v=at(x,y);let k='';if(v<=0)k=at(x-2,y-2)>0&&at(x+1,y+1)<0?'#d6f1ff':at(x+2,y+2)>0?'#2f8fe0':'#56b4f5';else if(at(x-1,y)<=0||at(x+1,y)<=0||at(x,y-1)<=0||at(x,y+1)<=0)k='#173f78';if(k){g.fillStyle=k;g.fillRect(x,y,1,1)}}};
    const fit=()=>{if(size){const {w,h}=size();if(canvas.width!=w||canvas.height!=h){canvas.width=W=w;canvas.height=H=h;g.imageSmoothingEnabled=false}return}const w=canvas.parentElement.clientWidth;if(!w)return;const p=canvas.parentElement.clientHeight||400;zoom=Math.max(w<700?.75:1,Math.ceil(p/540*4)/4);const h=Math.ceil(p/zoom),nw=Math.ceil(w/zoom);if(canvas.width!=nw||canvas.height!=h){canvas.width=W=nw;canvas.height=H=h}canvas.style.width=W*zoom+'px';canvas.style.height=H*zoom+'px';g.imageSmoothingEnabled=false};
    fit();const ro=new ResizeObserver(fit);ro.observe(canvas.parentElement);
    const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
    /* sprite sheets take on the colour of the light, a little less than the scenery so they stay readable */
    const sheet=(name,L,lk)=>{const i=img(name);if(!i)return null;const k=name+lk;if(sprites[k])return sprites[k];const ks=Object.keys(sprites);if(ks.length>8)delete sprites[ks[0]];const [c,q]=mk(i.naturalWidth,i.naturalHeight);q.drawImage(i,0,0);q.globalCompositeOperation='multiply';q.fillStyle=css(mix(L,[255,255,255],.42));q.fillRect(0,0,c.width,c.height);q.globalCompositeOperation='destination-in';q.drawImage(i,0,0);return sprites[k]=c};
    const backdrop=(place,L,lk,lamps,snow)=>{const i=img(place);if(!i)return null;const k=[place,lk,Math.round(lamps*8),snow].join();if(bgc.key==k)return bgc.c;const [c,q]=mk(960,540);q.drawImage(i,0,0);
      if(snow){q.globalCompositeOperation='source-atop';const [m,n]=mk(960,540);n.drawImage(i,0,0);n.globalCompositeOperation='destination-out';n.drawImage(i,0,5);q.globalAlpha=.92;q.globalCompositeOperation='source-atop';const [w,z]=mk(960,540);z.drawImage(m,0,0);z.globalCompositeOperation='source-in';z.fillStyle='#f4f8ff';z.fillRect(0,0,960,540);q.drawImage(w,0,0);q.globalAlpha=1;const gy=place=='town'?476:place=='river'?455:456;for(let y=gy;y<540;y+=2)for(let x=0;x<960;x+=2)if((()=>{const e=1-Math.abs((y-gy)/(540-gy)-.35)*1.1,v=.5+.28*Math.sin(x*.021+y*.07)+.22*Math.sin(x*.053-y*.11+2)+(rnd(x*1.7+y*91)-.5)*.16;return place=='forest'&&y>478?v>.9:v<e*.98})()){q.fillStyle=rnd(x+y*3)>.12?'#eef4fd':'#cfddf0';q.fillRect(x,y,2,2)}}
      q.globalCompositeOperation='multiply';q.fillStyle=css(L);q.fillRect(0,0,960,540);q.globalCompositeOperation='destination-in';q.drawImage(i,0,0);
      if(lamps>.02){q.globalCompositeOperation='source-atop';for(const [x,y,r,w,h] of LAMP[place]){if(w){q.globalCompositeOperation='overlay';q.fillStyle=`rgba(255,196,92,${.95*lamps})`;q.fillRect(x-w,y-h,w*2,h*2);q.globalCompositeOperation='screen';q.fillStyle=`rgba(255,170,60,${.42*lamps})`;q.fillRect(x-w,y-h,w*2,h*2)}q.globalCompositeOperation='screen';glow(q,x,y,r*1.7,[255,176,84],(w?.42:.8)*lamps)}q.globalCompositeOperation='destination-in';q.drawImage(i,0,0)}
      bgc={key:k,c};return c};
    const tile=(c,off,oy,P)=>{const i0=Math.floor(off/P);for(let i=i0;i*P-off<W;i++){const x=Math.round(i*P-off);if(((i%2)+2)%2){g.save();g.translate(x+P,oy);g.scale(-1,1);g.drawImage(c,0,0,P,540,0,0,P,540);g.restore()}else g.drawImage(c,0,0,P,540,x,oy,P,540)}};
    const ridge=(col,off,y0,amp,f,trees)=>{g.fillStyle=col;const o=Math.floor(off);for(let x=0;x<W;x+=2){const u=(x+o-(o%2))*f;let h=y0-amp*(.5*Math.sin(u)+.3*Math.sin(u*2.3+1)+.2*Math.sin(u*4.7+2));if(trees){const p=(x+o-(o%2))/trees,k=Math.floor(p),q=Math.abs(p-k-.5)*2;h-=(1-q)*(10+rnd(k)*22)}g.fillRect(x,Math.round(h/2)*2,2,H)}};
    const castle=(col,off)=>{const x=Math.round(W*.62-off);g.fillStyle=col;[[0,60,150,120],[-14,20,34,160],[62,-18,40,200],[136,34,32,146]].forEach(([a,b,w,h])=>{g.fillRect(x+a,150+b,w,h);for(let i=0;i<w-4;i+=10)g.fillRect(x+a+i,143+b,6,8)});[[-14,20,34],[62,-18,40],[136,34,32]].forEach(([a,b,w])=>{for(let i=0;i<w/2+3;i++)g.fillRect(x+a-3+i,143+b-i*1.7,w+6-i*2,2)});g.fillRect(x+81,68,2,20);g.fillRect(x+83,68,14,7)};

    /* s: on,bpm,div,denom,groups,sub,lv,cell,n,frac,len,who,skin,focus,pet,place,hour,rise,set,weather,items,calm */
    return (s,ms)=>{if(size)fit();const dt=Math.min(.1,(ms-last)/1000||0);last=ms;if(!s.calm)T+=dt;const L=s.lv.length,bps=s.bpm/60,run=s.bpm>=125,pl=PLACE[s.place],G=H+pl.gy,beatPx=s.bpm<80?152:s.bpm<125?118:s.bpm<160?146:180,sp=Math.max(Math.min(300,beatPx/s.div),s.items=='note'?26+19*Math.max(1,s.sub):48);
      const posn=s.on?s.n+s.frac:null;if(posn!=null&&lastPos!=null&&!s.calm){const q=posn-lastPos;if(q>0&&q<3)D+=q*sp}lastPos=posn;
      const beats=s.on?posn/s.div:0,hx=Math.round(W<700?Math.max(196,W*.4):Math.min(W*.36,430));
      // light
      const h=s.hour,day=cl((h-s.rise+.8)/1.6)*cl((s.set+.8-h)/1.6),dawn=Math.exp(-(((h-s.rise-.1)/.75)**2)),dusk=Math.exp(-(((h-s.set+.1)/.85)**2)),W0=s.weather,wet=W0=='rain'||W0=='storm',dull={clear:0,cloudy:.4,rain:.82,storm:1,snow:.7,fog:.75}[W0]||0;
      let sky=SKY.night.map((c,i)=>mix(hex(c),hex(SKY.day[i]),day));sky=sky.map((c,i)=>mix(mix(c,hex(SKY.dawn[i]),dawn*.9*(1-dull*.7)),hex(SKY.dusk[i]),dusk*.92*(1-dull*.7)));sky=sky.map((c,i)=>mix(c,mix(hex(SKY.greyn[i]),hex(SKY.grey[i]),day),dull));
      let lt=mix(LIGHT.night,LIGHT.day,day);lt=mix(mix(lt,LIGHT.dawn,dawn*.6),LIGHT.dusk,dusk*.75);lt=mix(lt,lt.map((v,i)=>v*LIGHT.grey[i]/255),dull*(W0=='storm'?1.5:1)).map(v=>cl(v,0,255));lt=lt.map(v=>Math.round(v/6)*6);
      const lk=lt.join(),night=1-day,lamps=cl(night*1.5-.15+dull*.22*(W0=='storm'||wet?1:0));
      // sky
      const hz=Math.round(H*.74);const bands=26;for(let i=0;i<bands;i++){const u=i/(bands-1)*3,k=Math.min(2,Math.floor(u)),c=mix(sky[k],sky[k+1],u-k),y=Math.floor(i*hz/bands);R(css(c),0,y,W,Math.ceil(hz/bands)+1);g.fillStyle=css(c);if(i)for(let x=(i%2)*2;x<W;x+=4)g.fillRect(x,y-2,2,2)}
      R(css(sky[3]),0,hz,W,H-hz);
      const stars=cl(night*1.4-.4)*(1-dull);if(stars>.05)for(let i=0;i<90;i++){const x=rnd(i)*W,y=rnd(i+200)*H*.5,tw=.55+.45*Math.sin(T*1.5+i*2.1);g.globalAlpha=stars*tw;R(i%7?'#fff':'#ffe9b0',x,y,i%11?1:2,i%11?1:2)}g.globalAlpha=1;
      const arc=(u)=>[W*(.12+.76*u),H*.44-Math.sin(u*Math.PI)*H*.35];const su=(h-s.rise)/(s.set-s.rise);
      if(su>-.04&&su<1.04&&dull<.8){const [x,y]=arc(cl(su,-.04,1.04)),low=1-Math.sin(cl(su)*Math.PI),c=mix([255,246,206],[255,176,96],low);glow(g,x,y,130,c,.6*(1-dull));g.globalAlpha=1-dull*.8;for(let r=22;r>0;r-=2){}g.fillStyle=css(c);for(let yy=-20;yy<=20;yy+=2){const q=Math.floor(Math.sqrt(400-yy*yy)/2)*2;g.fillRect(Math.round(x-q),Math.round(y+yy),q*2,2)}g.fillStyle='rgba(255,255,255,.55)';for(let yy=-14;yy<=8;yy+=2){const q=Math.floor(Math.sqrt(Math.max(0,196-yy*yy*1.2))/2)*2;g.fillRect(Math.round(x-q-2),Math.round(y+yy-2),q*2-2,2)}g.globalAlpha=1}
      else if(su<=-.04||su>=1.04){const nl=24-(s.set-s.rise),nh=((h-s.set)+24)%24,[x,y]=arc(cl(nh/nl));if(dull<.8){glow(g,x,y,110,[214,226,255],.42*(1-dull));g.globalAlpha=1-dull*.85;for(let yy=-18;yy<=18;yy+=2){const q=Math.floor(Math.sqrt(324-yy*yy)/2)*2;R('#f3f0dc',x-q,y+yy,q*2,2);R('#d9d6c6',x+q*.45,y+yy,Math.ceil(q*.55),2)}[[-8,-6,6,4],[2,4,8,6],[-6,8,4,2],[6,-8,4,4]].forEach(m=>R('#c5c3ba',x+m[0],y+m[1],m[2],m[3]));g.globalAlpha=1}}
      const nc={clear:3,cloudy:8,rain:11,storm:12,snow:9,fog:6}[W0]??3,cc=mix(mix([92,104,150],[255,255,255],day),[255,196,170],Math.max(dawn,dusk)*.6),cd=mix(cc,cc.map(v=>v*(W0=='storm'?.42:.66)),dull).map(v=>Math.round(v/10)*10),ck=cd.join();
      for(let i=0;i<nc;i++){const span=W+260,x=((rnd(i+5)*span+T*(5+rnd(i)*7)-D*.03)%span+span)%span-230,y=rnd(i+40)*H*.24-14;g.globalAlpha=W0=='clear'?.92:.96;g.drawImage(tintCloud(i%6,cd,ck),Math.round(x),Math.round(y))}g.globalAlpha=1;
      const egg=s.egg&&!s.calm&&typeof SceneEggs!=='undefined'?s.egg:null,ee=egg?{W,H,G,hx,up:0,pup:0,petX:hx-118,L:lt,lk,sheet:n=>sheet(n,lt,lk),others:[1,2,3,4,5,6].filter(n=>n!=s.who)}:null,pose=egg?SceneEggs.pose(egg):null;
      if(egg)SceneEggs.draw('sky',g,s,ee);
      // distance
      const far=(t)=>css(mix(mix([70,110,120],sky[3],t).map((v,i)=>v*lt[i]/255),sky[3],t*.35));
      if(s.place=='town'){castle(far(.62),((D*.05)%(W*1.6)+W*1.6)%(W*1.6)-W*.35);ridge(far(.45),D*.1,H*.62,22,.008,0)}else if(s.place=='forest'){ridge(far(.72),D*.1,H*.42,18,.007,26);ridge(far(.5),D*.22+300,H*.52,16,.01,34);ridge(far(.3),D*.4+80,H*.62,12,.013,46)}else ridge(far(.68),D*.08,H*.42,34,.006,0);
      // artwork
      const oy=s.place=='river'?H-62-518:H-540,bg=backdrop(s.place,lt,lk,lamps,W0=='snow');if(bg)tile(bg,D,oy,pl.w);else R(far(.2),0,G,W,H-G);
      if(s.place=='river'&&bg){const m=img('water');if(m){/* moving light on the mill pond */const P=960,i0=Math.floor(D/P);for(let i=i0;i*P-D<W;i++){const x0=Math.round(i*P-D),fl=((i%2)+2)%2;if(!river.c)[river.c,river.g]=mk(960,140);const q=river.g;q.globalCompositeOperation='source-over';q.clearRect(0,0,960,140);for(let k=0;k<120;k++){const yy=Math.floor(rnd(k)*136),w=8+rnd(k+9)*26*(.4+yy/136),x=((rnd(k+60)*960+T*(8+yy*.16))%980+980)%980-20,a=.25+.35*Math.sin(T*2.2+k);if(a>0){q.fillStyle=day>.4?`rgba(225,246,255,${a})`:`rgba(150,180,255,${a*.8})`;q.fillRect(Math.round(x),yy,Math.round(w),yy>80?2:1)}}q.globalCompositeOperation='destination-in';q.drawImage(m,0,-270);g.save();if(fl){g.translate(x0+P,oy+270);g.scale(-1,1);g.drawImage(river.c,0,0)}else g.drawImage(river.c,x0,oy+270);g.restore();
          const sx=fl?x0+P-748:x0+748;for(let k=0;k<16;k++){const u=(T*1.7+rnd(k))%1;R(`rgba(240,251,255,${.9*(1-u)})`,sx+(rnd(k+3)-.5)*130,oy+350-Math.sin(u*Math.PI)*(8+rnd(k)*12),2,2)}}}}
      if(s.place=='forest'&&night>.5&&!wet&&W0!='snow')for(let i=0;i<22;i++){const x=((rnd(i)*W*1.2-D*.8+Math.sin(T*.6+i)*22)%(W+40)+W+40)%(W+40)-20,y=G-26-rnd(i+8)*170+Math.sin(T*.9+i*2)*12,a=.5+.5*Math.sin(T*1.8+i*1.7);glow(g,x,y,13,[210,255,130],a*.55);g.globalAlpha=a;R('#f4ffc0',x-1,y-1,2,2);g.globalAlpha=1}
      if(s.place=='forest'&&day>.3&&!wet&&W0!='snow')for(let i=0;i<9;i++){const u=(T*.07+rnd(i))%1,x=((rnd(i+4)*W-D*.9-u*60+Math.sin(T*1.4+i)*16)%(W+30)+W+30)%(W+30)-15,y=60+u*(G-70);R(['#b8cf4a','#e0b13c','#7fae3a'][i%3],x,y,Math.sin(T*4+i)>0?4:2,3)}
      if(s.place=='town'&&s.weather!='storm'&&!wet)for(let i=0;i<10;i++){const u=(T*.16+i/10)%1,P=1920,bx=((378-D)%P+P)%P-(W<P?0:0);[bx,bx-P].forEach(b=>{g.globalAlpha=.32*(1-u);const z=8+u*22;R(css(mix([210,210,220],sky[2],.4)),b-z/2+Math.sin(T+i)*4+u*24,oy+76-u*84,Math.round(z),Math.round(z*.7))});g.globalAlpha=1}
      if(egg)SceneEggs.draw('far',g,s,ee);
      // beat objects
      const step=s.on?s.frac:0,coinY=v=>G-(v==3?176:v==2?116:84),RR=[0,13,16,21],groupStarts=new Map();if(s.sub===0){let i=0;for(const len of s.groups||Array(L).fill(1)){groupStarts.set(i,len);i+=len}}
      for(let j=s.on?1:0;j<Math.ceil((W-hx)/sp)+2;j++){const i=((s.cell+j)%L+L)%L,v=s.lv[i],x=hx+(j-step)*sp+(s.on?0:120),bob=s.calm?0:Math.sin(T*2.6+j*.9)*2.5;if(s.items=='note'){if(j-step<.1&&s.on||s.sub===0&&!groupStarts.has(i))continue;const c=note(v,s.denom??(s.div==1?4:8),s.sub,s.sub===0?groupStarts.get(i):1),w=v==3?-150:v==2?-112:-96;g.drawImage(c,Math.round(x-24),Math.round(G+w-34+bob))}
        else if(v){if(j-step<.1&&s.on)continue;const r=RR[v],y=coinY(v)+bob,f=s.calm?0:Math.floor(T*9+j*1.5)%8,c=coin(r,f);if(v==3)glow(g,x,y,52,[255,214,110],.34);g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height/2));if(!s.calm&&(T*1.3+j*.37)%1<.22){const k=((T*1.3+j*.37)%1)/.22,z=Math.round(1+Math.sin(k*Math.PI)*4),a=x-r*.45,b=y-r*.5;R('#fff',a-z,b,z*2+1,1);R('#fff',a,b-z,1,z*2+1)}}}
      if(s.on&&s.n!=seen){seen=s.n;const v=s.lv[s.cell];if(v)pops.push({t:0,y:s.items=='note'?G-(v==3?150:112):coinY(v),v,note:s.items=='note'});if(run&&!s.calm)for(let i=0;i<4;i++)dust.push({x:hx-24-rnd(seen+i)*20,t:-i*.03,k:rnd(i+seen)});if(v==3&&s.n&&s.place=='river'&&Math.floor(s.n/L)%4==0&&!s.calm)fish={t:0,x:W*.72}}
      // figures
      const toNext=(1-step)*s.len,since=step*s.len,nv=s.lv[(s.cell+1)%L],cv=s.lv[s.cell],air=Math.min(.34,.46/bps);const lift=(shift,ht)=>{if(!s.on||s.calm)return 0;let u=0;const k=(d,v)=>{const q=v==3?1:v==2&&s.div==1?.24:0;if(q&&Math.abs(d)<air)u=Math.max(u,(1-(d/air)**2)*ht*q)};k(toNext-shift,nv);k(since+shift,cv);return u};
      const up=lift(0,58),pup=Math.max(lift(-.1,34),pose?.pet||0),ph=beats*(s.bpm<80?1:.5),fr=((Math.floor(ph*4+.5)%4)+4)%4,name=`chars/${s.who}${s.skin}${s.focus?1:0}`,ch=sheet(name,lt,lk)||sheet(`chars/${s.who}${s.skin}0`,lt,lk);
      const cellX=!s.on||pose?.front?0:up>14?6:run?6+fr:2+fr,breath=!s.on&&!s.calm?Math.round(Math.sin(T*2.2)*.9+.9):0,px=hx-64,stride=s.on&&!s.calm&&up<2?Math.abs(Math.sin(ph*TAU))*(run?4:1.5):0,py=G-124-Math.round(Math.max(up,pose?.hop||0)+stride);
      const shadow=(x,w,u)=>{const k=1-u/110;g.fillStyle=`rgba(14,12,30,${.34*k})`;for(let y=-4;y<=4;y+=2){const q=Math.round(w*k*Math.sqrt(1-(y/5)**2)/2)*2;g.fillRect(Math.round(x-q),G+y,q*2,2)}};
      if(s.pet!='none'){const ps=sheet(s.pet,lt,lk);const long=!s.on&&T%30>16;if(ps){const pf=!s.on?(long?1:0):run||pup>8?(pup>8?3:fr%2?4:3):fr%2?4:2,qx=hx-118,bobp=s.on&&!s.calm?Math.abs(Math.sin(ph*TAU))*(run?5:2):0,br=!s.on&&!s.calm?(Math.sin(T*(long?1.4:2.4))>.3?1:0):0;shadow(qx,pf==3?44:32,pup);g.drawImage(ps,pf*128,0,128,96,qx-64,G-92-Math.round(pup+bobp)+2+br,128,96-br);if(long){g.fillStyle='#fff';for(let k=0;k<2;k++){const u=(T*.4+k*.5)%1,z=2,zx=qx+34+u*14,zy=G-54-u*26;g.globalAlpha=1-u;[[0,0,4],[3,1,1],[2,2,1],[1,3,1],[0,4,4]].forEach(([a,b,w])=>R('#fff',zx+a*z,zy+b*z,w*z,z))}g.globalAlpha=1}}}
      dust=dust.filter(p=>(p.t+=dt)<.55);if(s.on)dust.forEach(p=>{if(p.t<0)return;p.x-=dt*bps*sp*s.div;const k=p.t/.55,z=Math.round((3+p.k*4)*(1-k)+1);g.globalAlpha=.75*(1-k);R(css(mix([226,208,176],lt,.25)),p.x,G-2-k*(10+p.k*10),z,z)});g.globalAlpha=1;
      if(s.on&&s.bpm>=170&&!s.calm)for(let i=0;i<9;i++){const x=hx-60-((T*700+i*97)%360),w=26+rnd(i)*34;R(`rgba(255,255,255,${.16+rnd(i+2)*.3})`,x,G-114+i*12,w,2)}
      if(ch){shadow(hx,30,up);if(s.on)g.drawImage(ch,cellX*128,0,128,128,px,py,128,128);else{g.drawImage(ch,0,92,128,36,px,py+92,128,36);g.drawImage(ch,0,0,128,92,px,py+breath,128,92)}}
      /* sweat, comic style: big drops behind the head, pointed end towards it, thrown back on every beat */
      if(s.on&&s.bpm>=160&&!s.calm){const hard=s.bpm>=190,u=beats%1,fl=Math.sin(Math.min(1,u*1.25)*Math.PI*.5)*12,f=Math.floor(beats)%2;g.globalAlpha=cl((1.06-u)*3);
        for(const [ang,d,z] of hard?[[-.72,0,1.1],[-.12,4,1.25],[.46,0,1.05]]:[[-.5,0,1],[.16,2,1]])sweat(hx-32-(CW[s.who]||0),py+36,ang+(f?.07:-.07),2+d+fl,z);g.globalAlpha=1}
      pops=pops.filter(p=>(p.t+=dt)<.5);pops.forEach(p=>{const k=p.t/.5,n=p.v==3?12:7;for(let i=0;i<n;i++){const a=i/n*TAU+p.v,r=8+k*(p.v==3?46:26),z=k<.5?3:2;g.globalAlpha=1-k;R(i%2?'#fff6cf':p.note?'#9fe0ea':'#ffcf4a',hx+Math.cos(a)*r,p.y+Math.sin(a)*r+k*k*16,z,z)}if(!p.note){g.globalAlpha=1-k;const c=coin(11,Math.floor(p.t*40)%8);if(k<.6)g.drawImage(c,Math.round(hx-c.width/2),Math.round(Math.min(p.y,G-142)-c.height/2-k*40))}g.globalAlpha=1});
      if(egg)SceneEggs.draw('front',g,s,Object.assign(ee,{up,pup}));
      // river in front, reflecting everything above it
      if(s.place=='river'){const Y=H-62;if(!mir||mir.width!=W)[mir,mirg]=mk(W,130);mirg.drawImage(canvas,0,Y-126,W,126,0,0,W,126);for(let y=0;y<62;y+=2){const k=y/62,off=Math.round(Math.sin(y*.33+T*3)*(1+k*5)+Math.sin(y*.12-T*1.7)*2);const sy=121-Math.round(y*1.9);g.drawImage(mir,0,sy,W,2,off,Y+y,W,2);if(off>0)g.drawImage(mir,0,sy,off,2,0,Y+y,off,2);else if(off<0)g.drawImage(mir,W+off,sy,-off,2,W+off,Y+y,-off,2)}
        const wc=mix([22,58,120],[44,128,190],day).map((v,i)=>v*mixn(1,lt[i]/255,.4)),q=g.createLinearGradient(0,Y,0,H);q.addColorStop(0,css(wc,.5));q.addColorStop(1,css(wc.map(v=>v*.7),.86));g.fillStyle=q;g.fillRect(0,Y,W,62);R(css(mix([90,120,170],[222,246,250],day),.8),0,Y,W,2);R(css(wc.map(v=>v*.5),.7),0,Y-2,W,2);
        const fl=D+T*(26+(s.on?s.bpm*.3:0));for(let r=0;r<9;r++){const y=Y+5+r*6.4,gap=70+r*16,sp2=.8+r*.09,o=fl*sp2+r*47;for(let i=Math.floor(o/gap)-1;i*gap-o<W+60;i++){const x=i*gap-o+rnd(i+r*50)*gap*.6,w=14+rnd(i*3+r)*(22+r*5),b=Math.sin(T*2.4+i+r)*1.4;g.globalAlpha=.3+.4*rnd(i+r*7);R(css(mix([110,150,220],[190,234,250],day)),x,y+b,w,2);R(css(mix([150,180,235],[240,252,255],day)),x+4,y+b-2,w*.45,2)}}g.globalAlpha=1;
        for(let i=Math.floor(fl/430)-1;i*430-fl<W+80;i++){const x=Math.round(i*430-fl+rnd(i)*200),y=Y+24+Math.floor(rnd(i+3)*22)+Math.round(Math.sin(T*1.6+i));const t=c=>css(hex(c).map((v,k)=>v*lt[k]/255));R(t('#1f5a3f'),x+2,y+4,34,4);R(t('#3f9450'),x,y,36,5);R(t('#5cb75f'),x+4,y-2,28,4);R(t('#93d977'),x+7,y-1,12,1);R(t('#2f7a44'),x+17,y-1,2,5);if(rnd(i+9)>.35){R(t('#f7a8c4'),x+20,y-9,12,6);R(t('#ffd9e6'),x+22,y-12,8,6);R(t('#ffffff'),x+24,y-10,4,3);R(t('#ffd34d'),x+25,y-7,2,2)}}
        if(fish){fish.t+=dt*.95;const k=fish.t;if(k>1)fish=null;else{const x=fish.x-k*96,y=Y+30-Math.sin(k*Math.PI)*92,a=Math.atan2(-Math.cos(k*Math.PI)*92*Math.PI,-96);g.save();g.translate(Math.round(x),Math.round(y));g.rotate(a);[['#c9502a',-13,-5,24,10],['#f08a45',-11,-6,20,8],['#ffe3bd',-9,2,18,3],['#fff3e0',3,-4,4,6],['#c9502a',-20,-6,6,5],['#c9502a',-20,2,6,5],['#f5a15c',-16,-3,5,6],['#2a1830',7,-3,2,2]].forEach(b=>{g.fillStyle=b[0];g.fillRect(b[1],b[2],b[3],b[4])});g.restore();if(k<.2||k>.8){const u=k<.2?k/.2:(k-.8)/.2,cx=k<.2?fish.x:fish.x-96;for(let i=0;i<8;i++)R('#e9f8ff',cx+(i-3.5)*(3+u*5),Y+26-Math.sin(u*Math.PI)*(8+i%3*7),3,3)}}}}
      if(egg)SceneEggs.draw('water',g,s,ee);
      // weather
      const wind=W0=='storm'?.5:.2;if(wet&&!s.calm){const n=Math.round(W*(W0=='storm'?.3:.18));g.fillStyle='#e2efff';for(let b=0;b<3;b++){g.globalAlpha=.4+b*.16;g.beginPath();for(let i=b;i<n;i+=3){const z=(b+rnd(i))/3,v=620+z*420,len=9+z*13,y=(rnd(i+500)*H+T*v)%(H+40)-20,x=((rnd(i+900)*W-D*(.4+z*.5)-y*wind)%W+W)%W;for(let k=0;k<len;k+=3)g.rect(Math.round(x-k*wind),Math.round(y+k),1,3)}g.fill()}
        for(let i=0;i<W/22;i++){const u=(T*2.6+rnd(i))%1,c=Math.floor(T*2.6+rnd(i)),x=((rnd(i*7+c)*W-D)%W+W)%W,y=G-6+rnd(i+c*3)*(H-G+4);g.globalAlpha=.7*(1-u);R('#e6f3ff',x-1-u*4,y-u*4,2,1);R('#e6f3ff',x+1+u*4,y-u*4,2,1)}g.globalAlpha=1}
      if(W0=='snow'&&!s.calm)for(let i=0;i<W/6;i++){const z=rnd(i),y=(rnd(i+300)*H+T*(26+z*46))%(H+10)-5,x=((rnd(i+700)*W-D*(.3+z*.7)+Math.sin(T*(.7+z)+i)*14)%W+W)%W,q=z>.8?4:z>.4?3:2;g.globalAlpha=.55+z*.45;R('#fff',x,y,q,q)}g.globalAlpha=1;
      if(W0=='fog'){for(let i=0;i<4;i++){const y=H*(.42+i*.13),q=g.createLinearGradient(0,y-70,0,y+70),c=mix([88,98,130],[226,232,236],day);q.addColorStop(0,css(c,0));q.addColorStop(.5,css(c,.3+.08*Math.sin(T*.3+i)));q.addColorStop(1,css(c,0));g.fillStyle=q;g.fillRect(0,y-70,W,140)}}
      if(W0=='storm'&&!s.calm){nextFlash-=dt;if(nextFlash<0){nextFlash=11+rnd(T)*9;flash=1}if(flash>0){flash=Math.max(0,flash-dt*1.6);g.fillStyle=`rgba(214,224,255,${flash*flash*.3})`;g.fillRect(0,0,W,H)}}
    }};
  function river(){}
  Scene.sheet=n=>img(n);
  Scene.disc=c=>{const s=coin(9,0),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(s,Math.round((20-s.width)/2),Math.round((20-s.height)/2))};
  return Scene;
})();
