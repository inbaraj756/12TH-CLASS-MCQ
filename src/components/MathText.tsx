import React, { memo, useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

const katexCache = new Map<string, string>();

function renderCachedKatex(expr: string, displayMode: boolean): string {
  const key = `${displayMode ? 'D' : 'I'}:${expr}`;
  const cached = katexCache.get(key);
  if (cached !== undefined) return cached;
  const html = katex.renderToString(expr, {
    displayMode,
    throwOnError: false,
    strict: false,
  });
  katexCache.set(key, html);
  return html;
}

/**
 * Memoized KaTeX renderer with global expression cache so repeated renders
 * across questions and options execute in sub-millisecond time.
 */
export const MathText: React.FC<MathTextProps> = memo(({ text, className = '' }) => {
  const segments = useMemo(() => {
    const tokens: Array<{ type: 'text' | 'inline' | 'block'; content: string }> = [];
    let remaining = text;

    while (remaining.length > 0) {
      const blockStart = remaining.indexOf('$$');
      const inlineStart = remaining.indexOf('$');

      if (blockStart === -1 && inlineStart === -1) {
        tokens.push({ type: 'text', content: remaining });
        break;
      }

      if (blockStart !== -1 && (inlineStart === -1 || blockStart <= inlineStart)) {
        if (blockStart > 0) {
          tokens.push({ type: 'text', content: remaining.slice(0, blockStart) });
        }
        const blockEnd = remaining.indexOf('$$', blockStart + 2);
        if (blockEnd === -1) {
          tokens.push({ type: 'text', content: remaining.slice(blockStart) });
          break;
        }
        tokens.push({ type: 'block', content: remaining.slice(blockStart + 2, blockEnd) });
        remaining = remaining.slice(blockEnd + 2);
      } else {
        if (inlineStart > 0) {
          tokens.push({ type: 'text', content: remaining.slice(0, inlineStart) });
        }
        const inlineEnd = remaining.indexOf('$', inlineStart + 1);
        if (inlineEnd === -1) {
          tokens.push({ type: 'text', content: remaining.slice(inlineStart) });
          break;
        }
        tokens.push({ type: 'inline', content: remaining.slice(inlineStart + 1, inlineEnd) });
        remaining = remaining.slice(inlineEnd + 1);
      }
    }

    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
        }
        const isBlock = seg.type === 'block';
        const html = renderCachedKatex(seg.content, isBlock);
        return (
          <span
            key={idx}
            className={isBlock ? 'block my-2 overflow-x-auto' : 'inline-block align-baseline'}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
});

MathText.displayName = 'MathText';
