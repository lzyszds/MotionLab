import { useMemo, useState } from 'react';
import {
  FileText,
  Braces,
  Terminal,
  FileCode2,
  Download,
  Copy,
  Trash2,
  Plus,
  FolderArchive,
} from 'lucide-react';
import JSZip from 'jszip';
import { ALL_DEMOS, STYLES, demosOfStyle, type Demo, type StyleKey } from '../data';
import {
  collectionToMarkdown,
  demosToSkill,
  demosToMcpConfig,
  demosToMcpServer,
  demosToStandaloneHtml,
  demoToMarkdown,
} from '../lib/exporters';
import { copyText, downloadFile, downloadBlob, slugify } from '../lib/clipboard';
import { CodeBlock } from '../components/ui';
import { useToast } from '../components/hooks';

type Format = 'md' | 'skill' | 'mcp' | 'html';

const FORMATS: { key: Format; label: string; icon: typeof FileText; blurb: string }[] = [
  { key: 'md', label: 'Markdown', icon: FileText, blurb: '组合参考卡，直接粘贴给任意 AI' },
  { key: 'skill', label: 'Skill', icon: Braces, blurb: 'Anthropic Skill 格式 (SKILL.md)' },
  { key: 'mcp', label: 'MCP', icon: Terminal, blurb: 'MCP 服务端 + 客户端配置' },
  { key: 'html', label: 'HTML', icon: FileCode2, blurb: '可独立运行的单文件预览' },
];

interface Props {
  style: StyleKey;
  picked: string[];
  onRemove: (slug: string) => void;
  onAdd: (slug: string) => void;
  onClear: () => void;
}

export function StudioView({ style, picked, onRemove, onAdd, onClear }: Props) {
  const [format, setFormat] = useState<Format>('md');
  const [title, setTitle] = useState('My Motion Pack');
  const [goal, setGoal] = useState('一个 AI 写作助手的输入与生成反馈界面');
  const [mcpFile, setMcpFile] = useState<'config' | 'server'>('config');
  const toast = useToast();

  const demos = useMemo(() => ALL_DEMOS.filter((d) => picked.includes(d.slug)), [picked]);
  const skillName = slugify(title) || 'motion-pack';

  const output = useMemo(() => {
    if (demos.length === 0) return '// 请先从左侧动效库选择动效加入工作台。';
    switch (format) {
      case 'md':
        return collectionToMarkdown(demos, { title, goal });
      case 'skill':
        return demosToSkill(demos, { name: skillName });
      case 'mcp':
        return mcpFile === 'config' ? demosToMcpConfig(demos) : demosToMcpServer(demos);
      case 'html':
        return demosToStandaloneHtml(demos, title);
    }
  }, [demos, format, title, goal, skillName, mcpFile]);

  const fileName =
    format === 'md'
      ? `${skillName}.md`
      : format === 'skill'
        ? 'SKILL.md'
        : format === 'mcp'
          ? mcpFile === 'config'
            ? 'mcp-config.json'
            : 'motionlab-motion-server.mjs'
          : `${skillName}-preview.html`;

  async function copyAll() {
    const ok = await copyText(output);
    toast(ok ? `已复制 ${fileName}` : '复制失败', ok ? 'ok' : 'warn');
  }

  function downloadOne() {
    const type =
      format === 'html' ? 'text/html;charset=utf-8' : format === 'mcp' && mcpFile === 'config' ? 'application/json;charset=utf-8' : 'text/plain;charset=utf-8';
    downloadFile(fileName, output, type);
    toast(`已下载 ${fileName}`);
  }

  async function downloadZip() {
    if (!demos.length) return;
    const zip = new JSZip();
    const root = zip.folder(skillName)!;

    // Skill bundle
    root.file(
      'SKILL.md',
      demosToSkill(demos, { name: skillName }),
    );
    const refs = root.folder('references')!;
    demos.forEach((d) => refs.file(`${d.slug}.md`, demoToMarkdown(d)));

    // MCP
    const mcp = root.folder('mcp')!;
    mcp.file('motionlab-motion-server.mjs', demosToMcpServer(demos));
    mcp.file(
      'mcp-config.json',
      demosToMcpConfig(demos).replace('/absolute/path/to/motionlab-motion-server.mjs', `\${workspaceFolder}/${skillName}/mcp/motionlab-motion-server.mjs`),
    );

    // Collection + standalone
    root.file('COLLECTION.md', collectionToMarkdown(demos, { title, goal }));
    root.file(`${skillName}-preview.html`, demosToStandaloneHtml(demos, title));

    root.file(
      'README.md',
      `# ${title}

由 MotionLab 导出 · ${demos.length} 个微动效 · ${new Date().toISOString().slice(0, 10)}

## 内容

- \`SKILL.md\` — Claude / Agent Skill（frontmatter + 目录 + 设计系统）
- \`references/*.md\` — 每个动效的独立参考卡（HTML / CSS / JS / Prompt）
- \`mcp/motionlab-motion-server.mjs\` — 零依赖 MCP 服务端（stdio JSON-RPC）
- \`mcp/mcp-config.json\` — 客户端注册片段
- \`COLLECTION.md\` — 组合 Prompt
- \`${skillName}-preview.html\` — 可直接打开的单文件预览

## 安装为 Skill

\`\`\`bash
cp -r ${skillName} ~/.claude/skills/
\`\`\`

## 注册 MCP

把 \`mcp/mcp-config.json\` 中的条目合并进你的 MCP 客户端配置，并将 \`args\` 指向 \`motionlab-motion-server.mjs\` 的绝对路径。

## 包含动效

${demos.map((d) => `- ${d.name} · ${d.cn} (\`${d.slug}\`)`).join('\n')}
`,
    );

    const blob = await zip.generateAsync({ type: 'blob' });
    downloadBlob(`${skillName}.zip`, blob);
    toast(`已打包下载 ${skillName}.zip`);
  }

  // current family first, so the quick-add row follows the library the user is in
  const addable = [...demosOfStyle(style), ...ALL_DEMOS.filter((d) => demosOfStyle(style).every((x) => x.slug !== d.slug))]
    .filter((d) => !picked.includes(d.slug));

  return (
    <div className="studio">
      <header className="studio-head">
        <div className="library-title">
          <h1>导出 Studio</h1>
          <p>把选中的动效打包成 AI 可直接消费的 Markdown / Skill / MCP。复制、下载或一键生成完整工程包。</p>
        </div>
        <div className="studio-head-actions">
          <button type="button" className="btn is-sm is-primary" onClick={copyAll} disabled={!demos.length}>
            <Copy size={13} aria-hidden /> 复制当前
          </button>
          <button type="button" className="btn is-sm" onClick={downloadOne} disabled={!demos.length}>
            <Download size={13} aria-hidden /> 下载文件
          </button>
          <button type="button" className="btn is-sm is-accent" onClick={downloadZip} disabled={!demos.length}>
            <FolderArchive size={13} aria-hidden /> 下载 Skill 包 (.zip)
          </button>
        </div>
      </header>

      <div className="studio-layout">
        <section className="studio-side">
          <div className="studio-block ml-glass ml-specular" data-specular>
            <label className="field">
              <span>包名 / 标题</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="My Motion Pack" />
            </label>
            <label className="field">
              <span>组合目标（输出到 Prompt）</span>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                rows={2}
                placeholder="例如：Spotify 风格的播放控制面板"
              />
            </label>
          </div>

          <div className="studio-block ml-glass ml-specular" data-specular>
            <div className="studio-block-head">
              <h3>
                已选动效 <em>{demos.length}</em>
              </h3>
              {demos.length > 0 && (
                <button type="button" className="link-btn" onClick={onClear}>
                  全部移除
                </button>
              )}
            </div>
            {demos.length === 0 ? (
              <p className="studio-empty">从左侧「全部动效」中点击 <Plus size={13} aria-hidden /> 加入。</p>
            ) : (
              <ul className="picked-list">
                {demos.map((d) => (
                  <li key={d.slug}>
                    <span className="picked-code">{d.code}</span>
                    <div className="picked-text">
                      <b>{d.name}</b>
                      <small>
                        {STYLES[d.style].label} · {d.cn}
                      </small>
                    </div>
                    <button type="button" className="picked-remove" onClick={() => onRemove(d.slug)} aria-label={`移除 ${d.name}`}>
                      <Trash2 size={13} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="studio-block ml-glass ml-specular" data-specular>
            <div className="studio-block-head">
              <h3>快速添加</h3>
            </div>
            <div className="quick-add">
              {addable.slice(0, 12).map((d: Demo) => (
                <button key={d.slug} type="button" className="quick-chip" onClick={() => onAdd(d.slug)}>
                  + {d.cn}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="studio-main">
          <div className="format-tabs" role="tablist" aria-label="导出格式">
            {FORMATS.map((f) => {
              const Icon = f.icon;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={format === f.key}
                  className={`format-tab${format === f.key ? ' is-on' : ''}`}
                  onClick={() => setFormat(f.key)}
                >
                  <Icon size={15} aria-hidden />
                  <span>
                    <b>{f.label}</b>
                    <small>{f.blurb}</small>
                  </span>
                </button>
              );
            })}
          </div>

          {format === 'mcp' && (
            <div className="mcp-toggle">
              <button
                type="button"
                className={`chip${mcpFile === 'config' ? ' is-on' : ''}`}
                onClick={() => setMcpFile('config')}
              >
                客户端配置 mcp-config.json
              </button>
              <button
                type="button"
                className={`chip${mcpFile === 'server' ? ' is-on' : ''}`}
                onClick={() => setMcpFile('server')}
              >
                服务端 motionlab-motion-server.mjs
              </button>
            </div>
          )}

          <div className="studio-output">
            <CodeBlock code={output} label={fileName} maxHeight={560} wrap={format !== 'mcp' || mcpFile === 'config'} />
          </div>
        </section>
      </div>
    </div>
  );
}
