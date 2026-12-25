import React from 'react';

type TokenKind = 'plain' | 'comment' | 'kw' | 'str' | 'tag' | 'attr' | 'num' | 'punct';

interface Token {
  kind: TokenKind;
  value: string;
}

const TOKEN_RE =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(import|from|export|default|function|return|const|let|new|if|else|type|interface)\b|(<\/?[A-Z][A-Za-z0-9.]*)|\b([a-zA-Z_][\w-]*)(?==)|\b(\d+(?:\.\d+)?)\b|([{}()[\]<>/;,=.])/g;

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  const re = new RegExp(TOKEN_RE.source, 'g');
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = re.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'plain', value: line.slice(lastIndex, match.index) });
    }

    let kind: TokenKind = 'plain';
    if (match[1]) kind = 'comment';
    else if (match[2]) kind = 'str';
    else if (match[3]) kind = 'kw';
    else if (match[4]) kind = 'tag';
    else if (match[5]) kind = 'attr';
    else if (match[6]) kind = 'num';
    else if (match[7]) kind = 'punct';

    tokens.push({ kind, value: match[0] });
    lastIndex = re.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ kind: 'plain', value: line.slice(lastIndex) });
  }

  return tokens;
}

interface CodeBlockProps {
  code: string;
  lineNumbers?: boolean;
  className?: string;
}

/**
 * Lightweight, dependency-free JSX highlighter for landing page visuals.
 * Decorative only — hidden from assistive technology.
 */
export function CodeBlock({ code, lineNumbers = false, className = '' }: CodeBlockProps) {
  const lines = code.split('\n');

  return (
    <div className={`lp-codeblock ${className}`} aria-hidden="true">
      {lines.map((line, index) => (
        <div className="lp-code-line" key={index}>
          {lineNumbers && (
            <span className="lp-code-ln">{String(index + 1).padStart(2, '0')}</span>
          )}
          <span className="lp-code-text">
            {line.length === 0
              ? '\u00a0'
              : tokenizeLine(line).map((token, tokenIndex) => (
                  <span
                    key={tokenIndex}
                    className={token.kind === 'plain' ? undefined : `lp-tok-${token.kind}`}
                  >
                    {token.value}
                  </span>
                ))}
          </span>
        </div>
      ))}
    </div>
  );
}
