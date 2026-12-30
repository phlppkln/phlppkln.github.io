<script setup lang="ts">
import SectionMark from "./SectionMark.vue";
import { onBeforeUnmount, onMounted, ref } from "vue";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard.vue";
import PlaygroundCard from "./PlaygroundCard.vue";

const openIds = ref<string[]>([]);

function toggle(id: string) {
	openIds.value = openIds.value.includes(id)
		? openIds.value.filter((openId) => openId !== id)
		: [...openIds.value, id];
}

/** A link to a project, e.g. /#osa, opens its card as well as scrolling to it. */
function openFromHash() {
	const id = window.location.hash.slice(1);
	if (projects.some((project) => project.id === id) && !openIds.value.includes(id)) {
		openIds.value = [...openIds.value, id];
	}
}

onMounted(() => {
	openFromHash();
	window.addEventListener("hashchange", openFromHash);
});
onBeforeUnmount(() => window.removeEventListener("hashchange", openFromHash));
</script>

<template>
	<section id="projects" aria-labelledby="projects-heading" class="section">
		<h2 id="projects-heading"><SectionMark variant="stack" />Projects</h2>
		<div class="cards">
			<ProjectCard
				v-for="(project, index) in projects"
				:key="project.id"
				v-reveal="index * 70"
				:project="project"
				:expanded="openIds.includes(project.id)"
				@toggle="toggle(project.id)"
			/>
		</div>
		<PlaygroundCard v-reveal="projects.length * 70" />
	</section>
</template>

<style scoped>
.cards {
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
}
</style>
