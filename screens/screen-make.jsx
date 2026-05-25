import React from 'react';
import { Surface, Sidebar } from '../shell.jsx';

/* ── Make.com dark canvas ── */

const R = 28; // node radius

const NODES = [
  { id: "n1", x: 82,  y: 160, label: "Nuevo lead",      sub: "Meta Ads · webhook",   icon: "WH", color: "#1877F2" },
  { id: "n2", x: 210, y: 160, label: "Lead válido",      sub: "Filtro condicional",   icon: "IF", color: "#666"    },
  { id: "n3", x: 338, y: 160, label: "Registrar lead",   sub: "Notion DB · CRM",      icon: "DB", color: "#666"    },
  { id: "n4", x: 466, y: 160, label: "Generar mensaje",  sub: "Claude API · sonnet",  icon: "AI", color: "#6B47DC" },
  { id: "n5", x: 466, y: 288, label: "2° seguimiento",   sub: "Claude API + WhatsApp", icon: "AI", color: "#6B47DC" },
  { id: "n6", x: 610, y: 288, label: "¿Respondió?",      sub: "Condicional 24h",      icon: "?",  color: "#E07B39" },
  { id: "n7", x: 754, y: 160, label: "Actualizar estado", sub: "Notion DB · CRM",     icon: "DB", color: "#666"    },
];

function ScreenMake({ onNav }) {
  return (
    <Surface>
      <Sidebar active="make" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "#1C1C1E" }}>

        {/* ── Top bar ── */}
        <div style={{ height: 44, flexShrink: 0, background: "#2C2C2A", borderBottom: "1px solid #3A3A38", display: "flex", alignItems: "center", padding: "0 20px", gap: 10 }}>
          <span style={{ fontSize: 12, color: "#666" }}>Flujos automatización</span>
          <span style={{ color: "#444", fontSize: 12 }}>/</span>
          <span style={{ fontSize: 12, fontWeight: 500, color: "#EBEBEB" }}>Adquisición — ConvertCore</span>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 11, color: "#4CAF7D", display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4CAF7D" }} />
            En ejecución · 47 leads procesados hoy
          </span>
          <button style={darkBtn}>Logs</button>
          <button style={{ ...darkBtn, background: "#0066FF", color: "#fff", border: "none" }}>▶ Ejecutar</button>
          <span style={{ fontSize: 11, color: "#4CAF7D", fontFamily: "var(--mono)" }}>● Sync 08:00</span>
        </div>

        {/* ── Info bar ── */}
        <div style={{ padding: "5px 20px", background: "#252523", borderBottom: "1px solid #3A3A38" }}>
          <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "#555" }}>
            Flujo: Adquisición — ConvertCore · v3.4 · Ejecuciones: 1,284 · Éxito: 98.7% · Última corrida hace 14s · Próxima: continua
          </span>
        </div>

        {/* ── Canvas + Right panel ── */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

          {/* Canvas */}
          <div style={{ flex: 1, overflow: "auto", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg
              viewBox="0 0 880 380"
              width="880"
              height="380"
              style={{ display: "block", overflow: "visible" }}
            >
              <rect width="880" height="380" fill="#1C1C1E" rx="0" />

              {/* ── Arrow connections ── */}
              <defs>
                <marker id="arr-make" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M 0 0 L 7 3.5 L 0 7 Z" fill="#555" />
                </marker>
              </defs>
              <g stroke="#555" strokeWidth="1.5" fill="none" markerEnd="url(#arr-make)">
                {/* N1→N2 */}
                <line x1={82+R} y1={160} x2={210-R} y2={160} />
                {/* N2→N3 */}
                <line x1={210+R} y1={160} x2={338-R} y2={160} />
                {/* N3→N4 */}
                <line x1={338+R} y1={160} x2={466-R} y2={160} />
                {/* N4 down→N5 */}
                <line x1={466} y1={160+R} x2={466} y2={288-R} />
                {/* N5→N6 */}
                <line x1={466+R} y1={288} x2={610-R} y2={288} />
                {/* N6 YES → N7 (curve up-right) */}
                <path d={`M ${610+R} ${288-16} C 690 ${288-20} 754 220 754 ${160+R}`} />
                {/* N6 NO → back to N5 (loop below) */}
                <path d={`M 610 ${288+R} C 610 348 466 348 466 ${288+R}`} />
              </g>

              {/* YES / NO labels */}
              <text x="692" y="240" fontSize="10" fill="#4CAF7D" fontFamily="monospace">SÍ</text>
              <text x="530" y="358" fontSize="10" fill="#E07B39" fontFamily="monospace">NO</text>

              {/* ── Nodes ── */}
              {NODES.map(n => (
                <g key={n.id}>
                  {/* Glow for selected */}
                  {n.id === "n4" && (
                    <circle cx={n.x} cy={n.y} r={R + 6} fill={n.color} opacity="0.15" />
                  )}
                  <circle cx={n.x} cy={n.y} r={R} fill="#2C2C2A" stroke={n.color} strokeWidth="2" />
                  <text x={n.x} y={n.y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="10.5" fontFamily="monospace" fill={n.color} fontWeight="700">
                    {n.icon}
                  </text>
                  <text x={n.x} y={n.y + R + 14} textAnchor="middle" fontSize="10.5" fill="#EBEBEB">
                    {n.label}
                  </text>
                  <text x={n.x} y={n.y + R + 26} textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#555">
                    {n.sub}
                  </text>
                  {/* Output connector dot */}
                  <circle cx={n.x + R} cy={n.y} r="3" fill={n.color} opacity="0.6" />
                </g>
              ))}
            </svg>
          </div>

          {/* ── Right panel ── */}
          <aside style={{
            width: 280, flexShrink: 0,
            borderLeft: "1px solid #2A2A2A",
            background: "#2C2C2A",
            overflow: "auto",
            padding: "16px 14px",
            display: "flex", flexDirection: "column", gap: 10,
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#EBEBEB" }}>Generar mensaje</div>
              <div style={{ fontSize: 11, color: "#666", fontFamily: "var(--mono)", marginTop: 2 }}>node · claude · ai</div>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#1A3A2A", color: "#4CAF7D", fontSize: 10, padding: "1px 8px", borderRadius: 8, marginTop: 5 }}>● OK</span>
            </div>

            <div style={{ borderTop: "1px solid #3A3A38", paddingTop: 10, display: "flex", flexDirection: "column", gap: 7 }}>
              {[
                ["MODEL",           "claude-sonnet-4-5"],
                ["CONTEXT_SOURCES", "SOPs · voz_dueno · ticket · objeciones"],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontSize: 9.5, color: "#555", letterSpacing: "0.06em", fontFamily: "var(--mono)", textTransform: "uppercase" }}>{k}</div>
                  <div style={{ fontSize: 11.5, color: "#EBEBEB", fontFamily: "var(--mono)", marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid #3A3A38", paddingTop: 10 }}>
              <div style={{ fontSize: 9.5, color: "#555", letterSpacing: "0.06em", fontFamily: "var(--mono)", textTransform: "uppercase", marginBottom: 5 }}>PROMPT</div>
              <div style={{ fontSize: 10.5, color: "#888", fontFamily: "var(--mono)", lineHeight: 1.7, background: "#1C1C1E", borderRadius: 4, padding: "8px 10px" }}>
                <span style={{ color: "#4CAF7D" }}>system:</span> Eres el segundo cerebro de Tienda Gómez...<br />
                <span style={{ color: "#4CAF7D" }}>user:</span> Genera saludo + envío de 2 fotos + cierre con talle disponible...
              </div>
            </div>

            <div style={{ borderTop: "1px solid #3A3A38", paddingTop: 10 }}>
              <div style={{ fontSize: 9.5, color: "#555", letterSpacing: "0.06em", fontFamily: "var(--mono)", textTransform: "uppercase", marginBottom: 5 }}>OUTPUT</div>
              <div style={{ fontSize: 11, color: "#EBEBEB", fontFamily: "var(--mono)", lineHeight: 1.6, background: "#1C1C1E", borderRadius: 4, padding: "8px 10px" }}>
                "Hola María 🧡 el conjunto rosa está a S/199. ¿Para ti o para regalo?..."
              </div>
            </div>

            <div style={{ borderTop: "1px solid #3A3A38", paddingTop: 10, display: "flex", flexDirection: "column", gap: 5 }}>
              {[
                ["TOKENS",   "1,420 in · 312 out"],
                ["DURATION", "1.18 s"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 10, color: "#555", fontFamily: "var(--mono)", textTransform: "uppercase" }}>{k}</span>
                  <span style={{ fontSize: 11, color: "#888", fontFamily: "var(--mono)" }}>{v}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* ── Execution log ── */}
        <div style={{ padding: "6px 20px", background: "#111", borderTop: "1px solid #2A2A2A", flexShrink: 0 }}>
          <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "#555" }}>
            run_id: r_8a3f-2226 · duration: 2.41s · leads_in: 1 · branched: responded · yes · status:&nbsp;
            <span style={{ color: "#4CAF7D" }}>✓ success</span>
          </span>
        </div>
      </div>
    </Surface>
  );
}

const darkBtn = {
  background: "transparent", border: "1px solid #3A3A38",
  borderRadius: 4, padding: "4px 12px",
  fontSize: 12, color: "#EBEBEB", cursor: "pointer",
};

export { ScreenMake };
