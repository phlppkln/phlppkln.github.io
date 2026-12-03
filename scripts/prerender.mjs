import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const distDir = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");
const placeholder = "<!--app-html-->";

const templatePath = resolve(distDir, "index.html");
const template = await readFile(templatePath, "utf-8");

if (!template.includes(placeholder)) {
	throw new Error(`Missing ${placeholder} placeholder in ${templatePath}`);
}

const serverEntry = pathToFileURL(resolve(ssrDir, "entry-server.js")).href;
const { render } = await import(serverEntry);
const appHtml = await render();

if (!appHtml || !appHtml.trim()) {
	throw new Error("SSR render() returned empty HTML");
}

const html = template.replace(placeholder, appHtml);
await writeFile(templatePath, html, "utf-8");
await rm(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered ${templatePath} (${appHtml.length} bytes of HTML)`);
