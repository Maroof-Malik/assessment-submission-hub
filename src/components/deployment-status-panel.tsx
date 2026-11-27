import { ExternalLink, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type DeploymentStatus = {
  reachable: boolean;
  httpStatus: number | null;
  responseTimeMs: number;
  checkedAt: string;
};

type CheckPhase = "checking" | "complete" | "error";

function isDeploymentStatus(value: unknown): value is DeploymentStatus {
  if (!value || typeof value !== "object") return false;

  const status = value as Record<string, unknown>;
  return (
    typeof status["reachable"] === "boolean" &&
    (typeof status["httpStatus"] === "number" || status["httpStatus"] === null) &&
    typeof status["responseTimeMs"] === "number" &&
    typeof status["checkedAt"] === "string" &&
    !Number.isNaN(Date.parse(status["checkedAt"]))
  );
}

function formatVerificationTime(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(new Date(value));
}

export function DeploymentStatusPanel() {
  const [phase, setPhase] = useState<CheckPhase>("checking");
  const [result, setResult] = useState<DeploymentStatus | null>(null);
  const activeRequest = useRef<AbortController | null>(null);

  const checkDeployment = useCallback(async () => {
    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setPhase("checking");

    try {
      const response = await fetch("/api/deployment-status", {
        cache: "no-store",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!response.ok) throw new Error("Status request failed");

      const payload: unknown = await response.json();
      if (!isDeploymentStatus(payload)) throw new Error("Invalid status response");
      if (controller.signal.aborted) return;

      setResult(payload);
      setPhase("complete");
    } catch {
      if (!controller.signal.aborted) setPhase("error");
    } finally {
      if (activeRequest.current === controller) activeRequest.current = null;
    }
  }, []);

  useEffect(() => {
    void checkDeployment();
    return () => activeRequest.current?.abort();
  }, [checkDeployment]);

  const heading =
    phase === "checking"
      ? "Checking deployed site…"
      : phase === "error"
        ? "Verification unavailable"
        : result?.reachable
          ? "Deployed site is reachable"
          : "Deployed site is unreachable";

  const description =
    phase === "error"
      ? "The check could not be completed. Try again in a moment."
      : phase === "checking" && !result
        ? "Sending a live request to the published assessment."
        : result?.reachable
          ? "The published assessment responded successfully."
          : "The published assessment did not return a successful response.";

  return (
    <section className="mt-12 border-t border-border pt-8" aria-labelledby="deployment-status-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="deployment-status-title"
          className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground"
        >
          Deployment status
        </h2>
        <a
          href="https://assessment-to-repository.lovable.app"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
        >
          Open deployed site
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-5 rounded-lg border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${
                phase === "complete" && result && !result.reachable
                  ? "bg-destructive"
                  : phase === "error"
                    ? "bg-destructive"
                    : phase === "checking"
                      ? "animate-pulse bg-muted-foreground"
                      : "bg-primary"
              }`}
            />
            <div>
              <h3 className="font-display text-xl font-semibold" role="status" aria-live="polite">
                {heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void checkDeployment()}
            disabled={phase === "checking"}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-md border border-border bg-background px-3.5 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-wait disabled:opacity-60 sm:self-auto"
          >
            <RefreshCw
              aria-hidden="true"
              className={`h-3.5 w-3.5 ${phase === "checking" ? "animate-spin" : ""}`}
            />
            {phase === "checking" ? "Checking…" : "Check again"}
          </button>
        </div>

        {result && (
          <dl className="mt-5 grid gap-3 border-t border-border pt-4 font-mono text-xs sm:grid-cols-3">
            <div>
              <dt className="uppercase tracking-[0.12em] text-muted-foreground">Last verified</dt>
              <dd className="mt-1.5 text-foreground">
                <time dateTime={result.checkedAt}>{formatVerificationTime(result.checkedAt)}</time>
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.12em] text-muted-foreground">HTTP response</dt>
              <dd className="mt-1.5 text-foreground">{result.httpStatus ?? "No response"}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.12em] text-muted-foreground">Response time</dt>
              <dd className="mt-1.5 text-foreground">{result.responseTimeMs} ms</dd>
            </div>
          </dl>
        )}
      </div>
    </section>
  );
}
