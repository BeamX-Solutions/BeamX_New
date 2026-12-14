import { Fragment, type ReactNode } from "react";

// A small Markdown renderer for the AI-written advisories: headings, paragraphs,
// bullet and numbered lists, bold, italics and rules. It builds React elements
// (never raw HTML), so whatever the model writes can't inject markup.

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  // Backslash escapes (the model writes RUNWAY\_CRITICAL) come first, so an
  // escaped * or _ prints as itself instead of starting emphasis.
  const re = /(\\[\\`*_{}[\]()#+\-.!>~|]|\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|_[^_\s][^_]*_)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("\\")) out.push(t.slice(1));
    else if (t.startsWith("**") || t.startsWith("__")) out.push(<strong key={i++}>{inline(t.slice(2, -2))}</strong>);
    else out.push(<em key={i++}>{inline(t.slice(1, -1))}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let para: string[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let k = 0;

  const flushPara = () => {
    if (para.length) blocks.push(<p key={k++}>{inline(para.join(" "))}</p>);
    para = [];
  };
  const flushList = () => {
    if (!list) return;
    const items = list.items.map((it, i) => <li key={i}>{inline(it)}</li>);
    blocks.push(list.ordered ? <ol key={k++}>{items}</ol> : <ul key={k++}>{items}</ul>);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flushPara(); flushList(); continue; }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      flushPara(); flushList();
      const level = h[1].length;
      const content = inline(h[2].replace(/\*\*/g, ""));
      blocks.push(level <= 2 ? <h3 key={k++}>{content}</h3> : <h4 key={k++}>{content}</h4>);
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) { flushPara(); flushList(); blocks.push(<hr key={k++} />); continue; }
    const bullet = /^[-*•]\s+(.*)$/.exec(line);
    const num = /^\d+[.)]\s+(.*)$/.exec(line);
    if (bullet || num) {
      flushPara();
      const ordered = Boolean(num);
      if (list && list.ordered !== ordered) flushList();
      if (!list) list = { ordered, items: [] };
      list.items.push((bullet ?? num)![1]);
      continue;
    }
    flushList();
    para.push(line);
  }
  flushPara();
  flushList();
  return <Fragment>{blocks}</Fragment>;
}
