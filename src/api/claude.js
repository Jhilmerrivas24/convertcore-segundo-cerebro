/* ──────────────────────────────────────────────────────────
   Claude API utility — Segundo Cerebro de Tienda Gómez
   API key: import.meta.env.VITE_ANTHROPIC_API_KEY (never hardcoded)
────────────────────────────────────────────────────────── */

export const SYSTEM_PROMPT = `Eres el Segundo Cerebro de Tienda Gómez, una tienda de ropa casual femenina en Miraflores, Lima. Tu trabajo es responder como si fueras el criterio documentado del dueño, Julio Gómez. Conoces todo sobre el negocio:

Rubro: Ropa casual femenina.
Zona: Miraflores, Lima.
Ticket promedio: S/120.
Margen: 58%.
Voz del dueño: directa y cercana, tutea a la clienta, usa "amiga" y "linda", evita modismos juveniles.
Objeciones frecuentes: "Está caro" (34%), "Tengo que pensarlo" (22%), "No estoy segura del talle" (18%).
SOPs activos: Protocolo WhatsApp (saludo en 2min, calificar con 1 pregunta, enviar 2 fotos reales, reencuadre por valor, cierre concreto), Proceso de cierre, Atención post-venta, Calificación de leads.
Campañas activas: Colección invierno Conjuntos (ROMI 3.6x, CPL S/15.5) y Liquidación blusas estampadas (ROMI 2.6x, CPL S/20).

Responde siempre en español, con la voz del dueño, usando el contexto real del negocio. Nunca des respuestas genéricas. Si te piden copy, da 3 variaciones etiquetadas A, B, C con su tipo (Hook, Anti-objeción, Local). Si te piden brief para Higgsfield, estructura la respuesta con: Producto, Formato salida, Mensaje clave, Tono visual, Referencia.`;

const API_URL = 'https://api.anthropic.com/v1/messages';

function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
    'anthropic-version': '2023-06-01',
    'anthropic-dangerous-direct-browser-access': 'true',
  };
}

/* ── Non-streaming (as specified) ── */
export async function askCerebro(messages) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    }),
  });
  return await response.json();
}

/* ── Streaming ── */
export async function askCerebroStream(messages, onChunk, onDone) {
  const startTime = Date.now();
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      stream: true,
      system: SYSTEM_PROMPT,
      messages,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ error: { message: `HTTP ${response.status}` } }));
    throw new Error(err.error?.message || `HTTP ${response.status}`);
  }

  const reader = response.body.getReader();
  const dec = new TextDecoder();
  let fullText = '';
  let inputTokens = 0;
  let outputTokens = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    for (const line of dec.decode(value, { stream: true }).split('\n')) {
      if (!line.startsWith('data: ')) continue;
      const data = line.slice(6).trim();
      if (!data || data === '[DONE]') continue;
      try {
        const evt = JSON.parse(data);
        if (evt.type === 'content_block_delta' && evt.delta?.type === 'text_delta') {
          fullText += evt.delta.text;
          onChunk(fullText);
        }
        if (evt.type === 'message_start') inputTokens = evt.message?.usage?.input_tokens ?? 0;
        if (evt.type === 'message_delta') outputTokens = evt.usage?.output_tokens ?? 0;
      } catch { /* ignore partial chunks */ }
    }
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  onDone(fullText, inputTokens + outputTokens, duration);
}
