export async function checkConnection() {
  const response = await fetch(
    (import.meta.env.VITE_API_BASE || "/api/v1") + "/healthz",
    { cache: "no-store", signal: AbortSignal.timeout(6000) },
  );
  if (!response.ok || (await response.json()).status !== "ready")
    throw new Error("Unavailable");
}
