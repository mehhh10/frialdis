// Textes FR / ES de l'interface et changement de langue
var LANG=(function(){try{return localStorage.getItem('frialdis_lang')||'es'}catch(e){return 'es'}})();
var TXT={
es:{loading:'Cargando…',loadingData:'Cargando datos…',search:'Buscar',refresh:'Actualizar',ph:'Tractora, remolque, chófer…',updating:'Actualizando…',updated:'Actualizado ',offline:'Sin conexión · datos del ',noconn:'Sin conexión',code:'Código de acceso',codeMsg:'Introduce el código facilitado por Mehdi',ok:'Validar',none:'Sin resultados',all:'Todos',allTypes:'Todos los tipos',nodriver:'Sin chófer',today:'Hoy',dplus:'D+',trailer:'Remolque ',availOn:'Disp. el ',back:'Regreso ',tomorrow:'Mañana ',day:'Día',avail:'Disp.',loads:'Cargas',bal:'Saldo',close:'Cerrar',lang:'Idioma',
 tabs:{bord:['Panel','Panel'],accueil:['Inicio','Inicio'],remorques:['Remolques','Remolques'],tracteurs:['Tractoras','Tractoras'],alertes:['Alertas','Alertas'],planning:['Planning','Planning 7 días']},
 lbl:{Tracteur:'Tractora',Chauffeur:'Chófer',Situation:'Situación',DisponibleLe:'Disponible el',RetourEspagne:'Regreso de España',Remorque:'Remolque',EmbarqMaEs:'Embarque Marruecos → España',EmbarqEsMa:'Embarque España → Marruecos',Explication:'Explicación',J0:'Hoy',J1:'D+1',J2:'D+2',J3:'D+3',J4:'D+4',Type:'Tipo',Client:'Cliente',Douane:'Aduana',Correction:'Corrección',Categorie:'Categoría',Element:'Elemento',Detail:'Detalle',Info:'Info',Valeur:'Valor'}},
fr:{loading:'Chargement…',loadingData:'Chargement des données…',search:'Rechercher',refresh:'Actualiser',ph:'Tracteur, remorque, chauffeur…',updating:'Actualisation…',updated:'Mis à jour ',offline:'Hors ligne · données du ',noconn:'Pas de connexion',code:"Code d'accès",codeMsg:'Saisis le code fourni par Mehdi',ok:'Valider',none:'Aucun résultat',all:'Tous',allTypes:'Tous les types',nodriver:'Sans chauffeur',today:'Auj.',dplus:'J+',trailer:'Remorque ',availOn:'Dispo le ',back:'Retour ',tomorrow:'Demain ',day:'Jour',avail:'Dispo',loads:'Charg.',bal:'Solde',close:'Fermer',lang:'Langue',
 tabs:{bord:['Bord','Tableau de bord'],accueil:['Accueil','Accueil'],remorques:['Remorques','Remorques'],tracteurs:['Tracteurs','Tracteurs'],alertes:['Alertes','Alertes'],planning:['Planning','Planning 7 jours']},
 lbl:{EmbarqMaEs:'Embarq. Maroc → Espagne',EmbarqEsMa:'Embarq. Espagne → Maroc',DisponibleLe:'Disponible le',RetourEspagne:"Retour d'Espagne",Categorie:'Catégorie',Element:'Élément',Detail:'Détail',Valeur:'Valeur'}}};
function t(k){return TXT[LANG][k]}
function setLang(l){LANG=l;try{localStorage.setItem('frialdis_lang',l)}catch(e){}document.documentElement.lang=l;
 document.getElementById('bl').textContent=l=='es'?'FR':'ES';
 document.getElementById('bq').setAttribute('aria-label',t('search'));document.getElementById('br').setAttribute('aria-label',t('refresh'));
 document.getElementById('q').placeholder=t('ph');FILTER='';TFILTER='';D=null;
 try{var c=JSON.parse(localStorage.getItem('frialdis_cache_'+l));if(c){D=c;render()}}catch(e){}
 if(!D)document.getElementById('main').innerHTML='<div class="load">'+t('loadingData')+'</div>';
 load(false)}
