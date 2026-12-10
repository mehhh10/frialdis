// Accès à l'API Apps Script : code d'accès, chargement, cache hors ligne
var API='https://script.google.com/macros/s/AKfycbzWtRDZ9oOvJbu2U3HfCvpDtD_-osjMuCZ2ZhO_tkCEAd7a1qYksfAc3fjXsvMHYrTduQ/exec';
function dev(){try{var d=localStorage.getItem('frialdis_dev');if(!d){d=Math.random().toString(36).slice(2,10);localStorage.setItem('frialdis_dev',d)}return d}catch(e){return 'x'}}
function key(){try{return localStorage.getItem('frialdis_k')||''}catch(e){return ''}}
function login(msg){document.getElementById('sub').textContent='';
 document.getElementById('main').innerHTML='<div class="login"><div class="t1">'+t('code')+'</div><div class="t2">'+esc(msg||t('codeMsg'))+'</div><input id="k" type="password" autocomplete="off" aria-label="'+t('code')+'"><button class="close" id="ok">'+t('ok')+'</button></div>';
 document.getElementById('ok').onclick=function(){try{localStorage.setItem('frialdis_k',document.getElementById('k').value.trim())}catch(e){}load(true)}}
function load(force){
 if(!key()){login();return}
 document.getElementById('sub').textContent=t('updating');
 fetch(API+'?api=1&lang='+LANG+'&d='+dev()+'&k='+encodeURIComponent(key())+(force?'&force=1':'')).then(function(r){return r.json()}).then(function(j){
  if(j.paused){D=null;try{localStorage.removeItem('frialdis_cache_'+LANG)}catch(e){}document.getElementById('sub').textContent='';document.getElementById('main').innerHTML='<div class="empty">⏸ '+(LANG=='es'?'App en pausa temporalmente':'App en pause temporairement')+'</div>';return}
  if(j.error){try{localStorage.removeItem('frialdis_k')}catch(e){}login(j.error);return}
  D=j;try{localStorage.setItem('frialdis_cache_'+LANG,JSON.stringify(j))}catch(e){}render()
 }).catch(function(){var c=null;try{c=JSON.parse(localStorage.getItem('frialdis_cache_'+LANG))}catch(e){}
  if(c){D=c;render();document.getElementById('sub').textContent=t('offline')+c.updated}
  else document.getElementById('main').innerHTML='<div class="empty">'+t('noconn')+'</div>'})
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
