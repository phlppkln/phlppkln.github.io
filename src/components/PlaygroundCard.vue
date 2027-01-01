<script setup lang="ts">
import { ref } from "vue";
import { playground, playgroundIntro } from "../data/playground";

const expanded = ref(false);
</script>

<template>
	<!--
		Same disclosure pattern as ProjectCard (0fr → 1fr grid row, content
		kept in the DOM for print), but a quieter surface: these are
		unfinished side projects, not case studies.
	-->
	<article id="playground" class="playground" :class="{ 'playground--open': expanded }">
		<div class="playground-head">
			<div class="meta">
				<span>Work in progress</span>
				<span class="meta-sep" aria-hidden="true"> · </span>
				<span>{{ playground.length }} {{ playground.length === 1 ? "project" : "projects" }}</span>
				<span class="chevron" aria-hidden="true"></span>
			</div>
			<h3 class="title-wrap">
				<button
					class="title"
					type="button"
					:aria-expanded="expanded"
					aria-controls="playground-items"
					@click="expanded = !expanded"
				>
					Playground
				</button>
			</h3>
			<p class="subtitle">{{ playgroundIntro }}</p>
			<!-- Names what is inside while closed; once open, the entries do that -->
			<ul v-show="!expanded" class="peek">
				<li v-for="item in playground" :key="item.id">
					<div>{{ item.title }}</div>
					<div class="period">{{ item.period }}</div>
				</li>
			</ul>
		</div>

		<div
			id="playground-items"
			class="disclosure"
			:class="{ 'is-open': expanded }"
			role="region"
			aria-label="Playground projects"
		>
			<div class="disclosure-clip" :inert="!expanded">
				<ul class="items">
					<li v-for="item in playground" :key="item.id" class="item">
						<a :href="item.href" target="_blank" rel="noopener" class="item-title">
							{{ item.title }}<svg class="external" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
								<path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7.5 8.5" />
							</svg>
							<span class="visually-hidden">(opens in a new tab)</span>
						</a>
						<div class="period">{{ item.period }}</div>
						<p>{{ item.description }}</p>
						<ul class="tags" aria-label="Topics">
							<li v-for="tag in item.tags" :key="tag" class="tag">{{ tag }}</li>
						</ul>
					</li>
				</ul>
			</div>
		</div>
	</article>
</template>

<style scoped>
.playground {
	position: relative;
	margin-top: 1.25rem;
	border: 1px dashed var(--line-strong);
	border-radius: var(--radius-lg);
	transition: border-color var(--base) var(--ease);
}

.playground:hover,
.playground--open {
	border-color: var(--muted);
}

@supports selector(:has(*)) {
	.playground:has(.title:focus-visible) {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
	}

	.title:focus-visible {
		outline: none;
	}
}

.playground-head {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 0.4rem;
	width: 100%;
	padding: 1.25rem 1.5rem;
	text-align: left;
	cursor: pointer;
}

.meta {
	display: flex;
	align-items: center;
	gap: 0.5rem;
	width: 100%;
	font-family: var(--font-heading);
	font-size: 0.75rem;
	font-weight: 500;
	text-transform: uppercase;
	letter-spacing: 0.11em;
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
	margin-top: -0.2rem;
	border-right: 1px solid var(--muted);
	border-bottom: 1px solid var(--muted);
	transform: rotate(45deg);
	transition:
		transform var(--base) var(--ease),
		border-color var(--fast) var(--ease);
}

.playground--open .chevron {
	transform: rotate(-135deg) translate(-0.15rem, -0.15rem);
}

.playground:hover .chevron {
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
	font-size: 1.1rem;
	font-weight: 500;
	line-height: 1.3;
	letter-spacing: -0.012em;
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

.playground:hover .title {
	color: var(--accent);
}

.subtitle {
	font-size: 0.925rem;
	line-height: 1.5;
	color: var(--muted);
}

.peek {
	list-style: none;
	font-family: var(--font-heading);
	font-size: 0.925rem;
	font-weight: 500;
	line-height: 1.5;
	color: var(--text);
}

.external {
	width: 0.8em;
	height: 0.8em;
	margin-left: 0.35em;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.5;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.period {
	font-family: var(--font-heading);
	font-size: 0.8125rem;
	font-weight: 500;
	color: var(--faint);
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

.disclosure:not(.is-open) .disclosure-clip {
	visibility: hidden;
	transition: visibility 0s linear var(--base);
}

.disclosure.is-open .disclosure-clip {
	visibility: visible;
	transition: visibility 0s;
}

.items {
	list-style: none;
	padding: 0 1.5rem 1.5rem;
}

.item {
	padding-top: 1.1rem;
	border-top: 1px solid var(--line);
}

.item + .item {
	margin-top: 1.1rem;
}

.item-title {
	font-family: var(--font-heading);
	font-weight: 500;
}

.item p {
	max-width: 70ch;
	margin: 0.35rem 0 0.6rem;
	font-size: 0.925rem;
	line-height: 1.7;
}

.tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.3rem;
	list-style: none;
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

@media (max-width: 40rem) {
	.playground-head {
		padding: 1.25rem;
	}

	.items {
		padding: 0 1.25rem 1.25rem;
	}
}

/* ── Print ─────────────────────────────────────────────────────── */

@media print {
	.playground {
		break-inside: avoid;
	}

	.disclosure {
		grid-template-rows: 1fr !important;
	}

	.disclosure-clip {
		visibility: visible !important;
		overflow: visible !important;
	}

	.chevron,
	.peek,
	.external,
	.item-title .visually-hidden {
		display: none;
	}

	.item-title::after {
		content: " (" attr(href) ")";
		font-weight: 400;
		font-size: 0.85em;
		color: var(--faint);
		word-break: break-all;
	}
}
</style>
