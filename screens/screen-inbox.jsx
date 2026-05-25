import React, { useState, useRef, useEffect } from 'react';
import { Surface, Sidebar, TopBar } from '../shell.jsx';

const CONVOS = [
  { id: "ms", initials: "MS", name: "María Salazar",   phone: "+51 987 ··· 412 · Miraflores", msg: "Hola buenas tardes 🌸 vi el conjunto rosado en tu última historia ¿cuánto cuesta? ¿tienes en S?", time: "hace 2 min",  tone: "new" },
  { id: "lp", initials: "LP", name: "Lucía Paredes",   phone: "+51 962 ··· 088 · San Isidro",  msg: "Está caro la verdad... ¿no haces descuentito?",                                                  time: "hace 14 min", tone: "follow" },
  { id: "aq", initials: "AQ", name: "Andrea Quispe",   phone: "+51 945 ··· 233 · Surco",       msg: "Ya hice el yape, te mando el voucher 🙏",                                                        time: "hace 28 min", tone: "closed" },
  { id: "py", initials: "PY", name: "Patricia Yáñez",  phone: "+51 999 ··· 117 · Barranco",    msg: "¿Tienes en M? ¿Y en negro?",                                                                      time: "hace 41 min", tone: "new" },
  { id: "rm", initials: "RM", name: "Rocío Mendoza",   phone: "+51 933 ··· 502 · La Molina",   msg: "Lo voy a pensar y te aviso 🙏",                                                                   time: "ayer 19:08",  tone: "follow" },
];

const TONE_PILL = {
  new:    { label: "Nuevo lead",      bg: "#DBEAFE", fg: "#1E40AF" },
  follow: { label: "En seguimiento", bg: "#FFF3CD", fg: "#633806" },
  closed: { label: "Cerrado",        bg: "#DDEDDA", fg: "#27500A" },
};

const AVATAR_BG = { MS: "#0066FF", LP: "#633806", AQ: "#27500A", PY: "#5B21B6", RM: "#7E1B12" };

/* Dynamic messages and suggestions per conversation */
const MESSAGES_MAP = {
  ms: [
    { id: 1, side: "them",   text: "Hola buenas tardes 🌸 vi el conjunto rosado en tu última historia ¿cuánto cuesta? ¿tienes en S?" },
    { id: 2, side: "system", text: "14:38 · Hoy" },
    { id: 3, side: "me",     text: "Hola María 🧡 el conjunto rosado está a S/199. Tengo S, queda 1 solito. ¿Es para ti o para regalo?" },
  ],
  lp: [
    { id: 1, side: "them", text: "Hola, vi los conjuntos en tu historia 👀" },
    { id: 2, side: "them", text: "Está caro la verdad... ¿no haces descuentito?" },
  ],
  aq: [
    { id: 1, side: "me",   text: "Hola Andrea, ya está apartado para ti 💛" },
    { id: 2, side: "them", text: "Ya hice el yape, te mando el voucher 🙏" },
  ],
  py: [
    { id: 1, side: "them", text: "Hola buenas, vi tus stories" },
    { id: 2, side: "them", text: "¿Tienes en M? ¿Y en negro?" },
  ],
  rm: [
    { id: 1, side: "them", text: "Vi tus historias, me gustan los conjuntos" },
    { id: 2, side: "me",   text: "Hola linda 🧡 te paso los detalles ahora mismo" },
    { id: 3, side: "them", text: "Lo voy a pensar y te aviso 🙏" },
  ],
};

const SUGGESTIONS_MAP = {
  ms: {
    text: "Como queda solo 1 en S te mando 2 fotitos con la talla puesta en distintos cuerpos para que veas cómo cae de verdad. Si te gusta te lo aparto hasta las 8pm. ¿Pago al recibir en Miraflores te queda amiga?",
    sop:  "SOP WhatsApp · paso 3",
    prob: "87% prob. cierre",
    ctx:  "Contexto usado: stock real · SOP cierre · zona Miraflores · tono Rosa",
  },
  lp: {
    text: "Te entiendo linda. Antes que el precio mira por qué tiene ese valor — te mando fotito con la prenda puesta de verdad. Mis clientas la usan temporadas seguidas y sigue igual. ¿Cuál es tu tallita?",
    sop:  "SOP Cierre · paso 4",
    prob: "73% prob. cierre",
    ctx:  "Contexto usado: SOP objeción precio · foto con talla puesta · tono Rosa",
  },
  aq: {
    text: "Perfecto amiga recibí 💛 Te lo envío mañana antes del mediodía — te mando foto cuando salga para que sepas que está en camino.",
    sop:  "SOP Post-venta · paso 1",
    prob: "Venta confirmada",
    ctx:  "Contexto usado: SOP post-venta · confirmación de pago · zona Surco",
  },
  py: {
    text: "Tengo M en negro sí amiga, queda 1 solito. ¿Te lo aparto un ratito mientras decides? Así no se te va.",
    sop:  "SOP WhatsApp · paso 2",
    prob: "81% prob. cierre",
    ctx:  "Contexto usado: stock real · zona Barranco · urgencia de talla",
  },
  rm: {
    text: "Claro amiga, tómate tu tiempo 💛 Si quieres te lo aparto un ratito mientras decides — solo dime tu tallita para asegurarme que no se te va.",
    sop:  "SOP Seguimiento · paso 2",
    prob: "34% prob. recuperación",
    ctx:  "Contexto usado: SOP seguimiento · plantilla cierre #2 · zona La Molina",
  },
};

function ScreenInbox({ onNav }) {
  const [selected, setSelected] = useState("ms");
  const [messages, setMessages] = useState(MESSAGES_MAP["ms"]);
  const [usedResponse, setUsedResponse] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    setMessages(MESSAGES_MAP[selected] || []);
    setUsedResponse(false);
  }, [selected]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const convo    = CONVOS.find(c => c.id === selected) || CONVOS[0];
  const suggest  = SUGGESTIONS_MAP[selected] || SUGGESTIONS_MAP.ms;

  function handleUseResponse() {
    setMessages(msgs => [
      ...msgs,
      { id: Date.now(), side: "me", text: suggest.text },
    ]);
    setUsedResponse(true);
  }

  return (
    <Surface>
      <Sidebar active="inbox" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          crumbs={["ws.tienda-gomez", "Inbox WhatsApp"]}
          right={
            <>
              <span style={{ background: "#DDEDDA", color: "#27500A", fontSize: 11, padding: "3px 10px", borderRadius: 4, fontWeight: 500 }}>
                ● WhatsApp Business API · conectado
              </span>
              <button style={outBtn}>Filtros</button>
            </>
          }
        />

        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* ── Left panel ── */}
          <div style={{ width: 320, flexShrink: 0, borderRight: "1px solid #E9E9E7", display: "flex", flexDirection: "column", background: "#fff" }}>
            {/* Stats row */}
            <div style={{ padding: "12px 16px", borderBottom: "1px solid #E9E9E7" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#37352F", marginBottom: 10 }}>
                Inbox WhatsApp — Resumen
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 10px" }}>
                <Stat k="Conv. abiertas" v="12" />
                <Stat k="Sin resp. >1h"  v="3" vColor="#7E1B12" />
                <Stat k="Tasa respuesta" v="92%" vColor="#27500A" />
                <Stat k="SLA promedio"   v="4m 12s" />
              </div>
            </div>

            {/* Conversation list */}
            <div style={{ flex: 1, overflow: "auto" }}>
              {CONVOS.map(c => {
                const pill     = TONE_PILL[c.tone];
                const isActive = c.id === selected;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelected(c.id)}
                    style={{
                      all: "unset", display: "flex", gap: 10, padding: "12px 16px",
                      borderBottom: "1px solid #F0EFED", cursor: "pointer", width: "100%",
                      boxSizing: "border-box",
                      background: isActive ? "#EFF6FF" : "#fff",
                    }}
                  >
                    <span style={{
                      width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                      background: AVATAR_BG[c.initials] || "#37352F",
                      color: "#fff", fontSize: 11, fontWeight: 700,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--mono)",
                    }}>{c.initials}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 2 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: "#37352F" }}>{c.name}</span>
                        <span style={{ fontSize: 10.5, color: "#9B9A97", fontFamily: "var(--mono)", flexShrink: 0 }}>{c.time}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "#9B9A97", fontFamily: "var(--mono)", marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.phone}</div>
                      <div style={{ fontSize: 12, color: "#6B6B6B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: 5 }}>{c.msg}</div>
                      <span style={{ background: pill.bg, color: pill.fg, fontSize: 10.5, padding: "1px 7px", borderRadius: 4, fontWeight: 500 }}>
                        ● {pill.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Right: conversation ── */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "#fff" }}>
            {/* Header */}
            <div style={{ padding: "10px 20px", borderBottom: "1px solid #E9E9E7", display: "flex", alignItems: "center", gap: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#37352F" }}>{convo.name}</div>
                <div style={{ fontSize: 11, color: "#9B9A97", fontFamily: "var(--mono)" }}>{convo.phone}</div>
              </div>
              <div style={{ flex: 1 }} />
              <span style={{ background: "#DDEDDA", color: "#27500A", fontSize: 11, padding: "3px 10px", borderRadius: 4 }}>
                WhatsApp Business API · conectado
              </span>
            </div>

            {/* Chat area */}
            <div style={{ flex: 1, overflow: "auto", background: "#E5DDD5", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 6 }}>
              {messages.map(m => {
                if (m.side === "system") {
                  return (
                    <div key={m.id} style={{ textAlign: "center", fontSize: 11, color: "#6B6B6B", margin: "8px 0", background: "rgba(255,255,255,0.5)", borderRadius: 8, padding: "3px 10px", alignSelf: "center" }}>
                      {m.text}
                    </div>
                  );
                }
                return <Bubble key={m.id} side={m.side}>{m.text}</Bubble>;
              })}
              <div ref={chatEndRef} />
            </div>

            {/* AI suggestion panel */}
            <div style={{ background: "#fff", borderTop: "1px solid #E9E9E7", padding: "14px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ background: "#EDE9FE", color: "#5B21B6", fontSize: 11, padding: "2px 8px", borderRadius: 4, fontWeight: 500 }}>
                  ✦ {suggest.sop}
                </span>
                <span style={{ fontSize: 11, color: "#9B9A97", fontFamily: "var(--mono)" }}>{suggest.prob}</span>
                {usedResponse && (
                  <span style={{ fontSize: 11, color: "#27500A", fontFamily: "var(--mono)", marginLeft: "auto" }}>
                    ✓ Respuesta enviada
                  </span>
                )}
              </div>
              <div style={{ background: "#F7F6F3", borderRadius: 6, padding: "10px 14px", fontSize: 13, color: "#37352F", lineHeight: 1.65, marginBottom: 10 }}>
                "{suggest.text}"
              </div>
              <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                <button
                  onClick={handleUseResponse}
                  disabled={usedResponse}
                  style={{
                    background: usedResponse ? "#E9E9E7" : "#0066FF",
                    color: usedResponse ? "#9B9A97" : "#fff",
                    border: "none", borderRadius: 4, padding: "6px 14px",
                    fontSize: 12.5, fontWeight: 500,
                    cursor: usedResponse ? "default" : "pointer",
                  }}
                >
                  {usedResponse ? "✓ Enviado" : "✓ Usar respuesta"}
                </button>
                <button style={outBtn}>✎ Editar</button>
                <button style={outBtn}>↺ Regenerar</button>
                <div style={{ flex: 1 }} />
                <button style={{ ...outBtn, color: "#9B9A97" }}>Archivar</button>
              </div>
              <div style={{ fontSize: 11, color: "#9B9A97" }}>
                {suggest.ctx}
              </div>
            </div>

            {/* Bottom callout */}
            <div style={{ background: "#DDEDDA", padding: "8px 20px", display: "flex", gap: 8, alignItems: "flex-start" }}>
              <span style={{ fontSize: 13 }}>⚡</span>
              <span style={{ fontSize: 11.5, color: "#27500A", lineHeight: 1.5 }}>
                <b>3 seguimientos automáticos enviados hoy.</b> Leads sin respuesta 24h — plantilla cierre #2 en voz de Rosa.
              </span>
            </div>
          </div>
        </div>
      </div>
    </Surface>
  );
}

function Stat({ k, v, vColor }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--mono)" }}>{k}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: vColor || "#37352F", fontFamily: "var(--mono)", marginTop: 1 }}>{v}</div>
    </div>
  );
}

function Bubble({ side, children }) {
  const me = side === "me";
  return (
    <div style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start" }}>
      <div style={{
        maxWidth: "70%",
        background: me ? "#DCF8C6" : "#FFFFFF",
        borderRadius: me ? "8px 8px 0 8px" : "0 8px 8px 8px",
        padding: "7px 12px",
        fontSize: 13.5, lineHeight: 1.55, color: "#37352F",
        boxShadow: "0 1px 1px rgba(0,0,0,0.08)",
      }}>
        {children}
      </div>
    </div>
  );
}

const outBtn = {
  background: "transparent", border: "1px solid #E9E9E7",
  borderRadius: 4, padding: "5px 12px", fontSize: 12,
  color: "#37352F", cursor: "pointer",
};

export { ScreenInbox };
