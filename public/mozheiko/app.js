(function(){
var MZ=window.MZ,M=document.getElementById('main');
var st;try{st=JSON.parse(localStorage.getItem('mozheiko')||'null')}catch(e){}
if(!st||!st.k)st={k:{},t:0};
var ui={tab:'read',s:'pif'};try{var sv=JSON.parse(sessionStorage.getItem('mz-ui')||'null');if(sv)ui=sv}catch(e){}
function save(){st.t=Date.now();try{localStorage.setItem('mozheiko',JSON.stringify(st))}catch(e){}if(window.PG_SAVE)PG_SAVE(st);ring()}
function saveUi(){try{sessionStorage.setItem('mz-ui',JSON.stringify(ui))}catch(e){}}
function E(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function byId(id){return MZ.filter(function(s){return s.id===id})[0]}
function stories(all){return ui.s==='all'&&all?MZ:[byId(ui.s)||MZ[0]]}
function allKeys(){var k=[];MZ.forEach(function(s){s.quiz.forEach(function(_,i){k.push('q:'+s.id+':'+i)});s.tf.forEach(function(_,i){k.push('t:'+s.id+':'+i)})});return k}
function ring(){var K=allKeys(),n=K.filter(function(k){return st.k[k]}).length;
 document.getElementById('pn').textContent=n;document.getElementById('pt').textContent=K.length;
 document.getElementById('ringv').setAttribute('stroke-dasharray',Math.round(100*n/K.length)+' 100')}
var TABS=[['read','📖 Читаем'],['cards','🃏 Карточки'],['quiz','✅ Тест'],['order','🔢 По порядку'],['tf','🤔 Верю – не верю']];
var T=document.getElementById('tabs');
TABS.forEach(function(t){var b=document.createElement('button');b.setAttribute('role','tab');b.textContent=t[1];b.dataset.t=t[0];b.onclick=function(){ui.tab=t[0];if(ui.s==='all'&&(t[0]==='read'||t[0]==='cards'||t[0]==='order'))ui.s='pif';saveUi();draw()};T.appendChild(b)});
function chips(all){var h='<div class="chips">';MZ.forEach(function(s){h+='<button class="chip '+s.col+'" data-s="'+s.id+'" aria-pressed="'+(ui.s===s.id)+'">'+E(s.short)+'</button>'});
 if(all)h+='<button class="chip" data-s="all" aria-pressed="'+(ui.s==='all')+'">Оба рассказа</button>';return h+'</div>'}
function bindChips(){[].forEach.call(M.querySelectorAll('.chip[data-s]'),function(b){b.onclick=function(){ui.s=b.dataset.s;saveUi();draw()}})}
function draw(){if(window.speechSynthesis)speechSynthesis.cancel();[].forEach.call(T.children,function(b){b.setAttribute('aria-selected',b.dataset.t===ui.tab)});
 ({read:read,cards:cards,quiz:quiz,order:order,tf:tf})[ui.tab]();ring()}

/* ---------- Читаем ---------- */
function read(){var s=stories(false)[0],h=chips(false)+'<div class="'+s.col+'"><div class="story-h"><i></i><div><h2>'+E(s.title)+'</h2><div class="lead" style="margin:0">Краткий пересказ – '+s.retell.length+' частей</div></div></div>'+(s.audio?'<div class="box ab"><b>🎧 Аудиокнига: вся глава ('+s.audio[1]+')</b><audio controls preload="none" src="/audio-data/mozheiko/'+s.audio[0]+'.mp3"></audio></div>':'')+'<div class="row" style="margin:0 0 14px">'+(window.speechSynthesis?'<button class="btn s" id="sayall">🔊 Слушать пересказ</button><button class="btn s" id="saystop" hidden>⏹ Стоп</button>':'')+'</div>';
 s.retell.forEach(function(r,i){h+='<div class="box rt" id="rt'+i+'"><span class="n">'+(i+1)+'</span><div><h3>'+E(r[0])+(window.speechSynthesis?' <button class="say" data-i="'+i+'" aria-label="Слушать">🔊</button>':'')+'</h3><p>'+E(r[1])+'</p></div></div>';var m=s.maps&&s.maps[i];if(m)h+='<figure class="map"><a href="img/'+m[0]+'.webp" target="_blank"><img src="img/'+m[0]+'.webp?v=2" alt="Карта" loading="lazy"></a><figcaption>🗺 '+E(m[1])+'</figcaption></figure>'});
 h+='<h2 style="margin-top:26px">Видео</h2><p class="lead">Посмотри после чтения – что нового ты узнал?</p><div class="vids">';
 s.videos.forEach(function(v){h+='<div class="vid"><button class="sh" data-v="'+v[0]+'" style="background-image:url(https://i.ytimg.com/vi/'+v[0]+'/hqdefault.jpg)" aria-label="Смотреть"></button><div class="vt">'+E(v[1])+'<small>'+v[2]+' · <a href="https://www.youtube.com/watch?v='+v[0]+'" target="_blank" rel="noopener">открыть на YouTube ↗</a></small></div></div>'});
 h+='</div><div class="row"><button class="btn" id="go">Проверить себя: карточки →</button></div></div>';M.innerHTML=h;bindChips();
 [].forEach.call(M.querySelectorAll('.sh'),function(b){b.onclick=function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1&rel=0';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;b.replaceWith(f)}});
 document.getElementById('go').onclick=function(){ui.tab='cards';saveUi();draw();scrollTo(0,0)};
 if(window.speechSynthesis){var SS=speechSynthesis,stopB=document.getElementById('saystop');
  function voice(){var v=SS.getVoices().filter(function(x){return/^ru/i.test(x.lang)});return v.filter(function(x){return/google|milena|yandex|natural|online/i.test(x.name)})[0]||v[0]}
  function mark(i){[].forEach.call(M.querySelectorAll('.rt'),function(b){b.classList.toggle('speak',b.id==='rt'+i)})}
  function say(list){SS.cancel();stopB.hidden=false;var k=0;(function next(){if(k>=list.length){mark(-1);stopB.hidden=true;return}var i=list[k++],r=s.retell[i],u=new SpeechSynthesisUtterance(r[0]+'. '+r[1]);u.lang='ru-RU';var v=voice();if(v)u.voice=v;u.rate=.95;u.onend=next;u.onerror=function(){mark(-1);stopB.hidden=true};mark(i);var el=document.getElementById('rt'+i);if(el&&list.length>1)el.scrollIntoView({behavior:'smooth',block:'center'});SS.speak(u)})()}
  document.getElementById('sayall').onclick=function(){say(s.retell.map(function(_,i){return i}))};
  stopB.onclick=function(){SS.cancel();mark(-1);stopB.hidden=true};
  [].forEach.call(M.querySelectorAll('.say'),function(b){b.onclick=function(){say([+b.dataset.i])}});
  window.addEventListener('pagehide',function(){SS.cancel()});
 }}

/* ---------- Карточки ---------- */
var cs=null;
function cards(){var s=stories(false)[0];if(!cs||cs.id!==s.id)cs={id:s.id,q:sh(s.cards.map(function(_,i){return i})),i:0,ok:0,again:[]};
 var h=chips(false);
 if(cs.i>=cs.q.length){h+='<div class="box res"><div class="big">'+cs.ok+' / '+cs.q.length+'</div><p>карточек вспомнил сразу</p><div class="row" style="justify-content:center">'+(cs.again.length?'<button class="btn" id="ag">Повторить '+cs.again.length+' трудных</button>':'')+'<button class="btn s" id="rs">Сначала</button><button class="btn s" id="tq">К тесту →</button></div></div>';
  M.innerHTML=h;bindChips();var a=document.getElementById('ag');if(a)a.onclick=function(){cs.q=sh(cs.again);cs.again=[];cs.i=0;cs.ok=0;draw()};
  document.getElementById('rs').onclick=function(){cs=null;draw()};document.getElementById('tq').onclick=function(){ui.tab='quiz';saveUi();draw()};return}
 var c=s.cards[cs.q[cs.i]];
 h+='<div class="'+s.col+'"><button class="flip" id="fl"><div class="face front"><small>Вопрос · нажми, чтобы перевернуть</small><div class="q">'+E(c[0])+'</div></div><div class="face back"><small>Ответ</small><div class="a">'+E(c[1])+'</div></div></button>'+
  '<div class="row"><button class="btn g" id="y">Знал ✓</button><button class="btn r" id="n">Не вспомнил</button><span class="cnt">'+(cs.i+1)+' / '+cs.q.length+'</span></div></div>';
 M.innerHTML=h;bindChips();var f=document.getElementById('fl');f.onclick=function(){f.classList.toggle('on')};
 document.getElementById('y').onclick=function(){cs.ok++;cs.i++;draw()};
 document.getElementById('n').onclick=function(){cs.again.push(cs.q[cs.i]);cs.i++;draw()}}

/* ---------- Тест ---------- */
var qs=null;
function quiz(){var key=ui.s;if(!qs||qs.key!==key){var pool=[];stories(true).forEach(function(s){s.quiz.forEach(function(q,i){pool.push({s:s,i:i,q:q,k:'q:'+s.id+':'+i})})});
  var un=sh(pool.filter(function(p){return!st.k[p.k]})),kn=sh(pool.filter(function(p){return st.k[p.k]}));
  qs={key:key,list:un.concat(kn).slice(0,10),i:0,ok:0,ans:null}}
 var h=chips(true);
 if(qs.i>=qs.list.length){h+='<div class="box res"><div class="big">'+qs.ok+' / '+qs.list.length+'</div><p>'+(qs.ok===qs.list.length?'Отлично, без ошибок!':qs.ok>=7?'Хорошо! Ещё раз – и будет без ошибок.':'Перечитай пересказ и попробуй снова.')+'</p><div class="row" style="justify-content:center"><button class="btn" id="rs">Новые 10 вопросов</button></div></div>';
  M.innerHTML=h;bindChips();document.getElementById('rs').onclick=function(){qs=null;draw()};return}
 var it=qs.list[qs.i];if(!it.o)it.o=sh(it.q[1].map(function(t,j){return{t:t,r:j===0}}));
 h+='<div class="bar"><s style="width:'+(100*qs.i/qs.list.length)+'%"></s></div><div class="box '+it.s.col+'"><small style="color:var(--mut)">'+E(it.s.short)+' · вопрос '+(qs.i+1)+' из '+qs.list.length+'</small><div class="qq">'+E(it.q[0])+'</div><div class="opts">';
 it.o.forEach(function(o,j){var cl='';if(qs.ans!==null){if(o.r)cl=' ok';else if(j===qs.ans)cl=' no'}h+='<button class="opt'+cl+'" data-j="'+j+'"'+(qs.ans!==null?' disabled':'')+'>'+E(o.t)+'</button>'});
 h+='</div>';
 if(qs.ans!==null){var right=it.o[qs.ans].r;h+='<div class="ex"><b>'+(right?'Верно!':'Правильно: '+E(it.q[1][0]))+'</b>'+(it.q[2]?' '+E(it.q[2]):'')+'</div><div class="row"><button class="btn" id="nx">Дальше →</button></div>'}
 M.innerHTML=h+'</div>';bindChips();
 [].forEach.call(M.querySelectorAll('.opt:not(:disabled)'),function(b){b.onclick=function(){qs.ans=+b.dataset.j;var r=it.o[qs.ans].r;if(r){qs.ok++;st.k[it.k]=1}else delete st.k[it.k];save();draw()}});
 var nx=document.getElementById('nx');if(nx){nx.onclick=function(){qs.i++;qs.ans=null;draw()};nx.focus()}}

/* ---------- По порядку ---------- */
var os=null;
function order(){var s=stories(false)[0];if(!os||os.id!==s.id)os={id:s.id,mix:sh(s.order.map(function(_,i){return i})),got:[],done:false};
 var h=chips(false)+'<div class="'+s.col+'"><h2>Что за чем было?</h2><p class="lead">Нажимай события по порядку: сначала самое раннее.</p><div class="ord">';
 os.got.forEach(function(g,n){h+='<div class="it '+(os.done?(g===n?'ok':'no'):'')+'"><b>'+(n+1)+'</b>'+E(s.order[g])+'</div>'});
 h+='</div>';
 if(!os.done){h+='<div class="pick">';os.mix.forEach(function(i){h+='<button class="it" data-i="'+i+'"'+(os.got.indexOf(i)>=0?' disabled':'')+'><b>?</b>'+E(s.order[i])+'</button>'});h+='</div>';if(os.got.length)h+='<div class="row"><button class="btn s" id="un">↶ Отменить</button></div>'}
 else{var ok=os.got.every(function(g,n){return g===n});h+='<div class="ex" style="margin-top:14px"><b>'+(ok?'Всё по порядку – молодец!':'Есть ошибки. Правильный порядок:')+'</b>'+(ok?'':'<ol style="margin:6px 0 0">'+s.order.map(function(t){return'<li>'+E(t)+'</li>'}).join('')+'</ol>')+'</div><div class="row"><button class="btn" id="rs">Ещё раз</button></div>'}
 M.innerHTML=h+'</div>';bindChips();
 [].forEach.call(M.querySelectorAll('.pick .it:not(:disabled)'),function(b){b.onclick=function(){os.got.push(+b.dataset.i);if(os.got.length===s.order.length)os.done=true;draw()}});
 var un=document.getElementById('un');if(un)un.onclick=function(){os.got.pop();draw()};
 var rs=document.getElementById('rs');if(rs)rs.onclick=function(){os=null;draw()}}

/* ---------- Верю – не верю ---------- */
var ts=null;
function tf(){var key=ui.s;if(!ts||ts.key!==key){var pool=[];stories(true).forEach(function(s){s.tf.forEach(function(q,i){pool.push({s:s,q:q,k:'t:'+s.id+':'+i})})});ts={key:key,list:sh(pool),i:0,ok:0,ans:null}}
 var h=chips(true);
 if(ts.i>=ts.list.length){h+='<div class="box res"><div class="big">'+ts.ok+' / '+ts.list.length+'</div><p>правильных ответов</p><div class="row" style="justify-content:center"><button class="btn" id="rs">Ещё раз</button></div></div>';M.innerHTML=h;bindChips();document.getElementById('rs').onclick=function(){ts=null;draw()};return}
 var it=ts.list[ts.i];
 h+='<div class="bar"><s style="width:'+(100*ts.i/ts.list.length)+'%"></s></div><div class="box '+it.s.col+'"><small style="color:var(--mut)">'+E(it.s.short)+' · '+(ts.i+1)+' из '+ts.list.length+'</small><div class="tfs">'+E(it.q[0])+'</div>';
 if(ts.ans===null)h+='<div class="tfb"><button class="btn g" data-a="1">Верю</button><button class="btn r" data-a="0">Не верю</button></div>';
 else{var r=ts.ans===it.q[1];h+='<div class="ex"><b>'+(r?'Верно! ':'Ошибка. ')+(it.q[1]?'Это правда.':'Это неправда.')+'</b> '+E(it.q[2]||'')+'</div><div class="row"><button class="btn" id="nx">Дальше →</button></div>'}
 M.innerHTML=h+'</div>';bindChips();
 [].forEach.call(M.querySelectorAll('.tfb .btn'),function(b){b.onclick=function(){ts.ans=+b.dataset.a;if(ts.ans===it.q[1]){ts.ok++;st.k[it.k]=1}else delete st.k[it.k];save();draw()}});
 var nx=document.getElementById('nx');if(nx){nx.onclick=function(){ts.i++;ts.ans=null;draw()};nx.focus()}}

draw();
})();
