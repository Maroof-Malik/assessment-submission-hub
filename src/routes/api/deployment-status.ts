import { createFileRoute } from "@tanstack/react-router";

const DEPLOYED_SITE_URL = "https://assessment-to-repository.lovable.app";
const CHECK_TIMEOUT_MS = 8_000;

export const Route = createFileRoute("/api/deployment-status")({
  server: {
    handlers: {
      GET: async () => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), CHECK_TIMEOUT_MS);
        const startedAt = Date.now();

        try {
          const response = await fetch(
            `${DEPLOYED_SITE_URL}/?deployment-check=${startedAt}`,
            {
              headers: { Accept: "text/html" },
              signal: controller.signal,
            },
          );

          if (response.body) {
            await response.body.cancel().catch(() => undefined);
          }

          return Response.json(
            {
              reachable: response.ok,
              httpStatus: response.status,
              responseTimeMs: Date.now() - startedAt,
              checkedAt: new Date().toISOString(),
            },
            { headers: { "Cache-Control": "no-store" } },
          );
        } catch {
          return Response.json(
            {
              reachable: false,
              httpStatus: null,
              responseTimeMs: Date.now() - startedAt,
              checkedAt: new Date().toISOString(),
            },
            { headers: { "Cache-Control": "no-store" } },
          );
        } finally {
          clearTimeout(timeout);
        }
      },
    },
  },
});
