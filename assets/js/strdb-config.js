/* Wo liegen die Daten der STR-Datenbank?
   Die Daten (index.json + genera/<Gattung>.json) werden von der CITES-STR-Pipeline mit
   "bash website.sh publish" auf https://noahclemens1500.github.io/CITES-STRs/ veröffentlicht.
   STR-WISE lädt sie direkt von dort – neue Gattungen erscheinen hier also automatisch,
   ohne dass dieses Repository geändert werden muss.
   Liegt eine Kopie des data/-Ordners in diesem Repository, hier einfach 'data/' eintragen. */
window.STRDB_DATA_URL = 'https://noahclemens1500.github.io/CITES-STRs/data/';
