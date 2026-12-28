import type { ReactNode } from "react";

import { portfolio } from "@/data/portfolio";

// only the portfolio's own addresses become links, so an answer cannot send visitors elsewhere
const { email, socials } = portfolio.contact;
const LINKS = new Set([
  `mailto:${email}`,
  ...socials.map((social) => social.url),
  ...portfolio.projects.flatMap((project) => project.links.map((link) => link.url)),
]);

// **bold**, [label](url), a bare URL or an email address
const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)]*[^\s).,;:!?])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
const LIST_ITEM = /^\s*(?:[-*•]|(\d+)[.)])\s+(.*)$/;

function link(href: string, label: string, key: number): ReactNode {
  if (!LINKS.has(href.replace(/\/$/, "")) && !LINKS.has(href)) return label;
  return (
    <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="text-link hover:underline">
      {label}
    </a>
  );
}

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let from = 0;
  for (const match of text.matchAll(INLINE)) {
    const [whole, bold, label, href, url, address] = match;
    parts.push(text.slice(from, match.index));
    if (bold) parts.push(<strong key={match.index}>{inline(bold)}</strong>);
    else if (href) parts.push(link(href, label, match.index));
    else if (url) parts.push(link(url, url, match.index));
    else parts.push(link(`mailto:${address}`, address, match.index));
    from = match.index + whole.length;
  }
  parts.push(text.slice(from));
  return parts;
}

/** Hides markup that is only half typed. */
function trimPartial(text: string): string {
  let result = text.replace(/\[([^\]]*)(\](\([^)\s]*)?)?$/, "$1").replace(/(^|[^*])\*$/, "$1");
  if (result.split("**").length % 2 === 0) {
    const last = result.lastIndexOf("**");
    result = result.slice(0, last) + result.slice(last + 2);
  }
  return result;
}

/** The text without markup, for screen reader announcements. */
export function toPlainText(text: string): string {
  return text.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)\s]*\)/g, "$1");
}

export function hasLink(text: string): boolean {
  return [...text.matchAll(INLINE)].some(([, bold]) => bold === undefined || hasLink(bold));
}

type Block = { list?: "ul" | "ol"; lines: string[] };

function toBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  let open = false;
  for (const line of text.split("\n")) {
    if (!line.trim()) {
      open = false;
      continue;
    }
    const item = LIST_ITEM.exec(line);
    const list = item ? (item[1] ? "ol" : "ul") : undefined;
    const last = blocks.at(-1);
    if (open && last && last.list === list) last.lines.push(item ? item[2] : line);
    else blocks.push({ list, lines: [item ? item[2] : line] });
    open = true;
  }
  return blocks;
}

/** Model text with bold, lists and links only. Never renders HTML. */
export function RichText({ text }: { text: string }) {
  return toBlocks(trimPartial(text)).map(({ list: List, lines }, index) =>
    List ? (
      <List key={index} className={List === "ul" ? "list-disc pl-5" : "list-decimal pl-5"}>
        {lines.map((line, item) => (
          <li key={item}>{inline(line)}</li>
        ))}
      </List>
    ) : (
      <p key={index} className="whitespace-pre-line">
        {inline(lines.join("\n"))}
      </p>
    ),
  );
}
