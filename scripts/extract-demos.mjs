// Extracts DEMOS from the three Motion Studio Pro / Curated source files.
// Each demo's CSS is scoped by its class prefix (e.g. `d01-`), HTML snippet and
// `init(root)` source are pulled verbatim. Shared app chrome is dropped.
import fs from 'node:fs';

const FILES = [
  { file: './references/motion-studio-pro.html', pack: 'pro' },
  { file: './references/motion-studio-curated.html', pack: 'curated' },
  { file: './references/motion-studio-pro-vol2.html', pack: 'pro2' },
  { file: './references/motion-studio-tactile.html', pack: 'tactile', style: 'macaron' },
  { file: './references/motion-studio-tactile-vol2.html', pack: 'tactile2', style: 'macaron' },
  { file: './scripts/ice/swiss.json', pack: 'ice', style: 'ice', structured: true },
  { file: './scripts/ice/ext.json', pack: 'ice', style: 'ice', structured: true },
  { file: './scripts/ice/liquid.json', pack: 'liquid', style: 'ice', structured: true },
  { file: './scripts/ice/neu.json', pack: 'neu', style: 'neu', structured: true },
  { file: './scripts/ice/geo.json', pack: 'geo', style: 'geo', structured: true },
  { file: './scripts/ice/comic.json', pack: 'comic', style: 'comic', structured: true },
];

function findBlock(src, startMarker) {
  const start = src.indexOf(startMarker);
  if (start < 0) throw new Error('marker not found: ' + startMarker);
  const open = src.indexOf('[', start);
  let depth = 0, i = open, inStr = null, inTpl = false, inLine = false, inBlock = false;
  for (; i < src.length; i++) {
    const c = src[i], p = src[i - 1];
    if (inLine) { if (c === '\n') inLine = false; continue; }
    if (inBlock) { if (c === '/' && p === '*') inBlock = false; continue; }
    if (inStr) { if (c === '\\') { i++; continue; } if (c === inStr) inStr = null; continue; }
    if (inTpl) { if (c === '\\') { i++; continue; } if (c === '`') inTpl = false; continue; }
    if (c === '/' && p === '/') { inLine = true; continue; }
    if (c === '/' && p === '*') { inBlock = true; continue; }
    if (c === "'" || c === '"') { inStr = c; continue; }
    if (c === '`') { inTpl = true; continue; }
    if (c === '[') depth++;
    else if (c === ']') { depth--; if (depth === 0) return src.slice(open, i + 1); }
  }
  throw new Error('unbalanced');
}

// Split CSS into top-level rules; braces inside parens don't count.
function parseCss(src) {
  const s = src.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [];
  let buf = '', depth = 0, inStr = null;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inStr) {
      buf += c;
      if (c === '\\') { buf += s[++i] ?? ''; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'") { inStr = c; buf += c; continue; }
    if (c === '{') { depth++; buf += c; continue; }
    if (c === '}') {
      depth--;
      buf += c;
      if (depth === 0) { rules.push(buf.trim()); buf = ''; }
      continue;
    }
    buf += c;
  }
  return rules.filter(Boolean);
}

function selectorsOf(rule) {
  const idx = rule.indexOf('{');
  return rule.slice(0, idx);
}

function classesOf(selector) {
  return (selector.match(/\.[A-Za-z0-9_-]+/g) || []).map((x) => x.slice(1));
}

// Files that are already split into per-demo records (see scripts/ice/*.json)
// skip HTML parsing entirely.
function loadStructured(file, pack, designStyle) {
  const demos = JSON.parse(fs.readFileSync(file, 'utf8'));
  return demos.map((d) => ({
    pack,
    style: designStyle,
    id: d.id,
    num: d.num,
    cat: d.cat,
    name: d.name,
    cn: d.cn ?? d.catName,
    html: d.html,
    css: d.css,
    keyframes: '',
    init: d.init,
    prefixes: [],
  }));
}

const all = [];
for (const entry of FILES) {
  if (entry.structured) {
    all.push(...loadStructured(entry.file, entry.pack, entry.style));
    console.log(entry.file, 'demos:', all.filter((d) => d.pack === entry.pack).length);
    continue;
  }
  const { file, pack, style: designStyle = 'studio' } = entry;
  const src = fs.readFileSync(file, 'utf8');
  const styleSrc = src.match(/<style>([\s\S]*?)<\/style>/)[1];
  const rules = parseCss(styleSrc);
  const keyframes = rules.filter((r) => r.startsWith('@keyframes')).join('\n');
  const plainRules = rules.filter((r) => !r.startsWith('@'));

  const demos = new Function('return ' + findBlock(src, 'const DEMOS = ['))();
  console.log(file, 'demos:', demos.length);

  for (const d of demos) {
    const cls = [...new Set(Array.from(d.html.matchAll(/class="([^"]+)"/g)).flatMap((m) => m[1].split(/\s+/)).filter(Boolean))];
    const prefixes = [...new Set(cls.map((c) => c.match(/^([a-z]\d{2})-?/)?.[1]).filter(Boolean))];

    // A rule belongs to a demo if it targets one of the demo's prefixed classes
    // (p01-, d01-, …) OR a shared primitive the demo's html actually uses
    // (.pocket-glass, .sticker, .tactile-surface …). Without the latter, shared
    // design primitives were dropped and components lost their whole look.
    const usedClasses = new Set(cls);
    const owned = plainRules.filter((r) => {
      const cs = classesOf(selectorsOf(r));
      return cs.some(
        (c) => prefixes.some((p) => c === p || c.startsWith(p + '-')) || usedClasses.has(c),
      );
    });

    all.push({
      pack,
      style: designStyle,
      id: d.id,
      num: d.num,
      cat: d.cat,
      name: d.name,
      cn: d.cn,
      html: d.html,
      // Append the file's keyframes to the scoped rules so the injected CSS is
      // self-contained (the runtime injects `css`, and animation-name refs need
      // their @keyframes present in the same sheet).
      css: [owned.join('\n'), keyframes].filter(Boolean).join('\n'),
      keyframes,
      // the source files write inits as method shorthand; stored as a plain
      // declaration, both the runtime and the standalone export can call it
      init: `function ${(d.init || function () {}).toString()}`,
      // studio demos keep bare selectors; the standalone export needs them
      // under their stage
      cssScoped: designStyle === 'studio',
      prefixes,
    });
  }
}

fs.writeFileSync('./scripts/demos.json', JSON.stringify(all, null, 1));
console.log('total', all.length);

// Verification: custom demo classes in html must appear in css
function missing(list) {
  const out = [];
  const tw = /^(w-|h-|flex$|grid$|items-|justify-|gap-|text-|font-|px-|py-|p-|m-|bg-|rounded|border|absolute|relative|inset-|z-|overflow-|pointer-|truncate|tracking-|leading-|tabular|opacity-|scale-|translate|shadow|fill-|stroke-|top-|bottom-|left-|right-|whitespace-|break-|shrink-|snap-|divide-|ring|isolate|backdrop-|blur|select-|touch-|cursor-|transition|animate-|col-|row-|space-|min-|max-|inline|block|hidden|static|sticky|fixed|uppercase|underline|italic|antialiased|-mt-|-mb-|-ml-|-mr-|-translate|-rotate|-skew)/;
  for (const d of list) {
    const cls = [...new Set(Array.from(d.html.matchAll(/class="([^"]+)"/g)).flatMap((m) => m[1].split(/\s+/)).filter(Boolean))];
    for (const c of cls) {
      if (tw.test(c)) continue;
      if (c.startsWith('is-') || c.startsWith('data-')) continue;
      if (!/^[a-z]\d\d-/.test(c)) continue;
      const esc = c.replace(/-/g, '\\-');
      if (!new RegExp('\\.' + esc + '(?![A-Za-z0-9_-])').test(d.css)) out.push([d.pack + d.num, d.id, c]);
    }
  }
  return out;
}
console.log('missing custom classes:', JSON.stringify(missing(all)));
