{
const KEY='dv-vostok';
let st={sc:{},tab:'learn',done:{},cc:'eg'};
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.sc)st=Object.assign(st,v)}catch(e){}
if(!st.done)st.done={};
const save=()=>{st.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){};if(window.PG_SAVE)window.PG_SAVE(st)};
const $=id=>document.getElementById(id);
const sc=id=>st.sc[id]||0;
const byId=id=>I.find(x=>x.id===id);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>{const w=a.map(x=>4-sc(x.id)),t=w.reduce((s,v)=>s+v,0);let r=Math.random()*t;for(let i=0;i<a.length;i++){r-=w[i];if(r<=0)return a[i]}return a[a.length-1]};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const first=s=>{const m=s.match(/^.*?[.!?](\s|$)/);return m?m[0].trim():s};
const dots=id=>`<span class="dots" aria-label="${sc(id)} из 3">${[0,1,2].map(i=>`<i class="${i<sc(id)?'f':''}"></i>`).join('')}</span>`;
const LET='АБВГ';
const IN=I.filter(NEED),ALL=IN.length;
const GR=[x=>x.k==='p'||x.k==='l',x=>x.k==='w',x=>x.k==='e'||x.k==='z',x=>x.k==='n'||x.k==='m'];
function bump(id,ok){st.sc[id]=ok?Math.min(3,sc(id)+1):Math.max(0,sc(id)-1);save();prog()}
function prog(){
 const n=IN.filter(x=>sc(x.id)>=3).length;
 $('pn').textContent=n;$('pt').textContent=ALL;
 $('rg').setAttribute('stroke-dasharray',(2*Math.PI*31*n/ALL).toFixed(1)+' 999');
 GR.forEach((g,i)=>{const a=IN.filter(g),d=a.filter(x=>sc(x.id)>=3).length;$('b'+(i+1)).style.width=(100*d/a.length)+'%';$('c'+(i+1)).textContent=d+'/'+a.length});
}
const cname=c=>C[c].n,cs=c=>C[c].s;
const tag=c=>`<span class="tag ${c==='rim'?'sp':''}">${c==='rim'?'Ловушка: не Восток':cs(c)}${C[c].star?' ★':''}</span>`;
const cellTxt=c=>{const [a,b]=C[c].cell;return `между параллелями ${a}° и ${a+20}° с. ш. и меридианами ${b}° и ${b+20}° в. д`};

/* ---------- карта ---------- */
const P=(la,lo)=>{const r=PRJ.R0-PRJ.k*la,th=(lo-80)*PRJ.n*Math.PI/180;return [PRJ.px+r*Math.sin(th),PRJ.py+r*Math.cos(th)]};
const pth=pts=>pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
function cellPts(la,lo){const p=[];for(let x=lo;x<=lo+20;x+=2)p.push(P(la,x));for(let x=lo+20;x>=lo;x-=2)p.push(P(la+20,x));return p}
const CELLS=[];for(const la of [0,20,40])for(let lo=0;lo<=140;lo+=20)CELLS.push([la,lo]);
const okCells=c=>[C[c].cell,...C[c].ok];
const inCells=(c,la,lo)=>okCells(c).some(q=>q[0]===la&&q[1]===lo);
function mapHTML(o){o=o||{};
 let g='';
 for(let lo=-20;lo<=180;lo+=20){const p=[];for(let la=-10;la<=85;la+=2)p.push(P(la,lo));g+=`<path class="gl" d="${pth(p)}"/>`}
 for(const la of [0,20,40,60,80]){const p=[];for(let lo=-40;lo<=200;lo+=2)p.push(P(la,lo));g+=`<path class="gl ${la===0?'eq':''}" d="${pth(p)}"/>`}
 let lab='';
 for(const la of [20,40,60]){const [x,y]=P(la,13);if(x>2&&y>8)lab+=`<text class="lab" x="${x+4}" y="${y-4}">${la}° с. ш.</text>`}
 for(let lo=20;lo<=140;lo+=20){const [x,y]=P(10,lo);if(x>8&&x<588&&y<455)lab+=`<text class="lab" x="${x+3}" y="${y}">${lo}° в. д.</text>`}
 let cells='';
 CELLS.forEach(([la,lo])=>{let cls='cell';const m=(o.mark||[]).find(q=>q[0]===la&&q[1]===lo);if(m)cls+=' '+m[2];
  cells+=`<path class="${cls}" data-la="${la}" data-lo="${lo}" d="${pth(cellPts(la,lo))}Z"/>`});
 let names='';
 (o.names||[]).forEach(([la,lo,txt])=>{const [x,y]=P(la+10,lo+10);const ln=txt.split('\n');names+=`<text class="cn" x="${x.toFixed(0)}" y="${(y-(ln.length-1)*8).toFixed(0)}" text-anchor="middle">${ln.map((t,i)=>`<tspan x="${x.toFixed(0)}" dy="${i?16:0}">${t}</tspan>`).join('')}</text>`});
 return `<div class="map ${o.hit?'':'nohit'}" ${o.id?`id="${o.id}"`:''}><img src="img/karta.png" alt="Контурная карта Евразии" width="638" height="462"><svg viewBox="0 0 638 462">
 <defs><pattern id="hy" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="rgba(63,125,37,.18)"/><line x1="0" y1="0" x2="0" y2="7" stroke="#3f7d25" stroke-width="2.5"/></pattern>
 <clipPath id="fr"><rect x="6" y="6" width="623" height="449"/></clipPath><pattern id="ha" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="rgba(154,106,31,.12)"/><line x1="0" y1="0" x2="0" y2="7" stroke="#9a6a1f" stroke-width="1.5"/></pattern></defs>
 <g clip-path="url(#fr)">${cells}${g}</g>${lab}${names}</svg></div>`}
function bindMap(el,fn){el.querySelectorAll('.cell').forEach(p=>p.onclick=()=>fn(+p.dataset.la,+p.dataset.lo))}
const showCells=(c,extra)=>[...(extra||[]),[...C[c].cell,'show'],...C[c].ok.map(q=>[...q,'a'])];

/* ---------- объяснение пункта ---------- */
const fx=x=>x.f?`<div class="fx">${x.f.map(p=>`<div class="pt"><b>${p[0]}</b><small>${p[1]}</small></div>`).join('<em>+</em>')}</div>`:'';
const APIC=['w_zikkurat','w_konfuc','w_bessm','w_purpur','w_shahmaty','w_konnica','w_zoroastr','w_osiris','w_termy','w_kolena','w_ishtar','w_zapovedi','e_kir','e_tutmos','e_persepol','e_david','e_hamm','e_afrika','w_alfavit','w_porogi','w_gilgamesh','w_shelk','e_budda','e_stena','e_tiglat','e_varny','e_solomon','n_eg','n_sh','n_vv','n_as','n_fn','n_pl','n_ps','n_in','n_kt','z_pokr','e_sady','e_cin','e_heops'],ASAME={e_gilg:'w_gilgamesh',e_purpur:'w_purpur'};
const apic=x=>{const id=ASAME[x.id]||x.id;return APIC.includes(id)?`<img class="pic" src="img/a/${id}.jpg?v=2" alt="" style="margin-bottom:10px">`:''};
const legH=x=>{let t=LEG[x.id]||x.x;[...new Set([...x.x.matchAll(/<b>(.*?)<\/b>/g)].map(m=>m[1]))].forEach(w=>{t=t.replace(new RegExp('(^|[^А-Яа-яЁё])('+w+')(?![А-Яа-яЁё])','g'),'$1<b>$2</b>')});return t};
function art(x){
 if(x.k==='z')return `<div class="art">${apic(x)}<div class="hint">Земляк из Новосибирска</div><div class="big">${x.t}</div><div class="hint">${x.y}</div></div>`;
 if(x.k==='p')return `<div class="art"><img class="pic" src="${x.img}" alt="${x.t}"></div>`;
 if(x.k==='l')return `<div class="art"><div class="quote">${legH(x)}</div><div class="hint">Отрывок из легенды</div></div>`;
 if(x.k==='w')return `<div class="art">${apic(x)}<div class="hint">Понятие</div><div class="word">${cap(x.t)}</div>${fx(x)}</div>`;
 if(x.k==='e')return `<div class="art">${apic(x)}<div class="hint">Событие</div><div class="big">${x.t}</div>${fx(x)}</div>`;
 if(x.k==='n')return `<div class="art">${apic(x)||'<div class="ico" aria-hidden="true">🌾</div>'}<div class="big">Природа → занятия</div><div class="hint">Как природа повлияла на занятия жителей</div></div>`;
 if(x.k==='m')return `<div class="art" style="width:100%">${mapHTML({mark:showCells(x.c),names:[[...C[x.c].cell,cs(x.c)]]})}<div class="legend"><span>Зелёная штриховка — главная клетка</span>${C[x.c].ok.length?'<span>Жёлтая — тоже засчитают</span>':''}</div></div>`}
function body(x){if(x.k==='z')return `<div class="word" style="font-size:clamp(24px,4vw,32px)">${x.t}</div><span class="tag">Новосибирск</span><p class="lbl" style="margin-top:12px">Кто это</p><div class="def">${x.t} (${x.y}) — ${x.s}.</div><p class="lbl" style="margin-top:12px">Чем известен (2–3 факта)</p><ol class="facts">${x.fa.map(f=>`<li>${f}</li>`).join('')}</ol><div class="mem"><p class="lbl">Запоминалка</p><p>${x.m}</p></div>`;const c=C[x.c];
 const head=x.k==='w'||x.k==='e'?`<p class="lbl">Тема</p><div class="big">${x.c==='rim'?'Ни одна тема: это Древний Рим':cap(cname(x.c))}</div>${tag(x.c)}`:`<div class="word" style="font-size:clamp(24px,4vw,32px)">${x.k==='n'||x.k==='m'?cname(x.c):cap(x.t)}</div>${tag(x.c)}`;
 const mem=t=>`<div class="mem"><p class="lbl">Запоминалка</p><p>${t}</p></div>`;
 if(x.k==='p'||x.k==='l')return head+`<div class="def">${x.d}</div>`+mem(x.m);
 if(x.k==='w')return head+`<div class="def">${cap(x.t)} — ${x.d}</div>`+mem(x.m);
 if(x.k==='e')return head+`<p class="lbl" style="margin-top:12px">Факты для рассказа (нужно хотя бы два)</p><ol class="facts">${x.fa.map(f=>`<li>${f}</li>`).join('')}</ol>`+mem(x.m);
 if(x.k==='n')return head+`<p class="lbl" style="margin-top:12px">Где</p><p class="plain">${cap(c.w)}.</p><div class="def">${c.nat}</div>`+mem(c.nm);
 if(x.k==='m')return head+`<p class="lbl" style="margin-top:12px">Где</p><p class="plain">${cap(c.w)}.</p><div class="def">Штрихуем клетку ${cellTxt(x.c)}.</div><p class="plain">${c.mh}</p>`+mem('Считай столбики от Средиземного моря вправо: 1-й — Египет, Финикия, Палестина; 2-й — Междуречье (Шумер, Вавилония, Ассирия) и Персия; 3-й — Индия; 4-й пустой (горы); 5-й — Китай. Все — между параллелями 20° и 40°.')}

/* ---------- вопросы ---------- */
function cOpts(x){
 if(x.c==='rim')return shuf(['rim',...shuf(ORDER).slice(0,3)]);
 const t=x.v!=null?V[x.v].t:null;
 if(t&&t.includes(x.c))return t.slice();
 return shuf([x.c,...NEAR[x.c]]);
}
const optLabel=(c,t)=>t?`${LET[t.indexOf(c)]}) ${cname(c)}`:cap(cname(c));
/* q: {x, part, html, opts:[{h,ok}], small, map} */
function makeQ(id){
 const [qid,part]=id.split('|'),x=byId(qid);
 if(x.k==='z'){if(part==='2'){const o=shuf([{h:shuf(x.fa)[0],ok:true},...shuf(x.nf).slice(0,3).map(h=>({h,ok:false}))]);return {x,top:'Земляк',html:`Какой факт про <b>${x.ta}</b> верный?`,small:1,opts:o}}
  const o=shuf([{h:x.s,ok:true},...x.ns.map(h=>({h,ok:false}))]);return {x,top:'Земляк',html:`Чем известен наш земляк <b>${x.t}</b>?`,small:1,opts:o}}
 if(x.k==='m')return {x,map:1,html:`<b>${cap(cname(x.c))}</b>: нажми на клетку, которую надо заштриховать.`,top:'Карта'};
 if(x.k==='n'){const o=shuf([x.c,...NEAR[x.c]]);return {x,top:'Природа',html:`Как природа повлияла на занятия жителей? <b>${cname(x.c)}</b>`,small:1,opts:o.map(c=>({h:C[c].ns,ok:c===x.c}))}}
 if(part==='2'&&x.k==='w'){const o=shuf([x,...shuf(I.filter(z=>z.k==='w'&&z!==x)).slice(0,3)]);return {x,top:'Объясни слово',html:`Что значит «${x.t}»?`,small:1,opts:o.map(z=>({h:cap(first(z.d)),ok:z===x}))}}
 if(part==='2'&&x.k==='e'){const others=shuf(I.filter(z=>z.k==='e'&&z.c!==x.c)).slice(0,3).map(z=>shuf(z.fa)[0]);const o=shuf([{h:shuf(x.fa)[0],ok:true},...others.map(h=>({h,ok:false}))]);return {x,top:'Факты',html:`Какой факт подходит к событию «${x.t}»?`,small:1,opts:o}}
 const vt=x.v!=null&&V[x.v].t.includes(x.c)?V[x.v].t:null,o=cOpts(x);
 const pr={p:'К какой теме относится эта иллюстрация?',l:'К какой теме относится легенда?',w:`К какой теме относится слово «${x.t}»?`,e:`К какой теме относится событие: «${x.t}»?`}[x.k];
 const pre=x.k==='p'?`<img class="pic" src="${x.img}" alt="" style="max-height:260px;margin-bottom:12px">`:x.k==='l'?`<div class="quote" style="margin-bottom:12px">${legH(x)}</div>`:'';
 return {x,top:{p:'Картинка',l:'Легенда',w:'Слово',e:'Событие'}[x.k],html:pre+pr,opts:o.map(c=>({h:optLabel(c,vt),ok:c===x.c}))};
}
/* рисует вопрос в el; done(ok) вызывается после ответа */
function renderQ(el,q,extraTop,done){
 const fbId='fb'+Math.random().toString(36).slice(2,7);
 const head=`<div class="qtop"><span>${q.top}</span><span>${extraTop||''}</span></div><div class="qq">${q.html}</div>`;
 if(q.map){
  el.innerHTML=head+mapHTML({hit:1,id:'qm_'+fbId})+`<div class="fb" id="${fbId}"></div>`;
  let ans=0;bindMap($('qm_'+fbId),(la,lo)=>{if(ans)return;ans=1;const ok=inCells(q.x.c,la,lo);
   const m=$('qm_'+fbId);m.outerHTML=mapHTML({mark:showCells(q.x.c,ok?[]:[[la,lo,'n']]),names:[[...C[q.x.c].cell,cs(q.x.c)]]});
   $(fbId).innerHTML=`<p class="msg ${ok?'y':'n'}">${ok?(la===C[q.x.c].cell[0]&&lo===C[q.x.c].cell[1]?'Верно!':'Засчитают, но главная клетка — зелёная.'):'Не та клетка. Правильная заштрихована зелёным.'}</p><p class="plain">${C[q.x.c].mh}</p>`;
   done(ok,fbId)});
  return}
 el.innerHTML=head+`<div class="opts ${q.small?'':'w'}">${q.opts.map((o,i)=>`<button class="opt ${q.small?'sm':''}" data-i="${i}">${o.h}</button>`).join('')}</div><div class="fb" id="${fbId}"></div>`;
 let ans=0;el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(ans)return;ans=1;const ok=q.opts[+b.dataset.i].ok;
  el.querySelectorAll('.opt').forEach((c,i)=>{if(q.opts[i].ok)c.classList.add('y');else if(c===b)c.classList.add('n')});
  done(ok,fbId)});
}
const explain=x=>{if(x.k==='z')return `<div class="def">${x.t} — ${x.s}.</div><ol class="facts">${x.fa.map(f=>`<li>${f}</li>`).join('')}</ol><div class="mem"><p class="lbl">Запоминалка</p><p>${x.m}</p></div>`;const c=C[x.c];
 if(x.k==='n')return `<div class="def">${cname(x.c)}: ${c.nat}</div><div class="mem"><p class="lbl">Запоминалка</p><p>${c.nm}</p></div>`;
 if(x.k==='m')return '';
 if(x.k==='e')return `<div class="def">${cap(x.t)} — ${cname(x.c)}.</div><ol class="facts">${x.fa.map(f=>`<li>${f}</li>`).join('')}</ol><div class="mem"><p class="lbl">Запоминалка</p><p>${x.m}</p></div>`;
 if(x.k==='w')return `<div class="def">${cap(x.t)} — ${x.d} <b>(${x.c==='rim'?'Древний Рим':cs(x.c)})</b></div><div class="mem"><p class="lbl">Запоминалка</p><p>${x.m}</p></div>`;
 return `<div class="def">${x.t}: ${x.d} <b>(${cs(x.c)})</b></div><div class="mem"><p class="lbl">Запоминалка</p><p>${x.m}</p></div>`};

/* ---------- вкладки ---------- */
function tab(t){if(t==='rz')t='learn';if(t!=='learn'&&t!=='rz'&&!st.done.FIN)t='learn';st.tab=t;save();
 document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));
 ['learn','rz','quiz','exam','map','cards'].forEach(s=>$(s).hidden=s!==t);if(t==='rz')rzr();
 if(t==='learn'&&!L&&!lresume())lmenu();if(t==='quiz'&&!qz)nq();if(t==='exam'&&!EX)estart(0);if(t==='map')mstart();if(t==='cards')cards()}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
function locks(){const open=!!st.done.FIN;document.querySelectorAll('.tabs button').forEach(b=>{if(b.dataset.t==='learn'||b.dataset.t==='rz')return;b.classList.toggle('lk',!open);b.title=open?'':'Откроется после обучения'})}

/* ---------- уроки ---------- */
let L=null,LT=0;
const FIN={id:'FIN',t:'Итоговая проверка'};
function finItems(){const k=(kind,n)=>shuf(IN.filter(x=>x.k===kind)).slice(0,n).map(x=>x.id);return shuf([...k('p',8),...k('l',3),...k('w',6),...k('e',6),...k('n',2),...k('m',2),...k('z',1)])}
const nextL=()=>LS.find(l=>!st.done[l.id])||(st.done.FIN?null:FIN);
const qlist=it=>shuf(it.flatMap(id=>{const x=byId(id);return x.k==='w'&&x.c!=='rim'||x.k==='e'||x.k==='z'?[id,id+'|2']:[id]}));
function lmenu(){L=null;locks();
 const nx=nextL(),all=[...LS,FIN],started=Object.keys(st.done).length>0;
 $('lz').innerHTML=`<div class="qbox" style="max-width:none;margin-bottom:16px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between">
  <div><b style="font:700 22px Lora,serif">${nx?(started?'Продолжаем обучение':'Начнём обучение'):'Обучение пройдено!'}</b><p class="hint" style="margin:4px 0 0">${nx?'Дальше: '+nx.t:'Теперь открыты все вкладки: «Проверь себя», большой тест, карта и шпаргалка.'}</p></div>
  <button class="btn pri" id="go" style="font-size:18px;padding:12px 26px">${nx?(started?'Продолжить →':'Начать →'):'Тренироваться →'}</button></div>
 <div class="lessons">${all.map((l,i)=>{const ok=st.done[l.id],cur=l===nx;
  return `<div class="les ${ok?'ok':''} ${cur?'nx':''}" style="${!ok&&!cur?'opacity:.55':''}"><span class="n">${ok?'✓':l===FIN?'★':i+1}</span><span><b>${l.t}${l.c&&C[l.c].star?' <span class="star">★</span>':''}</b><small>${ok?'пройдено':cur?'следующий шаг':'откроется позже'}</small></span></div>`}).join('')}</div>`;
 $('go').onclick=()=>nx?(lresume()||lstart(nx)):tab('quiz');
}
const top=()=>window.scrollTo({top:$('learn').offsetTop-10});
const lessonById=id=>id==='FIN'?FIN:LS.find(l=>l.id===id);
const qFor=id=>{const x=byId(id);return x.k==='w'&&x.c!=='rim'||x.k==='e'||x.k==='z'?[id,id+'|2']:[id]};
function lsave(){st.cur=L?{id:L.l.id,ph:L.ph,i:L.i,it:L.it,aq:L.aq,q:L.q,tot:L.tot,ok:L.ok}:null;save()}
function lresume(){const c=st.cur;if(!c||st.done[c.id])return false;const l=lessonById(c.id);if(!l)return false;L=Object.assign({},c,{l});lshow();return true}
function lstart(l){const fin=l===FIN;const q=fin?finItems():[];L={l,ph:fin?'check':'learn',i:0,it:fin?q:l.it,aq:[],q,tot:q.length,ok:0};lshow();top()}
function lshow(){const {l}=L,n=L.it.length;lsave();
 const headBar=(t,r,p)=>`<div class="ltop"><b style="color:var(--ink);font-size:18px">${t}</b><span>${r}</span></div><div class="bar"><i style="width:${p}%"></i></div>`;
 if(L.ph==='learn'){const x=byId(L.it[L.i]);
  $('lz').innerHTML=headBar(l.t,`Шаг ${L.i+1} из ${n}`,100*L.i/n)+`<div class="lv">${art(x)}<div>${body(x)}<div class="ctl"><button class="btn pri" id="lf">Понял, проверь меня →</button></div></div></div>`;
  $('lf').onclick=()=>{L.ph='ask';L.aq=qFor(L.it[L.i]);lshow();top()};
  return}
 if(L.ph==='ask'){
  if(!L.aq.length){if(L.i<n-1){L.i++;L.ph='learn'}else{L.ph='check';L.q=qlist(L.it);L.tot=L.q.length;L.ok=0}lshow();top();return}
  const id=L.aq[0],q=makeQ(id);
  $('lz').innerHTML=headBar(l.t,`Шаг ${L.i+1} из ${n}: проверка`,100*(L.i+.5)/n)+`<div class="qbox" style="max-width:none" id="lqb"></div>`;
  renderQ($('lqb'),q,'',(ok,fb)=>{bump(q.x.id,ok);L.aq.shift();if(!ok)L.aq.push(id);lsave();
   $(fb).insertAdjacentHTML('beforeend',`${q.map?'':`<p class="msg ${ok?'y':'n'}">${ok?'Верно!':'Ошибка. Прочитай ещё раз и ответь снова.'}</p>`}${ok||q.map?'':(q.x.k==='p'||q.x.k==='l'?`<div class="lv" style="padding:14px">${art(q.x)}<div>${explain(q.x)}</div></div>`:explain(q.x))}<div class="ctl"><button class="btn pri" id="lnx">Дальше</button></div>`);
   const tk=++LT;$('lnx').onclick=lshow;if(ok&&!q.map)setTimeout(()=>{if(tk===LT&&$('lnx'))lshow()},900)});
  return}
 if(!L.q.length){st.done[l.id]=1;L=null;lsave();locks();const nx=nextL(),fin=l===FIN;
  $('lz').innerHTML=`<div class="qbox" style="text-align:center;max-width:none"><div class="word" style="color:var(--ok)">${fin?'Обучение пройдено!':'Урок пройден!'}</div>${fin?'<p>Теперь открыты все вкладки. Попробуй большой тест!</p>':'<p>Молодец! Следующий урок открылся.</p>'}<div class="ctl" style="justify-content:center">${nx?`<button class="btn pri" id="ln" style="font-size:18px;padding:12px 26px">Дальше: ${nx.t} →</button>`:`<button class="btn pri" id="lq">Большой тест →</button>`}</div></div>`;
  if(nx)$('ln').onclick=()=>lstart(nx);else $('lq').onclick=()=>tab('exam');top();return}
 const id=L.q[0],q=makeQ(id),done=L.tot-L.q.length;
 $('lz').innerHTML=headBar(l===FIN?l.t:l.t+': повторяем весь урок',`Осталось: ${L.q.length}`,100*done/L.tot)+`<div class="qbox" style="max-width:none" id="lqb"></div>`;
 renderQ($('lqb'),q,'',(ok,fb)=>{bump(q.x.id,ok);L.q.shift();if(ok)L.ok++;else L.q.push(id);lsave();
  $(fb).insertAdjacentHTML('beforeend',`${q.map?'':`<p class="msg ${ok?'y':'n'}">${ok?'Верно!':'Ошибка. Прочитай ещё раз, этот вопрос вернётся в конце.'}</p>`}${ok||q.map?'':(q.x.k==='p'||q.x.k==='l'?`<div class="lv" style="padding:14px">${art(q.x)}<div>${explain(q.x)}</div></div>`:explain(q.x))}<div class="ctl"><button class="btn pri" id="lnx">Дальше</button></div>`);
  const tk=++LT;$('lnx').onclick=lshow;if(ok&&!q.map)setTimeout(()=>{if(tk===LT&&$('lnx'))lshow()},900)});
}

/* ---------- проверь себя ---------- */
let qz=null,qm='all',streak=0;
const QF={all:()=>true,p:x=>x.k==='p'||x.k==='l',w:x=>x.k==='w',e:x=>x.k==='e'||x.k==='z',nm:x=>x.k==='n'||x.k==='m'};
function nq(){const x=pick(IN.filter(QF[qm]));const two=(x.k==='w'&&x.c!=='rim'||x.k==='e'||x.k==='z')&&Math.random()<.5;qz=makeQ(x.id+(two?'|2':''));
 renderQ($('qbox'),qz,`Подряд верно: <b>${streak}</b> · ${dots(x.id)}`,(ok,fb)=>{bump(x.id,ok);streak=ok?streak+1:0;
  $(fb).insertAdjacentHTML('beforeend',`${qz.map?'':`<p class="msg ${ok?'y':'n'}">${ok?'Верно!':'Не совсем.'}</p>`}${explain(x)}<div class="ctl"><button class="btn pri" id="qn">Следующий вопрос</button></div>`);
  $('qn').onclick=nq})}
document.querySelectorAll('#qm button').forEach(b=>b.onclick=()=>{qm=b.dataset.m;document.querySelectorAll('#qm button').forEach(c=>c.setAttribute('aria-pressed',c===b));nq()});

/* ---------- пробная проверочная ---------- */
let EX=null;
function estart(v){const vr=V[v];EX={v,pics:shuf(vr.pics),a1:{},c1:0,a2:null,c2:0,topic:null,w:null,wm:null,wopts:null,ev:null,ef:[],efopts:null,ec:0,map:null,nat:null,natopts:null,zm:null,zf:[],zfopts:null,zc:0};
 document.querySelectorAll('#ev button').forEach(c=>c.setAttribute('aria-pressed',+c.dataset.v===v));erender()}
document.querySelectorAll('#ev button').forEach(b=>b.onclick=()=>estart(+b.dataset.v));
function erender(){const E=EX,vr=V[E.v],T=vr.t,L4=c=>LET[T.indexOf(c)];
 const topicsS=`<div class="topics">${T.map((c,i)=>`<span>${LET[i]}) ${cname(c)}${C[c].star?' <span class="star">★</span>':''}</span>`).join('')}</div>`;const topics=`<div class="topics">${T.map((c,i)=>`<span>${LET[i]}) ${cname(c)}</span>`).join('')}</div>`;
 const letters=(name,cur,checked,right)=>`<div class="letters">${LET.split('').map(l=>`<button data-n="${name}" data-l="${l}" aria-pressed="${cur===l}" class="${checked&&l===right?'y':checked&&cur===l&&l!==right?'n':''}">${l}</button>`).join('')}</div>`;
 let h='';
 /* 1 */
 const r1=E.pics.filter(id=>E.a1[id]===L4(byId(id).c)).length;
 h+=`<div class="task"><h3>1. Иллюстрации</h3><p class="plain">Каждая иллюстрация относится к одной из тем. К каждой теме подбери по одной иллюстрации.</p>${topics}<div class="pgrid">${E.pics.map((id,i)=>{const x=byId(id);return `<figure><img src="${x.img}" alt="Иллюстрация ${i+1}"><figcaption>${i+1})${E.c1?` <b>${x.t}</b>`:''}</figcaption>${letters('p'+id,E.a1[id],E.c1,L4(x.c))}</figure>`}).join('')}</div>
 ${E.c1?`<p class="res">Верно ${r1} из 4.</p>`:`<div class="ctl"><button class="btn pri" id="ec1" ${Object.keys(E.a1).length<4?'disabled':''}>Проверить</button></div>`}</div>`;
 /* 2 */
 const lg=byId(vr.leg);
 h+=`<div class="task"><h3>2. Легенда</h3><p class="plain">Прочитай отрывок из легенды и определи, к какой теме он относится.</p>${topics}<div class="quote">${legH(lg)}</div>${letters('leg',E.a2,E.c2,L4(lg.c))}
 ${E.c2?`<p class="res">${E.a2===L4(lg.c)?'Верно!':'Неверно.'} Ответ: ${L4(lg.c)}.</p><div class="mem"><p class="lbl">Подсказка</p><p>${lg.m}</p></div>`:`<div class="ctl"><button class="btn pri" id="ec2" ${E.a2?'':'disabled'}>Проверить</button></div>`}</div>`;
 /* выбор темы */
 h+=`<div class="task"><h3>Выбери одну страну для следующих частей</h3>${topicsS}<p class="hint">Выбирай страну, про которую знаешь больше всего.</p>${letters('topic',E.topic?L4(E.topic):null,0,'')}</div>`;
 if(E.topic){const c=E.topic,tl=`<p class="hint">Выбранная тема: ${L4(c)}) ${cname(c)}</p>`;
  /* 3 */
  const wx=E.w&&byId(E.w);
  h+=`<div class="task"><h3>3. Слово</h3>${tl}<p class="plain">Выбери слово, которое относится к твоей теме.</p><div class="opts w">${vr.words.map(id=>{const x=byId(id);const cl=E.w?(id===E.w?(x.c===c?'y':'n'):(x.c===c?'y':'')):'';return `<button class="opt ${cl}" data-n="w" data-id="${id}">${cap(x.t)}</button>`}).join('')}</div>`;
  if(wx){if(wx.c!==c)h+=`<p class="msg n" style="color:var(--no);font-weight:800">Это слово к другой теме: ${wx.c==='rim'?'Древний Рим':cs(wx.c)}. Правильное выделено зелёным.</p>`;
   const right=byId(vr.words.find(id=>byId(id).c===c));
   if(!E.wopts)E.wopts=shuf([right,...shuf(I.filter(z=>z.k==='w'&&z!==right)).slice(0,2)]);
   h+=`<p class="plain" style="margin-top:14px"><b>Объясни, что значит «${right.t}»:</b></p><div class="opts">${E.wopts.map(z=>`<button class="opt sm ${E.wm?(z===right?'y':z.id===E.wm?'n':''):''}" data-n="wm" data-id="${z.id}">${cap(first(z.d))}</button>`).join('')}</div>`;
   if(E.wm)h+=`<div class="def" style="margin-top:12px">Как написать ответ: ${cap(right.t)} — ${right.d}</div>`}
  h+=`</div>`;
  /* 4 */
  const ex=E.ev&&byId(E.ev);
  h+=`<div class="task"><h3>4. Событие</h3>${tl}<p class="plain">Выбери событие, которое относится к твоей теме, и расскажи о нём (не меньше двух фактов).</p><div class="opts">${vr.ev.map(id=>{const x=byId(id);const cl=E.ev?(id===E.ev?(x.c===c?'y':'n'):(x.c===c?'y':'')):'';return `<button class="opt sm ${cl}" data-n="ev" data-id="${id}">${x.t}</button>`}).join('')}</div>`;
  if(ex){const right=byId(vr.ev.find(id=>byId(id).c===c));
   if(ex.c!==c)h+=`<p style="color:var(--no);font-weight:800">Это событие к другой теме: ${cs(ex.c)}. Правильное выделено зелёным.</p>`;
   if(!E.efopts){const own=shuf(right.fa).slice(0,3).map(f=>({h:f,ok:1})),oth=shuf(I.filter(z=>z.k==='e'&&z.c!==c)).slice(0,2).map(z=>({h:shuf(z.fa)[0],ok:0}));E.efopts=shuf([...own,...oth])}
   h+=`<p class="plain" style="margin-top:14px"><b>Отметь два факта для рассказа про «${right.t}»:</b></p><div class="opts">${E.efopts.map((f,i)=>{const s=E.ef.includes(i);const cl=E.ec?(f.ok?(s?'y':''):(s?'n':'')):(s?'sel':'');return `<button class="opt sm ${cl}" data-n="ef" data-i="${i}">${f.h}</button>`}).join('')}</div>`;
   if(!E.ec)h+=`<div class="ctl"><button class="btn pri" id="ec4" ${E.ef.length===2?'':'disabled'}>Проверить</button></div>`;
   else h+=`<p class="res">${E.ef.every(i=>E.efopts[i].ok)?'Оба факта верные!':'Не все факты подходят.'}</p><p class="lbl">Пример рассказа</p><ol class="facts">${right.fa.map(f=>`<li>${f}</li>`).join('')}</ol>`}
  h+=`</div>`;
  /* 5 */
  h+=`<div class="task"><h3>5. Контурная карта</h3>${tl}<p class="plain">Заштрихуй одну клетку, в которой полностью или частично располагалась страна из твоей темы.</p>`;
  if(!E.map)h+=mapHTML({hit:1,id:'emap'});
  else{const ok=inCells(c,E.map[0],E.map[1]);h+=mapHTML({mark:showCells(c,ok?[]:[[E.map[0],E.map[1],'n']]),names:[[...C[c].cell,cs(c)]]})+`<p class="res">${ok?'Верно!':'Не та клетка.'}</p><p class="plain">Правильно: ${cellTxt(c)}. ${C[c].mh}</p>`}
  h+=`</div>`;
  /* 6 */
  if(!E.natopts)E.natopts=shuf([c,...NEAR[c]]);
  h+=`<div class="task"><h3>6. Природа и занятия</h3>${tl}<p class="plain">Как природно-климатические условия повлияли на занятия жителей этой страны?</p><div class="opts">${E.natopts.map(z=>`<button class="opt sm ${E.nat?(z===c?'y':z===E.nat?'n':''):''}" data-n="nat" data-c="${z}">${C[z].ns}</button>`).join('')}</div>${E.nat?`<p class="lbl" style="margin-top:12px">Как написать ответ</p><div class="def">${C[c].nat}</div>`:''}</div>`;
  /* 7–8 */
  const zx=I.find(z=>z.k==='z');
  if(!E.zfopts)E.zfopts=shuf([...shuf(zx.fa).slice(0,3).map(f=>({h:f,ok:1})),...shuf(zx.nf).slice(0,2).map(h=>({h,ok:0}))]);
  h+=`<div class="task"><h3>7. Земляк</h3><p class="plain">Укажи одного исторического деятеля — твоего земляка.</p><div class="def">Ответ: ${zx.t} (${zx.y}).</div>
   <h3 style="margin-top:16px">8. Чем известен земляк</h3><p class="plain"><b>Отметь два верных факта про ${zx.ta}:</b></p><div class="opts">${E.zfopts.map((f,i)=>{const s=E.zf.includes(i);const cl=E.zc?(f.ok?(s?'y':''):(s?'n':'')):(s?'sel':'');return `<button class="opt sm ${cl}" data-n="zf" data-i="${i}">${f.h}</button>`}).join('')}</div>`;
  if(!E.zc)h+=`<div class="ctl"><button class="btn pri" id="ec8" ${E.zf.length===2?'':'disabled'}>Проверить</button></div>`;
  else h+=`<p class="res">${E.zf.every(i=>E.zfopts[i].ok)?'Оба факта верные!':'Не все факты подходят.'}</p><p class="lbl">Как написать ответ</p><div class="def">7. ${zx.t}.<br>8. ${zx.fa.join(' ')}</div>`;
  h+=`</div>`;
  const fin=E.c1&&E.c2&&E.wm&&E.ec&&E.map&&E.nat&&E.zc;
  if(fin){const pts=[r1===4,E.a2===L4(lg.c),wx.c===c&&E.wm===byId(vr.words.find(id=>byId(id).c===c)).id,ex.c===c&&E.ef.every(i=>E.efopts[i].ok),inCells(c,E.map[0],E.map[1]),E.nat===c,true,E.zf.every(i=>E.zfopts[i].ok)].filter(Boolean).length;
   h+=`<div class="qbox" style="max-width:none;text-align:center"><div class="word" style="color:${pts>=7?'var(--ok)':'var(--wm)'}">${pts} из 8 частей</div><p>${pts===8?'Отлично, всё верно!':'Посмотри ошибки выше и попробуй ещё раз или другой тест.'}</p><div class="ctl" style="justify-content:center"><button class="btn pri" id="eag">Пройти этот тест заново</button></div></div>`}
 }
 $('ez').innerHTML=h;
 const z=$('ez');
 z.querySelectorAll('.letters button').forEach(b=>b.onclick=()=>{const n=b.dataset.n,l=b.dataset.l;
  if(n.startsWith('p')&&!E.c1){E.a1[n.slice(1)]=l}else if(n==='leg'&&!E.c2){E.a2=l}else if(n==='topic'){const c=T[LET.indexOf(l)];if(c!==E.topic)Object.assign(E,{topic:c,w:null,wm:null,wopts:null,ev:null,ef:[],efopts:null,ec:0,map:null,nat:null,natopts:null})}else return;erender()});
 if($('ec1'))$('ec1').onclick=()=>{E.c1=1;E.pics.forEach(id=>bump(id,E.a1[id]===L4(byId(id).c)));erender()};
 if($('ec2'))$('ec2').onclick=()=>{E.c2=1;bump(vr.leg,E.a2===L4(lg.c));erender()};
 z.querySelectorAll('[data-n=w]').forEach(b=>b.onclick=()=>{if(E.w)return;E.w=b.dataset.id;bump(E.w,byId(E.w).c===E.topic);erender()});
 z.querySelectorAll('[data-n=wm]').forEach(b=>b.onclick=()=>{if(E.wm)return;E.wm=b.dataset.id;erender()});
 z.querySelectorAll('[data-n=ev]').forEach(b=>b.onclick=()=>{if(E.ev)return;E.ev=b.dataset.id;bump(E.ev,byId(E.ev).c===E.topic);erender()});
 z.querySelectorAll('[data-n=ef]').forEach(b=>b.onclick=()=>{if(E.ec)return;const i=+b.dataset.i;if(E.ef.includes(i))E.ef=E.ef.filter(j=>j!==i);else if(E.ef.length<2)E.ef.push(i);erender()});
 if($('ec4'))$('ec4').onclick=()=>{E.ec=1;erender()};
 z.querySelectorAll('[data-n=zf]').forEach(b=>b.onclick=()=>{if(E.zc)return;const i=+b.dataset.i;if(E.zf.includes(i))E.zf=E.zf.filter(j=>j!==i);else if(E.zf.length<2)E.zf.push(i);erender()});
 if($('ec8'))$('ec8').onclick=()=>{E.zc=1;bump('z_pokr',E.zf.every(i=>E.zfopts[i].ok));erender()};
 if($('emap'))bindMap($('emap'),(la,lo)=>{E.map=[la,lo];bump('m_'+E.topic,inCells(E.topic,la,lo));erender()});
 z.querySelectorAll('[data-n=nat]').forEach(b=>b.onclick=()=>{if(E.nat)return;E.nat=b.dataset.c;bump('n_'+E.topic,E.nat===E.topic);erender()});
 if($('eag'))$('eag').onclick=()=>{estart(E.v);window.scrollTo({top:$('exam').offsetTop-10})};
}

/* ---------- карта ---------- */
let mm='game',mq=null,MR=null;
document.querySelectorAll('#mm button').forEach(b=>b.onclick=()=>{mm=b.dataset.m;document.querySelectorAll('#mm button').forEach(c=>c.setAttribute('aria-pressed',c===b));mstart()});
function mstart(){
 if(mm==='all'){const g={};ORDER.forEach(c=>{const k=C[c].cell.join(',');(g[k]=g[k]||[]).push(cs(c))});
  $('mz').innerHTML=mapHTML({mark:ORDER.map(c=>[...C[c].cell,'show']),names:Object.entries(g).map(([k,v])=>[...k.split(',').map(Number),v.join('\n')])})+
  `<div class="mem" style="max-width:640px;margin:14px auto 0"><p class="lbl">Запоминалка</p><p>Все страны — между параллелями 20° и 40°. Считай столбики от Средиземного моря вправо: 1-й (20°–40° в. д.) — Египет, Финикия, Палестина; 2-й (40°–60°) — Шумер, Вавилония, Ассирия, Персия; 3-й (60°–80°) — Индия; 4-й пустой — там горы; 5-й (100°–120°) — Китай.</p></div>`;return}
 if(mm==='run'){if(!MR||!MR.q.length&&MR.end){MR={q:shuf(FOCUS.map(c=>'m_'+c)),err:0,end:0}}
  if(!MR.q.length){MR.end=1;$('mz').innerHTML=`<div class="qbox" style="max-width:700px;margin:0 auto;text-align:center"><div class="word" style="color:${MR.err?'var(--wm)':'var(--ok)'}">${MR.err?'Обе страны найдены, ошибок: '+MR.err:'Египет и Китай без единой ошибки!'}</div><p>${MR.err?'Пройди ещё раз, пока не будет ноль ошибок.':'Карта выучена. Проверь себя завтра ещё раз.'}</p><div class="ctl" style="justify-content:center"><button class="btn pri" id="mra">Ещё раз</button></div></div>`;$('mra').onclick=()=>{MR=null;mstart()};return}
  const id=MR.q[0];mq=makeQ(id);
  $('mz').innerHTML='<div class="qbox" style="max-width:700px;margin:0 auto" id="mqb"></div>';
  renderQ($('mqb'),mq,`Осталось: ${MR.q.length} · ошибок: ${MR.err}`,(ok,fb)=>{bump(id,ok);MR.q.shift();if(!ok){MR.err++;MR.q.push(id)}$(fb).insertAdjacentHTML('beforeend','<div class="ctl"><button class="btn pri" id="mn">Дальше</button></div>');$('mn').onclick=mstart});
  return}
 const ms=IN.filter(z=>z.k==='m'),mn=Math.min(...ms.map(z=>sc(z.id))),x=pick(ms.filter(z=>sc(z.id)===mn));mq=makeQ(x.id);
 $('mz').innerHTML='<div class="qbox" style="max-width:700px;margin:0 auto" id="mqb"></div>';
 renderQ($('mqb'),mq,dots(x.id),(ok,fb)=>{bump(x.id,ok);$(fb).insertAdjacentHTML('beforeend','<div class="ctl"><button class="btn pri" id="mn">Следующая страна</button></div>');$('mn').onclick=mstart});
}

/* ---------- шпаргалка ---------- */
function cards(){
 $('cc').innerHTML=ORDER.map(c=>`<button class="chip" data-c="${c}" aria-pressed="${st.cc===c}">${cs(c)}${C[c].star?' ★':''}</button>`).join('');
 $('cc').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{st.cc=b.dataset.c;save();cards()});
 const c=st.cc,K=C[c],its=k=>I.filter(x=>x.c===c&&x.k===k);
 const it=(x,inner)=>`<div class="it"><b>${cap(x.t)}</b>${dots(x.id)}${inner}</div>`;
 $('cz').innerHTML=`<div class="cgrid">
 <div class="box"><h3 style="margin-top:0">${K.n}</h3><p class="plain"><b>Где:</b> ${K.w}.</p>${mapHTML({mark:showCells(c),names:[[...K.cell,K.s]]})}<p class="plain" style="margin-top:8px"><b>Клетка:</b> ${cellTxt(c)}. ${dots('m_'+c)}</p>
  <p class="lbl">Природа → занятия ${dots('n_'+c)}</p><p class="plain">${K.nat}</p><div class="mem"><p class="lbl">Запоминалка</p><p>${K.nm}</p></div></div>
 <div class="box"><h3 style="margin-top:0">Иллюстрации и легенды</h3><div class="thumbs">${its('p').map(x=>`<figure><img src="${x.img}" alt=""><figcaption>${x.t} ${dots(x.id)}</figcaption></figure>`).join('')}</div>
  ${its('p').map(x=>`<p class="plain" style="margin-top:10px"><b>${x.t}.</b> ${x.d} <span style="color:var(--wm)">${x.m}</span></p>`).join('')}
  ${its('l').map(x=>`<p class="lbl" style="margin-top:12px">${x.t} ${dots(x.id)}</p><div class="quote">${x.x}</div><p class="plain">${x.d} <span style="color:var(--wm)">${x.m}</span></p>`).join('')}
  <h3>Слова</h3>${its('w').map(x=>it(x,`<p>${cap(x.t)} — ${x.d}</p><p class="mm">${x.m}</p>`)).join('')}</div>
 <div class="box" style="grid-column:1/-1"><h3 style="margin-top:0">События и факты для рассказа</h3>${its('e').map(x=>it(x,`<ol class="facts" style="grid-column:1/-1">${x.fa.map(f=>`<li>${f}</li>`).join('')}</ol><p class="mm">${x.m}</p>`)).join('')}</div></div>`;
}

/* ---------- сброс ---------- */
$('rs1').onclick=()=>{$('rs1').hidden=true;$('rs2').hidden=false};$('rsn').onclick=()=>{$('rs2').hidden=true;$('rs1').hidden=false};
$('rsy').onclick=()=>{st={sc:{},tab:'learn',done:{},cc:'eg',cur:null};save();$('rs2').innerHTML='<span class="q">Результат сброшен, начинаем заново…</span>';setTimeout(()=>location.reload(),1500)};

/* ---------- разбор проверочной по шагам ---------- */
let RZ={v:0,i:0,o:0,c:null};
try{if(st.rz)RZ=Object.assign(RZ,st.rz,{o:0})}catch(e){}
document.querySelectorAll('#rv button').forEach(b=>b.onclick=()=>{RZ={v:+b.dataset.v,i:0,o:0,c:null};rzr()});
function rzSteps(v){const vr=V[v],T=vr.t,L4=c=>LET[T.indexOf(c)];
 const opts=FOCUS.filter(c=>T.includes(c));const c=RZ.c&&opts.includes(RZ.c)?RZ.c:opts[0];
 const topicsS=`<div class="topics">${T.map((x,i)=>`<span>${LET[i]}) ${cname(x)}${FOCUS.includes(x)?' <span class="star">★</span>':''}</span>`).join('')}</div>`,topics=`<div class="topics">${T.map((x,i)=>`<span>${LET[i]}) ${cname(x)}</span>`).join('')}</div>`;
 const S=[];
 S.push({h:'Как устроена проверочная',q:`<p class="plain">В начале дан <b>перечень из четырёх тем</b> с буквами А, Б, В, Г. В варианте ${v+1} они такие:</p>${topics}
  <ul class="rzl"><li><b>Задания 1–2</b> — про <b>все четыре</b> темы: узнать картинки и отрывок из легенды.</li>
  <li><b>Задания 3–6</b> — только про <b>одну</b> тему, которую ты выбираешь сам. Перед каждым из них пишешь её букву, и буква везде одинаковая.</li>
  <li><b>Задания 7–8</b> — про земляка из Новосибирска.</li></ul>
  <p class="plain">Сейчас разберём каждое задание: сначала прочитай вопрос и подумай сам, потом нажми «Показать ответ».</p>`,noa:1});
 vr.pics.forEach((id,i)=>{const x=byId(id);
  S.push({h:`Задание 1 · иллюстрация ${i+1} из 4`,q:`<p class="plain"><b>Что просят:</b> к каждой теме подобрать одну из четырёх иллюстраций. Разберём их по одной: к какой теме относится иллюстрация ${i+1}?</p>${topics}<img class="pic" src="${x.img}" alt="Иллюстрация ${i+1}">`,
   a:`<div class="ans">Ответ: <b>${L4(x.c)}) ${cname(x.c)}</b></div><div class="def">${x.t}. ${x.d||''}</div><div class="mem"><p class="lbl">Как узнать</p><p>${x.m}</p></div>`})});
 S.push({h:'Задание 1 · как записать ответ',q:`<p class="plain">В бланке таблица: под каждой буквой темы пишешь <b>номер</b> иллюстрации.</p>`,
  a:`<table class="rzt"><tr>${T.map((x,i)=>`<th>${LET[i]}</th>`).join('')}</tr><tr>${T.map(x=>`<td>${vr.pics.indexOf(vr.pics.find(id=>byId(id).c===x))+1}</td>`).join('')}</tr></table><p class="hint">Номера идут в том порядке, как картинки стоят в проверочной.</p>`});
 const lg=byId(vr.leg);
 S.push({h:'Задание 2 · легенда',q:`<p class="plain"><b>Что просят:</b> прочитать отрывок из легенды и написать букву темы, к которой он относится. Ищи <b>имена богов и героев</b> — они всё выдают.</p>${topics}<div class="quote">${legH(lg)}</div>`,
  a:`<div class="ans">Ответ: <b>${L4(lg.c)}</b> (${cname(lg.c)})</div><div class="def">${lg.d||''}</div><div class="mem"><p class="lbl">Как узнать</p><p>${lg.m}</p></div>`});
 S.push({h:'Выбор темы для заданий 3–6',q:`<p class="plain"><b>Что просят:</b> «Выберите одну тему из перечня, а затем выполните задания 3–6 только по выбранной теме». Тему выбираешь сам, она <b>не обязана</b> совпадать с легендой.</p>${topicsS}<p class="hint">★ — страны, которые мы выучили целиком для заданий 3–6.</p><p class="plain">Какую тему берём?</p>`,
  a:`<div class="ans">Берём <b>${L4(c)}) ${cname(c)}</b> ★</div><p class="plain">Эту страну мы выучили целиком. В заданиях 3, 4, 5 и 6 в строчке «Выбранная тема» пишешь одну и ту же букву: <b>${L4(c)}</b>.</p>${opts.length>1?`<p class="hint">В этом варианте есть и Египет, и Китай. Можно взять любую из них:</p><div class="seg" id="rzc">${opts.map(o=>`<button data-c="${o}" aria-pressed="${o===c}">${cs(o)}</button>`).join('')}</div>`:''}<p class="hint">Остальные слова и события в заданиях 3–4 — про другие страны. Их учить не надо: нужно найти только одно, про свою тему.</p>`});
 const w=byId(vr.words.find(id=>byId(id).c===c));
 S.push({h:`Задание 3 · слово (тема ${L4(c)})`,q:`<p class="plain"><b>Что просят:</b> из списка выбрать <b>одно</b> слово про свою тему и объяснить, что оно значит.</p><div class="quote">${vr.words.map(id=>cap(byId(id).t)).join(', ')}.</div><p class="plain">Какое слово про ${cs(c)}?</p>`,
  a:`${apic(w)}<div class="ans">Ответ: <b>${cap(w.t)}</b></div>${fx(w)}<p class="lbl">Как написать объяснение</p><div class="def">${cap(w.t)} — ${w.d}</div>${w.m?`<div class="mem"><p class="lbl">Запоминалка</p><p>${w.m}</p></div>`:''}`});
 const e=byId(vr.ev.find(id=>byId(id).c===c));
 S.push({h:`Задание 4 · событие (тема ${L4(c)})`,q:`<p class="plain"><b>Что просят:</b> из списка выбрать <b>одно</b> событие про свою тему и рассказать о нём — <b>не меньше двух фактов</b>.</p><div class="quote">${vr.ev.map(id=>byId(id).t).join('; ')}.</div><p class="plain">Какое событие про ${cs(c)}?</p>`,
  a:`${apic(e)}<div class="ans">Ответ: <b>${e.t}</b></div><p class="lbl">Как написать рассказ (хватит двух-трёх фактов)</p><ol class="facts">${e.fa.map(f=>`<li>${f}</li>`).join('')}</ol>${e.m?`<div class="mem"><p class="lbl">Запоминалка</p><p>${e.m}</p></div>`:''}`});
 S.push({h:`Задание 5 · контурная карта (тема ${L4(c)})`,q:`<p class="plain"><b>Что просят:</b> заштриховать на карте <b>одну клетку</b> между линиями (параллелями и меридианами), где была страна. Где ${cs(c)}?</p>${mapHTML({})}`,
  a:`${mapHTML({mark:showCells(c),names:[[...C[c].cell,cs(c)]]})}<div class="ans">Штрихуем клетку ${cellTxt(c)}.</div><div class="mem"><p class="lbl">Как найти</p><p>${C[c].mh}</p></div>`});
 const n=byId('n_'+c);
 S.push({h:`Задание 6 · природа (тема ${L4(c)})`,q:`<p class="plain"><b>Что просят:</b> объяснить, как природа (реки, климат, горы) повлияла на то, чем занимались жители. Схема ответа: <b>какая природа → чем из-за этого занимались</b>.</p>`,
  a:`${apic(n)}<p class="lbl">Как написать ответ</p><div class="def">${C[c].nat}</div><div class="mem"><p class="lbl">Коротко</p><p>${C[c].ns}</p></div>`});
 const z=I.find(q=>q.k==='z');
 S.push({h:'Задания 7–8 · земляк',q:`<p class="plain"><b>Задание 7:</b> назвать одного исторического деятеля из Новосибирска.<br><b>Задание 8:</b> чем он известен, что сделал для города, страны или мира.</p>`,
  a:`${apic(z)}<p class="lbl">Задание 7</p><div class="def">${z.t} (${z.y}).</div><p class="lbl">Задание 8 (2–3 факта)</p><ol class="facts">${z.fa.map(f=>`<li>${f}</li>`).join('')}</ol><div class="mem"><p class="lbl">Запоминалка</p><p>${z.m}</p></div>`});
 S.push({h:`Все ответы варианта ${v+1}`,noa:1,q:`<table class="rzt"><tr><th>1</th><td>${T.map((x,i)=>`${LET[i]} — ${vr.pics.indexOf(vr.pics.find(id=>byId(id).c===x))+1}`).join(', ')}</td></tr>
  <tr><th>2</th><td>${L4(lg.c)} (${cs(lg.c)})</td></tr><tr><th>Тема</th><td>${L4(c)} — ${cs(c)}</td></tr>
  <tr><th>3</th><td>${cap(w.t)} — ${first(w.d)}</td></tr><tr><th>4</th><td>${e.t}: ${e.fa.slice(0,2).join(' ')}</td></tr>
  <tr><th>5</th><td>${cellTxt(c)}</td></tr><tr><th>6</th><td>${C[c].ns}</td></tr><tr><th>7–8</th><td>${z.t}: ${z.fa.slice(1,3).join(' ')}</td></tr></table>
  <p class="plain" style="margin-top:12px">Теперь реши этот вариант сам во вкладке «Пробная проверочная»${st.done.FIN?'':' (она откроется после обучения)'}.</p>`});
 return S}
function rzr(){const S=rzSteps(RZ.v);RZ.i=Math.max(0,Math.min(RZ.i,S.length-1));const s=S[RZ.i];st.rz={v:RZ.v,i:RZ.i,c:RZ.c};save();
 document.querySelectorAll('#rv button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===RZ.v));
 $('rzz').innerHTML=`<div class="task"><p class="hint" style="margin:0 0 6px">Шаг ${RZ.i+1} из ${S.length}</p><div class="rzbar"><i style="width:${100*(RZ.i+1)/S.length}%"></i></div><h3>${s.h}</h3>${s.q}
  ${s.noa?'':RZ.o?`<div class="rza">${s.a}</div>`:`<div class="ctl"><button class="btn pri" id="rzo">Показать ответ</button></div>`}
  <div class="ctl" style="justify-content:space-between;margin-top:16px"><button class="btn" id="rzp" ${RZ.i?'':'disabled'}>← Назад</button>${RZ.i<S.length-1?'<button class="btn pri" id="rzn">Дальше →</button>':RZ.v<2?'<button class="btn pri" id="rzv">Вариант '+(RZ.v+2)+' →</button>':''}</div></div>`;
 if($('rzo'))$('rzo').onclick=()=>{RZ.o=1;rzr()};
 $('rzp').onclick=()=>{RZ.i--;RZ.o=0;rzr();window.scrollTo({top:$('rz').offsetTop-10})};
 if($('rzn'))$('rzn').onclick=()=>{RZ.i++;RZ.o=0;rzr();window.scrollTo({top:$('rz').offsetTop-10})};
 if($('rzv'))$('rzv').onclick=()=>{RZ={v:RZ.v+1,i:0,o:0,c:null};rzr();window.scrollTo({top:$('rz').offsetTop-10})};
 document.querySelectorAll('#rzc button').forEach(b=>b.onclick=()=>{RZ.c=b.dataset.c;rzr()});
}

/* ===== обучение по 7 разделам (2026-12-08) ===== */
/* Обучение «Древний Восток» по 7 разделам (материал всех трёх вариантов проверочной):
   1 картинки (фото из интернета, Викисклад → /webimg/), 2 тексты, 3 понятия, 4 события (+ рассказ о трёх событиях),
   5 карта, 6 природа → занятия (Индия, Египет, Вавилония), 7 Покрышкин.
   Заменяет старые уроки во вкладке «Учим». Прогресс: st.kd (пройденные разделы), st.kc (где остановились). */

const W=id=>'/webimg/'+id;
const fig=(id,cap)=>`<figure><img src="${W(id)}" alt="${cap}" loading="lazy" onerror="this.style.visibility='hidden'"><figcaption>${cap}</figcaption></figure>`;

/* ---------- 1. картинки ---------- */
const KC={
sh:{cues:[['Человечки из камня. Огромные круглые глаза. Руки сложены на груди.','dv_sh1','Шумер молится богам'],
 ['Письмо — маленькие палочки-клинышки, выдавлены на глине.','dv_sh4','Глиняная табличка с письмом'],
 ['Башня-ступеньки из кирпича. Наверху был храм.','dv_sh3','Башня-храм (зиккурат)'],
 ['Картинки из ракушек и синих камешков: люди, ослики, повозки.','dv_sh2','Картинка из ракушек']],
 mem:'Шумер — как «шум»: толпа людей, но все затихли, сложили руки и выпучили глаза.',te:['dv_sht','Арфа с головой быка']},
vv:{cues:[['Ярко-синие ворота из блестящих кирпичей.','dv_vv1','Синие ворота богини Иштар'],
 ['На синей стене шагает лев.','dv_vv2','Лев на синей стене'],
 ['Дракон: голова змеи, лапы льва и орла.','dv_vv4','Дракон бога Мардука'],
 ['Камень с картинкой: царь стоит перед богом.','dv_vv3','Царь перед богом']],
 mem:'Вавилон — синий-синий, как море. По синим стенам ходят львы и драконы.',te:null},
as:{cues:[['Огромный бык с крыльями и головой бородатого человека. Сторожил ворота дворца.','dv_as1','Крылатый бык-сторож'],
 ['Картины, вырезанные на камне. На них войны: воины лезут на стены города.','dv_as3','Воины штурмуют город'],
 ['Царь охотится на львов. Львы в стрелах.','dv_as2','Охота на львов'],
 ['Длинная борода из колечек, как кудряшки.','dv_as4','Царь с бородой-колечками']],
 mem:'Ассирия ≈ «А, сила!» Ассирийцы — силачи: воюют, бьют львов, а бороды у них кудрявые.',te:['dv_ast','Крылатый человек с кудрявой бородой']},
eg:{cues:[['Платок в полоску до плеч и бородка-трубочка. Так одевался фараон.','dv_eg1','Маска фараона'],
 ['Люди нарисованы боком: лицо и ноги смотрят вбок.','dv_eg4','Египетская картинка'],
 ['Боги с головами зверей. У Анубиса голова собаки-шакала.','dv_eg2','Анубис с головой шакала'],
 ['Буквы — маленькие картинки: птички, глаза, змейки.','dv_eg5','Иероглифы на стене'],
 ['Пирамиды.','dv_eg3','Пирамида']],
 mem:'Египет: пирамиды, мумии и платок в полоску. Люди всегда стоят боком.',te:['dv_egt','Сфинкс']},
fn:{cues:[['Цветное стекло: бусы и подвески.','dv_fn1','Стеклянные бусы'],
 ['Корабли. Финикийцы — моряки.','dv_fn2','Корабль'],
 ['Первые буквы — палочки и уголки, а не картинки.','dv_fn3','Каменный гроб с буквами'],
 ['Морские ракушки. Из них делали фиолетовую краску — пурпур.','dv_fn4','Ракушки для краски']],
 mem:'Финикия = море: корабли, ракушки, стекло из морского песка.',te:['dv_fnt','Стеклянная подвеска-голова']},
pl:{cues:[['Мальчик Давид победил великана Голиафа. Это история из Библии.','dv_pl1','Давид и Голиаф'],
 ['Мудрый царь Соломон. Тоже из Библии.','dv_pl3','Суд царя Соломона'],
 ['Старинный свиток с буквами.','dv_pl2','Свиток с Библией'],
 ['Подсвечник на семь свечей — менора.','dv_pl4','Менора']],
 mem:'Видишь историю из Библии — это Палестина.',te:['dv_plt','Моисей с каменными табличками']},
ps:{cues:[['Верх колонны: два быка или два коня смотрят в разные стороны.','dv_ps3','Колонна с быками'],
 ['Длинная очередь людей несёт царю подарки.','dv_ps1','Люди несут подарки'],
 ['Воины с луками в длинных платьях.','dv_ps2','Персидские лучники'],
 ['Человек в кольце с крыльями.','dv_ps4','Знак с крыльями']],
 mem:'Персы — всадники. Поэтому даже колонны у них держат кони и быки.',te:['dv_pst','Колонна с грифонами']},
in:{cues:[['Бог с четырьмя руками танцует в огненном кольце.','dv_in1','Танцующий бог Шива'],
 ['Бог с тремя лицами.','dv_in3','Трёхликий бог'],
 ['Будда сидит, скрестив ноги. Глаза закрыты, он спокоен.','dv_in2','Будда'],
 ['Храм, похожий на круглую горку.','dv_in4','Круглый храм-ступа']],
 mem:'Индия: у богов много рук и много лиц.',te:['dv_int','Бог с головой слона']},
kt:{cues:[['Иероглифы пишут столбиком сверху вниз.','dv_kt4','Свиток с иероглифами'],
 ['Целая армия воинов из глины.','dv_kt1','Глиняная армия'],
 ['Самая длинная стена в мире.','dv_kt2','Великая Китайская стена'],
 ['Бронзовая кастрюля на ножках.','dv_kt3','Бронзовый котёл']],
 mem:'Китай: иероглифы столбиком, глиняные солдаты и Великая стена.',te:['dv_ktt','Бронзовый конь']}};
/* похожие на 12 главных картинок темы: [страна, заголовок, как узнать, [фото, подпись], [фото, подпись]] */
const KS=[
['sh','Глазастые статуи','Огромные глаза, руки на груди, юбка с бахромой.',['dv_s01a','Статуя шумерского чиновника'],['dv_s01b','Правитель шумерского города Лагаш']],
['in','Бог с несколькими лицами и руками','Много рук и много лиц — значит Индия.',['dv_s02a','Брахма с четырьмя лицами'],['dv_s02b','Вишну с четырьмя руками']],
['kt','Император в плоской шапке с подвесками','Шапка-доска, с неё свисают нитки бус. Так выглядел император Китая.',['dv_s03a','Китайские императоры на древнем свитке'],['dv_s03b','Китайский император']],
['ps','Золотая монета с лучником','Монета, на ней бежит или стоит на колене царь с луком. Персидская золотая монета — дарик.',['dv_s04a','Персидская монета с царём-лучником'],['dv_s04b','Серебряная персидская монета с лучником']],
['as','Царь сражается со львом','Каменная картина: царь с кудрявой бородой бьёт льва.',['dv_s05a','Ассирийский царь охотится на львов'],['dv_s05b','Ещё одна ассирийская охота на львов']],
['eg','Фараон в полосатом платке','Платок в полоску до плеч и бородка — так выглядел фараон.',['dv_s06a','Статуя фараона Хафра'],['dv_s06b','Голова фараона Рамсеса II']],
['pl','Силач и лев из Библии','Силач Самсон голыми руками рвёт пасть льву. История из Библии — значит Палестина.',['dv_s07a','Самсон и лев (гравюра)'],['dv_s07b','Самсон и лев (витраж)']],
['ps','Кони и быки на колоннах','Кони и быки из камня. Две головы смотрят в разные стороны.',['dv_s08a','Бык из дворца в Персеполе'],['dv_s08b','Колонна с быками из Персеполя']],
['fn','Стеклянный сосуд с волнами','Стеклянная бутылочка с полосками-волнами, как море.',['dv_s09a','Стеклянная амфора с волнами'],['dv_s09b','Стеклянный флакон с полосками']],
['eg','Папирус с Анубисом и мумией','Люди боком, бог с головой собаки-шакала, мумия, буквы-картинки.',['dv_s10a','Папирус Ани: Анубис'],['dv_s10b','«Книга мёртвых»: Анубис у мумии']],
['kt','Компас-ложка','Ложка из магнитного камня на гладкой пластине. Покрутишь — ручка всегда показывает на юг. Компас придумали в Китае.',['dv_s11c','Древний китайский компас-ложка'],['dv_s11a','Ещё одно китайское изобретение: повозка, человечек на ней всегда показывает на юг']],
['vv','Царь перед богом на камне','Камень с картинкой: царь стоит перед сидящим богом. Рядом письмо-клинышки.',['dv_s12a','Царь перед богом Шамашем (табличка)'],['dv_s12b','Вавилонский камень с картинками']]];
const CIV={eg:['🐫','#c08a1e'],sh:['🏺','#8a5a3b'],vv:['🦁','#2b5fb8'],as:['🏹','#7a4b2a'],fn:['⛵','#7b3fa0'],pl:['📜','#2f7a4f'],ps:['🐎','#b8452b'],in:['🐘','#d06a12'],kt:['🐉','#c0262d']};
const civBadge=c=>`<span class="civ" style="background:${CIV[c][1]}">${CIV[c][0]} ${cname(c).toUpperCase()}</span>`;
const KX=[['dv_sh1','Шумерская статуэтка','sh','Огромные глаза, руки сложены на груди — как у шумерских статуй.'],['dv_in3','Трёхликий бог','in','У бога несколько лиц — как у Брахмы. Много лиц и рук — Индия.'],['dv_as2','Охота на львов','as','Львы в стрелах на каменной картине — царская охота Ассирии.'],['dv_eg1','Маска фараона','eg','Платок в полоску до плеч, на лбу змейка, бородка-трубочка — фараон Египта.'],['dv_ps3','Колонна с быками','ps','Две головы быков смотрят в разные стороны — верх колонны в Персеполе.'],['dv_eg2','Папирус с Анубисом','eg','Люди нарисованы боком, бог с головой шакала — Египет.'],['dv_vv3','Царь перед богиней на камне','vv','Камень с картинкой: царь стоит перед богом — как на камне с законами Хаммурапи.']];
const KG=[['Междуречье','sh','vv','as'],['У Средиземного моря','eg','fn','pl'],['Дальше на восток','ps','in','kt']];

/* ---------- 2. тексты ---------- */
const KSIG={eg:'боги Ра, Осирис, Исида (Изида), Гор, Сет, Анубис, Амон; фараон; Нил; города Фивы, Мемфис; пирамида, мумия, папирус',
 sh:'города Урук, Ур, Лагаш; царь Гильгамеш и его друг Энкиду; боги Ану, Энлиль; глиняные таблички',
 vv:'город Вавилон; бог Мардук, богиня Иштар, бог солнца Шамаш; цари Хаммурапи и Навуходоносор',
 as:'города Ниневия, Ашшур; цари Ашшурбанапал, Тиглатпаласар, Саргон; походы, осады, железное оружие, дань',
 fn:'города Тир, Сидон, Библ; кедр, пурпур, стекло, корабли, колонии (Карфаген), алфавит',
 pl:'Иерусалим; бог Яхве; Моисей, Давид, Голиаф, Соломон, Самсон; филистимляне; израильтяне, Библия',
 ps:'цари Кир, Камбиз, Дарий, Ксеркс; бог Ахура-Мазда, пророк Заратуштра; Персеполь, Сузы; сатрапия, дарик, «бессмертные»',
 in:'боги Брахма, Вишну, Шива; Будда; брахманы, варны, раджа; реки Ганг и Инд; йога, нирвана',
 kt:'реки Хуанхэ и Янцзы; Конфуций; император, «Сын Неба», Цинь Шихуанди; Поднебесная; шёлк, иероглифы',
 rim:'Ромул и Рем, волчица, Юпитер, сенат, консул, термы — это уже Древний Рим, не Восток'};
const KT=[
 ['Царь <b>Урука</b> отправился на край света искать траву бессмертия. Его верный друг <b>Энкиду</b> умер, и царь горько плакал.','sh','Урук и Энкиду — из шумерского эпоса о Гильгамеше.'],
 ['«Если человек выбьет глаз другому человеку, пусть и ему выбьют глаз». Эти законы я, царь, написал, <b>чтобы сильный не притеснял слабого</b>.','vv','Законы «око за око» и «чтобы сильный не притеснял слабого» — законы Хаммурапи, Вавилон.'],
 ['Я разрушил города непокорных, срыл их стены и сжёг огнём. Пленных я угнал в <b>Ниневию</b>, мой великий город.','as','Ниневия — столица Ассирии, а жестокие походы — визитная карточка ассирийских царей.'],
 ['Говорит <b>Дарий</b>-царь: по воле <b>Ахура-Мазды</b> я стал царём. Мою страну я разделил на <b>сатрапии</b>.','ps','Дарий, Ахура-Мазда, сатрапии — всё персидское.'],
 ['Учитель сказал: «Не делай другим того, чего не желаешь себе. <b>Почитай родителей и старших</b>, будь верен государю».','kt','Учитель — это Конфуций, мудрец Китая: уважение к старшим и порядок.'],
 ['Корабли из <b>Тира</b> и <b>Сидона</b> везли на продажу <b>кедровые</b> брёвна, стекло и ткани, окрашенные <b>пурпуром</b>.','fn','Тир и Сидон — финикийские города; кедр, стекло и пурпур — их товары.'],
 ['Юноша вышел против великана-<b>филистимлянина</b>, вложил камень в пращу и попал ему прямо в лоб.','pl','Давид и Голиаф — история из Библии, Палестина.'],
 ['Из уст <b>Брахмы</b> вышли жрецы, из рук — воины, из бёдер — земледельцы и купцы, из ног — слуги.','in','Брахма и четыре <b>варны</b> — Индия.'],
 ['Слава тебе, <b>Нил</b>, приходящий, чтобы оживить страну! Когда ты разливаешься, земля ликует и поля дают хлеб.','eg','Нил и его разливы — Египет.'],
 ['Царевич ушёл из дворца, долго сидел в раздумьях под деревом и стал «<b>просветлённым</b>». Он учил: причина страданий — в желаниях.','in','«Просветлённый» — это Будда, его учение родилось в Индии.'],
 ['Ворота богини <b>Иштар</b> сияли синими кирпичами, по ним шагали львы и драконы бога <b>Мардука</b>.','vv','Иштар и Мардук — Вавилон.'],
 ['Каждое утро великий <b>Ра</b> выплывает на своей ладье на небо, а ночью плывёт по подземной реке и сражается со змеем.','eg','Ра — бог солнца Египта.'],
 ['<b>Сын Неба</b> приказал сжечь все книги, кроме книг о лечении и земледелии, а спорщиков-учёных наказать.','kt','«Сын Неба» — так называли императора Китая; так поступил Цинь Шихуанди.'],
 ['Пророк <b>Заратуштра</b> учил: в мире всегда борются добрый бог света и злой бог тьмы, и человек должен выбрать добро.','ps','Заратуштра и его учение (зороастризм) — Персия.'],
 ['Братья-близнецы, которых выкормила <b>волчица</b>, основали город на семи холмах.','rim','Ромул и Рем с волчицей — это Рим. Ловушка: ни одна из стран Востока!']];

/* ---------- 4. три события: образец рассказа ---------- */
const KE=[
 {id:'e_budda',c:'in',a:['Сиддха́ртха Гаута́ма был сыном индийского раджи (царя) и жил во дворце без забот. Однажды он увидел старика, больного и похороны и понял, что жизнь полна страданий. Он ушёл из дворца искать, как избавить людей от страданий.','После долгих раздумий под деревом он стал Буддой — «просветлённым» — и начал проповедовать: причина страданий — желания; кто откажется от них и будет жить по-доброму, достигнет нирваны (покоя). Так появился буддизм — одна из мировых религий.'],
  y:['Гаутама был сыном индийского раджи и рос во дворце','Он понял, что жизнь полна страданий, когда увидел старика, больного и похороны','Он учил: от страданий спасает отказ от желаний','Его прозвали Буддой, то есть «просветлённым»'],
  n:['Гаутама был египетским жрецом и служил богу Ра','Он учил, что счастье — в богатстве и власти','Свою проповедь он высек на чёрном каменном столбе']},
 {id:'e_tutmos',c:'eg',a:['Фараон Тутмо́с III (XV век до н. э.) совершил 15 военных походов в Сирию и Палестину. В битве при Мегиддо он разбил войско сирийских царей.','Его владения протянулись от реки Евфрат на севере до Нубии на юге. Покорённые народы платили Египту дань золотом, скотом и рабами, и Египет стал самой сильной державой Востока.'],
  y:['Тутмос III совершил 15 походов в Сирию и Палестину','Он победил в битве при Мегиддо','Его владения дошли от Евфрата на севере до Нубии на юге','Покорённые народы платили Египту дань'],
  n:['Тутмос III построил Великую пирамиду в Гизе','Он был царём Ассирии и брал города таранами','Он первым объединил Китай']},
 {id:'e_hamm',c:'vv',a:['Царь Вавилона Хаммура́пи (XVIII век до н. э.) велел высечь свои законы клинописью на высоком столбе из чёрного камня. Наверху столба царь стоит перед богом солнца Шама́шем, а столб поставили так, чтобы все могли узнать законы.','Законы написали, «чтобы сильный не притеснял слабого», но наказания были суровыми: «око за око, зуб за зуб». Например, должника можно было держать в рабстве не больше трёх лет.'],
  y:['Законы высекли клинописью на чёрном каменном столбе','Наверху столба царь стоит перед богом солнца Шамашем','Законы — «чтобы сильный не притеснял слабого»','Наказания строгие: «око за око, зуб за зуб»'],
  n:['Законы написали иероглифами на папирусе','Законы на горе Синай получил Моисей','Законы Хаммурапи запрещали торговлю']}];

/* ---------- 6. природа: образцы ответа и вопросы ---------- */
const KN={
eg:{a:'Египет лежит в долине Нила, вокруг пустыня, дождей почти нет. Каждый год Нил разливался и оставлял на полях плодородный ил. Поэтому египтяне занимались земледелием: выращивали пшеницу и ячмень, рыли каналы, строили дамбы и поднимали воду на поля шадуфом. Из тростника папируса делали материал для письма, а в пустыне добывали камень и золото.',
 q:[['Почему египтяне рыли каналы и поднимали воду на поля шадуфом?','Дождей почти нет, воду можно взять только из Нила',['В Египте круглый год идут дожди','Вокруг Египта густые леса и болота','Так велел бог Мардук']],
    ['Откуда на полях Египта плодородная «чёрная земля»?','Нил разливался и оставлял на полях ил',['Её привозили на кораблях из Финикии','Её приносили муссонные ветры с гор','Её делали из глиняных кирпичей']]]},
in:{a:'В Индии жарко и влажно, высокие Гималаи закрывают её от холодных ветров. В сезон дождей реки Инд и Ганг разливаются, и земля в их долинах плодородна, поэтому индийцы стали земледельцами: выращивали рис, ячмень, хлопок, сахарный тростник. Но большую часть земли покрывали джунгли и болота: их вырубали и осушали под поля. Разводили буйволов, коз и приручали слонов.',
 q:[['Почему индийцам приходилось вырубать и выжигать леса?','Большую часть земли покрывали джунгли и болота',['Вокруг была одна пустыня','Деревья нужны были для пирамид','Так защищались от кочевников']],
    ['Почему в Индии так тепло и всё хорошо растёт?','Гималаи закрывают от холодных ветров, жарко и много дождей',['Рядом холодное море','Там всегда засуха','Нил приносит ил']]]},
vv:{a:'Вавилония находилась в Междуречье, между реками Тигр и Евфрат. Там жарко и мало дождей, но реки разливались и удобряли почву. Поэтому жители занимались земледелием: строили каналы и плотины для полива (о них даже есть статьи в законах Хаммурапи). Леса и камня там нет, поэтому дома и храмы строили из глиняных кирпичей. Вавилон стоял на торговом пути вдоль Евфрата, поэтому жители много торговали.',
 q:[['Почему в Вавилонии дома и храмы строили из глиняных кирпичей?','В Междуречье нет леса и камня, а глины много',['Глиняные кирпичи привозили из Китая','Так велел фараон','Камень был священным, его нельзя было трогать']],
    ['Почему Вавилон стал богатым торговым городом?','Он стоял на большом торговом пути вдоль Евфрата',['Он стоял на берегу океана','Рядом были золотые горы Нубии','Там делали шёлк']]]}};

/* ---------- 7. Покрышкин ---------- */
const KP={a:['<b>Для Новосибирска:</b> наш земляк, родился в Новониколаевске (так раньше назывался Новосибирск) в 1913 году. Его имя носит аэропорт Толмачёво и улица в городе, в Новосибирске стоит его бронзовый бюст.',
 '<b>Для страны:</b> лётчик-истребитель в Великую Отечественную войну. Сбил 59 вражеских самолётов, придумал правило боя «высота — скорость — манёвр — огонь» и учил ему молодых лётчиков. Первым в стране стал трижды Героем Советского Союза. После войны — маршал авиации, руководил ДОСААФ, где молодёжь учили лётному делу.',
 '<b>Для мира:</b> помог победить фашизм во Второй мировой войне.'],
 ans:'Александр Иванович Покрышкин (1913–1985) родился в Новосибирске. Во время Великой Отечественной войны он был лётчиком-истребителем, сбил 59 вражеских самолётов и придумал правило боя «высота — скорость — манёвр — огонь». Он первым в стране стал трижды Героем Советского Союза и помог победить фашизм. Его имя носит аэропорт Новосибирска Толмачёво.',
 q:[['Какое правило воздушного боя придумал Покрышкин?','«Высота — скорость — манёвр — огонь»',['«Око за око, зуб за зуб»','«Не делай другим того, чего не желаешь себе»','«Пришёл, увидел, победил»']],
    ['Как Новосибирск хранит память о Покрышкине?','Его имя носит аэропорт Толмачёво, есть улица и бюст',['Его именем назвали реку Обь','В его честь построили Академгородок','Его портрет на всех монетах']],
    ['В чём вклад Покрышкина для всего мира?','Он помог победить фашизм во Второй мировой войне',['Он первым полетел в космос','Он изобрёл самолёт','Он открыл Америку']]]};

/* ---------- сборка шагов ---------- */
const civOpts=c=>c==='rim'?['rim','eg','vv','kt']:[c,...NEAR[c]];
const cq=(top,html,c,ex)=>({q:{top,html,opts:civOpts(c).map(z=>({h:cap(cname(z)),ok:z===c}))},ex});
const tq=(top,html,a,no,ex)=>({q:{top,html,small:1,opts:[{h:a,ok:true},...no.map(h=>({h,ok:false}))]},ex});
const lv=x=>`<div class="lv" style="padding:0;border:0">${art(x)}<div>${body(x)}</div></div>`;
const civCard=c=>{const k=KC[c];return `<div class="cues">${k.cues.map(q=>`<div class="cue"><img src="${W(q[1])}" alt="${q[2]}" loading="lazy" onerror="this.style.visibility='hidden'"><small>${q[2]}</small><b>👀 ${q[0]}</b></div>`).join('')}</div>
 <div class="mem" style="font-size:18px"><p class="lbl">Запоминалка</p><p>${k.mem}</p></div>`};
const imgQ=(id,cap0,c,hint)=>cq('Картинки',`<img class="pic" src="${W(id)}" alt="" style="max-height:300px;margin-bottom:12px">К какой цивилизации относится эта картинка?`,c,`<p class="plain">${civBadge(c)}</p><p class="plain"><b>${cap0}</b></p><div class="mem"><p class="lbl">Примета на этой картинке</p><p>👀 ${hint}</p></div>`);
const mix=a=>a.map((x,i)=>[x,(i*7+3)%a.length]).sort((p,q)=>p[1]-q[1]).map(p=>p[0]);/* одинаковый «перемешанный» порядок при каждом открытии */
const byCiv=k=>ORDER.flatMap(c=>I.filter(x=>x.k===k&&x.c===c)).concat(I.filter(x=>x.k===k&&x.c==='rim'));

const KM=[
{t:'Картинки',s:'как по картинке понять, какая это страна',steps(){
 const S=[{h:'Как узнать страну по картинке',b:`<p class="plain" style="font-size:18px">Сейчас будет 12 видов картинок. У каждой есть <b>примета</b> — по ней сразу понятно, какая это страна.</p><p class="plain" style="font-size:18px">Смотри на картинки и читай подсказку с 👀.</p>`}];
 [KS.slice(0,4),KS.slice(4,8),KS.slice(8)].forEach(grp=>{
  grp.forEach(([c,h,t,a,b])=>S.push({h:civBadge(c)+'<span style="display:block;margin-top:10px">'+h+'</span>',b:`<div class="pgrid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${fig(a[0],a[1])}${fig(b[0],b[1])}</div><div class="mem" style="font-size:18px"><p class="lbl">Примета</p><p>👀 ${t}</p></div>`}));
  S.push({h:'Проверка',b:'<p class="plain" style="font-size:18px">Теперь эти картинки вперемешку. Вспоминай приметы!</p>'});
  mix(grp.flatMap(([c,h,t,a,b])=>[[a,c,t],[b,c,t]])).forEach(([i,c,t])=>S.push(imgQ(i[0],i[1],c,t)))});
 S.push({h:'Не перепутай!',b:`<ul class="facts" style="font-size:18px"><li><b>Лев на картинке?</b> Царь с кудрявой бородой бьёт льва на камне — <b>Ассирия</b>. Юноша голыми руками рвёт пасть льву — <b>Палестина</b> (Самсон из Библии).</li>
 <li><b>Царь на картинке?</b> Платок в полоску — <b>Египет</b>. Шапка-доска с бусами — <b>Китай</b>. Стоит перед богом на чёрном камне — <b>Вавилония</b>. Бежит с луком на золотой монете — <b>Персия</b>.</li>
 <li><b>Животные на колонне?</b> Две головы коней или быков — <b>Персия</b>.</li></ul>`});
 S.push({h:'Новые картинки',b:'<p class="plain" style="font-size:18px">Картинки, которых ты ещё не видел. Узнаешь — значит, приметы работают!</p>'});
 mix(KX).forEach(([id,cp,c,t])=>S.push(imgQ(id,cp,c,t)));
 return S}},
{t:'Тексты',s:'как по тексту узнать, о какой стране речь',steps(){
 const S=[{h:'Как узнавать страну по тексту',b:`<p class="plain">Как по отрывку из легенды или летописи понять, о какой стране речь? Ищи в нём <b>имена богов, царей и героев, названия городов и рек</b>. Одного такого слова хватает, чтобы узнать страну.</p>
 <table class="rzt">${[...ORDER,'rim'].map(c=>`<tr><th>${c==='rim'?'Ловушка':cs(c)}</th><td>${KSIG[c]}</td></tr>`).join('')}</table>`}];
 ['l_osiris','l_marduk','l_vishnu'].forEach(id=>{S.push({h:'Легенда',b:lv(byId(id))});S.push({mq:id})});
 S.push({h:'Тренируемся на других текстах',b:'<p class="plain">Дальше — короткие отрывки обо всех странах. Найди слово-подсказку.</p>'});
 mix(KT).forEach(([t,c,why])=>S.push(cq('Тексты',`<div class="quote" style="margin-bottom:12px">${t}</div>О какой цивилизации этот текст?`,c,`<p class="plain">${why}</p>`)));
 return S}},
{t:'Понятия',s:'что значит каждое слово и почему оно из этой страны',steps(){
 const S=[{h:'Как понять, к какой стране относится слово',b:`<p class="plain">Мало знать, к какой стране относится слово, надо уметь <b>объяснить его</b>. Не зубри — пойми, <b>что это</b>:</p><ul class="facts"><li><b>бог</b>? Вспомни, где ему молились (Осирис — Египет, Иштар — Вавилон);</li><li><b>постройка</b>? Из чего и где строили (зиккурат из глины — Междуречье);</li><li><b>учение или религия</b>? Кто его придумал (Конфуций — Китай, Заратуштра — Персия);</li><li><b>изобретение или товар</b>? Кто им торговал (пурпур, алфавит — финикийцы-мореходы);</li><li>слово из <b>Рима</b> (термы) — ловушка, к Востоку не относится.</li></ul>
 <p class="plain">Сначала каждое слово по странам, потом смешанная проверка.</p>`}];
 byCiv('w').forEach(x=>{S.push({h:'Понятие',b:lv(x)});S.push({mq:x.id})});
 S.push({h:'Объясни слово',b:'<p class="plain">Теперь проверим, помнишь ли ты, <b>что значит</b> каждое слово. Объяснить слово своими словами — это самое важное.</p>'});
 mix(byCiv('w').filter(x=>x.c!=='rim')).forEach(x=>S.push({mq:x.id+'|2'}));
 return S}},
{t:'События',s:'где что случилось, и рассказ о трёх событиях',steps(){
 const S=[{h:'Как понять, к какой стране событие',b:`<p class="plain">Про событие надо понимать, в какой стране оно было, и уметь рассказать о нём <b>два факта</b>. Ищи в названии события подсказку: <b>имя</b> (Тутмос — фараон, Хаммурапи — царь Вавилона, Кир — царь Персии), <b>место</b> (Персеполь, Урук) или <b>что сделали</b> (пирамида — Египет, стена — Китай, пурпур — Финикия).</p>`}];
 byCiv('e').forEach(x=>{S.push({h:'Событие',b:lv(x)});S.push({mq:x.id})});
 S.push({h:'Учимся рассказывать',b:`<p class="plain">Теперь три события, о которых нужно уметь рассказать: <b>проповедь Сиддхартхи Гаутамы</b>, <b>походы фараона Тутмоса III</b> и <b>издание законов царя Хаммурапи</b>. Для каждого — два факта-образца, выбор верных фактов и рассказ своими словами.</p>`});
 KE.forEach(e=>{const x=byId(e.id);
  S.push({h:x.t+' — '+cname(e.c),b:`${apic(x)}<p class="lbl">Факт 1</p><div class="def">${e.a[0]}</div><p class="lbl">Факт 2</p><div class="def">${e.a[1]}</div>${x.m?`<div class="mem"><p class="lbl">Запоминалка</p><p>${x.m}</p></div>`:''}`});
  S.push({multi:{h:`Отметь <b>все верные</b> факты о событии «${x.t}»`,y:e.y,n:e.n},ex:`<ol class="facts">${e.a.map(f=>`<li>${f}</li>`).join('')}</ol>`});
  S.push({write:{h:`Расскажи о событии «${x.t}»: напиши два факта своими словами`,a:e.a}})});
 S.push({h:'Повторяем факты',b:'<p class="plain">Последняя проверка: какой факт подходит к событию.</p>'});
 mix(byCiv('e')).forEach(x=>S.push({mq:x.id+'|2'}));
 return S}},
{t:'Карта',s:'где находятся все девять стран',steps(){
 const g={};ORDER.forEach(c=>{const k=C[c].cell.join(',');(g[k]=g[k]||[]).push(cs(c))});
 const S=[{h:'Как читать контурную карту',b:`${mapHTML({mark:ORDER.map(c=>[...C[c].cell,'show']),names:Object.entries(g).map(([k,v])=>[...k.split(',').map(Number),v.join('\n')])})}
 <p class="plain" style="margin-top:12px">На контурной карте страну отмечают, штрихуя <b>одну клетку</b> между линиями. Ориентиры: <b>Средиземное море</b> слева, под ним Африка; <b>Персидский залив</b> посередине, в него впадают Тигр и Евфрат; полуостров-треугольник <b>Индостан</b>; справа <b>Китай</b> с реками Хуанхэ и Янцзы.</p>
 <div class="mem"><p class="lbl">Главное</p><p>Все страны лежат в одной полоске — между параллелями 20° и 40° с. ш. Столбики слева направо: 1-й — Египет, Финикия, Палестина; 2-й — Шумер, Вавилония, Ассирия, Персия; 3-й — Индия; 4-й пустой (горы); 5-й — Китай.</p></div>`}];
 ORDER.forEach(c=>S.push({h:'Где находится',b:lv(byId('m_'+c))}));
 [['Нил','eg'],['Тигр и Евфрат, юг (у Персидского залива), город Ур','sh'],['Тигр, север Междуречья, город Ниневия','as'],['Евфрат, город Вавилон','vv'],['Восточный берег Средиземного моря, горы с кедрами','fn'],['Иордан, город Иерусалим','pl'],['Плоскогорье к востоку от Междуречья (сейчас Иран)','ps'],['Инд и Ганг','in'],['Хуанхэ и Янцзы','kt']].forEach(([r,c])=>S.push(cq('Карта: реки и места',`Где жили люди этой цивилизации: <b>${r}</b>?`,c,`<p class="plain">${cap(cname(c))}: ${C[c].w}.</p>`)));
 S.push({h:'Найди на карте',b:'<p class="plain">Теперь сам штрихуй клетки на контурной карте.</p>'});
 mix(ORDER).forEach(c=>S.push({mq:'m_'+c}));
 return S}},
{t:'Природа и занятия',s:'Индия, Египет, Вавилония: почему жили именно так',steps(){
 const S=[{h:'Как отвечать на вопрос о природе',b:`<p class="plain">Вопрос: <b>как природно-климатические условия повлияли на занятия жителей?</b> Отвечай цепочкой:</p><div class="def">какая природа (реки, климат, горы, чего нет) → <b>поэтому</b> чем занимались</div><p class="plain">Например: «Дождей мало, но река разливается и оставляет ил → <b>поэтому</b> занимались земледелием и рыли каналы».</p>`}];
 ['eg','in','vv'].forEach(c=>{const k=KN[c];S.push({h:cname(c)+': природа → занятия',b:lv(byId('n_'+c))});
  k.q.forEach(([q,a,no])=>S.push(tq('Природа: '+cs(c),q,a,no,`<div class="def">${k.a}</div>`)));
  S.push({h:cname(c)+': готовый ответ',b:`<p class="plain">Вот так можно написать ответ. Заметь: сначала природа, потом «поэтому» и занятия.</p><div class="def">${k.a}</div>`});
  S.push({write:{h:`Напиши сам: как природа повлияла на занятия жителей? (${cname(c)})`,a:[k.a]}})});
 S.push({h:'Проверка',b:'<p class="plain">Выбери правильную цепочку для каждой страны.</p>'});
 ['vv','eg','in'].forEach(c=>S.push({mq:'n_'+c}));
 return S}},
{t:'Покрышкин',s:'земляк: его вклад в историю города, страны и мира',steps(){
 const z=byId('z_pokr');
 const S=[{h:'Александр Иванович Покрышкин (1913–1985)',b:`<figure style="margin:0 auto 12px;max-width:280px"><img class="pic" src="${W('dv_pokr')}" alt="Покрышкин" onerror="this.style.display='none'"></figure>
 <p class="plain">Наш земляк. Надо уметь рассказать, <b>каков его вклад</b> в развитие нашего города, страны и мира.</p>${KP.a.map(t=>`<div class="def">${t}</div>`).join('')}<div class="mem"><p class="lbl">Запоминалка</p><p>${z.m}</p></div>`}];
 KP.q.forEach(([q,a,no])=>S.push(tq('Покрышкин',q,a,no,`${KP.a.map(t=>`<p class="plain">${t}</p>`).join('')}`)));
 S.push({mq:'z_pokr'},{mq:'z_pokr|2'});
 S.push({h:'Готовый ответ',b:`<div class="def">${KP.ans}</div>`});
 S.push({write:{h:'Напиши сам: каков вклад Покрышкина в развитие нашего города, страны и мира?',a:[KP.ans]}});
 return S}}];

/* ---------- движок ---------- */
let K=null;
const kSteps=m=>KM[m]._s||(KM[m]._s=KM[m].steps());
const kOpen=m=>m===0||!!(st.kd||{})[m-1]||!!(st.kd||{})[m];
const kNext=()=>{for(let m=0;m<KM.length;m++)if(!(st.kd||{})[m])return m;return -1};
function ksave(){st.kc=K?{m:K.m,i:K.i,x:K.x}:null;save()}
function kmenu(){K=null;locks();const nx=kNext(),started=st.kd&&Object.keys(st.kd).length;
 $('lz').innerHTML=`<div class="qbox" style="max-width:none;margin-bottom:16px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between">
  <div><b style="font:700 22px Lora,serif">${nx<0?'Обучение пройдено!':started?'Продолжаем обучение':'Начнём обучение'}</b><p class="hint" style="margin:4px 0 0">${nx<0?'Можно пройти любой раздел ещё раз или тренироваться в других вкладках.':'Дальше: '+(nx+1)+'. '+KM[nx].t}</p></div>
  <button class="btn pri" id="go" style="font-size:18px;padding:12px 26px">${nx<0?'Тренироваться →':started?'Продолжить →':'Начать →'}</button></div>
 <div class="lessons">${KM.map((l,i)=>{const ok=(st.kd||{})[i],cur=i===nx,op=kOpen(i);
  return `<button class="les ${ok?'ok':''} ${cur?'nx':''}" data-m="${i}" ${op?'':'disabled'} style="${op?'':'opacity:.55;cursor:default'}"><span class="n">${ok?'✓':i+1}</span><span><b>${l.t}</b><small>${l.s}</small></span></button>`}).join('')}</div>`;
 $('go').onclick=()=>nx<0?tab('quiz'):kstart(nx);
 document.querySelectorAll('#lz .les').forEach(b=>b.onclick=()=>{if(!b.disabled)kstart(+b.dataset.m)});
}
function kstart(m){const c=st.kc;K=c&&c.m===m?{m,i:c.i,x:c.x||[]}:{m,i:0,x:[]};kshow();top()}
function kresume(){const c=st.kc;if(!c||!KM[c.m])return false;K={m:c.m,i:c.i,x:c.x||[]};kshow();return true}
function kshow(){const S=kSteps(K.m),n=S.length+K.x.length;ksave();
 if(K.i>=n){st.kd=st.kd||{};st.kd[K.m]=1;const m=K.m;K=null;ksave();
  if(kNext()<0){st.done.FIN=1;save()}locks();const nx=kNext();
  $('lz').innerHTML=`<div class="qbox" style="text-align:center;max-width:none"><div class="word" style="color:var(--ok)">${nx<0?'Обучение пройдено!':'Раздел «'+KM[m].t+'» пройден!'}</div><p>${nx<0?'Теперь открыты все вкладки. Попробуй большой тест!':'Молодец! Следующий раздел: '+KM[nx].t+'.'}</p>
   <div class="ctl" style="justify-content:center">${nx<0?'<button class="btn pri" id="kq">Большой тест →</button>':'<button class="btn pri" id="kn" style="font-size:18px;padding:12px 26px">Дальше →</button>'}<button class="btn" id="km">К списку разделов</button></div></div>`;
  if($('kq'))$('kq').onclick=()=>tab('exam');if($('kn'))$('kn').onclick=()=>kstart(nx);$('km').onclick=kmenu;top();return}
 const idx=K.i<S.length?K.i:K.x[K.i-S.length],s=S[idx],rep=K.i>=S.length;
 const head=`<div class="ltop"><b style="color:var(--ink);font-size:18px">${K.m+1}. ${KM[K.m].t}</b><span>${rep?'Исправляем ошибки':`Шаг ${K.i+1} из ${S.length}`} · <a href="#" id="kmn">все разделы</a></span></div><div class="bar"><i style="width:${100*K.i/n}%"></i></div>`;
 const nextBtn=(fb,auto)=>{$(fb).insertAdjacentHTML('beforeend','<div class="ctl"><button class="btn pri" id="knx">Дальше →</button></div>');const tk=++LT;$('knx').onclick=()=>{K.i++;kshow()};if(auto)setTimeout(()=>{if(tk===LT&&$('knx')){K.i++;kshow()}},900)};
 const wrong=()=>K.x.push(idx);
 const bindMenu=()=>{$('kmn').onclick=e=>{e.preventDefault();ksave();kmenu()}};
 if(s.b!=null){$('lz').innerHTML=head+`<div class="qbox" style="max-width:none"><h3 style="margin-top:0">${s.h}</h3>${s.b}<div class="ctl">${K.i?'<button class="btn" id="kpv">← Назад</button>':''}<button class="btn pri" id="knx">Понятно, дальше →</button></div></div>`;
  bindMenu();$('knx').onclick=()=>{K.i++;kshow();top()};if($('kpv'))$('kpv').onclick=()=>{K.i--;kshow();top()};return}
 $('lz').innerHTML=head+'<div class="qbox" style="max-width:none" id="kqb"></div>';bindMenu();const el=$('kqb');
 if(s.mq){const q=makeQ(s.mq);renderQ(el,q,'',(ok,fb)=>{bump(q.x.id,ok);if(!ok)wrong();
   $(fb).insertAdjacentHTML('beforeend',`${q.map?'':`<p class="msg ${ok?'y':'n'}">${ok?'Верно!':'Ошибка. Прочитай объяснение — этот вопрос вернётся в конце раздела.'}</p>`}${ok||q.map?'':explain(q.x)}`);nextBtn(fb,ok&&!q.map)});return}
 if(s.q){const q=Object.assign({},s.q,{opts:shuf(s.q.opts)});renderQ(el,q,'',(ok,fb)=>{if(!ok)wrong();
   $(fb).insertAdjacentHTML('beforeend',`<p class="msg ${ok?'y':'n'}">${ok?'Верно!':'Ошибка. Вопрос вернётся в конце раздела.'}</p>${ok?'':s.ex||''}`);nextBtn(fb,ok)});return}
 if(s.multi){const o=shuf([...s.multi.y.map(h=>({h,ok:true})),...s.multi.n.map(h=>({h,ok:false}))]);
  el.innerHTML=`<div class="qtop"><span>Факты</span><span>можно выбрать несколько</span></div><div class="qq">${s.multi.h}</div><div class="opts">${o.map((x,i)=>`<button class="opt sm" data-i="${i}" aria-pressed="false">${x.h}</button>`).join('')}</div><div class="ctl"><button class="btn pri" id="kch">Проверить</button></div><div class="fb" id="kfb"></div>`;
  el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(b.dataset.d)return;const p=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',p);b.classList.toggle('sel',p)});
  $('kch').onclick=()=>{let ok=true;el.querySelectorAll('.opt').forEach((b,i)=>{b.dataset.d=1;const p=b.getAttribute('aria-pressed')==='true';b.classList.remove('sel');if(o[i].ok)b.classList.add('y');else if(p)b.classList.add('n');if(p!==o[i].ok)ok=false});$('kch').remove();if(!ok)wrong();
   $('kfb').innerHTML=`<p class="msg ${ok?'y':'n'}">${ok?'Верно! Все факты найдены.':'Не совсем. Зелёные — верные факты, красные — неверные.'}</p>${ok?'':s.ex}`;nextBtn('kfb',false)};return}
 if(s.write){const sv=(st.kw||{})[K.m+':'+idx]||'';
  el.innerHTML=`<div class="qtop"><span>Пишем ответ</span><span>потом сравни с образцом</span></div><div class="qq">${s.write.h}</div><textarea id="kta" rows="6" style="width:100%;font:16px/1.5 'Nunito Sans',sans-serif;border:1.5px solid var(--ln);border-radius:12px;padding:10px;background:var(--bg);color:var(--ink)" placeholder="Пиши здесь…">${sv.replace(/</g,'&lt;')}</textarea><div class="ctl"><button class="btn pri" id="kcmp">Сравнить с образцом</button></div><div class="fb" id="kfb"></div>`;
  $('kcmp').onclick=()=>{st.kw=st.kw||{};st.kw[K.m+':'+idx]=$('kta').value;save();$('kcmp').remove();
   $('kfb').innerHTML=`<p class="lbl">Образец</p>${s.write.a.map(t=>`<div class="def">${t}</div>`).join('')}<p class="hint">Сравни: есть ли у тебя главное? Если чего-то не хватает — допиши. Не обязательно слово в слово.</p>`;nextBtn('kfb',false)};return}
}
/* подменяем старые уроки */
lmenu=kmenu;lresume=kresume;
window.__dv={get st(){return st},get K(){return K},kstart};

prog();locks();tab(st.done.FIN||st.tab==='rz'?(st.tab||'learn'):'learn');
}
