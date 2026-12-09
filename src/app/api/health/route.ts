// Muestra qué versión está viva (la usan los smoke tests y sirve para revisar a mano).
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({
    ok: true,
    env: process.env.VERCEL_ENV ?? "development",
    commit: process.env.VERCEL_GIT_COMMIT_SHA ?? "local",
  });
}
