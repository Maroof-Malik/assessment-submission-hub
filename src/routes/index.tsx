import { createFileRoute } from "@tanstack/react-router";

import { DeploymentStatusPanel } from "@/components/deployment-status-panel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Claims Platform — Full-Stack Engineering Assessment",
      },
      {
        name: "description",
        content:
          "Take-home assessment: an insurance claims platform. Angular 17 frontend, .NET 8 API, tested claim state machine, transactional outbox to Kafka.",
      },
      {
        property: "og:title",
        content: "Claims Platform — Full-Stack Engineering Assessment",
      },
      {
        property: "og:description",
        content:
          "Claimant and claims-staff screens over a .NET 8 API with a tested claim state machine and a transactional outbox publishing to Kafka.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const parts = [
  {
    label: "Backend",
    path: "claims-platform/backend",
    lines: [
      ".NET 8 minimal API",
      "EF Core + SQLite",
      "Claim state machine with 8 unit tests",
      "Transactional outbox → Kafka topic claims.lifecycle.v1",
    ],
  },
  {
    label: "Frontend",
    path: "claims-platform/frontend",
    lines: [
      "Angular 17, standalone components + signals",
      "Claimant: report, track, answer requests, see decisions",
      "Officer: queue, pick up, reserve, approve, reject, settle",
      "Manager: workload per officer, exposure by market and type",
    ],
  },
  {
    label: "Docs",
    path: "claims-platform/docs",
    lines: [
      "ARCHITECTURE.md — domain model and design decisions",
      "AI_JOURNAL.md — working log of how it was built",
      "docker-compose.yml — optional local Kafka broker",
    ],
  },
];

const built = [
  "One service, one database — no distributed transactions",
  "Only the assigned officer can act on a claim",
  "Approval amount can never exceed the claimed amount",
  "Rejection always requires a written reason",
  "Every state change recorded on the claim's timeline",
  "Events published at-least-once, keyed by claim id",
];

const steps = [
  "Submitted",
  "Under review",
  "Approved",
  "Settled",
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-5xl px-6 py-10 sm:px-10 sm:py-14">
        <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Full-stack engineering assessment
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            Claims platform · take-home
          </span>
        </header>

        <section className="grid gap-10 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="font-display text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">
              Claims
              <br />
              Platform
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              An insurance claims platform for two kinds of people: the
              claimant reporting an incident, and the claims staff working the
              queue. One API owns the claim lifecycle; the Angular app shows
              each role only what it should see.
            </p>

            <div className="mt-8 rounded-lg border border-border bg-muted/40 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Run it locally
              </p>
              <pre className="mt-3 overflow-x-auto font-mono text-[13px] leading-6">
                <code>{`# backend  → http://localhost:5080
cd claims-platform/backend
dotnet test && dotnet run --project src/Claims.Api

# frontend → http://localhost:4200
cd claims-platform/frontend
npm install && npm start`}</code>
              </pre>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Kafka is optional. With Kafka disabled the outbox worker logs
                events instead of publishing them, so the app runs standalone.
              </p>
            </div>
          </div>

          <div className="grid gap-4 self-start">
            {parts.map((part) => (
              <article
                key={part.label}
                className="rounded-lg border border-border bg-card p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold">
                    {part.label}
                  </h2>
                  <code className="font-mono text-[11px] text-muted-foreground">
                    {part.path}
                  </code>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {part.lines.map((line) => (
                    <li
                      key={line}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-border pt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            The claim lifecycle
          </h2>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-3">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <span className="rounded-md border border-border bg-muted/50 px-3 py-1.5 font-mono text-[13px]">
                  {step}
                </span>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-muted-foreground"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
            <span className="ml-1 rounded-md border border-dashed border-border px-3 py-1.5 font-mono text-[13px] text-muted-foreground">
              + info requested (side branch, any stage)
            </span>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            The rules live in one class, so an impossible transition is a
            rejected operation rather than a bad row in the database.
          </p>
        </section>

        <DeploymentStatusPanel />

        <section className="mt-12 border-t border-border pt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            What the workflow enforces
          </h2>
          <ul className="mt-5 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
            {built.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
              >
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-14 flex flex-wrap items-baseline justify-between gap-3 border-t border-border pt-5 font-mono text-[11px] text-muted-foreground">
          <span>Claims platform · full-stack assessment</span>
          <span>Backend .NET 8 · Frontend Angular 17 · Events Kafka</span>
        </footer>
      </div>
    </div>
  );
}
