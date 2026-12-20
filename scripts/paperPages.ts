// Vite plugin: writes a static, JS-free page for every publication that has `paper`
// metadata, at /research/<slug>/index.html. Plain HTML so Google Scholar and search
// crawlers read it without running the React app. Add the URL to public/sitemap.xml too.
import type { Plugin } from "vite";
import { publications, type PublicationItem } from "../src/data/publications.ts";

const SITE = "https://shivamlalakiya.github.io";
const AUTHOR = "Shivam Lalakiya";
const ORCID = "https://orcid.org/0009-0000-5110-6540";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function page(pub: PublicationItem): string {
  const p = pub.paper!;
  const url = `${SITE}/research/${p.slug}/`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: pub.title,
    name: pub.title,
    abstract: p.abstract,
    datePublished: p.published,
    url,
    sameAs: [`https://doi.org/${p.doi}`, ...(pub.link ? [pub.link] : [])],
    identifier: { "@type": "PropertyValue", propertyID: "DOI", value: p.doi },
    publisher: { "@type": "Organization", name: pub.venue },
    author: { "@type": "Person", name: AUTHOR, url: `${SITE}/`, sameAs: [ORCID] },
  };
  const date = p.published.replace(/-/g, "/");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(pub.title)} | ${AUTHOR}</title>
<meta name="description" content="${esc(p.abstract.slice(0, 155))}…" />
<link rel="canonical" href="${url}" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<meta name="citation_title" content="${esc(pub.title)}" />
<meta name="citation_author" content="${AUTHOR}" />
<meta name="citation_author_orcid" content="${ORCID}" />
<meta name="citation_publication_date" content="${date}" />
<meta name="citation_online_date" content="${date}" />
<meta name="citation_pdf_url" content="${esc(p.pdf)}" />
<meta name="citation_doi" content="${esc(p.doi)}" />
${p.arxiv ? `<meta name="citation_arxiv_id" content="${p.arxiv}" />\n` : ""}<meta name="citation_publisher" content="${esc(pub.venue)}" />
<meta property="og:type" content="article" />
<meta property="og:title" content="${esc(pub.title)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}/og-image.png" />
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
<style>
  body { margin: 0; background: #0b0b0c; color: #e8e6e1; font: 17px/1.65 Georgia, "Times New Roman", serif; }
  main { max-width: 760px; margin: 0 auto; padding: 48px 24px 80px; }
  a { color: #9fd3c7; }
  .back { font: 14px/1 system-ui, sans-serif; text-decoration: none; }
  h1 { font-weight: 500; font-size: 32px; line-height: 1.25; margin: 28px 0 12px; }
  .meta { font: 15px/1.5 system-ui, sans-serif; color: #a9a6a0; margin: 0 0 24px; }
  .links { display: flex; flex-wrap: wrap; gap: 10px; margin: 0 0 32px; font: 15px/1 system-ui, sans-serif; }
  .links a, .links button { padding: 10px 14px; border: 1px solid #3a3a3d; border-radius: 6px; background: none; color: #e8e6e1; font: inherit; text-decoration: none; cursor: pointer; }
  h2 { font: 600 13px/1 system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: #a9a6a0; margin: 36px 0 12px; }
  pre { background: #151517; border: 1px solid #2a2a2d; border-radius: 6px; padding: 16px; overflow-x: auto; font: 13px/1.5 ui-monospace, Menlo, monospace; white-space: pre; }
</style>
</head>
<body>
<main>
<a class="back" href="/#research">← ${AUTHOR}, research</a>
<h1>${esc(pub.title)}</h1>
<p class="meta"><a href="/">${AUTHOR}</a> (<a href="${ORCID}">ORCID</a>) · ${esc(pub.venue)} · ${p.published} · DOI <a href="https://doi.org/${esc(p.doi)}">${esc(p.doi)}</a></p>
<div class="links">
  <a href="${esc(p.pdf)}">PDF</a>
  ${pub.link ? `<a href="${esc(pub.link)}">${p.arxiv ? "arXiv" : esc(pub.venue)} page</a>` : ""}
  <button type="button" id="copy-bib">Copy BibTeX</button>
</div>
<h2>Abstract</h2>
<p>${esc(p.abstract)}</p>
<h2>Cite</h2>
<pre id="bib">${esc(p.bibtex)}</pre>
</main>
<script>
  document.getElementById("copy-bib").onclick = function () {
    var b = this;
    navigator.clipboard.writeText(document.getElementById("bib").textContent).then(function () {
      b.textContent = "Copied";
    });
  };
</script>
</body>
</html>
`;
}

export function paperPages(): Plugin {
  return {
    name: "paper-pages",
    apply: "build",
    generateBundle() {
      for (const pub of publications) {
        if (!pub.paper) continue;
        this.emitFile({ type: "asset", fileName: `research/${pub.paper.slug}/index.html`, source: page(pub) });
      }
    },
  };
}
