// Render the public portfolio at build time, so anchor links, search crawlers and
// slow connections get the same content as the interactive React page.
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  mode: "production",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const markup = renderToString(createElement(App));
  const placeholder = '<div id="root"></div>';
  const html = await readFile("dist/index.html", "utf8");
  if (!html.includes(placeholder)) throw new Error("Could not find portfolio root");
  // React adds an image preload. index.html already includes the hero preload.
  const body = markup.replace(/^(?:<link rel="preload" as="image" [^>]+\/>)+/, "");
  await writeFile(
    "dist/index.html",
    html.replace(placeholder, () => `<div id="root">${body}</div>`),
  );
} finally {
  await server.close();
}
