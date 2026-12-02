# Копирует тренажёр из папки проекта и добавляет сохранение прогресса на сервер.
# Запуск: python3 sync.py /mnt/project-files/тренажёр
import sys, shutil, pathlib, re
src = pathlib.Path(sys.argv[1]); dst = pathlib.Path('public/afiny-sparta')
(dst/'img').mkdir(parents=True, exist_ok=True)
for f in (src/'img').glob('*.jpg'):
    if '_original' not in f.name: shutil.copy(f, dst/'img'/f.name)
html = (src/'afiny_sparta_26-27.html').read_text(encoding='utf-8')
pre = """<script>
/* ПолиГри: прогресс хранится на сервере, чтобы не терялся (ключ ?u=...) */
(function(){try{var u=(new URLSearchParams(location.search).get('u')||'').replace(/[^a-z0-9_-]/gi,'');window.PG_U=u;if(!u)return;
var x=new XMLHttpRequest();x.open('GET','/api/progress?u='+u+'&k=afsp26-27',false);x.send();
if(x.status===200&&x.responseText){var s=JSON.parse(x.responseText),l=null;try{l=JSON.parse(localStorage.getItem('afsp26-27')||'null')}catch(e){}
if(s&&s.sc&&(!l||!l.sc||(s.t||0)>=(l.t||0)))localStorage.setItem('afsp26-27',JSON.stringify(s));}}catch(e){}})();
window.PG_SAVE=function(st){try{if(!window.PG_U)return;clearTimeout(window.PG_T);window.PG_T=setTimeout(function(){fetch('/api/progress?u='+window.PG_U+'&k=afsp26-27',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(st),keepalive:true}).catch(function(){})},800)}catch(e){}};
</script>
"""
old = "const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};"
new = "const save=()=>{st.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){};if(window.PG_SAVE)window.PG_SAVE(st)};"
assert html.count(old) == 1 and html.count('<script>') >= 1
html = html.replace(old, new).replace('<script>', pre + '<script>', 1)
(dst/'index.html').write_text(html, encoding='utf-8')
print('ok', len(html))
