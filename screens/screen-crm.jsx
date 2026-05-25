import React, { useState } from 'react';
import { Surface, Sidebar, TopBar, StatusPill } from '../shell.jsx';

const CLIENTS = [
  {
    id: "tg", emoji: "🏪", name: "Tienda Gómez",     sub: "Ropa casual · Miraflores",
    plan: "Core",  planTone: "blue",   camps: 2, contact: "hoy · 11:02",
    romi: "3.2×", romiPrev: "2.8×", romiTone: "green",
    state: "green",  stateLabel: "En curso · todo OK",
    action: "Llamada A/B test · hoy 16:00", mgr: "DM", mgrFull: "Diego Mendoza",
    active: true, since: "feb 2026",
    sops: "4 · WhatsApp, Cierre, Post-venta, Calificación",
    mrr: "S/1,350", nps: "9 / 10", retention: "OK", churnRisk: "Bajo",
  },
  {
    id: "os", emoji: "🍣", name: "Ohana Sushi",       sub: "Restaurante · San Borja",
    plan: "Full",  planTone: "purple", camps: 4, contact: "ayer · 18:14",
    romi: "2.8×", romiPrev: "2.5×", romiTone: "green",
    state: "green",  stateLabel: "Crecimiento estable",
    action: "Brief nuevos creativos · vie", mgr: "JC", mgrFull: "Joaquín Castillo",
    since: "ene 2026",
    sops: "6 · WhatsApp, Delivery, Reservas, Seguimiento, Recompra, NPS",
    mrr: "S/1,900", nps: "8 / 10", retention: "OK", churnRisk: "Bajo",
  },
  {
    id: "sn", emoji: "💅", name: "Studio Nails Lima", sub: "Estética · Surco",
    plan: "Core",  planTone: "blue",   camps: 2, contact: "ayer · 09:30",
    romi: "2.1×", romiPrev: "2.4×", romiTone: "yellow",
    state: "orange", stateLabel: "CPL subiendo 3 días",
    action: "Optimizar audiencia · hoy", mgr: "DM", mgrFull: "Diego Mendoza",
    since: "mar 2026",
    sops: "3 · WhatsApp, Cita, Seguimiento",
    mrr: "S/1,350", nps: "7 / 10", retention: "OK", churnRisk: "Medio",
  },
  {
    id: "he", emoji: "🛋", name: "Hogar & Estilo",    sub: "Mueblería · San Miguel",
    plan: "Full",  planTone: "purple", camps: 3, contact: "hace 3 d",
    romi: "3.8×", romiPrev: "3.2×", romiTone: "green",
    state: "green",  stateLabel: "Best performer del mes",
    action: "Onboarding 2 SOPs nuevos · lun", mgr: "JC", mgrFull: "Joaquín Castillo",
    since: "dic 2025",
    sops: "5 · WhatsApp, Cotización, Entrega, Post-venta, Recompra",
    mrr: "S/1,900", nps: "10 / 10", retention: "OK", churnRisk: "Bajo",
  },
  {
    id: "ac", emoji: "📚", name: "Academia Pre Cima", sub: "Educación · Pueblo Libre",
    plan: "Core",  planTone: "blue",   camps: 1, contact: "hace 5 d",
    romi: "1.6×", romiPrev: "2.0×", romiTone: "yellow",
    state: "orange", stateLabel: "Estacionalidad baja",
    action: "Replantear creativos · jue", mgr: "DM", mgrFull: "Diego Mendoza",
    since: "abr 2026",
    sops: "2 · WhatsApp, Consulta",
    mrr: "S/1,350", nps: "7 / 10", retention: "OK", churnRisk: "Medio",
  },
  {
    id: "vm", emoji: "🌿", name: "Verde Mate Café",   sub: "Cafetería · Barranco",
    plan: "Core",  planTone: "blue",   camps: 2, contact: "hace 8 d",
    romi: "0.9×", romiPrev: "1.2×", romiTone: "red",
    state: "red",    stateLabel: "Sin respuesta del dueño",
    action: "Llamada de recovery · hoy", mgr: "JC", mgrFull: "Joaquín Castillo",
    since: "mar 2026",
    sops: "2 · WhatsApp, Cierre",
    mrr: "S/1,350", nps: "5 / 10", retention: "En riesgo", churnRisk: "Alto",
  },
];

const ROMI_COLOR  = { green: "#27500A", yellow: "#633806", red: "#7E1B12" };
const STATE_TONE  = { green: "green",   orange: "orange",  red: "red"     };
const CHURN_COLOR = { Bajo: "#27500A",  Medio: "#633806",  Alto: "#7E1B12" };

function ScreenCrm({ onNav }) {
  const [selectedId, setSelectedId] = useState("tg");
  const client = CLIENTS.find(c => c.id === selectedId) || CLIENTS[0];

  return (
    <Surface>
      <Sidebar active="crm" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar crumbs={["ConvertCore HQ", "CRM · Clientes activos"]} />

        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* ── Main table area ── */}
          <div style={{ flex: 1, overflow: "auto", background: "#fff" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 40px 60px" }}>
              {/* Page header */}
              <div style={{ fontSize: 36, marginBottom: 10 }}>🎯</div>
              <h1 style={{ fontSize: 26, fontWeight: 700, color: "#37352F", letterSpacing: "-0.02em", marginBottom: 4 }}>
                CRM ConvertCore — Clientes Activos
              </h1>
              <p style={{ fontSize: 14, color: "#888", marginBottom: 16 }}>
                Vista interna de la agencia · todos los workspaces operados
              </p>

              {/* Props row */}
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 0, padding: "10px 0", borderTop: "1px solid #E9E9E7", borderBottom: "1px solid #E9E9E7", marginBottom: 22 }}>
                {[
                  { l: "CLIENTES ACTIVOS", v: "6" },
                  { l: "PLAN CORE",        v: "4" },
                  { l: "PLAN FULL",        v: "2" },
                  { l: "MRR",              v: <span style={{ color: "#27500A", fontWeight: 600, fontFamily: "var(--mono)" }}>S/ 8,100</span> },
                  { l: "ROMI PROMEDIO CARTERA", v: <span style={{ color: "#27500A" }}>2.9×</span> },
                ].map((p, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <div style={{ width: 1, height: 16, background: "#E9E9E7", margin: "0 14px" }} />}
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <span style={{ fontSize: 11, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.04em" }}>{p.l}:</span>
                      <span style={{ fontSize: 12.5, color: "#37352F" }}>{p.v}</span>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {/* Table */}
              <div style={{ border: "1px solid #E9E9E7", borderRadius: 4, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: "#F7F6F3", borderBottom: "1px solid #E9E9E7" }}>
                      {["CLIENTE","PLAN","CAMPAÑAS","ÚLTIMO CONTACTO","ROMI MES","ESTADO","PRÓXIMA ACCIÓN","MANAGER"].map(h => (
                        <th key={h} style={TH}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {CLIENTS.map(c => {
                      const isSelected = c.id === selectedId;
                      return (
                        <tr
                          key={c.id}
                          onClick={() => setSelectedId(c.id)}
                          style={{
                            borderBottom: "1px solid #F0EFED",
                            background: isSelected ? "#EFF6FF" : c.active ? "#FAFAF9" : "#fff",
                            cursor: "pointer",
                            outline: isSelected ? "2px solid #0066FF" : "none",
                            outlineOffset: -1,
                          }}
                        >
                          <td style={TD}>
                            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                              <span style={{ fontSize: 18 }}>{c.emoji}</span>
                              <div>
                                <div style={{ fontWeight: 500, fontSize: 13 }}>{c.name}</div>
                                <div style={{ fontSize: 11, color: "#9B9A97" }}>{c.sub}</div>
                              </div>
                            </div>
                          </td>
                          <td style={TD}>
                            <StatusPill tone={c.planTone} dot>Plan {c.plan}</StatusPill>
                          </td>
                          <td style={{ ...TD, fontFamily: "var(--mono)", fontSize: 12, textAlign: "center" }}>{c.camps}</td>
                          <td style={{ ...TD, fontFamily: "var(--mono)", fontSize: 11.5, color: "#6B6B6B" }}>{c.contact}</td>
                          <td style={{ ...TD, fontFamily: "var(--mono)", fontSize: 13, fontWeight: 600, color: ROMI_COLOR[c.romiTone] }}>{c.romi}</td>
                          <td style={TD}><StatusPill tone={STATE_TONE[c.state]} dot>{c.stateLabel}</StatusPill></td>
                          <td style={{ ...TD, fontSize: 11.5, color: "#6B6B6B" }}>{c.action}</td>
                          <td style={TD}>
                            <span style={{ width: 24, height: 24, borderRadius: "50%", background: "#37352F", color: "#fff", fontSize: 9, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--mono)" }}>{c.mgr}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Portfolio health */}
              <div style={{ fontSize: 10.5, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--mono)", marginTop: 24, marginBottom: 10 }}>
                Cartera por salud
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                <HealthCard tone="green"  count={3} label="Saludables"      mrr="S/4,500" detail="ROMI ≥ 2.5×" />
                <HealthCard tone="yellow" count={2} label="En observación"  mrr="S/2,400" detail="CPL ↑ o estacional" />
                <HealthCard tone="red"    count={1} label="En riesgo"       mrr="S/1,200" detail="Sin contacto > 7d" />
              </div>
            </div>
          </div>

          {/* ── Dynamic Side-peek ── */}
          <aside style={{
            width: 320, flexShrink: 0,
            borderLeft: "1px solid #E9E9E7",
            background: "#fff",
            overflow: "auto",
            display: "flex", flexDirection: "column",
          }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid #E9E9E7", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--mono)" }}>Side-peek</span>
              <div style={{ flex: 1 }} />
              <button style={{ all: "unset", fontSize: 16, color: "#9B9A97", cursor: "pointer" }}>⤢</button>
              <button style={{ all: "unset", fontSize: 18, color: "#9B9A97", cursor: "pointer", marginLeft: 6 }}>×</button>
            </div>

            {/* Client header */}
            <div style={{ padding: "16px 18px 10px", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ fontSize: 28 }}>{client.emoji}</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#37352F" }}>{client.name}</div>
                <div style={{ fontSize: 11.5, color: "#9B9A97" }}>{client.sub} · cliente desde {client.since}</div>
              </div>
            </div>

            {/* Properties */}
            {[
              { k: "PLAN",             v: <StatusPill tone={client.planTone} dot>Plan {client.plan} · {client.mrr}/mes</StatusPill> },
              { k: "SOPS ACTIVOS",     v: <span>{client.sops}</span> },
              { k: "ROMI MES",         v: <span style={{ color: ROMI_COLOR[client.romiTone], fontFamily: "var(--mono)", fontWeight: 600 }}>{client.romi} · <span style={{ color: "#9B9A97", fontWeight: 400 }}>meta 2.5×</span></span> },
              { k: "ROMI ANTERIOR",    v: <span style={{ fontFamily: "var(--mono)" }}>{client.romiPrev}</span> },
              { k: "CAMPAÑAS ACTIVAS", v: `${client.camps} activa${client.camps !== 1 ? "s" : ""}` },
              { k: "ACC. MANAGER",     v: (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 20, height: 20, borderRadius: "50%", background: "#37352F", color: "#fff", fontSize: 9, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{client.mgr}</span>
                    {client.mgrFull}
                  </span>
                )
              },
            ].map((r, i) => (
              <div key={i} style={{ padding: "9px 18px", borderTop: "1px solid #F0EFED", display: "grid", gridTemplateColumns: "90px 1fr", gap: 10, alignItems: "flex-start" }}>
                <div style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--mono)", paddingTop: 1 }}>{r.k}</div>
                <div style={{ fontSize: 12.5, color: "#37352F" }}>{r.v}</div>
              </div>
            ))}

            {/* Health mini-grid */}
            <div style={{ padding: "12px 18px 10px" }}>
              <div style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--mono)", marginBottom: 8 }}>
                SALUD — ÚLTIMOS 30 DÍAS
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                {[
                  { k: "MRR",          v: client.mrr,       c: "#37352F" },
                  { k: "NPS",          v: client.nps,       c: "#27500A" },
                  { k: "RETENCIÓN",    v: client.retention, c: client.retention === "OK" ? "#27500A" : "#7E1B12" },
                  { k: "RIESGO CHURN", v: client.churnRisk, c: CHURN_COLOR[client.churnRisk] },
                ].map(s => (
                  <div key={s.k} style={{ background: "#F7F6F3", border: "1px solid #E9E9E7", borderRadius: 5, padding: "7px 9px" }}>
                    <div style={{ fontSize: 9.5, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--mono)" }}>{s.k}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: s.c, fontFamily: "var(--mono)", marginTop: 2 }}>{s.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: "4px 18px 18px", display: "flex", gap: 8 }}>
              <button style={{ flex: 1, background: "#0066FF", color: "#fff", border: "none", borderRadius: 4, padding: "7px 0", fontSize: 12.5, fontWeight: 500, cursor: "pointer" }}>
                Abrir workspace
              </button>
              <button style={{ flex: 1, background: "transparent", color: "#37352F", border: "1px solid #E9E9E7", borderRadius: 4, padding: "7px 0", fontSize: 12.5, cursor: "pointer" }}>
                Programar acción
              </button>
            </div>
          </aside>
        </div>
      </div>
    </Surface>
  );
}

function HealthCard({ tone, count, label, mrr, detail }) {
  const colors = {
    green:  { bg: "#DDEDDA", fg: "#27500A" },
    yellow: { bg: "#FFF3CD", fg: "#633806" },
    red:    { bg: "#FFE2DD", fg: "#7E1B12" },
  }[tone];
  return (
    <div style={{
      background: "#fff", border: "1px solid #E9E9E7",
      borderLeft: `3px solid ${colors.fg}`,
      borderRadius: 6, padding: "12px 14px",
      display: "flex", alignItems: "center", gap: 12,
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: 8,
        background: colors.bg, color: colors.fg,
        display: "grid", placeItems: "center",
        fontSize: 20, fontWeight: 700, fontFamily: "var(--mono)",
      }}>{count}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#37352F" }}>{label}</div>
        <div style={{ fontSize: 11.5, color: "#9B9A97" }}>{detail}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--mono)" }}>MRR</div>
        <div style={{ fontSize: 14, fontWeight: 600, fontFamily: "var(--mono)", color: "#37352F" }}>{mrr}</div>
      </div>
    </div>
  );
}

const TH = { padding: "8px 12px", textAlign: "left", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", color: "#9B9A97", fontWeight: 500, borderBottom: "1px solid #E9E9E7", whiteSpace: "nowrap" };
const TD = { padding: "10px 12px", color: "#37352F", verticalAlign: "middle" };

export { ScreenCrm };
