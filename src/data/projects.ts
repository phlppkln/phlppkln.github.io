export interface ProjectLink {
	label: string;
	href: string;
}

export interface ProjectImage {
	/** Path under public/, without the deployment base — e.g. "img/projects/osa/x.png". */
	src: string;
	/** What is in the picture, for readers who cannot see it. */
	alt: string;
	/** One line shown under the image — what it demonstrates, not what it is. */
	caption?: string;
	/** Intrinsic pixel size, so the layout reserves the space before the file loads. */
	width: number;
	height: number;
	/**
	 * Which section's text the figure follows. Unset puts it at the top of
	 * the expanded view, before any text.
	 */
	after?: "context" | "contribution" | "outcome";
}

export interface Project {
	id: string;
	title: string;
	subtitle: string;
	org: string;
	period: string;
	/** Two sentences at most — this is what a recruiter reads before expanding. */
	summary: string;
	tags: string[];
	details: {
		context: string;
		contribution: string[];
		outcome: string;
		/**
		 * What you'd do differently now — a reflective critique, not a list
		 * of regrets. Signals seniority. Leave unset until you've actually
		 * written it in your own voice; the card hides the heading when
		 * empty.
		 */
		reflection?: string;
		/** Methodologies and research tools — study design, interviews, instruments. */
		researchStack?: string[];
		/** Design tools and process artifacts — prototyping, ideation frameworks. */
		designStack?: string[];
		techStack: string[];
		links: ProjectLink[];
		/** Figures in the expanded view — see ProjectImage.after for placement. */
		images?: ProjectImage[];
		note?: string;
	};
}

export const projects: Project[] = [
	{
		id: "condignum",
		title: "Security Management Platform",
		subtitle:
			"Frontend architecture, D3 heatmaps, and UI consolidation for a cybersecurity SaaS platform",
		org: "condignum GmbH — Frontend Engineer",
		period: "2024 – present",
		summary:
			"Production React and TypeScript frontend for a multi-view cybersecurity SaaS platform. I build customer-facing workflows and customizable D3 heatmaps, consolidate divergent UI patterns, migrated the build from Create React App to Vite, and introduced an agentic coding pipeline with Claude.",
		tags: [
			"React",
			"TypeScript",
			"D3.js",
			"Vite",
			"Design patterns",
			"Agentic workflows",
		],
		details: {
			context:
				"Rapid growth across many interconnected security views left a small team maintaining legacy code and divergent UI implementations of similar workflows. Feature requests arrive from product owners without exhaustive UI specs, requiring upfront interaction and state-propagation analysis so changes fit existing views cleanly.",
			// TODO: Add 1–2 NDA-safe concrete security feature/view examples here when ready.
			contribution: [
				"Ship customer-facing features in React and TypeScript across tightly coupled security views, tracing cross-view state and interaction side effects during design rather than in production.",
				"Design and build customizable D3.js heatmaps and dashboard visualizations for exploring security data.",
				"Audit divergent UI implementations across the platform, refactoring duplicated workflows into shared design patterns and removing dead legacy code.",
				"Migrated the frontend toolchain from Create React App to Vite and modernized legacy JavaScript, test, and CI/Docker workflows.",
				"Introduced an agentic prototyping and coding pipeline using Claude to accelerate UI iteration and delivery.",
			],
			outcome:
				"Replaced Create React App with Vite, reduced codebase bloat through dead-code removal and unified UI patterns, shipped customizable D3 heatmap views, and established a Claude-based agentic development workflow across the team.",
			techStack: [
				"React",
				"TypeScript",
				"JavaScript",
				"D3.js",
				"Vite",
				"Vitest",
				"REST API",
				"Docker",
				"GitHub Actions",
				"Claude",
			],
			links: [],
			note: "The platform is a commercial product — screenshots, customer details and internal metrics are not public.",
		},
	},
	{
		id: "osa",
		title: "Online Self Assessment (OSA)",
		subtitle:
			"Interactive admission platform taken from PoC to 1,600+ prospective students",
		org: "TU Wien",
		period: "2020 – 2024",
		summary:
			"Custom web platform where prospective informatics students work through interactive CS tasks before enrolling. I built it from initial proof of concept to the mandatory first stage of TU Wien's Bachelor admission process, serving 1,600+ applicants in its first official cycle.",
		tags: [
			"Vue.js",
			"D3.js",
			"Interactive systems",
			"User research",
			"Strapi",
		],
		details: {
			context:
				"Prospective students often choose degree programs from static brochures and drop out when coursework diverges from expectations. Early Moodle prototypes were too rigid for custom stateful tasks and progressive feedback, so we built a dedicated web platform with Vue.js, Strapi, and MariaDB.",
			contribution: [
				"Architected and built both the PoC and production platform: Vue.js frontend backed by a Strapi REST API and MariaDB, shipping five interactive CS modules (variables, sorting, graphs, databases/SQL, encryption).",
				"Engineered a fail-safe contextual feedback and progressive-hint system that nudges stuck applicants forward — and reveals a valid path after repeated errors — so unsupervised users never stall.",
				"Ran an embedded A/B interaction study (n=28) comparing exploration-first task flow (Sortieren mit System, pictured below) against guided narrative framing (Mit Sicherheit).",
				"Translated study findings — pure exploration caused disorientation in early tasks — into a standardized 6-step module architecture (framing, interactive tutorial, task 1, concept bridge, task 2, wrap-up) used to ship three additional modules.",
				"Built the personalized results dashboard combining behavioral telemetry (attempt counts, hint usage) with validated FiT-I self-assessment scores developed with an external psychology institute.",
			],
			outcome:
				"Adopted in 2024 as the mandatory Stage 1 gate of TU Wien's annual Informatics Bachelor admission process (670 study places per year), serving 1,600+ applicants in the 2024 cycle (1,352 advancing to the on-site ranking test) and remaining in active use for subsequent cohorts.",
			reflection:
				"Our n=28 study recruited enrolled CS students rather than true high-school applicants, which masked baseline terminology gaps until later iterations; running early usability rounds directly with prospective applicants would have surfaced onboarding friction sooner.",
			researchStack: [
				"Controlled A/B interaction study (n=28)",
				"Embedded in-product questionnaires",
				"Expert interviews",
				"Thematic qualitative synthesis",
			],
			designStack: [
				"Figma",
				"Contextual feedback & progressive-hint design",
				"Standardized 6-step module framework",
				"Information visualization",
			],
			techStack: ["Vue.js", "Strapi", "JavaScript", "D3.js", "Chart.js", "MariaDB"],
			images: [
				{
					src: "img/projects/osa/sortieren_mit_system.png",
					alt: "Screenshot of the Sortieren mit System module: five face-down cards in a row, each with a reveal and a pin button; two cards are turned over showing 5 and 1, arrows point at the pin on the first card and at both buttons on the fourth, and a feedback box below reads: consider again whether it makes sense to place the marker on the card you chose.",
					width: 1927,
					height: 1032,
					after: "contribution",
				},
			],
			links: [
				{
					label: "TU Wien admission procedure",
					href: "https://www.tuwien.at/en/studies/studies/bachelor-programmes/computer-science-and-business-informatics/admission-procedure",
				},
			],
			note: "The OSA itself is only available to prospective TU Wien students during the admission process and is not publicly accessible.",
		},
	},
	{
		id: "reimagining-design",
		title: "Reimagining Design",
		subtitle:
			"Bidirectional visual analytics and semantic clustering on an infinite canvas",
		org: "TU Wien — Master's thesis",
		period: "2021 – 2023",
		summary:
			"Miro application (React, TypeScript, D3.js) turning collaborative whiteboard items into live visual-analytics inputs — evolving after user testing from 2D spatial density heatmaps to GloVe-based semantic clustering. Awarded Different Brilliant at IConCMT 2023.",
		tags: [
			"React",
			"TypeScript",
			"D3.js",
			"Miro SDK",
			"Spatial UI",
			"Word embeddings",
		],
		details: {
			context:
				"Interactive articles (explorable explanations) were built for linear scrolling pages, not multiplayer infinite canvases like Miro or Figma. The engineering and UX challenge was treating freeform board items as structured data without stripping away open spatial collaboration.",
			contribution: [
				"Designed a zero-database visual-analytics architecture on Miro: frames define 2D input axes, board items act as live data entities, and embedded SDK modals/panels sync bidirectionally with D3 views.",
				"Built Dig Deeper (React, Next.js, TypeScript, D3.js, Miro Web SDK & REST API): normalized raw sticky-note x/y coordinates onto [0,1] frame scales so boards of any size aggregate into a multi-granularity (2×2 overview vs. 7×7 detail) D3 density heatmap.",
				"Evaluated multi-role workflows in a think-aloud study (n=8: 4 facilitators, 4 respondents), uncovering two key limits: unconstrained canvases caused facilitator setup friction and inconsistent encoding, and spatial heatmaps ignored what sticky notes actually said.",
				"Designed a second prototype directly addressing those limits: structured synchronous phases where participants annotate shared images, using GloVe word embeddings to cluster items by semantic similarity and suggest centroid labels on the board.",
			],
			outcome:
				"Won the Different Brilliant award at IConCMT 2023. Established concrete spatial-UI patterns: shared vs. individual canvas artifacts require distinct interaction rules, and Gestalt grouping is essential to prevent navigation anxiety and inconsistent input on open canvases.",
			reflection:
				"Relying on frame-naming conventions to wire canvas regions to the app made facilitator setup brittle on an unconstrained board; today I would ship an in-canvas setup wizard with locked template frames before exposing freeform customization.",
			researchStack: [
				"Design study methodology (Sedlmair et al.)",
				"Multi-role think-aloud study (n=8)",
				"Semi-structured interviews",
				"Semantic similarity (GloVe word embeddings)",
			],
			designStack: [
				"Spatial UI & Gestalt structuring",
				"Canvas prototyping (Miro, Figma)",
				"Multi-granularity D3 heatmap design",
			],
			techStack: [
				"React",
				"Next.js",
				"TypeScript",
				"D3.js",
				"Miro Web SDK",
				"Miro REST API",
				"GloVe",
			],
			images: [
				{
					src: "img/projects/reimagining-design/miro_va_system_updated.jpg",
					alt: "Diagram of the Miro board read as a visual analytics system: board items with entities, relationships and metadata exchange data with a modal and a side panel that host D3 visualizations supporting analyze, present, explore, interact and export.",
					caption:
						"The Miro board as a visual analytics system: board items are the data, modal and panel are the views, and the Miro API and SDK carry data in both directions.",
					width: 1174,
					height: 851,
					after: "outcome",
				},
			],
			links: [
				{
					label: "Thesis (TU Wien repository)",
					href: "https://repositum.tuwien.at/handle/20.500.12708/188311",
				},
				{
					label: "GitHub — dig-deeper-v1",
					href: "https://github.com/phlppkln/dig-deeper-v1",
				},
				{
					label: "Gamestorming",
					href: "https://www.gamestorming.com/",
				},
				{
					label: "IConCMT 2023",
					href: "https://www.fhstp.ac.at/de/newsroom/news/internationale-fachtagung-zur-medientechnik",
				},
			],
		},
	},
];
