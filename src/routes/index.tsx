import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { SystemDiagram } from "@/components/site/system-diagram";
import { Counter } from "@/components/site/counter";
import { ProjectCard } from "@/components/site/project-card";
import { projects } from "@/data/projects";
import myPortPhoto from "@/assets/my_port.jfif";
import resumePdf from "@/assets/Sohaib Ahmad - CV.pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sohaib Ahmad — Full Stack Developer" },
      {
        name: "description",
        content:
          "Full Stack Developer with 3+ years building scalable web & mobile products — Laravel, React, React Native, and DevOps.",
      },
      { property: "og:title", content: "Sohaib Ahmad — Full Stack Developer" },
      {
        property: "og:description",
        content: "I build software products that companies run on.",
      },
    ],
  }),
  component: HomePage,
});

const audienceTags = ["Startups", "Agencies", "SaaS Teams", "E-Commerce", "Fintech"];

function HomePage() {
  useReveal();
  const featured = projects.slice(0, 5);

  return (
    <>
      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-6 pt-32 pb-24 sm:pt-36">
        <div className="absolute right-0 top-1/3 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute left-1/4 bottom-1/4 -z-10 h-64 w-64 rounded-full bg-[oklch(0.7_0.2_280_/_0.18)] blur-[120px]" />

        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 font-mono text-[11px] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Full Stack · Laravel · React · React Native · DevOps
            </div>

            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              I build software products
              <br />
              <span className="text-gradient">that companies run on.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg text-muted-foreground">
              Full-Stack Developer with 3+ years building scalable, high-performance web and mobile
              applications — from custom WordPress/WooCommerce builds to Laravel APIs,
              React/React Native apps, and the DevOps that ships them.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_oklch(0.82_0.16_210_/_0.5)]"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:bg-secondary"
              >
                View case studies <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:bg-secondary"
              >
                Download Resume <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Open to freelance & full-time opportunities
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" />
              <div className="flex flex-wrap gap-1.5">
                {audienceTags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[10px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="animate-fade-up flex flex-col gap-5 lg:pt-2">
            {/* Profile / image card — top of the right column, larger photo */}
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card/60 p-5 backdrop-blur-sm">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/20 blur-3xl" aria-hidden />
              <div className="flex items-center gap-5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/50 to-[oklch(0.6_0.22_280_/_0.5)] blur-md" aria-hidden />
                  <img
                    src={myPortPhoto}
                    alt="Sohaib Ahmad"
                    className="relative h-28 w-28 rounded-2xl object-cover ring-2 ring-primary/40 sm:h-32 sm:w-32"
                    loading="eager"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold leading-tight">Sohaib Ahmad</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Full Stack Developer · Faisalabad, PK
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                    </span>
                    Available for work
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-[11px] text-muted-foreground">
                    <div>
                      <p className="font-display text-base font-bold text-foreground">
                        <Counter value={3} suffix="+" />
                      </p>
                      Years experience
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-foreground">
                        <Counter value={5} suffix="+" />
                      </p>
                      Shipped projects
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <SystemDiagram />
          </div>
        </div>
      </section>

      {/* Ambient divider between hero and selected work */}
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute left-1/2 top-0 h-24 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      </div>

      {/* Selected Work */}
      <section className="relative mx-auto max-w-6xl px-6 py-24">
        <div className="reveal mb-12 flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
              Selected work
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Real products, end to end.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Case studies from fintech, e-commerce, SaaS, and mobile apps I've engineered end to end.
            </p>
          </div>
          <Link
            to="/work"
            className="hidden shrink-0 items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary sm:inline-flex"
          >
            View all <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Link to="/work" className="inline-flex items-center gap-1.5 text-sm text-primary">
            View all case studies <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Ambient divider */}
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute left-1/4 top-0 h-20 w-40 -translate-y-1/2 rounded-full bg-[oklch(0.7_0.2_280_/_0.08)] blur-3xl" aria-hidden />
      </div>

      {/* Services */}
      <section className="relative mx-auto max-w-6xl px-6 py-24">
        <div className="reveal grid gap-10 rounded-3xl border border-border bg-card/40 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
              What I do
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Full stack, mobile, and DevOps.
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              SaaS platforms, Laravel applications, React/React Native apps, and cloud
              infrastructure — designed, shipped, and maintained.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary"
            >
              More about how I work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "SaaS platforms & dashboards",
              "Laravel APIs & admin panels",
              "React / React Native apps",
              "WordPress & WooCommerce",
              "CI/CD & VPS deployments",
              "Performance & Core Web Vitals",
            ].map((s) => (
              <li
                key={s}
                className="rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-foreground"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ambient divider */}
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute right-1/4 top-0 h-20 w-40 -translate-y-1/2 rounded-full bg-primary/8 blur-3xl" aria-hidden />
      </div>

      {/* About preview */}
      <section className="relative mx-auto max-w-6xl px-6 py-24">
        <div className="reveal grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
              About
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Engineer first.<br />
              <span className="text-gradient">Operator at heart.</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              I&apos;m a full stack developer based in Faisalabad, Pakistan — building end-to-end web
              and mobile products and the DevOps that keeps them running. Currently completing my BS
              in Computer Science while freelancing full-time with founders and product teams.
            </p>
            <Link
              to="/about"
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              Read the full story
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                k: "What I focus on",
                v: "Shipping software that survives production — clean APIs, predictable UIs, and infrastructure that doesn't wake you up at 3am.",
              },
              {
                k: "How I work",
                v: "Scope tightly, ship in short loops, write the docs as I go. I treat the build like I'll own it for the next two years.",
              },
              {
                k: "Stack of choice",
                v: "Laravel · Node · React · React Native · PostgreSQL · MySQL · Docker · CI/CD on VPS and managed cloud.",
              },
              {
                k: "Recent chapters",
                v: "5 production builds across fintech, marketplaces, mobile, and SaaS — from MVP to ops handoff.",
              },
            ].map((card) => (
              <div
                key={card.k}
                className="rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-primary/40 hover:bg-card"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  {card.k}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ambient divider */}
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute left-1/2 top-0 h-24 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[oklch(0.7_0.2_280_/_0.08)] blur-3xl" aria-hidden />
      </div>

      {/* CTA */}
      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <div className="reveal relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card/40 to-background p-10 text-center sm:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,oklch(0.82_0.16_210_/_0.25),transparent_60%)]" />
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
            Ready to talk?
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Let's build something great together.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
            Limited availability for new projects this quarter.
          </p>
          <Link
            to="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_oklch(0.82_0.16_210_/_0.5)]"
          >
            Get in touch
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
