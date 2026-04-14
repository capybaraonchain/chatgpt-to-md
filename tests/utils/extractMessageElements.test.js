const { JSDOM } = require('jsdom');
const extractMessageElements = require('../../src/utils/extractMessageElements');
const parseElements = require('../../src/utils/parseElements');

global.Node = {
  ELEMENT_NODE: 1,
  TEXT_NODE: 3,
};

test('extracts current ChatGPT message bodies without toolbar controls', () => {
  const dom = new JSDOM(`
    <main>
      <article data-testid="conversation-turn-1">
        <h5 class="sr-only">You said:</h5>
        <div data-message-author-role="user" class="min-h-8 text-message">
          <div class="flex items-end">
            <div class="user-message-bubble-color">
              <div class="whitespace-pre-wrap">Export this
with two lines</div>
              <button aria-label="Edit message">Edit</button>
            </div>
          </div>
        </div>
      </article>
      <article data-testid="conversation-turn-2">
        <h5 class="sr-only">ChatGPT said:</h5>
        <div data-message-author-role="assistant" class="min-h-8 text-message">
          <div>
            <div class="markdown prose">
              <p>Here is code:</p>
              <pre><code class="language-js">console.log('ok');</code></pre>
              <button aria-label="Copy">Copy</button>
            </div>
            <div data-testid="message-toolbar">
              <button aria-label="Good response">Good response</button>
            </div>
          </div>
        </div>
      </article>
    </main>
  `);

  global.document = dom.window.document;

  const elements = extractMessageElements(dom.window.document);
  const markdown = parseElements(elements);

  expect(markdown).toEqual(`# _Question_

Export this
with two lines

# _Answer_

Here is code:

\`\`\`js
console.log('ok');
\`\`\`
`);
});
