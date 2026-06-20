import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowUpRight } from "lucide-react";
//#region src/components/site/project-card.tsx
function ProjectCard({ project }) {
	return /* @__PURE__ */ jsxs(Link, {
		to: "/work/$slug",
		params: { slug: project.slug },
		className: "group reveal relative block overflow-hidden rounded-2xl border border-border bg-card/40 p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-card hover:shadow-[0_20px_60px_-20px_oklch(0.82_0.16_210/_0.35)] sm:p-8",
		children: [/* @__PURE__ */ jsx("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary/15 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex items-start justify-between gap-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-start gap-5",
				children: [/* @__PURE__ */ jsx("span", {
					className: "font-mono text-xs text-primary",
					children: project.number
				}), /* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsxs("p", {
						className: "font-mono text-[11px] uppercase tracking-widest text-muted-foreground",
						children: [
							project.category,
							" — ",
							project.year
						]
					}),
					/* @__PURE__ */ jsx("h3", {
						className: "mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl",
						children: project.title
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-2 max-w-xl text-sm text-muted-foreground sm:text-base",
						children: project.tagline
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-4 flex flex-wrap gap-1.5",
						children: project.stack.slice(0, 4).map((s) => /* @__PURE__ */ jsx("span", {
							className: "rounded-md border border-border bg-secondary/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground",
							children: s
						}, s))
					})
				] })]
			}), /* @__PURE__ */ jsx("span", {
				className: "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-all duration-300 group-hover:border-primary/60 group-hover:bg-primary group-hover:text-primary-foreground group-hover:rotate-0",
				children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 -translate-x-px -translate-y-px transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })
			})]
		})]
	});
}
//#endregion
export { ProjectCard as t };
