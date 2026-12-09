// Portal de clientes: endpoints reservados. Responden 501 hasta que tengan lógica (Fase 3).
const noImpl = () => new Response(JSON.stringify({ error: "no_implementado" }), {
  status: 501,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
});

export async function handleMetricas(request, env, url) { return noImpl(); }
export async function handleIngesta(request, env) { return noImpl(); }
export async function handleAuthToken(request, env) { return noImpl(); }
export async function handleGenerarToken(request, env) { return noImpl(); }
