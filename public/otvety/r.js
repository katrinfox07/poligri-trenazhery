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
function panel(rd){
  var old=rd.querySelector('.ot-p');if(old){old.remove();return}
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
  data().then(function(){var n=0;try{n=+localStorage.getItem('ot-ru5')}catch(e){}show(n||D._min);inp.focus()}).catch(function(){body.innerHTML='<p>Не получилось загрузить ответы.</p>'});
}
function hook(){document.querySelectorAll('div.reader').forEach(function(rd){var bar=rd.querySelector('.rd-bar'),t=rd.querySelector('.rd-title');if(!bar||bar.querySelector('.ot-btn')||!t||!/русск/i.test(t.textContent))return;
  if(getComputedStyle(rd).position=='static')rd.style.position='relative';
  var b=document.createElement('button');b.type='button';b.className='btn small ot-btn';b.textContent='🔑 Ответы';b.onclick=function(){panel(rd)};
  var z=bar.querySelector('.rd-zoom');z?bar.insertBefore(b,z):bar.appendChild(b);data()})}
new MutationObserver(hook).observe(document.body,{childList:true});hook();
})();
