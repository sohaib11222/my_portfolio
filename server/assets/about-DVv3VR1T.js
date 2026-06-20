import { t as useReveal } from "./use-reveal-C9Jvb0p_.js";
import { t as my_port_default } from "./my_port-Dt8yK_pz.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
//#region src/routes/about.tsx?tsr-split=component
var experience = [{
	role: "Full Stack Developer",
	company: "Freelance · Remote",
	period: "2022 — Present",
	points: [
		"WordPress themes/plugins & WooCommerce stores",
		"Laravel REST APIs & admin panels (auth, roles, queues, notifications)",
		"Payment gateway & third-party API integrations",
		"React / React Native features",
		"CI/CD with GitHub Actions, server provisioning, SSL/DNS, monitoring",
		"Performance tuning — profiling, indexing, caching, CDN"
	]
}, {
	role: "WordPress Developer",
	company: "Freelance · Part-time",
	period: "2020 — 2022",
	points: [
		"Figma/PSD to responsive themes with Bootstrap & Tailwind",
		"WooCommerce customization — checkout, products, shipping, coupons",
		"On-page SEO, schema, and Core Web Vitals improvements"
	]
}];
var skills = [
	{
		title: "Web",
		items: [
			"HTML5",
			"CSS3",
			"JavaScript (ES6+)",
			"TypeScript"
		]
	},
	{
		title: "Backend",
		items: [
			"PHP 8+",
			"Laravel 10/11",
			"REST APIs",
			"Sanctum/Passport",
			"Queues/Jobs"
		]
	},
	{
		title: "Frontend",
		items: [
			"React",
			"Next.js",
			"jQuery",
			"Bootstrap",
			"Tailwind CSS"
		]
	},
	{
		title: "Mobile",
		items: ["React Native", "Android"]
	},
	{
		title: "Databases",
		items: ["MySQL / MariaDB", "SQLite"]
	},
	{
		title: "CMS / E-Com",
		items: ["WordPress", "WooCommerce"]
	},
	{
		title: "DevOps",
		items: [
			"Git / GitHub Actions",
			"Docker",
			"NGINX / Apache",
			"VPS (DO/AWS)",
			"SSL",
			"Cloudflare"
		]
	},
	{
		title: "Other",
		items: [
			"SEO",
			"Analytics",
			"Performance profiling",
			"Error monitoring"
		]
	}
];
var education = [{
	school: "Government College University, Faisalabad",
	degree: "BS, Computer Science",
	period: "2022 — 2026 (Expected)"
}, {
	school: "Punjab Group of Colleges",
	degree: "Intermediate",
	period: "2020 — 2022"
}];
var interests = [
	"Literature",
	"Environmental Conservation",
	"Art",
	"Travel"
];
function AboutPage() {
	useReveal();
	return /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-5xl px-6 pt-32 pb-24 sm:pt-36",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "animate-fade-up grid items-start gap-10 lg:grid-cols-[1fr_auto]",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
						children: "About"
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "font-display text-5xl font-bold tracking-tight sm:text-6xl",
						children: "Sohaib Ahmad."
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground",
						children: [
							"Based in ",
							/* @__PURE__ */ jsx("span", {
								className: "text-foreground",
								children: "Faisalabad, Pakistan"
							}),
							". Full Stack Developer with 3+ years of experience across WordPress, Laravel/PHP, and React/React Native — building custom WP themes/plugins, WooCommerce stores, REST APIs, dashboards, and mobile apps, plus the DevOps (CI/CD, NGINX/Apache, Docker, VPS) to ship and maintain them."
						]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground/90",
						children: "Currently completing a BS in Computer Science at Government College University, Faisalabad (expected 2026) while freelancing full-time."
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: "/contact",
						className: "mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03]",
						children: ["Get in touch ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4" })]
					})
				] }), /* @__PURE__ */ jsxs("div", {
					className: "relative shrink-0",
					children: [/* @__PURE__ */ jsx("div", { className: "absolute -inset-3 -z-10 rounded-3xl bg-primary/20 blur-2xl" }), /* @__PURE__ */ jsx("img", {
						src: my_port_default,
						alt: "Sohaib Ahmad",
						className: "aspect-[4/5] w-56 rounded-2xl border border-primary/30 object-cover ring-1 ring-primary/20 sm:w-64"
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "reveal mt-24",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
						children: "Experience"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-3xl font-bold tracking-tight sm:text-4xl",
						children: "Timeline."
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-10 space-y-5",
						children: experience.map((job) => /* @__PURE__ */ jsxs("article", {
							className: "rounded-2xl border border-border bg-card/40 p-7 transition-all hover:border-primary/40 hover:bg-card sm:p-9",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-start justify-between gap-4",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ jsx("span", {
										className: "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20",
										children: /* @__PURE__ */ jsx(Briefcase, { className: "h-5 w-5" })
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
										className: "font-display text-xl font-semibold sm:text-2xl",
										children: job.role
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: job.company
									})] })]
								}), /* @__PURE__ */ jsx("span", {
									className: "rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-[11px] text-muted-foreground",
									children: job.period
								})]
							}), /* @__PURE__ */ jsx("ul", {
								className: "mt-6 grid gap-2.5 sm:grid-cols-2",
								children: job.points.map((p) => /* @__PURE__ */ jsxs("li", {
									className: "flex items-start gap-3 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ jsx("span", { className: "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" }), /* @__PURE__ */ jsx("span", { children: p })]
								}, p))
							})]
						}, job.role + job.period))
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "reveal mt-24",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
						children: "Skills"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-3xl font-bold tracking-tight sm:text-4xl",
						children: "Tools of the trade."
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-10 grid gap-5 sm:grid-cols-2",
						children: skills.map((g) => /* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl border border-border bg-card/40 p-6",
							children: [/* @__PURE__ */ jsx("p", {
								className: "font-display text-sm font-semibold",
								children: g.title
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-3 flex flex-wrap gap-1.5",
								children: g.items.map((it) => /* @__PURE__ */ jsx("span", {
									className: "rounded-md border border-border bg-secondary/60 px-2 py-1 font-mono text-[10px] text-muted-foreground",
									children: it
								}, it))
							})]
						}, g.title))
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "reveal mt-24",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
						children: "Education"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-3xl font-bold tracking-tight sm:text-4xl",
						children: "Studied at."
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-10 grid gap-5 sm:grid-cols-2",
						children: education.map((e) => /* @__PURE__ */ jsxs("div", {
							className: "flex items-start gap-4 rounded-2xl border border-border bg-card/40 p-7",
							children: [/* @__PURE__ */ jsx("span", {
								className: "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20",
								children: /* @__PURE__ */ jsx(GraduationCap, { className: "h-5 w-5" })
							}), /* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h3", {
									className: "font-display text-lg font-semibold",
									children: e.school
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: e.degree
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 font-mono text-[10px] uppercase tracking-wider text-primary/80",
									children: e.period
								})
							] })]
						}, e.school))
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "reveal mt-20",
				children: [/* @__PURE__ */ jsx("p", {
					className: "mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground",
					children: "Interests"
				}), /* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-2",
					children: interests.map((t) => /* @__PURE__ */ jsx("span", {
						className: "rounded-full border border-border bg-secondary/40 px-3 py-1 text-sm text-muted-foreground",
						children: t
					}, t))
				})]
			})
		]
	});
}
//#endregion
export { AboutPage as component };
