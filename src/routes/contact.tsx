import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent } from "react";
import { ArrowRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { useReveal } from "@/hooks/use-reveal";
import emailjs from "@emailjs/browser";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sohaib Ahmad" },
      {
        name: "description",
        content: "Have a product to build or a team to extend? Get in touch with Sohaib Ahmad.",
      },
      { property: "og:title", content: "Contact — Sohaib Ahmad" },
      { property: "og:description", content: "Tell me about your project." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  useReveal();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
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
        message: message,
        to_name: "Sohaib Ahmad",
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully! I'll get back to you within a day.", {
        id: "contact-form",
      });
      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      toast.error("Failed to send message. Please try again or email directly.", {
        id: "contact-form",
      });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-6 pt-32 pb-24 sm:pt-36">
      <div className="animate-fade-up max-w-3xl">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
          Contact
        </p>
        <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          Have a product to build <span className="text-gradient">or a team to extend?</span>
        </h1>
        <p className="mt-6 max-w-xl text-muted-foreground">
          I take on a small number of projects at a time. Share what you're working on — scope,
          timeline, and where you are now.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <form
          onSubmit={handleSubmit}
          className="reveal glass space-y-5 rounded-3xl p-7 sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="name" label="Name" placeholder="Your name" required />
            <Field name="email" type="email" label="Email" placeholder="you@example.com" required />
          </div>
          <Field name="company" label="Company / project" placeholder="Optional" />
          <div>
            <label
              htmlFor="message"
              className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="What are you building? Where are you now?"
              className="w-full resize-none rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all focus:border-primary/60 focus:bg-secondary"
            />
          </div>
          <button
            type="submit"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_40px_oklch(0.82_0.16_210_/_0.5)] sm:w-auto"
          >
            Send message
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>

        <aside className="reveal space-y-3">
          <ContactRow icon={Mail} label="Email" value="sohaibahmad377@gmail.com" href="mailto:sohaibahmad377@gmail.com" />
          <ContactRow icon={Phone} label="Phone" value="+92 317 7792147" href="tel:+923177792147" />
          <ContactRow icon={MapPin} label="Location" value="Faisalabad, Pakistan" />

          <div className="mt-6 rounded-2xl border border-border bg-card/40 p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Social
            </p>
            <div className="mt-3 flex gap-2">
              <SocialIcon icon={Linkedin} label="LinkedIn" href="https://www.linkedin.com/in/sohaib-ahmad-75517439a/" />
              <SocialIcon icon={Github} label="GitHub" href="https://github.com/sohaib11222" />
            </div>
          </div>

          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
              Availability
            </p>
            <p className="mt-2 text-sm text-foreground">
              Currently accepting <span className="font-semibold">1–2 new projects</span> for this
              quarter.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
      >
        {label}
        {required && " *"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all focus:border-primary/60 focus:bg-secondary"
      />
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card/40 p-4 transition-all hover:border-primary/40 hover:bg-card">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="text-sm text-foreground">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function SocialIcon({
  icon: Icon,
  label,
  href,
}: {
  icon: typeof Github;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-secondary/60 text-muted-foreground transition-all hover:scale-105 hover:border-primary/50 hover:text-primary"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}
