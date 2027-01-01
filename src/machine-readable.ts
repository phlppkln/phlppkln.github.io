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

/**
 * Compile-time guard: call it with the rest of a destructured entry. A field
 * added to src/data/ but not handled here is then a type error, so it is either
 * output or left out on purpose.
 */
function allHandled(_rest: Record<string, never>) {}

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
	const { name, role, location, positioning, focus, about, contact, cv, ...profileRest } = profile;
	allHandled(profileRest);

	const blocks: string[] = [
		`# ${name}`,
		`> ${role}, ${location}. ${positioning}`,
		`Text version of ${SITE}, generated from the same content as the page.`,
		"## About",
		...about,
		`Focus: ${focus.join(", ")}`,
		"## Contact",
		bullets([
			...contact.map((link) => `${link.kind}: ${link.href.replace("mailto:", "")}`),
			`CV (PDF): ${new URL(cv.href, SITE).href}`,
		]),
	];

	blocks.push("## Projects");
	for (const { id, title, subtitle, org, period, summary, tags, details, ...projectRest } of projects) {
		const {
			context,
			contribution,
			outcome,
			reflection,
			researchStack,
			designStack,
			techStack,
			images,
			links,
			note,
			...detailsRest
		} = details;
		allHandled(projectRest);
		allHandled(detailsRest);
		blocks.push(
			`### ${title}`,
			subtitle,
			bullets([`Where: ${org}`, `When: ${period}`, `Topics: ${tags.join(", ")}`, `Link: ${SITE}#${id}`]),
			summary,
			"#### Context",
			context,
			"#### What I did",
			bullets(contribution),
			"#### Outcome",
			outcome,
		);
		if (reflection) {
			blocks.push("#### What I'd do differently", reflection);
		}
		const stacks = [
			["Research", researchStack],
			["Design", designStack],
			["Tech", techStack],
		] as const;
		blocks.push(
			"#### Methods and tools",
			bullets(
				stacks.flatMap(([label, items]) =>
					items?.length ? [`${label}: ${items.join(", ")}`] : [],
				),
			),
		);
		if (images?.length) {
			blocks.push(
				"#### Figures",
				bullets(images.map((image) => `${image.alt} ${SITE}${image.src}`)),
			);
		}
		if (links.length) {
			blocks.push(
				"#### Links",
				bullets(links.map((link) => `[${link.label}](${link.href})`)),
			);
		}
		if (note) blocks.push(`Note: ${note}`);
	}

	blocks.push("## Playground", playgroundIntro);
	for (const { id: _id, title, period, description, tags, href, ...itemRest } of playground) {
		allHandled(itemRest);
		blocks.push(
			`### ${title}`,
			description,
			bullets([`When: ${period}`, `Topics: ${tags.join(", ")}`, `Link: ${href}`]),
		);
	}

	blocks.push(
		"## Skills",
		bullets(skills.map((group) => `${group.label}: ${group.items.join(", ")}`)),
	);

	if (timeline.length) {
		blocks.push("## Timeline");
		for (const { id, label } of timelineCategories) {
			const entries = timeline.filter((entry) => entry.category === id);
			if (!entries.length) continue;
			blocks.push(
				`### ${label}`,
				bullets(
					entries.map(({ date, text, kind, subtitle, category: _tab, ...entryRest }) => {
						allHandled(entryRest);
						return [`${date}: ${text}`, kind, subtitle].filter(Boolean).join(" | ");
					}),
				),
			);
		}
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
