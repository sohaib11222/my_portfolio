import { CheckCircle2, Cloud, Cpu, Smartphone } from "lucide-react";

/**
 * Animated full-stack pipeline diagram: Client → API → Deploy.
 * Pure CSS / SVG animations, no JS state.
 */
export function SystemDiagram() {
  return (
    <div className="relative w-full">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-[oklch(0.6_0.22_300_/_0.18)] blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-5 shadow-[0_30px_80px_-30px_oklch(0_0_0/0.6)] backdrop-blur sm:p-7">
        {/* Toolbar */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.65_0.22_25)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.78_0.18_70)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.18_150)]" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            ~/pipeline · live
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            online
          </span>
        </div>

        {/* Nodes */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <Node icon={Smartphone} label="Client" sub="Web · Mobile" delay="0s" />
          <Node icon={Cpu} label="API" sub="Laravel · Node" delay="0.6s" />
          <Node icon={Cloud} label="Deploy" sub="VPS · CI/CD" delay="1.2s" />
        </div>

        {/* Animated connector lines */}
        <svg viewBox="0 0 300 12" className="my-3 h-3 w-full" aria-hidden>
          <defs>
            <linearGradient id="lineGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.16 210)" stopOpacity="0" />
              <stop offset="50%" stopColor="oklch(0.82 0.16 210)" stopOpacity="1" />
              <stop offset="100%" stopColor="oklch(0.82 0.16 210)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="6" x2="300" y2="6" stroke="oklch(0.27 0.02 270)" strokeWidth="1" strokeDasharray="3 4" />
          <rect x="-60" y="4" width="60" height="4" fill="url(#lineGrad)" rx="2">
            <animate attributeName="x" from="-60" to="300" dur="2.6s" repeatCount="indefinite" />
          </rect>
        </svg>

        {/* Status chips */}
        <div className="grid gap-2 sm:grid-cols-2">
          <StatusChip
            dotClass="bg-[oklch(0.78_0.2_150)]"
            label="build passed"
            meta="2m 14s"
            blink
          />
          <StatusChip
            dotClass="bg-primary"
            label="deploy us-east"
            meta="live"
            blink
          />
          <StatusChip
            dotClass="bg-[oklch(0.78_0.18_70)]"
            label="tests"
            meta="142 / 142"
          />
          <StatusChip
            dotClass="bg-[oklch(0.78_0.2_150)]"
            label="uptime · 30d"
            meta="99.98%"
          />
        </div>

        {/* Log line */}
        <div className="mt-4 rounded-lg border border-border/70 bg-background/60 p-3 font-mono text-[11px] text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-[oklch(0.78_0.2_150)]" />
            <span className="text-foreground">$ deploy</span>
            <span>→</span>
            <span>main@a7f3c2b</span>
            <span className="ml-auto text-primary">OK</span>
          </div>
          <div className="mt-1 truncate">
            <span className="text-primary">›</span> nginx reloaded · workers up · queue drained
          </div>
        </div>
      </div>
    </div>
  );
}

function Node({
  icon: Icon,
  label,
  sub,
  delay,
}: {
  icon: typeof Smartphone;
  label: string;
  sub: string;
  delay: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-background/70 p-3 transition-colors sm:p-4">
      <div className="flex items-center gap-2">
        <span
          className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20"
          style={{ animation: `pulse-ring 2.4s ease-in-out infinite`, animationDelay: delay }}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <p className="font-display text-sm font-semibold leading-tight">{label}</p>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{sub}</p>
        </div>
      </div>
    </div>
  );
}

function StatusChip({
  dotClass,
  label,
  meta,
  blink,
}: {
  dotClass: string;
  label: string;
  meta: string;
  blink?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-background/50 px-3 py-2">
      <div className="flex items-center gap-2">
        <span className={`relative flex h-2 w-2`}>
          {blink && (
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dotClass} opacity-75`} />
          )}
          <span className={`relative inline-flex h-2 w-2 rounded-full ${dotClass}`} />
        </span>
        <span className="font-mono text-[11px] text-foreground">{label}</span>
      </div>
      <span className="font-mono text-[11px] text-muted-foreground">{meta}</span>
    </div>
  );
}
