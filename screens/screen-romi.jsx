import React, { useRef, useEffect } from 'react';
import {
  Surface, Sidebar, TopBar, NotionPage, PageTitle,
  PropertiesRow, SectionHeader, NotionCallout, StatusPill,
} from '../shell.jsx';

function ScreenRomi({ onNav }) {
  return (
    <Surface>
      <Sidebar active="romi" onNav={onNav} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar
          crumbs={["ws.tienda-gomez", "Dashboard ROMI"]}
          right={
            <>
              <PeriodTabs />
              <button style={outBtn}>Exportar PDF</button>
            </>
          }
        />
        <NotionPage>
          <PageTitle
            emoji="📊"
            title="Dashboard ROMI — Mayo 2026"
            subtitle="Retorno sobre la inversión en Meta Ads · datos consolidados"
          />
          <PropertiesRow items={[
            { label: "PERIODO",    value: "01 may – 22 may 2026" },
            { label: "FUENTE",     value: "Meta Ads API · sync 08:00 AM" },
            { label: "ATRIBUCIÓN", value: "Last click · ventana 7d" },
          ]} />

          {/* ── 5 metric callouts ── */}
          <SectionHeader title="Métricas del periodo" />
          <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
            <MetCallout label="Inversión"           value="S/800"   border="#9B9A97" sub="67% presupuesto S/1,200" />
            <MetCallout label="Ingresos atribuidos" value="S/2,560" border="#27500A" sub="+S/480 vs. abril" />
            <MetCallout label="ROMI"                value="3.2×"   border="#27500A" sub="+0.4× objetivo 2.5×" />
            <MetCallout label="CPL"                 value="S/17"   border="#27500A" sub="-S/2.4 benchmark S/22" />
            <MetCallout label="Leads"               value="47"     border="#1E40AF" sub="+12 meta 60" />
          </div>

          {/* ── Chart.js canvas ── */}
          <SectionHeader title="Leads vs. Conversiones · 4 semanas" />
          <div style={{ border: "1px solid #E9E9E7", borderRadius: 6, padding: "16px 20px 8px", marginBottom: 28 }}>
            <div style={{ display: "flex", gap: 16, marginBottom: 12, justifyContent: "flex-end" }}>
              <Legend color="#0066FF" label="Leads" />
              <Legend color="#6B47DC" label="Conversiones" />
              <Legend color="#27500A" label="ROMI" line />
            </div>
            <RomiChart />
          </div>

          {/* ── Detalle por campaña ── */}
          <SectionHeader title="Detalle por campaña" hint="2 activas · CPL y ROMI por unidad" />
          <div style={{ border: "1px solid #E9E9E7", borderRadius: 4, overflow: "hidden", marginBottom: 28 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#F7F6F3" }}>
                  {["CAMPAÑA","INVERSIÓN","LEADS","CPL","CONVERSIONES","INGRESOS","ROMI","TENDENCIA 7D"].map(h => (
                    <th key={h} style={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #F0EFED" }}>
                  <td style={TD}>📣 Colección invierno · Conjuntos</td>
                  <td style={TDMONO}>S/480</td>
                  <td style={TDMONO}>31</td>
                  <td style={TDMONO}>S/15.5</td>
                  <td style={TDMONO}>7</td>
                  <td style={TDMONO}>S/1,720</td>
                  <td style={{ ...TDMONO, color: "#27500A", fontWeight: 600 }}>3.6×</td>
                  <td style={TD}><Spark data={[12,10,14,11,16,19,15]} color="#27500A" /></td>
                </tr>
                <tr style={{ borderBottom: "1px solid #F0EFED" }}>
                  <td style={TD}>📣 Liquidación blusas estampadas</td>
                  <td style={TDMONO}>S/320</td>
                  <td style={TDMONO}>16</td>
                  <td style={TDMONO}>S/20.0</td>
                  <td style={TDMONO}>4</td>
                  <td style={TDMONO}>S/840</td>
                  <td style={{ ...TDMONO, color: "#633806", fontWeight: 600 }}>2.6×</td>
                  <td style={TD}><Spark data={[9,8,7,6,8,5,4]} color="#633806" /></td>
                </tr>
                <tr style={{ background: "#F7F6F3", fontWeight: 600 }}>
                  <td style={TD}>Total</td>
                  <td style={TDMONO}>S/800</td>
                  <td style={TDMONO}>47</td>
                  <td style={TDMONO}>S/17.0</td>
                  <td style={TDMONO}>11</td>
                  <td style={TDMONO}>S/2,560</td>
                  <td style={{ ...TDMONO, color: "#27500A", fontWeight: 700 }}>3.2×</td>
                  <td style={TD}></td>
                </tr>
              </tbody>
            </table>
          </div>

          <NotionCallout icon="⚡" borderColor="#27500A" bg="#DDEDDA">
            <b>Datos sincronizados automáticamente</b> vía Flujo Make → Meta Ads API.
            Actualización diaria <span style={{ fontFamily: "var(--mono)", fontSize: 11.5 }}>08:00 AM (GMT-5)</span>.
            Último ciclo: hace <span style={{ fontFamily: "var(--mono)", fontSize: 11.5 }}>3 h 14 min</span> · sin errores.
          </NotionCallout>
        </NotionPage>
      </div>
    </Surface>
  );
}

/* ── Period tabs ── */
function PeriodTabs() {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {["Semana","Mes","Trimestre","Año"].map(p => (
        <button key={p} style={{
          all: "unset", padding: "3px 10px", fontSize: 12, cursor: "pointer",
          color: p === "Mes" ? "#37352F" : "#9B9A97",
          fontWeight: p === "Mes" ? 600 : 400,
          borderBottom: p === "Mes" ? "2px solid #37352F" : "2px solid transparent",
        }}>{p}</button>
      ))}
    </div>
  );
}

/* ── Metric callout ── */
function MetCallout({ label, value, border, sub }) {
  return (
    <div style={{ flex: 1, background: "#F7F6F3", borderLeft: `3px solid ${border}`, borderRadius: 4, padding: "12px 14px" }}>
      <div style={{ fontSize: 10, color: "#9B9A97", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 5, fontFamily: "var(--mono)" }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 700, color: "#37352F", lineHeight: 1.1, letterSpacing: "-0.02em" }}>{value}</div>
      <div style={{ fontSize: 11, color: "#6B6B6B", marginTop: 4 }}>{sub}</div>
    </div>
  );
}

/* ── Legend ── */
function Legend({ color, label, line }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "#6B6B6B" }}>
      {line
        ? <span style={{ width: 14, height: 2, background: color, borderRadius: 1 }} />
        : <span style={{ width: 8, height: 8, background: color, borderRadius: 2 }} />
      }
      {label}
    </span>
  );
}

/* ── Chart.js canvas ── */
function RomiChart() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let chartInstance = null;
    let timer = null;

    function buildChart() {
      if (!window.Chart) {
        timer = setTimeout(buildChart, 80);
        return;
      }
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      chartInstance = new window.Chart(ctx, {
        data: {
          labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
          datasets: [
            {
              type: 'bar',
              label: 'Leads',
              data: [10, 12, 11, 14],
              backgroundColor: '#0066FF',
              borderRadius: 2,
              order: 2,
              yAxisID: 'y',
            },
            {
              type: 'bar',
              label: 'Conversiones',
              data: [2, 3, 3, 3],
              backgroundColor: '#6B47DC',
              borderRadius: 2,
              order: 2,
              yAxisID: 'y',
            },
            {
              type: 'line',
              label: 'ROMI',
              data: [2.4, 2.8, 3.1, 3.6],
              borderColor: '#27500A',
              backgroundColor: 'transparent',
              borderWidth: 2,
              pointBackgroundColor: '#fff',
              pointBorderColor: '#27500A',
              pointBorderWidth: 2,
              pointRadius: 4,
              tension: 0.35,
              order: 1,
              yAxisID: 'y2',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            y: {
              min: 0, max: 16,
              grid: { color: '#F0EFED' },
              ticks: {
                font: { family: "'JetBrains Mono', monospace", size: 10 },
                color: '#9B9A97',
              },
            },
            y2: {
              position: 'right',
              min: 0, max: 4,
              grid: { display: false },
              ticks: {
                font: { family: "'JetBrains Mono', monospace", size: 10 },
                color: '#9B9A97',
                callback: (v) => v + '×',
              },
            },
            x: {
              grid: { display: false },
              ticks: {
                font: { family: 'Inter, sans-serif', size: 10 },
                color: '#9B9A97',
              },
            },
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const label = ctx.dataset.label || '';
                  const val = ctx.parsed.y;
                  return label === 'ROMI' ? ` ${label}: ${val}×` : ` ${label}: ${val}`;
                },
              },
            },
          },
        },
      });
    }

    buildChart();

    return () => {
      clearTimeout(timer);
      if (chartInstance) chartInstance.destroy();
    };
  }, []);

  return (
    <div style={{ height: 200, position: "relative" }}>
      <canvas ref={canvasRef} />
    </div>
  );
}

/* ── Sparkline ── */
function Spark({ data, color }) {
  const w = 90, h = 22;
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const step = w / (data.length - 1);
  const pts = data.map((v, i) => [i * step, h - ((v - min) / range) * (h - 4) - 2]);
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ display: "block" }}>
      <path d={path + ` L ${w} ${h} L 0 ${h} Z`} fill={color} opacity="0.15" />
      <path d={path} fill="none" stroke={color} strokeWidth="1.5" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="2.5" fill={color} />
    </svg>
  );
}

const TH = { padding: "8px 12px", textAlign: "left", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", color: "#9B9A97", fontWeight: 500, borderBottom: "1px solid #E9E9E7" };
const TD = { padding: "10px 12px", color: "#37352F", verticalAlign: "middle", fontSize: 13 };
const TDMONO = { ...TD, fontFamily: "var(--mono)", fontSize: 12, textAlign: "right" };
const outBtn = { background: "transparent", border: "1px solid #E9E9E7", borderRadius: 4, padding: "4px 12px", fontSize: 12, color: "#6B6B6B", cursor: "pointer" };

export { ScreenRomi, Spark };
