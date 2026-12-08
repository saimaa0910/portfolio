/**
 * Google Apps Script helper to create the Portfolio Contact Form
 * and output its formResponse URL + entry.<id> field mappings.
 *
 * Usage:
 * 1. Go to https://script.google.com and click "New project".
 * 2. Paste this file into Code.gs and click Save.
 * 3. Select `createPortfolioContactForm` and click Run (authorize Google Forms access).
 * 4. Open Execution Log, copy the printed GOOGLE_FORM_CONFIG block into
 *    src/data/portfolio.ts (or set the VITE_GOOGLE_FORM_* environment variables
 *    / GitHub Actions repository variables before deploying).
 */
function createPortfolioContactForm() {
  var form = FormApp.create('Sai Mukhesh Portfolio — Contact Inquiries');
  form.setDescription(
    'Captures visitor, recruiter, and freelance client inquiries from Sai Mukhesh Maamidala’s portfolio website.'
  );
  form.setAcceptingResponses(true);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);

  var nameItem = form.addTextItem().setTitle('Visitor Name').setRequired(true);
  var emailItem = form.addTextItem().setTitle('Reply Email').setRequired(true);
  var subjectItem = form.addTextItem().setTitle('Subject / Inquiry Type').setRequired(true);
  var messageItem = form.addParagraphTextItem().setTitle('Message').setRequired(true);

  // Build a pre-filled response to extract exact entry.<id> query keys
  var prefill = form.createResponse();
  prefill.withItemResponse(nameItem.createResponse('SAMPLE_NAME'));
  prefill.withItemResponse(emailItem.createResponse('SAMPLE_EMAIL'));
  prefill.withItemResponse(subjectItem.createResponse('SAMPLE_SUBJECT'));
  prefill.withItemResponse(messageItem.createResponse('SAMPLE_MESSAGE'));

  var prefilledUrl = prefill.toPrefilledUrl();
  var extractEntryId = function (marker) {
    var match = prefilledUrl.match(new RegExp('(entry\\.[0-9]+)=' + marker));
    return match ? match[1] : 'UNKNOWN';
  };

  var publishedUrl = form.getPublishedUrl();
  var formResponseUrl = publishedUrl.replace(/\/viewform(\?.*)?$/, '/formResponse');

  var entryIds = {
    name: extractEntryId('SAMPLE_NAME'),
    email: extractEntryId('SAMPLE_EMAIL'),
    subject: extractEntryId('SAMPLE_SUBJECT'),
    message: extractEntryId('SAMPLE_MESSAGE'),
  };

  Logger.log('Edit Form URL: ' + form.getEditUrl());
  Logger.log('Published Form URL: ' + publishedUrl);
  Logger.log('');
  Logger.log('--- Paste into src/data/portfolio.ts GOOGLE_FORM_CONFIG ---');
  Logger.log(
    JSON.stringify(
      {
        formActionUrl: formResponseUrl,
        entries: entryIds,
      },
      null,
      2
    )
  );
  Logger.log('');
  Logger.log('--- Or set as .env / GitHub Actions Variables ---');
  Logger.log('VITE_GOOGLE_FORM_URL=' + formResponseUrl);
  Logger.log('VITE_GOOGLE_FORM_ENTRY_NAME=' + entryIds.name);
  Logger.log('VITE_GOOGLE_FORM_ENTRY_EMAIL=' + entryIds.email);
  Logger.log('VITE_GOOGLE_FORM_ENTRY_SUBJECT=' + entryIds.subject);
  Logger.log('VITE_GOOGLE_FORM_ENTRY_MESSAGE=' + entryIds.message);
}
