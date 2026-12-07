/**
 * Live Raio-X IDIB · GCM Angra dos Reis — grava os leads na planilha
 * Planilha: https://docs.google.com/spreadsheets/d/1OP77A7osggv9jTsOvID1H67drsQJZTR6-w8UxIm_5B0/edit
 *
 * COMO USAR
 * 1. Abra a planilha > Extensões > Apps Script.
 * 2. Apague o que tiver lá, cole este código e salve.
 * 3. Implantar > Nova implantação > tipo "App da Web"
 *      Executar como: Eu  ·  Quem pode acessar: Qualquer pessoa
 * 4. Autorize, copie a URL que termina em /exec e cole no index.html em:
 *      const SHEET_URL = "COLE_AQUI";
 */
const ID_PLANILHA = "1OP77A7osggv9jTsOvID1H67drsQJZTR6-w8UxIm_5B0";
const ABA = "Leads";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    const p = e.parameter || {};
    const aba = SpreadsheetApp.openById(ID_PLANILHA).getSheetByName(ABA);
    aba.appendRow([
      Utilities.formatDate(new Date(), "America/Sao_Paulo", "dd/MM/yyyy HH:mm:ss"),
      p.nome || "", p.whatsapp || "", p.email || "",
      p.utm_source || "", p.utm_campaign || "", p.utm_content || "", p.pagina || ""
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("ok");
}
