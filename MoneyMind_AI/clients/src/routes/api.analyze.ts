import { createFileRoute } from "@tanstack/react-router";
import { analyze, type AnalyzeInput } from "@/lib/analyze";

export const Route = createFileRoute("/api/analyze")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as AnalyzeInput;
          if (
            typeof body.income !== "number" ||
            typeof body.expenses !== "number" ||
            !Array.isArray(body.subscriptions)
          ) {
            return new Response(JSON.stringify({ error: "Invalid input" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }
          const result = analyze(body);
          return Response.json(result);
        } catch (e) {
          return new Response(JSON.stringify({ error: "Bad request" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
