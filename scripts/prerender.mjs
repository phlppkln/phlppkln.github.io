/**
 * Last build step. Turns the client build into a page that is complete without
 * JavaScript:
 *   1. checks the content rules in src/machine-readable.ts
 *   2. writes the rendered app and the JSON-LD into dist/index.html
 *   3. writes dist/llms.txt, the same content as Markdown
 */
import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const distDir = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");
const appPlaceholder = "<!--app-html-->";
const jsonLdPlaceholder = "<!--json-ld-->";

const templatePath = resolve(distDir, "index.html");
const template = await readFile(templatePath, "utf-8");

for (const placeholder of [appPlaceholder, jsonLdPlaceholder]) {
	if (!template.includes(placeholder)) {
		throw new Error(`Missing ${placeholder} placeholder in ${templatePath}`);
	}
}

const serverEntry = pathToFileURL(resolve(ssrDir, "entry-server.js")).href;
const { contentProblems, jsonLd, llmsTxt, render } = await import(serverEntry);

const problems = contentProblems(template);
if (problems.length) {
	throw new Error(`Content check failed:\n- ${problems.join("\n- ")}`);
}

const appHtml = await render();

if (!appHtml || !appHtml.trim()) {
	throw new Error("SSR render() returned empty HTML");
}

// Replacer functions, so "$" in the content is not read as a pattern.
const html = template
	.replace(
		jsonLdPlaceholder,
		() => `<script type="application/ld+json">${jsonLd()}</script>`,
	)
	.replace(appPlaceholder, () => appHtml);
await writeFile(templatePath, html, "utf-8");
await writeFile(resolve(distDir, "llms.txt"), llmsTxt(), "utf-8");
await rm(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered ${templatePath} (${appHtml.length} bytes of HTML)`);
