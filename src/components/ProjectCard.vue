<script setup lang="ts">
import { ref } from "vue";
import type { Project, ProjectImage } from "../data/projects";
import ProjectFigure from "./ProjectFigure.vue";

const props = defineProps<{ project: Project; expanded: boolean }>();
const emit = defineEmits<{ toggle: [] }>();

const card = ref<HTMLElement>();
const title = ref<HTMLButtonElement>();

/**
 * Closing from the bottom removes the text the reader is looking at and the
 * button they pressed, so focus and scroll both go back to the card's header.
 */
function collapse() {
	title.value?.focus({ preventScroll: true });
	emit("toggle");
	card.value?.scrollIntoView({ block: "start" });
}

/** Figures that follow the given section's text; no section = top of the body. */
function imagesAfter(section?: ProjectImage["after"]) {
	return (props.project.details.images ?? []).filter(
		(image) => image.after === section,
	);
}
</script>

<template>
	<article :id="project.id" ref="card" class="card" :class="{ 'card--open': expanded }">
		<!-- The article id makes the project linkable, e.g. /#osa (see ProjectsSection) -->
		<!--
			The disclosure button lives inside the heading so its accessible name
			is the project title (WCAG 2.5.3 / 4.1.2), while org, subtitle,
			summary, and tags remain readable siblings in the accessibility tree.
			A stretched ::after overlay keeps the whole header clickable.
		-->
		<div class="card-head">
			<div class="meta">
				<span>{{ project.org }}</span>
				<span v-if="project.period" class="meta-sep" aria-hidden="true"> · </span>
				<span v-if="project.period">{{ project.period }}</span>
				<span class="chevron" aria-hidden="true"></span>
			</div>

			<h3 class="title-wrap">
				<button
					ref="title"
					class="title"
					type="button"
					:aria-expanded="expanded"
					:aria-controls="`details-${project.id}`"
					@click="$emit('toggle')"
				>
					{{ project.title }}
				</button>
			</h3>

			<p class="subtitle">{{ project.subtitle }}</p>
			<p class="summary">{{ project.summary }}</p>

			<ul class="tags" aria-label="Topics">
				<li v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</li>
			</ul>

			<span class="hint" aria-hidden="true">{{ expanded ? "Show less" : "Show details" }}</span>
		</div>

		<!--
			Collapsed with a 0fr → 1fr grid row rather than v-show, so the
			height animates and the content stays in the DOM for print. The
			clip is hidden from assistive tech and tab order while closed.
		-->
		<div
			:id="`details-${project.id}`"
			class="disclosure"
			:class="{ 'is-open': expanded }"
			role="region"
			:aria-label="`${project.title} details`"
		>
			<div class="disclosure-clip" :inert="!expanded">
				<div class="card-body">
					<p
						v-if="project.details.note && !project.details.images?.length"
						class="note note--top"
					>
						{{ project.details.note }}
					</p>

					<!--
						A figure without a section leads the expanded view: the
						reader gets the picture first and the prose after. One
						with a section follows that section's text, where the
						prose can refer to it.
					-->
					<ProjectFigure
						v-for="image in imagesAfter()"
						:key="image.src"
						:image="image"
					/>

					<h4>Context</h4>
					<p>{{ project.details.context }}</p>
					<ProjectFigure
						v-for="image in imagesAfter('context')"
						:key="image.src"
						:image="image"
					/>

					<h4>What I did</h4>
					<ul class="contribution">
						<li v-for="item in project.details.contribution" :key="item">
							{{ item }}
						</li>
					</ul>
					<ProjectFigure
						v-for="image in imagesAfter('contribution')"
						:key="image.src"
						:image="image"
					/>

					<h4>Outcome</h4>
					<p>{{ project.details.outcome }}</p>
					<ProjectFigure
						v-for="image in imagesAfter('outcome')"
						:key="image.src"
						:image="image"
					/>

					<template v-if="project.details.reflection">
						<h4>What I'd do differently</h4>
						<p>{{ project.details.reflection }}</p>
					</template>

					<template v-if="project.details.researchStack?.length">
						<h4>Research stack</h4>
						<p class="stack">{{ project.details.researchStack.join(" · ") }}</p>
					</template>

					<template v-if="project.details.designStack?.length">
						<h4>Design stack</h4>
						<p class="stack">{{ project.details.designStack.join(" · ") }}</p>
					</template>

					<h4>Tech stack</h4>
					<p class="stack">{{ project.details.techStack.join(" · ") }}</p>

					<template v-if="project.details.links.length">
						<h4>Links</h4>
						<ul class="links">
							<li v-for="link in project.details.links" :key="link.href">
								<a :href="link.href" target="_blank" rel="noopener">{{
									link.label
								}}</a>
							</li>
						</ul>
					</template>

					<p
						v-if="project.details.note && project.details.images?.length"
						class="note"
					>
						{{ project.details.note }}
					</p>

					<button
						class="collapse"
						type="button"
						:aria-label="`Show less of ${project.title}`"
						@click="collapse"
					>
						Show less
					</button>
				</div>
			</div>
		</div>
	</article>
</template>

<style scoped>
.card {
	position: relative;
	background: var(--surface);
	border: 1px solid var(--line);
	border-radius: var(--radius-lg);
	box-shadow: 0 1px 3px rgb(var(--shadow-rgb) / 0.03);
	transition:
		border-color var(--base) var(--ease),
		box-shadow var(--base) var(--ease),
		transform var(--base) var(--ease);
}

.card:hover {
	border-color: var(--line-strong);
	box-shadow: 0 2px 6px rgb(var(--shadow-rgb) / 0.045), 0 10px 24px rgb(var(--shadow-rgb) / 0.05);
	transform: translateY(-2px);
}

.card--open {
	border-color: var(--accent);
	box-shadow: 0 2px 8px rgb(var(--shadow-rgb) / 0.045);
}

/*
 * Keyboard focus should ring the whole card rather than the inner button
 * box. Both halves are guarded behind @supports: without :has() the card
 * cannot take the ring, so the button must keep its own — dropping the
 * outline unconditionally would leave those browsers with no focus
 * indicator at all.
 */
@supports selector(:has(*)) {
	.card:has(.title:focus-visible) {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
	}

	.title:focus-visible {
		outline: none;
	}
}

.card-head {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 0.55rem;
	width: 100%;
	padding: 1.5rem;
	text-align: left;
	cursor: pointer;
}

.meta {
	display: flex;
	align-items: center;
	gap: 0.45rem;
	width: 100%;
	font-family: var(--font-heading);
	font-size: 0.8125rem;
	font-weight: 500;
	letter-spacing: 0.005em;
	color: var(--faint);
}

.meta-sep {
	color: var(--line-strong);
}

.chevron {
	flex: none;
	width: 0.5rem;
	height: 0.5rem;
	margin-left: auto;
	margin-top: -0.15rem;
	border-right: 1.5px solid var(--muted);
	border-bottom: 1.5px solid var(--muted);
	transform: rotate(45deg);
	transition:
		transform var(--base) var(--ease),
		border-color var(--fast) var(--ease);
}

.card--open .chevron {
	transform: rotate(-135deg) translate(-0.15rem, -0.15rem);
}

.card:hover .chevron {
	border-color: var(--accent);
}

.title-wrap {
	margin: 0;
	font: inherit;
}

.title {
	padding: 0;
	background: none;
	border: 0;
	font-family: var(--font-heading);
	font-size: 1.22rem;
	font-weight: 600;
	line-height: 1.3;
	letter-spacing: -0.018em;
	color: var(--text);
	text-align: left;
	cursor: pointer;
	transition: color var(--fast) var(--ease);
}

.title::after {
	content: "";
	position: absolute;
	inset: 0;
}

.card:hover .title {
	color: var(--accent);
}

.subtitle {
	font-size: 0.925rem;
	line-height: 1.5;
	color: var(--muted);
}

.summary {
	max-width: 66ch;
	font-size: 0.95rem;
	margin-top: 0.15rem;
}

.tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.38rem;
	margin-top: 0.4rem;
	list-style: none;
	padding-left: 0;
}

.tag {
	padding: 0.2rem 0.65rem;
	border-radius: var(--radius-pill);
	background: var(--surface-sunken);
	font-size: 0.76rem;
	font-weight: 500;
	letter-spacing: 0;
	line-height: 1.5;
	color: var(--muted);
}

.hint {
	margin-top: 0.4rem;
	font-family: var(--font-heading);
	font-size: 0.8125rem;
	font-weight: 600;
	letter-spacing: -0.005em;
	color: var(--accent);
	transition: color var(--fast) var(--ease);
}

.card:hover .hint {
	color: var(--accent-hover);
}

/* Same look as the header's hint, as a real control at the end of the text */
.collapse {
	margin-top: 1.25rem;
	padding: 0.25rem 0;
	background: none;
	border: 0;
	font-family: var(--font-heading);
	font-size: 0.8125rem;
	font-weight: 600;
	letter-spacing: -0.005em;
	color: var(--accent);
	cursor: pointer;
	transition: color var(--fast) var(--ease);
}

.collapse:hover {
	color: var(--accent-hover);
}

/* ── Disclosure ────────────────────────────────────────────────── */

.disclosure {
	display: grid;
	grid-template-rows: 0fr;
	transition: grid-template-rows var(--base) var(--ease);
}

.disclosure.is-open {
	grid-template-rows: 1fr;
}

.disclosure-clip {
	overflow: hidden;
}

/* Hide from AT and tab order, but only after the collapse has finished */
.disclosure:not(.is-open) .disclosure-clip {
	visibility: hidden;
	transition: visibility 0s linear var(--base);
}

.disclosure.is-open .disclosure-clip {
	visibility: visible;
	transition: visibility 0s;
}

.card-body {
	padding: 0.25rem 1.5rem 1.65rem;
	opacity: 0;
	transform: translateY(-4px);
	transition:
		opacity var(--base) var(--ease),
		transform var(--base) var(--ease);
}

.disclosure.is-open .card-body {
	opacity: 1;
	transform: none;
	transition-delay: 90ms;
}

.card-body::before {
	content: "";
	display: block;
	border-top: 1px solid var(--line);
	margin-bottom: 1.35rem;
}

/* Calm sentence-case subheadings inside expanded cards */
h4 {
	font-size: 0.875rem;
	font-weight: 600;
	letter-spacing: -0.01em;
	color: var(--text);
	margin-bottom: 0.45rem;
}

h4 + p,
h4 + ul {
	margin-bottom: 1.4rem;
}

/*
 * Text that introduces a figure keeps it close — the sentence and the
 * picture read as one unit, and the figure's own bottom margin does the
 * separating from the next heading. Browsers without :has() keep the
 * normal gap, which is only a little looser.
 */
.card-body :is(p, ul):has(+ .figure) {
	margin-bottom: 0.75rem;
}

.card-body p,
.card-body li {
	max-width: 70ch;
	font-size: 0.925rem;
	line-height: 1.7;
}

.contribution {
	list-style: none;
}

.contribution li {
	position: relative;
	padding-left: 1.1rem;
	margin-bottom: 0.5rem;
}

.contribution li::before {
	content: "";
	position: absolute;
	left: 0;
	top: 0.75em;
	width: 0.3rem;
	height: 1px;
	background: var(--line-strong);
}

.stack {
	color: var(--muted);
}

.links {
	list-style: none;
}

.links li {
	margin-bottom: 0.3rem;
}

.note {
	margin-top: 0.75rem;
	padding-top: 0.75rem;
	border-top: 1px solid var(--line);
	font-size: 0.85rem;
	color: var(--faint);
}

.note--top {
	margin-top: 0;
	margin-bottom: 1.25rem;
	padding-top: 0;
	padding-bottom: 0.75rem;
	border-top: 0;
	border-bottom: 1px solid var(--line);
}

@media (max-width: 40rem) {
	.card-head {
		padding: 1.25rem;
	}

	.card-body {
		padding: 0.25rem 1.25rem 1.35rem;
	}
}

/* ── Print ─────────────────────────────────────────────────────── */

/*
 * On paper every card is open: force the grid row and undo the
 * collapsed clip, since there is no interaction to expand it.
 */
@media print {
	.card {
		border-color: var(--line-strong);
		box-shadow: none;
		transform: none;
	}

	.card-head {
		break-inside: avoid;
	}

	.disclosure {
		grid-template-rows: 1fr !important;
	}

	.disclosure-clip {
		visibility: visible !important;
		overflow: visible !important;
	}

	.card-body {
		opacity: 1 !important;
		transform: none !important;
	}

	.chevron,
	.hint,
	.collapse {
		display: none;
	}

	.links a::after {
		content: " (" attr(href) ")";
		font-size: 0.85em;
		color: var(--faint);
		word-break: break-all;
	}
}
</style>
