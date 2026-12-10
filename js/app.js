// Démarrage de l'application et événements de l'en-tête
var D=null, TAB='bord', FILTER='', TFILTER='', Q='';

document.getElementById('bq').onclick=function(){var q=document.getElementById('q');q.classList.toggle('on');if(q.classList.contains('on'))q.focus();else{q.value='';Q='';render()}};
document.getElementById('q').oninput=function(e){Q=e.target.value.trim().toLowerCase();render()};
document.getElementById('br').onclick=function(){load(true)};
document.getElementById('bl').onclick=function(){setLang(LANG=='es'?'fr':'es')};
setInterval(function(){load(false)},120000);
setLang(LANG);
