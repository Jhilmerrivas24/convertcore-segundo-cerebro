import React, { useState } from 'react';
import {
  Surface, Sidebar, TopBar, NotionPage, PageTitle,
  PropertiesRow, StatusPill, NotionCallout,
} from '../shell.jsx';

const SOPS = [
  {
    id: "wa",
    emoji: "📱",
    title: "Protocolo WhatsApp — respuesta a consultas",
    meta: "5 pasos · usado 47×/mes · tasa cierre 18%",
    steps: [
      {
        n: 1,
        title: "Responder en menos de 2 minutos",
        desc: "Si no puedo, mando un \"Hola amiga ya te atiendo en un momentito 💛\" para que sepa que la vi — no puede quedar en visto.",
      },
      {
        n: 2,
        title: "Preguntarle para qué es — eso me dice todo",
        desc: "\"¿Es para ti amorcito o lo estás buscando para regalar?\" — esa pregunta me dice el presupuesto, la urgencia, y si es para ella o para impresionar a alguien.",
      },
      {
        n: 3,
        title: "Mandar 2 fotos reales con la prenda puesta",
        desc: "Nunca del catálogo. Siempre con modelo real — a veces yo misma. Con luz natural, no de estudio. Las clientas necesitan ver cómo queda de verdad.",
      },
      {
        n: 4,
        title: "Si dice que está caro — no defender el precio",
        desc: "Preguntar la talla primero. Mandar foto adicional. Ofrecer apartar hasta hora específica. Eso cierra el 73% de esas objeciones sin bajar precio.",
      },
      {
        n: 5,
        title: "Cerrar con acción concreta y hora específica",
        desc: "\"Te lo aparto hasta las 7pm ¿te queda bien?\" — siempre con hora. Nunca dejar la conversación abierta ni decir \"avísame cuando puedas\".",
      },
    ],
    note: "💡 Este SOP alimenta al Segundo Cerebro · usado en 12 respuestas hoy · 📍 Extraído del minuto 34:12 del onboarding — Rosa: \"Esto es lo que hago siempre aunque no lo tenga escrito en ningún lado.\"",
  },
  {
    id: "cierre",
    emoji: "🎯",
    title: "Proceso de cierre de ventas",
    meta: "6 pasos · incluye guión anti-objeción",
    steps: [],
  },
  {
    id: "postventa",
    emoji: "📦",
    title: "Atención post-venta",
    meta: "4 pasos · cambio sin preguntas dentro de 7 días",
    steps: [],
  },
  {
    id: "calificacion",
    emoji: "🔍",
    title: "Calificación de leads",
    meta: "Score 1–5 según ticket esperado, urgencia y zona",
    steps: [],
  },
];

function ScreenSops({ onNav }) {
  const [expanded, setExpanded] = useState({ wa: true });
  const toggle = id => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <Surface>
      <Sidebar active="sops" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          crumbs={["ws.tienda-gomez", "SOPs"]}
          right={<button style={outBtn}>+ Nuevo SOP</button>}
        />
        <NotionPage>
          <PageTitle
            emoji="📋"
            title="SOPs de Conversión — Activos"
            subtitle="Procedimientos operativos del negocio · documentados con Rosa en el onboarding"
          />
          <PropertiesRow items={[
            { label: "CLIENTE",             value: "Tienda Gómez" },
            { label: "ORIGEN",              value: "Extraídos del onboarding Loom · 22 may" },
            { label: "PROCESADOS POR",      value: "Claude API · transcripción" },
            { label: "VALIDADOS POR",       value: "Rosa Gómez · 23 may" },
          ]} />

          {/* ── Toggles ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {SOPS.map(sop => (
              <div key={sop.id} style={{ borderRadius: 4, border: "1px solid #F0EFED" }}>
                <button
                  onClick={() => toggle(sop.id)}
                  style={{
                    all: "unset", display: "flex", alignItems: "center", gap: 8,
                    width: "100%", boxSizing: "border-box",
                    padding: "10px 14px", cursor: "pointer",
                    background: expanded[sop.id] ? "#FAFAF9" : "#fff",
                    borderRadius: expanded[sop.id] ? "4px 4px 0 0" : 4,
                  }}
                >
                  <span style={{ fontSize: 12, color: "#9B9A97", transform: expanded[sop.id] ? "rotate(90deg)" : "none", display: "inline-block", transition: "transform 0.15s", flexShrink: 0 }}>▶</span>
                  <span style={{ fontSize: 14 }}>{sop.emoji}</span>
                  <span style={{ fontSize: 13.5, fontWeight: 500, color: "#37352F", flex: 1 }}>{sop.title}</span>
                  <span style={{ fontSize: 11, color: "#9B9A97", fontFamily: "var(--mono)" }}>{sop.meta}</span>
                  <StatusPill tone="green" dot>Activo</StatusPill>
                </button>

                {expanded[sop.id] && (
                  <div style={{ borderTop: "1px solid #F0EFED", padding: "16px 20px 16px 38px" }}>
                    {sop.steps.length > 0 ? (
                      <>
                        <ol style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: 14 }}>
                          {sop.steps.map(step => (
                            <li key={step.n} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                              <span style={{
                                width: 22, height: 22, borderRadius: "50%",
                                background: "#37352F", color: "#fff",
                                fontSize: 11, fontWeight: 700,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                flexShrink: 0, marginTop: 1,
                              }}>{step.n}</span>
                              <div>
                                <div style={{ fontSize: 13.5, fontWeight: 500, color: "#37352F", marginBottom: 3 }}>{step.title}</div>
                                <div style={{ fontSize: 12.5, color: "#6B6B6B", lineHeight: 1.55 }}>{step.desc}</div>
                              </div>
                            </li>
                          ))}
                        </ol>
                        <NotionCallout icon="💡" borderColor="#27500A" bg="#DDEDDA">
                          {sop.note}
                        </NotionCallout>
                      </>
                    ) : (
                      <div style={{ fontSize: 13, color: "#9B9A97", fontStyle: "italic" }}>
                        Contenido en preparación con Rosa.
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </NotionPage>
      </div>
    </Surface>
  );
}

const outBtn = {
  background: "transparent", border: "1px solid #E9E9E7",
  borderRadius: 4, padding: "4px 12px", fontSize: 12,
  color: "#37352F", cursor: "pointer",
};

export { ScreenSops };
