import { t as Sohaib_Ahmad___CV_default } from "./Sohaib Ahmad - CV-CeJvAUq7.js";
import { n as projects } from "./projects-BOcM1eHx.js";
import { t as useReveal } from "./use-reveal-C9Jvb0p_.js";
import { t as my_port_default } from "./my_port-C8GWUcFP.js";
import { t as ProjectCard } from "./project-card-C_VqyXRq.js";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, ArrowUpRight, CheckCircle2, Cloud, Cpu, Smartphone, Sparkles } from "lucide-react";
//#region src/components/site/system-diagram.tsx
/**
* Animated full-stack pipeline diagram: Client → API → Deploy.
* Pure CSS / SVG animations, no JS state.
*/
function SystemDiagram() {
	return /* @__PURE__ */ jsxs("div", {
		className: "relative w-full",
		children: [/* @__PURE__ */ jsx("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute -inset-8 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-[oklch(0.6_0.22_300_/_0.18)] blur-2xl"
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative overflow-hidden rounded-2xl border border-border bg-card/60 p-5 shadow-[0_30px_80px_-30px_oklch(0_0_0/0.6)] backdrop-blur sm:p-7",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-5 flex items-center justify-between",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex gap-1.5",
							children: [
								/* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-[oklch(0.65_0.22_25)]" }),
								/* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-[oklch(0.78_0.18_70)]" }),
								/* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.18_150)]" })
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground",
							children: "~/pipeline · live"
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "relative flex h-1.5 w-1.5",
								children: [/* @__PURE__ */ jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" }), /* @__PURE__ */ jsx("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" })]
							}), "online"]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-3 gap-2 sm:gap-3",
					children: [
						/* @__PURE__ */ jsx(Node, {
							icon: Smartphone,
							label: "Client",
							sub: "Web · Mobile",
							delay: "0s"
						}),
						/* @__PURE__ */ jsx(Node, {
							icon: Cpu,
							label: "API",
							sub: "Laravel · Node",
							delay: "0.6s"
						}),
						/* @__PURE__ */ jsx(Node, {
							icon: Cloud,
							label: "Deploy",
							sub: "VPS · CI/CD",
							delay: "1.2s"
						})
					]
				}),
				/* @__PURE__ */ jsxs("svg", {
					viewBox: "0 0 300 12",
					className: "my-3 h-3 w-full",
					"aria-hidden": true,
					children: [
						/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", {
							id: "lineGrad",
							x1: "0",
							x2: "1",
							children: [
								/* @__PURE__ */ jsx("stop", {
									offset: "0%",
									stopColor: "oklch(0.82 0.16 210)",
									stopOpacity: "0"
								}),
								/* @__PURE__ */ jsx("stop", {
									offset: "50%",
									stopColor: "oklch(0.82 0.16 210)",
									stopOpacity: "1"
								}),
								/* @__PURE__ */ jsx("stop", {
									offset: "100%",
									stopColor: "oklch(0.82 0.16 210)",
									stopOpacity: "0"
								})
							]
						}) }),
						/* @__PURE__ */ jsx("line", {
							x1: "0",
							y1: "6",
							x2: "300",
							y2: "6",
							stroke: "oklch(0.27 0.02 270)",
							strokeWidth: "1",
							strokeDasharray: "3 4"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: "-60",
							y: "4",
							width: "60",
							height: "4",
							fill: "url(#lineGrad)",
							rx: "2",
							children: /* @__PURE__ */ jsx("animate", {
								attributeName: "x",
								from: "-60",
								to: "300",
								dur: "2.6s",
								repeatCount: "indefinite"
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-2 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ jsx(StatusChip, {
							dotClass: "bg-[oklch(0.78_0.2_150)]",
							label: "build passed",
							meta: "2m 14s",
							blink: true
						}),
						/* @__PURE__ */ jsx(StatusChip, {
							dotClass: "bg-primary",
							label: "deploy us-east",
							meta: "live",
							blink: true
						}),
						/* @__PURE__ */ jsx(StatusChip, {
							dotClass: "bg-[oklch(0.78_0.18_70)]",
							label: "tests",
							meta: "142 / 142"
						}),
						/* @__PURE__ */ jsx(StatusChip, {
							dotClass: "bg-[oklch(0.78_0.2_150)]",
							label: "uptime · 30d",
							meta: "99.98%"
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-4 rounded-lg border border-border/70 bg-background/60 p-3 font-mono text-[11px] text-muted-foreground",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ jsx(CheckCircle2, { className: "h-3.5 w-3.5 text-[oklch(0.78_0.2_150)]" }),
							/* @__PURE__ */ jsx("span", {
								className: "text-foreground",
								children: "$ deploy"
							}),
							/* @__PURE__ */ jsx("span", { children: "→" }),
							/* @__PURE__ */ jsx("span", { children: "main@a7f3c2b" }),
							/* @__PURE__ */ jsx("span", {
								className: "ml-auto text-primary",
								children: "OK"
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "mt-1 truncate",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-primary",
							children: "›"
						}), " nginx reloaded · workers up · queue drained"]
					})]
				})
			]
		})]
	});
}
function Node({ icon: Icon, label, sub, delay }) {
	return /* @__PURE__ */ jsx("div", {
		className: "rounded-xl border border-border bg-background/70 p-3 transition-colors sm:p-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ jsx("span", {
				className: "grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20",
				style: {
					animation: `pulse-ring 2.4s ease-in-out infinite`,
					animationDelay: delay
				},
				children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" })
			}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
				className: "font-display text-sm font-semibold leading-tight",
				children: label
			}), /* @__PURE__ */ jsx("p", {
				className: "text-[10px] uppercase tracking-wider text-muted-foreground",
				children: sub
			})] })]
		})
	});
}
function StatusChip({ dotClass, label, meta, blink }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-background/50 px-3 py-2",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ jsxs("span", {
				className: `relative flex h-2 w-2`,
				children: [blink && /* @__PURE__ */ jsx("span", { className: `absolute inline-flex h-full w-full animate-ping rounded-full ${dotClass} opacity-75` }), /* @__PURE__ */ jsx("span", { className: `relative inline-flex h-2 w-2 rounded-full ${dotClass}` })]
			}), /* @__PURE__ */ jsx("span", {
				className: "font-mono text-[11px] text-foreground",
				children: label
			})]
		}), /* @__PURE__ */ jsx("span", {
			className: "font-mono text-[11px] text-muted-foreground",
			children: meta
		})]
	});
}
//#endregion
//#region src/components/site/counter.tsx
function Counter({ value, suffix = "", duration = 1400 }) {
	const ref = useRef(null);
	const [n, setN] = useState(0);
	const started = useRef(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver((entries) => {
			entries.forEach((e) => {
				if (e.isIntersecting && !started.current) {
					started.current = true;
					const start = performance.now();
					const tick = (t) => {
						const p = Math.min(1, (t - start) / duration);
						const eased = 1 - Math.pow(1 - p, 3);
						setN(Math.round(eased * value));
						if (p < 1) requestAnimationFrame(tick);
					};
					requestAnimationFrame(tick);
					io.disconnect();
				}
			});
		}, { threshold: .4 });
		io.observe(el);
		return () => io.disconnect();
	}, [value, duration]);
	return /* @__PURE__ */ jsxs("span", {
		ref,
		className: "tabular-nums",
		children: [n, suffix]
	});
}
//#endregion
//#region src/routes/index.tsx?tsr-split=component
var audienceTags = [
	"Startups",
	"Agencies",
	"SaaS Teams",
	"E-Commerce",
	"Fintech"
];
function HomePage() {
	useReveal();
	const featured = projects.slice(0, 5);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("section", {
			className: "relative mx-auto max-w-6xl px-6 pt-32 pb-24 sm:pt-36",
			children: [
				/* @__PURE__ */ jsx("div", { className: "absolute right-0 top-1/3 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-[120px]" }),
				/* @__PURE__ */ jsx("div", { className: "absolute left-1/4 bottom-1/4 -z-10 h-64 w-64 rounded-full bg-[oklch(0.7_0.2_280_/_0.18)] blur-[120px]" }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "animate-fade-up",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 font-mono text-[11px] text-muted-foreground",
								children: [/* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary" }), "Full Stack · Laravel · React · React Native · DevOps"]
							}),
							/* @__PURE__ */ jsxs("h1", {
								className: "font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl",
								children: [
									"I build software products",
									/* @__PURE__ */ jsx("br", {}),
									/* @__PURE__ */ jsx("span", {
										className: "text-gradient",
										children: "that companies run on."
									})
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-7 max-w-xl text-lg text-muted-foreground",
								children: "Full-Stack Developer with 3+ years building scalable, high-performance web and mobile applications — from custom WordPress/WooCommerce builds to Laravel APIs, React/React Native apps, and the DevOps that ships them."
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-9 flex flex-wrap items-center gap-3",
								children: [
									/* @__PURE__ */ jsxs(Link, {
										to: "/contact",
										className: "group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_oklch(0.82_0.16_210_/_0.5)]",
										children: ["Start a project", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })]
									}),
									/* @__PURE__ */ jsxs(Link, {
										to: "/work",
										className: "inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:bg-secondary",
										children: ["View case studies ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4" })]
									}),
									/* @__PURE__ */ jsxs("a", {
										href: Sohaib_Ahmad___CV_default,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:bg-secondary",
										children: ["Download Resume ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4" })]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ jsx(Sparkles, { className: "h-3.5 w-3.5 text-primary" }), "Open to freelance & full-time opportunities"]
									}),
									/* @__PURE__ */ jsx("span", { className: "hidden h-1 w-1 rounded-full bg-border sm:inline-block" }),
									/* @__PURE__ */ jsx("div", {
										className: "flex flex-wrap gap-1.5",
										children: audienceTags.map((t) => /* @__PURE__ */ jsx("span", {
											className: "rounded-md border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[10px]",
											children: t
										}, t))
									})
								]
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "animate-fade-up flex flex-col gap-5 lg:pt-2",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "relative overflow-hidden rounded-3xl border border-border bg-card/60 p-5 backdrop-blur-sm",
							children: [/* @__PURE__ */ jsx("div", {
								className: "absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/20 blur-3xl",
								"aria-hidden": true
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-5",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "relative shrink-0",
									children: [/* @__PURE__ */ jsx("div", {
										className: "absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/50 to-[oklch(0.6_0.22_280_/_0.5)] blur-md",
										"aria-hidden": true
									}), /* @__PURE__ */ jsx("img", {
										src: my_port_default,
										alt: "Sohaib Ahmad",
										className: "relative h-28 w-28 rounded-2xl object-cover ring-2 ring-primary/40 sm:h-32 sm:w-32",
										loading: "eager"
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ jsx("p", {
											className: "font-display text-lg font-semibold leading-tight",
											children: "Sohaib Ahmad"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-0.5 text-xs text-muted-foreground",
											children: "Full Stack Developer · Faisalabad, PK"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-3 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary",
											children: [/* @__PURE__ */ jsxs("span", {
												className: "relative flex h-1.5 w-1.5",
												children: [/* @__PURE__ */ jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" }), /* @__PURE__ */ jsx("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" })]
											}), "Available for work"]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-3 grid grid-cols-2 gap-3 text-[11px] text-muted-foreground",
											children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
												className: "font-display text-base font-bold text-foreground",
												children: /* @__PURE__ */ jsx(Counter, {
													value: 3,
													suffix: "+"
												})
											}), "Years experience"] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
												className: "font-display text-base font-bold text-foreground",
												children: /* @__PURE__ */ jsx(Counter, {
													value: 5,
													suffix: "+"
												})
											}), "Shipped projects"] })]
										})
									]
								})]
							})]
						}), /* @__PURE__ */ jsx(SystemDiagram, {})]
					})]
				})
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx("div", { className: "h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" }), /* @__PURE__ */ jsx("div", {
				className: "absolute left-1/2 top-0 h-24 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl",
				"aria-hidden": true
			})]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "relative mx-auto max-w-6xl px-6 py-24",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "reveal mb-12 flex items-end justify-between gap-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
								children: "Selected work"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "font-display text-4xl font-bold tracking-tight sm:text-5xl",
								children: "Real products, end to end."
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-4 text-muted-foreground",
								children: "Case studies from fintech, e-commerce, SaaS, and mobile apps I've engineered end to end."
							})
						]
					}), /* @__PURE__ */ jsxs(Link, {
						to: "/work",
						className: "hidden shrink-0 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary sm:inline-flex",
						children: ["View all ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4" })]
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid gap-4",
					children: featured.map((p) => /* @__PURE__ */ jsx(ProjectCard, { project: p }, p.slug))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-8 sm:hidden",
					children: /* @__PURE__ */ jsxs(Link, {
						to: "/work",
						className: "inline-flex items-center gap-1.5 text-sm text-primary",
						children: ["View all case studies ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4" })]
					})
				})
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx("div", { className: "h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" }), /* @__PURE__ */ jsx("div", {
				className: "absolute left-1/4 top-0 h-20 w-40 -translate-y-1/2 rounded-full bg-[oklch(0.7_0.2_280_/_0.08)] blur-3xl",
				"aria-hidden": true
			})]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "relative mx-auto max-w-6xl px-6 py-24",
			children: /* @__PURE__ */ jsxs("div", {
				className: "reveal grid gap-10 rounded-3xl border border-border bg-card/40 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
						children: "What I do"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-3xl font-bold tracking-tight sm:text-4xl",
						children: "Full stack, mobile, and DevOps."
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-xl text-muted-foreground",
						children: "SaaS platforms, Laravel applications, React/React Native apps, and cloud infrastructure — designed, shipped, and maintained."
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: "/about",
						className: "mt-6 inline-flex items-center gap-1.5 text-sm text-primary",
						children: ["More about how I work ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4" })]
					})
				] }), /* @__PURE__ */ jsx("ul", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [
						"SaaS platforms & dashboards",
						"Laravel APIs & admin panels",
						"React / React Native apps",
						"WordPress & WooCommerce",
						"CI/CD & VPS deployments",
						"Performance & Core Web Vitals"
					].map((s) => /* @__PURE__ */ jsx("li", {
						className: "rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground",
						children: s
					}, s))
				})]
			})
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx("div", { className: "h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" }), /* @__PURE__ */ jsx("div", {
				className: "absolute right-1/4 top-0 h-20 w-40 -translate-y-1/2 rounded-full bg-primary/8 blur-3xl",
				"aria-hidden": true
			})]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "relative mx-auto max-w-6xl px-6 py-24",
			children: /* @__PURE__ */ jsxs("div", {
				className: "reveal grid gap-12 lg:grid-cols-[0.85fr_1.15fr]",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("p", {
						className: "font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
						children: "About"
					}),
					/* @__PURE__ */ jsxs("h2", {
						className: "mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl",
						children: [
							"Engineer first.",
							/* @__PURE__ */ jsx("br", {}),
							/* @__PURE__ */ jsx("span", {
								className: "text-gradient",
								children: "Operator at heart."
							})
						]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-5 text-muted-foreground",
						children: "I'm a full stack developer based in Faisalabad, Pakistan — building end-to-end web and mobile products and the DevOps that keeps them running. Currently completing my BS in Computer Science while freelancing full-time with founders and product teams."
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: "/about",
						className: "group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary",
						children: ["Read the full story", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })]
					})
				] }), /* @__PURE__ */ jsx("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						{
							k: "What I focus on",
							v: "Shipping software that survives production — clean APIs, predictable UIs, and infrastructure that doesn't wake you up at 3am."
						},
						{
							k: "How I work",
							v: "Scope tightly, ship in short loops, write the docs as I go. I treat the build like I'll own it for the next two years."
						},
						{
							k: "Stack of choice",
							v: "Laravel · Node · React · React Native · PostgreSQL · MySQL · Docker · CI/CD on VPS and managed cloud."
						},
						{
							k: "Recent chapters",
							v: "5 production builds across fintech, marketplaces, mobile, and SaaS — from MVP to ops handoff."
						}
					].map((card) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-primary/40 hover:bg-card",
						children: [/* @__PURE__ */ jsx("p", {
							className: "font-mono text-[10px] uppercase tracking-[0.2em] text-primary",
							children: card.k
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: card.v
						})]
					}, card.k))
				})]
			})
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ jsx("div", { className: "h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" }), /* @__PURE__ */ jsx("div", {
				className: "absolute left-1/2 top-0 h-24 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[oklch(0.7_0.2_280_/_0.08)] blur-3xl",
				"aria-hidden": true
			})]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "relative mx-auto max-w-6xl px-6 pb-24",
			children: /* @__PURE__ */ jsxs("div", {
				className: "reveal relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card/40 to-background p-10 text-center sm:p-16",
				children: [
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,oklch(0.82_0.16_210_/_0.25),transparent_60%)]" }),
					/* @__PURE__ */ jsx("p", {
						className: "font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
						children: "Ready to talk?"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl",
						children: "Let's build something great together."
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mx-auto mt-4 max-w-md text-sm text-muted-foreground",
						children: "Limited availability for new projects this quarter."
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: "/contact",
						className: "group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_oklch(0.82_0.16_210_/_0.5)]",
						children: ["Get in touch", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })]
					})
				]
			})
		})
	] });
}
//#endregion
export { HomePage as component };
