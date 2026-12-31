/* Four languages from one dictionary (i18n-dict.js).
   The program keeps writing its Traditional Chinese texts; this layer shows them in the chosen language and
   remembers the original of every text it changed. Switching therefore never touches the metronome, the music
   or any setting, and saved songs, links and JSON files stay exactly as they were.
   Mark elements that show a title typed by a person with data-user: those are never translated. Stored names,
   links and files always hold the original; use fill() and typed() for a text field with a name. */
(global=>{
'use strict';
const D=typeof module!=='undefined'&&module.exports?require('./i18n-dict.js'):global.I18nDict;
const STORE='coin-metronome-beta:lang:v1',BASE='zh-Hant',COL={en:1,ja:2,de:3};
const CJK=/[\u3000-\u30ff\uff00-\uffef]|\p{Script=Han}/u,HAN=/\p{Script=Han}/u;
const SEPS=[['｜',{en:' | ',ja:'｜',de:' | '}],['・',{en:' · ',ja:'・',de:' · '}],['　',{en:'\u2003',ja:'　',de:'\u2003'}],['。',{en:'. ',ja:'。',de:'. '}],['，',{en:', ',ja:'、',de:', '}]];
const exact=new Map(),patterns=[];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const compile=(key,row)=>{const slots=[];
  const src=key.split(/(\{\w+[*~=-]?\})/).map(p=>{const m=/^\{(\w+)([*~=-]?)\}$/.exec(p);if(!m)return esc(p);slots.push(m[2]);return m[2]==='-'?'([^\\p{Script=Han}]*?)':'([\\s\\S]+?)'}).join('');
  return{re:new RegExp('^'+src+'$','u'),slots,names:[...key.matchAll(/\{\w+[*~=-]?\}/g)].map(m=>m[0]),row,size:key.replace(/\{\w+[*~=-]?\}/g,'').length}};
for(const row of D.rows){if(row[0].includes('{'))patterns.push(compile(row[0],row));else exact.set(row[0],row)}
patterns.sort((a,b)=>b.size-a.size);
const names=D.NAMES.map(k=>Array.isArray(k)?{...patterns.find(p=>p.row[0]===k[0]),re:k[1]}:{re:new RegExp('^'+esc(k)+'$','u'),slots:[],names:[],row:exact.get(k)});
const usePattern=(p,s,lang,depth)=>{const m=p.re.exec(s);if(!m)return null;const v=[];
  for(let i=0;i<p.slots.length;i++){let x=m[i+1];if(p.slots[i]==='*'||p.slots[i]==='~'){const t=find(x,lang,depth+1);if(t==null){if(p.slots[i]==='*')return null}else x=t}else if(p.slots[i]==='=')x=translateName(x,lang);v.push(x)}
  let out=p.row[COL[lang]];p.names.forEach((n,i)=>{out=out.split(n).join('\u0001'+i+'\u0002')});return out.replace(/\u0001(\d+)\u0002/g,(_,i)=>v[i])};
/* The same words can be typed by a person. Such a name carries an invisible mark while the page works with it, so none of the
   patterns above fits. It is taken off again in every text shown, and stored as a flag of its own (own), never in the name */
const MARK='\u2060',plain=s=>typeof s==='string'?s.split(MARK).join(''):s,marked=s=>typeof s==='string'&&s.startsWith(MARK);
const mark=(s,own=true)=>own&&typeof s==='string'&&!marked(s)&&names.some(p=>p.re.test(s))?MARK+s:s;
/* null: not in the dictionary */
const find=(s,lang,depth=0)=>{
  if(!CJK.test(s))return s;
  const e=exact.get(s);if(e)return e[COL[lang]];
  if(depth>6)return null;
  for(const p of patterns){const t=usePattern(p,s,lang,depth);if(t!=null)return t}
  for(const [sep,to] of SEPS)if(s.includes(sep)){const out=[];let ok=true;for(const part of s.split(sep)){const t=part===''?'':find(part,lang,depth+1)??(sep==='。'?find(part+sep,lang,depth+1)?.replace(/[.。] *$/,''):null);if(t==null){ok=false;break}out.push(t)}if(ok)return out.join(to[lang]).replace(/ +$/,'')}
  if(!HAN.test(s))return lang==='ja'?s:s.replace(/[！-～]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0));
  return null};
const missing=new Set(),cache=new Map();
const translate=(s,lang)=>{
  if(lang===BASE||typeof s!=='string'||!CJK.test(s))return s;
  const key=lang+s;if(cache.has(key))return cache.get(key);
  const [,a,core,z]=/^([ \t\r\n]*)([\s\S]*?)([ \t\r\n]*)$/.exec(s);let t=find(core,lang);if(t==null){missing.add(core);t=core}
  if(cache.size>3000)cache.clear();cache.set(key,a+t+z);return a+t+z};
/* only names the page made up itself, also with the tempo or length that follows them in a list */
const translateName=(s,lang)=>{if(lang===BASE||!s)return s;const m=/^([\s\S]*?)((?:　[^　]*BPM|・[\d:.]+)?)$/.exec(s);for(const p of names){const t=usePattern(p,m[1],lang,0);if(t!=null)return t+(lang==='ja'?m[2]:m[2].replace('　','\u2003').replace('・',' · '))}return s};

let lang=BASE;
const read=()=>{try{const v=global.localStorage?.getItem(STORE);return D.LANGS[v]?v:BASE}catch{return BASE}};
const listeners=[];
const ATTRS=['aria-label','title','placeholder','alt'],texts=new WeakMap(),attrs=new WeakMap();
/* German musicians call B♭ „B“ and B „H“ */
const german=(s,node)=>lang==='de'&&node.parentElement?.closest('#scale')?s.replace(/^B(♭?)/,(_,f)=>f?'B':'H'):s;
const show=(s,node,el)=>{const u=el?.closest('[data-user]');return plain(german(u&&u.dataset.user!=='off'?translateName(s,lang):translate(s,lang),node))};
// an <option> without a value attribute uses its label as the value: pin that down before the label changes
const text=n=>{const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)||p.closest('[translate=no]'))return;const now=n.data,r=texts.get(n),src=r&&r.out===now?r.src:now,out=show(src,n,p);if(!r&&out===now)return;texts.set(n,{src,out});if(out!==now){if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',p.value);n.data=out}};
const attr=(e,a)=>{if(!e.hasAttribute(a)||e.closest('[translate=no]'))return;let m=attrs.get(e);const now=e.getAttribute(a),r=m?.[a],src=r&&r.out===now?r.src:now,out=translate(src,lang);if(!r&&out===now)return;if(!m)attrs.set(e,m={});m[a]={src,out};if(out!==now)e.setAttribute(a,out)};
const walk=root=>{if(root.nodeType===3)return text(root);if(root.nodeType!==1)return;const w=document.createTreeWalker(root,5);let n=root;do{if(n.nodeType===3)text(n);else for(const a of ATTRS)attr(n,a)}while(n=w.nextNode())};
const watch=()=>new MutationObserver(list=>{for(const m of list){if(m.type==='characterData')text(m.target);else if(m.type==='attributes')attr(m.target,m.attributeName);else for(const n of m.addedNodes)walk(n)}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
/* A name in a text field: the field shows the page's own names translated, the program gets the original back
   unless a person typed something else. */
const fields=new Map();
const fill=(input,name)=>{const src=name||'',shown=plain(translateName(src,lang));input.value=shown;fields.set(input,{src,shown})};
const typed=input=>{const f=fields.get(input),v=input.value.trim();return f&&v===f.shown.trim()?f.src:mark(v)};
let pageTitle='';
const paint=()=>{document.documentElement.lang=lang;document.title=translate(pageTitle,lang);walk(document.body);const s=document.getElementById('lang');if(s)s.value=lang;for(const [input,f] of fields)if(input.value===f.shown)fill(input,f.src);for(const f of listeners)f(lang)};
const set=v=>{if(!D.LANGS[v])return false;if(v===lang)return true;lang=v;try{global.localStorage.setItem(STORE,v)}catch{}paint();return true};
const start=()=>{pageTitle=document.title;lang=read();const s=document.getElementById('lang');
  if(s){s.replaceChildren(...Object.entries(D.LANGS).map(([v,n])=>{const o=document.createElement('option');o.value=v;o.lang=v;o.textContent=n;o.setAttribute('translate','no');return o}));s.value=lang;s.addEventListener('change',()=>set(s.value))}
  watch();if(lang!==BASE)paint()};
const api={get lang(){return lang},set,t:(s,l=lang)=>translate(s,l),name:(s,l=lang)=>translateName(s,l),fill,typed,mark,plain,marked,known:(s,l='en')=>find(s,l)!=null,onChange:f=>listeners.push(f),missing,LANGS:D.LANGS};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else{global.I18n=api;start()}
})(typeof globalThis!=='undefined'?globalThis:this);
