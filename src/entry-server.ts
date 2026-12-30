import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import App from "./App.vue";
import { reveal } from "./directives/reveal";

export { contentProblems, jsonLd, llmsTxt } from "./machine-readable";

export async function render(): Promise<string> {
	const app = createSSRApp(App).directive("reveal", reveal);
	return renderToString(app);
}
