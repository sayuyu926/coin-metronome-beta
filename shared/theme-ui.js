/* Appearance settings use a separate localStorage key so existing metronome
   settings, song bookmarks and tempo maps stay untouched. No network calls. */
(() => {
  'use strict';
  const STORE = 'coin-metronome-beta:appearance:v1';
  const PRESETS = [
    {id:'auto',title:'跟隨系統',colors:['#e6dcc6','#fbf5e6','#f2b93b','#10132b']},
    {id:'light',title:'經典金幣',colors:['#e6dcc6','#fbf5e6','#f2b93b','#b9761f']},
    {id:'dark',title:'夜幕星空',colors:['#10132b','#1b2044','#f2b93b','#a9823f']},
    {id:'forest',title:'森林薄荷',colors:['#dce5d1','#f2f5e8','#a5cb77','#588840']},
    {id:'sky',title:'晴日藍天',colors:['#d5e4ef','#eff5fa','#85c5e9','#3985be']},
    {id:'rose',title:'粉紅櫻花',colors:['#ead7db','#fff1ee','#f0a6b0','#bd677a']},
    {id:'amber',title:'暖橘夕陽',colors:['#e8d6b9','#fff2d9','#edaa64','#b86b35']},
  ];
  const ids = new Set([...PRESETS.map(p=>p.id),'custom']);
  const validHex = v => typeof v==='string' && /^#[\da-f]{6}$/i.test(v);
  const toRgb = h => [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const toHex = a => '#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
  const mix = (a,b,t) => toHex(toRgb(a).map((x,i)=>x*(1-t)+toRgb(b)[i]*t));
  const luminance = h => toRgb(h).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
  const contrast = (a,b) => (Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
  const textOn = h => contrast(h,'#000000')>=contrast(h,'#ffffff')?'#000000':'#ffffff';
  const safeText = (c,bg,t) => {let v=c; for(let i=0;contrast(v,bg)<4.5 && i<16;i++) v=mix(v,t,.22); return v;};
  // Custom background is mixed into the interface rather than recolouring artwork.
  function makeCustom(bg, accent) {
    const dark=luminance(bg)<.22, target=dark?'#ffffff':'#17151a';
    const shade = (v,max) => {for(let i=0;luminance(v)>max&&i<16;i++) v=mix(v,'#080d17',.12);return v;};
    const page=dark?shade(mix(bg,'#080d17',.14),.10):mix(bg,'#ffffff',.34);
    const panel=dark?shade(mix(page,'#ffffff',.09),.13):mix(bg,'#ffffff',.77);
    const field=dark?shade(mix(panel,'#ffffff',.07),.15):mix(panel,'#ffffff',.68);
    const well=dark?mix(page,'#000000',.09):mix(bg,'#ffffff',.59);
    const ink=safeText(mix(bg,target,.86),dark?field:page,target);
    const edge=dark?mix(panel,ink,.42):mix(ink,'#151520',.12);
    const lo=mix(accent,'#151520',.32),gold=mix(accent,'#ffffff',.15);
    const mute=safeText(mix(ink,panel,.18),panel,target);
    return {'--bg':page,'--panel':panel,'--well':well,'--field':field,'--ink':ink,'--mute':mute,'--edge':edge,'--trim':mix(accent,edge,.28),'--rule':mix(panel,ink,.25),'--btn':field,'--btnlo':mix(panel,page,.52),'--gold':gold,'--goldlo':lo,'--on':textOn(gold),'--act':safeText(mix(accent,ink,.4),panel,target),'--err':dark?'#ffb5b3':'#a8232d','--mode-platform':mix(page,ink,.35),'--mode-lip':mix(page,ink,.52)};
  }
  const root=document.documentElement;
  const customKeys=Object.keys(makeCustom('#e6dcc6','#f2b93b'));
  let settings={id:'auto',background:'#e6dcc6',accent:'#f2b93b'};
  try {
    const old=JSON.parse(localStorage.getItem(STORE)||'null');
    if(old && ids.has(old.id)) settings={id:old.id,background:validHex(old.background)?old.background:settings.background,accent:validHex(old.accent)?old.accent:settings.accent};
  } catch(_) {}
  function apply() {
    customKeys.forEach(k=>root.style.removeProperty(k));
    if(settings.id==='auto') {delete root.dataset.theme; delete root.dataset.uiTheme;}
    else if(settings.id==='dark'||settings.id==='light'){root.dataset.theme=settings.id;root.dataset.uiTheme=settings.id;}
    else {root.dataset.theme='light';root.dataset.uiTheme=settings.id;}
    if(settings.id==='custom') {root.dataset.theme=luminance(settings.background)<.22?'dark':'light';Object.entries(makeCustom(settings.background,settings.accent)).forEach(([k,v])=>root.style.setProperty(k,v));}
  }
  apply();
  function save(){try {localStorage.setItem(STORE,JSON.stringify(settings));return true;} catch(_){return false;}}
  function init(){
    const launcher=document.getElementById('themeBtn');
    if(!launcher)return;
    launcher.setAttribute('aria-haspopup','dialog');launcher.setAttribute('aria-controls','themeDialog');
    let dialog=document.getElementById('themeDialog');
    if(!dialog){dialog=document.createElement('dialog');dialog.id='themeDialog';document.body.append(dialog);}
    dialog.setAttribute('aria-labelledby','themeTitle');
    dialog.innerHTML=`<h2 id="themeTitle">頁面配色</h2><p class="small theme-intro">只調整操作介面，保留角色與場景的原有色彩。</p><div class="theme-grid" id="themeGrid" role="group" aria-label="預設配色"></div><section class="theme-custom" aria-label="自訂配色"><div class="px">自訂配色</div><div class="theme-inline"><label><input type="color" id="themeBackground" aria-label="自訂背景顏色"> 背景顏色</label><label><input type="color" id="themeAccent" aria-label="自訂按鈕顏色"> 按鈕顏色</label></div><button type="button" id="themeCustomApply">套用自訂配色</button></section><p class="small" id="themeNotice" role="status" aria-live="polite"></p><div class="row theme-footer"><button type="button" id="themeReset">回復預設</button><button type="button" class="y" id="themeClose">完成</button></div>`;
    const grid=dialog.querySelector('#themeGrid'),bg=dialog.querySelector('#themeBackground'),ac=dialog.querySelector('#themeAccent'),notice=dialog.querySelector('#themeNotice'),customBtn=dialog.querySelector('#themeCustomApply');
    const card=(item)=>{
      const button=document.createElement('button');button.type='button';button.className='theme-card';button.dataset.themeId=item.id;
      button.setAttribute('aria-pressed','false');const sw=document.createElement('span');sw.className='theme-swatch';sw.setAttribute('aria-hidden','true');
      item.colors.forEach(color=>{const n=document.createElement('i');n.style.backgroundColor=color;sw.append(n);});
      const caption=document.createElement('span');caption.className='theme-caption';const label=document.createElement('span');label.textContent=item.title;
      const tick=document.createElement('span');tick.className='theme-check';tick.textContent='✓';tick.setAttribute('aria-hidden','true');caption.append(label,tick);
      button.append(sw,caption);button.addEventListener('click',()=>{settings.id=item.id;update(true);});return button;
    };
    for(const p of PRESETS)grid.append(card(p));
    function update(persist=false){
      apply();for(const b of grid.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.themeId===settings.id));
      bg.value=settings.background;ac.value=settings.accent;customBtn.setAttribute('aria-pressed',String(settings.id==='custom'));
      if(persist)notice.textContent=save()?'已套用，並記住於這個瀏覽器。':'已套用，瀏覽器不允許儲存，重新整理後可能恢復預設。';
      else notice.textContent='配色會記住於這個瀏覽器。';
    }
    launcher.addEventListener('click',()=>{update();if(!dialog.open)dialog.showModal();});
    customBtn.addEventListener('click',()=>{if(!validHex(bg.value)||!validHex(ac.value))return;settings={id:'custom',background:bg.value,accent:ac.value};update(true);});
    dialog.querySelector('#themeReset').addEventListener('click',()=>{settings={id:'auto',background:'#e6dcc6',accent:'#f2b93b'};update(true);});
    dialog.querySelector('#themeClose').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>launcher.focus());
    update();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
