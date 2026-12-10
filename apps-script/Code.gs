// FRIALDIS MAROC – API de l'app installée (lit les onglets app_* de SUIVI TRANSPORT, lecture seule)
// Identifiants et code d'accès stockés dans les propriétés du script (Paramètres du projet → Propriétés du script)
var PROPS = PropertiesService.getScriptProperties();
var FILE_ID = PROPS.getProperty('FILE_ID');   // fichier de suivi
var SHEETS = {
  accueil:    'app_Accueil',
  tracteurs:  'app_Tracteurs',
  remorques:  'app_Remorques',
  alertes:    'app_Alertes',
  planning:   'app_Planning',
  balance:    'app_Balance',
  graphiques: 'app_Graphiques'
};

var ES_ID = PROPS.getProperty('ES_ID');       // fichier ES – table _Trad FR→ES

var API_KEY = PROPS.getProperty('API_KEY');   // code d'accès de l'app (jamais dans le code)

function doGet(e) {
  if (e && e.parameter && e.parameter.api) {
    var ok = e.parameter.k === API_KEY;
    try { logCnx_(e.parameter, ok); } catch (err) {}
    var etat = '';
    try { etat = String(SpreadsheetApp.openById(FILE_ID).getSheetByName('⚙ Listes & réglages').getRange('I2').getDisplayValue()).trim().toUpperCase(); } catch (err) {}
    if (etat === 'OFF') {
      return ContentService.createTextOutput(JSON.stringify({ paused: true, error: 'App en pause / App en pausa' })).setMimeType(ContentService.MimeType.JSON);
    }
    var body = ok ? getData(e.parameter.force === '1', e.parameter.lang === 'fr' ? 'fr' : 'es') : JSON.stringify({ error: 'Código de acceso incorrecto' });
    return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
  }
  return HtmlService.createHtmlOutput('<p style="font-family:sans-serif;padding:24px">FRIALDIS MAROC – usa la app instalada.</p>');
}

// Renvoie toutes les données en une fois (cache 60 s)
function getData(force, lang) {
  lang = lang || 'es';
  var cache = CacheService.getScriptCache();
  if (!force) {
    var hit = cache.get('data_' + lang);
    if (hit) return hit;
  }
  var ss = SpreadsheetApp.openById(FILE_ID);
  var tr = lang === 'es' ? loadTrad_() : null;
  var out = { updated: Utilities.formatDate(new Date(), 'Africa/Casablanca', 'dd/MM HH:mm') };
  Object.keys(SHEETS).forEach(function (k) {
    var sh = ss.getSheetByName(SHEETS[k]);
    if (!sh) { out[k] = []; return; }
    var v = sh.getDataRange().getDisplayValues();
    var head = v.shift();
    out[k] = v.filter(function (r) { return r.join('') !== ''; }).map(function (r) {
      var o = {};
      head.forEach(function (h, i) { if (h) o[h] = tr ? toEs_(r[i], tr) : (FIX_FR.hasOwnProperty(r[i]) ? FIX_FR[r[i]] : r[i]); });
      return o;
    });
  });
  var json = JSON.stringify(out);
  try { cache.put('data_' + lang, json, 60); } catch (e) {}
  return json;
}

// Tabla FR→ES del archivo SEGUI TRANSPORT (columna A = FR, B = ES)
function loadTrad_() {
  var v = SpreadsheetApp.openById(ES_ID).getSheetByName('_Trad').getRange('A2:B600').getDisplayValues();
  var exact = {}, subs = [];
  v.forEach(function (r) {
    if (!r[0]) return;
    if (r[0].charAt(0) === '=') exact[r[0].substring(1)] = r[1];
    else subs.push(r);
  });
  return { exact: exact, subs: subs };
}

// Titres et libellés fixes (le fichier mélange FR et ES)
var FIX_ES = {
  'Tôlée': 'Furgón', 'Plateau': 'Plataforma', 'Location': 'Alquiler',
  'Tracteurs': 'Tractoras', 'Tôlées': 'Furgones', 'Douane': 'Aduana', 'Frigos': 'Frigos', 'Remorques': 'Remolques',
  '📅 Date': '📅 Fecha',
  '✅ Disponibles (confirmé)': '✅ Disponibles (confirmadas)',
  "😴 En repos (rentrés d'Espagne – dispo J+1)": '😴 En descanso (regreso de España – disp. D+1)',
  '🇪🇸 En Espagne / en route': '🇪🇸 En España / en ruta',
  '📦 Chargement / 🔄 décharge / 🛃 douane / 🟡 réservé': '📦 Carga / 🔄 descarga / 🛃 aduana / 🟡 reservada',
  '❄ Frigos – chargements du jour': '❄ Frigos – cargas del día',
  '❄ Frigos – solde fin de journée': '❄ Frigos – saldo fin del día',
  '📦 Tôlées – chargements du jour': '📦 Furgones – cargas del día',
  '📦 Tôlées – solde fin de journée': '📦 Furgones – saldo fin del día'
};
var FIX_FR = {
  'Reservadas': 'Réservés', 'Carga': 'Chargement', 'Descarga': 'Décharge', 'Aduana': 'Douane',
  'Hacia TMED': 'Vers TMED', 'España': 'Espagne', 'Sin chófer / taller': 'Sans chauffeur / atelier',
  'Disp.': 'Dispo', 'MLV / descarga': 'MLV / décharge', 'Cargados': 'Chargés', 'Reparación': 'Réparation',
  'Despacho': 'Dédouanement', 'Espera DUM': 'Attente DUM', 'DUM enviada': 'DUM envoyée',
  'Liquidación': 'Liquidation', 'Operación': 'Opération', 'Levante': 'Mainlevée',
  '🚛 Tractoras disp. (confirmadas)': '🚛 Tracteurs dispo (confirmés)',
  '😴 Tractoras en descanso': '😴 Tracteurs en repos',
  '📦 Furgones – cargas': '📦 Tôlées – chargements',
  '📦 Furgones – saldo': '📦 Tôlées – solde',
  '❄ Frigos – disp. / liberados': '❄ Frigos – dispo / libérés',
  '❄ Frigos – cargas': '❄ Frigos – chargements',
  '❄ Frigos – saldo': '❄ Frigos – solde',
  '🇪🇸 Tractoras en España': '🇪🇸 Tracteurs en Espagne'
};

var DIAS_ = { 'lun.': 'lun.', 'mar.': 'mar.', 'mer.': 'mié.', 'jeu.': 'jue.', 'ven.': 'vie.', 'sam.': 'sáb.', 'dim.': 'dom.' };

function toEs_(s, tr) {
  if (!s || /^[\d\s.,:\/%+-]+$/.test(s)) return s;
  if (FIX_ES.hasOwnProperty(s)) return FIX_ES[s];
  if (tr.exact.hasOwnProperty(s)) return tr.exact[s];
  var m = s.match(/^(lun|mar|mer|jeu|ven|sam|dim)\. /);
  if (m) s = DIAS_[m[1] + '.'] + s.substring(4);
  for (var i = 0; i < tr.subs.length; i++) {
    if (s.indexOf(tr.subs[i][0]) >= 0) s = s.split(tr.subs[i][0]).join(tr.subs[i][1]);
  }
  return s;
}

// Journal des connexions (onglet _Connexions du fichier SUIVI)
function logCnx_(p, ok) {
  var sh = SpreadsheetApp.openById(FILE_ID).getSheetByName('_Connexions');
  if (!sh) return;
  sh.appendRow([new Date(), p.d || '?', p.lang || '', ok ? 'OK' : 'REFUSÉ']);
}
