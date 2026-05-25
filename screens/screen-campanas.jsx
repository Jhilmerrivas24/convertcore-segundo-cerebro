import React from 'react';
import { useApp } from '../src/AppContext.jsx';
import { Surface, Sidebar, TopBar, NotionPage, PageTitle, PropertiesRow, StatusPill } from '../shell.jsx';

function ScreenCampanas({ onNav }) {
  const { exportedToAds } = useApp();

  return (
    <Surface>
      <Sidebar active="campanas" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          crumbs={["ws.tienda-gomez", "Campañas"]}
          right={
            <>
              <ViewTabs />
              <button style={{ background: "#0066FF", color: "#fff", border: "none", borderRadius: 4, padding: "5px 14px", fontSize: 12.5, fontWeight: 500, cursor: "pointer" }}>
                + Nueva campaña
              </button>
            </>
          }
        />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Page header */}
          <div style={{ padding: "20px 28px 0", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 22 }}>📣</span>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: "#37352F", letterSpacing: "-0.015em", margin: 0 }}>
                Campañas Activas — Meta Ads
              </h1>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0, padding: "10px 0", borderBottom: "1px solid #E9E9E7", marginBottom: 14 }}>
              <PropInline label="INVERSIÓN MES" value="S/800 / S/1,200" />
              <Divider />
              <PropInline label="ROMI PROMEDIO" value={<span style={{ color: "#27500A", fontWeight: 500 }}>3.2×</span>} />
              <Divider />
              <PropInline label="FILTRO" value={<span style={{ background: "#F1F1EF", color: "#6B6B6B", fontSize: 11, padding: "2px 8px", borderRadius: 4 }}>Mes actual ×</span>} />
              {exportedToAds && (
                <>
                  <Divider />
                  <span style={{ background: "#FFF3CD", color: "#633806", fontSize: 11, padding: "3px 10px", borderRadius: 4, fontWeight: 500 }}>
                    ● Nuevo creativo importado desde Contenido IA
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Kanban board */}
          <div style={{ flex: 1, overflow: "auto", padding: "0 28px 28px", display: "grid", gridTemplateColumns: "repeat(4,minmax(200px,1fr))", gap: 14 }}>
            <KanbanCol title="En preparación" count={1} color="#9B9A97">
              <CampCard
                name="Día de la Madre · Set regalo"
                tags={["Set madre","Push regalo"]}
                budget="S/400"
                aiNote="✦ Brief listo · 11:42"
              />
            </KanbanCol>

            <KanbanCol title="Activa" count={2} color="#27500A" highlight>
              <CampCard
                name="Colección invierno · Conjuntos"
                tags={["Tela peinada","Look completo"]}
                budget="S/480 / S/600"
                stats={{ leads: 31, cpl: "S/15.5", romi: "3.6×", romiGood: true }}
                ab="A vs. B · 51/49"
                expanded
                newCreative={exportedToAds}
              />
              <CampCard
                name="Liquidación blusas estampadas"
                tags={["Liquidación","Estampado"]}
                budget="S/320 / S/320"
                stats={{ leads: 16, cpl: "S/20.0", romi: "2.6×", romiGood: false }}
                ab="A vs. C · 60/40"
                warn="⚠ CTR bajando 2 días"
              />
            </KanbanCol>

            <KanbanCol title="En revisión" count={2} color="#633806">
              <CampCard
                name="Botines impermeables"
                tags={["Calzado"]}
                budget="S/250"
                stats={{ leads: 9, cpl: "S/27.8", romi: "1.4×", romiGood: false }}
                warn="⚠ CPL alto · revisar creativo"
              />
              <CampCard
                name="Casacas oversized"
                tags={["Oversized"]}
                budget="S/180"
                stats={{ leads: 4, cpl: "S/45.0", romi: "0.9×", romiGood: false }}
                warn="⚠ Pausar si no mejora 24h"
              />
            </KanbanCol>

            <KanbanCol title="Pausada" count={1} color="#7E1B12">
              <CampCard
                name="Sombreros estampados"
                tags={["Estacional"]}
                budget="S/120 (pausada)"
                pausedNote="Stock agotado · espera reposición"
              />
            </KanbanCol>
          </div>
        </div>
      </div>
    </Surface>
  );
}

function ViewTabs() {
  return (
    <div style={{ display: "flex", border: "1px solid #E9E9E7", borderRadius: 4, overflow: "hidden" }}>
      {["Board","Tabla","Calendario"].map(t => (
        <button key={t} style={{
          all: "unset", padding: "4px 12px", fontSize: 12, cursor: "pointer",
          color: t === "Board" ? "#fff" : "#6B6B6B",
          background: t === "Board" ? "#37352F" : "transparent",
          borderRight: t !== "Calendario" ? "1px solid #E9E9E7" : "none",
        }}>{t}</button>
      ))}
    </div>
  );
}

function PropInline({ label, value }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <span style={{ fontSize: 11, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}:</span>
      <span style={{ fontSize: 12.5, color: "#37352F" }}>{value}</span>
    </div>
  );
}

function Divider() {
  return <div style={{ width: 1, height: 16, background: "#E9E9E7", margin: "0 14px" }} />;
}

function KanbanCol({ title, count, color, highlight, children }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      background: highlight ? "#F7F6F3" : "transparent",
      border: highlight ? "1px solid #E9E9E7" : "1px dashed #E9E9E7",
      borderRadius: 6, padding: 10, minHeight: 200,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "2px 4px 10px" }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
        <span style={{ fontSize: 12, fontWeight: 600, color: "#37352F" }}>{title}</span>
        <span style={{ fontSize: 11, color: "#9B9A97", fontFamily: "var(--mono)" }}>{count}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {children}
      </div>
    </div>
  );
}

function CampCard({ name, tags, budget, stats, ab, warn, expanded, aiNote, pausedNote, newCreative }) {
  return (
    <div style={{ background: "#fff", border: "1px solid #E9E9E7", borderRadius: 6, padding: 11, display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.35, color: "#37352F" }}>{name}</div>

      {/* New creative badge — appears when exported from Contenido IA */}
      {newCreative && (
        <div style={{
          background: "#FFF3CD", border: "1px solid #ECCB94",
          borderRadius: 4, padding: "4px 8px",
          fontSize: 10.5, color: "#633806", fontWeight: 500,
        }}>
          ● Nuevo creativo · pendiente A/B
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {tags.map(t => (
          <span key={t} style={{ background: "#F1F1EF", color: "#6B6B6B", fontSize: 10, padding: "2px 7px", borderRadius: 4 }}>{t}</span>
        ))}
      </div>
      {stats && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4, padding: "8px 0", borderTop: "1px solid #F0EFED", borderBottom: "1px solid #F0EFED" }}>
          <MiniStat k="Leads" v={stats.leads} />
          <MiniStat k="CPL"   v={stats.cpl} />
          <MiniStat k="ROMI"  v={stats.romi} color={stats.romiGood ? "#27500A" : "#7E1B12"} />
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11 }}>
        <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "#9B9A97" }}>💰 {budget}</span>
        {ab && <span style={{ background: "#F1F1EF", color: "#6B6B6B", fontSize: 10, padding: "1px 6px", borderRadius: 4 }}>A/B {ab}</span>}
      </div>
      {warn && (
        <div style={{ fontSize: 11, color: "#633806", background: "#FFF3CD", border: "1px solid #ECCB94", borderRadius: 4, padding: "5px 8px" }}>
          {warn}
        </div>
      )}
      {pausedNote && (
        <div style={{ fontSize: 11, color: "#9B9A97", fontStyle: "italic" }}>{pausedNote}</div>
      )}
      {aiNote && (
        <div style={{ fontSize: 10.5, color: "#5B21B6", fontFamily: "var(--mono)" }}>{aiNote}</div>
      )}
      {expanded && <CardExpand />}
    </div>
  );
}

function MiniStat({ k, v, color }) {
  return (
    <div>
      <div style={{ fontSize: 9, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "var(--mono)" }}>{k}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: color || "#37352F", fontFamily: "var(--mono)", marginTop: 1 }}>{v}</div>
    </div>
  );
}

function CardExpand() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 2 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {[
          { label: "A", img: "/assets/foto-2.jpg", fallback: "linear-gradient(135deg, #C8856A, #3A2A22)" },
          { label: "B", img: "/assets/foto-1.jpg", fallback: "linear-gradient(135deg, #4A5568, #1A2230)" },
        ].map(({ label, img, fallback }) => (
          <div key={label} style={{ aspectRatio: "1", borderRadius: 5, overflow: "hidden", background: fallback, position: "relative" }}>
            <img src={img} alt={`Creativo ${label}`} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} onError={e => { e.target.style.display = "none"; }} />
            <span style={{ position: "absolute", top: 4, left: 4, background: "rgba(0,0,0,0.65)", color: "#fff", fontSize: 9, fontFamily: "var(--mono)", padding: "2px 4px", borderRadius: 3, zIndex: 1 }}>{label}</span>
          </div>
        ))}
      </div>
      <div style={{ background: "#F7F6F3", borderLeft: "3px solid #5B21B6", borderRadius: 4, padding: "8px 10px" }}>
        <div style={{ fontSize: 9, color: "#5B21B6", fontFamily: "var(--mono)", letterSpacing: "0.06em", marginBottom: 3 }}>COPY A · ganadora</div>
        <div style={{ fontSize: 11.5, color: "#37352F", lineHeight: 1.45 }}>
          "Amiga, este finde armas el look completo sin romper la chanchita 👜"
        </div>
        <div style={{ fontSize: 10.5, color: "#9B9A97", marginTop: 4, fontStyle: "italic" }}>
          Copy generado por Segundo Cerebro · voz del dueño
        </div>
      </div>
    </div>
  );
}

export { ScreenCampanas };
