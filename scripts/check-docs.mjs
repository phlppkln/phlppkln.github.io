/**
 * Fails the build when the docs state something the code contradicts. People
 * and coding agents act on these files without re-checking them, so a stale
 * line does more harm than a missing one.
 *
 * Limit: this checks references, tokens and contrast. It cannot tell whether a
 * sentence is true, which is why the docs keep to intent and constraints.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path) => readFileSync(resolve(root, path), "utf-8");
const problems = [];

const DOCS = ["AGENTS.md", "README.md", "DESIGN.md", "PRODUCT.md"];
/** Named in the docs although absent from a fresh checkout. */
const NOT_IN_REPO = new Set(["CLAUDE.local.md", "dist/", "dist/index.html", "dist/llms.txt"]);

/* ── Files and commands named in the docs ── */

const { scripts } = JSON.parse(read("package.json"));
const PNPM_BUILTINS = new Set(["install", "exec", "add"]);

for (const doc of DOCS) {
	const text = read(doc);
	const links = [...text.matchAll(/\]\((?!https?:|#|mailto:)([^)#]+)[^)]*\)/g)].map((m) => m[1]);
	const paths = [...text.matchAll(/`([\w.@/-]+)`/g)]
		.map((m) => m[1])
		.filter(
			(path) =>
				/^(src|scripts|public|dist|\.github|\.impeccable)\//.test(path) ||
				/^[\w.-]+\.(md|html|json)$/.test(path),
		);
	for (const path of new Set([...links, ...paths])) {
		if (!NOT_IN_REPO.has(path) && !existsSync(resolve(root, path))) {
			problems.push(`${doc} names ${path}, which does not exist`);
		}
	}
	for (const [, name] of text.matchAll(/(?:`|^)pnpm ([\w:-]+)/gm)) {
		if (!scripts[name] && !PNPM_BUILTINS.has(name)) {
			problems.push(`${doc} names "pnpm ${name}", which is not a script`);
		}
	}
}

/* ── DESIGN.md tokens against styles.css ── */

const css = read("src/styles.css");
const design = read("DESIGN.md");
const [, frontMatter, ...rest] = design.split(/^---$/m);
const prose = rest.join("---");

function variables(selector) {
	const start = css.indexOf(`${selector} {`);
	if (start < 0) throw new Error(`No "${selector}" block in src/styles.css`);
	const block = css.slice(start, css.indexOf("}", start));
	return Object.fromEntries(
		[...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]),
	);
}

const light = variables(":root");
const dark = variables(':root[data-theme="dark"]');
const darkBySystem = variables(':root:not([data-theme="light"])');
if (JSON.stringify(dark) !== JSON.stringify(darkBySystem)) {
	problems.push("The two dark theme blocks in src/styles.css differ");
}

const token = (name) =>
	frontMatter.match(new RegExp(`^  ${name}: "?([^"\\n]+)"?$`, "m"))?.[1];

/** CSS variable → its token name in the light and dark theme. */
const COLOR_TOKENS = {
	accent: ["oceanic-teal", "seafoam-teal"],
	"accent-hover": ["oceanic-teal-deep", "seafoam-teal-hover"],
	"accent-soft": ["oceanic-teal-soft", "seafoam-teal-soft"],
	clay: ["warm-coral", "warm-coral-twilight"],
	paper: ["alabaster-paper", "twilight-paper"],
	surface: ["crisp-surface", "twilight-surface"],
	"surface-sunken": ["sunken-mist", "twilight-sunken"],
	text: ["deep-slate-ink", "twilight-ink"],
	muted: ["slate-muted", "twilight-muted"],
	faint: ["slate-faint", "twilight-faint"],
	line: ["hairline-mist", "twilight-line"],
	"line-strong": ["hairline-slate", "twilight-line-strong"],
};
const expected = [
	...Object.entries(COLOR_TOKENS).flatMap(([name, [day, night]]) => [
		[day, light[name]],
		[night, dark[name]],
	]),
	["sm", light.radius],
	["lg", light["radius-lg"]],
	["pill", light["radius-pill"]],
	["page-padding", light["page-padding"]],
];
for (const [name, value] of expected) {
	if (token(name) !== value) {
		problems.push(`DESIGN.md token ${name} is ${token(name)}, styles.css says ${value}`);
	}
}

/* Sizes set in components have no variable to compare with, so only check that
   each documented one is still used somewhere. */
const source = [
	css,
	read("src/App.vue"),
	...readdirSync(resolve(root, "src/components")).map((file) => read(`src/components/${file}`)),
].join("\n");
for (const [, key, value] of frontMatter.matchAll(
	/^\s+(fontSize|letterSpacing|padding|width|height|[\w-]+-(?:gap|pad|y)): "([^"{]+)"$/gm,
)) {
	if (!source.includes(value)) {
		problems.push(`DESIGN.md gives ${key} "${value}", which no style uses`);
	}
}

/* Values belong in the front matter, where the checks above can see them. */
for (const [value] of prose.matchAll(/#[0-9a-f]{6}\b|\b\d*\.?\d+(?:rem|px|ms)\b/gi)) {
	problems.push(`DESIGN.md repeats the value ${value} in its prose; name the token instead`);
}

/* ── Text contrast, WCAG 2.2 AA (1.4.3) ── */

const AA_TEXT = 4.5;
function luminance(hex) {
	const [r, g, b] = [1, 3, 5]
		.map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
		.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
for (const [theme, vars] of [["light", light], ["dark", dark]]) {
	for (const ink of ["text", "muted", "faint", "accent", "accent-hover"]) {
		for (const ground of ["paper", "surface", "surface-sunken"]) {
			const [hi, lo] = [luminance(vars[ink]), luminance(vars[ground])].sort((a, b) => b - a);
			const ratio = (hi + 0.05) / (lo + 0.05);
			if (!(ratio >= AA_TEXT)) {
				problems.push(`${theme}: --${ink} on --${ground} is ${ratio.toFixed(2)}:1, needs ${AA_TEXT}:1`);
			}
		}
	}
}

/* ── Impeccable's sidecar, which repeats parts of DESIGN.md ── */

const { extensions, narrative } = JSON.parse(read(".impeccable/design.json"));
for (const [name, { canonical }] of Object.entries(extensions.colorMeta)) {
	if (token(name) !== canonical) {
		problems.push(`.impeccable/design.json has ${name} as ${canonical}, DESIGN.md as ${token(name)}`);
	}
}
const plain = prose.replaceAll("**", "");
const copied = [
	narrative.northStar,
	narrative.overview,
	...narrative.keyCharacteristics,
	...narrative.rules.flatMap((rule) => [rule.name, rule.body]),
	...narrative.dos,
	...narrative.donts,
];
for (const text of copied) {
	if (!plain.includes(text)) {
		problems.push(`.impeccable/design.json has text that is not in DESIGN.md: "${text.slice(0, 60)}"`);
	}
}

if (problems.length) {
	console.error(`Docs check failed:\n- ${problems.join("\n- ")}`);
	process.exit(1);
}
console.log("Docs check passed");
