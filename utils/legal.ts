import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import MarkdownIt from "markdown-it";

const repo = "better-lyrics/better-lyrics";
// Preview both documents from better-lyrics/better-lyrics#1150 before they land on master.
const revision =
  process.env.WORKERS_CI_BRANCH === "feat/legal-pages"
    ? "b9fdf9324fd8259623de9381fca6f7d1764b99fc"
    : "master";
const documents = { privacy: "PRIVACY.md", terms: "TERMS.md" } as const;

async function readDocument(file: string) {
  const checkout = process.env.BETTER_LYRICS_DIR || "../better-lyrics";
  if (process.env.BETTER_LYRICS_DIR || existsSync(join(checkout, "PRIVACY.md"))) {
    return readFile(join(checkout, file), "utf8");
  }

  const response = await fetch(
    `https://raw.githubusercontent.com/${repo}/${revision}/${file}`,
    { signal: AbortSignal.timeout(15000) }
  );
  if (!response.ok) {
    throw new Error(`Could not load ${repo}/${file} (HTTP ${response.status})`);
  }
  return response.text();
}

function documentLink(href: string) {
  if (/^(?:[a-z]+:|#|\/)/i.test(href)) return href;
  const path = href.replace(/^\.\//, "");
  const [file, fragment] = path.split("#");
  const route = Object.entries(documents).find(([, name]) => name === file);
  if (route) return `/${route[0]}${fragment ? "#" + fragment : ""}`;
  return `https://github.com/${repo}/blob/${revision}/${path}`;
}

// Only run during static generation. The browser receives the rendered article.
export async function loadDocument(page: keyof typeof documents) {
  const source = await readDocument(documents[page]);
  const markdown = new MarkdownIt({ html: false });
  const tokens = markdown.parse(source, {});
  const sections: { id: string; label: string }[] = [];
  let title = "";

  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index];
    if (token.type === "heading_open") {
      const label = tokens[index + 1].content;
      if (token.tag === "h1") title = label;
      if (token.tag === "h2") {
        const id = label.toLowerCase().replace(/[^\w -]/g, "").replace(/ +/g, "-");
        token.attrSet("id", id);
        sections.push({ id, label });
      }
    }
    for (const child of token.children ?? []) {
      const href = child.attrGet("href");
      if (typeof href === "string") child.attrSet("href", documentLink(href));
    }
  }

  if (!title || !sections.length) {
    throw new Error(`Missing title or sections in ${documents[page]}`);
  }
  const html = markdown.renderer.render(tokens, markdown.options, {});
  return { page, title, sections, html };
}
