import { t as getProject } from "./projects-XJliveAf.js";
import { createFileRoute, lazyRouteComponent, notFound } from "@tanstack/react-router";
//#region src/routes/work.$slug.tsx
var $$splitNotFoundComponentImporter = () => import("./work._slug-BFjD6RBB.js");
var $$splitComponentImporter = () => import("./work._slug-DluYSfgj.js");
var Route = createFileRoute("/work/$slug")({
	loader: ({ params }) => {
		const project = getProject(params.slug);
		if (!project) throw notFound();
		return { project };
	},
	head: ({ loaderData }) => ({ meta: loaderData ? [
		{ title: `${loaderData.project.title} — Sohaib Ahmad` },
		{
			name: "description",
			content: loaderData.project.tagline
		},
		{
			property: "og:title",
			content: `${loaderData.project.title} — Case study`
		},
		{
			property: "og:description",
			content: loaderData.project.tagline
		}
	] : [{ title: "Project — Sohaib Ahmad" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
//#endregion
export { Route as t };
