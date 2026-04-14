const ROLE_SELECTOR =
  '[data-message-author-role="user"], [data-message-author-role="assistant"]';

const ASSISTANT_CONTENT_SELECTORS = [
  '.markdown.prose',
  '[class*="markdown"][class*="prose"]',
  '[data-message-content]',
  '[data-testid="message-content"]',
];

const USER_CONTENT_SELECTORS = [
  '[data-message-content]',
  '[data-testid="message-content"]',
  '[class*="whitespace-pre-wrap"]',
  '.user-message-bubble-color',
  '[class*="user-message"]',
];

const UI_CHROME_SELECTOR = [
  'button',
  'input',
  'select',
  'textarea',
  'script',
  'style',
  'svg',
  '[role="button"]',
  '[contenteditable="true"]',
  '[data-testid*="copy" i]',
  '[data-testid*="feedback" i]',
  '[data-testid*="toolbar" i]',
  '[aria-label*="copy" i]',
  '[aria-label*="good response" i]',
  '[aria-label*="bad response" i]',
  '[aria-label*="read aloud" i]',
].join(',');

function extractMessageElements(doc) {
  const root = doc || document;
  const roleContainers = Array.from(
    root.querySelectorAll(ROLE_SELECTOR),
  ).filter(isTopLevelRoleContainer);

  if (roleContainers.length > 0) {
    return roleContainers.map(cloneMessageBody).filter(hasUsefulText);
  }

  return Array.from(root.querySelectorAll("[class*='min-h-[20px]']"));
}

function isTopLevelRoleContainer(element) {
  return !(
    element.parentElement &&
    typeof element.parentElement.closest === 'function' &&
    element.parentElement.closest(ROLE_SELECTOR)
  );
}

function cloneMessageBody(container) {
  const role = container.dataset.messageAuthorRole;
  const contentRoot = findContentRoot(container, role) || container;
  const clone = contentRoot.cloneNode(true);

  clone.dataset.messageAuthorRole = role;
  removeUiChrome(clone);

  return clone;
}

function findContentRoot(container, role) {
  const selectors =
    role === 'assistant' ? ASSISTANT_CONTENT_SELECTORS : USER_CONTENT_SELECTORS;

  for (var i = 0; i < selectors.length; i++) {
    const element = container.querySelector(selectors[i]);

    if (element && hasUsefulText(element)) {
      return element;
    }
  }

  return null;
}

function removeUiChrome(element) {
  const chrome = element.querySelectorAll(UI_CHROME_SELECTOR);

  for (var i = 0; i < chrome.length; i++) {
    chrome[i].remove();
  }
}

function hasUsefulText(element) {
  return (
    element &&
    typeof element.textContent === 'string' &&
    element.textContent.trim().length > 0
  );
}

module.exports = extractMessageElements;
