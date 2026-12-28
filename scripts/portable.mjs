// Produce a self-contained preview for file://, with no server, external fonts,
// module fetches or email service configuration required.
import { readFile, writeFile, readdir } from "node:fs/promises";
import { extname, join, sep } from "node:path";
import { build } from "vite";

const bundles = await build({
  envDir: false,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    write: false,
    copyPublicDir: false,
    cssCodeSplit: false,
    lib: { entry: "src/main.jsx", name: "Portfolio", formats: ["iife"] },
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
const output = [bundles].flat().flatMap((item) => item.output);
const js = output.find((item) => item.type === "chunk").code;
const style = output.find((item) => item.fileName.endsWith(".css")).source;
if (output.filter((item) => item.type === "chunk").length !== 1 || /url\((?!["']?data:)/.test(style)) {
  throw new Error("The portable build requires inline CSS assets and one script.");
}

const types = {
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".pdf": "application/pdf",
};
const files = {};
for (const file of await readdir("public", { recursive: true })) {
  const type = types[extname(file)];
  if (type)
    files["/" + file.split(sep).join("/")] = [
      type,
      (await readFile(join("public", file))).toString("base64"),
    ];
}
// Use a Blob URL so a normal PDF download works even when opened from disk.
// Only decode a full-resolution screenshot when its gallery is requested.
function installAssets(files) {
  const urls = new Map();
  globalThis.portfolioAsset = (name) => {
    if (!urls.has(name)) {
      const [type, data] = files[name];
      const chars = atob(data);
      const bytes = new Uint8Array(chars.length);
      for (let i = 0; i < chars.length; ++i) bytes[i] = chars.charCodeAt(i);
      urls.set(name, URL.createObjectURL(new Blob([bytes], { type })));
      delete files[name];
    }
    return urls.get(name);
  };
}
const notices = await readFile("public/third-party-notices.txt", "utf8");
const filename = "Pratyush-Portfolio.html";
const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b0a14">
<title>Pratyush Deoghare — Software Developer · AI/ML &amp; Data Analytics</title>
<link rel="icon" href="data:image/svg+xml;base64,${files["/pixel.svg"][1]}">
<style>${style}</style>
</head><body>
<div id="root"></div>
<noscript>Enable JavaScript to use this offline portfolio.</noscript>
<script>(${installAssets.toString()})(${JSON.stringify(files)});</script>
<script>${js.replaceAll("</script", "<\\/script")}</script>
<!-- ${notices.replaceAll("-->", "-- >")} -->
</body></html>`;
await writeFile(filename, html);
console.log("Wrote " + filename);
