import { n as projects } from "./projects-XJliveAf.js";
import { t as Route } from "./work._slug-BBFMYwmM.js";
import { t as useReveal } from "./use-reveal-C9Jvb0p_.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";
//#region src/routes/work.$slug.tsx?tsr-split=component
function ProjectDetail() {
	useReveal();
	const { project } = Route.useLoaderData();
	const next = projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length];
	return /* @__PURE__ */ jsxs("article", {
		className: "mx-auto max-w-5xl px-6 pt-32 pb-24 sm:pt-36",
		children: [
			/* @__PURE__ */ jsxs(Link, {
				to: "/work",
				className: "group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary",
				children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" }), "All work"]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "animate-fade-up mt-8",
				children: /* @__PURE__ */ jsx("div", {
					className: "relative overflow-hidden rounded-3xl border border-border bg-card/60",
					children: /* @__PURE__ */ jsx("div", {
						className: `aspect-[16/9] w-full ${project.cover ? "" : `bg-gradient-to-br ${project.accent ?? "from-primary/40 to-[oklch(0.5_0.2_290)]"}`}`,
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex h-full flex-col",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2 border-b border-white/10 bg-black/30 px-4 py-3 backdrop-blur-sm",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex gap-1.5",
									children: [
										/* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-white/40" }),
										/* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-white/40" }),
										/* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-white/40" })
									]
								}), /* @__PURE__ */ jsxs("p", {
									className: "mx-auto font-mono text-[11px] text-white/70",
									children: [project.slug, ".app"]
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "relative flex flex-1 items-center justify-center overflow-hidden",
								children: project.cover ? /* @__PURE__ */ jsx("img", {
									src: project.cover,
									alt: `${project.title} cover`,
									className: "h-full w-full object-cover",
									loading: "eager"
								}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_60%)]" }), /* @__PURE__ */ jsx("p", {
									className: "relative font-display text-4xl font-bold text-white/90 drop-shadow-lg sm:text-6xl",
									children: project.title
								})] })
							})]
						})
					})
				})
			}),
			/* @__PURE__ */ jsxs("header", {
				className: "animate-fade-up mt-10",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground",
						children: [
							/* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsx(Tag, { className: "h-3 w-3 text-primary" }), project.category]
							}),
							/* @__PURE__ */ jsx("span", { className: "h-1 w-1 rounded-full bg-border" }),
							/* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsx(Calendar, { className: "h-3 w-3" }), project.year]
							}),
							project.duration && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { className: "h-1 w-1 rounded-full bg-border" }), /* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ jsx(Clock, { className: "h-3 w-3" }), project.duration]
							})] })
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl",
						children: project.title
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-2xl text-xl text-muted-foreground",
						children: project.tagline
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground",
						children: project.description
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "reveal mt-16 grid gap-6 md:grid-cols-2",
				children: [/* @__PURE__ */ jsx(Block, {
					label: "Challenge",
					body: project.challenge
				}), /* @__PURE__ */ jsx(Block, {
					label: "Solution",
					body: project.solution
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "reveal mt-12",
				children: [/* @__PURE__ */ jsx("p", {
					className: "mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
					children: "Scope"
				}), /* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-2",
					children: project.scope.map((s) => /* @__PURE__ */ jsx("span", {
						className: "rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-sm text-foreground",
						children: s
					}, s))
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "reveal mt-12",
				children: [/* @__PURE__ */ jsx("p", {
					className: "mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
					children: "Tech stack"
				}), /* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-2",
					children: project.stack.map((t) => /* @__PURE__ */ jsx("span", {
						className: "rounded-md border border-primary/30 bg-primary/5 px-3 py-1 font-mono text-xs text-foreground",
						children: t
					}, t))
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "reveal mt-16 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card/40 to-background p-10 text-center sm:p-14",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-3xl font-bold tracking-tight sm:text-4xl",
						children: "Discuss a similar project"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mx-auto mt-3 max-w-md text-sm text-muted-foreground",
						children: "Send through the rough scope, timeline, and where you are now — I'll come back with a plan."
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: "/contact",
						className: "group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_oklch(0.82_0.16_210_/_0.5)]",
						children: ["Get in touch", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })]
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "reveal mt-16 border-t border-border/60 pt-8",
				children: /* @__PURE__ */ jsxs(Link, {
					to: "/work/$slug",
					params: { slug: next.slug },
					className: "group flex items-center justify-between gap-6 rounded-2xl p-4 transition-colors hover:bg-card/40",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
						className: "font-mono text-[11px] uppercase tracking-widest text-muted-foreground",
						children: ["Next case study — ", next.number]
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 font-display text-2xl font-semibold",
						children: next.title
					})] }), /* @__PURE__ */ jsx("span", {
						className: "grid h-11 w-11 place-items-center rounded-full border border-border bg-secondary/60 transition-all group-hover:border-primary/60 group-hover:bg-primary group-hover:text-primary-foreground",
						children: /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
					})]
				})
			})
		]
	});
}
function Block({ label, body }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-2xl border border-border bg-card/40 p-7",
		children: [/* @__PURE__ */ jsx("p", {
			className: "font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			className: "mt-3 leading-relaxed text-muted-foreground",
			children: body
		})]
	});
}
//#endregion
export { ProjectDetail as component };
