// ===== SIGNALEMENT CLIENT depuis l'onglet ⏱ Immobilisations =====
// Colonne K : choisir OK  -> le voyage est enregistré "signalé" (date + heure)
//             choisir ANNULER -> l'enregistrement est supprimé
// La cellule K se vide toute seule ; le statut s'affiche en colonne J.
// À FAIRE UNE SEULE FOIS : exécuter installerSignalement() et autoriser.

function installerSignalement() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'onEditSignal') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('onEditSignal')
    .forSpreadsheet(SpreadsheetApp.openById(FILE_ID))
    .onEdit()
    .create();
}

function onEditSignal(e) {
  var r = e.range, sh = r.getSheet();
  if (sh.getName() !== '⏱ Immobilisations' || r.getColumn() !== 11 || r.getRow() < 2 || r.getNumRows() > 1) return;
  var v = String(e.value || '').trim().toUpperCase();
  if (v !== 'OK' && v !== 'ANNULER') return;

  var ss = e.source, tz = ss.getSpreadsheetTimeZone();
  var d = sh.getRange(r.getRow(), 1, 1, 5).getValues()[0]; // A matricule, B client, E embarquement
  if (!d[0]) { r.clearContent(); return; }
  var emb = d[4] instanceof Date ? Utilities.formatDate(d[4], tz, 'dd/MM/yyyy') : String(d[4]);
  var key = d[0] + ' | ' + emb + ' | ' + d[1];

  var log = ss.getSheetByName('✅ Signalés');
  var col = log.getRange(2, 1, Math.max(log.getLastRow() - 1, 1), 1).getValues();

  if (v === 'OK') {
    var deja = col.some(function (x) { return x[0] === key; });
    if (!deja) {
      var n = 0; while (n < col.length && col[n][0] !== '') n++;
      log.getRange(n + 2, 1, 1, 3).setValues([[key, new Date(), Session.getActiveUser().getEmail() || '']]);
    }
  } else {
    for (var i = col.length - 1; i >= 0; i--) {
      if (col[i][0] === key) log.getRange(i + 2, 1, 1, 3).clearContent();
    }
  }
  r.clearContent();
}
