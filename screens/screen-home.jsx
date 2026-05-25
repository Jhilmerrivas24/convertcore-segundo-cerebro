import React from 'react';
import {
  Surface, Sidebar, TopBar, NotionPage, PageTitle,
  PropertiesRow, SectionHeader, StatusPill, Btn,
} from '../shell.jsx';

function ScreenHome({ onNav }) {
  return (
    <Surface>
      <Sidebar active="home" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          crumbs={["ws.tienda-gomez", "Inicio"]}
          right={<Btn>Compartir</Btn>}
        />
        <NotionPage>
          <PageTitle
            emoji="🏠"
            title="Tienda Gómez — ConvertCore"
            subtitle="Workspace operativo del cliente · Mayo 2026"
          />
          <PropertiesRow items={[
            { label: "CLIENTE",      value: <span><span style={{ color: "#27500A" }}>●</span> Activo · Plan Core</span> },
            { label: "RUBRO",        value: "Ropa casual · Miraflores" },
            { label: "ACC. MANAGER", value: "Diego Mendoza" },
            { label: "RENOVACIÓN",   value: "15 Jun 2026" },
          ]} />

          {/* ── ADN Callout ── */}
          <div style={{
            background: "#F5F3FF", borderLeft: "3px solid #5B21B6",
            borderRadius: 4, padding: "12px 16px",
            marginBottom: 28, display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>🧬</span>
            <div style={{ flex: 1, fontSize: 13, color: "#37352F", lineHeight: 1.5 }}>
              <b>Sistema construido desde onboarding · 22 may · Segundo Cerebro activo con voz de Rosa Gómez</b>
              <span style={{ color: "#9B9A97" }}> · 12 docs · 47 SOPs · 1h 58min de sesión</span>
            </div>
            <button
              onClick={() => onNav('onboarding')}
              style={{
                all: "unset", cursor: "pointer",
                background: "#EDE9FE", color: "#5B21B6",
                fontSize: 12, fontWeight: 500,
                padding: "5px 12px", borderRadius: 4,
                whiteSpace: "nowrap", flexShrink: 0,
              }}
            >
              Ver ADN completo →
            </button>
          </div>

          {/* ── Indicadores del mes ── */}
          <SectionHeader title="Indicadores del mes" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 28 }}>
            <MetricCallout label="Inversión"  value="S/800" delta="+5% vs abril"         bColor="#9B9A97" dColor="#6B6B6B" />
            <MetricCallout label="Leads"      value="47"    delta="+12 vs abril"          bColor="#27500A" dColor="#27500A" />
            <MetricCallout label="Conversión" value="18%"   delta="+3.4pp vs abril"       bColor="#27500A" dColor="#27500A" />
            <MetricCallout label="ROMI"       value="3.2×"  delta="+0.4 · objetivo 2.5×" bColor="#27500A" dColor="#27500A" />
          </div>

          {/* ── Campañas activas ── */}
          <SectionHeader title="Campañas activas" />
          <div style={{ marginBottom: 28, border: "1px solid #E9E9E7", borderRadius: 4, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#F7F6F3", borderBottom: "1px solid #E9E9E7" }}>
                  {["CAMPAÑA","STATUS","PRESUPUESTO","LEADS","CPL","ROMI","ÚLTIMA OPTIMIZACIÓN"].map(h => (
                    <th key={h} style={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #F0EFED" }}>
                  <td style={TD}><span style={{ fontWeight: 500 }}>Colección invierno · Conjuntos</span></td>
                  <td style={TD}><StatusPill tone="green" dot>Activa</StatusPill></td>
                  <td style={TDMONO}>S/480</td>
                  <td style={TDMONO}>31</td>
                  <td style={TDMONO}>S/15.5</td>
                  <td style={{ ...TDMONO, color: "#27500A", fontWeight: 600 }}>3.6×</td>
                  <td style={{ ...TD, fontSize: 11.5, color: "#6B6B6B" }}>hace 2h · A/B copy</td>
                </tr>
                <tr>
                  <td style={TD}><span style={{ fontWeight: 500 }}>Liquidación blusas estampadas</span></td>
                  <td style={TD}><StatusPill tone="yellow" dot>En revisión</StatusPill></td>
                  <td style={TDMONO}>S/320</td>
                  <td style={TDMONO}>16</td>
                  <td style={TDMONO}>S/20.0</td>
                  <td style={{ ...TDMONO, color: "#633806", fontWeight: 600 }}>2.4×</td>
                  <td style={{ ...TD, fontSize: 11.5, color: "#6B6B6B" }}>hace 6h · revisar creativo</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ── Últimas acciones ── */}
          <SectionHeader title="Últimas acciones del sistema" />
          <div style={{ marginBottom: 28 }}>
            <ActivityRow dot="#27500A" time="08:02" text="Sincronización Meta Ads → Dashboard ROMI · 47 leads · 2 campañas · +5 conversiones" />
            <ActivityRow dot="#6B47DC" time="07:48" text="Segundo Cerebro generó 3 variaciones de copy · Campaña Colección invierno · voz de Rosa documentada" />
            <ActivityRow dot="#0066FF" time="ayer 18:14" text="WhatsApp · 3 seguimientos automáticos enviados · Leads sin respuesta 24h · plantilla cierre #2 en voz de Rosa" />
          </div>

          {/* ── Próximas acciones ── */}
          <SectionHeader title="Próximas acciones" />
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <CheckRow date="HOY" text="Llamada de revisión A/B test creativos · 16:00 · Meet" assignee="DM" />
            <CheckRow date="VIE" text="Brief nuevos creativos para campaña Día de la Madre · set regalo" assignee="JC" />
            <CheckRow date="LUN" text="Onboarding 2 SOPs nuevos · Calificación leads + Post-venta" assignee="DM" />
          </div>
        </NotionPage>
      </div>
    </Surface>
  );
}

/* ── Styles ── */
const TH = { padding: "8px 12px", textAlign: "left", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", color: "#9B9A97", fontWeight: 500, whiteSpace: "nowrap" };
const TD = { padding: "10px 12px", color: "#37352F", verticalAlign: "middle" };
const TDMONO = { ...TD, fontFamily: "var(--mono)", fontSize: 12 };

function MetricCallout({ label, value, delta, bColor, dColor }) {
  return (
    <div style={{ background: "#F7F6F3", borderLeft: `3px solid ${bColor}`, borderRadius: 4, padding: "14px 16px" }}>
      <div style={{ fontSize: 10.5, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6, fontFamily: "var(--mono)" }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 700, color: "#37352F", lineHeight: 1.1, letterSpacing: "-0.02em" }}>{value}</div>
      <div style={{ fontSize: 12, color: dColor || "#6B6B6B", marginTop: 5 }}>{delta}</div>
    </div>
  );
}

function ActivityRow({ dot, text, time }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "7px 8px" }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: dot, flexShrink: 0, marginTop: 5 }} />
      <span style={{ fontSize: 13, color: "#37352F", flex: 1, lineHeight: 1.5 }}>{text}</span>
      <span style={{ fontSize: 11, color: "#9B9A97", fontFamily: "var(--mono)", whiteSpace: "nowrap" }}>{time}</span>
    </div>
  );
}

function CheckRow({ date, text, assignee }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 8px" }}>
      <span style={{ fontSize: 10, fontFamily: "var(--mono)", color: "#9B9A97", background: "#F7F6F3", border: "1px solid #E9E9E7", padding: "1px 6px", borderRadius: 3, flexShrink: 0 }}>{date}</span>
      <span style={{ width: 14, height: 14, border: "1.5px solid #C2C0BD", borderRadius: 3, flexShrink: 0, display: "inline-block" }} />
      <span style={{ fontSize: 13, color: "#37352F", flex: 1 }}>{text}</span>
      <span style={{ width: 22, height: 22, borderRadius: "50%", background: "#37352F", color: "#fff", fontSize: 9, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "var(--mono)" }}>{assignee}</span>
    </div>
  );
}

export { ScreenHome };
