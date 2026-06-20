import { n as projects } from "./projects-BOcM1eHx.js";
import { t as useReveal } from "./use-reveal-C9Jvb0p_.js";
import { t as ProjectCard } from "./project-card-C_VqyXRq.js";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowUpRight } from "lucide-react";
//#region src/routes/work.index.tsx?tsr-split=component
var filters = [
	"All",
	"Fintech",
	"Mobile",
	"E-Commerce",
	"SaaS"
];
function WorkIndex() {
	useReveal();
	const [active, setActive] = useState("All");
	const filtered = useMemo(() => active === "All" ? projects : projects.filter((p) => p.tags.includes(active)), [active]);
	return /* @__PURE__ */ jsxs("section", {
		className: "mx-auto max-w-6xl px-6 pt-32 pb-24 sm:pt-36",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "animate-fade-up max-w-3xl",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
						children: "Case studies"
					}),
					/* @__PURE__ */ jsxs("h1", {
						className: "font-display text-5xl font-bold tracking-tight sm:text-6xl",
						children: ["Selected work, ", /* @__PURE__ */ jsx("span", {
							className: "text-gradient",
							children: "shipped end to end."
						})]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-5 max-w-xl text-muted-foreground",
						children: "A small, curated set of products I've designed, engineered, and deployed — across fintech, marketplaces, mobile, and SaaS."
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-10 flex flex-wrap gap-2",
				children: filters.map((f) => /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setActive(f),
					className: `rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${active === f ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"}`,
					children: f
				}, f))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-10 grid gap-4",
				children: [filtered.map((p) => /* @__PURE__ */ jsx(ProjectCard, { project: p }, p.slug)), filtered.length === 0 && /* @__PURE__ */ jsx("p", {
					className: "rounded-2xl border border-border bg-card/40 p-10 text-center text-sm text-muted-foreground",
					children: "No projects in this category yet."
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "reveal mt-20 flex items-center justify-between rounded-3xl border border-border bg-card/40 p-8 sm:p-10",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "font-display text-2xl font-semibold sm:text-3xl",
					children: "Have something in mind?"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Let's scope it together."
				})] }), /* @__PURE__ */ jsxs(Link, {
					to: "/contact",
					className: "inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03]",
					children: ["Start a project ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4" })]
				})]
			})
		]
	});
}
//#endregion
export { WorkIndex as component };
