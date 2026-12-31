/* The adventure album: which surprises were found, and a place to look at all of them.
   store() keeps the record under a key of its own, by the fixed names of SceneEggs.WHERE; create() is the dialog.
   It reads the metronome, and never writes to it: a preview has its own clock and its own canvas, makes no sound,
   and does not touch the director that decides about the real ones. */
(global=>{
'use strict';
const KEY='coin-metronome-beta:album:v1';
const NAMES={butterfly:'蝴蝶',squirrel:'松鼠',leaves:'落葉',spirit:'森林精靈',rabbit:'兔子',passer:'旅人',stray:'流浪貓狗',pigeons:'鴿子',ducks:'鴨群',dragonfly:'蜻蜓',star:'流星',lantern:'水上燈籠',greet:'角色打招呼',dance:'角色跳舞',treasure:'發現寶物',pet:'寵物示愛'},IDS=Object.keys(NAMES);
const PLACE={forest:'樹林',river:'河邊',town:'中世紀街道'},WEATHER={clear:'晴天',cloudy:'多雲',fog:'起霧',rain:'下雨',storm:'雷雨',snow:'下雪'};
/* what a line of WHERE says, as pairs of label and text */
const hint=w=>[['場景',w.place?w.place.map(p=>PLACE[p]).join('・'):'任何場景'],['天氣',w.weather?w.weather.map(p=>WEATHER[p]).join('・'):'任何天氣'],['時段',w.time==='night'?'夜晚':w.time==='day'?'清晨到黃昏':'任何時段'],
  ...(w.items?[['其他','要開啟收集金幣']]:[]),...(w.pet?[['其他','要有同伴']]:[]),...(w.sky?[['其他','場景畫面要夠高，看得到天空']]:[])];

/* found: {id:{n,first}}; anything that is not that is left out. Read again before each change: another tab may have added some */
const clean=raw=>{const out={};for(const id of IDS){const f=raw?.found?.[id];if(f&&Number.isSafeInteger(f.n)&&f.n>0&&Number.isFinite(f.first)&&f.first>0&&f.first<8.64e15)out[id]={n:f.n,first:f.first}}return out};
const store=(box,now=Date.now)=>{let found={};
  const load=()=>{try{const s=box?.getItem(KEY);if(s!=null)found=clean(JSON.parse(s));else if(box)found={}}catch{}return found};
  const save=()=>{try{box?.setItem(KEY,JSON.stringify({v:1,found}))}catch{box=null}};load();
  return{get found(){return found},get count(){return Object.keys(found).length},load,
    /* fresh: never found before · full: and that was the last one */
    add(id){if(!Object.hasOwn(NAMES,id))return null;load();const fresh=!found[id];found={...found,[id]:{n:(found[id]?.n||0)+1,first:found[id]?.first||now()}};save();return{id,fresh,full:fresh&&Object.keys(found).length===IDS.length}},
    reset(){found={};save()}}};

/* One tab at a time: reading, adding and writing belong together. The lock is kept a moment longer, until the other
   tabs can see what was written. Without locks (an old browser) it is done at once, as before */
const inTurn=(locks,job,hold=60)=>new Promise((done,fail)=>{let ran=false;const now=()=>{if(ran)return;ran=true;try{done(job())}catch(e){fail(e)}};
  if(!locks?.request)return now();try{locks.request(KEY,()=>{now();return new Promise(r=>setTimeout(r,hold))}).catch(now)}catch{now()}});

const el=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props))k in e&&k!=='role'?e[k]=v:e.setAttribute(k,v);e.append(...kids);return e};

/* state(): what the page plays now. still(): reduced motion is on */
const create=({dialog,open,openShow,toast,state,still,box,locks=global.navigator?.locks})=>{
  const album=store(box),$=n=>dialog.querySelector('[data-a='+n+']'),pictures=new Map();
  let view='book',filter='all',item=null,kind=IDS[0],from='book',timer=0;
  /* pictures are painted one per frame: sixteen at once would keep a slow phone busy for longer than the clicks are planned ahead */
  let jobs=[],running=false;const paintNext=()=>{const j=jobs.shift();if(!j){running=false;return}if(j.canvas.isConnected&&!picture(j)&&j.tries++<200)jobs.push(j);requestAnimationFrame(paintNext)};
  const picture=({canvas,id,known})=>{const s=state(),key=[id,known,canvas.width,s.who,s.skin,s.pet].join();let c=pictures.get(key);
    if(!c){c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;if(!SceneEggs.icon(c,id,{sheet:Scene.sheet,who:s.who,skin:s.skin,pet:s.pet,gray:known?null:[134,130,150]}))return false;if(pictures.size>120)pictures.clear();pictures.set(key,c)}
    const g=canvas.getContext('2d');g.clearRect(0,0,canvas.width,canvas.height);g.drawImage(c,0,0);canvas.dataset.ready='1';return true};
  const paint=(canvas,id,known)=>{jobs.push({canvas,id,known,tries:0});if(!running){running=true;requestAnimationFrame(paintNext)}};
  const art=(id,known,w=132,h=96)=>{const c=el('canvas',{width:w,height:h,'aria-hidden':'true'});paint(c,id,known);return c};
  const lock=()=>el('i',{className:'album-lock','aria-hidden':'true'});
  const hints=id=>{const box=el('div',{className:'album-hints'},el('h4',{},'出現條件'));SceneEggs.WHERE[id].forEach((w,i)=>{if(i)box.append(el('p',{className:'small'},'或者'));box.append(el('dl',{},...hint(w).flatMap(([a,b])=>[el('dt',{},a),el('dd',{},b)])))});return box};
  const day=t=>new Intl.DateTimeFormat(I18n.lang,{dateStyle:'long'}).format(t);

  /* ---------- a stage of its own ---------- */
  let scene=null,raf=0,last=0,pos=0,egg=null,holder=null,drawn=0;
  /* close enough to see it well; only shooting stars need the whole sky */
  const stageSize=()=>{const w=holder?.clientWidth||400,h=holder?.clientHeight||240,tall=kind==='star'?520:340;return{w:Math.max(480,Math.min(1280,Math.round(tall*w/h))),h:tall}};
  const canvas=el('canvas',{role:'img','aria-label':'彩蛋預覽畫面'});
  const FIX={greet:'forest',dance:'town',treasure:'river',pet:'forest',star:'river'};
  const tick=ms=>{raf=requestAnimationFrame(tick);if(!dialog.open||!holder?.isConnected||ms-last<30)return; // thirty pictures a second are enough, the page's own scene goes on behind it
    const dt=Math.min(.25,(ms-last)/1000||0);last=ms;const s=state(),per=s.per,len=60/s.bpm/per,cells=s.lv.length,w=SceneEggs.WHERE[kind][0];pos+=dt/len;
    const n=Math.floor(pos);if(!egg||egg.len!==len||pos>=egg.start+egg.cells+1/len){const unit=cells*len>8?per:cells,start=Math.ceil(pos/unit)*unit;egg={len,start,cells:SceneEggs.span({cells,len,per,free:s.free}),seed:Math.floor(Math.random()*1e6)}}
    const c=pos-egg.start,on=c>=0&&c<egg.cells;
    scene({...s,on:true,div:per,cell:n%cells,n,frac:pos-n,len,items:kind==='treasure'?'coin':s.items,pet:kind==='pet'&&s.pet==='none'?'cat':s.pet,place:w.place?.[0]||FIX[kind],weather:'clear',hour:w.time==='night'?21.5:11,rise:6,set:18,calm:false,egg:on?{kind,seed:egg.seed,p:c/egg.cells,beat:c/per,beats:egg.cells/per}:null},ms);if(on)drawn++;canvas.dataset.kind=on?kind:''};
  const play=(to,id)=>{halt();kind=id;holder=to;pos=0;egg=null;drawn=0;if(still()){to.replaceChildren(art(id,true,264,192));return}to.replaceChildren(canvas);scene||=Scene(canvas,stageSize);last=performance.now();raf=requestAnimationFrame(tick)};
  const halt=()=>{cancelAnimationFrame(raf);raf=0;holder=null;canvas.remove()};

  /* ---------- pages ---------- */
  const count=()=>{const n=album.count,all=IDS.length;open.querySelector('b').textContent=n+'/'+all;return[n,all]};
  const book=()=>{const [n,all]=count();$('count').textContent=`已收集 ${n}/${all}`;const bar=$('bar');bar.max=all;bar.value=n;$('full').hidden=n<all;
    for(const b of $('filter').children)b.setAttribute('aria-pressed',String(b.dataset.v===filter));
    const list=IDS.filter(id=>filter==='all'||(filter==='found')===!!album.found[id]);
    $('grid').replaceChildren(...list.map(id=>{const f=album.found[id],b=el('button',{type:'button',className:'album-card'+(f?'':' locked')},art(id,!!f),el('span',{className:'album-name'},f?NAMES[id]:'？？？'),f?el('span',{className:'album-times'},`發現 ${f.n} 次`):el('span',{className:'album-times'},lock(),'未收集'));b.dataset.id=id;b.onclick=()=>show('item',id);return el('li',{},b)}));
    $('none').hidden=!!list.length;$('none').textContent=filter==='found'?'還沒有收集到彩蛋。開啟彩蛋並播放節拍器，就有機會遇到。':'全部都收集到了！';
    $('reset').disabled=!n};
  const page=()=>{const f=album.found[item],body=$('itembody');$('itemname').textContent=f?NAMES[item]:'？？？';
    const stage=el('div',{className:'album-stage'+(f?'':' locked')}),info=el('div',{className:'album-info'});
    if(f)info.append(el('dl',{},el('dt',{},'首次發現'),el('dd',{translate:false},day(f.first)),el('dt',{},'累積發現'),el('dd',{},`${f.n} 次`)));else info.append(el('p',{},'還沒有收集到。符合下面的條件時，播放節拍器就有機會遇到。'));
    info.append(hints(item));body.replaceChildren(stage,info);if(f)play(stage,item);else{halt();stage.append(art(item,false,264,192),lock())}};
  const preview=()=>{for(const b of $('kinds').children)b.setAttribute('aria-pressed',String(b.dataset.id===kind));$('showname').textContent=NAMES[kind];$('shownote').textContent=still()?'系統已設定減少動態效果，這裡只顯示靜態圖。':'依照目前的速度與拍號播放。預覽不會計入收藏，也不影響正在播放的節拍器。';play($('stage'),kind)};
  const show=(v,id)=>{halt();if(v==='item'){from=view==='item'?from:'book';item=id}const back=view==='item'&&v==='book'?item:null;view=v;$('ask').hidden=true;
    for(const n of ['book','item','show'])$(n).hidden=n!==v;for(const b of $('tabs').children)b.setAttribute('aria-pressed',String(b.dataset.v===(v==='item'?'book':v)));
    if(v==='book')book();else if(v==='item')page();else preview();dialog.scrollTop=0;
    if(v==='item')$('back').focus();else if(back)$('grid').querySelector(`[data-id=${back}]`)?.focus()};
  const start=v=>{album.load();filter='all';if(!dialog.open)dialog.showModal();show(v)};

  $('kinds').append(...IDS.map(id=>{const b=el('button',{type:'button'},NAMES[id]);b.dataset.id=id;b.onclick=()=>{kind=id;preview()};return b}));
  const step=d=>()=>{kind=IDS[(IDS.indexOf(kind)+d+IDS.length)%IDS.length];preview()};$('prev').onclick=step(-1);$('next').onclick=step(1);
  $('tabs').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.v)};$('filter').onclick=e=>{const b=e.target.closest('button');if(b){filter=b.dataset.v;book()}};
  $('back').onclick=()=>show('book');$('close').onclick=()=>dialog.close();dialog.addEventListener('close',halt);
  $('reset').onclick=()=>{$('ask').hidden=false;$('no').focus()};$('no').onclick=()=>{$('ask').hidden=true;$('reset').focus()};$('yes').onclick=async()=>{await inTurn(locks,album.reset);show('book');$('close').focus()};
  open.onclick=()=>start('book');openShow.onclick=()=>start('show');
  global.addEventListener('storage',e=>{if(e.key!==KEY&&e.key!==null)return;album.load();count();if(dialog.open&&view!=='show')view==='item'?page():book()});
  I18n.onChange(()=>{if(dialog.open&&view==='item')page()});
  count();
  const tell=({id,fresh,full})=>{if(!fresh)return;clearTimeout(timer);const c=art(id,true,66,48);toast.replaceChildren(c,el('div',{},el('b',{},'發現新彩蛋'),el('span',{},NAMES[id]),...(full?[el('span',{},'16 種彩蛋全部收集完成！')]:[])));toast.hidden=false;timer=setTimeout(()=>{toast.hidden=true;toast.replaceChildren()},full?8000:4000)};
  return{ids:IDS,get found(){return album.found},get showing(){return dialog.open?view:null},get drawn(){return drawn},
    async add(id){const r=await inTurn(locks,()=>album.add(id));if(!r)return;count();tell(r);if(dialog.open&&view==='book')book()},
    /* the wish for less motion was switched on or off */
    motion(){if(dialog.open&&view==='show')preview();else if(dialog.open&&view==='item')page()}}};
const api={KEY,NAMES,IDS,hint,store,inTurn,create};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.EggAlbum=api;
})(typeof globalThis!=='undefined'?globalThis:this);
