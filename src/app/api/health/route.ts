// Usado por los smoke tests y el canary para confirmar qué versión está viva.
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({
    ok: true,
    env: process.env.VERCEL_ENV ?? "development",
    commit: process.env.VERCEL_GIT_COMMIT_SHA ?? "local",
  });
}
