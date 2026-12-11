/* ПолиГри: в читалке убираем тексты, оставшиеся от школьного сервиса («администратор класса»),
   и, если в PDF учебника есть закладки, показываем их как оглавление. Грузится из s.js на /5g и /8g. */
(function(){
if(window.__pgK)return;window.__pgK=1;
var PJ='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/',LP=null,OUT={};
var NO='В файле этого учебника нет оглавления. Нужную страницу можно открыть по номеру вверху читалки, а упражнение найти в поле «Упр. №».';
function lib(){return LP||(LP=window.pdfjsLib?Promise.resolve(window.pdfjsLib):new Promise(function(ok,no){var c=document.createElement('script');c.src=PJ+'pdf.min.js';c.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc=PJ+'pdf.worker.min.js';ok(pdfjsLib)};c.onerror=function(){LP=null;no('pdfjs')};document.head.appendChild(c)}))}
/* закладки PDF -> [{t,p,l}] */
function outline(id){if(OUT[id])return OUT[id];
  OUT[id]=lib().then(function(L){return L.getDocument({url:'/books/'+id+'.pdf',disableAutoFetch:true,disableStream:true,rangeChunkSize:262144}).promise}).then(function(d){return d.getOutline().then(function(o){var R=[];
    function walk(a,l){return (a||[]).reduce(function(pr,it){return pr.then(function(){var ds=it.dest;return (typeof ds=='string'?d.getDestination(ds):Promise.resolve(ds)).then(function(x){if(!x)return null;return typeof x[0]=='number'?x[0]:d.getPageIndex(x[0])}).then(function(i){if(i!=null)R.push({t:it.title,p:i+1,l:l})},function(){}).then(function(){if(l<2)return walk(it.items,l+1)})})},Promise.resolve())}
    return walk(o,0).then(function(){return R})})}).catch(function(e){console.warn('toc',id,e);return []});
  return OUT[id]}
function bookId(){var rd=document.querySelector('div.reader');if(!rd)return null;var im=rd.querySelector('.fp-page img');if(!im)return null;
  var m=/\/b\/([^\/]+)\//.exec(im.getAttribute('src')||'')||/^([^\/]+)\//.exec(im.dataset.pp||'');return m?m[1]:null}
function goPage(n){var i=document.querySelector('div.reader input.rd-page');if(!i)return;i.value=n;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}
function fix(){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,hits=[];
  while(n=w.nextNode())if(/администратор\S*\s+класса|оглавление ещё не добавлено/i.test(n.nodeValue))hits.push(n);
  hits.forEach(function(t){var el=t.parentNode;if(!el||el.dataset.pgk)return;
    if(/оглавление ещё не добавлено/i.test(t.nodeValue)){el.dataset.pgk=1;t.nodeValue='Ищу оглавление…';
      var box=el.parentNode,id=bookId();
      [].slice.call(box.children).forEach(function(s){if(s!==el&&/администратор/i.test(s.textContent))s.remove()});
      if(!id||!/^[0-9a-f]{16}$/.test(id)){t.nodeValue=NO;return}
      outline(id).then(function(R){if(!R.length){t.nodeValue=NO;return}
        el.remove();var ul=document.createElement('div');ul.className='pg-toc';
        R.forEach(function(r){var b=document.createElement('button');b.type='button';
          b.style.cssText='display:flex;width:100%;gap:8px;justify-content:space-between;text-align:left;background:none;border:0;border-bottom:1px solid #eee;padding:8px 4px 8px '+(4+r.l*18)+'px;font:inherit;cursor:pointer;color:inherit';
          b.innerHTML='<span></span><span style="opacity:.6;white-space:nowrap"></span>';b.firstChild.textContent=r.t;b.lastChild.textContent=r.p;
          b.onclick=function(){goPage(r.p);var c=box.closest('[class*=toc],[class*=modal],[class*=sheet],[class*=drawer]');var x=c&&c.querySelector('[class*=close],button[aria-label]');if(x)x.click()};ul.appendChild(b)});
        box.appendChild(ul)})}
    else{var s=t.nodeValue.replace(/Его\s+добавляет\s+администратор\s+класса\.?/i,'').replace(/администратор\S*\s+класса/ig,'мама');
      if(!s.trim()){el.dataset.pgk=1;el.style.display='none'}t.nodeValue=s}})}
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true,characterData:true});fix();
})();
