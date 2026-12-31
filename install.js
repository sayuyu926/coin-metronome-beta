/* Adding the page to the home screen: the browser's own install window where there is one, otherwise the steps for this device.
   Also starts the service worker (sw.js), which keeps the page usable without a network. #install opens this window. */
(()=>{
'use strict';
const $=i=>document.getElementById(i),ua=navigator.userAgent,dialog=$('installDialog');
const OS=/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)?'ios':/Android/.test(ua)?'android':'desktop';
/* chat apps show pages in a small browser of their own, which cannot add anything to the home screen */
const APP=/\bLine\//i.test(ua)?'LINE':/FBAN|FBAV|FB_IAB/.test(ua)?'Facebook':/Instagram/.test(ua)?'Instagram':/MicroMessenger/.test(ua)?'WeChat':null;
const installed=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const URL_=location.origin+location.pathname;
let offer=null,done=false;
const say=(m,err)=>{$('installMsg').textContent=m;$('installMsg').className='status'+(err?' err':'')};
const tab=v=>{for(const b of $('installTabs').children)b.setAttribute('aria-pressed',String(b.dataset.v===v));for(const e of $('installSteps').querySelectorAll('[data-os]'))e.hidden=e.dataset.os!==v};
const draw=()=>{$('installOpen').hidden=installed();$('installNow').hidden=!offer;$('installTabs').hidden=!!offer;if(offer)tab('');else tab(OS);
  $('installInApp').hidden=!APP;$('installSteps').hidden=!!APP||done;if(APP){$('installInAppText').textContent=`你正在 ${APP} 裡面看這個網頁。請先用 ${OS==='ios'?'Safari':'Chrome'} 開啟，才能加入主畫面。`;$('installLeave').hidden=APP!=='LINE'}};
const open=()=>{say('');draw();if(!dialog.open)dialog.showModal()};
$('installOpen').onclick=open;$('installClose').onclick=()=>dialog.close();$('installTabs').onclick=e=>{const b=e.target.closest('button');if(b)tab(b.dataset.v)};
$('installLeave').onclick=()=>{location.href=URL_+'?openExternalBrowser=1'};
$('installCopy').onclick=async()=>{try{await navigator.clipboard.writeText(URL_);say('已複製網址，貼到瀏覽器就能開啟。')}catch{say('無法自動複製。網址是：'+URL_,1)}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();offer=e;draw()});
$('installNow').onclick=async()=>{const o=offer;if(!o)return;offer=null;try{o.prompt();const r=await o.userChoice;if(r.outcome!=='accepted')say('沒有安裝。想加入時，隨時再點「加入主畫面」。')}catch{}draw()};
addEventListener('appinstalled',()=>{offer=null;done=true;draw();say('已加入，從主畫面點金幣節拍器的圖示就能打開。')});
matchMedia('(display-mode:standalone)').addEventListener('change',draw);
const hash=()=>{if(location.hash!=='#install')return;history.replaceState(null,'',location.pathname+location.search);if(!installed())open()};addEventListener('hashchange',hash);draw();hash();

/* A new version waits until it is asked for: nobody loses the beat in the middle of practising */
// a preview inside another page may not even look at navigator.serviceWorker
const workers=(()=>{try{return /^http/.test(location.protocol)?navigator.serviceWorker:null}catch{return null}})();
if(workers){
  let asked=false;const ready=w=>{if(w&&workers.controller){$('update').hidden=false;$('updateNow').onclick=()=>{asked=true;w.postMessage('now')}}};
  workers.addEventListener('controllerchange',()=>{if(asked)location.reload()});
  addEventListener('load',()=>workers.register('sw.js',{updateViaCache:'none'}).then(r=>{ready(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')ready(w)})});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{}))}
})();
