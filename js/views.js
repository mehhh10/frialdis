// Rendu des écrans : Panel, Inicio, Remolques, Tractoras, Alertas, Planning
function nav(){var n=document.getElementById('nav');var al=D?D.alertes.length:0;
 n.innerHTML=TABSf().map(function(t){return '<button data-t="'+t[0]+'" class="'+(TAB==t[0]?'on':'')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[t[0]]+'</svg>'+t[1]+(t[0]=='alertes'&&al?'<span class="badge">'+al+'</span>':'')+'</button>'}).join('');
 [].forEach.call(n.querySelectorAll('button'),function(b){b.onclick=function(){TAB=b.dataset.t;FILTER='';TFILTER='';window.scrollTo(0,0);render()}})}

function chips(list,key){var c=document.getElementById('chips');if(!list){c.innerHTML='';return}
 var cats=group(list,key).map(function(g){return g[0]});
 c.innerHTML=[t('all')].concat(cats).map(function(k){var v=k==t('all')?'':k;return '<button class="chip'+(FILTER==v?' on':'')+'" data-v="'+esc(v)+'">'+esc(clean(k)||k)+'</button>'}).join('');
 [].forEach.call(c.querySelectorAll('.chip'),function(b){b.onclick=function(){FILTER=b.dataset.v;render()}})}

function render(){if(!D)return;nav();
 var tb=TABSf().filter(function(x){return x[0]==TAB})[0];
 document.getElementById('title').textContent=tb[2];
 document.getElementById('sub').textContent=t('updated')+D.updated;
 var m=document.getElementById('main'),h='';if(TAB!='remorques')document.getElementById('chips2').innerHTML='';
 if(TAB=='tracteurs')h=vTracteurs();else if(TAB=='remorques')h=vRemorques();else if(TAB=='alertes')h=vAlertes();
 else if(TAB=='planning')h=vPlanning();else if(TAB=='accueil')h=vAccueil();else h=vBord();
 m.innerHTML=h||'<div class="empty">'+t('none')+'</div>';
 [].forEach.call(m.querySelectorAll('[data-i]'),function(el){el.onclick=function(){detail(el.dataset.k,+el.dataset.i)}})}

function typeChips(list){var c=document.getElementById('chips2'),n={},order=[];
 list.forEach(function(o){var k=o.Type||'—';if(!(k in n)){n[k]=0;order.push(k)}n[k]++});
 c.innerHTML=[''].concat(order).map(function(v){return '<button class="chip t'+(TFILTER==v?' on':'')+'" data-v="'+esc(v)+'">'+esc(v||t('allTypes'))+' <b>'+(v?n[v]:list.length)+'</b></button>'}).join('');
 [].forEach.call(c.querySelectorAll('.chip'),function(b){b.onclick=function(){TFILTER=b.dataset.v;FILTER='';render()}})}
function listView(key,groupKey,cardFn,pre){var all=D[key];if(pre)all=all.filter(pre);chips(all,groupKey);
 var l=all.map(function(o){o._i=D[key].indexOf(o);return o}).filter(function(o){return(!FILTER||o[groupKey]==FILTER)&&match(o)});
 return group(l,groupKey).map(function(g){return '<div class="grp"><span>'+esc(clean(g[0])||g[0])+'</span><span class="cnt">'+g[1].length+'</span></div>'+g[1].map(cardFn).join('')}).join('')}

function vTracteurs(){return listView('tracteurs','Situation',function(o){
 var ch=String(o.Chauffeur||'').replace(o.Tracteur,'').trim()||t('nodriver');
 var days=['J0','J1','J2','J3','J4'].map(function(j,i){var v=o[j]||'';return '<div class="day"><div class="bar '+tone(v)+'"></div><div class="dl">'+(i?t('dplus')+i:t('today'))+'</div><div class="dl" style="color:var(--navy);font-weight:600">'+esc(clean(v))+'</div></div>'}).join('');
 return '<div class="card" data-k="tracteurs" data-i="'+o._i+'"><div class="row"><div><div class="t1">'+esc(o.Tracteur)+'</div><div class="t2">'+esc(ch)+'</div></div><span class="pill '+tone(o.Situation)+'">'+esc(o.Situation)+'</span></div>'+
 '<div class="tags">'+(o.Remorque?'<span class="tag">'+t('trailer')+esc(o.Remorque)+'</span>':'')+(o.DisponibleLe?'<span class="tag">'+t('availOn')+esc(o.DisponibleLe)+'</span>':'')+(o.RetourEspagne?'<span class="tag">'+t('back')+esc(o.RetourEspagne)+'</span>':'')+'</div>'+
 '<div class="days">'+days+'</div></div>'})}

function vRemorques(){typeChips(D.remorques);return listView('remorques','Situation',function(o){
 return '<div class="card" data-k="remorques" data-i="'+o._i+'"><div class="row"><div><div class="t1">'+esc(o.Remorque)+'</div><div class="t2">'+esc(o.Type)+(o.Client?' · '+esc(o.Client):'')+'</div></div><span class="pill '+tone(o.Situation)+'">'+esc(o.Situation)+'</span></div>'+
 ((o.DisponibleLe||o.Douane||o.RetourEspagne)?'<div class="tags">'+(o.DisponibleLe?'<span class="tag">'+t('availOn')+esc(o.DisponibleLe)+'</span>':'')+(o.Douane?'<span class="tag">'+esc(o.Douane)+'</span>':'')+(o.RetourEspagne?'<span class="tag">'+t('back')+esc(o.RetourEspagne)+'</span>':'')+'</div>':'')+
 (o.Correction?'<div class="t3">✏ '+esc(o.Correction)+'</div>':'')+'</div>'},function(o){return !TFILTER||(o.Type||'—')==TFILTER})}

function vAlertes(){return listView('alertes','Categorie',function(o){
 return '<div class="card" data-k="alertes" data-i="'+o._i+'"><div class="row"><div class="t1">'+esc(o.Element)+'</div><span class="pill c-n">'+esc(o.Valeur)+'</span></div><div class="t2" style="color:var(--r);font-weight:600">'+esc(o.Detail)+'</div>'+(o.Info?'<div class="t3">'+esc(o.Info)+'</div>':'')+'</div>'})}

function vAccueil(){chips(null);var l=D.accueil.filter(match);
 return group(l,'Categorie').map(function(g){return '<div class="grp">'+esc(g[0])+'</div><div class="kpis">'+g[1].map(function(o){
  return '<div class="kpi"><div class="kl">'+esc(clean(o.Indicateur))+'</div><div class="kv">'+esc(o.Aujourdhui)+'</div><div class="kd">'+t('tomorrow')+'<b>'+esc(o.Demain)+'</b></div></div>'}).join('')+'</div>'}).join('')}

function vPlanning(){chips(null);var p=D.planning;if(!p.length)return '';
 var cols=['J0','J1','J2','J3','J4','J5','J6'],head=p[0];
 var rows=p.slice(1).filter(match);
 return '<div class="card scroll"><table><thead><tr><th></th>'+cols.map(function(c){return '<th>'+esc(head[c])+'</th>'}).join('')+'</tr></thead><tbody>'+
 rows.map(function(o){return '<tr><td>'+esc(clean(o.Indicateur))+'</td>'+cols.map(function(c){var v=o[c];var n=parseFloat(String(v).replace(',','.'));return '<td class="'+(n<0?'neg':'')+'">'+esc(v)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}

function vBord(){chips(null);var h='';
 group(D.graphiques,'Graphique').forEach(function(g){var max=Math.max.apply(null,g[1].map(function(o){return +o.Valeur||0}).concat([1]));
  h+='<div class="grp">'+esc(g[0])+'</div><div class="card">'+g[1].map(function(o){var v=+o.Valeur||0;return '<div class="hb"><span class="l">'+esc(o.Categorie)+'</span><span class="tr"><span class="f" style="display:block;width:'+(v/max*100)+'%;background:'+({'c-g':'#1E7A44','c-o':'#E8772E','c-r':'#B42318','c-b':'#1D4ED8','c-p':'#6B3FA0'}[tone(o.Categorie)]||'#0B2545')+'"></span></span><span class="v">'+v+'</span></div>'}).join('')+'</div>'});
 group(D.balance,'Type').forEach(function(g){
  h+='<div class="grp">Balance '+esc(g[0])+'</div><div class="card scroll"><table><thead><tr><th>'+t('day')+'</th><th>'+t('avail')+'</th><th>'+t('loads')+'</th><th>'+t('bal')+'</th></tr></thead><tbody>'+
  g[1].map(function(o){var s=parseFloat(String(o.Solde).replace(',','.'));return '<tr><td>'+esc(o.Jour)+'</td><td>'+esc(o.Disponibles)+'</td><td>'+esc(o.Chargements)+'</td><td class="'+(s<0?'neg':'pos')+'">'+esc(o.Solde)+'</td></tr>'}).join('')+'</tbody></table></div>'});
 return h}

function detail(k,i){var o=D[k][i];if(!o)return;
 var p=document.getElementById('panel');
 p.innerHTML='<div class="t1" style="font-size:20px">'+esc(o.Tracteur||o.Remorque||o.Element)+'</div>'+
 Object.keys(o).filter(function(x){return x!='_i'&&o[x]!==''}).map(function(x){return '<div class="kv2"><span>'+esc(t('lbl')[x]||x)+'</span><span>'+esc(o[x])+'</span></div>'}).join('')+
 '<button class="close" id="cl">'+t('close')+'</button>';
 var s=document.getElementById('sheet');s.classList.add('on');
 document.getElementById('cl').onclick=function(){s.classList.remove('on')};
 s.onclick=function(e){if(e.target===s)s.classList.remove('on')}}
