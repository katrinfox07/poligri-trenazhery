/* ПолиГри: аудио к учебнику английского 5 класса (Spotlight 5) в читалке на /5g.
   Записи лежат в trenazhery (/audio-data/sp5/<f>.mp3), список с упражнениями и страницами — /audio/sp5.json.
   Сдвиг «страница PDF − печатный номер» узнаём один раз распознаванием номеров страниц внизу и храним на сервере (/api/aoff). */
(function(){
if(location.pathname!=='/5g'||window.__pgAudio)return;window.__pgAudio=1;
var BASE='https://trenazhery-production.up.railway.app',SET='sp5';
var el=document.getElementById('data'),T;try{T=JSON.parse(el.textContent)}catch(e){return}
var BK=(T.books||[]).filter(function(b){return /англ|english|spotlight/i.test(b.title||'')&&!/тетрад|workbook/i.test(b.title||'')});if(!BK.length)return;
var IDS={};BK.forEach(function(b){IDS[String(b.id)]=b});
var D=null,BYP={},OFF={},offp={};
fetch(BASE+'/audio/'+SET+'.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(J){D=J;J.t.forEach(function(t){(BYP[t.p]=BYP[t.p]||[]).push(t)});tick()}).catch(function(e){console.error('audio list',e)});
var css=document.createElement('style');css.textContent=
'.au-row{position:absolute;z-index:5;left:6px;right:6px;top:6px;display:flex;flex-wrap:wrap;gap:5px;pointer-events:none}'+
'.au-c{pointer-events:auto;font:600 13px/1 system-ui,sans-serif;padding:6px 9px;border-radius:999px;border:0;cursor:pointer;color:#fff;background:#2563ebdd;box-shadow:0 1px 4px #0005;white-space:nowrap}'+
'.au-c.on{background:linear-gradient(90deg,#16a34a var(--p,0%),#2563eb var(--p,0%))}'+
'.au-b{font:inherit;font-size:14px;padding:4px 9px;border-radius:9px;border:1px solid #8886;background:transparent;color:inherit;cursor:pointer}'+
'.au-l{position:fixed;z-index:9999;right:12px;top:60px;width:min(340px,92vw);max-height:70vh;overflow:auto;background:#fff;color:#111;border-radius:14px;box-shadow:0 8px 30px #0006;padding:8px 10px;font:14px system-ui,sans-serif}'+
'.au-l h4{margin:10px 0 4px;font-size:13px;opacity:.6}.au-l button{display:block;width:100%;text-align:left;font:inherit;padding:6px 8px;border:0;border-radius:8px;background:transparent;cursor:pointer;color:inherit}.au-l button:hover{background:#2563eb18}'+
'.au-l .x{float:right;width:auto;font-size:18px;padding:0 6px}.au-n{font-size:12px;opacity:.6;margin:4px 0}';
document.head.appendChild(css);
var A=new Audio(),cur=null;A.preload='none';
function url(t){return BASE+'/audio-data/'+SET+'/'+t.f+'.mp3'}
function chips(){return document.querySelectorAll('.au-c[data-f]')}
function paint(){chips().forEach(function(c){var on=cur&&c.dataset.f==cur.f;c.classList.toggle('on',!!on);c.textContent=(on&&!A.paused?'⏸ ':'▶ ')+c.dataset.l;if(on&&A.duration)c.style.setProperty('--p',(A.currentTime/A.duration*100).toFixed(1)+'%')})}
['play','pause','ended','timeupdate'].forEach(function(e){A.addEventListener(e,paint)});
A.addEventListener('error',function(){if(cur)alert('Запись '+cur.ex+' пока не загрузилась, попробуйте позже.')});
function play(t){if(cur&&cur.f==t.f){A.paused?A.play():A.pause();return}cur=t;A.src=url(t);A.play().catch(function(){});paint()}
function label(t){return/^Song/.test(t.ex)?'Песня':'Ex. '+t.ex}
/* сдвиг страниц */
function getOff(id){if(OFF[id]!=null)return Promise.resolve(OFF[id]);return offp[id]||(offp[id]=fetch(BASE+'/api/aoff?b='+id,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(typeof j.off=='number'){OFF[id]=j.off;return j.off}return calib(id)}).catch(function(){return calib(id)}))}
var TS=BASE+'/otvety/tess/tesseract.min.js',wp=null;
function worker(){return wp||(wp=new Promise(function(ok,no){var s=document.createElement('script');s.src=TS;s.onload=ok;s.onerror=no;document.head.appendChild(s)}).then(function(){return Tesseract.createWorker('eng',1,{workerBlobURL:true,workerPath:BASE+'/otvety/tess/worker.min.js',corePath:BASE+'/otvety/tess/',langPath:BASE+'/otvety/tess/'})}).then(function(w){return w.setParameters({tessedit_char_whitelist:'0123456789'}).then(function(){return w})}))}
function img(id,n){return new Promise(function(ok,no){var im=new Image();im.crossOrigin='anonymous';im.onload=function(){ok(im)};im.onerror=no;im.src='/b/'+id+'/'+n+'.jpg'})}
function printed(w,id,n){return img(id,n).then(function(im){var W=im.naturalWidth,H=im.naturalHeight,h=Math.round(H*.07),c=document.createElement('canvas');c.width=W;c.height=h;c.getContext('2d').drawImage(im,0,H-h,W,h,0,0,W,h);
  return w.recognize(c).then(function(r){var L=(r.data.words||[]).map(function(x){return x.text}).filter(function(s){return/^\d{1,3}$/.test(s)}).map(Number).filter(function(v){return v>=2&&v<=n+20});return L})})}
function calib(id){var b=IDS[id],np=+b.pages||150,P=[24,30,40,52,66,80,92].filter(function(n){return n<=np});
  return worker().then(function(w){var votes={},i=0;function next(){if(i>=P.length)return null;var n=P[i++];return printed(w,id,n).then(function(L){L.forEach(function(v){var o=n-v;if(o>=-6&&o<=20)votes[o]=(votes[o]||0)+1});var best=null;Object.keys(votes).forEach(function(o){if(best==null||votes[o]>votes[best])best=o});if(best!=null&&votes[best]>=3)return +best;return next()},function(){return next()})}
    return next().then(function(o){if(o==null)throw'no';OFF[id]=o;fetch(BASE+'/api/aoff?b='+id+'&off='+o,{method:'POST'});console.log('audio: page offset',o);return o})})}
/* значки на страницах */
function rd(){return document.querySelector('div.reader')}
function tick(){if(!D)return;var r=rd();if(!r)return;bar(r);
  r.querySelectorAll('.fp-half .fp-page img, .fp-page img').forEach(function(im){var m=/\/b\/([^\/]+)\/(\d+)\.jpg/.exec(im.src||'')||(im.dataset.pp&&/^([^\/]+)\/(\d+)$/.exec(im.dataset.pp));if(!m||!IDS[m[1]])return;var id=m[1],n=+m[2],pg=im.parentNode;
    if(pg.dataset.au==id+'/'+n)return;pg.dataset.au=id+'/'+n;var old=pg.querySelector('.au-row');if(old)old.remove();
    getOff(id).then(function(o){if(pg.dataset.au!=id+'/'+n)return;var L=BYP[n-o];if(!L)return;if(getComputedStyle(pg).position=='static')pg.style.position='relative';
      var row=document.createElement('div');row.className='au-row';L.forEach(function(t){var c=document.createElement('button');c.type='button';c.className='au-c';c.dataset.f=t.f;c.dataset.l=label(t);c.title='Послушать: '+t.s+', Ex. '+t.ex+', стр. '+t.p;c.onclick=function(e){e.stopPropagation();play(t)};row.appendChild(c)});pg.appendChild(row);paint()},function(){})})}
/* кнопка «🎧 Аудио» в читалке: список всех записей */
function bar(r){var b=r.querySelector('.rd-bar');if(!b||b.querySelector('.au-b'))return;var im=r.querySelector('.fp-page img'),m=im&&(/\/b\/([^\/]+)\//.exec(im.src||'')||(im.dataset.pp&&/^([^\/]+)\//.exec(im.dataset.pp)));if(!m||!IDS[m[1]])return;var id=m[1];
  var bt=document.createElement('button');bt.type='button';bt.className='au-b';bt.textContent='🎧 Аудио';bt.title='Аудиозаписи к учебнику';bt.onclick=function(e){e.stopPropagation();list(id)};
  var pgs=b.querySelector('.rd-pg');pgs?b.insertBefore(bt,pgs):b.appendChild(bt)}
function go(id,p){getOff(id).then(function(o){var c=rd()&&rd().querySelector('input.rd-page');if(c){c.value=p+o;c.dispatchEvent(new Event('change'))}},function(){})}
function list(id){var o=document.querySelector('.au-l');if(o){o.remove();return}var w=document.createElement('div');w.className='au-l';var h='<button class="x" type="button" title="Закрыть">×</button><b>🎧 Аудио к учебнику</b><div class="au-n">Нажмите запись: откроется страница и начнётся звук. На страницах учебника есть синие кнопки ▶.</div>',s=null;
  D.t.forEach(function(t,i){if(t.s!==s){s=t.s;h+='<h4>'+s+'</h4>'}h+='<button type="button" data-i="'+i+'">▶ '+(/^Song/.test(t.ex)?'Song, '+t.ex.slice(5)+' модуль':'Ex. '+t.ex)+' <small style="opacity:.6">стр. '+t.p+'</small></button>'});
  w.innerHTML=h;document.body.appendChild(w);w.querySelector('.x').onclick=function(){w.remove()};
  w.querySelectorAll('button[data-i]').forEach(function(x){x.onclick=function(){var t=D.t[+x.dataset.i];if(typeof t.p=='number')go(id,t.p);play(t);x.closest('.au-l').remove()}})}
document.addEventListener('click',function(e){var l=document.querySelector('.au-l');if(l&&!l.contains(e.target)&&!e.target.classList.contains('au-b'))l.remove()});
new MutationObserver(function(){tick();if(cur&&!rd()&&!A.paused)A.pause()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});tick();
})();
