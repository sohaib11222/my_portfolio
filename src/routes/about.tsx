import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import myPortPhoto from "@/assets/my_port.jfif";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sohaib Ahmad" },
      {
        name: "description",
        content:
          "Full Stack Developer based in Faisalabad. Laravel, React, React Native, and DevOps.",
      },
      { property: "og:title", content: "About — Sohaib Ahmad" },
      { property: "og:description", content: "Background, experience, and how I work." },
    ],
  }),
  component: AboutPage,
});

const experience = [
  {
    role: "Full Stack Developer",
    company: "Freelance · Remote",
    period: "2022 — Present",
    points: [
      "WordPress themes/plugins & WooCommerce stores",
      "Laravel REST APIs & admin panels (auth, roles, queues, notifications)",
      "Payment gateway & third-party API integrations",
      "React / React Native features",
      "CI/CD with GitHub Actions, server provisioning, SSL/DNS, monitoring",
      "Performance tuning — profiling, indexing, caching, CDN",
    ],
  },
  {
    role: "WordPress Developer",
    company: "Freelance · Part-time",
    period: "2020 — 2022",
    points: [
      "Figma/PSD to responsive themes with Bootstrap & Tailwind",
      "WooCommerce customization — checkout, products, shipping, coupons",
      "On-page SEO, schema, and Core Web Vitals improvements",
    ],
  },
];

const skills = [
  { title: "Web", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"] },
  { title: "Backend", items: ["PHP 8+", "Laravel 10/11", "REST APIs", "Sanctum/Passport", "Queues/Jobs"] },
  { title: "Frontend", items: ["React", "Next.js", "jQuery", "Bootstrap", "Tailwind CSS"] },
  { title: "Mobile", items: ["React Native", "Android"] },
  { title: "Databases", items: ["MySQL / MariaDB", "SQLite"] },
  { title: "CMS / E-Com", items: ["WordPress", "WooCommerce"] },
  { title: "DevOps", items: ["Git / GitHub Actions", "Docker", "NGINX / Apache", "VPS (DO/AWS)", "SSL", "Cloudflare"] },
  { title: "Other", items: ["SEO", "Analytics", "Performance profiling", "Error monitoring"] },
];

const education = [
  { school: "Government College University, Faisalabad", degree: "BS, Computer Science", period: "2022 — 2026 (Expected)" },
  { school: "Punjab Group of Colleges", degree: "Intermediate", period: "2020 — 2022" },
];

const interests = ["Literature", "Environmental Conservation", "Art", "Travel"];

function AboutPage() {
  useReveal();

  return (
    <div className="mx-auto max-w-5xl px-6 pt-32 pb-24 sm:pt-36">
      <div className="animate-fade-up grid items-start gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">About</p>
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
            Sohaib Ahmad.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Based in <span className="text-foreground">Faisalabad, Pakistan</span>. Full Stack
            Developer with 3+ years of experience across WordPress, Laravel/PHP, and
            React/React Native — building custom WP themes/plugins, WooCommerce stores, REST APIs,
            dashboards, and mobile apps, plus the DevOps (CI/CD, NGINX/Apache, Docker, VPS) to ship
            and maintain them.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground/90">
            Currently completing a BS in Computer Science at Government College University,
            Faisalabad (expected 2026) while freelancing full-time.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.03]"
          >
            Get in touch <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative shrink-0">
          <div className="absolute -inset-3 -z-10 rounded-3xl bg-primary/20 blur-2xl" />
          <img
            src={myPortPhoto}
            alt="Sohaib Ahmad"
            className="aspect-[4/5] w-56 rounded-2xl border border-primary/30 object-cover ring-1 ring-primary/20 sm:w-64"
          />
        </div>
      </div>

      {/* Experience */}
      <section className="reveal mt-24">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
          Experience
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Timeline.</h2>

        <div className="mt-10 space-y-5">
          {experience.map((job) => (
            <article
              key={job.role + job.period}
              className="rounded-2xl border border-border bg-card/40 p-7 transition-all hover:border-primary/40 hover:bg-card sm:p-9"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">{job.role}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{job.company}</p>
                  </div>
                </div>
                <span className="rounded-full border border-border bg-secondary/60 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                  {job.period}
                </span>
              </div>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {job.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="reveal mt-24">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">Skills</p>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Tools of the trade.
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {skills.map((g) => (
            <div key={g.title} className="rounded-2xl border border-border bg-card/40 p-6">
              <p className="font-display text-sm font-semibold">{g.title}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-md border border-border bg-secondary/60 px-2 py-1 font-mono text-[10px] text-muted-foreground"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="reveal mt-24">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
          Education
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Studied at.</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {education.map((e) => (
            <div
              key={e.school}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card/40 p-7"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">{e.school}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.degree}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-primary/80">
                  {e.period}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section className="reveal mt-20">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          Interests
        </p>
        <div className="flex flex-wrap gap-2">
          {interests.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-sm text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
