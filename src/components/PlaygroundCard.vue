<script setup lang="ts">
import { playground, playgroundIntro } from "../data/playground";
</script>

<template>
	<!--
		A quieter surface than ProjectCard, since these are unfinished side
		projects and not case studies. Always open: the entries are short
		enough that hiding them only hid what is inside.
	-->
	<article id="playground" class="playground">
		<div class="playground-head">
			<div class="meta">
				<span>Work in progress</span>
				<span class="meta-sep" aria-hidden="true"> · </span>
				<span>{{ playground.length }} {{ playground.length === 1 ? "project" : "projects" }}</span>
			</div>
			<h3 class="title">Playground</h3>
			<p class="subtitle">{{ playgroundIntro }}</p>
		</div>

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
	</article>
</template>

<style scoped>
.playground {
	margin-top: 1.25rem;
	border: 1px dashed var(--line-strong);
	border-radius: var(--radius-lg);
}

.playground-head {
	display: flex;
	flex-direction: column;
	gap: 0.4rem;
	padding: 1.25rem 1.5rem;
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

.title {
	font-size: 1.1rem;
	font-weight: 500;
	line-height: 1.3;
	letter-spacing: -0.012em;
}

.subtitle {
	font-size: 0.925rem;
	line-height: 1.5;
	color: var(--muted);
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
