export interface ProjectLink {
	label: string;
	href: string;
}

export interface ProjectImage {
	/** Path under public/, without the deployment base, e.g. "img/projects/osa/x.png". */
	src: string;
	/** What is in the picture, for readers who cannot see it. */
	alt: string;
	/** One line shown under the image: what it demonstrates, not what it is. */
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
	/** Two sentences at most: what a recruiter reads before expanding. */
	summary: string;
	tags: string[];
	details: {
		context: string;
		contribution: string[];
		outcome: string;
		/**
		 * What you'd do differently now: a reflective critique, not a list
		 * of regrets. Signals seniority. Leave unset until written in your
		 * own voice; the card hides the heading when empty.
		 */
		reflection?: string;
		/** Methodologies and research tools: study design, interviews, instruments. */
		researchStack?: string[];
		/** Design tools and process artifacts: prototyping, ideation frameworks. */
		designStack?: string[];
		techStack: string[];
		links: ProjectLink[];
		/** Figures in the expanded view; see ProjectImage.after for placement. */
		images?: ProjectImage[];
		note?: string;
	};
}

export const projects: Project[] = [
	{
		id: "condignum",
		title: "Security Management Platform",
		subtitle:
			"Frontend development, D3 visualizations, and UI consistency for a cybersecurity SaaS platform",
		org: "condignum GmbH · Frontend Engineer",
		period: "2024 – present",
		summary:
			"React and TypeScript frontend for a multi-view cybersecurity SaaS platform. I develop customer-facing features and customizable D3 heatmaps, consolidate divergent UI into shared patterns, migrated the build setup from Create React App to Vite, and introduced an agentic coding workflow with Claude.",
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
				"The platform has grown rapidly across many interconnected views maintained by a small team. Feature requests from product owners rarely come with exhaustive UI specifications, so part of the work is analyzing how new functionality fits existing views, components, and state flows before implementation.",
			// TODO: Add 1-2 NDA-safe concrete security feature/view examples here when ready.
			contribution: [
				"Develop customer-facing features in React and TypeScript across interconnected views, tracing how changes propagate across the application during design rather than in production.",
				"Design and implement customizable D3.js heatmaps and dashboard visualizations for security data.",
				"Refactor divergent UI implementations into shared design patterns and remove dead legacy code to keep the interface and codebase consistent.",
				"Migrated the frontend build setup from Create React App to Vite and modernized legacy JavaScript, testing, and CI/Docker workflows.",
				"Introduced an agentic prototyping and coding pipeline with Claude into the team's development workflow.",
			],
			outcome:
				"Migrated the application from Create React App to Vite, consolidated duplicated UI patterns while removing dead code, delivered customizable D3 heatmap views, and established a Claude-based agentic development workflow.",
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
			note: "The platform is a commercial product. Screenshots, customer details, and internal metrics are not public.",
		},
	},
	{
		id: "osa",
		title: "Online Self Assessment (OSA)",
		subtitle:
			"Interactive study-orientation platform built from proof of concept to university-wide production",
		org: "TU Wien",
		period: "2020 – 2024",
		summary:
			"An interactive self-assessment platform that lets prospective students experience core informatics topics before enrolling. I took it from the first proof of concept to a mandatory stage of TU Wien's Bachelor admission process, with 1,600+ participants in its first official release.",
		tags: [
			"Vue.js",
			"D3.js",
			"Interactive systems",
			"User research",
			"Strapi",
		],
		details: {
			context:
				"Prospective students often choose degree programs from brochures and open days, then drop out when coursework does not match their expectations. Early Moodle prototypes proved too rigid for custom stateful tasks and progressive feedback, so we built a dedicated web platform with Vue.js, Strapi, and MariaDB.",
			contribution: [
				"Built both the proof of concept and the production platform using a Vue.js frontend, a Strapi REST API, and MariaDB, delivering five interactive modules (variables, sorting, graphs, databases and SQL, encryption).",
				"Designed a contextual feedback and progressive-hint system that helps stuck participants move forward and reveals a valid solution path after repeated failed attempts, preventing drop-offs in an unsupervised setting.",
				"Conducted an embedded A/B study with 28 computer science students comparing an exploration-first task flow (Sortieren mit System, pictured below) against guided narrative framing (Mit Sicherheit).",
				"Turned the study findings into a standardized six-step module structure (introduction, interactive tutorial, first task, explanatory bridge, second task, conclusion) after pure exploration left participants without clear orientation, and used it to build three additional modules.",
				"Built the personalized results dashboard combining task telemetry (attempt counts and hint usage) with scores from the validated FiT-I questionnaire developed with an external psychology institute.",
			],
			outcome:
				"Introduced in 2024 as the mandatory first stage of TU Wien's annual Informatics Bachelor admission process (670 study places per year), serving 1,600+ applicants in its first official cycle (with 1,352 registering for the on-site ranking test) and remaining in active use for subsequent cohorts.",
			reflection:
				"Because the 28 study participants were already enrolled computer science students rather than prospective applicants, some terminology gaps stayed hidden until later iterations. Running early usability sessions directly with high-school students would have surfaced onboarding friction sooner.",
			researchStack: [
				"Controlled A/B interaction study (n=28)",
				"Embedded in-product questionnaires",
				"Expert interviews",
				"Thematic qualitative synthesis",
			],
			designStack: [
				"Figma",
				"Contextual feedback and progressive-hint design",
				"Standardized six-step module framework",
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
				{
					label: "TU Wien 2024/25 ranking test figures (1,352 registrations)",
					href: "https://www.tuwien.at/tu-wien/aktuelles/news/news/abschluss-der-reihungstests-fuer-wintersemester-2024-25",
				},
			],
			note: "The OSA itself is only available to prospective TU Wien students during the admission process and is not publicly accessible.",
		},
	},
	{
		id: "reimagining-design",
		title: "Reimagining Design",
		subtitle:
			"Visual analytics and semantic clustering on an infinite canvas",
		org: "TU Wien · Master's thesis",
		period: "2021 – 2023",
		summary:
			"A Miro application and user study exploring how infinite canvases can host collaborative, data-driven interactive articles. Built with React, TypeScript, and D3.js, it evolved after user testing from spatial density heatmaps to GloVe-based semantic clustering and received the Different Brilliant award at IConCMT 2023.",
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
				"Interactive articles (explorable explanations) turn passive reading into active exploration, but their design patterns were developed for linear scrolling pages rather than multiplayer canvases like Miro or Figma. The goal was to treat spatial board items as structured data while preserving open group collaboration.",
			contribution: [
				"Modeled the Miro board as a visual analytics system without an external database: frames define two-dimensional input axes, board items act as data entities, and embedded SDK modals and panels exchange data bidirectionally with D3 visualizations.",
				"Built Dig Deeper (React, Next.js, TypeScript, D3.js, Miro Web SDK, and REST API), normalizing sticky-note coordinates onto [0,1] frame scales so boards of any size aggregate into a multi-granularity D3 density heatmap (2×2 overview and 7×7 detail).",
				"Conducted a think-aloud study and semi-structured interviews with eight participants across facilitator and respondent roles. Testing showed that unconstrained space caused setup friction and inconsistent input, and that spatial heatmaps missed the semantic content of the notes.",
				"Designed a second prototype addressing both limitations through structured synchronous phases: participants annotate shared images, and GloVe word embeddings cluster contributions by semantic similarity and suggest cluster labels directly on the board.",
			],
			outcome:
				"Received the Different Brilliant award at IConCMT 2023. The study showed that shared and individual canvas artifacts require distinct interaction strategies, and that Gestalt grouping is essential to keep open canvases readable and consistent as content grows.",
			reflection:
				"Linking canvas frames to the application through naming conventions made facilitator setup fragile on an open board. Today I would provide an in-canvas setup wizard with locked template frames before exposing freeform customization.",
			researchStack: [
				"Design study methodology (Sedlmair et al.)",
				"Multi-role think-aloud study (n=8)",
				"Semi-structured interviews",
				"Semantic similarity (GloVe word embeddings)",
			],
			designStack: [
				"Spatial UI and Gestalt structuring",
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
					label: "GitHub: dig-deeper-v1",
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
