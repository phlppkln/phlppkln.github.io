/** Adding a kind here makes ContactLinks.vue ask for its icon. */
export type ContactKind = "Email" | "LinkedIn" | "GitHub";

export const profile = {
	name: "Philipp Klein",
	role: "Frontend & Design Engineer",
	/** Shown next to the role under the name. */
	location: "Vienna, Austria",
	/** Core positioning statement shown as the intro lead. */
	positioning:
		"I design and build interfaces that are honest about what the data, or the machine, can and cannot tell you.",
	focus: [
		"Frontend Engineering",
		"Human-Computer Interaction",
		"Information Visualization",
		"UI/UX Design",
	],
	about: [
		"I build the React frontend of a cybersecurity SaaS platform at condignum in Vienna. My background is in Human-Computer Interaction, with a focus on making complex data understandable. Before that, at TU Wien, I developed an Online Self Assessment from proof of concept into a mandatory part of informatics admission.",
		"I completed my Master's in Media and Human-Centered Computing at TU Wien, where my thesis on collaborative interactive articles on an infinite canvas received the Different Brilliant award at IConCMT 2023. During my studies, I focused on web-based experiences for knowledge creation and insight generation. My work combines frontend engineering, UI/UX design, information visualization, and human-computer interaction.",
		"Outside of work, I'm usually exploring less-traveled paths by bike with my camera, or slowly learning every one of the bicycle's thousands of standardized parts. Alongside my studies, I also worked in agriculture and earned diplomas in agriculture and viticulture.",
	],
	contact: <{ kind: ContactKind; href: string }[]>[
		{
			kind: "Email",
			href: "mailto:klein.philipp@posteo.at",
		},
		{
			kind: "LinkedIn",
			href: "https://www.linkedin.com/in/philipp-klein-5a98261b1/",
		},
		{
			kind: "GitHub",
			href: "https://github.com/phlppkln",
		},
	],
	/** The file lives in public/. Replace it there under the same name to update it. */
	cv: {
		label: "Download CV",
		href: "/data/Philipp_Klein_CV.pdf",
	},
};
