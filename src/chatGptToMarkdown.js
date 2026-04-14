const consoleSave = require('./utils/consoleSave');
const extractMessageElements = require('./utils/extractMessageElements');
const parseElements = require('./utils/parseElements');

(function chatGptToMarkdown() {
  const elements = extractMessageElements(document);
  const markdown = parseElements(elements);

  if (typeof markdown === 'string' && markdown.trim().length > 0) {
    consoleSave(console, 'md');
    console.save(markdown);
  }

  return markdown;
})();
