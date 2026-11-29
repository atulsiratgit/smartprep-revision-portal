import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const renderedParts = useMemo(() => {
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g;
    const parts: Array<{ type: 'text' | 'math'; content: string; display: boolean }> = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: text.slice(lastIndex, match.index),
          display: false,
        });
      }
      const token = match[0];
      const isDisplay = token.startsWith('$$');
      const mathSource = isDisplay ? token.slice(2, -2) : token.slice(1, -1);
      parts.push({
        type: 'math',
        content: mathSource,
        display: isDisplay,
      });
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push({
        type: 'text',
        content: text.slice(lastIndex),
        display: false,
      });
    }

    return parts;
  }, [text]);

  return (
    <span className={className}>
      {renderedParts.map((part, idx) => {
        if (part.type === 'text') {
          return <React.Fragment key={idx}>{part.content}</React.Fragment>;
        }
        try {
          const html = katex.renderToString(part.content, {
            displayMode: part.display,
            throwOnError: false,
          });
          return (
            <span
              key={idx}
              className="inline-block align-middle"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          return <code key={idx}>{part.content}</code>;
        }
      })}
    </span>
  );
};
