import React, { useState, useRef, useEffect } from 'react';
import { Surface, Sidebar, TopBar } from '../shell.jsx';
import { useApp } from '../src/AppContext.jsx';
import { askCerebroStream } from '../src/api/claude.js';

/* ── Suggestion chips — label shown, msg sent ── */
const SUGGESTIONS = [
  {
    label: "¿Qué copy uso para el finde?",
    msg:   "¿Qué copy uso para el anuncio de este finde? Quiero mover los conjuntos de invierno, tengo presupuesto S/120.",
  },
  {
    label: "¿Cómo respondo que está caro?",
    msg:   "¿Cómo le respondo a alguien que me dice que está caro?",
  },
  {
    label: "Genera brief para Higgsfield",
    msg:   "Genera un brief creativo para Higgsfield",
  },
  {
    label: "¿Cómo cierro a alguien que lo piensa?",
    msg:   "¿Cómo cierro a alguien que dice que tiene que pensarlo?",
  },
];

/* ── Markdown renderer (bold + line breaks) ── */
function renderMd(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br />');
}

/* ── Demo mode responses — Rosa's real voice ── */
const DEMO = {
  copy: `Buenísimo amiga, con S/120 te armo algo que va a jalar bien. Te doy tres opciones para que pruebes cuál te funciona mejor:

**A · LA AMIGA QUE TE AVISA 🧣**
"Amiga este finde armo tu look de invierno sin gastar de más 🧣 Conjuntos de tela peinada desde S/119 — te los entrego en Miraflores el mismo día. Escríbeme antes que se acaban 💛"

**B · LA QUE NO BAJA PRECIO 💪**
"Sí hay opciones más baratas. Ninguna te dura tres inviernos. Conjuntos en tela peinada, costura reforzada, tallas XS-XL. Esta semana dos prendas a S/199. Pruébalos antes de pagar."

**C · PARA TU ZONA 📍**
"Si vives por Miraflores y quieres abrigarte sin gastar un ojo de la cara — este post es para ti. Conjuntos pensados para el frío de Lima, no el de catálogo. Delivery gratis en el distrito 💛"

¿Cuál te llama más? Puedo ajustarla o mezclamos partes de las tres.`,

  objecion: `Cuando te digan eso amiga, no te pongas a defender el precio directo — eso nunca funciona. Esto es lo que yo haría:

Primero pregúntale su talla: "Ay amiga entiendo, cuéntame ¿qué tallita usas?" — eso la engancha en el proceso sin que sienta presión.

Luego mándale foto real: no del catálogo, sino con la prenda puesta de verdad en un cuerpo real parecido al suyo.

Y cierra con urgencia suave: "Te lo aparto hasta las 7pm si quieres — así lo piensas tranquila y no te quedas sin el tuyo."

Casi siempre cuando dicen "está caro" es porque no han visto la prenda de cerca. La foto cierra eso sola. 📍 SOP WhatsApp · paso 3`,

  brief: `Perfecto amiga, acá te armo el brief para Higgsfield:

**Producto:** Conjuntos invierno (chaqueta + pantalón tela peinada) · temporada mayo–julio 2026

**Formato salida:** Reel 9:16 (principal) · Feed 1:1 · Story 9:16 · Banner 1.91:1

**Mensaje clave:** Look completo de finde, sin descuento agresivo. Valor por durabilidad y estilo real de Lima invierno.

**Tono visual:** Cálido, luz natural Lima invierno, tomas medias y close de tela. Evitar estudio blanco o look internacional.

**Referencia:** Tienda Gómez · catálogo abril 2026 (#REF-04-118) · modelo real, no stock photo.

**Música sugerida:** Tranquila, no urbana. Lima casual femenino.`,

  piensa: `Con las que dicen eso amiga, no presiones ni desaparezcas — eso las perdemos seguro. Esto es lo que funciona:

Respóndele rápido y sin presión: "Claro amiga, tómate tu tiempo. Si quieres te lo aparto un ratito mientras decides — solo dime tu tallita para asegurarte que no se te va."

Eso hace dos cosas: le das espacio (no se siente presionada) y le preguntas la talla (ya está medio adentro del proceso).

Si en 2-3 horas no responde, mándale un fotito: "Mira amiga, te mando esta foto para que veas cómo queda con cuerpo real — por si ayuda para decidir 💛"

Y si al día siguiente sigue sin responder, el sistema le manda el seguimiento automático con plantilla cierre #2 — así tú ya no tienes que estar pendiente.

📍 SOP Seguimiento · paso 2 · 22% de recuperación en 24h`,

  analisis: `Análisis del mes en curso (1–22 mayo 2026):

**Colección invierno · Conjuntos** — ROMI 3.6× · CPL S/15.5 · 31 leads · 7 conversiones
✅ Por encima del objetivo 2.5×. Copy A ganando 51/49 vs B. Mantener presupuesto S/480.
Próxima optimización: escalar A con nueva audiencia lookalike, pausar B.

**Liquidación blusas estampadas** — ROMI 2.6× · CPL S/20 · 16 leads · 4 conversiones
⚠️ CTR bajando 2 días seguidos. Creativo cansado o audiencia saturada.
Acción urgente: revisar frecuencia. Si >2.5, rotar creativo esta semana.

**Resumen:** Inversión S/800 / S/1,200 · ingresos atribuidos S/2,560 · ROMI general 3.2×

El presupuesto restante (S/400) lo reservaría para Día de la Madre si el CTR de Liquidación no recupera en 48h.`,
};

function getDemoResponse(text) {
  const t = text.toLowerCase();
  if (t.includes('brief') || t.includes('higgsfield'))                          return DEMO.brief;
  if (t.includes('piensa') || t.includes('pensarlo') || t.includes('pensando')) return DEMO.piensa;
  if (t.includes('caro') || t.includes('descuento') || t.includes('objeción'))  return DEMO.objecion;
  if (t.includes('campaña') || t.includes('rendimiento') || t.includes('análisis')) return DEMO.analisis;
  return DEMO.copy;
}

function detectResponse(content) {
  const lower = content.toLowerCase();
  const hasBrief = lower.includes('formato salida') || lower.includes('mensaje clave');
  const hasCopy  = /\*\*[ABC] ·/.test(content) || /\*\*[ABC] —/.test(content);
  return { hasBrief, hasCopy };
}

/* ── Main screen ── */
function ScreenCerebro({ onNav }) {
  const { setGeneratedBrief } = useApp();
  const [apiMessages, setApiMessages] = useState([]);
  const [display, setDisplay]         = useState([]);
  const [input, setInput]             = useState('');
  const [loading, setLoading]         = useState(false);
  const [streaming, setStreaming]     = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [display, streaming, loading]);

  const addMessage = (msg) => setDisplay(prev => [...prev, msg]);

  const sendMessage = async (text) => {
    const content = text.trim();
    if (!content || loading) return;

    setInput('');
    setLoading(true);
    setStreaming('');

    const userId = Date.now();
    addMessage({ id: userId, role: 'user', content });

    const newApi = [...apiMessages, { role: 'user', content }];
    setApiMessages(newApi);

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

    if (!apiKey) {
      /* Demo mode — simulate streaming word by word */
      const demoText = getDemoResponse(content);
      const words = demoText.split(' ');
      let i = 0;
      while (i < words.length) {
        await new Promise(r => setTimeout(r, 18));
        setStreaming(words.slice(0, i + 6).join(' '));
        i += 6;
      }
      setStreaming('');
      const { hasBrief, hasCopy } = detectResponse(demoText);
      addMessage({
        id: Date.now(), role: 'assistant', content: demoText,
        meta: { tokens: 274, time: '0.8', model: 'demo-mode' },
        hasBrief, hasCopy,
      });
      setApiMessages(prev => [...prev, { role: 'assistant', content: demoText }]);
      setLoading(false);
      return;
    }

    /* Real streaming API call */
    try {
      await askCerebroStream(
        newApi,
        (partial) => setStreaming(partial),
        (fullText, tokens, duration) => {
          setStreaming('');
          const { hasBrief, hasCopy } = detectResponse(fullText);
          addMessage({
            id: Date.now(), role: 'assistant', content: fullText,
            meta: { tokens, time: duration, model: 'claude-sonnet-4-5' },
            hasBrief, hasCopy,
          });
          setApiMessages(prev => [...prev, { role: 'assistant', content: fullText }]);
          setLoading(false);
        }
      );
    } catch (err) {
      console.error('Claude API error:', err);
      setStreaming('');
      addMessage({
        id: Date.now(), role: 'assistant',
        content: `Error al conectar con Claude API: ${err.message}.\n\nVerifica que VITE_ANTHROPIC_API_KEY esté configurada en el archivo .env`,
        meta: { error: true },
      });
      setLoading(false);
    }
  };

  const handleBriefNav = (content) => {
    setGeneratedBrief(content);
    onNav('contenido');
  };

  return (
    <Surface>
      <Sidebar active="cerebro" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          crumbs={["ws.tienda-gomez", "Segundo Cerebro"]}
          right={
            <>
              <span style={{ background: "#EDE9FE", color: "#5B21B6", fontSize: 11, padding: "3px 10px", borderRadius: 4, fontWeight: 500 }}>
                ● Powered by Claude API
              </span>
              <button style={outBtn}>Historial</button>
              <span style={{ fontSize: 11, color: "#27500A", fontFamily: "var(--mono)" }}>● Sync 08:00</span>
            </>
          }
        />

        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* ── Left context panel ── */}
          <aside style={{ width: 280, flexShrink: 0, borderRight: "1px solid #E9E9E7", background: "#fff", overflow: "auto", padding: "20px 0" }}>
            <div style={ctxLabel}>CONTEXTO CARGADO</div>
            <CtxSection>
              <CtxRow k="Dueña"        v="Rosa Gómez · 38 años" />
              <CtxRow k="Zona"         v="Miraflores, Lima" />
              <CtxRow k="Ticket prom." v="S/ 120" />
              <CtxRow k="Margen"       v="58%" />
            </CtxSection>
            <div style={ctxLabel}>VOZ DEL NEGOCIO</div>
            <CtxSection>
              <CtxRow k="Voz"  v="Directa · Cálida · De frente" />
              <CtxRow k=""     v='"Amiga", "linda", "amorcito"' />
              <CtxRow k=""     v="Diminutivos naturales 💛" />
            </CtxSection>
            <div style={ctxLabel}>OBJECIONES FRECUENTES</div>
            <div style={{ padding: "8px 16px 16px", display: "flex", flexWrap: "wrap", gap: 5 }}>
              <ObjecionPill t="Está caro" p="34%" />
              <ObjecionPill t="Tengo que pensarlo" p="22%" />
              <ObjecionPill t="No estoy segura del talle" p="18%" />
            </div>

            {/* ORIGEN DEL CONTEXTO */}
            <div style={ctxLabel}>ORIGEN DEL CONTEXTO</div>
            <div style={{ borderTop: "1px solid #F0EFED", padding: "10px 16px 6px" }}>
              <OriginRow icon="🎥" text="Sesión Loom · 22 may · 1h 58min" />
              <OriginRow icon="🤖" text="847 fragmentos procesados por Claude API" />
              <OriginRow icon="🔄" text="Última actualización: hoy desde esta conversación" />
            </div>
            <div style={{ padding: "4px 16px 16px", fontSize: 11.5, color: "#9B9A97", lineHeight: 1.55, fontStyle: "italic" }}>
              Este contexto no fue escrito manualmente — fue construido escuchando a Rosa hablar de su negocio.
            </div>
          </aside>

          {/* ── Chat area ── */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
            {/* Title */}
            <div style={{ padding: "20px 48px 14px", borderBottom: "1px solid #F0EFED", flexShrink: 0 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#37352F", letterSpacing: "-0.015em" }}>
                🧠 Segundo Cerebro — Tienda Gómez
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflow: "auto", padding: "24px 48px" }}>
              <div style={{ maxWidth: 680, margin: "0 auto" }}>

                {display.length === 0 && !loading && (
                  <div style={{ textAlign: "center", padding: "40px 0", color: "#9B9A97", fontSize: 13 }}>
                    Usa una sugerencia abajo o escribe tu pregunta para empezar.
                  </div>
                )}

                {display.map(msg => (
                  <ChatBubble key={msg.id} msg={msg} onBriefNav={handleBriefNav} onCopyNav={() => onNav('campanas')} />
                ))}

                {/* Streaming bubble */}
                {streaming && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 16 }}>
                    <div style={{ background: "#F0F0F0", borderRadius: "4px 18px 18px 18px", padding: "14px 16px", maxWidth: "88%" }}>
                      <div
                        dangerouslySetInnerHTML={{ __html: renderMd(streaming) + '<span style="display:inline-block;width:2px;height:14px;background:#9B9A97;margin-left:3px;vertical-align:middle;animation:blink 0.8s infinite"></span>' }}
                        style={{ fontSize: 14, color: "#37352F", lineHeight: 1.6 }}
                      />
                    </div>
                  </div>
                )}

                {/* Loading dots */}
                {loading && !streaming && (
                  <div style={{ display: "flex", gap: 5, padding: "12px 16px", background: "#F0F0F0", borderRadius: "4px 18px 18px 18px", width: "fit-content", marginBottom: 16 }}>
                    {[0, 1, 2].map(i => (
                      <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "#9B9A97", display: "inline-block", animation: `bounce 1.2s ${i * 0.2}s infinite` }} />
                    ))}
                  </div>
                )}

                <div ref={endRef} />
              </div>
            </div>

            {/* ── Input area ── */}
            <div style={{ borderTop: "1px solid #E9E9E7", padding: "12px 48px 16px", flexShrink: 0 }}>
              <div style={{ maxWidth: 680, margin: "0 auto" }}>
                {/* Suggestion chips */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                  {SUGGESTIONS.map(s => (
                    <button
                      key={s.label}
                      onClick={() => sendMessage(s.msg)}
                      disabled={loading}
                      style={{
                        background: "transparent", border: "1px solid #E9E9E7",
                        borderRadius: 20, padding: "4px 12px",
                        fontSize: 12, color: "#6B6B6B",
                        cursor: loading ? "not-allowed" : "pointer",
                        opacity: loading ? 0.5 : 1,
                      }}
                    >{s.label}</button>
                  ))}
                </div>
                {/* Text input */}
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
                    placeholder="Pregúntale a tu segundo cerebro..."
                    disabled={loading}
                    style={{
                      flex: 1, border: "1px solid #E9E9E7",
                      borderRadius: 8, padding: "10px 14px",
                      fontSize: 14, color: "#37352F",
                      background: loading ? "#FAFAF9" : "#fff",
                    }}
                  />
                  <button
                    onClick={() => sendMessage(input)}
                    disabled={loading}
                    style={{
                      background: loading ? "#C2C0BD" : "#0066FF",
                      color: "#fff", border: "none", borderRadius: 8,
                      padding: "0 22px", fontSize: 14, fontWeight: 500,
                      cursor: loading ? "not-allowed" : "pointer",
                    }}
                  >
                    {loading ? "..." : "Enviar"}
                  </button>
                </div>
                <div style={{ textAlign: "center", marginTop: 8, fontSize: 12, color: "#9B9A97", fontStyle: "italic" }}>
                  Este sistema conoce tu negocio. Responde con el criterio de Rosa, no con respuestas genéricas.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
}

/* ── Chat bubble ── */
function ChatBubble({ msg, onBriefNav, onCopyNav }) {
  const [copied, setCopied] = useState(false);

  if (msg.role === 'user') {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <div style={{
          background: "#0066FF", color: "#fff",
          borderRadius: "18px 18px 4px 18px",
          padding: "10px 16px", maxWidth: "65%",
          fontSize: 14, lineHeight: 1.55,
        }}>
          {msg.content}
        </div>
      </div>
    );
  }

  function handleCopy() {
    navigator.clipboard?.writeText(msg.content).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 20, alignItems: "flex-start" }}>
      <div style={{ background: "#F0F0F0", borderRadius: "4px 18px 18px 18px", padding: "14px 16px", maxWidth: "88%" }}>
        <div
          dangerouslySetInnerHTML={{ __html: renderMd(msg.content) }}
          style={{ fontSize: 14, color: "#37352F", lineHeight: 1.65 }}
        />

        {/* Action buttons row */}
        {!msg.meta?.error && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 10, paddingTop: 10, borderTop: "1px solid #D0D0CF" }}>
            <QuickBtn onClick={handleCopy}>{copied ? "✓ Copiado" : "📋 Copiar"}</QuickBtn>
            <QuickBtn onClick={onCopyNav}>📣 Usar en campaña</QuickBtn>
            <QuickBtn onClick={() => onBriefNav(msg.content)}>🎨 Brief para Higgsfield</QuickBtn>
            <QuickBtn>↺ Regenerar</QuickBtn>

            {/* Nav shortcuts */}
            {msg.hasBrief && (
              <QuickBtn purple onClick={() => onBriefNav(msg.content)}>✦ Ver en Contenido IA</QuickBtn>
            )}
            {msg.hasCopy && (
              <QuickBtn blue onClick={onCopyNav}>✦ Usar copy en campaña</QuickBtn>
            )}
          </div>
        )}
      </div>
      {msg.meta && !msg.meta.error && (
        <div style={{ fontSize: 11, color: "#9B9A97", fontFamily: "var(--mono)", paddingLeft: 8 }}>
          {msg.meta.model} · {msg.meta.tokens} tokens · {msg.meta.time}s
        </div>
      )}
    </div>
  );
}

function QuickBtn({ children, onClick, purple, blue }) {
  const bg = purple ? "#EDE9FE" : blue ? "#DBEAFE" : "#fff";
  const fg = purple ? "#5B21B6" : blue ? "#1E40AF" : "#6B6B6B";
  const br = purple ? "none" : blue ? "none" : "1px solid #D0D0CF";
  return (
    <button
      onClick={onClick}
      style={{
        background: bg, color: fg, border: br,
        borderRadius: 4, padding: "3px 9px",
        fontSize: 11.5, fontWeight: (purple || blue) ? 500 : 400,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

/* ── Context panel primitives ── */
const ctxLabel = {
  fontSize: 10, color: "#9B9A97", textTransform: "uppercase",
  letterSpacing: "0.08em", fontFamily: "var(--mono)",
  padding: "12px 16px 4px",
};

function CtxSection({ children }) {
  return (
    <div style={{ borderTop: "1px solid #F0EFED", borderBottom: "1px solid #F0EFED", marginBottom: 4 }}>
      {children}
    </div>
  );
}

function CtxRow({ k, v }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 8, padding: "6px 16px", borderBottom: "1px solid #F7F6F3" }}>
      <span style={{ fontSize: 12, color: "#9B9A97" }}>{k}</span>
      <span style={{ fontSize: 12, color: "#37352F" }}>{v}</span>
    </div>
  );
}

function OriginRow({ icon, text }) {
  return (
    <div style={{ display: "flex", gap: 7, alignItems: "flex-start", padding: "3px 0" }}>
      <span style={{ fontSize: 13, flexShrink: 0 }}>{icon}</span>
      <span style={{ fontSize: 12, color: "#6B6B6B", lineHeight: 1.5 }}>{text}</span>
    </div>
  );
}

function ObjecionPill({ t, p }) {
  return (
    <span style={{ background: "#FFF3CD", color: "#633806", fontSize: 11, padding: "2px 8px", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 4 }}>
      {t} <span style={{ fontFamily: "var(--mono)", fontSize: 10.5 }}>{p}</span>
    </span>
  );
}

const outBtn = {
  background: "transparent", border: "1px solid #E9E9E7",
  borderRadius: 4, padding: "4px 10px", fontSize: 12,
  color: "#6B6B6B", cursor: "pointer",
};

export { ScreenCerebro };
