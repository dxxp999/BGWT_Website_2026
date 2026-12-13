import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { App, routes, email, phone } from "./server/app.js";
import fs from "node:fs";
import { loadEnv } from "vite";
const base = loadEnv("production", process.cwd()).VITE_SITE_URL?.replace(
  /\/$/,
  "",
);
const template = fs.readFileSync("dist/index.html", "utf8");
for (const [url, n, desc] of [
  ...routes,
  ["/404", "Page not found", "Return to BGWT"],
]) {
  const title =
    n === "Home"
      ? "BGWT Marketing | Digital Marketing Agency in Guwahati"
      : n + " | BGWT Marketing";
  const meta = `<title>${title}</title><meta name="description" content="${desc}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">${base ? '<link rel="canonical" href="' + base + url + '"><meta property="og:url" content="' + base + url + '"><meta property="og:image" content="' + base + '/logo.png">' : ""}<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": ["Organization", "ProfessionalService"], name: "BGWT Marketing", email, telephone: phone, url: base, address: { "@type": "PostalAddress", addressLocality: "Guwahati", addressRegion: "Assam", addressCountry: "IN" } })}</script>`;
  let out = "dist" + (url === "/" ? "/index" : url) + ".html";
  fs.mkdirSync(out.slice(0, out.lastIndexOf("/")), { recursive: true });
  fs.writeFileSync(
    out,
    template
      .replace(/<title>.*?<\/title>/, meta)
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root">' +
          renderToString(createElement(App, { url })) +
          "</div>",
      ),
  );
}
fs.writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n" +
    (base ? "Sitemap: " + base + "/sitemap.xml" : ""),
);
if (base)
  fs.writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      routes
        .map(([url]) => "<url><loc>" + base + url + "</loc></url>")
        .join("") +
      "</urlset>",
  );
