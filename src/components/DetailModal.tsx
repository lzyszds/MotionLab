import { createElement, useMemo, useRef, useState } from 'react';
import { X, ExternalLink, Sun, Moon } from 'lucide-react';
import type { Demo } from '../data';
import { Modal, CodeBlock, Segmented } from './ui';
import { demoToMarkdown, DESIGN_SYSTEM } from '../lib/exporters';
import { copyText } from '../lib/clipboard';
import { useDemoMount, demoInitSource, hostProps } from '../lib/runtime';
import { useToast } from './hooks';

type Tab = 'live' | 'prompt' | 'html' | 'css' | 'js' | 'md';

const TABS: { key: Tab; label: string }[] = [
  { key: 'live', label: '体验' },
  { key: 'prompt', label: 'AI Prompt' },
  { key: 'html', label: 'HTML' },
  { key: 'css', label: 'CSS' },
  { key: 'js', label: 'JS' },
  { key: 'md', label: 'Markdown' },
];

function LivePreview({ demo, light }: { demo: Demo; light: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const markup = useDemoMount(ref, demo);
  return (
    <div className={`stage detail-live mstage style-${demo.style}${light ? ' is-light' : ''}`}>
      <div className="ml-card-host" ref={ref}>
        {markup && createElement(markup.tag, hostProps(markup))}
      </div>
    </div>
  );
}

export default function DetailModal({ demo, onClose }: { demo: Demo | null; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>('live');
  const [light, setLight] = useState(false);
  const toast = useToast();

  const contents = useMemo(() => {
    if (!demo) return null;
    const prompt = `请使用 HTML + CSS + Vanilla JS（或 React）实现微交互动效「${demo.name} (${demo.cn})」。

约束：
${DESIGN_SYSTEM.rules.map((r) => '- ' + r).join('\n')}
- 物理曲线：--ease: ${DESIGN_SYSTEM.ease}；--spring: ${DESIGN_SYSTEM.spring}

DOM 结构参考：
${demo.html}

请输出：完整组件代码、每个交互触发点的说明、以及用到的高亮 token。`;
    return {
      prompt,
      html: `<div class="stage">\n  ${demo.html}\n</div>`,
      css: demo.css,
      js: demoInitSource(demo),
      md: demoToMarkdown(demo),
    };
  }, [demo]);

  const labelMap: Record<Exclude<Tab, 'live'>, string> = {
    prompt: 'prompt.txt',
    html: 'index.html',
    css: 'style.css',
    js: 'motion.js',
    md: 'reference.md',
  };

  const tabItems = TABS.map((t) => ({ value: t.key, label: t.label, ariaLabel: t.label }));

  return (
    <Modal open={!!demo} onClose={onClose} labelledBy="detail-dialog-title">
      {demo && contents && (
        <div className="detail ml-glass ml-specular" data-specular>
          <span id="detail-dialog-title" hidden>{`${demo.name} · ${demo.cn} 详情`}</span>
          <header className="detail-head">
            <div className="detail-titles">
              <span className="detail-code">{demo.code}</span>
              <h2>
                {demo.name}
                <span>{demo.cn}</span>
              </h2>
            </div>
            <div className="detail-head-actions">
              <button
                type="button"
                className="btn is-sm is-primary"
                onClick={async () => {
                  const ok = await copyText(contents.prompt);
                  toast(ok ? '已复制可粘贴的 AI Prompt' : '复制失败', ok ? 'ok' : 'warn');
                }}
              >
                <ExternalLink size={13} aria-hidden /> 复制 AI Prompt
              </button>
              <button
                type="button"
                className="icon-btn is-ghost"
                onClick={() => setLight((v) => !v)}
                aria-pressed={light}
                title={light ? '切到暗色舞台' : '切到亮色舞台'}
                aria-label={light ? '切到暗色舞台' : '切到亮色舞台'}
              >
                {light ? <Moon size={16} aria-hidden /> : <Sun size={16} aria-hidden />}
              </button>
              <button type="button" className="icon-btn is-ghost" onClick={onClose} aria-label="关闭 (Esc)">
                <X size={18} aria-hidden />
              </button>
            </div>
          </header>

          <div className="detail-sub">
            <p>
              {demo.cn} · {demo.sectionLabel}
            </p>
            <div className="detail-chips">
              <span className="chip mono">{demo.sectionLabel}</span>
              <span className="chip mono">{demo.packLabel}</span>
              <span className="chip mono">{demo.type}</span>
              {demo.tags.map((t) => (
                <span key={t} className="chip mono is-quiet">
                  #{t}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-tabs">
            <Segmented
              items={tabItems}
              value={tab}
              onChange={setTab}
              label="视图"
              className="detail-seg"
              thumb="neutral"
            />
          </div>

          <div className="detail-body">
            {tab === 'live' ? (
              <LivePreview key={light ? 'l' : 'd'} demo={demo} light={light} />
            ) : (
              <CodeBlock code={contents[tab]} label={labelMap[tab]} maxHeight={380} wrap={tab !== 'md'} />
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
