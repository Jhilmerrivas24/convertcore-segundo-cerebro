import React, { useState } from 'react';
import { useApp } from '../src/AppContext.jsx';
import {
  Surface, Sidebar, TopBar, NotionPage, PageTitle,
  PropertiesRow, SectionHeader, StatusPill, Btn,
} from '../shell.jsx';

function ScreenContenido({ onNav }) {
  const { generatedBrief, setExportedToAds } = useApp();
  const [briefOpen, setBriefOpen] = useState(true);
  const [toast, setToast] = useState(false);

  function handleExport() {
    setExportedToAds(true);
    setToast(true);
    setTimeout(() => setToast(false), 3500);
  }

  return (
    <Surface>
      {/* Toast notification */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)",
          background: "#37352F", color: "#fff",
          padding: "10px 22px", borderRadius: 6,
          fontSize: 13.5, fontWeight: 500,
          zIndex: 999, boxShadow: "0 4px 16px rgba(0,0,0,0.22)",
          display: "flex", alignItems: "center", gap: 9,
          whiteSpace: "nowrap",
        }}>
          <span style={{ color: "#4ADE80", fontSize: 15 }}>✓</span>
          Assets enviados a Campañas Meta Ads
        </div>
      )}

      <Sidebar active="contenido" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          crumbs={["ws.tienda-gomez", "Contenido IA"]}
          right={
            <>
              <Btn>↺ Regenerar todo</Btn>
              <Btn primary onClick={handleExport}>→ Exportar a Meta Ads</Btn>
            </>
          }
        />
        <NotionPage>
          <PageTitle
            emoji="🎨"
            title="Contenido IA — Producción de assets"
            subtitle="Brief → Higgsfield → Canva → Meta Ads · ciclo de creativos del finde"
          />
          <PropertiesRow items={[
            { label: "CAMPAÑA",    value: <span style={{ color: "#1E40AF", textDecoration: "underline", cursor: "pointer" }}>Colección invierno · Conjuntos</span> },
            { label: "SOLICITADO", value: "22 may · 09:14" },
            { label: "ESTADO",     value: <span><span style={{ color: "#27500A" }}>●</span> 3 de 4 listos</span> },
          ]} />

          {/* ── Pipeline ── */}
          <SectionHeader title="Pipeline de producción" />
          <div style={{ display: "flex", alignItems: "stretch", gap: 0, marginBottom: 28, overflowX: "auto" }}>
            <PipeStage num="01" label="Brief"      tool="Segundo Cerebro"    color="#5B21B6" status="✓ 11:03" done />
            <PipeArrow />
            <PipeStage num="02" label="Generación" tool="Higgsfield MCP"     color="#EA580C" status="✓ 11:07" done />
            <PipeArrow />
            <PipeStage num="03" label="Finalizar"  tool="Canva"              color="#1E40AF" status="11:09 · en progreso" active />
            <PipeArrow />
            <PipeStage num="04" label="Export"     tool="Meta Ads API"       color="#9B9A97" status="pendiente" />
          </div>

          {/* ── Brief toggle ── */}
          <SectionHeader title="Brief generado por Segundo Cerebro" />
          <div style={{ marginBottom: 28 }}>
            <button
              onClick={() => setBriefOpen(o => !o)}
              style={{
                all: "unset", display: "flex", alignItems: "center", gap: 8,
                cursor: "pointer", width: "100%", padding: "8px 0",
              }}
            >
              <span style={{
                fontSize: 13, color: "#9B9A97",
                transform: briefOpen ? "rotate(90deg)" : "none",
                display: "inline-block", transition: "transform 0.15s",
              }}>▶</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: "#37352F" }}>
                Brief creativo · Conjuntos invierno · finde 24–25 may
              </span>
              {generatedBrief
                ? <span style={{ fontSize: 11.5, color: "#5B21B6", fontFamily: "var(--mono)" }}>✦ desde Segundo Cerebro</span>
                : <span style={{ fontSize: 11.5, color: "#9B9A97", fontFamily: "var(--mono)" }}>v1.2 · 11:03</span>
              }
            </button>

            {briefOpen && (
              <div style={{ marginLeft: 22, border: "1px solid #E9E9E7", borderRadius: 4, overflow: "hidden" }}>
                {generatedBrief ? (
                  /* ── Brief from Cerebro: show raw AI text ── */
                  <div>
                    <div style={{
                      padding: "8px 14px 6px",
                      background: "#F7F6F3",
                      borderBottom: "1px solid #E9E9E7",
                      display: "flex", alignItems: "center", gap: 8,
                    }}>
                      <span style={{ fontSize: 11, color: "#5B21B6", fontFamily: "var(--mono)", letterSpacing: "0.04em" }}>
                        GENERADO POR SEGUNDO CEREBRO
                      </span>
                    </div>
                    <div style={{
                      padding: "14px 16px",
                      fontSize: 13, color: "#37352F", lineHeight: 1.7,
                      whiteSpace: "pre-wrap", fontFamily: "var(--font)",
                    }}>
                      {generatedBrief}
                    </div>
                  </div>
                ) : (
                  /* ── Default brief table ── */
                  [
                    { label: "PRODUCTO",        value: "Conjuntos invierno (chaqueta + pantalón tela peinada)" },
                    { label: "FORMATO SALIDA",  value: "Reel 9:16 · Feed 1:1 · Story 9:16 · Banner 1.91:1" },
                    { label: "MENSAJE CLAVE",   value: "Look completo de finde, sin descuento agresivo. Valor por durabilidad." },
                    { label: "TONO VISUAL",     value: "Cálido, luz natural Lima invierno, tomas medias y close de tela" },
                    { label: "REFERENCIA",      value: "Tienda Gómez · catálogo abril (#REF-04-118)" },
                  ].map((r, i) => (
                    <div key={i} style={{
                      display: "grid", gridTemplateColumns: "140px 1fr",
                      padding: "8px 14px",
                      borderBottom: i < 4 ? "1px solid #F0EFED" : "none",
                      background: i % 2 === 0 ? "#fff" : "#FAFAF9",
                    }}>
                      <span style={{ fontSize: 11, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--mono)" }}>{r.label}</span>
                      <span style={{ fontSize: 13, color: "#37352F" }}>{r.value}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* ── Assets gallery ── */}
          <SectionHeader title="Assets generados" hint="Galería · Higgsfield AI" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 28 }}>
            <AssetCard format="9:16"   label="Reel · video"       status="done"   img="/assets/foto-1.jpg" desc="Conjunto completo · toma media · luz natural Lima" />
            <AssetCard format="1:1"    label="Feed · video"       status="done"   img="/assets/foto-2.jpg" desc="Look de frente · fondo beige neutro · close de tela" />
            <AssetCard format="9:16"   label="Story · video"      status="review" img="/assets/foto-3.jpg" desc="Variación B · toma cercana · enfoque tela peinada" />
            <AssetCard format="1.91:1" label="Banner Ads · imagen" status="review" img="/assets/foto-4.jpg" desc="Conjunto completo, fondo neutro, espacio derecha · PNG · 1200×628" />
          </div>
        </NotionPage>
      </div>
    </Surface>
  );
}

function PipeStage({ num, label, tool, color, status, done, active }) {
  return (
    <div style={{
      flex: 1, minWidth: 140,
      background: "#F7F6F3",
      borderLeft: `3px solid ${color}`,
      borderRadius: 4,
      padding: "12px 14px",
    }}>
      <div style={{ fontSize: 10, fontFamily: "var(--mono)", color: "#9B9A97", letterSpacing: "0.06em", marginBottom: 4 }}>
        ETAPA {num}
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#37352F", marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 11.5, color: "#6B6B6B", marginBottom: 8 }}>{tool}</div>
      <span style={{
        fontSize: 11, fontFamily: "var(--mono)",
        color: done ? "#27500A" : active ? "#1E40AF" : "#9B9A97",
      }}>
        {status}
      </span>
    </div>
  );
}

function PipeArrow() {
  return (
    <div style={{
      display: "flex", alignItems: "center",
      padding: "0 4px", color: "#C2C0BD", fontSize: 18, flexShrink: 0,
    }}>→</div>
  );
}

function AssetCard({ format, label, status, desc, img }) {
  const done = status === "done";
  return (
    <div style={{ border: "1px solid #E9E9E7", borderRadius: 6, overflow: "hidden" }}>
      <div style={{ height: 160, position: "relative", overflow: "hidden", background: "#F0EDE9" }}>
        <img
          src={img}
          alt={label}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
        />
        {/* Fallback gradient if image not found */}
        <div style={{ display: "none", position: "absolute", inset: 0, background: "linear-gradient(135deg, #C8856A 0%, #7A5C48 50%, #3A2A22 100%)", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontFamily: "var(--mono)" }}>sin imagen</span>
        </div>
        <span style={{
          position: "absolute", top: 8, left: 8,
          background: "rgba(0,0,0,0.65)", color: "#fff",
          fontSize: 10, fontFamily: "var(--mono)", padding: "2px 6px", borderRadius: 3,
        }}>{format}</span>
        <span style={{
          position: "absolute", top: 8, right: 8,
          background: "#EA580C", color: "#fff",
          fontSize: 9.5, padding: "2px 6px", borderRadius: 3,
        }}>Higgsfield AI</span>
      </div>
      <div style={{ padding: "10px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
          <span style={{ fontSize: 12.5, fontWeight: 500, color: "#37352F" }}>{label}</span>
          <StatusPill tone={done ? "green" : "yellow"} dot>
            {done ? "Listo" : "En revisión"}
          </StatusPill>
        </div>
        <div style={{ fontSize: 11.5, color: "#6B6B6B", lineHeight: 1.45 }}>{desc}</div>
      </div>
    </div>
  );
}

export { ScreenContenido };
