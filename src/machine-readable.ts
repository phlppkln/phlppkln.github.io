/**
 * Build-time output for readers that parse the page instead of looking at it:
 * search engines, AI assistants and agents. Used by scripts/prerender.mjs and
 * never shipped to the browser.
 *
 * Everything is derived from src/data/, the same source the page renders, so
 * the two cannot disagree. Do not add claims here that are not on the page.
 */
import { playground, playgroundIntro } from "./data/playground";
import { profile } from "./data/profile";
import { projects } from "./data/projects";
import { skills } from "./data/skills";
import { timeline, timelineCategories } from "./data/timeline";

const SITE = "https://phlppkln.github.io/";

/** Upper limit for a collapsed card's summary; see "Writing" in DESIGN.md. */
const SUMMARY_MAX_WORDS = 60;

/** schema.org description of the page, as a string that is safe inside <script>. */
export function jsonLd(): string {
	const data = {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		url: SITE,
		mainEntity: {
			"@type": "Person",
			name: profile.name,
			jobTitle: profile.role,
			description: profile.positioning,
			homeLocation: { "@type": "Place", name: profile.location },
			url: SITE,
			sameAs: profile.contact
				.map((link) => link.href)
				.filter((href) => href.startsWith("https://")),
			knowsAbout: profile.focus,
		},
		// Plain list items, not works with an author: most projects were team
		// efforts, and naming one creator would overstate the role.
		hasPart: {
			"@type": "ItemList",
			name: "Projects",
			itemListElement: projects.map((project, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: project.title,
				description: project.summary,
				url: `${SITE}#${project.id}`,
			})),
		},
	};
	return JSON.stringify(data).replace(/</g, "\\u003c");
}

const bullets = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

/** The whole page as Markdown, collapsed content included. Served as /llms.txt. */
export function llmsTxt(): string {
	const blocks: string[] = [
		`# ${profile.name}`,
		`> ${profile.role}, ${profile.location}. ${profile.positioning}`,
		`Text version of ${SITE}, generated from the same content as the page.`,
		"## About",
		...profile.about,
		`Focus: ${profile.focus.join(", ")}`,
		"## Contact",
		bullets([
			...profile.contact.map((link) => `${link.kind}: ${link.href.replace("mailto:", "")}`),
			`CV (PDF): ${new URL(profile.cv.href, SITE).href}`,
		]),
		"## Skills",
		bullets(skills.map((group) => `${group.label}: ${group.items.join(", ")}`)),
	];

	if (timeline.length) {
		blocks.push("## Timeline");
		for (const { id, label } of timelineCategories) {
			const entries = timeline.filter((entry) => entry.category === id);
			if (!entries.length) continue;
			blocks.push(
				`### ${label}`,
				bullets(
					entries.map((entry) =>
						[`${entry.date}: ${entry.text}`, entry.kind, entry.subtitle]
							.filter(Boolean)
							.join(" | "),
					),
				),
			);
		}
	}

	blocks.push("## Projects");
	for (const { id, title, subtitle, org, period, summary, tags, details } of projects) {
		blocks.push(
			`### ${title}`,
			subtitle,
			bullets([`Where: ${org}`, `When: ${period}`, `Topics: ${tags.join(", ")}`, `Link: ${SITE}#${id}`]),
			summary,
			"#### Context",
			details.context,
			"#### What I did",
			bullets(details.contribution),
			"#### Outcome",
			details.outcome,
		);
		if (details.reflection) {
			blocks.push("#### What I'd do differently", details.reflection);
		}
		const stacks = [
			["Research", details.researchStack],
			["Design", details.designStack],
			["Tech", details.techStack],
		] as const;
		blocks.push(
			"#### Methods and tools",
			bullets(
				stacks.flatMap(([label, items]) =>
					items?.length ? [`${label}: ${items.join(", ")}`] : [],
				),
			),
		);
		if (details.images?.length) {
			blocks.push(
				"#### Figures",
				bullets(details.images.map((image) => `${image.alt} ${SITE}${image.src}`)),
			);
		}
		if (details.links.length) {
			blocks.push(
				"#### Links",
				bullets(details.links.map((link) => `[${link.label}](${link.href})`)),
			);
		}
		if (details.note) blocks.push(`Note: ${details.note}`);
	}

	blocks.push("## Playground", playgroundIntro);
	for (const item of playground) {
		blocks.push(
			`### ${item.title}`,
			item.description,
			bullets([`Topics: ${item.tags.join(", ")}`, `Link: ${item.href}`]),
		);
	}

	return `${blocks.join("\n\n")}\n`;
}

/**
 * Rules that prose alone would not keep true. Returns one message per problem;
 * the build fails if there are any.
 */
export function contentProblems(indexHtml: string): string[] {
	const problems: string[] = [];

	// index.html repeats these by hand for browser tabs and link previews.
	const head = indexHtml.replaceAll("&amp;", "&");
	for (const key of ["name", "role", "positioning"] as const) {
		if (!head.includes(profile[key])) {
			problems.push(`index.html does not contain profile.${key}: "${profile[key]}"`);
		}
	}

	for (const { id, summary } of projects) {
		const words = summary.trim().split(/\s+/).length;
		if (words > SUMMARY_MAX_WORDS) {
			problems.push(`Summary of "${id}" has ${words} words, limit ${SUMMARY_MAX_WORDS}`);
		}
	}

	const copy = JSON.stringify({ profile, skills, timeline, projects, playground, playgroundIntro });
	if (copy.includes("\u2014")) problems.push("Site copy in src/data/ contains an em dash");

	return problems;
}
