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
			"Frontend development, modernization, and design consistency for a cybersecurity SaaS platform",
		org: "condignum GmbH · Frontend Web Developer",
		period: "2024 – present",
		summary:
			"React frontend for a cybersecurity SaaS platform that helps organizations manage security data. I develop customer-facing features, modernize legacy code and libraries, maintain consistent design patterns, and integrate AI into our prototyping and development workflow.",
		tags: [
			"React",
			"design patterns",
			"legacy code modernization",
			"UI/UX",
			"DevOps",
			"AI integration",
		],
		details: {
			context:
				"The platform has grown rapidly over the years into many interconnected views built by a small team. When feature requests arrive from product owners, a central part of the work is defining how they fit the existing platform visually, structurally, and in their interaction with established components.",
			contribution: [
				"Develop customer-facing features in React within the DevOps team.",
				"Evaluate and implement information visualization libraries such as D3.js to present security data in dashboards.",
				"Design and build complex, interconnected features by tracing how changes propagate across other views so side effects are caught during design rather than in production.",
				"Modernize the platform by updating libraries, refactoring legacy code, and improving the DevOps workflow.",
				"Integrate AI tools into the prototyping and development workflow.",
				"Maintain design consistency across the platform and establish shared design patterns where similar UI/UX problems were solved differently.",
				"Audit the platform for UI/UX and developer-experience improvements and translate findings into concrete changes.",
			],
			outcome:
				"Modernized the platform tech stack, integrated AI into the development workflow, and streamlined deployment workflows.",
			// TODO: write reflection in your own voice (e.g., a cross-view propagation or shared pattern trade-off)
			reflection: "",
			// TODO: populate designStack (e.g., UI/UX audits, shared design patterns, AI-assisted prototyping, information visualization)
			designStack: [],
			techStack: [
				"React",
				"JavaScript",
				"TypeScript",
				"D3.js",
				"REST API",
				"GitHub Actions",
				"Docker",
				"Vite",
				"Vitest",
			],
			links: [],
			note: "The platform is a commercial product. Screenshots, customer details, and metrics are not public.",
		},
	},
	{
		id: "osa",
		title: "Online Self Assessment (OSA)",
		subtitle: "Interactive study-choice platform for prospective students",
		org: "TU Wien",
		period: "2020 – 2024",
		summary:
			"An interactive self-assessment platform that lets prospective students experience core topics of an informatics degree before enrolling. I developed it from initial proof of concept into a mandatory step of TU Wien's informatics admission process, reaching 1,600+ participants in its first official release.",
		tags: [
			"e-learning",
			"design thinking",
			"Vue.js",
			"user study",
			"data visualization",
		],
		details: {
			context:
				"Prospective students often choose degree programs based on brochures and open days, only to drop out when coursework does not match expectations. To give applicants a more realistic impression, TU Wien's informatics faculty needed a flexible interactive tool. Early Moodle prototypes proved too rigid for an exploration-based approach, so we built a custom web platform with Vue.js and Strapi.",
			contribution: [
				"Developed the proof of concept and the production platform with a Vue.js frontend and a Strapi headless CMS REST API backed by MariaDB.",
				"Guided product development through a structured Design Thinking process covering literature review, proof of concept, expert interviews, full prototyping, user testing, and iteration.",
				"Designed interactive experiment modules with contextual feedback and progressive hints so participants stay unblocked without losing the exploratory nature of the tasks.",
				"Implemented a built-in design experiment comparing two instructional approaches: learning by doing (Sortieren mit System, pictured below) versus upfront explanation combined with storytelling (Mit Sicherheit).",
				"Conducted a user study with 28 computer science students and distilled the findings into a reusable framework for designing additional modules.",
				"Built the results view combining behavioral task telemetry (such as attempts and hint usage) with results from the FiT-I questionnaire developed with an external psychology institute.",
			],
			outcome:
				"Introduced in 2024 as a mandatory stage of TU Wien's Informatics Bachelor admission process (670 study places per year), reaching 1,600+ participants in its first official release, with 1,352 applicants registering for the subsequent on-site ranking test. The user study demonstrated that effective modules require both clear explanatory framing and interactive self-exploration, as pure exploration leaves participants without orientation.",
			researchStack: [
				"Design Thinking",
				"Literature review",
				"Expert interviews",
				"User study (n=28) with controlled study design (two didactic modes)",
				"Wireframing and prototyping (Figma, Vue.js)",
				"Requirement analysis",
				"Tech Stack comparison",
			],
			designStack: [
				"Figma",
				"Contextual feedback design",
				"Progressive hints",
				"Information Visualization",
			],
			techStack: ["Vue.js", "Strapi", "JavaScript", "D3.js", "Chart.js"],
			images: [
				{
					src: "img/projects/osa/sortieren_mit_system.png",
					alt: "Screenshot of the Sortieren mit System module: five face-down cards in a row, each with a reveal and a pin button; two cards are turned over showing 5 and 1, arrows point at the pin on the first card and at both buttons on the fourth, and a feedback box below reads: consider again whether it makes sense to place the marker on the card you chose.",
					caption:
						"Sortieren mit System, the learning-by-doing module: participants reveal and pin cards, and the feedback box (in German) asks them to reconsider where they placed the pin.",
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
					href: "https://www.tuwien.at/alle-news/news/abschluss-der-reihungstest-fuerwintersemester-2024-25",
				},
			],
			note: "The OSA itself is only available to prospective TU Wien students during the admission process and is not publicly accessible.",
		},
	},
	{
		id: "reimagining-design",
		title: "Reimagining Design",
		subtitle:
			"Infinite canvas interfaces for collaborative interactive articles",
		org: "TU Wien · Master's thesis",
		period: "2021 – 2023",
		summary:
			"A Miro application and user study exploring how infinite canvases can host collaborative, data-driven interactive articles, resulting in a prototype that clusters participant contributions by semantic similarity using GloVe word embeddings. Completed as my Master's thesis, it received the Different Brilliant award at the IConCMT 2023 conference.",
		tags: [
			"HCI research",
			"Information visualization",
			"React",
			"D3.js",
			"Semantic similarity",
		],
		details: {
			context:
				"Interactive articles (explorable explanations) turn passive reading into active exploration, but their design patterns were built for flat, scrolling pages. Infinite canvas tools such as Miro and Figma offer an open, spatial, and collaborative environment that had barely been examined as a medium for data-driven interactive content. Drawing on Gamestorming methods, this project adapted structured group ideation techniques for digital canvases.",
			contribution: [
				"Followed a design study methodology (Sedlmair et al.) spanning literature review, canvas exploration, prototype development, user evaluation, and concept refinement.",
				"Modeled the Miro board as a visual analytics system where board items act as data entities, spatial relationships encode meaning, and embedded panels provide bidirectional data flow to D3.js visualizations.",
				"Built Dig Deeper (Miro REST API, Miro Web SDK, React, and D3.js), enabling facilitators to define input planes while respondents place sticky notes whose positions aggregate into an interactive heatmap.",
				"Conducted a think-aloud study and semi-structured interviews with eight participants split across facilitator and respondent roles.",
				"Designed a refined Gamestorming-based prototype where participants annotate shared images and GloVe word embeddings cluster contributions by semantic similarity directly on the board.",
			],
			outcome:
				"Received the Different Brilliant award at IConCMT 2023. Key findings showed that shared and individual artifacts require distinct spatial strategies, Gestalt principles provide essential structure to keep open canvases readable, and infinite canvases can serve as visual databases where spatial items act directly as data points.",
			researchStack: [
				"Design study methodology (Sedlmair et al.)",
				"Thinking-aloud study",
				"Semi-structured interviews",
				"Semantic similarity analysis (GloVe word embeddings)",
			],
			designStack: [
				"Gamestorming",
				"Canvas prototyping (Miro)",
				"Figma",
				"Information visualization design (D3.js)",
			],
			techStack: [
				"Miro Web SDK",
				"Miro REST API",
				"React",
				"Next.js",
				"TypeScript",
				"D3.js",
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
