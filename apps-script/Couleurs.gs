/**
 * SUIVI TRANSPORT ESP-MAR – script lié (reconstruit le 30/11/2026)
 * copierCouleurs   : toutes les 5 min, copie les couleurs de TRANSPORTE2026 dans _Couleurs
 *                    (A = couleur col. N, B = couleur col. A, C1 = heure de lecture, D = couleur col. P)
 * photoJournaliere : chaque soir, fige la ligne 2 de "Historique journalier" en ligne 4
 */
function copierCouleurs() {
  var ss = SpreadsheetApp.getActive();
  var recap = ss.getSheetByName('Récap');
  var onglet = String(recap.getRange('B2').getDisplayValue()).trim();
  var url = String(recap.getRange('B3').getDisplayValue()).trim();
  var id = (url.match(/[-\w]{25,}/) || [url])[0];
  var src = SpreadsheetApp.openById(id).getSheetByName(onglet);
  if (!src) throw new Error('Onglet introuvable : ' + onglet);
  var n = Math.min(src.getLastRow(), 2500);
  var norm = function (c) { c = String(c || '').toLowerCase(); return (c === '' || c === '#ffffff') ? '#000000' : c; };
  var colN = src.getRange(1, 14, n, 1).getBackgrounds();
  var colA = src.getRange(1, 1, n, 1).getBackgrounds();
  var colP = src.getRange(1, 16, n, 1).getBackgrounds();
  var out = [];
  for (var i = 0; i < n; i++) out.push([norm(colN[i][0]), norm(colA[i][0]), '', norm(colP[i][0])]);
  out[0][2] = new Date();
  var dst = ss.getSheetByName('_Couleurs');
  dst.getRange('A1:D2500').clearContent();
  dst.getRange(1, 1, n, 4).setValues(out);
}

function photoJournaliere() {
  var sh = SpreadsheetApp.getActive().getSheetByName('Historique journalier');
  SpreadsheetApp.flush();
  var nc = sh.getLastColumn();
  var vals = sh.getRange(2, 1, 1, nc).getValues();
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var a4 = sh.getRange('A4').getValue();
  var memeJour = (a4 instanceof Date) && a4.getTime() === today.getTime();
  if (!memeJour) sh.insertRowBefore(4);
  vals[0][0] = today;
  sh.getRange(4, 1, 1, nc).setValues(vals);
}
