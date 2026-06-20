import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { ProjectCard } from "@/components/site/project-card";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Sohaib Ahmad" },
      {
        name: "description",
        content:
          "Case studies from fintech, e-commerce, SaaS, and mobile products engineered end to end.",
      },
      { property: "og:title", content: "Work — Sohaib Ahmad" },
      { property: "og:description", content: "Selected case studies and product builds." },
    ],
  }),
  component: WorkIndex,
});

const filters = ["All", "Fintech", "Mobile", "E-Commerce", "SaaS"] as const;
type Filter = (typeof filters)[number];

function WorkIndex() {
  useReveal();
  const [active, setActive] = useState<Filter>("All");
  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.tags.includes(active))),
    [active],
  );

  return (
    <section className="mx-auto max-w-6xl px-6 pt-32 pb-24 sm:pt-36">
      <div className="animate-fade-up max-w-3xl">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
          Case studies
        </p>
        <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
          Selected work, <span className="text-gradient">shipped end to end.</span>
        </h1>
        <p className="mt-5 max-w-xl text-muted-foreground">
          A small, curated set of products I've designed, engineered, and deployed — across
          fintech, marketplaces, mobile, and SaaS.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
              active === f
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4">
        {filtered.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
        {filtered.length === 0 && (
          <p className="rounded-2xl border border-border bg-card/40 p-10 text-center text-sm text-muted-foreground">
            No projects in this category yet.
          </p>
        )}
      </div>

      <div className="reveal mt-20 flex items-center justify-between rounded-3xl border border-border bg-card/40 p-8 sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Have something in mind?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">Let's scope it together.</p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03]"
        >
          Start a project <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
