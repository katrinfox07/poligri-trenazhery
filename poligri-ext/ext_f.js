;/* ПолиГри: вкладка «Тренажёры» на странице Гриши (/5g). Код тренажёров: сервис trenazhery (репозиторий poligri-trenazhery). */
(function(){try{
if(location.pathname!=='/5g')return;
var BASE='https://trenazhery-production.up.railway.app';
var LIST=[{id:'tablicy',title:'Таблицы и диаграммы',sub:'Информатика: части таблицы, графики, виды диаграмм, чтение и построение, задачи таблицей',url:BASE+'/tablicy/?u=grisha'},{id:'mozheiko',title:'Можейко: Пифагор и Филипп',sub:'Чтение: два рассказа из «Тайн античного мира» – пересказ, видео, карточки, тест, порядок событий',url:BASE+'/mozheiko/?u=grisha'},{id:'umnozhenie',title:'Таблица умножения',sub:'Математика: карта знаний, умная тренировка, гонка на картах, блиц 60 секунд, подсказки',url:BASE+'/umnozhenie/?u=grisha'},{id:'uslovnye-znaki',title:'Условные знаки',sub:'География: 26 условных знаков: карточки, тесты, группы, большой тест',url:BASE+'/uslovnye-znaki/?u=grisha'},{id:'drevniy-vostok',title:'Древний Восток',sub:'История: картинки, тексты, понятия, события, карта, природа, земляк',url:BASE+'/drevniy-vostok/?u=grisha'},{id:'afiny-sparta',title:'Афины и Спарта',sub:'История, §26–27: понятия, даты, запоминалки',url:BASE+'/afiny-sparta/?u=grisha'},{id:'kart-flagi',title:'Флаги картинга',sub:'Картинг: 14 сигнальных флагов, запоминалки, тесты «флаг → значение» и «значение → флаг»',url:BASE+'/kart-flagi/?u=grisha'}];
var ID='тренажёры';
function show(btn,bar){
  [].forEach.call(bar.children,function(b){b.setAttribute('aria-selected',b===btn)});
  try{history.replaceState(null,'','#'+ID);sessionStorage.setItem('pg-tr','1')}catch(e){}
  var m=document.getElementById('main');if(!m)return;
  var cur=LIST[0];
  var wrap=document.createElement('section');wrap.className='card';wrap.style.cssText='padding:12px';
  var head=document.createElement('div');head.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:10px';
  var sel=document.createElement('div');sel.style.cssText='display:flex;flex-wrap:wrap;gap:6px';
  LIST.forEach(function(t){var b=document.createElement('button');b.className='tab';b.type='button';b.textContent=t.title;b.setAttribute('aria-selected',t===cur);
    b.onclick=function(){cur=t;[].forEach.call(sel.children,function(x){x.setAttribute('aria-selected',x===b)});fr.src=t.url;sub.textContent=t.sub;full.href=t.url};sel.appendChild(b)});
  var full=document.createElement('a');full.href=cur.url;full.target='_blank';full.rel='noopener';full.textContent='Открыть на весь экран ↗';full.style.cssText='font-size:14px;font-weight:700;color:inherit;opacity:.75';
  head.appendChild(sel);head.appendChild(full);
  var sub=document.createElement('div');sub.textContent=cur.sub;sub.style.cssText='font-size:14px;opacity:.7;margin:-4px 0 10px';
  var fr=document.createElement('iframe');fr.src=cur.url;fr.title='Тренажёр';fr.loading='lazy';
  fr.style.cssText='width:100%;height:calc(100vh - 150px);min-height:560px;border:0;border-radius:14px;background:#fff;display:block';
  wrap.appendChild(head);wrap.appendChild(sub);wrap.appendChild(fr);
  m.replaceChildren(wrap);
}
function add(){
  var bar=document.querySelector('#tabs nav.tabs, #tabs .tabs');if(!bar)return false;
  if(bar.querySelector('[data-id="'+ID+'"]'))return true;
  var b=document.createElement('button');b.className='tab';b.setAttribute('role','tab');b.dataset.id=ID;b.textContent='Тренажёры';
  b.onclick=function(){show(b,bar)};bar.appendChild(b);
  [].forEach.call(bar.children,function(x){if(x!==b)x.addEventListener('click',function(){try{sessionStorage.removeItem('pg-tr')}catch(e){}})});
  var again=false;try{again=sessionStorage.getItem('pg-tr')==='1'}catch(e){}
  if(again||decodeURIComponent(location.hash.slice(1))===ID)show(b,bar);
  return true;
}
if(!add()){var n=0,t=setInterval(function(){if(add()||++n>50)clearInterval(t)},100);}
}catch(e){console.error('ext тренажёры',e)}})();
;/* Учебники: поиск упражнения по номеру (всем) и ответы к русскому (только мама и папа). Код: trenazhery /otvety/s.js и r.js */
(function(){try{
var go=function(){try{var el=document.getElementById('data'),role=null;try{role=el&&JSON.parse(el.textContent).role}catch(e){}
var B='https://trenazhery-production.up.railway.app/otvety/',add=function(f){var s=document.createElement('script');s.src=B+f;document.head.appendChild(s)};
add('s.js');if(role==='m'||role==='d')add('r.js')}catch(e){console.error('ext учебники',e)}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
}catch(e){console.error('ext учебники',e)}})();
