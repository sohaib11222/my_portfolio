import { t as Sohaib_Ahmad___CV_default } from "./Sohaib Ahmad - CV-CeJvAUq7.js";
import { t as Route$5 } from "./work._slug-bSW9J22n.js";
import { useEffect, useState } from "react";
import { HeadContent, Link, Outlet, Scripts, createFileRoute, createRootRouteWithContext, createRouter, lazyRouteComponent, useRouter, useRouterState } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { Toaster } from "sonner";
//#region src/styles.css?url
var styles_default = "/my_portfolio/assets/styles-BsYxds2z.css";
//#endregion
//#region src/lib/lovable-error-reporting.ts
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
//#endregion
//#region src/components/site/site-nav.tsx
var links = [
	{
		to: "/work",
		label: "Work"
	},
	{
		to: "/about",
		label: "About"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function SiteNav() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 12);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	useEffect(() => {
		setOpen(false);
	}, [pathname]);
	return /* @__PURE__ */ jsxs("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "glass border-b border-border/60" : "border-b border-transparent"}`,
		children: [/* @__PURE__ */ jsxs("nav", {
			className: `mx-auto flex max-w-6xl items-center justify-between px-6 transition-all duration-300 ${scrolled ? "py-3" : "py-4"}`,
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: "/",
					className: "group flex items-center gap-2.5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "grid h-9 w-9 place-items-center rounded-lg bg-primary/15 font-display text-sm font-bold text-primary ring-1 ring-primary/30 transition-all group-hover:bg-primary/25",
						children: "SA"
					}), /* @__PURE__ */ jsx("span", {
						className: "hidden font-display text-sm font-medium tracking-tight sm:inline",
						children: "Sohaib Ahmad"
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "hidden items-center gap-8 md:flex",
					children: links.map((l) => /* @__PURE__ */ jsxs(Link, {
						to: l.to,
						activeOptions: { exact: false },
						activeProps: { className: "text-foreground" },
						inactiveProps: { className: "text-muted-foreground" },
						className: "group relative text-sm transition-colors hover:text-foreground",
						children: [l.label, /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full group-data-[status=active]:w-full" })]
					}, l.to))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ jsxs(Link, {
							to: "/contact",
							className: "hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[0_0_30px_oklch(0.82_0.16_210_/_0.45)] sm:inline-flex",
							children: ["Get in touch ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-3.5 w-3.5" })]
						}),
						/* @__PURE__ */ jsxs("a", {
							href: Sohaib_Ahmad___CV_default,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "hidden items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-secondary sm:inline-flex",
							children: ["Resume ", /* @__PURE__ */ jsx(Download, { className: "h-3.5 w-3.5" })]
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setOpen((v) => !v),
							"aria-label": "Toggle menu",
							className: "grid h-10 w-10 place-items-center rounded-lg border border-border bg-secondary/50 text-foreground transition-colors hover:border-primary/40 md:hidden",
							children: open ? /* @__PURE__ */ jsx(X, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Menu, { className: "h-4 w-4" })
						})
					]
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: `md:hidden overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur transition-all duration-300 ${open ? "max-h-80" : "max-h-0"}`,
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4",
				children: [
					links.map((l) => /* @__PURE__ */ jsx(Link, {
						to: l.to,
						className: "rounded-lg px-3 py-3 text-sm text-foreground transition-colors hover:bg-secondary/60",
						children: l.label
					}, l.to)),
					/* @__PURE__ */ jsxs(Link, {
						to: "/contact",
						className: "mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground",
						children: ["Get in touch ", /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-3.5 w-3.5" })]
					}),
					/* @__PURE__ */ jsxs("a", {
						href: Sohaib_Ahmad___CV_default,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-3 text-sm font-medium text-foreground",
						children: ["Resume ", /* @__PURE__ */ jsx(Download, { className: "h-3.5 w-3.5" })]
					})
				]
			})
		})]
	});
}
//#endregion
//#region src/components/site/site-footer.tsx
function SiteFooter() {
	return /* @__PURE__ */ jsx("footer", {
		className: "border-t border-border/60 bg-background",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-6 py-14",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "grid gap-10 md:grid-cols-3",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs(Link, {
						to: "/",
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ jsx("span", {
							className: "grid h-9 w-9 place-items-center rounded-lg bg-primary/15 font-display text-sm font-bold text-primary ring-1 ring-primary/30",
							children: "SA"
						}), /* @__PURE__ */ jsx("span", {
							className: "font-display text-sm font-medium tracking-tight",
							children: "Sohaib Ahmad"
						})]
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-sm text-sm text-muted-foreground",
						children: "Full Stack Developer building scalable web & mobile products from Faisalabad, Pakistan."
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground",
						children: "Navigate"
					}), /* @__PURE__ */ jsx("ul", {
						className: "space-y-2 text-sm",
						children: [
							{
								to: "/",
								label: "Home"
							},
							{
								to: "/work",
								label: "Work"
							},
							{
								to: "/about",
								label: "About"
							},
							{
								to: "/contact",
								label: "Contact"
							}
						].map((l) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
							to: l.to,
							className: "text-muted-foreground transition-colors hover:text-foreground",
							children: l.label
						}) }, l.to))
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("p", {
							className: "mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground",
							children: "Elsewhere"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex gap-3",
							children: [
								/* @__PURE__ */ jsx(SocialIcon, {
									href: "https://github.com/sohaib11222",
									label: "GitHub",
									icon: Github
								}),
								/* @__PURE__ */ jsx(SocialIcon, {
									href: "https://www.linkedin.com/in/sohaib-ahmad-75517439a/",
									label: "LinkedIn",
									icon: Linkedin
								}),
								/* @__PURE__ */ jsx(SocialIcon, {
									href: "mailto:sohaibahmad377@gmail.com",
									label: "Email",
									icon: Mail
								})
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-sm text-muted-foreground",
							children: "sohaibahmad377@gmail.com"
						})
					] })
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ jsxs("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Sohaib Ahmad. All rights reserved."
				] }), /* @__PURE__ */ jsx("p", {
					className: "font-mono",
					children: "Built with care · Faisalabad, PK"
				})]
			})]
		})
	});
}
function SocialIcon({ href, label, icon: Icon }) {
	return /* @__PURE__ */ jsx("a", {
		href,
		"aria-label": label,
		className: "grid h-10 w-10 place-items-center rounded-lg border border-border bg-card/40 text-muted-foreground transition-all hover:scale-105 hover:border-primary/50 hover:text-primary",
		children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" })
	});
}
//#endregion
//#region src/components/ui/sonner.tsx
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ jsx(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
//#endregion
//#region src/routes/__root.tsx
function NotFoundComponent() {
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-6",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	useEffect(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ jsx("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$4 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Sohaib Ahmad — Full Stack Developer" },
			{
				name: "description",
				content: "Full Stack Developer building fast, secure, and scalable web & mobile products with Laravel, React, and WordPress."
			},
			{
				name: "author",
				content: "Sohaib Ahmad"
			},
			{
				property: "og:title",
				content: "Sohaib Ahmad — Full Stack Developer"
			},
			{
				property: "og:description",
				content: "Building fast, secure, and scalable web & mobile products."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [children, /* @__PURE__ */ jsx(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$4.useRouteContext();
	const pathname = useRouter().state.location.pathname;
	return /* @__PURE__ */ jsx(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ jsxs("div", {
			className: "relative min-h-screen overflow-x-hidden bg-background text-foreground",
			children: [
				/* @__PURE__ */ jsx("div", {
					"aria-hidden": true,
					className: "pointer-events-none fixed inset-0 -z-10",
					style: { background: "var(--gradient-hero)" }
				}),
				/* @__PURE__ */ jsx("div", {
					"aria-hidden": true,
					className: "pointer-events-none fixed inset-0 -z-10 opacity-[0.04]",
					style: {
						backgroundImage: "linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)",
						backgroundSize: "64px 64px"
					}
				}),
				/* @__PURE__ */ jsx(SiteNav, {}),
				/* @__PURE__ */ jsx("main", {
					className: "page-fade",
					children: /* @__PURE__ */ jsx(Outlet, {})
				}, pathname),
				/* @__PURE__ */ jsx(SiteFooter, {}),
				/* @__PURE__ */ jsx(Toaster$1, {
					theme: "dark",
					position: "bottom-right"
				})
			]
		})
	});
}
//#endregion
//#region src/routes/contact.tsx
var $$splitComponentImporter$3 = () => import("./contact-BSbhklfW.js");
var Route$3 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact — Sohaib Ahmad" },
		{
			name: "description",
			content: "Have a product to build or a team to extend? Get in touch with Sohaib Ahmad."
		},
		{
			property: "og:title",
			content: "Contact — Sohaib Ahmad"
		},
		{
			property: "og:description",
			content: "Tell me about your project."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
//#endregion
//#region src/routes/about.tsx
var $$splitComponentImporter$2 = () => import("./about-qFbZzQsc.js");
var Route$2 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About — Sohaib Ahmad" },
		{
			name: "description",
			content: "Full Stack Developer based in Faisalabad. Laravel, React, React Native, and DevOps."
		},
		{
			property: "og:title",
			content: "About — Sohaib Ahmad"
		},
		{
			property: "og:description",
			content: "Background, experience, and how I work."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
//#endregion
//#region src/routes/index.tsx
var $$splitComponentImporter$1 = () => import("./routes-c4BrIAA-.js");
var Route$1 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Sohaib Ahmad — Full Stack Developer" },
		{
			name: "description",
			content: "Full Stack Developer with 3+ years building scalable web & mobile products — Laravel, React, React Native, and DevOps."
		},
		{
			property: "og:title",
			content: "Sohaib Ahmad — Full Stack Developer"
		},
		{
			property: "og:description",
			content: "I build software products that companies run on."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
//#endregion
//#region src/routes/work.index.tsx
var $$splitComponentImporter = () => import("./work.index-BvXC-2ct.js");
var Route = createFileRoute("/work/")({
	head: () => ({ meta: [
		{ title: "Work — Sohaib Ahmad" },
		{
			name: "description",
			content: "Case studies from fintech, e-commerce, SaaS, and mobile products engineered end to end."
		},
		{
			property: "og:title",
			content: "Work — Sohaib Ahmad"
		},
		{
			property: "og:description",
			content: "Selected case studies and product builds."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
//#region src/routeTree.gen.ts
var ContactRoute = Route$3.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$4
});
var AboutRoute = Route$2.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$4
});
var IndexRoute = Route$1.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$4
});
var WorkIndexRoute = Route.update({
	id: "/work/",
	path: "/work/",
	getParentRoute: () => Route$4
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	ContactRoute,
	WorkSlugRoute: Route$5.update({
		id: "/work/$slug",
		path: "/work/$slug",
		getParentRoute: () => Route$4
	}),
	WorkIndexRoute
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
