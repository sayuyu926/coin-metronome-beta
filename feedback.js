/* The feedback form. Answers go to the owner's own Google spreadsheet through an Apps Script web app (config.js names it).
   Nothing is said to be sent before that program has answered; until then the text stays here and can be copied. #feedback opens it. */
(()=>{
'use strict';
const $=i=>document.getElementById(i),DRAFT='coin-metronome-beta:feedback:v1',B=window.BETA||{},WAIT=B.wait||20000,dialog=$('feedbackDialog'),form=$('feedbackForm');
const RATES={all:'整體感覺',ease:'操作容易',sound:'節拍聲清楚',look:'喜歡畫面'},ROLES=['學生','老師','演奏者','音樂愛好者','其他身分'],
  WANTS=['跟著歌曲自動找出速度','更多拍號和細分','記住常練的歌','把設定分享給學生或朋友','練習時間和紀錄','更多角色和場景'];
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props))k in e?e[k]=v:e.setAttribute(k,v);e.append(...kids);return e};
const coins=document.createElement('canvas');coins.width=coins.height=20;Scene.disc(coins);form.style.setProperty('--coin',`url(${coins.toDataURL()})`);for(const c of [$('fbCoin'),$('fbDoneCoin')])Scene.disc(c);
for(const [k,name] of Object.entries(RATES)){const row=el('fieldset',{className:'rate'},el('legend',{},name,...(k==='all'?[' ',el('em',{},'必填')]:[])),el('div',{className:'coins'},...[1,2,3,4,5].map(n=>el('label',{},el('input',{type:'radio',name:k,value:String(n),'aria-label':n+' 分'}),el('i',{'aria-hidden':'true'})))));$('rates').append(row)}
$('rates').append(el('p',{className:'small rate-ends'},el('span',{},'1 枚：不滿意'),el('span',{},'5 枚：很滿意')));
const chips=(box,type,name,list)=>box.append(...list.map((t,i)=>el('label',{},el('input',{type,name,value:String(i)}),el('span',{},t))));
chips($('fbRole'),'radio','role',ROLES);chips($('fbWants'),'checkbox','wants',WANTS);

const all=n=>[...form.querySelectorAll(`input[name=${n}]:checked`)].map(e=>+e.value);
const system=()=>{const u=navigator.userAgent,m=/(Edg|OPR|SamsungBrowser|CriOS|FxiOS|Firefox|Chrome)[A-Za-z]*\/(\d+)/.exec(u)||/(Version)\/(\d+(?:\.\d+)?).*Safari/.exec(u),names={Edg:'Edge',OPR:'Opera',SamsungBrowser:'Samsung Internet',CriOS:'Chrome',FxiOS:'Firefox',Version:'Safari'};
  return{device:/iPhone/.test(u)?'iPhone':/iPad/.test(u)||(/Mac/.test(u)&&navigator.maxTouchPoints>1)?'iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':/CrOS/.test(u)?'ChromeOS':'Linux',
    browser:m?(names[m[1]]||m[1])+' '+m[2]:'?',screen:innerWidth+'×'+innerHeight,app:matchMedia('(display-mode:standalone)').matches||navigator.standalone===true}};
const envText=()=>{const s=system();return[s.device,s.browser,s.screen].join('・')};
const newId=()=>{const a=crypto.getRandomValues(new Uint8Array(12));return Array.from(a,x=>x.toString(16).padStart(2,'0')).join('')};
let id=newId(),busy=false,seen=0;
const answers=()=>({v:1,id,version:B.version,lang:I18n.lang,rate:Object.fromEntries(Object.keys(RATES).map(k=>[k,all(k)[0]||null])),role:ROLES[all('role')[0]]||'',wants:all('wants').map(i=>WANTS[i]),like:$('fbLike').value.trim(),fix:$('fbFix').value.trim(),env:$('fbEnvOn').checked?system():null});
const T=s=>I18n.t(s);
const plain=a=>[T('金幣節拍器（公測版）')+' '+a.version,...Object.entries(RATES).map(([k,n])=>T(n)+T('：')+(a.rate[k]?a.rate[k]+'/5':'－')),T('你是')+T('：')+(a.role?T(a.role):'－'),T('最想要的功能')+T('：')+(a.wants.map(T).join(' / ')||'－'),T('最喜歡的地方')+T('：')+(a.like||'－'),T('遇到的問題，或想改善的地方')+T('：')+(a.fix||'－'),...(a.env?[envText()]:[])].join('\n');
/* an unfinished form survives closing the page */
const save=()=>{const a=answers();try{localStorage.setItem(DRAFT,JSON.stringify({id,rate:a.rate,role:all('role')[0]??null,wants:all('wants'),like:$('fbLike').value,fix:$('fbFix').value,env:$('fbEnvOn').checked}))}catch{}};
const restore=()=>{let d;try{d=JSON.parse(localStorage.getItem(DRAFT))}catch{}if(!d||typeof d!=='object')return;if(/^[0-9a-f]{24}$/.test(d.id))id=d.id;const tick=(n,v)=>{const e=[...form.querySelectorAll(`input[name=${n}]`)].find(x=>x.value===String(v));if(e)e.checked=true};
  for(const k of Object.keys(RATES))tick(k,d.rate?.[k]);tick('role',d.role);for(const i of Array.isArray(d.wants)?d.wants:[])tick('wants',i);for(const [f,k] of [['fbLike','like'],['fbFix','fix']])if(typeof d[k]==='string')$(f).value=d[k].slice(0,800);if(d.env===false)$('fbEnvOn').checked=false};
const forget=()=>{try{localStorage.removeItem(DRAFT)}catch{}form.reset();id=newId();draw()};
const say=(m,err)=>{$('fbMsg').textContent=m;$('fbMsg').className='status'+(err?' err':'')};
const draw=()=>{const on=$('fbEnvOn').checked;$('fbEnv').textContent=on?envText():'';$('fbOff').hidden=!!B.feedback;$('fbSend').hidden=!B.feedback;if(!B.feedback)$('fbCopy').hidden=false;$('fbSend').disabled=busy;$('fbSend').textContent=busy?'正在送出…':'送出回饋';
  for(const c of form.querySelectorAll('.coins')){const n=+(c.querySelector(':checked')?.value||0);[...c.children].forEach((l,i)=>l.classList.toggle('on',i<n))}};
const complete=()=>{if(all('all').length)return true;say('請先選「整體感覺」有幾枚金幣。',1);form.querySelector('input[name=all]').focus();return false};
const show=()=>{$('feedbackDone').hidden=true;form.hidden=false;say('');draw();seen=Date.now();if(!dialog.open)dialog.showModal()};
$('feedbackOpen').onclick=show;$('feedbackClose').onclick=$('fbBack').onclick=()=>dialog.close();$('fbAgain').onclick=show;
form.addEventListener('input',()=>{save();draw()});addEventListener('resize',()=>{if(dialog.open)draw()});
$('fbCopy').onclick=async()=>{if(!complete())return;const text=plain(answers());try{await navigator.clipboard.writeText(text);say('已複製，可以貼給開發者。')}catch{say('這個瀏覽器不讓網頁複製，請改用截圖。',1)}};
form.onsubmit=async e=>{e.preventDefault();if(busy||!B.feedback||!complete())return;
  if(navigator.onLine===false){$('fbCopy').hidden=false;return say('現在沒有網路。內容已保留在這台裝置，連線後再送出。',1)}
  busy=true;say('');draw();const stop=new AbortController(),h=setTimeout(()=>stop.abort(),WAIT);let ok=false;
  /* a plain-text body needs no permission round trip, which Apps Script cannot answer */
  try{const r=await fetch(B.feedback,{method:'POST',body:JSON.stringify({...answers(),trap:$('fbSite').value,took:Math.round((Date.now()-seen)/1000)}),signal:stop.signal,referrerPolicy:'no-referrer',credentials:'omit'});ok=r.ok&&(await r.json())?.ok===true}catch{}
  clearTimeout(h);busy=false;
  if(!ok){draw();$('fbCopy').hidden=false;return say('沒有送出成功。內容還在，請稍後再試，或先複製下來。',1)}
  forget();$('fbCopy').hidden=true;form.hidden=true;$('feedbackDone').hidden=false;dialog.scrollTop=0;$('fbDoneTitle').focus()};
restore();draw();I18n.onChange(draw);
const hash=()=>{if(location.hash!=='#feedback')return;history.replaceState(null,'',location.pathname+location.search);show()};addEventListener('hashchange',hash);hash();
})();
