import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/15 font-display text-sm font-bold text-primary ring-1 ring-primary/30">
                SA
              </span>
              <span className="font-display text-sm font-medium tracking-tight">Sohaib Ahmad</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Full Stack Developer building scalable web & mobile products from Faisalabad, Pakistan.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">Navigate</p>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/work", label: "Work" },
                { to: "/about", label: "About" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">Elsewhere</p>
            <div className="flex gap-3">
              <SocialIcon href="https://github.com/sohaib11222" label="GitHub" icon={Github} />
              <SocialIcon href="https://www.linkedin.com/in/sohaib-ahmad-75517439a/" label="LinkedIn" icon={Linkedin} />
              <SocialIcon href="mailto:sohaibahmad377@gmail.com" label="Email" icon={Mail} />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">sohaibahmad377@gmail.com</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Sohaib Ahmad. All rights reserved.</p>
          <p className="font-mono">Built with care · Faisalabad, PK</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: typeof Github;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-card/40 text-muted-foreground transition-all hover:scale-105 hover:border-primary/50 hover:text-primary"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}
