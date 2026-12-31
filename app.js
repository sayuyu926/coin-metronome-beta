/* Coin Metronome, public beta: only what Basic needs. The scene, the surprises, the album, the languages and the colours come
   from shared/; sound, timing and drawing are the same code as in the development version, without songs, video or microphone. */
(()=>{
'use strict';
const $=i=>document.getElementById(i),STORE='coin-metronome-beta:settings:v1';
/* cells: accents of one bar (3 strong, 2 medium, 1 weak); groups: cells per main beat; per: cells in one BPM pulse;
   sub 0: only the main beats sound */
const METER={
  'free':{name:'自由拍',cells:[1],groups:[1],per:1,denom:4,unit:'♩',of:'四分音符',sub:1},
  '2/4':{name:'2 拍（2/4）',cells:[3,1],groups:[1,1],per:1,denom:4,unit:'♩',of:'四分音符',sub:1},
  '3/4':{name:'3 拍（3/4）',cells:[3,1,1],groups:[1,1,1],per:1,denom:4,unit:'♩',of:'四分音符',sub:1},
  '4/4':{name:'4 拍（4/4）',cells:[3,1,2,1],groups:[1,1,1,1],per:1,denom:4,unit:'♩',of:'四分音符',sub:1},
  '2/2':{name:'2 大拍（2/2）',cells:[3,1],groups:[1,1],per:1,denom:2,unit:'𝅗𝅥',of:'二分音符',sub:1},
  '6/8':{name:'2 大拍（6/8）',cells:[3,1,1,2,1,1],groups:[3,3],per:3,denom:8,unit:'♩.',of:'附點四分音符',sub:0}};
const M=()=>METER[st.meter],own=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
const def={bpm:92,meter:'4/4',tone:'coin',vol:80,who:1,skin:0,face:'auto',pet:'cat',place:'river',realt:true,time:'day',realw:true,wxm:'clear',loc:null,pos:null,wx:null,items:'coin',egg:'low',coins:0};
let st={...def},playing=false,ctx,out,wake=null;
const lim=b=>Math.min(300,Math.max(20,Number.isFinite(+b)?Math.round(+b*100)/100:92)),mod=(a,b)=>((a%b)+b)%b;
const keep=()=>{try{localStorage.setItem(STORE,JSON.stringify(st))}catch{}};
/* stored settings can be old or damaged: every value that does not fit goes back to its default */
const load=o=>{if(!o||typeof o!=='object')return;const s={...def},pick=(k,list)=>{if(list.includes(o[k]))s[k]=o[k]};
  s.bpm=lim(o.bpm);pick('meter',Object.keys(METER));pick('tone',['coin','wood','beep','click']);pick('who',[1,2,3,4,5,6]);pick('skin',[0,1,2]);pick('face',['auto','0','1']);pick('pet',['cat','dog','none']);pick('place',['river','town','forest']);
  pick('time',['dawn','day','dusk','night']);pick('wxm',Object.keys(WX));pick('items',['coin','note']);pick('egg',Object.keys(SceneEggs.LEVELS));pick('realt',[true,false]);pick('realw',[true,false]);
  if(Number.isFinite(o.vol))s.vol=Math.min(100,Math.max(0,o.vol));if(Number.isSafeInteger(o.coins)&&o.coins>0)s.coins=o.coins;
  if(o.loc===''||o.loc==='me'||own(CITY,o.loc))s.loc=o.loc;if(Array.isArray(o.pos)&&o.pos.length===2&&o.pos.every(Number.isFinite))s.pos=o.pos;if(o.wx&&own(WX,o.wx.kind)&&Number.isFinite(o.wx.at))s.wx=o.wx;st=s};

const groupStart=i=>i%M().groups[0]===0,level=i=>M().sub===0&&!groupStart(i)?0:M().cells[i],levels=()=>M().cells.map((_,i)=>level(i));
const draw=()=>{const m=M();
  if(document.activeElement!==$('bpm'))$('bpm').value=st.bpm;$('bpm').classList.toggle('precise',!Number.isInteger(st.bpm));$('tempo').value=st.bpm;
  $('bpmunit').textContent=m.unit;$('bpmunit').title='每分鐘 '+m.of+' 的數量';
  $('group').value=st.meter;$('tone').value=st.tone;$('vol').value=st.vol;picks();$('coins').textContent='×'+st.coins;
  for(const b of document.querySelectorAll('.steps button'))b.disabled=+b.dataset.d<0?st.bpm<=20:st.bpm>=300;
  if($('cells').dataset.meter!==st.meter){$('cells').dataset.meter=st.meter;const w=['靜音','弱','中','強'];
    $('cells').replaceChildren(...m.cells.map((l,i)=>{const c=document.createElement('div'),k=document.createElement('i');c.setAttribute('role','img');c.className='cell'+(level(i)?'':' off');c.dataset.group=Math.floor(i/m.groups[0]);if(groupStart(i))c.dataset.boundary=1;c.setAttribute('aria-label','第 '+(i+1)+' 格，'+w[l]+(level(i)?'':'（僅大拍時不播放）'));k.style.setProperty('--h',[0,28,60,100][l]+'%');c.append(k);return c}))}
  if(out)out.gain.value=(st.vol/100)**2;drawLook();keep()};
const say=(m,err)=>{const b=$('basicStatus');b.textContent=m;b.classList.toggle('err',!!err);b.hidden=!m};

/* sound */
const scheduledHits=new Set();
const trackHit=(o,t)=>{const a={o,t};scheduledHits.add(a);o.onended=()=>scheduledHits.delete(a)};
const cancelHits=(all=false)=>{if(!ctx)return;for(const a of scheduledHits)if(all||a.t>ctx.currentTime){try{a.o.stop(ctx.currentTime)}catch{}scheduledHits.delete(a)}};
const audio=()=>{if(!ctx){ctx=new (window.AudioContext||webkitAudioContext)();out=ctx.createGain();out.gain.value=(st.vol/100)**2;out.connect(ctx.destination)}try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}return ctx.resume()};
/* coin: every beat shares one root, so only fifths and octaves are ever heard */
const coin=(t,l)=>{const root=440*2**((84-69)/12),v=[0,.13,.2,.3][l];
  const notes=l==3?[[2,0,.17,1],[1,0,.05,.6],[4,0,.018,.5]]:l==2?[[1,0,.05,.8],[1.5,0,.11,.9]]:[[1,0,.08,1]];
  const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=root*6;f.Q.value=.4;f.connect(out);
  for(const [r,a,d,w] of notes)for(const [ty,m] of [['square',.45],['triangle',1]]){const o=ctx.createOscillator(),g=ctx.createGain(),s=t+a;o.type=ty;o.frequency.value=root*r;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v*m*w,s+.001);g.gain.exponentialRampToValueAtTime(.0004,s+d);o.connect(g).connect(f);o.start(s);o.stop(s+d+.01);trackHit(o,s)}};
const hit=(t,l)=>{if(!l)return;if(st.tone=='coin')return coin(t,l);const o=ctx.createOscillator(),g=ctx.createGain(),[f,d,ty]={wood:[[620,760,900,1250],.06,'sine'],beep:[[700,880,1175,1760],.07,'square'],click:[[1500,1900,2400,3200],.018,'triangle']}[st.tone];
  o.type=ty;o.frequency.setValueAtTime(f[l],t);if(st.tone=='wood')o.frequency.exponentialRampToValueAtTime(f[l]*.6,t+d);
  const v=[0,.4,.65,1][l]*(ty=='square'?.35:1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.001);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.01);trackHit(o,t)};
let next=0,cell=0,q=[],shown=null,last=0,justStarted=false;
const cellLen=()=>60/st.bpm/M().per;
const clearHighlight=()=>{$('cells').querySelectorAll('.on,.group-active').forEach(e=>e.classList.remove('on','group-active'))};
const halt=()=>{eggs.stop();clearHighlight();cancelHits(true);q=[];last=0;shown=null};
/* a new tempo goes on from the place in the beat where the old one was; a new meter starts with its first beat */
const rhythmChanged=(reset=false)=>{if(!ctx||!playing)return;cancelHits();q=[];const now=ctx.currentTime,len=cellLen(),frac=last?Math.max(0,Math.min(1,(now-V.t)/V.len)):0;
  if(reset||shown==null)cell=0;else cell=(shown+1)%M().cells.length;next=now+Math.max(.035,last?(1-frac)*len:.04)};
// a fresh start on a busy machine: move the whole count along instead of playing beat one late and beat two early
const pump=()=>{if(!playing)return;if(justStarted){justStarted=false;next=Math.max(next,ctx.currentTime+.03)}if(next<ctx.currentTime-.2)next=ctx.currentTime+.05;
  while(next<ctx.currentTime+(document.hidden?1.3:.12)){cell%=M().cells.length;const len=cellLen(),lv=level(cell);hit(next,lv);q.push({t:next,cell,len,lv});next+=len;cell=(cell+1)%M().cells.length}};
try{const w=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),25)'])));w.onmessage=pump;w.onerror=()=>setInterval(pump,25)}catch{setInterval(pump,25)}
/* a phone on the music stand must not go dark while the beat goes on */
const awake=async on=>{try{if(!on){const w=wake;wake=null;return await w?.release()}if(!navigator.wakeLock||wake||document.hidden)return;const w=await navigator.wakeLock.request('screen');if(!playing||wake)return w.release();wake=w;w.addEventListener('release',()=>{if(wake===w)wake=null})}catch{}};
document.addEventListener('visibilitychange',()=>{if(document.hidden||!playing)return;awake(true);if(ctx.state!=='running')ctx.resume().catch(()=>stop())});
const running=on=>{playing=on;$('play').textContent=on?'停止':'開始';awake(on);document.body.toggleAttribute('data-playing',on);document.dispatchEvent(new Event('metronome'))};
const stop=()=>{running(false);halt();keep()};
// coins of the last minutes are kept too when the page is closed or left while it plays
addEventListener('pagehide',keep);document.addEventListener('visibilitychange',()=>{if(document.hidden)keep()});
const toggle=async()=>{if(playing)return stop();try{await audio()}catch{return say('瀏覽器擋住了聲音，請再按一次開始。',1)}if(playing)return;say('');cell=last=0;justStarted=true;next=ctx.currentTime+.08;running(true)};

const still=matchMedia('(prefers-reduced-motion:reduce)');
const V={n:0,cell:0,t:0,len:.6},paint=Scene($('scene'));
/* surprises are chosen from the beats already shown; they only read the clock and never schedule sound */
const eggs=window.CoinEggs=SceneEggs.director();
const eggScene=()=>{const s=sun();return{place:st.place,weather:kind(),night:s.hour<s.rise-.2||s.hour>s.set+.2,pet:st.pet,items:st.items,sky:$('scene').height>=500,calm:still.matches}};
/* only what a person could see counts for the album: this tab in front, the stage on the screen, nothing over it, and
   the first and last moments left out, when most kinds are still outside the picture */
let stageSeen=true,seenAt=0;try{new IntersectionObserver(l=>{stageSeen=l[l.length-1].intersectionRatio>=.3},{threshold:[0,.3]}).observe($('stage'))}catch{}
// a page scrolled half away: shooting stars are high in the sky, everything else is near the ground
const eggInView=kind=>{const r=$('stage').getBoundingClientRect(),[a,b]=SceneEggs.WHERE[kind].some(w=>w.sky)?[.05,.35]:[.65,.97],top=r.top+a*r.height,end=r.top+b*r.height;return Math.min(end,innerHeight)-Math.max(top,0)>=(end-top)*.8};
const eggSeen=(e,ms)=>{const dt=Math.min(.25,Math.max(0,ms-seenAt)/1000);seenAt=ms;if(!e||e.p<.05||e.p>.95||document.hidden||!stageSeen||document.querySelector('dialog[open]')||!eggInView(e.kind))return;const id=eggs.seen(dt);if(id)album.add(id)};
// reading matches in every frame uses up the browser's own change event, so compare here
const album=window.CoinAlbum=EggAlbum.create({dialog:$('album'),open:$('albumOpen'),openShow:$('albumShow'),toast:$('eggToast'),still:()=>still.matches,box:(()=>{try{return localStorage}catch{return null}})(),
  state:()=>{const b=st.bpm,m=M();return{bpm:b,per:m.per,free:st.meter==='free',lv:levels(),denom:m.denom,groups:m.groups,sub:m.sub,who:st.who,skin:st.skin,focus:st.face=='1'||(st.face=='auto'&&b>=160),pet:st.pet,items:st.items}}});
let gaitT='',calmNow=still.matches,skyNow=true;
const frame=ms=>{requestAnimationFrame(frame);const m=M(),b=st.bpm;
  if(still.matches!==calmNow){calmNow=still.matches;drawLook();album.motion()}if($('scene').height>=500!==skyNow){skyNow=!skyNow;eggs.look(eggScene())}
  if(playing&&ctx){const now=ctx.currentTime;while(q.length&&q[0].t<=now){const e=q.shift();clearHighlight();shown=e.cell;const on=$('cells').children[shown];on?.classList.add('on');if(m.sub===0)for(const c of $('cells').children)if(c.dataset.group===on?.dataset.group)c.classList.add('group-active');
    V.n=last?V.n+1:0;V.cell=e.cell;V.t=e.t;V.len=e.len;last=e.t;if(e.lv&&st.items==='coin'){st.coins++;$('reset').disabled=false;$('coins').textContent='×'+st.coins}
    if(!q.length||q[0].t>now)eggs.beat({t:e.t,n:V.n,cell:e.cell,cells:m.cells.length,len:e.len,per:m.per,bpm:b,key:st.meter,free:st.meter==='free',scene:eggScene()})}}
  const go=playing&&!!ctx&&!!last,g=!go?'休息中':b<70?'散步':b<100?'快走':b<125?'健走':b<160?'小跑':b<190?'快跑':'全力衝刺';if(g!==gaitT)$('gait').textContent=gaitT=g;
  const frac=go?Math.min(1,Math.max(0,(ctx.currentTime-V.t)/V.len)):0,eggNow=go?eggs.now(V.n,frac,m.per):null;eggSeen(eggNow,ms);
  paint({on:go,bpm:b,div:m.per,lv:levels(),denom:m.denom,groups:m.groups,cell:V.cell,n:V.n,frac,len:V.len,who:st.who,pet:st.pet,skin:st.skin,focus:st.face==='1'||(st.face==='auto'&&b>=160&&go),sub:m.sub,items:st.items,place:st.place,weather:kind(),...sun(),calm:still.matches,egg:eggNow},ms)};

/* controls */
$('play').onclick=toggle;$('stage').onclick=toggle;
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!/^(INPUT|SELECT|BUTTON|TEXTAREA|A|SUMMARY)$/.test(e.target.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();toggle()}});
const tempoEdit=b=>{const v=lim(b);if(v!==st.bpm){st.bpm=v;rhythmChanged()}draw()};
$('tempo').oninput=e=>tempoEdit(e.target.value);
const commitBpm=()=>{const b=$('bpm'),v=b.value.trim();if(v!==''&&Number.isFinite(Number(v)))tempoEdit(Number(v));b.value=st.bpm};
$('bpm').onchange=commitBpm;
$('bpm').onblur=commitBpm;
$('bpm').onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();commitBpm();e.target.blur()}
  else if(e.key==='Escape'){e.preventDefault();e.target.value=st.bpm;e.target.blur()}
};
$('bpm').onfocus=e=>e.target.select();
for(const b of document.querySelectorAll('.steps button')){
  let h=0,repeated=false,started=0,pointer=null;
  const adjust=()=>tempoEdit(Math.round(st.bpm)+Number(b.dataset.d));
  const clear=()=>{clearTimeout(h);h=0;pointer=null};
  const repeat=()=>{
    if(pointer==null||b.disabled)return clear();
    repeated=true;adjust();
    if(!b.disabled)h=setTimeout(repeat,performance.now()-started>1500?75:145);else clear();
  };
  b.addEventListener('pointerdown',e=>{
    if(b.disabled||e.button!==0)return;
    clear();repeated=false;pointer=e.pointerId;started=performance.now();
    try{b.setPointerCapture(e.pointerId)}catch{}
    h=setTimeout(repeat,430);
  });
  b.addEventListener('pointerup',clear);
  b.addEventListener('pointercancel',clear);
  b.addEventListener('lostpointercapture',clear);
  addEventListener('blur',clear);
  b.addEventListener('click',e=>{
    if(repeated&&e.detail>0){repeated=false;return}
    repeated=false;adjust();
  });
}
const setMeter=m=>{if(!own(METER,m)||m===st.meter)return;st.meter=m;rhythmChanged(true);draw()};
$('group').replaceChildren(...Object.entries(METER).map(([v,m])=>{const o=document.createElement('option');o.value=v;o.textContent=m.name;return o}));$('group').onchange=e=>setMeter(e.target.value);
$('tone').onchange=e=>{st.tone=e.target.value;draw()};$('vol').oninput=e=>{st.vol=+e.target.value;draw()};
/* full screen is a wide picture. A phone held upright: Android can be asked to turn the screen; an iPhone cannot, and may have its
   rotation locked, so there the page itself lies on its side. Once the screen really is wide, nothing has to be turned */
const upright=matchMedia('(orientation:portrait) and (pointer:coarse)'),turn=()=>document.body.classList.toggle('turned',upright.matches&&document.body.classList.contains('wide'));
/* like a video: laying the phone down opens full screen, holding it up again closes it. With the rotation locked nothing of this
   happens and the button does it. The least width keeps an open keyboard from looking like a phone on its side */
const lying=matchMedia('(orientation:landscape) and (pointer:coarse) and (max-height:500px) and (min-width:480px)');
upright.addEventListener('change',()=>{if(upright.matches)full(false);turn()});lying.addEventListener('change',()=>{if(lying.matches)full(true)});
const full=on=>{const c=document.body.classList;if(c.contains('wide')===on)return;c.toggle('wide',on);c.remove('more');turn();$('more').hidden=!on;more();$('zoom').textContent=on?'離開全螢幕':'全螢幕';$('zoom').setAttribute('aria-pressed',on);scrollTo(0,0);native(on)};
const native=async on=>{const d=document;try{if(!on){if(d.fullscreenElement)await d.exitFullscreen();return}if(!d.documentElement.requestFullscreen)return;if(!d.fullscreenElement)await d.documentElement.requestFullscreen({navigationUI:'hide'});if(upright.matches)await screen.orientation?.lock?.('landscape')}catch{}};
/* the phone's own menus do not turn with the page: while it lies on its side, these buttons and one list take their place */
const TONES={coin:'金幣聲',wood:'木魚',beep:'電子嗶聲',click:'短促滴答'},PICK={group:['拍號',()=>Object.entries(METER).map(([v,m])=>[v,m.name])],tone:['音色',()=>Object.entries(TONES)]};
const picks=()=>{for(const b of document.querySelectorAll('.pick')){const [,list]=PICK[b.dataset.for],t=list().find(([v])=>v===$(b.dataset.for).value)[1];if(b.dataset.v!==t){b.dataset.v=t;b.textContent=t}}};
for(const b of document.querySelectorAll('.pick'))b.onclick=e=>{e.preventDefault();const s=$(b.dataset.for),[title,list]=PICK[b.dataset.for];$('pickTitle').textContent=title;
  $('pickList').replaceChildren(...list().map(([v,n])=>{const o=document.createElement('button');o.type='button';o.setAttribute('role','radio');o.dataset.v=v;o.setAttribute('aria-checked',v===s.value);o.textContent=n;o.onclick=()=>{$('pickDialog').close();if(v===s.value)return;s.value=v;s.dispatchEvent(new Event('change'))};return o}));$('pickDialog').showModal();$('pickList').querySelector('[aria-checked=true]').focus()};
$('pickClose').onclick=()=>$('pickDialog').close();$('pickDialog').onclick=e=>{if(e.target===$('pickDialog'))$('pickDialog').close()};
const more=()=>{const on=document.body.classList.contains('more');$('more').textContent=on?'收起':'設定';$('more').setAttribute('aria-expanded',on)};
$('more').onclick=()=>{document.body.classList.toggle('more');more()};
$('zoom').onclick=e=>{e.stopPropagation();full(!document.body.classList.contains('wide'))};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)full(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented&&!document.querySelector('dialog[open]'))full(false)});
/* on a phone all four buttons stand together in one row at the bottom */
const phone=matchMedia('(max-width:680px) and (orientation:portrait),(max-height:500px) and (orientation:landscape)'),views=document.querySelector('.view-actions'),group=()=>phone.matches?document.querySelector('.beta-actions').prepend(views):document.querySelector('.top').append(views);
group();phone.addEventListener('change',group);
/* line the clicks up with outside music: t is when beat 1 was heard, in audio-clock time */
const lag=()=>ctx.outputLatency||ctx.baseLatency||0;
const alignAt=t=>{const len=cellLen();t-=lag();if(!playing)running(true);const n=Math.ceil((ctx.currentTime+.03-t)/len);cancelHits();q=[];cell=mod(n,M().cells.length);justStarted=false;next=t+n*len;pump()};
let taps=[];const tap=async ts=>{try{await audio()}catch{return say('瀏覽器擋住了聲音，請再按一次開始。',1)}say('');const wait=Math.max(4000,60000/st.bpm*1.7);if(taps.length&&ts-taps.at(-1)>wait)taps=[];if(!taps.length&&playing)stop();taps.push(ts);const n=taps.length;$('tap').textContent=n<4?`再點 ${4-n} 下`:'已跟上，可繼續點';clearTimeout(tap.h);tap.h=setTimeout(()=>{taps=[];$('tap').textContent='跟著點 4 下'},wait+100);
  if(n<4)return;const a=taps.slice(-16),k0=n-a.length,mx=(a.length-1)/2,my=a.reduce((p,v)=>p+v,0)/a.length;let u=0,v=0;a.forEach((y,x)=>{u+=(x-mx)*(y-my);v+=(x-mx)**2});
  st.bpm=lim(Math.round(60000/(u/v)));alignAt(ctx.currentTime-(performance.now()-my)/1000-(mx+k0)*60/st.bpm);draw()};
$('tap').onpointerdown=e=>tap(e.timeStamp);$('tap').onkeydown=e=>{if(!e.repeat&&/Enter|Space/.test(e.code)){e.preventDefault();tap(e.timeStamp)}};
$('basicLook').onclick=()=>$('basicLookDialog').showModal();$('basicLookClose').onclick=()=>$('basicLookDialog').close();

/* characters, places, daylight and weather */
const CH=['探險家','旅行家','狐狸','攝影師','星星學徒','浣熊'],PL={river:['河邊','40%'],town:['中世紀街道','30%'],forest:['樹林','55%']},WX={clear:'晴',cloudy:'多雲',rain:'雨',storm:'雷雨',snow:'雪',fog:'霧'};
const CITY={台北:[25.04,121.56],新北:[25.01,121.46],基隆:[25.13,121.74],桃園:[24.99,121.3],新竹:[24.81,120.97],苗栗:[24.56,120.82],台中:[24.15,120.67],彰化:[24.08,120.54],南投:[23.91,120.69],雲林:[23.71,120.54],嘉義:[23.48,120.45],台南:[22.99,120.21],高雄:[22.63,120.3],屏東:[22.68,120.49],宜蘭:[24.76,121.75],花蓮:[23.98,121.6],台東:[22.76,121.14],澎湖:[23.57,119.58],金門:[24.43,118.32],馬祖:[26.16,119.95],香港:[22.3,114.17],東京:[35.68,139.69],大阪:[34.69,135.5],首爾:[37.57,126.98],新加坡:[1.35,103.82],吉隆坡:[3.14,101.69],倫敦:[51.51,-.13],巴黎:[48.86,2.35],柏林:[52.52,13.4],維也納:[48.21,16.37],紐約:[40.71,-74.01],洛杉磯:[34.05,-118.24],溫哥華:[49.28,-123.12],雪梨:[-33.87,151.21]};
// full addresses: Safari reads a relative one from the folder of the style sheet that uses it, not from this page
const art=f=>new URL('shared/assets/'+f+'.webp',document.baseURI).href;
$('who').innerHTML=CH.map((n,i)=>`<button data-v="${i+1}"><i style="--p:url('${art(`chars/${i+1}00`)}')"></i><span>${n}</span></button>`).join('');
$('place').innerHTML=Object.entries(PL).map(([k,[n,x]])=>`<button data-v="${k}"><i style="--p:url('${art(k)}');--x:${x}"></i><span>${n}</span></button>`).join('');
$('where').innerHTML='<option value="">選擇地點</option><option value="me">用我現在的位置</option>'+Object.keys(CITY).map(c=>`<option value="${c}">${c}</option>`).join('');
for(const k of ['who','skin','face','pet','place','time','egg'])$(k).onclick=e=>{const b=e.target.closest('button');if(!b)return;st[k]=k=='who'||k=='skin'?+b.dataset.v:b.dataset.v;draw()};
$('realt').onchange=e=>{st.realt=e.target.checked;draw()};$('realw').onchange=e=>{st.realw=e.target.checked;draw();weather(1)};$('wxm').onchange=e=>{st.wxm=e.target.value;draw()};
$('items').onchange=e=>{st.items=e.target.checked?'coin':'note';draw()};
let arm=0;$('reset').onclick=()=>{if(arm){clearTimeout(arm);arm=0;st.coins=0;$('reset').textContent='已歸零';setTimeout(()=>{if(!arm)$('reset').textContent='金幣歸零'},1400);return draw()}$('reset').textContent='再按一次，確定歸零';arm=setTimeout(()=>{arm=0;$('reset').textContent='金幣歸零'},4000)};
// opened as a file or inside a preview: no weather from outside
const cutOff=!/^http/.test(location.protocol)||/claude/.test(location.hostname);
/* real weather: Open-Meteo, no account; the position is rounded to about 10 km before it is sent */
let wxBusy=0,wxErr='';const wxOK=()=>!cutOff&&st.realw&&st.wx&&st.wx.loc==st.loc&&Date.now()-st.wx.at<3*36e5;
const code=c=>c<2?'clear':c<4?'cloudy':c<50?'fog':c<70||(c>79&&c<83)?'rain':c<80||(c>84&&c<87)?'snow':'storm';
const weather=async force=>{if(cutOff||!st.realw||!st.loc||wxBusy||(!force&&wxOK()&&Date.now()-st.wx.at<18e5))return;const loc=st.loc,p=loc=='me'?st.pos:CITY[loc];if(!p)return;wxBusy=1;wxErr='';lookNote();
  try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p[0]}&longitude=${p[1]}&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=1`,{signal:AbortSignal.timeout(12e3),referrerPolicy:'no-referrer'});if(!r.ok)throw 0;const j=await r.json(),hm=s=>{const m=/T(\d+):(\d+)/.exec(s||'');return m?+m[1]+m[2]/60:null},c=j.current?.weather_code;if(!Number.isFinite(c))throw 0;
    st.wx={at:Date.now(),loc,kind:code(c),temp:Math.round(j.current.temperature_2m),off:j.utc_offset_seconds,rise:hm(j.daily?.sunrise?.[0]),set:hm(j.daily?.sunset?.[0])}}catch{wxErr='現在查不到天氣，稍後會再試。'}
  wxBusy=0;if(st.loc!=loc)return weather(1);draw()};
const place=v=>{wxErr='';if(v!='me'){st.loc=v;draw();return weather(1)}navigator.geolocation?.getCurrentPosition(p=>{st.pos=[p.coords.latitude,p.coords.longitude].map(x=>Math.round(x*10)/10);st.loc='me';draw();weather(1)},()=>{wxErr='沒有取得位置，可以直接選城市。';draw()},{timeout:12e3,maximumAge:36e5});if(!navigator.geolocation){wxErr='這個瀏覽器不能取得位置，請選城市。';draw()}};
$('where').onchange=e=>place(e.target.value);
def.loc={'Asia/Taipei':'台北','Asia/Hong_Kong':'香港','Asia/Tokyo':'東京','Asia/Seoul':'首爾','Asia/Singapore':'新加坡','Asia/Kuala_Lumpur':'吉隆坡','Europe/London':'倫敦','Europe/Paris':'巴黎','Europe/Berlin':'柏林','Europe/Vienna':'維也納','America/New_York':'紐約','America/Los_Angeles':'洛杉磯','America/Vancouver':'溫哥華','Australia/Sydney':'雪梨'}[Intl.DateTimeFormat().resolvedOptions().timeZone]||'';const homeLoc=()=>{if(st.loc==null)st.loc=def.loc};homeLoc();
const sun=()=>{const w=wxOK()&&st.wx.rise!=null&&st.wx.set>st.wx.rise+2?st.wx:null,rise=w?w.rise:6,set=w?w.set:18;let h;if(st.realt){if(wxOK()&&Number.isFinite(st.wx.off)){const d=new Date(Date.now()+st.wx.off*1e3);h=d.getUTCHours()+d.getUTCMinutes()/60}else{const d=new Date();h=d.getHours()+d.getMinutes()/60}}else h={dawn:rise+.2,day:(rise+set)/2-1.5,dusk:set-.1,night:21.5}[st.time];return {rise,set,hour:h}};
const kind=()=>st.realw&&!cutOff?(wxOK()?st.wx.kind:'clear'):st.wxm;
const lookNote=()=>{const real=st.realw&&!cutOff,n=$('wxnote'),s=sun(),bits=[];if(st.realt)bits.push(`${String(Math.floor(s.hour)).padStart(2,0)}:${String(Math.floor(s.hour%1*60+.01)).padStart(2,0)}`);bits.push(WX[kind()]);if(real&&wxOK()){bits.push(st.wx.temp+'°C');bits.unshift(st.loc=='me'?'目前位置':st.loc)}$('sky').textContent=bits.slice(innerWidth<520&&bits.length>3?1:0).join('　');
  n.textContent=cutOff?'這個版本查不到即時天氣，可以自己選。':!real?'':wxBusy?'正在查天氣…':wxErr||(!st.loc?'選一個地點，就會顯示當地現在的天氣。':'');if(real&&wxOK()&&!wxErr&&!wxBusy){const a=document.createElement('a');a.href='https://open-meteo.com/';a.target='_blank';a.rel='noopener';a.textContent='Open-Meteo';n.append('天氣資料：',a,'，每 30 分鐘更新。')}};
const drawLook=()=>{eggs.level=st.egg;eggs.look(eggScene());$('eggnote').textContent=still.matches?'系統已設定減少動態效果，彩蛋不會出現。':st.egg==='off'?'彩蛋已關閉，收藏紀錄會保留。':`大約每隔 ${SceneEggs.LEVELS[st.egg].join('～')} 秒，會在小節第一拍出現小動畫；不會發出聲音。`;for(const k of ['who','skin','face','pet','place','time','egg'])for(const b of $(k).querySelectorAll('button'))b.setAttribute('aria-pressed',String(st[k])==b.dataset.v);
  $('realt').checked=st.realt;$('time').hidden=st.realt;$('realw').checked=st.realw;$('realwx').hidden=cutOff;const real=st.realw&&!cutOff;$('wherebox').hidden=!real;$('wxm').hidden=real;$('wxm').value=st.wxm;$('wxm').style.marginTop=cutOff?'12px':'';$('where').value=st.loc;const c=st.items=='coin';$('items').checked=c;$('purse').hidden=$('resetrow').hidden=!c;$('reset').disabled=!st.coins&&!arm;lookNote()};
setInterval(()=>{lookNote();if(!document.hidden)weather()},3e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)weather()});

/* the colour of the phone's own bar follows the page */
const bar=document.querySelector('meta[name=theme-color]'),tint=()=>{const c=getComputedStyle(document.documentElement).backgroundColor;if(c)bar.content=c};
new MutationObserver(tint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-ui-theme','style']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',tint);

try{load(JSON.parse(localStorage.getItem(STORE)))}catch{}homeLoc();
draw();tint();weather();Scene.disc?.($('disc'));$('version').textContent=window.BETA?.version||'';requestAnimationFrame(frame);if(lying.matches)full(true);
})();
