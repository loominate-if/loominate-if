/**
 * The documentation site (#445): docsify serves `docs/` on GitHub Pages, so
 * a link there must name a file in it, and anything else in the repository
 * is linked on GitHub. The decisions' index is made from the ADRs.
 *
 * `node scripts/site.ts --update` rewrites the index.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

/** Where a link out of `docs/` goes instead: the file, or folder, on GitHub at `main`. */
export const GITHUB = "https://github.com/loominate-if/loominate-if/";

/** The Markdown files under `docs/`, relative to the repository. */
export function docsFiles(repo: string): string[] {
  const found: string[] = [];
  const walk = (dir: string): void => {
    for (const entry of readdirSync(join(repo, dir), { withFileTypes: true })) {
      const path = `${dir}/${entry.name}`;
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith(".md")) found.push(path);
    }
  };
  walk("docs");
  return found.sort();
}

/** Each link's target in `markdown`, outside code: `[text](target)` and `![alt](target)`. */
export function linkTargets(markdown: string): string[] {
  const prose = markdown.replace(/^(```|~~~)[\s\S]*?^\1/gm, "").replace(/`[^`\n]*`/g, "");
  return [...prose.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)].map((m) => m[1] ?? "");
}

/**
 * The anchors of the headings in `markdown`, as GitHub and docsify make
 * them: lower case, punctuation dropped, spaces as hyphens, and a repeat
 * numbered.
 */
export function headingAnchors(markdown: string): Set<string> {
  const anchors = new Set<string>();
  const prose = markdown.replace(/^(```|~~~)[\s\S]*?^\1/gm, "");
  for (const [, heading = ""] of prose.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
    const base = heading
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/\s/g, "-");
    let anchor = base;
    for (let n = 1; anchors.has(anchor); n++) anchor = `${base}-${String(n)}`;
    anchors.add(anchor);
  }
  return anchors;
}

/**
 * What's wrong with the relative links in `file`, a Markdown file under
 * `docs/` whose text is `markdown`: each one that names no file, a file
 * outside `docs/`, or a heading that isn't in its Markdown file.
 */
export function linkProblems(repo: string, file: string, markdown: string): string[] {
  const problems: string[] = [];
  for (const target of linkTargets(markdown)) {
    if (/^[a-z][a-z+.-]*:/i.test(target)) continue;
    const anchor = /#(.+)$/.exec(target)?.[1];
    if (target.startsWith("#")) {
      if (anchor !== undefined && !headingAnchors(markdown).has(decodeURIComponent(anchor))) {
        problems.push(`${file}: ${target} names no heading on this page.`);
      }
      continue;
    }
    const path = decodeURIComponent(target.replace(/[?#].*$/, ""));
    // The sidebar's links start at the site's root, docs/.
    const from = path.startsWith("/") ? "docs" : dirname(file);
    const resolved = relative(repo, join(repo, from, path));
    if (resolved !== "docs" && !resolved.startsWith(`docs${sep}`)) {
      const at = join(repo, resolved);
      const kind = existsSync(at) && statSync(at).isDirectory() ? "tree" : "blob";
      problems.push(
        `${file}: ${target} is outside docs/, which is all the site serves. Link ${GITHUB}${kind}/main/${resolved.split(sep).join("/")} instead.`,
      );
    } else if (!existsSync(join(repo, resolved))) {
      problems.push(`${file}: ${target} names no file.`);
    } else if (
      anchor !== undefined &&
      resolved.endsWith(".md") &&
      !headingAnchors(readFileSync(join(repo, resolved), "utf8")).has(decodeURIComponent(anchor))
    ) {
      problems.push(`${file}: ${target} names no heading in ${resolved.split(sep).join("/")}.`);
    }
  }
  return problems;
}

/** The decisions' index, `docs/decisions/README.md`: each ADR, its title, and its status. */
export function decisionIndex(repo: string): string {
  const rows = readdirSync(join(repo, "docs/decisions"))
    .filter((f) => /^\d{4}-.*\.md$/.test(f))
    .sort()
    .map((f) => {
      const text = readFileSync(join(repo, "docs/decisions", f), "utf8");
      const [, number = "", title = ""] = /^# (\d{4})\. (.+)$/m.exec(text) ?? [];
      const status =
        /^- \*\*Status:\*\* (.+?)(?:, \d{4}-\d{2}-\d{2}.*|\. .*)?$/m.exec(text)?.[1] ?? "";
      return `| [${number}](${f}) | ${title.replaceAll("|", "\\|")} | ${status} |`;
    });
  return `# Decisions

Each decision that settled an open question in [the design](../DESIGN.md) has a short record here: its context, what was decided, and its consequences. They're numbered in the order they were made, and the design links each where it applies.

| ADR | Decision | Status |
| --- | --- | --- |
${rows.join("\n")}
`;
}

if (process.argv[1] === import.meta.filename && process.argv.includes("--update")) {
  const repo = join(import.meta.dirname, "..");
  const file = join(repo, "docs/decisions/README.md");
  const index = decisionIndex(repo);
  if (!existsSync(file) || readFileSync(file, "utf8") !== index) {
    writeFileSync(file, index);
    console.log("Updated docs/decisions/README.md.");
  }
}
