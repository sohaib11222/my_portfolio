import { t as useReveal } from "./use-reveal-C9Jvb0p_.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
//#region src/routes/contact.tsx?tsr-split=component
function ContactPage() {
	useReveal();
	const handleSubmit = async (e) => {
		e.preventDefault();
		const form = e.currentTarget;
		const data = new FormData(form);
		const name = String(data.get("name") || "").trim();
		const email = String(data.get("email") || "").trim();
		const company = String(data.get("company") || "").trim();
		const message = String(data.get("message") || "").trim();
		if (!name) return toast.error("Please enter your name.");
		if (!email) return toast.error("Please enter your email.");
		if (!message) return toast.error("Please add a short message.");
		try {
			toast.loading("Sending message...", { id: "contact-form" });
			const templateParams = {
				from_name: name,
				from_email: email,
				company: company || "Not specified",
				message,
				to_name: "Sohaib Ahmad"
			};
			await emailjs.send(void 0, void 0, templateParams, void 0);
			toast.success("Message sent successfully! I'll get back to you within a day.", { id: "contact-form" });
			form.reset();
		} catch (error) {
			console.error("EmailJS error:", error);
			toast.error("Failed to send message. Please try again or email directly.", { id: "contact-form" });
		}
	};
	return /* @__PURE__ */ jsxs("section", {
		className: "mx-auto max-w-6xl px-6 pt-32 pb-24 sm:pt-36",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "animate-fade-up max-w-3xl",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary",
					children: "Contact"
				}),
				/* @__PURE__ */ jsxs("h1", {
					className: "font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl",
					children: ["Have a product to build ", /* @__PURE__ */ jsx("span", {
						className: "text-gradient",
						children: "or a team to extend?"
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-6 max-w-xl text-muted-foreground",
					children: "I take on a small number of projects at a time. Share what you're working on — scope, timeline, and where you are now."
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]",
			children: [/* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "reveal glass space-y-5 rounded-3xl p-7 sm:p-10",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-5 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsx(Field, {
							name: "name",
							label: "Name",
							placeholder: "Your name",
							required: true
						}), /* @__PURE__ */ jsx(Field, {
							name: "email",
							type: "email",
							label: "Email",
							placeholder: "you@example.com",
							required: true
						})]
					}),
					/* @__PURE__ */ jsx(Field, {
						name: "company",
						label: "Company / project",
						placeholder: "Optional"
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "message",
						className: "mb-2 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground",
						children: "Message *"
					}), /* @__PURE__ */ jsx("textarea", {
						id: "message",
						name: "message",
						rows: 6,
						required: true,
						placeholder: "What are you building? Where are you now?",
						className: "w-full resize-none rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all focus:border-primary/60 focus:bg-secondary"
					})] }),
					/* @__PURE__ */ jsxs("button", {
						type: "submit",
						className: "group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_40px_oklch(0.82_0.16_210_/_0.5)] sm:w-auto",
						children: ["Send message", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })]
					})
				]
			}), /* @__PURE__ */ jsxs("aside", {
				className: "reveal space-y-3",
				children: [
					/* @__PURE__ */ jsx(ContactRow, {
						icon: Mail,
						label: "Email",
						value: "sohaibahmad377@gmail.com",
						href: "mailto:sohaibahmad377@gmail.com"
					}),
					/* @__PURE__ */ jsx(ContactRow, {
						icon: Phone,
						label: "Phone",
						value: "+92 317 7792147",
						href: "tel:+923177792147"
					}),
					/* @__PURE__ */ jsx(ContactRow, {
						icon: MapPin,
						label: "Location",
						value: "Faisalabad, Pakistan"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 rounded-2xl border border-border bg-card/40 p-5",
						children: [/* @__PURE__ */ jsx("p", {
							className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground",
							children: "Social"
						}), /* @__PURE__ */ jsxs("div", {
							className: "mt-3 flex gap-2",
							children: [/* @__PURE__ */ jsx(SocialIcon, {
								icon: Linkedin,
								label: "LinkedIn",
								href: "https://www.linkedin.com/in/sohaib-ahmad-75517439a/"
							}), /* @__PURE__ */ jsx(SocialIcon, {
								icon: Github,
								label: "GitHub",
								href: "https://github.com/sohaib11222"
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-primary/30 bg-primary/5 p-5",
						children: [/* @__PURE__ */ jsx("p", {
							className: "font-mono text-[10px] uppercase tracking-widest text-primary",
							children: "Availability"
						}), /* @__PURE__ */ jsxs("p", {
							className: "mt-2 text-sm text-foreground",
							children: [
								"Currently accepting ",
								/* @__PURE__ */ jsx("span", {
									className: "font-semibold",
									children: "1–2 new projects"
								}),
								" for this quarter."
							]
						})]
					})
				]
			})]
		})]
	});
}
function Field({ name, label, type = "text", placeholder, required }) {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
		htmlFor: name,
		className: "mb-2 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground",
		children: [label, required && " *"]
	}), /* @__PURE__ */ jsx("input", {
		id: name,
		name,
		type,
		placeholder,
		required,
		className: "w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all focus:border-primary/60 focus:bg-secondary"
	})] });
}
function ContactRow({ icon: Icon, label, value, href }) {
	const inner = /* @__PURE__ */ jsxs("div", {
		className: "flex items-center gap-4 rounded-2xl border border-border bg-card/40 p-4 transition-all hover:border-primary/40 hover:bg-card",
		children: [/* @__PURE__ */ jsx("span", {
			className: "grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20",
			children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" })
		}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
			className: "font-mono text-[10px] uppercase tracking-wider text-muted-foreground",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			className: "text-sm text-foreground",
			children: value
		})] })]
	});
	return href ? /* @__PURE__ */ jsx("a", {
		href,
		children: inner
	}) : inner;
}
function SocialIcon({ icon: Icon, label, href }) {
	return /* @__PURE__ */ jsx("a", {
		href,
		"aria-label": label,
		className: "grid h-10 w-10 place-items-center rounded-lg border border-border bg-secondary/60 text-muted-foreground transition-all hover:scale-105 hover:border-primary/50 hover:text-primary",
		children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" })
	});
}
//#endregion
export { ContactPage as component };
