import type { APIRoute } from "astro";

const pages = ["/", "/install/", "/news/", "/privacy/", "/notices/"];

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const entry = (path: string, page: string) =>
    `  <url>\n    <loc>${url(path)}</loc>\n    <xhtml:link rel="alternate" hreflang="ko" href="${url(page)}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${url(`/en${page}`)}"/>\n  </url>`;
  const body = pages.flatMap((page) => [entry(page, page), entry(`/en${page}`, page)]).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`,
    { headers: { "content-type": "application/xml" } },
  );
};