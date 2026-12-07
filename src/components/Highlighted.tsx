import { useMemo } from 'react';

/* =========================================================================
   Lightweight, dependency-free highlighting for the export previews.
   Renders by line so 3k-line payloads stay cheap; never injects HTML —
   everything goes through React text nodes.
   ========================================================================= */

import type { Lang } from '../lib/lang';

const MD_INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|#[^\s]*)/g;

function mdLine(line: string, key: number) {
  // fenced blocks pass through untouched by the caller
  if (/^#{1,6}\s/.test(line)) {
    return (
      <div key={key} className="hl-h">
        {line}
      </div>
    );
  }
  if (/^>\s?/.test(line)) {
    return (
      <div key={key} className="hl-quote">
        {line}
      </div>
    );
  }
  if (/^```/.test(line)) {
    return (
      <div key={key} className="hl-fence">
        {line}
      </div>
    );
  }
  if (/^\s*[-*]\s/.test(line) || /^\s*\d+\.\s/.test(line)) {
    return (
      <div key={key} className="hl-li">
        {inlineTokens(line, key)}
      </div>
    );
  }
  if (/^\|/.test(line)) {
    return (
      <div key={key} className="hl-table">
        {line}
      </div>
    );
  }
  if (line.trim() === '') return <div key={key}>{' '}</div>;
  return <div key={key}>{inlineTokens(line, key)}</div>;
}

function inlineTokens(line: string, key: number) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  MD_INLINE.lastIndex = 0;
  let i = 0;
  while ((m = MD_INLINE.exec(line))) {
    if (m.index > last) parts.push(line.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) parts.push(<strong key={i++}>{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith('`')) parts.push(<code key={i++} className="hl-code">{tok.slice(1, -1)}</code>);
    else if (tok.startsWith('[')) parts.push(<span key={i++} className="hl-link">{tok}</span>);
    else if (tok.startsWith('#')) parts.push(<span key={i++} className="hl-tag">{tok}</span>);
    else parts.push(tok);
    last = m.index + tok.length;
  }
  if (last < line.length) parts.push(line.slice(last));
  return <span key={key}>{parts.length ? parts : ' '}</span>;
}

function codeLine(line: string, key: number, lang: Lang) {
  if (lang === 'md') return mdLine(line, key);
  const trimmed = line.trim();
  if (lang === 'json') {
    if (/^["\w-]+":?\s*$/i.test(trimmed) || /"[^"]+":/.test(trimmed)) {
      // key: value — split key for coloring
      const idx = trimmed.indexOf(':');
      if (idx > 0 && trimmed.startsWith('"')) {
        const lead = line.slice(0, line.indexOf(trimmed));
        return (
          <div key={key}>
            {lead}
            <span className="hl-key">{trimmed.slice(0, idx + 1)}</span>
            <span className="hl-val">{line.slice(lead.length + idx + 1)}</span>
          </div>
        );
      }
    }
  }
  if (/^\s*\/\//.test(line) || /^\s*\/\*/.test(line) || /^\s*\*/.test(line) || /^\s*#/.test(line) && lang !== 'html') {
    return (
      <div key={key} className="hl-comment">
        {line}
      </div>
    );
  }
  if (lang === 'html' && /<\/?[\w-]+/.test(line)) {
    return (
      <div key={key}>
        {line.split(/(<\/?[\w-]+|>|\/>)/g).map((seg, j) =>
          /^<\/?[\w-]+$|^\/?>$/.test(seg) ? (
            <span key={j} className="hl-tag2">
              {seg}
            </span>
          ) : (
            <span key={j}>{seg}</span>
          ),
        )}
      </div>
    );
  }
  return <div key={key}>{line || ' '}</div>;
}

export function Highlighted({ code, lang }: { code: string; lang: Lang }) {
  const lines = useMemo(() => code.split('\n'), [code]);
  return <>{lines.map((l, i) => codeLine(l, i, lang))}</>;
}
