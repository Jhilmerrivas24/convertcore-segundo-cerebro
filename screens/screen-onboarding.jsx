import React, { useState } from 'react';
import {
  Surface, Sidebar, TopBar, NotionPage, PageTitle,
  PropertiesRow, SectionHeader, NotionCallout, StatusPill,
} from '../shell.jsx';

function ScreenOnboarding({ onNav }) {
  const [objOpen, setObjOpen] = useState({ caro: true, piensa: false, talla: false });
  const tog = (k) => setObjOpen(o => ({ ...o, [k]: !o[k] }));

  return (
    <Surface>
      <Sidebar active="onboarding" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          crumbs={["ws.tienda-gomez", "ADN del Negocio"]}
          right={
            <>
              <span style={{ background: "#DDEDDA", color: "#27500A", fontSize: 11, padding: "3px 10px", borderRadius: 4, fontWeight: 500 }}>
                ● Sesión Loom completada · 22 may 2026 · 1h 58min
              </span>
              <span style={{ background: "#EDE9FE", color: "#5B21B6", fontSize: 11, padding: "3px 10px", borderRadius: 4, fontWeight: 500 }}>
                Segundo Cerebro activo
              </span>
            </>
          }
        />
        <NotionPage>
          <PageTitle
            emoji="🧬"
            title="ADN del Negocio — Tienda Gómez"
            subtitle="Análisis extraído del onboarding · la base que alimenta todo el sistema"
          />
          <PropertiesRow items={[
            { label: "DUEÑA",      value: "Rosa Gómez · 38 años" },
            { label: "NEGOCIO",    value: "Tienda Gómez · Ropa casual femenina" },
            { label: "ZONA",       value: "Miraflores, Lima" },
            { label: "TICKET",     value: "S/120" },
            { label: "ONBOARDING", value: "22 may 2026 · Loom · 1h 58min" },
          ]} />

          {/* ─────────────────────────────────────────
              BLOQUE 1 — La persona antes del negocio
          ───────────────────────────────────────── */}
          <SectionHeader title="01 · La persona antes del negocio" />
          <NotionCallout borderColor="#5B21B6" bg="#F5F3FF">
            Rosa creció en Villa El Salvador. A los 32 la despidieron de una tienda por departamentos donde vendía ropa. Ese día lloró en el micro de regreso a casa y prometió que nunca más iba a depender de que alguien le diera permiso para trabajar. Empezó con S/800 de sus ahorros vendiendo desde su cuarto. Su hermana le prestó el cuarto del fondo para guardar la ropa.
          </NotionCallout>

          <div style={{ marginTop: 10, marginBottom: 28, border: "1px solid #E9E9E7", borderRadius: 4, overflow: "hidden" }}>
            {[
              { k: "MOTIVACIÓN PROFUNDA",       v: "Demostrar que puede — a ella misma, a sus hijos, y a la jefa que la botó" },
              { k: "LO QUE MÁS LA INDIGNA",     v: "Que despachen mal a las clientas por cómo visten o cuánto parecen tener. Eso le pasó a ella y no se le olvida." },
              { k: "LO QUE LA HACE SENTIR VIVA", v: "Cerrar una venta difícil. Ver a una clienta salir contenta con algo que le queda bien de verdad." },
              { k: "LO QUE NUNCA HARÍA",         v: "Mentirle a una clienta sobre el stock o la talla. 'Prefiero perder la venta que quedar mal.'" },
            ].map((r, i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "196px 1fr",
                padding: "10px 14px",
                borderBottom: i < 3 ? "1px solid #F0EFED" : "none",
                background: i % 2 === 0 ? "#fff" : "#FAFAF9",
              }}>
                <span style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--mono)", paddingTop: 2 }}>{r.k}</span>
                <span style={{ fontSize: 13, color: "#37352F", lineHeight: 1.55 }}>{r.v}</span>
              </div>
            ))}
          </div>

          {/* ─────────────────────────────────────────
              BLOQUE 2 — Voz y criterio de venta
          ───────────────────────────────────────── */}
          <SectionHeader title="02 · Voz y criterio de venta" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>

            {/* Column A — VOZ EN 3 PALABRAS */}
            <div style={{ background: "#FFFBEB", borderLeft: "3px solid #D97706", borderRadius: 4, padding: "14px 14px" }}>
              <div style={{ fontSize: 10, color: "#D97706", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--mono)", marginBottom: 10 }}>
                VOZ EN 3 PALABRAS
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                {["Directa", "Cálida", "De frente"].map(p => (
                  <span key={p} style={{
                    background: "#fff", border: "1px solid #D97706",
                    color: "#92400E", fontSize: 13, fontWeight: 600,
                    padding: "4px 12px", borderRadius: 5,
                  }}>{p}</span>
                ))}
              </div>
              <div style={{ fontSize: 12, color: "#6B6B6B", lineHeight: 1.65 }}>
                Tutea siempre. Usa "amiga", "linda", "mami", "amorcito". Diminutivos naturales — "fotito", "tallita". Sin emojis formales al inicio. Sin "estimada cliente".
              </div>
            </div>

            {/* Column B — FRASES REALES */}
            <div style={{ background: "#FFFBEB", borderLeft: "3px solid #D97706", borderRadius: 4, padding: "14px 14px" }}>
              <div style={{ fontSize: 10, color: "#D97706", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--mono)", marginBottom: 10 }}>
                FRASES REALES DE ROSA
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {[
                  "¿Es para ti amorcito o lo estás buscando para regalar?",
                  "Mira linda te mando fotito con la talla puesta para que veas cómo queda de verdad — no del catálogo.",
                  "Te lo separo hasta las 7pm ¿te queda bien?",
                  "No bajo precio pero si quieres te armo un lookito completo por lo mismo.",
                  "Tengo solo uno en tu talla amiga, ¿lo apartamos?",
                ].map((f, i) => (
                  <div key={i} style={{
                    fontSize: 12, color: "#37352F", lineHeight: 1.45,
                    padding: "5px 8px", background: "#fff",
                    borderRadius: 4, borderLeft: "2px solid #FCD34D",
                  }}>
                    "{f}"
                  </div>
                ))}
              </div>
            </div>

            {/* Column C — NUNCA DIRÍA */}
            <div style={{ background: "#FFF5F5", borderLeft: "3px solid #E53E3E", borderRadius: 4, padding: "14px 14px" }}>
              <div style={{ fontSize: 10, color: "#E53E3E", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--mono)", marginBottom: 10 }}>
                NUNCA DIRÍA
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {[
                  "Descuento del X% — sin contexto ni razón",
                  "'No hay problema' cuando sí hay",
                  "Responder después de 2 horas sin avisar",
                  "'Estimada clienta' o cualquier cosa que suene a robot",
                  "Hablar del producto sin preguntar para qué lo necesita",
                ].map((f, i) => (
                  <div key={i} style={{
                    fontSize: 12, color: "#37352F", lineHeight: 1.45,
                    padding: "5px 8px", background: "#fff",
                    borderRadius: 4, display: "flex", gap: 7, alignItems: "flex-start",
                  }}>
                    <span style={{ color: "#E53E3E", fontSize: 13, flexShrink: 0, lineHeight: 1.2 }}>✕</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Manejo de objeciones */}
          <div style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--mono)", marginBottom: 8, marginTop: 6 }}>
            MANEJO DE OBJECIONES
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 28 }}>
            {/* Toggle 1 — EXPANDED */}
            <ObjToggle
              open={objOpen.caro}
              onToggle={() => tog("caro")}
              title="💬 'Está caro' — 34% de consultas"
              response="Ay amiga mira, yo entiendo que parece caro pero esta tela no te va a decepcionar. Mis clientas me escriben meses después todavía usándola. ¿Cuál es tu tallita? Te mando fotito con la talla puesta para que veas de verdad cómo queda — y si quieres te cuento de qué está hecha."
              note="📍 Rosa dijo en el onboarding: 'Cuando alguien dice que está caro casi siempre es porque no ha visto la prenda de cerca. La foto con la talla puesta cierra eso casi siempre.'"
            />
            {/* Toggle 2 — COLLAPSED */}
            <ObjToggle
              open={objOpen.piensa}
              onToggle={() => tog("piensa")}
              title="💬 'Tengo que pensarlo' — 22%"
            />
            {/* Toggle 3 — COLLAPSED */}
            <ObjToggle
              open={objOpen.talla}
              onToggle={() => tog("talla")}
              title="💬 'No estoy segura de la talla' — 18%"
            />
          </div>

          {/* ─────────────────────────────────────────
              BLOQUE 3 — Cliente ideal real
          ───────────────────────────────────────── */}
          <SectionHeader title="03 · Cliente ideal real" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 28 }}>

            {/* Ideal */}
            <div>
              <NotionCallout borderColor="#0D9488" bg="#F0FDFA">
                <b>Sandra, 34 años, profesora en Surco.</b> Compra cada 5-6 semanas. Siempre escribe "¿qué me recomiendas tú?" antes de elegir. Refiere a sus colegas. Le dijo a Rosa una vez: "En tu tienda me atienden como persona, no como billetera."
              </NotionCallout>
              <div style={{ marginTop: 8, border: "1px solid #E9E9E7", borderRadius: 4, overflow: "hidden" }}>
                {[
                  { k: "TRANSFORMACIÓN REAL",  v: "No compra ropa — compra sentirse bien consigo misma después de una semana difícil." },
                  { k: "SEÑAL DE CLIENTA BUENA", v: "Pregunta qué le recomiendas, no solo el precio." },
                  { k: "NPS",                  v: "Refiere activamente sin que se lo pidan." },
                ].map((r, i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "150px 1fr", padding: "8px 12px", borderBottom: i < 2 ? "1px solid #F0EFED" : "none", background: i % 2 === 0 ? "#fff" : "#FAFAF9" }}>
                    <span style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--mono)", paddingTop: 2 }}>{r.k}</span>
                    <span style={{ fontSize: 12.5, color: "#37352F", lineHeight: 1.5 }}>{r.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Anti-ideal */}
            <div>
              <NotionCallout borderColor="#E53E3E" bg="#FFF5F5">
                <b>La que regatea en público para hacer quedar mal.</b> La que devuelve después de usar con excusa. La que pide precio y bloquea. Rosa dice: "Una vez una señora me hizo reservar tres prendas, no vino, y me bloqueó. Desde entonces le pregunto si puede venir ese día antes de apartar."
              </NotionCallout>
              <div style={{ marginTop: 8, border: "1px solid #E9E9E7", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", padding: "8px 12px", background: "#fff" }}>
                  <span style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--mono)", paddingTop: 2 }}>FILTRO AUTOMÁTICO</span>
                  <span style={{ fontSize: 12.5, color: "#37352F", lineHeight: 1.5 }}>El sistema identifica patrones de estas clientas desde el primer mensaje y alerta al agente.</span>
                </div>
              </div>
            </div>
          </div>

          {/* ─────────────────────────────────────────
              BLOQUE 4 — Sistema y delegación
          ───────────────────────────────────────── */}
          <SectionHeader title="04 · Sistema y delegación" />
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
            <DelegaBlock borderColor="#27500A" bg="#DDEDDA" label="QUÉ QUIERE DELEGAR PRIMERO">
              Responder el inbox de WhatsApp en las noches y los fines de semana. Rosa en el onboarding: <em>"Yo llego a casa a las 9pm con mis hijos esperándome y el celular con 40 mensajes sin leer. Sé que estoy perdiendo ventas pero ya no puedo más con eso sola."</em>
            </DelegaBlock>
            <DelegaBlock borderColor="#D97706" bg="#FFFBEB" label="QUÉ NUNCA DELEGARÍA">
              La decisión de qué entra a la tienda — ese es su ojo, su criterio, lo que hace que todo sea de Tienda Gómez y no de cualquier otra. Y la relación con sus 5 clientas VIP — Sandra y cuatro más — con quienes ya tiene amistad real.
            </DelegaBlock>
            <DelegaBlock borderColor="#9B9A97" bg="#F7F6F3" label="HISTORIA PREVIA CON AGENCIAS">
              Contrató un CM hace 14 meses. S/650 al mes, 4 meses. Hizo contenido "bonito" pero ninguna venta nueva atribuible. Rosa: <em>"Publicaba como si fuera una tienda de lujo de San Isidro. Mis clientas son mujeres reales de Miraflores y Surco — eso no era yo."</em> Lo dejó ir después del cuarto mes.
            </DelegaBlock>
            <DelegaBlock borderColor="#5B21B6" bg="#F5F3FF" label="VISIÓN EN 2 AÑOS">
              Que el negocio funcione cuando ella no está. Poder ir a recoger a sus hijos sin revisar el celular cada 5 minutos. Rosa: <em>"No quiero un negocio más grande necesariamente — quiero uno que no me necesite a mí para existir cada día."</em>
            </DelegaBlock>
          </div>

          {/* ─────────────────────────────────────────
              BLOQUE 5 — Sistema Prompt
          ───────────────────────────────────────── */}
          <SectionHeader title="05 · Sistema Prompt — Segundo Cerebro activo" />
          <div style={{ background: "#1C1C1E", borderRadius: 8, padding: "20px 20px 16px", marginBottom: 14, position: "relative" }}>
            <div style={{ position: "absolute", top: 14, right: 14, display: "flex", gap: 6 }}>
              <span style={{ background: "#2A1040", color: "#A78BFA", fontSize: 10, fontFamily: "var(--mono)", padding: "2px 8px", borderRadius: 4 }}>claude-sonnet-4-5</span>
              <span style={{ background: "#0A2018", color: "#4ADE80", fontSize: 10, fontFamily: "var(--mono)", padding: "2px 8px", borderRadius: 4 }}>● Activo</span>
            </div>
            <pre style={{ fontFamily: "var(--mono)", fontSize: 12, color: "#E5E5E5", lineHeight: 1.75, whiteSpace: "pre-wrap", margin: 0, paddingRight: 160 }}>{`SISTEMA: Eres el Segundo Cerebro de Tienda Gómez.

QUIÉN ES ROSA:
38 años. Villa El Salvador → Miraflores. Construyó este
negocio sola después de que la despidieron. Su motivación
es demostrar que puede — a ella misma y a sus hijos.
Nunca miente sobre stock. Prefiere perder la venta.

VOZ: Directa · Cálida · De frente.
Tutea siempre. "Amiga", "linda", "mami", "amorcito".
Diminutivos naturales. Nunca suenes a robot ni a agencia.

OBJECIÓN "está caro": No defiendas el precio directo.
Pregunta la talla, manda foto real con prenda puesta,
ofrece apartar hasta hora específica.

OBJECIÓN "tengo que pensarlo": No presiones.
"Claro amiga, si quieres te lo aparto un ratito mientras
decides — solo dime tu tallita."

CLIENTE IDEAL: Sandra-perfil. Mujeres 28-42, trabajan,
buscan sentirse bien. Pregunta para qué es antes de
recomendar. Filtra: regatea en público, devuelve con
excusa, pide precio y bloquea.

LÍMITE ABSOLUTO: Rosa elige qué entra a la tienda.
Nunca sugieras cambios en los productos. Nunca decidas
por ella en sus clientas VIP.`}</pre>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
            {["📄 12 documentos indexados", "📋 47 SOPs activos", "🎥 1 sesión Loom · 1h 58min"].map(p => (
              <span key={p} style={{ background: "#F1F1EF", color: "#6B6B6B", fontSize: 11.5, padding: "4px 12px", borderRadius: 4 }}>{p}</span>
            ))}
          </div>

          <NotionCallout icon="✦" borderColor="#27500A" bg="#DDEDDA">
            <b>Este sistema prompt fue construido escuchando a Rosa hablar de su negocio durante 1 hora 58 minutos.</b> No es un template — es Rosa.
          </NotionCallout>
        </NotionPage>
      </div>
    </Surface>
  );
}

function ObjToggle({ open, onToggle, title, response, note }) {
  return (
    <div style={{ border: "1px solid #F0EFED", borderRadius: 4 }}>
      <button
        onClick={onToggle}
        style={{
          all: "unset", display: "flex", alignItems: "center", gap: 8,
          width: "100%", boxSizing: "border-box",
          padding: "10px 14px", cursor: "pointer",
          background: open ? "#FAFAF9" : "#fff",
          borderRadius: open ? "4px 4px 0 0" : 4,
        }}
      >
        <span style={{ fontSize: 12, color: "#9B9A97", transform: open ? "rotate(90deg)" : "none", display: "inline-block", transition: "transform 0.15s", flexShrink: 0 }}>▶</span>
        <span style={{ fontSize: 13.5, fontWeight: 500, color: "#37352F", flex: 1 }}>{title}</span>
      </button>
      {open && response && (
        <div style={{ borderTop: "1px solid #F0EFED", padding: "14px 20px 14px 38px" }}>
          <div style={{ fontSize: 13.5, color: "#37352F", lineHeight: 1.7, fontStyle: "italic", marginBottom: 12 }}>
            "{response}"
          </div>
          {note && (
            <div style={{ background: "#F7F6F3", borderLeft: "3px solid #9B9A97", borderRadius: 4, padding: "8px 12px", fontSize: 12.5, color: "#6B6B6B", lineHeight: 1.55 }}>
              {note}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DelegaBlock({ label, borderColor, bg, children }) {
  return (
    <div style={{ background: bg, borderLeft: `3px solid ${borderColor}`, borderRadius: 4, padding: "12px 16px" }}>
      <div style={{ fontSize: 10, color: borderColor === "#9B9A97" ? "#9B9A97" : borderColor, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--mono)", marginBottom: 8, fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ fontSize: 13, color: "#37352F", lineHeight: 1.65 }}>{children}</div>
    </div>
  );
}

export { ScreenOnboarding };
