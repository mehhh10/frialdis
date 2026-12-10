// Icônes, échappement HTML, couleurs par statut, recherche et regroupement
var ICON={
 bord:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 accueil:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
 remorques:'<rect x="2" y="6" width="15" height="10" rx="1"/><circle cx="7" cy="18" r="2"/><circle cx="13" cy="18" r="2"/><path d="M17 12h5"/>',
 tracteurs:'<path d="M3 16V7h10v9"/><path d="M13 10h4l4 4v2h-8"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
 alertes:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
 planning:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'};
function TABSf(){return ['bord','accueil','remorques','tracteurs','alertes','planning'].map(function(k){return [k,t('tabs')[k][0],t('tabs')[k][1]]})}

function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function clean(s){return String(s||'').replace(/^[^\p{L}\p{N}]+/u,'').trim()}
function tone(s){s=String(s||'').toLowerCase();
 if(/hors service|fuera de servicio|répar|repar|atelier|taller|panne|avería|manque|falta|bloqu|anomal|⚠|incorrect/.test(s))return 'c-r';
 if(/réserv|reserv|charg|attente|espera|mlv|levante|carga/.test(s))return 'c-o';
 if(/espagne|españa|espana|bateau|barco|trajet|trayecto|retour|regreso|embarqu|agadir|tmed/.test(s))return 'c-b';
 if(/douane|dédouan|despacho|aduana|port|puerto|décharge|descarga/.test(s))return 'c-p';
 if(/dispo|disp|libre|ok|confirm/.test(s))return 'c-g';
 return 'c-n'}
function match(o){if(!Q)return true;var t=Object.keys(o).map(function(k){return o[k]}).join(' ').toLowerCase();return t.indexOf(Q)>=0}
function group(list,key){var g={},order=[];list.forEach(function(o){var k=o[key]||'—';if(!g[k]){g[k]=[];order.push(k)}g[k].push(o)});return order.map(function(k){return[k,g[k]]})}
