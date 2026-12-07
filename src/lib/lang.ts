export type Lang = 'md' | 'code' | 'json' | 'html';

export function detectLang(filename: string): Lang {
  if (filename.endsWith('.md')) return 'md';
  if (filename.endsWith('.json')) return 'json';
  if (filename.endsWith('.html')) return 'html';
  return 'code';
}
