/* ПолиГри: аудио к учебнику английского 5 класса (Spotlight 5) в читалке на /5g.
   Записи лежат в trenazhery (/audio-data/sp5/<f>.mp3), список с упражнениями и страницами — /audio/sp5.json.
   Сдвиг «страница PDF − печатный номер» узнаём один раз распознаванием номеров страниц внизу и храним на сервере (/api/aoff). */
(function(){
if(location.pathname!=='/5g'||window.__pgAudio)return;window.__pgAudio=1;
var BASE='https://trenazhery-production.up.railway.app',SET='sp5';
var el=document.getElementById('data'),T;try{T=JSON.parse(el.textContent)}catch(e){return}
var BK=(T.books||[]).filter(function(b){return /англ|english|spotlight/i.test(b.title||'')&&!/тетрад|workbook|контрол/i.test(b.title||'')});if(!BK.length)return;
var IDS={};BK.forEach(function(b){IDS[String(b.id)]=b});
var D=null,BYP={},OFF={},offp={};
fetch(BASE+'/audio/'+SET+'.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(J){D=J;J.t.forEach(function(t){(BYP[t.p]=BYP[t.p]||[]).push(t)});tick()}).catch(function(e){console.error('audio list',e)});
var css=document.createElement('style');css.textContent=
'.au-row{position:absolute;z-index:5;left:6px;right:6px;top:6px;display:flex;flex-wrap:wrap;gap:5px;pointer-events:none}'+
'.au-c{pointer-events:auto;font:600 13px/1 system-ui,sans-serif;padding:6px 9px;border-radius:999px;border:0;cursor:pointer;color:#fff;background:#2563ebdd;box-shadow:0 1px 4px #0005;white-space:nowrap}'+
'.au-at{position:absolute;z-index:5;transform:translateY(-50%);display:flex;gap:3px}.au-c.sm{padding:4px 7px;font-size:12px}'+
'.au-c.on{background:linear-gradient(90deg,#16a34a var(--p,0%),#2563eb var(--p,0%))}'+
'.au-b{font:inherit;font-size:14px;padding:4px 9px;border-radius:9px;border:1px solid #8886;background:transparent;color:inherit;cursor:pointer}'+
'.au-l{position:fixed;z-index:9999;right:12px;top:60px;width:min(340px,92vw);max-height:70vh;overflow:auto;background:#fff;color:#111;border-radius:14px;box-shadow:0 8px 30px #0006;padding:8px 10px;font:14px system-ui,sans-serif}'+
'.au-l h4{margin:10px 0 4px;font-size:13px;opacity:.6}.au-l button{display:block;width:100%;text-align:left;font:inherit;padding:6px 8px;border:0;border-radius:8px;background:transparent;cursor:pointer;color:inherit}.au-l button:hover{background:#2563eb18}'+
'.au-l .x{float:right;width:auto;font-size:18px;padding:0 6px}.au-n{font-size:12px;opacity:.6;margin:4px 0}';
document.head.appendChild(css);
var A=new Audio(),cur=null;A.preload='none';
function url(t){return BASE+'/audio-data/'+SET+'/'+t.f+'.mp3'}
function chips(){return document.querySelectorAll('.au-c[data-f]')}
function paint(){chips().forEach(function(c){var on=cur&&c.dataset.f==cur.f;c.classList.toggle('on',!!on);c.textContent=((on&&!A.paused?'⏸ ':'▶ ')+c.dataset.l).trim();if(on&&A.duration)c.style.setProperty('--p',(A.currentTime/A.duration*100).toFixed(1)+'%')})}
['play','pause','ended','timeupdate'].forEach(function(e){A.addEventListener(e,paint)});
A.addEventListener('error',function(){if(cur)alert('Запись '+cur.ex+' пока не загрузилась, попробуйте позже.')});
function play(t){if(cur&&cur.f==t.f){A.paused?A.play():A.pause();return}cur=t;A.src=url(t);A.play().catch(function(){});paint()}
function label(t){return(/^Song/.test(t.ex)?'Песня':'Ex. '+t.ex)+' · с. '+t.p}
/* сдвиг страниц */
function getOff(id){if(OFF[id]!=null)return Promise.resolve(OFF[id]);return offp[id]||(offp[id]=fetch(BASE+'/api/aoff?b='+id,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(typeof j.off=='number'){OFF[id]=j.off;return j.off}return calib(id)}).catch(function(){return calib(id)}))}
var TS=BASE+'/otvety/tess/tesseract.min.js',wp=null;
function worker(){return wp||(wp=new Promise(function(ok,no){var s=document.createElement('script');s.src=TS;s.onload=ok;s.onerror=no;document.head.appendChild(s)}).then(function(){return Tesseract.createWorker('eng',1,{workerBlobURL:true,workerPath:BASE+'/otvety/tess/worker.min.js',corePath:BASE+'/otvety/tess/',langPath:BASE+'/otvety/tess/'})}))}
var wq=Promise.resolve();/* распознавания по очереди, у каждого свои настройки */
function rec(src,par){var p=wq.then(function(){return worker()}).then(function(w){return w.setParameters(par).then(function(){return w.recognize(src)})});wq=p.catch(function(){});return p}
function img(id,n){return new Promise(function(ok,no){var im=new Image();im.crossOrigin='anonymous';im.onload=function(){ok(im)};im.onerror=no;im.src='/b/'+id+'/'+n+'.jpg'})}
function printed(w,id,n){return img(id,n).then(function(im){var W=im.naturalWidth,H=im.naturalHeight,h=Math.round(H*.07),c=document.createElement('canvas');c.width=W;c.height=h;c.getContext('2d').drawImage(im,0,H-h,W,h,0,0,W,h);
  return rec(c,{tessedit_char_whitelist:'0123456789',tessedit_pageseg_mode:'3'}).then(function(r){var L=(r.data.words||[]).map(function(x){return x.text}).filter(function(s){return/^\d{1,3}$/.test(s)}).map(Number).filter(function(v){return v>=2&&v<=n+20});return L})})}
function calib(id){var b=IDS[id],np=+b.pages||150,P=[24,30,40,52,66,80,92].filter(function(n){return n<=np});
  return worker().then(function(w){var votes={},i=0;function next(){if(i>=P.length)return null;var n=P[i++];return printed(w,id,n).then(function(L){L.forEach(function(v){var o=n-v;if(o>=-6&&o<=20)votes[o]=(votes[o]||0)+1});var best=null;Object.keys(votes).forEach(function(o){if(best==null||votes[o]>votes[best])best=o});if(best!=null&&votes[best]>=3)return +best;return next()},function(){return next()})}
    return next().then(function(o){if(o==null)throw'no';OFF[id]=o;fetch(BASE+'/api/aoff?b='+id+'&off='+o,{method:'POST'});console.log('audio: page offset',o);return o})})}

/* где на странице стоят номера заданий: распознаём страницу один раз, результат храним на сервере (/api/apos) */
var POS={};
function posFor(id,n,L){var k=id+'/'+n;if(POS[k])return POS[k];
  return POS[k]=fetch(BASE+'/api/apos?b='+id+'-v4&p='+n,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(j&&j.pos)return j.pos;return locate(id,n,L)}).catch(function(){return locate(id,n,L)})}
/* номера заданий в Spotlight — цветные квадратики с белой цифрой. Ищем сплошные цветные квадраты (все 4 края цветные),
   оставляем самую большую группу одинаковых по размеру и цвету, цифру распознаём по белому глифу внутри */
function boxes(im){var W=im.naturalWidth,H=im.naturalHeight,s=Math.min(1,700/W),w=Math.round(W*s),h=Math.round(H*s),c=document.createElement('canvas');c.width=w;c.height=h;var y=c.getContext('2d');y.drawImage(im,0,0,w,h);var a=y.getImageData(0,0,w,h).data,M=new Uint8Array(w*h),M2=new Uint8Array(w*h),i;
  for(i=0;i<w*h;i++){var r=a[i*4],g=a[i*4+1],bl=a[i*4+2],mx=Math.max(r,g,bl),mn=Math.min(r,g,bl);M[i]=(mx-mn>60&&mx>100)?1:0;M2[i]=(mx-mn>30)?1:0}
  function ed(X0,Y0,X1,Y1){var q=0,t=0;for(var yy=Y0;yy<=Y1;yy++)for(var xx=X0;xx<=X1;xx++){t++;q+=M2[yy*w+xx]}return t?q/t:0}
  var seen=new Uint8Array(w*h),R=[],st=[];
  for(i=0;i<w*h;i++){if(!M[i]||seen[i])continue;var x0=w,x1=0,y0=h,y1=0,n=0,sr=0,sg=0,sb=0;st.push(i);seen[i]=1;
    while(st.length){var j=st.pop(),px=j%w,py=(j/w)|0;n++;sr+=a[j*4];sg+=a[j*4+1];sb+=a[j*4+2];if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;
      if(px>0&&!seen[j-1]&&M[j-1]){seen[j-1]=1;st.push(j-1)}if(px<w-1&&!seen[j+1]&&M[j+1]){seen[j+1]=1;st.push(j+1)}if(j>=w&&!seen[j-w]&&M[j-w]){seen[j-w]=1;st.push(j-w)}if(j+w<w*h&&!seen[j+w]&&M[j+w]){seen[j+w]=1;st.push(j+w)}}
    var bw=x1-x0+1,bh=y1-y0+1,f=n/(bw*bh);
    if(bw>4&&bw>=w*.018&&bw<=w*.05&&bh/bw>.75&&bh/bw<1.35&&f>.5&&f<.97&&Math.min(ed(x0+1,y0,x1-1,y0+1),ed(x0+1,y1-1,x1-1,y1),ed(x0,y0+1,x0+1,y1-1),ed(x1-1,y0+1,x1,y1-1))>.75)
      R.push({x0:x0/s,y0:y0/s,x1:(x1+1)/s,y1:(y1+1)/s,f:f,col:[sr/n,sg/n,sb/n]})}
  var best=[];R.forEach(function(b){var g=R.filter(function(o){var sz=(o.x1-o.x0)/(b.x1-b.x0),cd=Math.hypot(o.col[0]-b.col[0],o.col[1]-b.col[1],o.col[2]-b.col[2]);return sz>.8&&sz<1.25&&cd<45});if(g.length>best.length)best=g});
  return best.length>=2?best:R}
function digit(im,b){var pw=Math.round(b.x1-b.x0),ph=Math.round(b.y1-b.y0),t=document.createElement('canvas');t.width=pw;t.height=ph;var tx=t.getContext('2d');tx.drawImage(im,b.x0,b.y0,pw,ph,0,0,pw,ph);var A=tx.getImageData(0,0,pw,ph).data,gx0=pw,gx1=-1,gy0=ph,gy1=-1,Wm=new Uint8Array(pw*ph),m=Math.round(pw*.12),xx,yy;
  for(yy=m;yy<ph-m;yy++)for(xx=m;xx<pw-m;xx++){var k=(yy*pw+xx)*4,mx=Math.max(A[k],A[k+1],A[k+2]),mn=Math.min(A[k],A[k+1],A[k+2]);if(mn>175&&mx-mn<60){Wm[yy*pw+xx]=1;if(xx<gx0)gx0=xx;if(xx>gx1)gx1=xx;if(yy<gy0)gy0=yy;if(yy>gy1)gy1=yy}}
  if(gx1<0)return Promise.resolve(null);
  var gh=gy1-gy0+1,gw=gx1-gx0+1,sc=70/gh,c=document.createElement('canvas');c.width=Math.round(gw*sc)+70;c.height=Math.round(gh*sc)+60;var y=c.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,c.width,c.height);y.fillStyle='#000';
  for(yy=gy0;yy<=gy1;yy++)for(xx=gx0;xx<=gx1;xx++)if(Wm[yy*pw+xx])y.fillRect(35+(xx-gx0)*sc,30+(yy-gy0)*sc,Math.ceil(sc),Math.ceil(sc));
  return rec(c,{tessedit_char_whitelist:'0123456789',tessedit_pageseg_mode:'10'}).then(function(r){var s=(r.data.text||'').trim();return/^\d{1,2}$/.test(s)?+s:(gw<gh*.45?1:null)})}
function locate(id,n,L){return img(id,n).then(function(im){var W=im.naturalWidth,H=im.naturalHeight,B=boxes(im);
  /* порядок чтения: колонки слева направо (новая колонка, если x сдвинулся больше чем на 10% ширины), в колонке сверху вниз */
  B.sort(function(a,b){return a.x0-b.x0});var col=-1,lx=-1e9;B.forEach(function(b){if(b.x0-lx>W*.1)col++;b.c=col;lx=b.x0});B.sort(function(a,b){return a.c-b.c||a.y0-b.y0});
  return B.reduce(function(pr,b){return pr.then(function(){return digit(im,b).then(function(v){b.d=v})})},Promise.resolve()).then(function(){
    var V={},k=null;B.forEach(function(b,i){if(b.d!=null){var q=b.d-i;V[q]=(V[q]||0)+1}});Object.keys(V).forEach(function(q){if(k==null||V[q]>V[k])k=q});k=k==null?null:+k;
    var P={},S=[];
    L.forEach(function(t){var N=parseInt(t.ex,10),m=/^\d+([b-e])$/.exec(t.ex);if(!N)return;
      var best=B.filter(function(b){return b.d===N})[0];if(!best&&k!=null)best=B.filter(function(b,i){return b.d==null&&i+k===N})[0];if(!best)return;
      P[t.f]=[+(best.x0/W).toFixed(4),+(((best.y0+best.y1)/2)/H).toFixed(4)];if(m)S.push([t,best,m[1]])});
    /* у пунктов b), c) — на строку с буквой */
    return S.reduce(function(pr,z){return pr.then(function(){return region(im,z[1]).then(function(T){if(T.y[z[2]]!=null)P[z[0].f][1]=+(T.y[z[2]]/H).toFixed(4)})})},Promise.resolve()).then(function(){
      fetch(BASE+'/api/apos?b='+id+'-v4&p='+n,{method:'POST',body:JSON.stringify(P)});return P})})})}
/* текст справа от квадратика (до 16% высоты страницы вниз): строки a), b)… и есть ли «Listen» */
function region(im,b){if(b.T)return Promise.resolve(b.T);var W=im.naturalWidth,H=im.naturalHeight,bw=b.x1-b.x0,X=Math.round(b.x0),Y=Math.max(0,Math.round(b.y0-(b.y1-b.y0)*.3)),cw=Math.min(W-X,Math.round(W*.42)),chh=Math.min(H-Y,Math.round(H*.22)),sc=Math.max(1,Math.min(2.5,1400/cw)),c=document.createElement('canvas');c.width=Math.round(cw*sc);c.height=Math.round(chh*sc);c.getContext('2d').drawImage(im,X,Y,cw,chh,0,0,c.width,c.height);
  return rec(c,{tessedit_char_whitelist:'',tessedit_pageseg_mode:'3'}).then(function(r){var T={txt:'',y:{}},ws=r.data.words||[];
    /* «Listen» считаем только до следующего квадратика ниже */
    var lim=Infinity;ws.forEach(function(wd){var m=/^\(?([a-e])\)/.exec(wd.text);if(m&&wd.bbox.x0/sc<=bw*4&&T.y[m[1]]==null)T.y[m[1]]=Y+(wd.bbox.y0+wd.bbox.y1)/2/sc});
    T.txt=ws.filter(function(wd){return Y+wd.bbox.y0/sc<lim}).map(function(wd){return wd.text}).join(' ');return b.T=T},function(){return b.T={txt:'',y:{}}})}
/* значки на страницах */
function rd(){return document.querySelector('div.reader')}
function tick(){if(!D)return;var r=rd();if(!r)return;bar(r);
  r.querySelectorAll('.fp-half .fp-page img, .fp-page img').forEach(function(im){var m=/\/b\/([^\/]+)\/(\d+)\.jpg/.exec(im.src||'')||(im.dataset.pp&&/^([^\/]+)\/(\d+)$/.exec(im.dataset.pp));if(!m||!IDS[m[1]])return;var id=m[1],n=+m[2],pg=im.parentNode;
    if(pg.dataset.au==id+'/'+n)return;pg.dataset.au=id+'/'+n;var old=pg.querySelector('.au-row');if(old)old.remove();
    getOff(id).then(function(o){if(pg.dataset.au!=id+'/'+n)return;var L=BYP[n-o];if(!L)return;if(getComputedStyle(pg).position=='static')pg.style.position='relative';
      function chip(t){var c=document.createElement('button');c.type='button';c.className='au-c';c.dataset.f=t.f;c.dataset.l=label(t);c.title='Послушать: '+t.s+', Ex. '+t.ex+', стр. '+t.p;c.onclick=function(e){e.stopPropagation();play(t)};return c}
      var row=document.createElement('div');row.className='au-row';L.forEach(function(t){row.appendChild(chip(t))});pg.appendChild(row);paint();
      posFor(id,n,L).then(function(P){if(pg.dataset.au!=id+'/'+n||!P)return;var G={};
        L.forEach(function(t){var q=P[t.f];if(!q)return;var k=q[0].toFixed(2)+','+q[1].toFixed(2);(G[k]=G[k]||{q:q,t:[]}).t.push(t)});
        Object.keys(G).forEach(function(k){var g=G[k],b=document.createElement('div');b.className='au-at';b.style.left=(g.q[0]*100)+'%';b.style.top=(g.q[1]*100)+'%';b.style.transform='translate(calc(-100% - 4px),-50%)';
          g.t.forEach(function(t){var c=row.querySelector('[data-f="'+t.f+'"]');if(c){c.classList.add('sm');c.dataset.l=(/^Song/.test(t.ex)?'Песня':t.ex)+' · с. '+t.p;b.appendChild(c)}});pg.appendChild(b);var pr=pg.getBoundingClientRect(),br=b.getBoundingClientRect();if(br.left<pr.left+2)b.style.transform='translate('+(-(br.right-br.left)-4+(pr.left+2-br.left))+'px,-50%)'});
        if(!row.children.length)row.remove();paint()})},function(){})})}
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
