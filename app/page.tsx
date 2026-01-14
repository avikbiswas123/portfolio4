const navItems = [
  { href: "#hero", label: "Overview" },
  { href: "#flagship", label: "Flagship System" },
  { href: "#domains", label: "Technical Domains" },
  { href: "#research", label: "Research Proof" },
  { href: "#publications", label: "Publications" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen text-slate-100">
      {/* Top nav */}
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="lux-nav-blur">
          <div className="lux-container flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-300/70 bg-slate-950/80 shadow-[0_0_0_1px_rgba(15,23,42,0.9),0_18px_45px_rgba(0,0,0,0.9)]">
                <span className="text-xs font-semibold tracking-[0.18em] text-amber-200">
                  AB
                </span>
              </div>
              <div className="hidden sm:block">
                <p className="text-[0.7rem] uppercase tracking-[0.32em] text-slate-300">
                  Avik Biswas
                </p>
                <p className="mt-0.5 text-[0.7rem] text-slate-500">
                  Chronometric Mechatronics · Precision Timing Systems
                </p>
              </div>
            </div>
            <nav className="hidden gap-7 text-xs font-medium text-slate-300 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="tracking-[0.2em] uppercase transition-colors hover:text-amber-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="pt-28 md:pt-32">
        {/* HERO */}
        <section id="hero" className="lux-section">
          <div className="lux-container grid gap-10 md:grid-cols-12 md:items-center">
            {/* Left */}
            <div className="md:col-span-6 space-y-7">
              <p className="lux-section-label text-[0.65rem] tracking-[0.3em] text-slate-400">
                AVIK BISWAS · CHRONOMETRIC MECHATRONICS ENGINEER
              </p>
              <h1
                className="font-display text-3xl leading-tight text-slate-50 sm:text-4xl lg:text-[2.9rem]"
                aria-label="Designing chronometric systems with mechanical soul and electronic certainty."
              >
                Designing{" "}
                <span className="lux-gold-text">
                  chronometric systems
                </span>{" "}
                with mechanical soul and electronic certainty.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-[0.95rem]">
                I am a chronometric mechatronics engineer crafting ultra‑low‑drift
                timing architectures where micro‑mechanisms, control, and reliability
                converge into quiet, long‑horizon certainty.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="lux-gold-pill inline-flex items-center gap-3 px-4 py-2 text-xs text-slate-100">
                  <span className="h-6 w-[1px] bg-gradient-to-b from-amber-300 via-amber-500/80 to-transparent" />
                  <span className="font-medium tracking-[0.2em] uppercase text-amber-100">
                    Portfolio Flagship
                  </span>
                  <span className="text-[0.65rem] text-slate-300">
                    <span className="text-amber-200">–42.7%</span> drift vs.
                    previous generation
                  </span>
                </div>
              </div>
              <dl className="mt-5 grid gap-5 text-xs text-slate-300 sm:grid-cols-3">
                <BulletStat
                  label="Chronometric Stability"
                  value="±0.2 ppm"
                  hint="Over multi‑year field deployment window"
                />
                <BulletStat
                  label="Actuation Bandwidth"
                  value="18 kHz"
                  hint="Closed‑loop micro‑mechatronic stage"
                />
                <BulletStat
                  label="System Availability"
                  value="99.997%"
                  hint="Redundant supervisory control fabric"
                />
              </dl>
            </div>

            {/* Right - floating prototype card */}
            <div className="md:col-span-6">
              <div className="relative mx-auto max-w-md">
                {/* Glow */}
                <div className="pointer-events-none absolute inset-0 -translate-y-4 scale-105 rounded-3xl bg-[radial-gradient(circle_at_10%_0%,rgba(245,208,139,0.55),transparent_55%),radial-gradient(circle_at_90%_100%,rgba(15,23,42,0.9),transparent_65%)] blur-2xl opacity-70" />
                <div className="relative translate-y-1">
                  <div className="lux-gradient-border rounded-3xl p-[1px]">
                    <div className="lux-card relative overflow-hidden rounded-[1.45rem] px-6 pb-6 pt-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="space-y-1.5">
                          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-amber-100">
                            CHRONOMETRIC CORE / CX‑09
                          </p>
                          <p className="font-display text-lg text-slate-50">
                            Hybrid Quartz‑MEMS Timing Assembly
                          </p>
                        </div>
                        <div className="flex flex-col items-end text-right text-[0.65rem] text-slate-400">
                          <span className="text-amber-200">
                            Live Drift Model
                          </span>
                          <span>Thermal &amp; vibrational compensation</span>
                        </div>
                      </div>

                      {/* Diagram / Graph row */}
                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div className="lux-soft-card relative overflow-hidden p-3 text-[0.7rem]">
                          <p className="mb-2 flex items-center justify-between text-[0.65rem] text-slate-300">
                            <span className="tracking-[0.18em] uppercase">
                              Drift Envelope
                            </span>
                            <span className="lux-gold-text font-medium">
                              –42.7%
                            </span>
                          </p>
                          <div className="relative mt-2 h-24 rounded-md border border-amber-200/40 bg-gradient-to-b from-slate-900/40 via-slate-900/80 to-black/90">
                            <div className="absolute inset-x-3 bottom-2 top-3 rounded-full border border-dashed border-amber-200/40" />
                            <div className="absolute inset-x-6 bottom-3 top-6 rounded-full border border-emerald-400/35" />
                            <div className="absolute inset-x-9 bottom-4 top-9 rounded-full border border-slate-700/70" />
                            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black via-black/60 to-transparent" />
                          </div>
                        </div>

                        <div className="flex flex-col gap-3 text-[0.7rem] text-slate-300">
                          <MetricRow
                            label="Thermal vector compensation"
                            value="7‑dimensional LUT"
                          />
                          <MetricRow
                            label="Micro‑actuator stroke"
                            value="±4.2 μm"
                          />
                          <MetricRow
                            label="Supervisory watchdog"
                            value="< 4 ms recovery"
                          />
                          <div className="mt-0.5 flex items-center justify-between text-[0.65rem] text-slate-400">
                            <span>Mode: Observatory‑grade timebase</span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 px-2 py-0.5 text-[0.6rem] text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.9)]" />
                              LOCKED
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Footer tags */}
                      <div className="mt-5 flex flex-wrap gap-2 text-[0.6rem] text-slate-400">
                        <span className="rounded-full border border-slate-600/70 bg-slate-900/60 px-2 py-0.5">
                          OCXO &amp; MEMS hybridization
                        </span>
                        <span className="rounded-full border border-slate-600/70 bg-slate-900/60 px-2 py-0.5">
                          Drift‑aware control firmware
                        </span>
                        <span className="rounded-full border border-slate-600/70 bg-slate-900/60 px-2 py-0.5">
                          Fault‑tolerant mechatronic stack
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FLAGSHIP SYSTEM */}
        <section id="flagship" className="lux-section">
          <div className="lux-container space-y-8">
            <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="lux-section-label text-[0.7rem] text-slate-400">
                  FLAGSHIP CHRONOMETRIC SYSTEM
                </p>
                <h2 className="mt-2 font-display text-2xl text-slate-50 sm:text-3xl">
                  CX‑09 Observatory‑Grade Chronometric Stack
                </h2>
              </div>
              <p className="max-w-md text-xs text-slate-400 sm:text-sm">
                A hybrid quartz–MEMS timing platform with active mechatronic
                compensation, engineered to hold phase alignment across thermal,
                vibrational, and power‑supply disturbances.
              </p>
            </header>

            {/* Cards */}
            <div className="grid gap-5 md:grid-cols-3">
              <FlagshipCard
                label="System Diagram"
                subtitle="Signal &amp; control topology"
              >
                <div className="relative h-40 overflow-hidden rounded-xl border border-amber-100/40 bg-gradient-to-br from-slate-900/70 via-slate-900/95 to-black">
                  <div className="absolute inset-3 grid grid-cols-3 gap-2">
                    <ModulePill title="Timebase" accent="amber" />
                    <ModulePill title="Compensation" accent="emerald" />
                    <ModulePill title="Supervision" accent="sky" />
                    <BusConnector />
                    <BusConnector delay />
                  </div>
                  <div className="absolute inset-x-4 bottom-3 flex justify-between text-[0.65rem] text-slate-400">
                    <span>Phase‑aligned reference planes</span>
                    <span className="text-amber-200">Redundant rails / dual‑loop</span>
                  </div>
                </div>
              </FlagshipCard>

              <FlagshipCard
                label="Drift Reduction"
                subtitle="Long‑horizon stability gain"
              >
                <div className="relative h-40 overflow-hidden rounded-xl border border-amber-100/40 bg-gradient-to-b from-slate-900/40 via-slate-900/90 to-black">
                  <GraphPlaceholder
                    goldLabel="-42.7% drift vs. legacy"
                    baselineLabel="Legacy quartz stack"
                  />
                </div>
              </FlagshipCard>

              <FlagshipCard
                label="Power Envelope"
                subtitle="Consumption vs. performance modes"
              >
                <div className="relative h-40 overflow-hidden rounded-xl border border-amber-100/40 bg-gradient-to-tr from-slate-900/60 via-slate-950 to-black">
                  <PowerGraphPlaceholder />
                </div>
              </FlagshipCard>
            </div>

            {/* Problem vs Solution */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="lux-soft-card p-5 sm:p-6">
                <h3 className="text-xs font-semibold tracking-[0.25em] text-slate-400">
                  PROBLEM
                </h3>
                <p className="mt-3 text-sm text-slate-200">
                  Observatories and high‑reliability platforms were fighting{" "}
                  <span className="lux-gold-text">
                    compound timing error
                  </span>{" "}
                  from thermal drift, vibration, and actuator backlash. Each
                  subsystem corrected locally, but the aggregate stack lacked a
                  unified chronometric model.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-400">
                  <li>— Hours‑scale drift breaking alignment between instruments</li>
                  <li>— Complex recalibration workflows during maintenance windows</li>
                  <li>
                    — Fear of invisible failure modes in captured long‑horizon data
                  </li>
                </ul>
              </div>
              <div className="lux-soft-card border-amber-200/40 p-5 sm:p-6">
                <h3 className="text-xs font-semibold tracking-[0.25em] text-amber-200">
                  SOLUTION
                </h3>
                <p className="mt-3 text-sm text-slate-200">
                  I designed a{" "}
                  <span className="lux-gold-text">
                    chronometric supervisory layer
                  </span>{" "}
                  that treats time itself as a controlled state variable,
                  fusing quartz, MEMS, and mechatronic actuation into a single
                  predictive model.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  <li>— Hybrid OCXO/MEMS stack with active thermal vectoring</li>
                  <li>— Drift‑aware control firmware with live stability budget</li>
                  <li>
                    — Redundant supervisory paths with millisecond‑class failover
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL DOMAINS */}
        <section id="domains" className="lux-section">
          <div className="lux-container space-y-7">
            <header className="space-y-2">
              <p className="lux-section-label text-[0.7rem] text-slate-400">
                TECHNICAL DOMAINS
              </p>
              <h2 className="font-display text-2xl text-slate-50 sm:text-3xl">
                Where electronics, mechanics, and time converge.
              </h2>
            </header>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <DomainCard
                title="Chronometric Electronics"
                icon="◦"
                bullets={[
                  "OCXO, TCXO &amp; MEMS integration",
                  "Phase‑noise &amp; jitter budgeting",
                  "Low‑noise power architectures",
                  "PLL, DDS &amp; clock trees",
                ]}
              />
              <DomainCard
                title="Micro‑Mechatronics"
                icon="⌖"
                bullets={[
                  "Sub‑10 μm actuation stages",
                  "Flexure‑based mechanisms",
                  "Vibration isolation topologies",
                  "Encoder &amp; sensor fusion",
                ]}
              />
              <DomainCard
                title="Precision Control"
                icon="λ"
                bullets={[
                  "Model‑based control synthesis",
                  "Observer &amp; estimator design",
                  "Feed‑forward disturbance rejection",
                  "Multi‑rate digital control",
                ]}
              />
              <DomainCard
                title="Reliability Engineering"
                icon="Ω"
                bullets={[
                  "FMEA &amp; fault modeling",
                  "Environmental stress screening",
                  "Redundant supervision logic",
                  "Field telemetry &amp; drift analytics",
                ]}
              />
            </div>
          </div>
        </section>

        {/* RESEARCH PROOF */}
        <section id="research" className="lux-section">
          <div className="lux-container space-y-8">
            <header className="space-y-2">
              <p className="lux-section-label text-[0.7rem] text-slate-400">
                RESEARCH PROOF
              </p>
              <h2 className="font-display text-2xl text-slate-50 sm:text-3xl">
                Evidence across prototypes, testbeds, and deployment.
              </h2>
            </header>
            <ol className="relative space-y-6 border-l border-slate-700/70 pl-5 text-sm">
              <TimelineItem
                year="I"
                title="Prototype Drift Characterization"
                body="Bench‑scale evaluation of quartz‑MEMS hybrid oscillators across temperature, vibration spectra, and power perturbation profiles."
                graphLabel="Drift vs. temperature envelope"
              />
              <TimelineItem
                year="II"
                title="Closed‑Loop Mechatronic Compensation"
                body="Integration of micro‑actuation with digital control, reducing long‑horizon drift while preserving phase‑noise budget."
                graphLabel="Compensated phase‑error trajectory"
              />
              <TimelineItem
                year="III"
                title="Field Deployment &amp; Telemetry"
                body="Multi‑year deployment in a high‑duty‑cycle environment with real‑time drift analytics and autonomous recalibration events."
                graphLabel="Fleet‑level stability distribution"
              />
            </ol>
          </div>
        </section>

        {/* PUBLICATIONS & DOSSIER */}
        <section id="publications" className="lux-section pb-16">
          <div className="lux-container grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div>
              <p className="lux-section-label text-[0.7rem] text-slate-400">
                PUBLICATIONS
              </p>
              <h2 className="mt-2 font-display text-2xl text-slate-50 sm:text-3xl">
                Selected work in the public record.
              </h2>
              <ul className="mt-5 space-y-4 text-sm">
                <PublicationItem
                  year="2025"
                  title="Hybrid Quartz–MEMS Chronometric Architectures with Active Mechatronic Drift Compensation"
                  venue="arXiv:2501.xxxx · Preprint"
                />
                <PublicationItem
                  year="2024"
                  title="Supervisory Control for Observatory‑Grade Timing Fabrics Under Environmental Stress"
                  venue="IEEE Trans. Industrial Electronics"
                />
                <PublicationItem
                  year="2023"
                  title="Field‑Scale Drift Analytics in Distributed Chronometric Systems"
                  venue="IFAC World Congress"
                />
              </ul>
            </div>

            <aside className="lux-card flex flex-col justify-between p-6 sm:p-7">
              <div className="space-y-3">
                <p className="lux-section-label text-[0.7rem] text-amber-200">
                  DOSSIER
                </p>
                <h3 className="font-display text-xl text-slate-50">
                  One‑Page Chronometric Dossier
                </h3>
                <p className="text-sm text-slate-300">
                  A concise, engineer‑to‑engineer overview of systems designed,
                  stability metrics, and deployment footprints—optimized for
                  technical reviewers.
                </p>
              </div>
              <div className="mt-5 space-y-4">
                <button className="lux-gold-button inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-[0.12em] uppercase transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0">
                  <span>Download One‑Page Dossier</span>
                </button>
                <p className="text-[0.7rem] text-slate-400">
                  Also available on request:
                  <br />
                  extended design notes, FMEA excerpts, and anonymized field
                  telemetry summaries.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}

type BulletStatProps = {
  label: string;
  value: string;
  hint: string;
};

function BulletStat({ label, value, hint }: BulletStatProps) {
  return (
    <div className="space-y-1">
      <p className="text-[0.65rem] uppercase tracking-[0.22em] text-slate-500">
        {label}
      </p>
      <p className="text-sm font-semibold text-amber-100">{value}</p>
      <p className="text-[0.7rem] text-slate-500">{hint}</p>
    </div>
  );
}

type MetricRowProps = {
  label: string;
  value: string;
};

function MetricRow({ label, value }: MetricRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 text-[0.7rem]">
      <span className="text-slate-400">{label}</span>
      <span className="text-amber-100">{value}</span>
    </div>
  );
}

type FlagshipCardProps = {
  label: string;
  subtitle: string;
  children: React.ReactNode;
};

function FlagshipCard({ label, subtitle, children }: FlagshipCardProps) {
  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4 shadow-[0_22px_60px_rgba(0,0,0,0.8)] ring-1 ring-black/50 transition-transform duration-200 hover:-translate-y-1 hover:border-amber-200/70 hover:shadow-[0_32px_90px_rgba(0,0,0,0.95)]">
      <header className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.24em] text-slate-400">
            {label}
          </p>
          <p className="text-xs text-slate-300">{subtitle}</p>
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-l from-amber-300/70 via-amber-200/0 to-transparent" />
      </header>
      {children}
    </article>
  );
}

function ModulePill({ title, accent }: { title: string; accent: "amber" | "emerald" | "sky" }) {
  const accentClasses: Record<typeof accent, string> = {
    amber: "from-amber-300/80 to-amber-500/50 text-amber-100",
    emerald: "from-emerald-300/80 to-emerald-500/50 text-emerald-100",
    sky: "from-sky-300/80 to-sky-500/50 text-sky-100",
  };
  return (
    <div className="flex items-center justify-center">
      <div
        className={`inline-flex w-full items-center justify-between rounded-full bg-gradient-to-r px-2.5 py-1 text-[0.65rem] ${accentClasses[accent]}`}
      >
        <span>{title}</span>
        <span className="h-1 w-4 rounded-full bg-black/40" />
      </div>
    </div>
  );
}

function BusConnector({ delay }: { delay?: boolean }) {
  return (
    <div
      className={`col-span-3 flex items-center justify-center ${
        delay ? "translate-y-1" : ""
      }`}
    >
      <div className="relative h-[1px] w-full bg-gradient-to-r from-transparent via-amber-300/80 to-transparent">
        <div className="absolute left-1/4 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-amber-200 shadow-[0_0_25px_rgba(251,191,36,0.9)]" />
        <div className="absolute left-3/4 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_25px_rgba(52,211,153,0.9)]" />
      </div>
    </div>
  );
}

function GraphPlaceholder({
  goldLabel,
  baselineLabel,
}: {
  goldLabel: string;
  baselineLabel: string;
}) {
  return (
    <div className="relative h-full">
      <div className="absolute inset-3 rounded-[1.25rem] border border-amber-200/60 shadow-[0_0_40px_rgba(245,208,139,0.4)]" />
      <div className="absolute inset-6 rounded-[1.25rem] border border-slate-700/80" />
      <div className="absolute inset-x-6 bottom-5 h-16">
        <div className="absolute inset-0 rounded-lg border border-dashed border-amber-200/40" />
        <div className="absolute inset-1 rounded-lg border border-emerald-400/40 opacity-80" />
      </div>
      <div className="absolute inset-x-7 top-7 flex justify-between text-[0.7rem]">
        <span className="text-amber-100">{goldLabel}</span>
        <span className="text-slate-400">{baselineLabel}</span>
      </div>
    </div>
  );
}

function PowerGraphPlaceholder() {
  return (
    <div className="relative flex h-full flex-col justify-between px-4 py-3 text-[0.7rem] text-slate-300">
      <div className="flex justify-between">
        <span>Performance modes</span>
        <span className="text-slate-400">mW</span>
      </div>
      <div className="mt-1 flex flex-1 items-end gap-1.5">
        <PowerBar height="40%" label="Standby" />
        <PowerBar height="65%" label="Tracking" />
        <PowerBar height="85%" label="Compensate" highlight />
        <PowerBar height="55%" label="Sync" />
      </div>
      <p className="mt-2 text-[0.65rem] text-slate-500">
        Active modes maintain drift envelope while remaining within the thermal
        and acoustic power budget.
      </p>
    </div>
  );
}

function PowerBar({
  height,
  label,
  highlight,
}: {
  height: string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-end gap-1">
      <div
        className={`relative w-full rounded-full bg-slate-900/60 shadow-inner ${
          highlight ? "shadow-[0_0_25px_rgba(245,208,139,0.6)]" : ""
        }`}
        style={{ height }}
      >
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-t ${
            highlight
              ? "from-amber-500 via-amber-300 to-amber-100"
              : "from-slate-700 via-slate-500 to-slate-200"
          }`}
        />
      </div>
      <span className="text-[0.6rem] text-slate-400">{label}</span>
    </div>
  );
}

type DomainCardProps = {
  title: string;
  icon: string;
  bullets: string[];
};

function DomainCard({ title, icon, bullets }: DomainCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-slate-950/70 p-5 shadow-[0_20px_55px_rgba(0,0,0,0.8)] transition-transform duration-200 hover:-translate-y-1 hover:border-amber-200/70 hover:shadow-[0_30px_90px_rgba(0,0,0,0.95)]">
      <header className="mb-4 flex items-center justify-between gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-200/70 bg-slate-900/90 text-xs text-amber-100 shadow-[0_0_20px_rgba(245,208,139,0.5)]">
          {icon}
        </div>
        <p className="text-[0.65rem] uppercase tracking-[0.24em] text-slate-400">
          Domain
        </p>
      </header>
      <h3 className="font-display text-sm text-slate-50">{title}</h3>
      <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-[5px] h-[3px] w-[3px] rounded-full bg-amber-200" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

type TimelineItemProps = {
  year: string;
  title: string;
  body: string;
  graphLabel: string;
};

function TimelineItem({ year, title, body, graphLabel }: TimelineItemProps) {
  return (
    <li className="relative pl-5">
      <div className="absolute -left-[0.62rem] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-amber-200/70 bg-slate-950 text-[0.6rem] text-amber-100 shadow-[0_0_22px_rgba(245,208,139,0.6)]">
        {year}
      </div>
      <article className="group lux-soft-card overflow-hidden p-4 sm:p-5">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-display text-sm text-slate-50 sm:text-base">
            {title}
          </h3>
          <p className="text-[0.7rem] uppercase tracking-[0.22em] text-slate-400">
            RESEARCH PHASE {year}
          </p>
        </header>
        <p className="mt-2 text-xs text-slate-300 sm:text-sm">{body}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative h-20 flex-1 overflow-hidden rounded-xl border border-amber-200/60 bg-gradient-to-br from-slate-900/70 via-black to-slate-950 shadow-[0_0_35px_rgba(245,208,139,0.4)]">
            <div className="absolute inset-3 rounded-xl border border-dashed border-amber-100/60" />
            <div className="absolute inset-x-4 bottom-4 h-3 rounded-full border border-emerald-300/55" />
            <div className="absolute inset-x-6 bottom-6 h-4 rounded-full border border-slate-600/70" />
          </div>
          <p className="text-[0.7rem] text-slate-400 sm:w-40">{graphLabel}</p>
        </div>
      </article>
    </li>
  );
}

type PublicationItemProps = {
  year: string;
  title: string;
  venue: string;
};

function PublicationItem({ year, title, venue }: PublicationItemProps) {
  return (
    <li className="flex flex-col gap-1 border-l border-slate-700/70 pl-4">
      <span className="text-[0.65rem] uppercase tracking-[0.24em] text-slate-500">
        {year}
      </span>
      <p className="text-sm text-slate-100">{title}</p>
      <p className="text-[0.75rem] text-slate-400">{venue}</p>
    </li>
  );
}

