/* ПолиГри: поиск упражнения по номеру в учебниках (для всех). Указатель «номер -> страница» лежит в сервисе trenazhery (/idx/<книга>),
   его собирают браузеры родителей распознаванием страниц (см. r.js). */
(function(){
var BASE='https://trenazhery-production.up.railway.app';
/* читалка: свои тексты вместо школьных и оглавление из закладок PDF */
(function(){var k=document.createElement('script');k.src=BASE+'/otvety/k.js?v=1';document.head.appendChild(k)})();
/* аудио к учебнику английского (только /5g) */
if(location.pathname==='/5g'){var au=document.createElement('script');au.src=BASE+'/audio/a.js?v=1';document.head.appendChild(au)}
try{var R0=document.getElementById('data'),r0='';try{r0=JSON.parse(R0.textContent).role||''}catch(e){}(new Image).src=BASE+'/otvety/ping/'+(r0||'none')+location.pathname.replace(/\//g,'_')}catch(e){}
var el=document.getElementById('data'),T;try{T=JSON.parse(el.textContent)}catch(e){return}
var BOOKS=(T.books||[]).filter(function(b){return b.status=='ready'&&b.pages>0});if(!BOOKS.length)return;
var IX={},ip=null;
/* оставляем только номера, которые идут по возрастанию через всю книгу (так отсеиваются «1.», «2.» внутри текста) */
function build(J){var C=[];Object.keys(J.p||{}).forEach(function(pg){(J.p[pg]||[]).forEach(function(e){C.push({n:e[0],p:+pg,x:e[1],y:e[2]})})});
  C.sort(function(a,b){return a.p-b.p||a.y-b.y||a.x-b.x});
  var n=C.length,len=[],prev=[],best=-1;for(var i=0;i<n;i++){len[i]=1;prev[i]=-1;for(var j=Math.max(0,i-400);j<i;j++)if(C[j].n<C[i].n&&C[i].n-C[j].n<=20*(C[i].p-C[j].p+1)&&len[j]+1>len[i]){len[i]=len[j]+1;prev[i]=j}if(best<0||len[i]>len[best])best=i}
  var M={};for(var k=best;k>=0;k=prev[k])M[C[k].n]=C[k];return{m:M,pages:Object.keys(J.p||{}).length}}
function load(){return ip||(ip=Promise.all(BOOKS.map(function(b){return fetch(BASE+'/idx/'+b.id,{cache:'no-cache'}).then(function(r){return r.json()}).catch(function(){return{}}).then(function(J){IX[b.id]=build(J)})})))}
var css=document.createElement('style');css.textContent=
'.ex-s{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 12px}.ex-s input{width:150px;font:inherit;padding:8px 10px;border-radius:12px;border:1px solid #8886;background:transparent;color:inherit}'+
'.ex-r{display:flex;flex-wrap:wrap;gap:6px;width:100%}.ex-r button{font:inherit;font-size:14px;padding:6px 10px;border-radius:10px;border:1px solid #8885;background:transparent;color:inherit;cursor:pointer}.ex-r small{opacity:.65}'+
'.ex-rd{width:74px;font:inherit;padding:4px 6px;border-radius:9px;border:1px solid #8886;background:transparent;color:inherit}'+
'.ex-hl{position:absolute;z-index:4;left:0;right:0;height:9%;background:#facc1540;border-left:5px solid #facc15;pointer-events:none;animation:exhl 3s forwards}@keyframes exhl{0%,70%{opacity:1}100%{opacity:0}}';
document.head.appendChild(css);
function E(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function hits(n){var R=[];BOOKS.forEach(function(b){var x=IX[b.id]&&IX[b.id].m[n];if(x)R.push({b:b,x:x})});return R}
var want=null;/* куда подсветить после открытия */
function openAt(b,x,n){want={id:String(b.id),p:x.p,y:x.y};try{localStorage.setItem('book-page-'+b.id,x.p)}catch(e){}
  var rd=document.querySelector('div.reader');if(rd){var im=rd.querySelector('.fp-page img'),bp=im&&/\/b\/([^\/]+)\//.exec(im.src);if(bp&&bp[1]==String(b.id)){var c=rd.querySelector('input.rd-page');if(c){c.value=x.p;c.dispatchEvent(new Event('change'))}return}rd.querySelector('.rd-bar button').click()}
  var btn=document.querySelector('button.book[data-id="'+b.id+'"]');if(btn)btn.click()}
function glow(){if(!want)return;var rd=document.querySelector('div.reader');if(!rd)return;rd.querySelectorAll('.fp-half .fp-page img').forEach(function(im){var m=/\/b\/([^\/]+)\/(\d+)\.jpg/.exec(im.src);if(!m||m[1]!=want.id||+m[2]!=want.p)return;var pg=im.parentNode;if(getComputedStyle(pg).position=='static')pg.style.position='relative';var h=document.createElement('div');h.className='ex-hl';h.style.top=Math.max(0,want.y*100-1.5)+'%';pg.appendChild(h);want=null;setTimeout(function(){h.remove()},3200)})}
/* поиск во вкладке «Учебники» */
function card(){var c=[].filter.call(document.querySelectorAll('section.card'),function(c){var h=c.querySelector('h3');return h&&/Учебники/.test(h.textContent)})[0];if(!c||c.querySelector('.ex-s'))return;
  var d=document.createElement('div');d.className='ex-s';d.innerHTML='<input type="number" inputmode="numeric" placeholder="№ упражнения" aria-label="Найти упражнение по номеру"><div class="ex-r"></div>';
  var h=c.querySelector('h3');h.after(d);var inp=d.querySelector('input'),out=d.querySelector('.ex-r');
  function go(){var n=+inp.value;out.innerHTML='';if(!n)return;out.innerHTML='<small>Ищу…</small>';load().then(function(){var R=hits(n);
    if(!R.length){var part=BOOKS.some(function(b){return IX[b.id]&&IX[b.id].pages<b.pages});out.innerHTML='<small>Упражнение № '+n+' не нашлось'+(part?'. Указатель ещё собирается, попробуйте позже.':'.')+'</small>';return}
    if(R.length==1){openAt(R[0].b,R[0].x,n);out.innerHTML='';return}
    out.innerHTML=R.map(function(r,i){return'<button type="button" data-i="'+i+'">'+E(r.b.title)+' <small>стр. '+r.x.p+'</small></button>'}).join('');
    out.querySelectorAll('button').forEach(function(bt){bt.onclick=function(){var r=R[+bt.dataset.i];openAt(r.b,r.x,n)}})})}
  inp.onkeydown=function(e){if(e.key=='Enter')go()};inp.onchange=go;load()}
/* поле «Упр. №» в самой читалке */
function bar(){document.querySelectorAll('div.reader').forEach(function(rd){var b=rd.querySelector('.rd-bar');if(!b||b.querySelector('.ex-rd'))return;var im=rd.querySelector('.fp-page img'),m=im&&/\/b\/([^\/]+)\//.exec(im.src);if(!m)return;var id=m[1];
  var i=document.createElement('input');i.className='ex-rd';i.type='number';i.inputMode='numeric';i.placeholder='Упр. №';i.title='Открыть страницу упражнения';
  function go(){var n=+i.value;if(!n)return;load().then(function(){var x=IX[id]&&IX[id].m[n];if(!x){i.value='';i.placeholder='нет '+n;setTimeout(function(){i.placeholder='Упр. №'},2500);return}var bk=BOOKS.filter(function(z){return String(z.id)==id})[0];openAt(bk,x,n);i.value='';i.blur()})}
  i.onkeydown=function(e){e.stopPropagation();if(e.key=='Enter')go()};i.onchange=go;
  var pgs=b.querySelector('.rd-pg');pgs?b.insertBefore(i,pgs):b.appendChild(i);load()})}
new MutationObserver(function(){card();bar();glow()}).observe(document.body,{childList:true,subtree:true});card();bar();
})();
