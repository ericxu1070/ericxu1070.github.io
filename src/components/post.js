import { parse, renderSync, TEXT_NODE, walkSync } from "ultrahtml";
import { querySelector, querySelectorAll } from "ultrahtml/selector";

function text(node) {
  if (node.type === TEXT_NODE) return node.value.replaceAll("&nbsp;", " ");
  if (["style", "script"].includes(node.name)) return "";
  return node.children?.map(text).join(" ").replace(/\s+/g, " ").trim() ?? "";
}

export function readingTime(page) {
  return Math.max(1, Math.ceil(text(page).split(/\s+/).length / 200));
}

export function preparePost(markup) {
  const page = parse(markup);
  const minutes = readingTime(page);
  const used = new Set(querySelectorAll(page, "[id]").map(el => el.attributes.id));
  function anchor(el, base) {
    if (el.attributes.id) return el.attributes.id;
    let id = base;
    for (let i = 2; used.has(id); i++) id = base + "-" + i;
    used.add(id);
    return el.attributes.id = id;
  }

  const headings = querySelectorAll(page, "h2, h3");
  const contents = headings.map(el => {
    const title = text(el);
    const slug = title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    return { title, id: anchor(el, slug || "section"), sub: el.name === "h3" };
  });
  const figures = new Map();
  querySelectorAll(page, "figure").forEach((figure, i) => {
    const caption = querySelector(figure, "figcaption");
    const number = (caption && text(caption).match(/^Fig(?:ure)?\.?\s*(\d+)/i)?.[1]) || String(i + 1);
    figures.set(number, anchor(figure, "figure-" + number));
  });
  walkSync(page, node => {
    if (node.type !== TEXT_NODE) return;
    for (let parent = node.parent; parent; parent = parent.parent) {
      if (["a", "code", "pre", "script", "style", "figcaption", "textarea"].includes(parent.name)) return;
    }
    node.value = node.value.replace(/\bFig(?:ure)?s?\.?(?:\s|&nbsp;)+\d+(?:(?:\s|&nbsp;)*(?:to|and|,|–|-)(?:\s|&nbsp;)*\d+)*/gi,
      ref => ref.replace(/^(?:\D+)?(\d+)|(\d+)/g, (label, first, next) => {
        const id = figures.get(first || next);
        return id ? `<a href="#${encodeURIComponent(id)}">${label}</a>` : label;
      }));
  });

  const byline = querySelector(page, ".byline .muted") ?? querySelector(page, "time");
  if (byline) {
    const siblings = byline.parent.children;
    siblings.splice(siblings.indexOf(byline) + 1, 0,
      ...parse(`<span class="muted nowrap"> · ${minutes} min read</span>`).children);
  }
  const first = headings[0];
  const source = [/^key findings$/i, /^(findings|conclusions?)$/i, /^abstract$/i, /^results$/i]
    .map(pattern => headings.find(h => pattern.test(text(h)))).find(Boolean);
  const paragraphs = querySelectorAll(page, "p, li");
  const next = headings[headings.indexOf(source) + 1];
  const excerpt = source && paragraphs.find(p =>
    p.loc[0].start >= source.loc[1].end && (!next || p.loc[0].start < next.loc[0].start));
  const intro = paragraphs.find(p => p.name === "p" && !p.attributes.class && text(p).length > 40);
  const hasFindings = first && /^key findings$/i.test(text(first));
  const summary = hasFindings ? "" : text(excerpt ?? intro ?? {});

  // Insert navigation inside the article even when the post wraps its sections.
  const target = first ?? intro;
  const start = target?.parent.name === "section" ? target.parent : target;
  if (start) {
    const siblings = start.parent.children;
    siblings.splice(siblings.indexOf(start), 0, ...parse("<!--post-nav-->").children);
  }
  const [before, after = ""] = renderSync(page).split("<!--post-nav-->");
  return { before, after, minutes, byline: !!byline, contents, summary, findings: !!excerpt };
}
