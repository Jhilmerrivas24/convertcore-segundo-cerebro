import React, { useState } from 'react';

/* ─────────────────────────────────────────────
   SIDEBAR NAV
   onboarding is FIRST — purple tint on active
───────────────────────────────────────────── */
const NAV = [
  {
    section: "WORKSPACE — CLIENTE",
    items: [
      { id: "onboarding", emoji: "🧬", label: "ADN del Negocio", purple: true },
      { id: "home",       emoji: "🏠", label: "Inicio" },
      { id: "cerebro",    emoji: "🧠", label: "Segundo Cerebro" },
      { id: "contenido",  emoji: "🎨", label: "Contenido IA" },
      { id: "sops",       emoji: "📋", label: "SOPs" },
      { id: "romi",       emoji: "📊", label: "Dashboard ROMI" },
      { id: "campanas",   emoji: "📣", label: "Campañas" },
      { id: "inbox",      emoji: "💬", label: "Inbox WhatsApp", badge: 3 },
      { id: "make",       emoji: "⚡", label: "Flujos automatización" },
    ],
  },
  {
    section: "SISTEMA",
    items: [
      { id: "crm",           emoji: "🎯", label: "CRM Clientes" },
      { id: "estado",        emoji: "🔌", label: "Estado servicios" },
      { id: "integraciones", emoji: "⚙️",  label: "Integraciones" },
    ],
  },
];

function Sidebar({ active, onNav }) {
  const [hovered, setHovered] = useState(null);
  return (
    <aside style={{
      width: 220, flexShrink: 0,
      background: "#191919",
      display: "flex", flexDirection: "column",
      height: "100vh", overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{ padding: "16px 14px 10px" }}>
        <div style={{ color: "#EBEBEB", fontSize: 14, fontWeight: 600, letterSpacing: "-0.015em" }}>
          ConvertCore
        </div>
        <div style={{ color: "#555", fontSize: 11, marginTop: 2, fontFamily: "var(--mono)" }}>
          ws.tienda-gomez
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflow: "auto", padding: "4px 8px 8px" }}>
        {NAV.map(({ section, items }) => (
          <div key={section} style={{ marginBottom: 12 }}>
            <div style={{
              fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase",
              color: "#4A4A4A", padding: "8px 8px 4px",
              fontFamily: "var(--mono)",
            }}>
              {section}
            </div>
            {items.map(item => {
              const isActive = item.id === active;
              const isHov    = item.id === hovered;
              /* Purple tint for ADN del Negocio when active */
              const activeBg = isActive
                ? (item.purple ? "#2A1050" : "#2F2F2F")
                : isHov ? "#2A2A2A" : "transparent";
              return (
                <button
                  key={item.id}
                  onClick={() => onNav(item.id)}
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    all: "unset",
                    display: "flex", alignItems: "center", gap: 7,
                    width: "100%", boxSizing: "border-box",
                    padding: "5px 8px", borderRadius: 4,
                    cursor: "pointer",
                    background: activeBg,
                    color: isActive ? "#FFFFFF" : "#AAAAAA",
                    fontSize: 13,
                    transition: "background 0.1s, color 0.1s",
                  }}
                >
                  <span style={{ fontSize: 14, lineHeight: 1 }}>{item.emoji}</span>
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span style={{
                      background: "#C53030", color: "#fff",
                      fontSize: 10, fontWeight: 700,
                      padding: "1px 5px", borderRadius: 8,
                      fontFamily: "var(--mono)", lineHeight: 1.4,
                    }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Plan info */}
      <div style={{ padding: "10px 14px 14px", borderTop: "1px solid #2A2A2A" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
          <span style={{
            fontSize: 10, color: "#555",
            textTransform: "uppercase", letterSpacing: "0.08em",
            fontFamily: "var(--mono)",
          }}>
            PLAN · CORE
          </span>
          <span style={{
            background: "#1A3A2A", color: "#4CAF7D",
            fontSize: 10, fontWeight: 600,
            padding: "1px 7px", borderRadius: 8, lineHeight: 1.6,
          }}>
            Activo
          </span>
        </div>
        <div style={{ color: "#555", fontSize: 10.5, fontFamily: "var(--mono)", lineHeight: 1.7 }}>
          Próxima renovación 15 Jun 2026<br />S/1,350
        </div>
      </div>
    </aside>
  );
}

/* ─────────────────────────────────────────────
   LAYOUT
───────────────────────────────────────────── */
function Surface({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", fontFamily: "var(--font)" }}>
      {children}
    </div>
  );
}

function TopBar({ crumbs = [], right }) {
  return (
    <div style={{
      height: 44, flexShrink: 0,
      display: "flex", alignItems: "center",
      padding: "0 24px", gap: 8,
      borderBottom: "1px solid #E9E9E7",
      background: "#fff",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 5, flex: 1 }}>
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span style={{ color: "#C2C0BD", fontSize: 13 }}>/</span>}
            <span style={{ fontSize: 12, color: i === crumbs.length - 1 ? "#37352F" : "#9B9A97" }}>
              {c}
            </span>
          </React.Fragment>
        ))}
      </div>
      {right && <div style={{ display: "flex", alignItems: "center", gap: 8 }}>{right}</div>}
    </div>
  );
}

/* ─────────────────────────────────────────────
   NOTION PAGE PRIMITIVES
───────────────────────────────────────────── */
function NotionPage({ children, maxWidth = 860, pad = "48px 80px 96px" }) {
  return (
    <div style={{ flex: 1, overflow: "auto", background: "#fff" }}>
      <div style={{ maxWidth, margin: "0 auto", padding: pad }}>
        {children}
      </div>
    </div>
  );
}

function PageTitle({ emoji, title, subtitle }) {
  return (
    <div style={{ marginBottom: 6 }}>
      {emoji && <div style={{ fontSize: 38, lineHeight: 1, marginBottom: 10 }}>{emoji}</div>}
      <h1 style={{
        fontSize: 28, fontWeight: 700, color: "#37352F",
        letterSpacing: "-0.02em", lineHeight: 1.2, margin: 0,
      }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{ fontSize: 14, color: "#888", margin: "6px 0 0" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function PropertiesRow({ items }) {
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", alignItems: "center",
      padding: "12px 0",
      borderTop: "1px solid #E9E9E7",
      borderBottom: "1px solid #E9E9E7",
      marginTop: 14, marginBottom: 28,
      gap: 0,
    }}>
      {items.map((p, i) => (
        <React.Fragment key={i}>
          {i > 0 && <div style={{ width: 1, height: 16, background: "#E9E9E7", margin: "0 14px" }} />}
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ fontSize: 11, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              {p.label}:
            </span>
            <span style={{ fontSize: 12.5, color: "#37352F" }}>{p.value}</span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

function SectionHeader({ title, hint }) {
  return (
    <div style={{ marginBottom: 10, marginTop: 28 }}>
      <span style={{
        fontSize: 10.5, color: "#9B9A97",
        textTransform: "uppercase", letterSpacing: "0.08em",
        fontFamily: "var(--mono)",
      }}>
        {title}
      </span>
      {hint && <span style={{ marginLeft: 8, fontSize: 10.5, color: "#C2C0BD" }}>{hint}</span>}
    </div>
  );
}

function NotionCallout({ icon, children, borderColor = "#9B9A97", bg = "#F7F6F3" }) {
  return (
    <div style={{
      background: bg,
      borderLeft: `3px solid ${borderColor}`,
      borderRadius: 4,
      padding: "12px 16px",
      display: "flex", gap: 10, alignItems: "flex-start",
    }}>
      {icon && <span style={{ fontSize: 16, flexShrink: 0, lineHeight: 1.4 }}>{icon}</span>}
      <div style={{ fontSize: 13, color: "#37352F", lineHeight: 1.6, flex: 1 }}>
        {children}
      </div>
    </div>
  );
}

function StatusPill({ tone = "gray", dot, children }) {
  const map = {
    green:  { bg: "#DDEDDA", fg: "#27500A" },
    yellow: { bg: "#FFF3CD", fg: "#633806" },
    red:    { bg: "#FFE2DD", fg: "#7E1B12" },
    blue:   { bg: "#DBEAFE", fg: "#1E40AF" },
    purple: { bg: "#EDE9FE", fg: "#5B21B6" },
    gray:   { bg: "#F1F1EF", fg: "#6B6B6B" },
    orange: { bg: "#FEF3C7", fg: "#92400E" },
  };
  const s = map[tone] || map.gray;
  return (
    <span style={{
      background: s.bg, color: s.fg,
      fontSize: 11, fontWeight: 500,
      padding: "2px 8px", borderRadius: 4,
      display: "inline-flex", alignItems: "center", gap: 4,
      whiteSpace: "nowrap",
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.fg, flexShrink: 0 }} />}
      {children}
    </span>
  );
}

function Btn({ children, primary, small, onClick, style: ex }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: primary ? "#0066FF" : "transparent",
        color: primary ? "#fff" : "#37352F",
        border: primary ? "none" : "1px solid #E9E9E7",
        borderRadius: 4,
        padding: small ? "3px 10px" : "5px 14px",
        fontSize: small ? 11.5 : 12.5,
        fontWeight: primary ? 500 : 400,
        cursor: "pointer",
        fontFamily: "var(--font)",
        ...ex,
      }}
    >
      {children}
    </button>
  );
}

/* Mono span helper */
function M({ children, color }) {
  return (
    <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: color || "inherit" }}>
      {children}
    </span>
  );
}

export {
  Surface, Sidebar, TopBar,
  NotionPage, PageTitle, PropertiesRow, SectionHeader,
  NotionCallout, StatusPill, Btn, M,
};
