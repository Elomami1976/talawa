/**
 * Minimal, dependency-free Markdown -> HTML renderer.
 *
 * Deliberately small: it covers exactly the subset used by the Quran Video
 * Skill documents (headings, paragraphs, lists, tables, fenced code, block
 * quotes, rules, and inline emphasis/code/links). Running at build time on
 * our own trusted content means no client-side JS and no new dependency,
 * but every value is still HTML-escaped before it reaches the output.
 *
 * Tailwind classes are emitted inline because the project does not include
 * @tailwindcss/typography (the `prose` classes elsewhere in the codebase are
 * inert), so there is no global stylesheet to lean on.
 */

const CLS = {
  h1: "mt-0 mb-4 text-2xl sm:text-3xl font-bold tracking-tight",
  h2: "mt-10 mb-3 text-xl font-bold tracking-tight scroll-mt-24",
  h3: "mt-7 mb-2 text-base font-semibold scroll-mt-24",
  h4: "mt-5 mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground",
  p: "my-4 leading-relaxed text-[0.975rem] text-foreground/90",
  ul: "my-4 ml-5 list-disc space-y-1.5 text-[0.975rem] leading-relaxed text-foreground/90",
  ol: "my-4 ml-5 list-decimal space-y-1.5 text-[0.975rem] leading-relaxed text-foreground/90",
  blockquote:
    "my-5 border-l-4 border-primary/60 pl-4 italic text-muted-foreground",
  pre: "my-5 overflow-x-auto rounded-lg border bg-muted p-4 text-xs leading-relaxed",
  hr: "my-8 border-border",
  tableWrap: "my-5 overflow-x-auto rounded-lg border",
  table: "w-full border-collapse text-left text-sm",
  th: "border-b bg-muted/60 px-3 py-2 font-semibold align-top",
  td: "border-b border-border/60 px-3 py-2 align-top text-foreground/90",
  code: "rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em]",
  a: "text-primary underline underline-offset-2 hover:no-underline",
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** GitHub-style heading slug, used for in-page anchors. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/[^a-z0-9؀-ۿ]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function renderInline(raw: string): string {
  let out = escapeHtml(raw);

  // `code` first, so emphasis markers inside it are left alone.
  const codeSpans: string[] = [];
  out = out.replace(/`([^`]+)`/g, (_m, code: string) => {
    codeSpans.push(`<code class="${CLS.code}">${code}</code>`);
    return `\u0000${codeSpans.length - 1}\u0000`;
  });

  // [text](href) - only http(s), mailto and site-relative targets.
  out = out.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (match, text: string, href: string) => {
      const safe = /^(https?:\/\/|mailto:|\/|#)/.test(href);
      if (!safe) return match;
      const external = href.startsWith("http");
      const attrs = external
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";
      return `<a class="${CLS.a}" href="${href}"${attrs}>${text}</a>`;
    }
  );

  out = out
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>");

  return out.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => codeSpans[+i]);
}

function renderTableRow(line: string): string[] {
  return line
    .replace(/^\s*\|/, "")
    .replace(/\|\s*$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

const isTableDivider = (line: string) =>
  /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(line) && line.includes("-");

export interface MarkdownHeading {
  level: number;
  text: string;
  id: string;
}

export interface RenderedMarkdown {
  html: string;
  headings: MarkdownHeading[];
}

export function renderMarkdown(source: string): RenderedMarkdown {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  const headings: MarkdownHeading[] = [];
  let i = 0;

  const flushParagraph = (buffer: string[]) => {
    if (!buffer.length) return;
    out.push(`<p class="${CLS.p}">${renderInline(buffer.join(" "))}</p>`);
    buffer.length = 0;
  };

  const paragraph: string[] = [];

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block.
    if (/^\s*```/.test(line)) {
      flushParagraph(paragraph);
      i++;
      const code: string[] = [];
      while (i < lines.length && !/^\s*```/.test(lines[i])) {
        code.push(lines[i]);
        i++;
      }
      i++; // closing fence
      out.push(
        `<pre class="${CLS.pre}"><code>${escapeHtml(code.join("\n"))}</code></pre>`
      );
      continue;
    }

    // Heading.
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      flushParagraph(paragraph);
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugify(text);
      if (level >= 2 && level <= 3) headings.push({ level, text, id });
      const cls =
        level === 1 ? CLS.h1 : level === 2 ? CLS.h2 : level === 3 ? CLS.h3 : CLS.h4;
      const tag = `h${Math.min(level, 4)}`;
      out.push(
        `<${tag} id="${id}" class="${cls}">${renderInline(text)}</${tag}>`
      );
      i++;
      continue;
    }

    // Horizontal rule.
    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) {
      flushParagraph(paragraph);
      out.push(`<hr class="${CLS.hr}" />`);
      i++;
      continue;
    }

    // Table.
    if (/^\s*\|/.test(line) && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      flushParagraph(paragraph);
      const head = renderTableRow(line);
      i += 2;
      const body: string[][] = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        body.push(renderTableRow(lines[i]));
        i++;
      }
      const thead = head
        .map((cell) => `<th class="${CLS.th}">${renderInline(cell)}</th>`)
        .join("");
      const tbody = body
        .map(
          (row) =>
            `<tr>${row
              .map((cell) => `<td class="${CLS.td}">${renderInline(cell)}</td>`)
              .join("")}</tr>`
        )
        .join("");
      out.push(
        `<div class="${CLS.tableWrap}"><table class="${CLS.table}"><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`
      );
      continue;
    }

    // Block quote (consecutive `>` lines collapse into one quote).
    if (/^\s*>\s?/.test(line)) {
      flushParagraph(paragraph);
      const quote: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      out.push(
        `<blockquote class="${CLS.blockquote}">${renderInline(
          quote.join(" ")
        )}</blockquote>`
      );
      continue;
    }

    // Lists.
    const bullet = /^\s*[-*+]\s+(.*)$/.exec(line);
    const ordered = /^\s*\d+[.)]\s+(.*)$/.exec(line);
    if (bullet || ordered) {
      flushParagraph(paragraph);
      const isOrdered = Boolean(ordered);
      const items: string[] = [];
      while (i < lines.length) {
        const current = lines[i];
        const match = isOrdered
          ? /^\s*\d+[.)]\s+(.*)$/.exec(current)
          : /^\s*[-*+]\s+(.*)$/.exec(current);
        if (match) {
          items.push(match[1].trim());
          i++;
          continue;
        }
        // Continuation line of the previous item.
        if (items.length && /^\s{2,}\S/.test(current)) {
          items[items.length - 1] += ` ${current.trim()}`;
          i++;
          continue;
        }
        break;
      }
      const tag = isOrdered ? "ol" : "ul";
      const cls = isOrdered ? CLS.ol : CLS.ul;
      out.push(
        `<${tag} class="${cls}">${items
          .map((item) => `<li>${renderInline(item)}</li>`)
          .join("")}</${tag}>`
      );
      continue;
    }

    // Blank line ends a paragraph.
    if (!line.trim()) {
      flushParagraph(paragraph);
      i++;
      continue;
    }

    paragraph.push(line.trim());
    i++;
  }

  flushParagraph(paragraph);

  return { html: out.join("\n"), headings };
}

/**
 * Markdown -> plain text, for the `.txt` editions. Keeps the structure
 * readable for a model reading a flat file: headings become underlined
 * lines, tables and code blocks are preserved verbatim.
 */
export function markdownToPlainText(source: string): string {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let inCode = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
      continue;
    }
    if (inCode) {
      out.push(`    ${line}`);
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      const text = stripInline(heading[2]);
      const level = heading[1].length;
      out.push("");
      if (level === 1) {
        out.push(text.toUpperCase());
        out.push("=".repeat(Math.min(text.length, 72)));
      } else if (level === 2) {
        out.push(text);
        out.push("-".repeat(Math.min(text.length, 72)));
      } else {
        out.push(`${text}`);
      }
      continue;
    }
    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) {
      out.push("");
      out.push("-".repeat(72));
      continue;
    }
    out.push(stripInline(line));
  }

  return out.join("\n").replace(/\n{4,}/g, "\n\n\n").trim() + "\n";
}

function stripInline(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1 ($2)")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1$2");
}

/**
 * Turns the cross-document references used in the Skill sources
 * (`` `references/quranic-typography.md` ``) into links to the browsable
 * pages, so the documentation is navigable on the site while the canonical
 * Markdown keeps working as plain files.
 */
export function linkSkillDocuments(html: string, basePath: string): string {
  return html.replace(
    /<code class="([^"]*)">(references|examples)\/([a-z0-9-]+)\.md<\/code>/g,
    (_match, cls: string, dir: string, slug: string) =>
      `<a class="${CLS.a}" href="${basePath}/${dir}/${slug}"><code class="${cls}">${dir}/${slug}.md</code></a>`
  );
}
