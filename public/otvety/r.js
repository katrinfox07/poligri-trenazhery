/* ПолиГри: ответы к учебнику русского языка 5 класс (Ладыженская) в читалке.
   Грузится из EXT_F только для мамы и папы. Данные: /otvety-data/ru5-<ключ> (номера нашего учебника). */
(function(){
var BASE='https://trenazhery-production.up.railway.app',DATA=BASE+'/otvety-data/ru5-1a74e7e76afe226e';
var KX='https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/';
var D=null,dp=null,kp=null;
function data(){return dp||(dp=fetch(DATA,{cache:'no-cache'}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(j){D=j;return j}))}
function katex(){return kp||(kp=new Promise(function(ok){var l=document.createElement('link');l.rel='stylesheet';l.href=KX+'katex.min.css';document.head.appendChild(l);var s=document.createElement('script');s.src=KX+'katex.min.js';s.onload=ok;s.onerror=ok;document.head.appendChild(s)}))}
var css=document.createElement('style');css.textContent=
'.ot-btn{white-space:nowrap}.ot-p{position:absolute;top:56px;right:8px;bottom:8px;width:min(560px,calc(100% - 16px));z-index:30;background:var(--card,#fff);color:inherit;border-radius:16px;box-shadow:0 12px 40px -10px #0006;display:flex;flex-direction:column;overflow:hidden;font-size:15px}'+
'.ot-h{display:flex;gap:6px;align-items:center;padding:10px 12px;border-bottom:1px solid #8883;flex-wrap:wrap}.ot-h b{margin-right:auto}'+
'.ot-h input{width:84px;font:inherit;padding:6px 8px;border-radius:10px;border:1px solid #8886;background:transparent;color:inherit}'+
'.ot-h button{font:inherit;padding:6px 10px;border-radius:10px;border:1px solid #8885;background:transparent;color:inherit;cursor:pointer}'+
'.ot-b{overflow:auto;padding:12px 14px 18px;line-height:1.5}.ot-c{opacity:.75;font-size:14px;white-space:pre-line;margin:0 0 10px}'+
'.ot-a{background:#dcfce9;color:#0f2a1c;border-radius:14px;padding:12px 14px;margin:8px 0}.ot-a p{margin:.35em 0}.ot-a .katex{font-size:1.05em}'+
'.ot-l{display:inline-block;font-size:12px;font-weight:700;background:#bff3d3;color:#14532d;border-radius:8px;padding:1px 8px}.ot-s{font-weight:700;margin-top:10px}'+
'.ot-n{font-size:13px;opacity:.6;margin-top:12px}.ot-a table{border-collapse:collapse}.ot-a td{border:1px solid #0002;padding:2px 6px}'+
'.ot-a vim-cell-container{display:block}.ot-a vim-cell-text{display:inline}';
document.head.appendChild(css);
function E(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function tex(root){var L=[].slice.call(root.querySelectorAll('vim-math:not([data-k])'));L.forEach(function(m){m.setAttribute('data-k',m.textContent)});katex().then(function(){if(!window.katex)return;L.forEach(function(m){if(!m.isConnected)return;var t=m.getAttribute('data-k').replace(/\\guillemotright/g,'»').replace(/\\guillemotleft/g,'«').replace(/\\textemdash/g,'—');try{window.katex.render(t,m,{throwOnError:false,strict:false})}catch(e){}})})}
function panel(rd,at){
  var old=rd.querySelector('.ot-p');if(old){if(at){old.remove()}else{old.remove();return}}
  var p=document.createElement('div');p.className='ot-p';
  p.innerHTML='<div class="ot-h"><b>🔑 Ответы</b><button type="button" data-d="-1" aria-label="Предыдущее">‹</button><input type="number" inputmode="numeric" placeholder="№" aria-label="Номер упражнения"><button type="button" data-d="1" aria-label="Следующее">›</button><button type="button" data-x aria-label="Закрыть">✕</button></div><div class="ot-b"><p class="muted">Загружаю…</p></div>';
  rd.appendChild(p);
  var inp=p.querySelector('input'),body=p.querySelector('.ot-b');
  function show(n){n=+n;if(!n)return;inp.value=n;try{localStorage.setItem('ot-ru5',n)}catch(e){}
    var x=D[n];if(!x){body.innerHTML='<p>Упражнения № '+n+' нет в ответах. Ответы есть для № '+D._min+'–'+D._max+'.</p>';return}
    var h=x.c?'<p class="ot-c">'+E(x.c)+'</p>':'';
    if(!x.a||!x.a.length)h+='<p>Для этого упражнения готового ответа нет (оно новое или творческое).</p>';
    else x.a.forEach(function(s){if(s.n&&s.n!='Без подзадания')h+='<p class="ot-s">'+E(s.n)+'</p>';h+='<span class="ot-l">Ответ</span><div class="ot-a">'+s.h+'</div>'});
    body.innerHTML=h;body.scrollTop=0;tex(body)}
  p.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-x')){p.remove();return}if(b.dataset.d){var n=(+inp.value||D._min)+(+b.dataset.d);while(D&&n>=D._min&&n<=D._max&&!D[n])n+=+b.dataset.d;show(n)}};
  inp.onkeydown=function(e){if(e.key=='Enter')show(inp.value)};inp.onchange=function(){show(inp.value)};
  data().then(function(){var n=at||0;if(!n)try{n=+localStorage.getItem('ot-ru5')}catch(e){}show(n||D._min);if(!at)inp.focus()}).catch(function(){body.innerHTML='<p>Не получилось загрузить ответы.</p>'});
}
function isRu(rd,t){return /рус/i.test(t.textContent)||!!rd.querySelector('img[src*="/b/15/"],img[src*="/b/16/"]')}
function hook(){document.querySelectorAll('div.reader').forEach(function(rd){var bar=rd.querySelector('.rd-bar'),t=rd.querySelector('.rd-title');if(!bar||bar.querySelector('.ot-btn')||!t||!isRu(rd,t))return;
  if(getComputedStyle(rd).position=='static')rd.style.position='relative';
  var b=document.createElement('button');b.type='button';b.className='btn small ot-btn';b.textContent='🔑 Ответы';b.onclick=function(){panel(rd)};
  var z=bar.querySelector('.rd-zoom');z?bar.insertBefore(b,z):bar.appendChild(b);data()})}

/* кнопки у каждого упражнения: номера упражнений на странице находит распознавание текста (tesseract.js) в браузере, результат кэшируется */
var TS=BASE+'/otvety/tess/tesseract.min.js',wp=null,Q=Promise.resolve(),busy={};
css.textContent+='.ot-x{position:absolute;z-index:5;transform:translate(-4px,-105%);font:700 12px system-ui,sans-serif;padding:2px 7px;border-radius:9px;border:0;background:#16a34a;color:#fff;cursor:pointer;box-shadow:0 2px 6px #0004;white-space:nowrap}.ot-x.no{background:#9ca3af}.ot-w{position:absolute;right:6px;top:6px;z-index:5;font:12px system-ui;background:#fff9;border-radius:8px;padding:1px 6px;color:#333}';
function worker(){return wp||(wp=new Promise(function(ok,no){var s=document.createElement('script');s.src=TS;s.onload=ok;s.onerror=no;document.head.appendChild(s)}).then(function(){return Tesseract.createWorker('eng',1,{workerBlobURL:true,workerPath:BASE+'/otvety/tess/worker.min.js',corePath:BASE+'/otvety/tess/',langPath:BASE+'/otvety/tess/'})}))}
function key(src){return 'ot-ocr2:'+src.replace(/^https?:\/\/[^\/]+/,'').replace(/\?.*$/,'')}
function bookOf(src){var m=/\/b\/([^\/]+)\/(\d+)\.jpg/.exec(src||'');return m?{b:m[1],p:+m[2]}:null}
/* все номера вида «353.» в начале строки: [[номер, x, y]] в долях страницы; результат уходит в общий указатель упражнений */
function ocr(src,N){var k='ot-ocr3:'+src.replace(/^https?:\/\/[^\/]+/,'').replace(/\?.*$/,'');try{var c=localStorage.getItem(k);if(c)return Promise.resolve(JSON.parse(c))}catch(e){}
  if(busy[k])return busy[k];
  return busy[k]=(Q=Q.then(function(){return worker()}).then(function(w){return new Promise(function(ok,no){var im=new Image();im.onload=function(){ok(im)};im.onerror=no;im.src=src}).then(function(im){return w.recognize(im).then(function(r){return[r,im]})})}).then(function(x){
    var r=x[0],W=x[1].naturalWidth||1,H=x[1].naturalHeight||1,out=[];
    (r.data.lines||[]).forEach(function(l){var w=(l.words||[])[0];if(!w)return;var m=/^(\d{1,4})[.,]$/.exec((w.text||'').trim());if(!m)return;if(w.bbox.y0>H*0.95)return;out.push([+m[1],w.bbox.x0/W,w.bbox.y0/H])});
    try{localStorage.setItem(k,JSON.stringify(out))}catch(e){}
    var bp=bookOf(src);if(bp)try{fetch(BASE+'/api/idx?b='+bp.b+'&p='+bp.p+(N?'&n='+N:''),{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(out)})}catch(e){}
    return out}));}
function find(img){return ocr(img.src).then(function(L){var seen={};return L.filter(function(e){var n=e[0];if(!D||n<D._min||n>D._max||!D[n]||seen[n])return false;return seen[n]=1}).map(function(e){return{n:e[0],x:e[1],y:e[2]}})})}
/* фоновый сбор указателя: пока мама или папа на странице класса, распознаём ещё не разобранные страницы учебников */
var SKIP=/литерат|истор|географ|биолог|англ|english|spotlight|окружающ|музык|изо|технолог/i;
function indexer(){var el=document.getElementById('data');if(!el)return;var t;try{t=JSON.parse(el.textContent)}catch(e){return}
  var B=(t.books||[]).filter(function(b){return b.status=='ready'&&b.pages>0&&!SKIP.test(b.title||'')});if(!B.length)return;
  Promise.all(B.map(function(b){return fetch(BASE+'/idx/'+b.id,{cache:'no-cache'}).then(function(r){return r.json()}).catch(function(){return{}})})).then(function(J){
    var todo=[];B.forEach(function(b,i){var have=(J[i]&&J[i].p)||{};for(var n=1;n<=b.pages;n++)if(!have[n])todo.push([b,n])});
    var total=todo.length;if(!total)return;var done=0;
    var chip=document.createElement('div');chip.style.cssText='position:fixed;left:10px;bottom:10px;z-index:9999;font:12px system-ui,sans-serif;background:#16a34a;color:#fff;border-radius:10px;padding:4px 10px;box-shadow:0 2px 8px #0003;opacity:.9';document.body.appendChild(chip);
    function show(){chip.textContent=todo.length?'Собираю указатель упражнений: '+done+' из '+total+' стр. Не закрывайте страницу':'Указатель упражнений готов ✓';if(!todo.length)setTimeout(function(){chip.remove()},5000)}show();
    function step(){if(!todo.length){show();return}var x=todo.shift();ocr('/b/'+x[0].id+'/'+x[1]+'.jpg',x[0].pages).then(function(){done++},function(){done++}).then(function(){show();setTimeout(step,300)})}
    setTimeout(step,4000)})}
indexer();
function mark(pg){var img=pg.querySelector('img');if(!img||!img.src||pg.dataset.ot==img.src)return;pg.dataset.ot=img.src;
  if(getComputedStyle(pg).position=='static')pg.style.position='relative';
  pg.querySelectorAll('.ot-x,.ot-w').forEach(function(x){x.remove()});
  var go=function(){data().then(function(){var w=document.createElement('span');w.className='ot-w';w.textContent='ищу упражнения…';pg.appendChild(w);
    return find(img).then(function(L){w.remove();if(pg.dataset.ot!=img.src)return;L.forEach(function(o){var b=document.createElement('button');b.type='button';var x=D[o.n],has=x&&x.a&&x.a.length;b.className='ot-x'+(has?'':' no');b.textContent=has?'Ответ '+o.n:o.n+': нет';b.title=has?'Показать ответ к упражнению '+o.n:'К этому упражнению готового ответа нет';b.style.left=(o.x*100)+'%';b.style.top=(o.y*100)+'%';
      b.onclick=function(e){e.stopPropagation();e.preventDefault();var rd=pg.closest('div.reader');if(rd)panel(rd,o.n)};b.onpointerdown=function(e){e.stopPropagation()};pg.appendChild(b)})},function(e){w.textContent='';console.error('ответы ocr',e);try{navigator.sendBeacon(BASE+'/api/progress?u=diag&k=ocrerr',new Blob([JSON.stringify({t:Date.now(),e:String(e&&e.message||e).slice(0,500)})],{type:'text/plain'}))}catch(x){}})})};
  img.complete&&img.naturalWidth?go():img.addEventListener('load',go,{once:true})}
function pages(){document.querySelectorAll('div.reader').forEach(function(rd){var t=rd.querySelector('.rd-title');if(!t||!isRu(rd,t))return;rd.querySelectorAll('.fp-half .fp-page').forEach(mark)})}

/* ответы к английскому 5 класса (только /5g) */
if(location.pathname==='/5g'){var en=document.createElement('script');en.src=BASE+'/otvety/e.js?v=12';document.head.appendChild(en)}

new MutationObserver(function(){hook();pages()}).observe(document.body,{childList:true,subtree:true});hook();pages();
})();
