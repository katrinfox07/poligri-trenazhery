/* ПолиГри: ответы к учебнику английского 5 класса (Spotlight 5) в читалке на /5g – только мама и папа (грузится из r.js).
   Данные собирает сервер trenazhery (gdz.js) в /otvety-data/en5-465124e8aaa5f78e: { печатная стр.: { номер: {q,a,g,s} } }.
   Контрольные задания (Ваулина, 2023): /otvety-data/kr5-8d36830598900fdb { стр.: { «D (21-30)»: {h: HTML решения с gdz.top} } }.
   Рабочая тетрадь (2023): /otvety-data/rt5-32abee797118c0e9 – так же, «Решение 1» с gdz.top.
   Сдвиг «стр. PDF − печатная» в /api/aoff: для учебника его считает audio/a.js, для контрольных – этот файл (calib). */
(function(){
if(location.pathname!=='/5g'||window.__pgEn)return;window.__pgEn=1;
var BASE='https://trenazhery-production.up.railway.app',SRC={en5:BASE+'/otvety-data/en5-465124e8aaa5f78e',rt5:BASE+'/otvety-data/rt5-32abee797118c0e9',kr5:BASE+'/otvety-data/kr5-8d36830598900fdb'};
var el=document.getElementById('data'),T;try{T=JSON.parse(el.textContent)}catch(e){return}
function kind(t){t=t||'';if(/контрол|test ?booklet/i.test(t)&&!/рус|матем|истор|литер|биол|геогр|алгебр|геом/i.test(t))return'kr5';if(/англ|english|spotlight/i.test(t))return/тетрад|workbook/i.test(t)?'rt5':'en5';return null}
/* книги из #data (копии Kassa) + загруженные PDF (их нет в #data: узнаём по заголовку открытой читалки) */
var IDS={};(T.books||[]).forEach(function(b){var k=kind(b.title);if(k)IDS[String(b.id)]={b:b,s:k,pages:b.pages}});
function learn(r){var t=r.querySelector('.rd-title'),k=t&&kind(t.textContent);if(!k)return;r.querySelectorAll('.fp-page img').forEach(function(im){var m=/\/b\/([^\/]+)\/(\d+)\.jpg/.exec(im.src||'')||(im.dataset.pp&&/^([^\/]+)\/(\d+)$/.exec(im.dataset.pp));if(m&&!IDS[m[1]])IDS[m[1]]={s:k}})}
var DS={},dps={},OFF={},offp={},GUESS={},CAL={};
function ofs(id){return OFF[id]!=null?OFF[id]:0}
function data(st){return dps[st]||(dps[st]=fetch(SRC[st],{cache:'no-cache'}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(j){DS[st]=j;return j}).catch(function(e){delete dps[st];throw e}))}
function off(id){if(OFF[id]!=null)return Promise.resolve(OFF[id]);if(IDS[id].s!=='en5')return offp[id]||(offp[id]=fetch(BASE+'/api/aoff?b='+id,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(typeof j.off=='number'){OFF[id]=j.off;return j.off}throw 0}).catch(function(){GUESS[id]=1;return 0}));return offp[id]||(offp[id]=new Promise(function(ok,no){var k=0;(function tr(){fetch(BASE+'/api/aoff?b='+id,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(typeof j.off=='number'){OFF[id]=j.off;ok(j.off)}else throw 0}).catch(function(){if(++k>20){delete offp[id];no()}else setTimeout(tr,5000)})})()}))}
var css=document.createElement('style');css.textContent=
'.en-p{position:absolute;top:56px;right:8px;bottom:8px;width:min(560px,calc(100% - 16px));z-index:30;background:var(--card,#fff);color:inherit;border-radius:16px;box-shadow:0 12px 40px -10px #0006;display:flex;flex-direction:column;overflow:hidden;font-size:15px}'+
'.en-h{display:flex;gap:6px;align-items:center;padding:10px 12px;border-bottom:1px solid #8883}.en-h b{margin-right:auto}'+
'.en-h button{font:inherit;padding:6px 10px;border-radius:10px;border:1px solid #8885;background:transparent;color:inherit;cursor:pointer}'+
'.en-b{overflow:auto;padding:6px 14px 18px;line-height:1.45}.en-pg{font-size:13px;font-weight:700;opacity:.55;margin:14px 0 2px;text-transform:uppercase;letter-spacing:.04em}'+
'.en-t{border-top:1px solid #8882;padding:12px 0}.en-n{color:#9b59b6;font-size:19px;font-weight:600}.en-q{margin:4px 0 8px}'+
'.en-a{background:#dbeefa;color:#14324a;border-radius:14px;padding:10px 14px}.en-a .r{color:#0ea5e9;font-size:12px;font-weight:700;letter-spacing:.06em;margin-bottom:4px}.en-a p{margin:.25em 0}.en-a.g .l{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}'+
'.en-k{position:absolute;z-index:6;right:6px;bottom:6px;font:600 13px/1 system-ui,sans-serif;padding:7px 11px;border-radius:999px;border:0;cursor:pointer;color:#fff;background:#9b59b6e6;box-shadow:0 1px 4px #0005}'+
'.en-q1{position:absolute;z-index:6;transform:translate(0,calc(-100% - 3px));font:700 12px/1 system-ui,sans-serif;padding:4px 7px;border-radius:999px;border:0;cursor:pointer;color:#fff;background:#9b59b6e6;box-shadow:0 1px 4px #0005;white-space:nowrap}'+
'.en-kr{line-height:1.5}.en-kr p{margin:.2em 0 .6em}.en-kr table{border-collapse:collapse;margin:6px 0}.en-kr td,.en-kr th{border:1px solid #8884;padding:3px 7px}'+
'.en-s .r{opacity:.6;font-size:12px;font-weight:700;letter-spacing:.06em;margin:10px 0 2px}.en-s p{margin:.3em 0}.en-t.hl{background:#fef9c3;margin:0 -14px;padding:12px 14px}';
document.head.appendChild(css);
function E(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function rd(){return document.querySelector('div.reader')}
function shown(r){var L=[];r.querySelectorAll('.fp-page img').forEach(function(im){var m=/\/b\/([^\/]+)\/(\d+)\.jpg/.exec(im.src||'')||(im.dataset.pp&&/^([^\/]+)\/(\d+)$/.exec(im.dataset.pp));if(m&&IDS[m[1]])L.push({id:m[1],n:+m[2],im:im})});return L}
function task(n,x,p){var h='<div class="en-t" data-p="'+p+'" data-n="'+E(n)+'"><div class="en-n">'+(/^\d|^[A-ZА-Я] \(/.test(n)?'№ ':'')+E(n)+'</div>';if(x.h)return h+'<div class="en-kr">'+x.h+'</div></div>';h+=(x.q?'<div class="en-q">'+E(x.q)+'</div>':'');
  h+='<div class="en-a'+(x.g?' g':'')+'"><div class="r">ОТВЕТ</div><div class="l">'+x.a.map(function(s){return'<p>'+E(s).replace(/\n/g,'<br>')+'</p>'}).join('')+'</div></div>';
  if(x.s&&x.s.length)h+='<div class="en-s"><div class="r">ПОЧЕМУ ТАК</div>'+x.s.map(function(s){return'<p>'+E(s).replace(/\n/g,'<br>')+'</p>'}).join('')+'</div>';
  return h+'</div>'}
/* где на странице стоят номера заданий (цветные квадратики, как у аудио в audio/a.js): распознаём один раз, храним на сервере /api/apos?b=<книга>-en1 */
var TS=BASE+'/otvety/tess/tesseract.min.js',wp=null;
function worker(){return wp||(wp=new Promise(function(ok,no){var s=document.createElement('script');s.src=TS;s.onload=ok;s.onerror=no;document.head.appendChild(s)}).then(function(){return Tesseract.createWorker('eng',1,{workerBlobURL:true,workerPath:BASE+'/otvety/tess/worker.min.js',corePath:BASE+'/otvety/tess/',langPath:BASE+'/otvety/tess/'})}))}
var wq=Promise.resolve();/* распознавания по очереди, у каждого свои настройки */
function rec(src,par){var p=wq.then(function(){return worker()}).then(function(w){return w.setParameters(par).then(function(){return w.recognize(src)})});wq=p.catch(function(){});return p}
function img(id,n){return new Promise(function(ok,no){var im=new Image();im.crossOrigin='anonymous';im.onload=function(){ok(im)};im.onerror=no;im.src='/b/'+id+'/'+n+'.jpg'})}
function boxes(im){var W=im.naturalWidth,H=im.naturalHeight,s=Math.min(1,700/W),w=Math.round(W*s),h=Math.round(H*s),c=document.createElement('canvas');c.width=w;c.height=h;var y=c.getContext('2d');y.drawImage(im,0,0,w,h);var a=y.getImageData(0,0,w,h).data,M=new Uint8Array(w*h),i;
  for(i=0;i<w*h;i++){var r=a[i*4],g=a[i*4+1],bl=a[i*4+2],mx=Math.max(r,g,bl),mn=Math.min(r,g,bl);M[i]=(mx-mn>60&&mx>100)?1:0}
  var seen=new Uint8Array(w*h),R=[],st=[];
  for(i=0;i<w*h;i++){if(!M[i]||seen[i])continue;var x0=w,x1=0,y0=h,y1=0,n=0;st.push(i);seen[i]=1;
    while(st.length){var j=st.pop(),px=j%w,py=(j/w)|0;n++;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;
      if(px>0&&!seen[j-1]&&M[j-1]){seen[j-1]=1;st.push(j-1)}if(px<w-1&&!seen[j+1]&&M[j+1]){seen[j+1]=1;st.push(j+1)}if(j>=w&&!seen[j-w]&&M[j-w]){seen[j-w]=1;st.push(j-w)}if(j+w<w*h&&!seen[j+w]&&M[j+w]){seen[j+w]=1;st.push(j+w)}}
    var bw=x1-x0+1,bh=y1-y0+1,f=n/(bw*bh);if(bw>=w*.018&&bw<=w*.05&&bh/bw>.75&&bh/bw<1.35&&f>.5&&f<.97)R.push({x0:x0/s,y0:y0/s,x1:(x1+1)/s,y1:(y1+1)/s,f:f})}
  return R}
function digit(im,b){var pw=Math.round(b.x1-b.x0),ph=Math.round(b.y1-b.y0),sc=Math.max(1,60/ph),cw=Math.round(pw*sc),ch=Math.round(ph*sc),c=document.createElement('canvas');c.width=cw+40;c.height=ch+40;var y=c.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,c.width,c.height);y.drawImage(im,b.x0,b.y0,pw,ph,20,20,cw,ch);
  var d=y.getImageData(20,20,cw,ch),a=d.data;for(var i=0;i<a.length;i+=4){var mx=Math.max(a[i],a[i+1],a[i+2]),mn=Math.min(a[i],a[i+1],a[i+2]),v=(mx-mn>60)?255:(mx>170?0:255);a[i]=a[i+1]=a[i+2]=v}y.putImageData(d,20,20);
  return rec(c,{tessedit_char_whitelist:'0123456789',tessedit_pageseg_mode:'10'}).then(function(r){var t=(r.data.text||'').trim();return/^\d{1,2}$/.test(t)?+t:null})}

/* отсеиваем украшения (цветные цифры на картинках): у номера задания квадратик залит одним цветом, внутри белая цифра, а справа сразу идёт чёрный текст задания */
function plaus(im,B){var W=im.naturalWidth,H=im.naturalHeight,s=Math.min(1,700/W),w=Math.round(W*s),h=Math.round(H*s),c=document.createElement('canvas');c.width=w;c.height=h;var y=c.getContext('2d');y.drawImage(im,0,0,w,h);var a=y.getImageData(0,0,w,h).data;
  function px(x,yy){var i=(yy*w+x)*4;return[a[i],a[i+1],a[i+2]]}
  return B.filter(function(b){var x0=Math.round(b.x0*s),x1=Math.round(b.x1*s),y0=Math.round(b.y0*s),y1=Math.round(b.y1*s),bw=x1-x0,n=0,wh=0,hs=[];
    for(var yy=y0;yy<y1;yy++)for(var x=x0;x<x1;x++){var p=px(x,yy),mx=Math.max(p[0],p[1],p[2]),mn=Math.min(p[0],p[1],p[2]);n++;if(mn>200)wh++;else if(mx-mn>60)hs.push(p)}
    if(!n||hs.length<n*.45)return false;var wf=wh/n;if(wf<.04||wf>.45)return false;
    /* один цвет: разброс каналов маленький */
    var m=[0,0,0];hs.forEach(function(p){m[0]+=p[0];m[1]+=p[1];m[2]+=p[2]});m=m.map(function(v){return v/hs.length});var d=0;hs.forEach(function(p){d+=Math.abs(p[0]-m[0])+Math.abs(p[1]-m[1])+Math.abs(p[2]-m[2])});if(d/hs.length>70)return false;
    /* справа чёрный текст */
    var dk=0,t=0;for(yy=y0;yy<y1;yy++)for(x=x1+Math.round(bw*.2);x<Math.min(w,x1+bw*6);x++){var q=px(x,yy);t++;if(Math.max(q[0],q[1],q[2])<110)dk++}
    return t>0&&dk/t>.03})}
/* сдвиг страниц для контрольных: печатные номера внизу страниц (как в audio/a.js) */
/* Страницы PDF-книг рисует по одной EXT_E; лишние страницы не заказываем: номер страницы читаем с уже открытых в читалке. */
function printedIm(im,n){var W=im.naturalWidth,H=im.naturalHeight,h=Math.round(H*.07),c=document.createElement('canvas');c.width=W;c.height=h;c.getContext('2d').drawImage(im,0,H-h,W,h,0,0,W,h);
  return rec(c,{tessedit_char_whitelist:'0123456789',tessedit_pageseg_mode:'3'}).then(function(r){return(r.data.words||[]).map(function(x){return x.text}).filter(function(s){return/^\d{1,3}$/.test(s)}).map(Number).filter(function(v){return v>=1&&v<=n+20})})}
var VOTES={};
function calib(id){var r=rd(),L=r?shown(r).filter(function(x){return x.id===id&&x.im.complete&&x.im.naturalWidth>0&&!VOTES[id+'/'+x.n]}):[];
  if(!L.length)return Promise.reject('wait');
  return L.reduce(function(p,x){return p.then(function(){return printedIm(x.im,x.n).then(function(V){var v=VOTES[id]=VOTES[id]||{};VOTES[id+'/'+x.n]=1;V.forEach(function(q){var o=x.n-q;if(o>=-6&&o<=20)v[o]=(v[o]||0)+1})},function(){})})},Promise.resolve()).then(function(){
    var v=VOTES[id]||{},best=null;Object.keys(v).forEach(function(o){if(best==null||v[o]>v[best])best=o});var tot=0;Object.keys(v).forEach(function(o){tot+=v[o]});if(best==null||v[best]*2<=tot)throw'wait';
    var o=+best;OFF[id]=o;fetch(BASE+'/api/aoff?b='+id+'&off='+o,{method:'POST'});return o})}
var POS={};
function posFor(id,n,L){var k=id+'/'+n;if(POS[k])return POS[k];
  return POS[k]=fetch(BASE+'/api/apos?b='+id+'-v3&p='+n,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(j&&j.pos)return j.pos;return locate(id,n,L)}).catch(function(){return locate(id,n,L)})}
/* номера заданий в Spotlight – цветные квадратики с белой цифрой: ищем такие квадратики, цифру в каждом распознаём отдельно */
var POS={};
function posFor(id,n,NS){var k=id+'/'+n;if(POS[k])return POS[k];
  return POS[k]=fetch(BASE+'/api/apos?b='+id+'-en2&p='+n,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(j&&j.pos)return j.pos;return locate(id,n,NS)}).catch(function(){return locate(id,n,NS)}).catch(function(){return null})}
function locate(id,n,NS){return img(id,n).then(function(im){var W=im.naturalWidth,H=im.naturalHeight,B=plaus(im,boxes(im));
  B.forEach(function(b){b.c=(b.x0/W<.5?0:1)});B.sort(function(a,b){return a.c-b.c||a.y0-b.y0});
  return Promise.all(B.map(function(b){return digit(im,b).then(function(v){b.d=v})})).then(function(){var P={},S=NS.slice().sort(function(a,b){return a-b}),at={};
    function put(N,b){at[N]=B.indexOf(b);P[N]=[+(b.x0/W).toFixed(4),+(b.y0/H).toFixed(4)]}
    if(B.length===S.length&&B.every(function(b,i){return b.d==null||b.d===S[i]}))S.forEach(function(N,i){put(N,B[i])});
    else{S.forEach(function(N){var C=B.filter(function(b){return b.d===N});if(!C.length)return;var i0=at[N-1];var best=C.filter(function(b){return i0==null||B.indexOf(b)>i0})[0]||C[0];put(N,best)});
      /* не распознанные номера: нераспознанный квадратик между соседними номерами */
      S.forEach(function(N){if(P[N])return;var lo=-1,hi=B.length;S.forEach(function(M){if(at[M]==null)return;if(M<N&&at[M]>lo)lo=at[M];if(M>N&&at[M]<hi)hi=at[M]});
        var used={};Object.keys(at).forEach(function(M){used[at[M]]=1});for(var i=lo+1;i<hi;i++)if(!used[i]&&B[i].d==null){put(N,B[i]);break}})}
    fetch(BASE+'/api/apos?b='+id+'-en2&p='+n,{method:'POST',body:JSON.stringify(P)});return P})})}
var P=null,pkey='';
function fill(force,want,wn){if(!P||!P.isConnected)return;var r=rd();if(!r)return;var L=shown(r);if(!L.length)return;
  var st=IDS[L[0].id].s;Promise.all([data(st)].concat(L.map(function(x){return off(x.id)}))).then(function(){var D=DS[st];var ps=L.map(function(x){return x.n-ofs(x.id)}),k=ps.join(',')+(GUESS[L[0].id]?'?':'');if(k===pkey&&!force)return;pkey=k;var inp=P.querySelector('.en-pi');if(inp&&document.activeElement!==inp)inp.value=ps[0];
    var b=P.querySelector('.en-b'),h='';if(GUESS[L[0].id])h+='<p style="opacity:.75;font-size:14px">Номер страницы ещё сверяется. Если ответы не от этой страницы, впишите вверху её номер (напечатан внизу страницы).</p>';ps.forEach(function(p){var S=D[p];h+='<div class="en-pg" data-p="'+p+'">Стр. '+p+'</div>';if(!S){h+='<p style="opacity:.7">На этой странице заданий с ответами нет.</p>';return}
      Object.keys(S).forEach(function(n){h+=task(n,S[n],p)})});b.innerHTML=h;b.scrollTop=0;if(want!=null)focus(want,wn);
  }).catch(function(e){if(P)P.querySelector('.en-b').innerHTML=e==='wait'?'<p style="opacity:.7">Сверяю номера страниц… (дождитесь, пока страница загрузится)</p>':'<p>Не получилось загрузить ответы.</p>'})}
function focus(p,n){if(!P)return false;P.querySelectorAll('.en-t.hl').forEach(function(e){e.classList.remove('hl')});var x=n!=null?P.querySelector('.en-t[data-p="'+p+'"][data-n="'+n+'"]'):P.querySelector('.en-pg[data-p="'+p+'"]');if(!x)return false;if(n!=null)x.classList.add('hl');x.scrollIntoView({block:'start'});return true}
function panel(r,p,n){if(P&&P.isConnected){if(p==null){P.remove();P=null;return}if(focus(p,n))return;P.remove()}P=document.createElement('div');P.className='en-p';
  P.innerHTML='<div class="en-h"><b>🔑 Ответы</b><label style="font-size:14px;opacity:.8">стр. <input class="en-pi" type="number" inputmode="numeric" style="width:64px;font:inherit;padding:5px 7px;border-radius:9px;border:1px solid #8886;background:transparent;color:inherit"></label><button type="button" data-x aria-label="Закрыть">✕</button></div><div class="en-b"><p style="opacity:.7">Загружаю…</p></div>';
  if(getComputedStyle(r).position=='static')r.style.position='relative';r.appendChild(P);P.querySelector('[data-x]').onclick=function(){P.remove();P=null};P.querySelector('.en-pi').onchange=function(){var v=+this.value,L=shown(r);if(!v||!L.length)return;setOff(L[0].id,L[0].n-v)};pkey='';fill(true,p,n)}
function setOff(id,o){OFF[id]=o;delete GUESS[id];offp[id]=Promise.resolve(o);fetch(BASE+'/api/aoff?b='+id+'&off='+o+'&force=1',{method:'POST'});pkey='';fill(true);document.querySelectorAll('[data-en]').forEach(function(pg){pg.dataset.en=''});tick()}
var DG='';function diag(r,L){try{var t=r.querySelector('.rd-title'),ims=r.querySelectorAll('img'),fp=r.querySelectorAll('.fp-page img'),ch=r.querySelectorAll('.en-k'),bt=r.querySelector('.en-btn'),pg=L[0]&&L[0].im.parentNode;
  var d=[kind(t&&t.textContent)||'none',ims.length,fp.length,L.length,ch.length,bt?1:0,L[0]?IDS[L[0].id].s+'-'+L[0].n+'-'+(OFF[L[0].id]!=null?OFF[L[0].id]:'g'):'x',pg?pg.className.replace(/\W+/g,'.')+'-'+pg.offsetWidth+'x'+pg.offsetHeight:'x',ims[0]?(ims[0].getAttribute('src')||'').slice(0,12).replace(/\W/g,'_')+'-'+(ims[0].dataset.pp?'pp':'')+'-'+(ims[0].parentNode.className||'').replace(/\W+/g,'.'):'x'].join('_');
  if(d!==DG){DG=d;(new Image).src=BASE+'/otvety/ping/en_'+encodeURIComponent(d).slice(0,180)}}catch(e){}}
function tick(){var r=rd();if(!r){P=null;return}learn(r);var L=shown(r);diag(r,L);if(!L.length)return;
  L.forEach(function(x){var id=x.id;if(!GUESS[id]||CAL[id])return;CAL[id]=1;calib(id).then(function(o){if(GUESS[id])setOff(id,o)},function(){}).then(function(){CAL[id]=0})});
  var bar=r.querySelector('.rd-bar');if(bar&&!bar.querySelector('.en-btn')){var b=document.createElement('button');b.type='button';b.className='btn small en-btn';b.textContent='🔑 Ответы';b.title='Ответы и перевод заданий (видят только родители)';b.onclick=function(e){e.stopPropagation();panel(r)};var z=bar.querySelector('.rd-zoom');z?bar.insertBefore(b,z):bar.appendChild(b)}
  data(IDS[L[0].id].s).then(function(){L.forEach(function(x){var D=DS[IDS[x.id].s];var pg=x.im.parentNode,k=x.id+'/'+x.n;if(pg.dataset.en===k)return;pg.dataset.en=k;pg.querySelectorAll('.en-k,.en-q1').forEach(function(o){o.remove()});
    off(x.id).then(function(of){if(pg.dataset.en!==k)return;var p=x.n-ofs(x.id);if(!D[p])return;if(getComputedStyle(pg).position=='static')pg.style.position='relative';
      var c=document.createElement('button');c.type='button';c.className='en-k';c.textContent='🔑 Ответы стр. '+p;c.onclick=function(e){e.stopPropagation();panel(r,p)};pg.appendChild(c);
      var NS=Object.keys(D[p]).filter(function(k){return/^\d+$/.test(k)}).map(Number);if(!NS.length)return;
      if(!window.__enChips)return;/* Кей 2026-12-18: плашки «Ответ N» на странице убрать */
      posFor(x.id,x.n,NS).then(function(Q){if(pg.dataset.en!==k||!Q)return;Object.keys(Q).forEach(function(N){var q=Q[N],b=document.createElement('button');b.type='button';b.className='en-q1';b.textContent='🔑 Ответ '+N;b.style.left=(q[0]*100)+'%';b.style.top=(q[1]*100)+'%';b.onclick=function(e){e.stopPropagation();panel(r,p,N)};pg.appendChild(b)})})},function(){})})},function(){});
  fill(false)}
new MutationObserver(tick).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});tick();
})();
