function parseInlineCode(node) {
  return '`' + node.textContent + '`';
}

function parseCodeBlock(node) {
  const codeNode = node.querySelector('code');
  const language = getCodeLanguage(node, codeNode);
  const rawCode = getCodeText(node, codeNode).trimEnd();

  const codeLines = rawCode.split('\n');
  let minIndent = Infinity;

  for (const line of codeLines) {
    const trimmed = line.trim();
    if (trimmed.length === 0) {
      continue;
    }
    const leadingSpaces = line.match(/^\s*/)[0].length;
    if (leadingSpaces < minIndent) {
      minIndent = leadingSpaces;
    }
  }

  if (!isFinite(minIndent)) {
    minIndent = 0;
  }

  const dedentedLines =
    minIndent > 0
      ? codeLines.map((line) => line.slice(Math.min(minIndent, line.length)))
      : codeLines;

  const positiveIndents = dedentedLines
    .map((line) => line.match(/^\s*/)[0].length)
    .filter((indent) => indent > 0);

  let scaledLines = dedentedLines;

  if (positiveIndents.length > 0) {
    const baseIndent = Math.min(...positiveIndents);

    if (baseIndent > 4 && baseIndent % 4 === 0) {
      const scale = baseIndent / 4;
      scaledLines = dedentedLines.map((line) => {
        const match = line.match(/^(\s*)(.*)$/);
        const spaces = match[1].length;

        if (spaces === 0) {
          return match[2];
        }

        const normalizedSpaces = ' '.repeat(Math.round(spaces / scale));
        return normalizedSpaces + match[2];
      });
    }
  }

  const adjustedLines = scaledLines.map((line) => {
    const match = line.match(/^(\s*)(.*)$/);
    const content = match[2];

    if (/^[-*>]/.test(content)) {
      return content;
    }

    return line;
  });

  const normalizedCode = adjustedLines.join('\n');

  return `\`\`\`${language}\n${normalizedCode}\n\`\`\`\n`;
}

function getCodeText(preNode, codeNode) {
  const sourceNode = codeNode || preNode;
  let text = sourceNode.textContent || '';

  if (text.indexOf('Copy code') >= 0) {
    const splitContents = text.split('Copy code');
    text = splitContents.slice(1).join('Copy code');
  }

  return text.replace(/^\s*Copy\s*$/im, '');
}

function getCodeLanguage(preNode, codeNode) {
  const languageSource = getLanguageSource(preNode, codeNode);

  if (languageSource) {
    return languageSource;
  }

  const preText = preNode.textContent || '';
  const copyCodeIndex = preText.indexOf('Copy code');

  if (copyCodeIndex >= 0) {
    return preText.slice(0, copyCodeIndex).trim();
  }

  const firstLine = preText.split('\n')[0].trim();

  if (firstLine && firstLine !== 'Copy code' && !/\s/.test(firstLine)) {
    return firstLine;
  }

  return '';
}

function getLanguageSource(preNode, codeNode) {
  const nodes = [codeNode, preNode];

  for (var i = 0; i < nodes.length; i++) {
    const node = nodes[i];

    if (!node) {
      continue;
    }

    const dataLanguage =
      node.getAttribute('data-language') ||
      node.getAttribute('data-lang') ||
      node.getAttribute('lang');

    if (dataLanguage) {
      return dataLanguage.trim();
    }

    const className = typeof node.className === 'string' ? node.className : '';
    const languageMatch = className.match(/(?:^|\s)language-([^\s]+)/);

    if (languageMatch) {
      return languageMatch[1];
    }
  }

  return '';
}

module.exports = {
  parseInlineCode,
  parseCodeBlock,
};
