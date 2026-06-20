import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Tag, Clock } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { getProject, projects } from "@/data/projects";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.title} — Sohaib Ahmad` },
          { name: "description", content: loaderData.project.tagline },
          { property: "og:title", content: `${loaderData.project.title} — Case study` },
          { property: "og:description", content: loaderData.project.tagline },
        ]
      : [{ title: "Project — Sohaib Ahmad" }],
  }),
  component: ProjectDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 pt-40 pb-24 text-center">
      <h1 className="font-display text-4xl font-bold">Project not found</h1>
      <p className="mt-3 text-muted-foreground">
        That case study doesn't exist (or hasn't been published yet).
      </p>
      <Link
        to="/work"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        ← All work
      </Link>
    </div>
  ),
});

function ProjectDetail() {
  useReveal();
  const { project } = Route.useLoaderData();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="mx-auto max-w-5xl px-6 pt-32 pb-24 sm:pt-36">
      <Link
        to="/work"
        className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
        All work
      </Link>

      {/* Hero mockup */}
      <div className="animate-fade-up mt-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card/60">
          <div className={`aspect-[16/9] w-full ${project.cover ? "" : `bg-gradient-to-br ${project.accent ?? "from-primary/40 to-[oklch(0.5_0.2_290)]"}`}`}>
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-2 border-b border-white/10 bg-black/30 px-4 py-3 backdrop-blur-sm">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                </div>
                <p className="mx-auto font-mono text-[11px] text-white/70">
                  {project.slug}.app
                </p>
              </div>
              <div className="relative flex flex-1 items-center justify-center overflow-hidden">
                {project.cover ? (
                  <img
                    src={project.cover}
                    alt={`${project.title} cover`}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_60%)]" />
                    <p className="relative font-display text-4xl font-bold text-white/90 drop-shadow-lg sm:text-6xl">
                      {project.title}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="animate-fade-up mt-10">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Tag className="h-3 w-3 text-primary" />
            {project.category}
          </span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3 w-3" />
            {project.year}
          </span>
          {project.duration && (
            <>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3" />
                {project.duration}
              </span>
            </>
          )}
        </div>
        <h1 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-muted-foreground">{project.tagline}</p>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {project.description}
        </p>
      </header>

      {/* Challenge / Solution */}
      <div className="reveal mt-16 grid gap-6 md:grid-cols-2">
        <Block label="Challenge" body={project.challenge} />
        <Block label="Solution" body={project.solution} />
      </div>

      {/* Scope */}
      <div className="reveal mt-12">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">Scope</p>
        <div className="flex flex-wrap gap-2">
          {project.scope.map((s: string) => (
            <span
              key={s}
              className="rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-sm text-foreground"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Tech stack */}
      <div className="reveal mt-12">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
          Tech stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((t: string) => (
            <span
              key={t}
              className="rounded-md border border-primary/30 bg-primary/5 px-3 py-1 font-mono text-xs text-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="reveal mt-16 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card/40 to-background p-10 text-center sm:p-14">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Discuss a similar project
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
          Send through the rough scope, timeline, and where you are now — I'll come back with a
          plan.
        </p>
        <Link
          to="/contact"
          className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_oklch(0.82_0.16_210_/_0.5)]"
        >
          Get in touch
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Next project */}
      <div className="reveal mt-16 border-t border-border/60 pt-8">
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group flex items-center justify-between gap-6 rounded-2xl p-4 transition-colors hover:bg-card/40"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Next case study — {next.number}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold">{next.title}</p>
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-full border border-border bg-secondary/60 transition-all group-hover:border-primary/60 group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </article>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card/40 p-7">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">{label}</p>
      <p className="mt-3 leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}
