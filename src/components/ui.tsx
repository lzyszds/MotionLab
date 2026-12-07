import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText } from '../lib/clipboard';
import { useToast } from './hooks';
import { Highlighted } from './Highlighted';
import { detectLang } from '../lib/lang';

/* =========================================================================
   CodeBlock — monospace surface with a copy affordance.
   Dark-on-dark by design (code is always rendered on the ink surface).
   ========================================================================= */

export function CodeBlock({
  code,
  label,
  maxHeight = 360,
  wrap = true,
  highlight = true,
}: {
  code: string;
  label?: string;
  maxHeight?: number;
  wrap?: boolean;
  highlight?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1400);
    return () => clearTimeout(t);
  }, [copied]);

  async function onCopy() {
    const ok = await copyText(code);
    if (ok) {
      setCopied(true);
      toast('已复制到剪贴板');
    } else {
      toast('复制失败，请手动选择', 'warn');
    }
  }

  const lang = label ? detectLang(label) : 'code';

  return (
    <div className="codeblock">
      <div className="codeblock-bar">
        <span className="codeblock-label">{label ?? 'code'}</span>
        <span className="codeblock-spacer" />
        <button type="button" className="codeblock-copy" onClick={onCopy} aria-label={`复制 ${label ?? '代码'}`}>
          {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
          <span>{copied ? '已复制' : '复制'}</span>
        </button>
      </div>
      <pre
        className={`code codeblock-body${wrap ? ' is-wrap' : ''}`}
        style={{ maxHeight, overflow: 'auto' }}
        tabIndex={0}
      >
        <code className={`hl hl-${lang}`}>{highlight ? <Highlighted code={code} lang={lang} /> : code}</code>
      </pre>
    </div>
  );
}

/* =========================================================================
   Modal — native <dialog>, so focus trap / Esc / backdrop come for free.
   ========================================================================= */

export function Modal({
  open,
  onClose,
  children,
  labelledBy,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg || !open) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    dlg.addEventListener('cancel', onCancel);
    return () => dlg.removeEventListener('cancel', onCancel);
  }, [onClose, open]);

  return (
    <dialog
      ref={ref}
      className="dlg"
      aria-labelledby={labelledBy}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {open && children}
    </dialog>
  );
}
