/**
 * A small Markdown subset renderer for this atlas.
 * Covers the constructs actually used in the person files:
 * front matter, headings, paragraphs, lists, tables, quotes,
 * fenced code, links, emphasis, and inline code.
 */

export function parseFrontMatter(raw) {
  const text = String(raw).replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  if (!text.startsWith("---\n")) return { data: {}, body: text };
  const end = text.indexOf("\n---\n", 4);
  if (end < 0) return { data: {}, body: text };
  const data = {};
  for (const line of text.slice(4, end).split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const m = trimmed.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[m[1]] = value;
  }
  return { data, body: text.slice(end + 5) };
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function emphasis(escaped) {
  return escaped
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/尚未核实/g, '<mark class="unverified">尚未核实</mark>')
    .replace(/not yet verified/gi, '<mark class="unverified">$&</mark>');
}

function formatPlain(src) {
  const re = /https?:\/\/[^\s<>)\]]+/g;
  let out = "";
  let last = 0;
  for (const match of src.matchAll(re)) {
    const index = match.index ?? 0;
    out += emphasis(escapeHtml(src.slice(last, index)));
    let url = match[0];
    let trail = "";
    while (/[.,;:)]$/.test(url)) {
      trail = url.slice(-1) + trail;
      url = url.slice(0, -1);
    }
    out += `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>`;
    out += escapeHtml(trail);
    last = index + match[0].length;
  }
  out += emphasis(escapeHtml(src.slice(last)));
  return out;
}

function renderCodes(src) {
  const parts = String(src).split(/(`[^`]*`)/g);
  return parts
    .map((part) => {
      if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      }
      return formatPlain(part);
    })
    .join("");
}

export function renderInline(src, linkFn) {
  const link = linkFn || ((href) => href);
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let out = "";
  let last = 0;
  for (const match of String(src).matchAll(re)) {
    const index = match.index ?? 0;
    out += renderCodes(src.slice(last, index));
    const href = link(match[2]);
    const external = /^(https?:)?\/\//.test(href);
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    out += `<a href="${escapeHtml(href)}"${attrs}>${renderCodes(match[1])}</a>`;
    last = index + match[0].length;
  }
  out += renderCodes(src.slice(last));
  return out;
}

function splitRow(line) {
  let row = line.trim();
  if (row.startsWith("|")) row = row.slice(1);
  if (row.endsWith("|")) row = row.slice(0, -1);
  return row.split("|").map((cell) => cell.trim());
}

function isTableSep(line) {
  const cells = splitRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function renderTable(rows, linkFn) {
  if (!rows.length) return "";
  const head = rows[0];
  const body = rows.slice(1);
  const th = head.map((cell) => `<th>${renderInline(cell, linkFn)}</th>`).join("");
  const tr = body
    .map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell, linkFn)}</td>`).join("")}</tr>`)
    .join("");
  return `<div class="table-wrap"><table><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}

export function renderMarkdown(markdown, options = {}) {
  const linkFn = options.link || ((href) => href);
  const lines = String(markdown).replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const para = [];
  const flushPara = () => {
    if (!para.length) return;
    const text = para.join("\n").trim();
    para.length = 0;
    if (text) html.push(`<p>${renderInline(text.replace(/\n+/g, " "), linkFn)}</p>`);
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      flushPara();
      i += 1;
      continue;
    }
    if (line.startsWith("```")) {
      flushPara();
      const buf = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      html.push(`<pre><code>${escapeHtml(buf.join("\n"))}</code></pre>`);
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushPara();
      const level = heading[1].length;
      html.push(`<h${level}>${renderInline(heading[2], linkFn)}</h${level}>`);
      i += 1;
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
      flushPara();
      html.push("<hr>");
      i += 1;
      continue;
    }
    if (line.startsWith(">")) {
      flushPara();
      const buf = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        buf.push(lines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      html.push(`<blockquote><p>${renderInline(buf.join(" "), linkFn)}</p></blockquote>`);
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      flushPara();
      const rows = [splitRow(line)];
      i += 2;
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      html.push(renderTable(rows, linkFn));
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      flushPara();
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        let item = lines[i].replace(/^\s*[-*]\s+/, "");
        i += 1;
        while (
          i < lines.length &&
          /^\s+\S/.test(lines[i]) &&
          !/^\s*[-*]\s+/.test(lines[i]) &&
          !/^\s*\d+\.\s+/.test(lines[i])
        ) {
          item += ` ${lines[i].trim()}`;
          i += 1;
        }
        items.push(item);
      }
      html.push(`<ul>${items.map((item) => `<li>${renderInline(item, linkFn)}</li>`).join("")}</ul>`);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      flushPara();
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i += 1;
      }
      html.push(`<ol>${items.map((item) => `<li>${renderInline(item, linkFn)}</li>`).join("")}</ol>`);
      continue;
    }
    para.push(line.trim());
    i += 1;
  }
  flushPara();
  return html.join("\n");
}

const FIELD = /^(事件|说明|来源|Event|Note|Source)\s*[:：]\s*([\s\S]*)$/;

export function parseTimeline(markdown) {
  const lines = String(markdown).replace(/\r\n/g, "\n").split("\n");
  const intro = [];
  let i = 0;
  while (i < lines.length && !lines[i].startsWith("### ")) {
    intro.push(lines[i]);
    i += 1;
  }
  const events = [];
  while (i < lines.length) {
    if (!lines[i].startsWith("### ")) {
      i += 1;
      continue;
    }
    const date = lines[i].slice(4).trim();
    i += 1;
    const bullets = [];
    while (i < lines.length && !lines[i].startsWith("### ")) {
      if (lines[i].startsWith("- ")) {
        let item = lines[i].slice(2);
        i += 1;
        while (
          i < lines.length &&
          lines[i].trim() &&
          !lines[i].startsWith("### ") &&
          !lines[i].startsWith("- ") &&
          lines[i].trim() !== "---"
        ) {
          item += ` ${lines[i].trim()}`;
          i += 1;
        }
        bullets.push(item.trim());
        continue;
      }
      i += 1;
    }
    const fields = { zhTitle: "", enTitle: "", zhNote: "", enNote: "", source: "", extra: [] };
    for (const bullet of bullets) {
      const match = bullet.match(FIELD);
      if (!match) {
        fields.extra.push(bullet);
        continue;
      }
      const key = match[1];
      const value = match[2].trim();
      if (key === "事件") fields.zhTitle = value;
      else if (key === "Event") fields.enTitle = value;
      else if (key === "说明") fields.zhNote = value;
      else if (key === "Note") fields.enNote = value;
      else if (key === "来源" || key === "Source") fields.source = fields.source ? `${fields.source} ${value}` : value;
    }
    const yearMatch = date.match(/\d{4}/);
    events.push({
      date,
      year: yearMatch ? Number(yearMatch[0]) : null,
      fields,
    });
  }
  return { intro: intro.join("\n"), events };
}

export function anchorFor(relPath) {
  return String(relPath)
    .replace(/\.md$/i, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}
