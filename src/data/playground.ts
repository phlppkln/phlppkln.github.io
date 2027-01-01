export interface PlaygroundItem {
	id: string;
	title: string;
	period: string;
	/** One or two sentences — what it is and what it explores. */
	description: string;
	tags: string[];
	/** Where the live version is hosted. */
	href: string;
}

/** Subtitle under the collapsed "Playground" heading. */
export const playgroundIntro =
	"Exploring is fun, and it often opens up new ways to tackle a problem. Here I share the unfinished pet projects I am still working on.";

export const playground: PlaygroundItem[] = [
	{
		id: "monicet",
		title: "MONICET",
		period: "2026 – present",
		description:
			"29,400 sightings of whales, dolphins and other animals from 8,455 boat trips around the Azores, 2009–2020. What can data this patchy really tell us? I am working towards an interactive article that answers honestly.",
		tags: ["D3.js", "Vue.js", "information visualization", "missing data"],
		href: "https://phlppkln.github.io/monicet/",
	},
];
