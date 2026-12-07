// Premier Medical Supply — mail relay. Paste in script.google.com, set Script property SECRET,
// run `probar` once to authorize, then Deploy → Web app (Execute as: Me, Access: Anyone).
function doPost(e) {
  var body = JSON.parse((e.postData && e.postData.contents) || '{}');
  var secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!secret || body.secret !== secret) return json({ ok: false, error: 'unauthorized' });
  var sent = 0;
  (body.messages || []).slice(0, 20).forEach(function (m) {
    if (!m.to || !m.subject) return;
    var opts = { to: m.to, subject: m.subject, htmlBody: m.html || '', body: m.text || '', name: body.fromName || 'Premier Medical Supply' };
    if (m.replyTo) opts.replyTo = m.replyTo;
    MailApp.sendEmail(opts);
    sent++;
  });
  return json({ ok: true, sent: sent, quota: MailApp.getRemainingDailyQuota() });
}
function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function probar() {
  MailApp.sendEmail(Session.getActiveUser().getEmail(), 'Prueba Premier', 'El script ya puede enviar correos.');
}
