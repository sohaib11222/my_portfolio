import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/work.$slug.tsx?tsr-split=notFoundComponent
var SplitNotFoundComponent = () => /* @__PURE__ */ jsxs("div", {
	className: "mx-auto max-w-2xl px-6 pt-40 pb-24 text-center",
	children: [
		/* @__PURE__ */ jsx("h1", {
			className: "font-display text-4xl font-bold",
			children: "Project not found"
		}),
		/* @__PURE__ */ jsx("p", {
			className: "mt-3 text-muted-foreground",
			children: "That case study doesn't exist (or hasn't been published yet)."
		}),
		/* @__PURE__ */ jsx(Link, {
			to: "/work",
			className: "mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground",
			children: "← All work"
		})
	]
});
//#endregion
export { SplitNotFoundComponent as notFoundComponent };
