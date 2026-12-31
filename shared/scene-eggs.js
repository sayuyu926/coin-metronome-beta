/* Little surprises in the scenery, on the beat.
   Two separate parts: director() decides when, from the bars that were really played, and never touches audio;
   draw() paints what was chosen. Nothing here makes a sound or changes a setting. */
(global=>{
'use strict';
/* seconds of playing from the end of one surprise to the next; it then waits for a first beat */
const LEVELS={off:null,low:[40,60],mid:[20,40],high:[10,20]},FIRST=[10,15];
const ANY=['clear','cloudy','fog','rain','storm','snow'],DRY=['clear','cloudy','fog','snow'],FAIR=['clear','cloudy'],NOSNOW=['clear','cloudy','fog'];
/* what may appear where. One line is one way to meet it, and everything on that line must hold; what is not named does not
   matter. The album shows the same lines as hints. sky: the stage is high enough to show some of it */
const WHERE={
  butterfly:[{place:['forest','river'],weather:FAIR,time:'day'}],
  squirrel:[{place:['forest'],weather:NOSNOW,time:'day'}],
  leaves:[{place:['forest'],weather:['clear','cloudy','fog','rain','storm']}],
  spirit:[{place:['forest'],weather:DRY,time:'night'}],
  rabbit:[{place:['forest'],weather:DRY,time:'night'},{place:['forest','river'],weather:['snow']}],
  passer:[{place:['town'],weather:['clear','cloudy','fog','rain','snow']}],
  stray:[{place:['town'],weather:['clear','cloudy','fog','rain','snow']}],
  pigeons:[{place:['town'],weather:DRY,time:'day'}],
  ducks:[{place:['river'],weather:['clear','cloudy','fog','rain']}],
  dragonfly:[{place:['river'],weather:FAIR,time:'day'}],
  star:[{weather:FAIR,time:'night',sky:true}],
  lantern:[{place:['river'],weather:NOSNOW,time:'night'}],
  greet:[{}],
  dance:[{}],
  treasure:[{items:'coin'}],
  pet:[{pet:true}]};
const meets=(w,e)=>(!w.place||w.place.includes(e.place))&&(!w.weather||w.weather.includes(e.weather))&&(!w.time||w.time===(e.night?'night':'day'))&&(!w.sky||e.sky!==false)&&(!w.items||w.items===e.items)&&(!w.pet||e.pet!=='none');
const KINDS=Object.fromEntries(Object.entries(WHERE).map(([k,l])=>[k,e=>l.some(w=>meets(w,e))]));
const eligible=e=>Object.keys(KINDS).filter(k=>KINDS[k](e));

/* How long one lasts, in boxes: whole bars, 1, 2, 4, 8 … of them, as near to four seconds as they come and within two to six.
   A bar longer than that would keep it on screen for too long: then whole beats, which may be a part of a box when a
   whole note is set as one box. per: boxes per beat of the BPM. Only a video slowed down very much has longer beats
   than that; it then simply lasts four seconds */
const SHORT=2,LONG=6;
const span=({cells,len,per=1,free=false})=>{
  const fit=(unit,sec)=>{let best=0;for(let m=1;m*sec<=LONG+.001;m*=2)if(m*sec>=SHORT-.001&&(!best||Math.abs(m*sec-4)<Math.abs(best*sec-4)))best=m;return best*unit};
  const beat=per>0?per:1,bar=free?beat:cells;
  return fit(bar,bar*len)||Math.floor((LONG+.001)/(beat*len))*beat||4/len};
/* The tempo changed while it is shown: gone = seconds shown so far, done = boxes so far. It still ends with a bar, or
   with a beat, and as near to the planned end as two to six seconds allow. */
const replan=({cells,len,per=1,free=false},gone,done,all)=>{
  const fits=n=>n>done+1e-6&&gone+(n-done)*len>=SHORT-.001&&gone+(n-done)*len<=LONG+.001;if(fits(all))return all;
  for(const unit of free?[per]:[cells,per]){let best=0;for(let n=unit;n<=done+LONG/len+1e-6;n+=unit)if(fits(n)&&(!best||Math.abs(n-all)<Math.abs(best-all)))best=n;if(best)return best}
  return done+Math.max(0,LONG-gone)/len};

/* beat(b): once for every beat box that is shown, with its audio-clock time.
   b: t, n (running number), cell, cells (per bar), len (seconds per box), per, bpm, key (meter + unit + grouping), free, scene
   clock: milliseconds of the wall clock, to tell a pause from the end of a practice */
const REST=10*60e3;
function director({random=Math.random,levels=LEVELS,clock=Date.now}={}){
  let level='low';
  // switched off: gone at once, not with the next beat
  const d={get level(){return level},set level(v){level=v;if(!levels[v])end()},random,egg:null,log:null};
  /* played: seconds played since the last one ended · luck: where in the range of the level the next one is due,
     so that another level only moves it · first: none yet in this practice */
  let prev=null,bars=null,played=0,lastKind='',first=true,luck=null,rested=null;
  const end=()=>{if(d.egg){d.egg=null;played=0;luck=null}},over=()=>d.egg.at+(d.egg.start+d.egg.cells-d.egg.from)*d.egg.len,sync=()=>{prev=null;bars=null;end()},fits=scene=>scene.place===d.egg.place&&!scene.calm&&!!levels[level]&&KINDS[d.egg.kind](scene);
  // the count goes on, also with another tempo; what is shown then simply moves at the new one. A tempo set by hand
  // changes the rest of the box that is sounding, so that box is as long as an old one, a new one, or something between
  const same=(b,p)=>{const k=b.n-p.n,gap=b.t-p.t,off=Math.max(.06,p.len*.3);return k>=1&&b.key===p.key&&b.cells===p.cells&&(p.cell+k)%p.cells===b.cell&&gap>=k*Math.min(p.len,k>1?p.len:b.len)-off&&gap<=k*Math.max(p.len,k>1?p.len:b.len)+off?k:0};
  /* pause, seek, clock jump: whatever is shown ends and one whole bar must be heard before the next;
     the time played since the last surprise is kept. now: a surprise that began less than a second ago was only
     started because the jump was not known yet; it does not count */
  d.stop=now=>{const e=d.egg,undo=e&&now-e.t<1;if(prev)rested=clock();sync();if(undo)({played,lastKind,first,luck}=e.old)};
  /* the scene was changed by hand: do not wait for the next beat either */
  d.look=scene=>{if(d.egg&&!fits(scene))end()};
  /* seconds until the next one is due; the bar still to be waited for is part of the range where it fits in */
  d.due=(bar=0)=>{const L=first?FIRST:levels[level];if(!L)return Infinity;if(luck==null)luck=random0();return L[0]+luck*Math.max(0,L[1]-L[0]-bar)-played};
  d.beat=b=>{
    // stopped for longer than a pause: a new practice, with a first surprise of its own
    if(!prev&&rested!=null){if(clock()-rested>=REST){first=true;played=0;luck=null}rested=null}
    const k=prev?same(b,prev):0,on=!!levels[level]&&!b.scene.calm;
    if(!k)sync();else if(on)played+=b.t-prev.t;
    const crossed=k?Math.floor((prev.cell+k)/b.cells):0,prevT=prev?.t??b.t,part=prev?Math.min(1,(b.t-prev.t)/prev.len/(k||1))*(k||1):1;prev=b;
    if(d.egg&&!fits(b.scene))end();
    // it may have ended within this box: the count to the next one starts there
    else if(d.egg&&b.n>=d.egg.start+d.egg.cells-1e-6){const rest=Math.min(b.t-prevT,Math.max(0,b.t-over()));end();if(on)played=rest}
    else if(d.egg&&Math.abs(b.len/d.egg.len-1)>1e-3){const e=d.egg,done=b.n-e.start;e.p0=e.p0+(1-e.p0)*(b.n-k+part-e.from)/(e.start+e.cells-e.from);e.cells=replan(b,b.t-e.t,done,e.cells);e.from=b.n;e.at=b.t;e.len=b.len}
    if(bars!=null)bars+=crossed;
    if(b.cell!==0)return null;
    if(bars==null){bars=0;return null}
    if(!on||d.egg||bars<1||d.due(b.free?b.len:b.cells*b.len)>1e-6)return null;
    const all=eligible(b.scene),pool=all.length>1?all.filter(x=>x!==lastKind):all;
    return start(pool[Math.floor(random0()*pool.length)],b)};
  const random0=()=>d.random();
  const start=(kind,b,forced=false)=>{const old={played,lastKind,first,luck};lastKind=kind;first=false;luck=null;d.egg={kind,start:b.n,cells:span(b),from:b.n,at:b.t,len:b.len,p0:0,bar:b.free?1:b.cells,place:b.scene.place,seed:Math.floor(random0()*1e6),t:b.t,forced,seen:0,old};d.log?.push({...d.egg,old:undefined,cell:b.cell,bars,bpm:b.bpm,len:b.len,first:old.first,played:old.played});return d.egg};
  /* it was really on screen for that long. Tells its name once, when a whole second is reached: then it counts as found */
  d.seen=sec=>{const e=d.egg;if(!e||e.forced||e.seen>=1)return null;e.seen+=sec;return e.seen>=1?e.kind:null};
  /* for tests: the next bar line starts it, still on the beat. Never counts as found */
  d.force=kind=>{const old=d.beat;d.beat=b=>{const r=old(b);if(b.cell===0&&KINDS[kind](b.scene)){d.beat=old;return start(kind,b,true)}return r}};
  /* what to paint at beat n + frac; per = boxes per beat of the BPM */
  d.now=(n,frac,per)=>{const e=d.egg;if(!e)return null;const c=n+frac-e.start;if(c<0||c>=e.cells)return null;const x=n+frac-e.from;return{kind:e.kind,seed:e.seed,p:e.p0+(1-e.p0)*Math.max(0,x)/(e.start+e.cells-e.from),beat:c/per,beats:e.cells/per}};
  return d}

/* ---------- pictures: small pixel maps, two screen pixels per dot ---------- */
const PAL={o:'#3a2430',b:'#b5683a',B:'#8a4a2c',l:'#f2d3a4',w:'#ffffff',g:'#c9ced8',G:'#8d95a8',k:'#1d1a2a',y:'#f2b93b',Y:'#ffe08a',r:'#e0524a',p:'#e88fb4',P:'#b9548a',c:'#7fd3e0',C:'#3f9fb8',n:'#4d7a45',N:'#2f5a3f',s:'#d9f6ff',t:'#7a5a3a'};
const MAPS={
 squirrel:[[
'..ooo...........',
'.oBbbo..........',
'oBbbbbo....o.o..',
'oBbbBbo...oboo..',
'oBboobo..obbbbo.',
'.oBbobo..obbkbbo',
'..oBbooooobblllo',
'..oBbbbbbbbbllo.',
'...obbbbbbbllo..',
'....obbbllllo...',
'....obo.obbo....',
'.....oo..ooo....'],[
'................',
'.ooo............',
'oBbbo......o.o..',
'oBbbbo....oboo..',
'oBbbbboo.obbbbo.',
'.oBbbBbooobbkbbo',
'..ooBbbbbbbblllo',
'....obbbbbbbllo.',
'...obbbbbblllo..',
'..obbolllllobbo.',
'.obo.ooooo.oobo.',
'.oo..........oo.']],
 rabbit:[[
'........oo.oo...',
'.......owpowpo..',
'.......owpowpo..',
'.......owwowwo..',
'...oooo.owwwwo..',
'..owwwwoowwwwwo.',
'.owwwwwwwwwkwwo.',
'owwwwwwwwwwwwpo.',
'owwwwwwwwwwwwo..',
'.owwwwwwwwwoo...',
'.owwwoowwoo.....',
'..ooo..ooo......'],[
'................',
'.........oooo...',
'.......oowppwo..',
'......owwwwwwo..',
'...ooooowwwwwwo.',
'.oowwwwwwwwkwwo.',
'owwwwwwwwwwwwpo.',
'owwwwwwwwwwwwo..',
'.owwwwwwwwwwo...',
'owwwoooowwwwwo..',
'owoo.....oowwwo.',
'.o.........oooo.']],
 duck:[[
'......oooo......',
'.....oNnnno.....',
'.....onnkno.....',
'.....onnnnyyo...',
'......owwoyo....',
'oo...obbbo......',
'obooobbbbbo.....',
'obggggGbbbbo....',
'.ogGGGggbblo....',
'..olggggllo.....',
'...oooooo.......']],
 pigeon:[[
'.oo.............',
'.oGGoo..........',
'..oGGGGo..ooo...',
'...oGGGGoogggo..',
'oo..oGGGgggkgyo.',
'oGGooggggggggo..',
'.oGGggggggggo...',
'..oooggggggo....',
'.....oooooo.....'],[
'................',
'..........ooo...',
'.........ogggo..',
'oo..ooooogggkgyo',
'oGGogggggggggo..',
'.oGGGGgggggggo..',
'..ooGGGGGgggo...',
'...oGGGGGooo....',
'..oGGGoo........',
'..ooo...........']],
 butterfly:[[
'oo....oo',
'oYyo.oYyo',
'oyyyoyyyo',
'.oryoyro.',
'..oyoyo..',
'.oyyoyyo.',
'.ooo.ooo.'],[
'...oo.oo.',
'..oYooYo.',
'..oyyoyo.',
'...orooo.',
'...oyoo..',
'..oyoyo..',
'..oo.oo..']],
 dragonfly:[[
'....ss.ss....',
'....sss.ss...',
'.....ss.ss...',
'CcCcCcCcCcCko',
'.....ss.ss...',
'....sss.ss...',
'....ss.ss....'],[
'.............',
'...sssss.s...',
'....ssssss...',
'CcCcCcCcCcCko',
'....ssssss...',
'...sssss.s...',
'.............']],
 note:[['...kkkk','...kkkk','...k..k','...k..k','...k..k','.kkk.kk','.kk..kk']],
 heart:[['.rr.rr.','rwrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...']],
 bang:[['..kk..','..kk..','..kk..','..kk..','......','..kk..']],
 gem:[['...B...','..ByB..','BByyyBB','.ByyyB.','.ByByB.','.B...B.']]};
const cache={},rnd=n=>{const x=Math.sin(n*91.7+17.3)*43758.5453;return x-Math.floor(x)};
const sprite=(name,frame,light,key,z=2)=>{const id=[name,frame,key,z].join();if(cache[id])return cache[id];const ids=Object.keys(cache);if(ids.length>60)delete cache[ids[0]];
  const m=MAPS[name][frame%MAPS[name].length],c=document.createElement('canvas');c.width=Math.max(...m.map(r=>r.length))*z;c.height=m.length*z;const g=c.getContext('2d');
  m.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch==='.')return;const h=PAL[ch],v=[1,3,5].map((i,k)=>Math.round(parseInt(h.slice(i,i+2),16)*(light?(light[k]*.65+255*.35)/255:1)));g.fillStyle=`rgb(${v})`;g.fillRect(x*z,y*z,z,z)}));return cache[id]=c};
const put=(g,c,x,y,flip)=>{x=Math.round(x);y=Math.round(y);if(!flip)return g.drawImage(c,x,y);g.save();g.translate(x+c.width,y);g.scale(-1,1);g.drawImage(c,0,0);g.restore()};
const dot=(g,c,x,y,z,a=1)=>{g.globalAlpha=Math.max(0,Math.min(1,a));g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),z,z);g.globalAlpha=1};
const ease=(p,a=.12)=>Math.min(1,p/a,(1-p)/a);          // comes in and leaves again
const hop=b=>Math.abs(Math.sin(b*Math.PI));             // lands on every beat

/* e: W,H,G ground,hx hero,up hero's jump,pup pet's jump,L light,lk its key,sheet(),others,petX */
function draw(layer,g,s,e){
  const k=s.egg;if(!k)return;const {p,beat,seed}=k,f=Math.floor(beat*2)%2,sp=(n,fr=f,z)=>sprite(n,fr,e.L,e.lk,z),fast=s.bpm>=150?beat/2:beat;
  if(layer==='sky'){
    if(k.kind!=='star')return;for(let i=0;i<2;i++){const u=(p-.08-i*.42)/.4;if(u<=0||u>=1)continue;const x0=e.W*(.35+.5*rnd(seed+i)),y0=e.H*(.06+.1*rnd(seed+i+5)),x=x0-u*e.W*.32,y=y0+u*e.H*.17;for(let q=0;q<26;q++)dot(g,q<3?'#fffbe0':'#cfe2ff',x+q*4,y-q*2.1,q<2?3:2,(1-q/26)*Math.sin(u*Math.PI)*1.2)}return}
  if(layer==='far'){
    if(k.kind==='butterfly')for(let i=0;i<3;i++){const u=p*1.3-i*.13,x=e.W*(1.02-u*1.05),y=e.G-74-i*22-Math.sin(u*9+i)*16-hop(fast+i*.5)*8;put(g,sprite('butterfly',Math.floor(beat*4+i)%2,e.L,e.lk,3),x,y)}
    else if(k.kind==='dragonfly'){const u=p,x=e.W*(1.05-u*1.15),y=e.G-96+Math.sin(u*11)*18-Math.floor(fast)%2*10;put(g,sp('dragonfly',Math.floor(beat*8)%2,3),x,y,true)}
    else if(k.kind==='squirrel'||k.kind==='rabbit'){const c=sp(k.kind,f,3),x=e.W+20-p*(e.W+90),y=e.G-c.height+2-hop(fast)*16;put(g,c,x,y,true)}
    else if(k.kind==='leaves'){const n=26;for(let i=0;i<n;i++){const u=p*1.5-rnd(seed+i)*.5;if(u<0||u>1)continue;const x=e.W*(1.05-u*1.2)+rnd(i+seed)*60,y=e.G-150+rnd(i*3+seed)*120+Math.sin(u*8+i)*20-hop(fast)*6;g.globalAlpha=ease(u);g.fillStyle=['#e0b13c','#cf7a34','#b8cf4a','#a8492e'][i%4];const w=Math.floor(beat*2+i)%2?6:3;g.fillRect(Math.round(x),Math.round(y),w,4);g.globalAlpha=1}}
    else if(k.kind==='spirit'){const x=e.W*(.86-p*.2),y=e.G-120-hop(fast)*12,a=ease(p,.2),glow=g.createRadialGradient(x,y,0,x,y,34);glow.addColorStop(0,`rgba(190,255,214,${.6*a})`);glow.addColorStop(1,'rgba(190,255,214,0)');g.fillStyle=glow;g.fillRect(x-34,y-34,68,68);
      for(const [dx,dy,w,h] of [[-8,-10,16,4],[-12,-6,24,12],[-10,6,6,4],[-2,6,4,4],[4,6,6,4]])dotRect(g,'#ecfff2',x+dx,y+dy,w,h,a*.92);dotRect(g,'#2f5a4f',x-6,y-3,3,5,a);dotRect(g,'#2f5a4f',x+3,y-3,3,5,a)}
    else if(k.kind==='pigeons')for(let i=0;i<4;i++){const u=Math.max(0,p*1.25-.1-i*.05),c=sprite('pigeon',Math.floor(beat*4+i)%2,e.L,e.lk);put(g,c,e.W*.74+i*34-u*e.W*.3,e.G-18-u*u*e.H*.75-(u?0:hop(fast+i*.3)*4),true)}
    else if(k.kind==='stray'){const n=s.pet==='cat'?'dog':s.pet==='dog'?'cat':seed%2?'cat':'dog',i=e.sheet(n);if(i){const x=e.W+20-p*(e.W+170),fr=Math.floor(beat*2)%2?4:2,h=i.height;put(g,cut(i,(s.bpm>=125?(f?4:3):fr)*128,128,h,n+fr+f+e.lk),x,e.G-h+4-hop(fast)*4,true)}}
    else if(k.kind==='passer'){const list=e.others,i=e.sheet('chars/'+list[seed%list.length]+'00');if(i){const x=e.W+30-p*(e.W+190),near=Math.abs(x+64-e.hx-120)<90,fr=near?0:2+Math.floor(beat*2)%4;put(g,cut(i,fr*128,128,128,'p'+list[seed%list.length]+fr+e.lk),x,e.G-128-(near?hop(fast)*8:0),true);if(near)bubble(g,'note',x+74,e.G-150-hop(fast)*8)}}
    return}
  if(layer==='water'){if(k.kind==='ducks')for(let i=0;i<4;i++){const c=sprite('duck',0,e.L,e.lk,i?2:3),x=e.W+10-p*(e.W*.75)+(i?i*40+20:0),y=e.H-50-(i?-11:0)-hop(fast+i*.25)*2;put(g,c,x,y,true);dotRect(g,'#dff6ff',x+2,y+c.height,c.width-4,1,.6)}
    else if(k.kind==='lantern')for(let i=0;i<5;i++){const x=e.W*(1.05-p*.7)+i*74+rnd(seed+i)*30,y=e.H-44+(i%3)*9-hop(fast+i*.2)*2,a=ease(p,.12),q=g.createRadialGradient(x,y,0,x,y,30);q.addColorStop(0,`rgba(255,190,90,${.55*a})`);q.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=q;g.fillRect(x-30,y-30,60,60);dotRect(g,'#6b2f1c',x-9,y+6,18,3,a);dotRect(g,'#e0702f',x-7,y-8,14,14,a);dotRect(g,'#ffd37a',x-4,y-5,8,9,a);dotRect(g,'#fff6cf',x-2,y-2,4,5,a);dotRect(g,'#ffcf7a',x-6,y+13,12,2,a*.5)}
    return}
  // front: beside the head, on the side where no coins arrive
  const a=ease(p,.1),by=e.G-154-e.up*.6-hop(fast)*3;
  if(k.kind==='greet'||k.kind==='dance')bubble(g,k.kind==='dance'?'note':'heart',e.hx-66,by,a);
  else if(k.kind==='treasure'){bubble(g,p<.3?'bang':'gem',e.hx-66,by,a);const u=(p-.15)/.6;if(u>0&&u<1){const x=e.hx-74-u*30,y=e.G-14-Math.sin(u*Math.PI)*84,w=[12,8,3,8][Math.floor(beat*4)%4];dotRect(g,'#94501a',x-w/2-1,y-7,w+2,14,1);dotRect(g,'#ffcf4a',x-w/2,y-6,w,12,1);dotRect(g,'#fff3b0',x-w/2,y-6,Math.max(1,w/3),12,1);for(let i=0;i<5;i++)dot(g,'#fff6cf',x+Math.cos(i*1.26+beat)*14,y+Math.sin(i*1.26+beat)*14,2,1-u)}}
  else if(k.kind==='pet')bubble(g,'heart',e.petX+18,e.G-96-e.pup-hop(fast)*6,a)}
const dotRect=(g,c,x,y,w,h,a)=>{g.globalAlpha=Math.max(0,Math.min(1,a));g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));g.globalAlpha=1};
const cut=(i,x,w,h,key)=>{const id='cut'+key+x;if(cache[id]?.src===i)return cache[id];const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,x,0,w,h,0,0,w,h);c.src=i;const ids=Object.keys(cache);if(ids.length>60)delete cache[ids[0]];return cache[id]=c};
const bubble=(g,name,x,y,a=1)=>{const c=sprite(name,0,null,'bubble'),w=c.width+12,h=c.height+10;dotRect(g,'#2a1c30',x+2,y-2,w-4,h+4,a);dotRect(g,'#2a1c30',x,y,w,h,a);dotRect(g,'#fffdf4',x+2,y,w-4,h,a);dotRect(g,'#fffdf4',x+2,y+2,w-4,h-4,a);dotRect(g,'#2a1c30',x+w-10,y+h+2,6,4,a);dotRect(g,'#fffdf4',x+w-9,y+h,4,4,a);g.globalAlpha=a;g.drawImage(c,Math.round(x+6),Math.round(y+5));g.globalAlpha=1};
/* the character faces us: once for a greeting, every other beat in a dance */
const pose=k=>!k?null:k.kind==='greet'?(k.beat<Math.min(2,k.beats/2)?{front:true}:null):k.kind==='dance'?{front:Math.floor(k.beat)%2===0,hop:hop(k.beat)*7}:k.kind==='pet'?{pet:hop(k.beat)*12}:null;
/* one still picture for the album, from the same drawings as in the scenery: painted on an empty little stage and cut out.
   sheet(name): a picture from assets, or null while it is loading; then nothing is painted yet and the answer is false.
   gray: only its outline */
const STILL={star:[.28,220,240],leaves:[.62,90],butterfly:[.5,150],lantern:[.85,272],ducks:[.7,520],pigeons:[.02,520],passer:[.62],treasure:[.42]};
const icon=(canvas,kind,{sheet,who=1,skin=0,pet='cat',gray=null})=>{
  const [p=.5,W=320,H=260]=STILL[kind]||[],G=kind==='star'?230:200,man='chars/'+who+skin+'0',friend=pet==='none'?'cat':pet;
  let ready=true;const get=n=>{const i=sheet(n);if(!i)ready=false;return i};
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true}),e={W,H,G,hx:190,up:0,pup:0,petX:120,L:[255,255,255],lk:'still',sheet:get,others:[who%6+1]},s={bpm:100,pet:friend,egg:{kind,seed:kind==='star'?3:7,p,beat:kind==='pigeons'?.25:2.25,beats:4}};
  if(kind==='greet'||kind==='dance'){const i=get(man);if(i)g.drawImage(i,0,0,128,128,e.hx-64,G-124,128,128)}
  if(kind==='pet'){const i=get(friend);if(i)g.drawImage(i,0,0,128,96,e.petX-64,G-90,128,96)}
  for(const l of ['sky','far','water','front'])draw(l,g,s,e);
  if(!ready)return false;
  const d=g.getImageData(0,0,W,H),a=d.data;let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(gray){a[i+3]=a[i+3]>110?255:0;[a[i],a[i+1],a[i+2]]=gray}if(a[i+3]>110){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  if(gray)g.putImageData(d,0,0);if(x1<0)return false;
  const w=x1-x0+1,h=y1-y0+1,q=canvas.getContext('2d'),room=Math.min((canvas.width-8)/w,(canvas.height-8)/h),z=room>=1?Math.min(3,Math.floor(room*2)/2):room;
  q.clearRect(0,0,canvas.width,canvas.height);
  if(!gray){const dark=WHERE[kind][0].time==='night',b=q.createLinearGradient(0,0,0,canvas.height);b.addColorStop(0,dark?'#141d49':'#a3d6f5');b.addColorStop(1,dark?'#3a4a86':'#dff2f6');q.fillStyle=b;q.fillRect(0,0,canvas.width,canvas.height)}
  q.imageSmoothingEnabled=z<1;q.drawImage(c,x0,y0,w,h,Math.round((canvas.width-w*z)/2),Math.round((canvas.height-h*z)/2),Math.round(w*z),Math.round(h*z));return true};
const api={LEVELS,FIRST,REST,WHERE,KINDS,eligible,span,director,draw,pose,icon};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.SceneEggs=api;
})(typeof globalThis!=='undefined'?globalThis:this);
