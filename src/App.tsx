import { FC, SVGProps, useEffect } from "react";

/**
 * Consolidado Comparativo — Tabla maestra 12 dimensiones
 * Estilo visual alineado al Visualizer de Stakeholders (sin dependencias externas)
 * - Presenta EXACTAMENTE las preguntas provistas (sin modificar texto)
 * - Tabla 4 columnas (Decisores/Implementadores x Público/Privado)
 * - Encabezado y cromática consistente (gradientes, tarjetas, tipografía)
 * - Botón Exportar TXT con el contenido de la tabla
 * - Smoke tests (console) para validar integridad de datos
 */

// ====== Icono local simple ======
const IconTable = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path
      d="M3 9h18M3 15h18M9 3v18M15 3v18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

// ====== Datos EXACTOS ======

type Row = {
  dimension: string;
  dp: string; // Decisores – Sector Público
  dv: string; // Decisores – Sector Privado
  ip: string; // Implementadores – Sector Público
  iv: string; // Implementadores – Sector Privado
};

const ROWS: readonly Row[] = [
  {
    dimension: "01. Barreras actuales",
    dp: "¿Qué obstáculos (presupuesto, normas, política, talento) frenan la adopción de proyectos de modernización digital?",
    dv: "¿Qué obstáculos internos (presupuesto, gobernanza, compliance) o externos (regulación, competencia) retrasan la ejecución de proyectos?",
    ip: "¿Qué procesos internos, burocracia o requisitos regulatorios dificultan la ejecución de proyectos digitales?",
    iv: "¿Qué procesos internos (ciclos de aprobación, sistemas legados, compliance) o restricciones presupuestales frenan la adopción de nuevas arquitecturas?",
  },
  {
    dimension: "02. Prioridades estratégicas",
    dp: "¿Qué resultados clave (eficiencia, transparencia, servicio al ciudadano, control fiscal) esperan alcanzar?",
    dv: "¿Qué resultados (crecimiento de ingresos, optimización de costos, ventaja competitiva) buscan con estas transformaciones?",
    ip: "¿Qué capacidades (automatización, ciberseguridad, interoperabilidad, analítica) son críticas para el éxito de estas iniciativas?",
    iv: "¿Qué capacidades técnicas (infraestructura como código, resiliencia, observabilidad, seguridad cloud) necesita TI para sostener la transformación?",
  },
  {
    dimension: "03. Intereses profesionales",
    dp: "¿Qué áreas de innovación (gobierno digital, IA, ciberseguridad, interoperabilidad) son más prioritarias?",
    dv: "¿Qué áreas (IA/ML, automatización, analítica avanzada, nube, seguridad) son prioritarias para la evolución empresarial?",
    ip: "¿Qué competencias tecnológicas (cloud, DevOps, seguridad de la información, arquitectura de datos) son más relevantes para su equipo?",
    iv: "¿Qué áreas (microservicios, contenedores, automatización, analítica avanzada, IA operativa) son prioritarias para fortalecer al equipo?",
  },
  {
    dimension: "04. Riesgos percibidos",
    dp: "¿Qué riesgos (ciberseguridad, continuidad, compras públicas, presupuesto) generan dudas al aprobar proyectos?",
    dv: "¿Qué riesgos (sobrecostos, dependencia de proveedores, integración con legados, time-to-value) generan cautela?",
    ip: "¿Qué riesgos operativos (downtime, vulnerabilidades, brechas de cumplimiento) generan mayor preocupación al implementar?",
    iv: "¿Qué riesgos (pérdida de datos, interrupciones, lock-in, sobrecostos) generan más preocupación al desplegar soluciones?",
  },
  {
    dimension: "05. Visión a futuro",
    dp: "¿Qué legado o cambio estructural desean dejar en su ministerio con estas transformaciones?",
    dv: "¿Cómo imagina que su empresa competirá y crecerá en 3–5 años tras estas transformaciones?",
    ip: "¿Cómo deberían funcionar la arquitectura y procesos de TI de la entidad tras consolidar estas iniciativas?",
    iv: "¿Cómo debería funcionar el área de TI en 3–5 años para garantizar agilidad, estabilidad y escalabilidad?",
  },
  {
    dimension: "06. Incentivos y alineación",
    dp: "¿Qué incentivos (impacto social, cumplimiento de metas, reconocimientos sectoriales) reforzarían el compromiso?",
    dv: "¿Qué criterios (ROI, TCO, payback, KPIs, desempeño financiero) son decisivos para avalar proyectos?",
    ip: "¿Qué apoyos (recursos, certificaciones, presupuesto, formación) motivarían más a su equipo?",
    iv: "¿Qué reconocimientos (KPIs de despliegue, reducción de incidentes, certificaciones, productividad) reforzarían el compromiso de TI?",
  },
  {
    dimension: "07. Red de influencia",
    dp: "¿Qué actores (gabinete, organismos multilaterales, entes de control, ciudadanía) influyen en las decisiones?",
    dv: "¿Qué actores internos (junta, comité de estrategia, unidades de negocio) o externos (consultoras, analistas, gremios) influyen más?",
    ip: "¿Qué comunidades técnicas internas (arquitectura, seguridad) o externas (foros de CIOs, multilaterales) guían sus decisiones?",
    iv: "¿Qué comunidades o foros técnicos (Oracle User Groups, conferencias DevOps, asociaciones) influyen más en sus decisiones?",
  },
  {
    dimension: "08. Proveedores actuales",
    dp: "¿Qué proveedores (Oracle, Microsoft, AWS, firmas locales) son referentes en proyectos similares?",
    dv: "¿Qué proveedores tecnológicos (Oracle, Microsoft, Red Hat, AWS, consultoras locales) han sido considerados o utilizados?",
    ip: "¿Qué proveedores o consultoras (Oracle, AWS, Microsoft, Red Hat, locales) han apoyado en proyectos similares y cómo evalúan su desempeño?",
    iv: "¿Qué integradores o tecnologías (Oracle, Red Hat, AWS, Azure, Microsoft, locales) han demostrado valor en proyectos similares?",
  },
  {
    dimension: "09. Madurez digital",
    dp: "¿Cómo describen el nivel de digitalización en su ministerio (portales, apps, interoperabilidad, datos abiertos)?",
    dv: "¿Cómo evalúan el nivel de madurez digital en cuanto a adopción cloud, gestión de datos, seguridad y velocidad de innovación?",
    ip: "¿Cómo evalúan la madurez digital de la entidad en adopción cloud, DevOps, automatización y ciberseguridad?",
    iv: "¿Cómo evalúan la madurez de la organización en DevOps (CI/CD, testing, despliegue continuo, FinOps) y adopción multicloud?",
  },
  {
    dimension: "10. Motivadores clave",
    dp: "¿Qué factores (mejorar experiencia ciudadana, optimizar costos, fortalecer gobernanza, confianza pública) impulsan estas iniciativas?",
    dv: "¿Qué beneficios (agilidad, resiliencia, eficiencia, mejor experiencia cliente) motivan más estas inversiones?",
    ip: "¿Qué factores (resiliencia, continuidad, eficiencia operativa, cumplimiento) impulsan más a los equipos de TI públicos?",
    iv: "¿Qué beneficios (agilidad de entrega, estabilidad de servicios, reducción de incidentes, ahorro de costos) motivan más a los equipos de TI privados?",
  },
  {
    dimension: "11. Criterios de éxito",
    dp: "¿Qué evidencias (reducción de trámites, ahorro de costos, agilidad, adopción ciudadana) validan el éxito del proyecto?",
    dv: "¿Qué resultados (eficiencia, reducción de costos, rapidez en time-to-market, innovación) esperan obtener?",
    ip: "¿Qué mejoras (uptime, despliegues rápidos, reducción de TCO, seguridad reforzada) necesitan para considerar un proyecto exitoso?",
    iv: "¿Qué mejoras (menos fallos en producción, recuperación más rápida, mayor velocidad de releases, reducción de TCO) evidencian éxito?",
  },
  {
    dimension: "12. Lecciones previas",
    dp: "¿Qué experiencias negativas (demoras, sobrecostos, baja adopción) desean evitar?",
    dv: "¿Qué experiencias (demoras, costos imprevistos, bajo retorno, dificultades de adopción) buscan evitar?",
    ip: "¿Qué errores pasados (migraciones inconclusas, integraciones fallidas, falta de soporte) quieren evitar?",
    iv: "¿Qué errores (despliegues manuales, falta de rollback, integraciones fallidas, configuraciones dispersas) deben evitarse?",
  },
] as const;

// ====== Utilidades ======
function cls(...arr: Array<string | false | null | undefined>) {
  return arr.filter(Boolean).join(" ");
}

function exportTXT() {
  const header =
    "Tabla comparativa – Mapa Descriptivo del Cliente (Datum RedSoft)\n\n";
  const lines: string[] = [];
  lines.push(
    "Dimensión\tDecisores – Sector Público\tDecisores – Sector Privado\tImplementadores – Sector Público\tImplementadores – Sector Privado"
  );
  for (const r of ROWS) {
    lines.push(`${r.dimension}\t${r.dp}\t${r.dv}\t${r.ip}\t${r.iv}`);
  }
  const blob = new Blob([header + lines.join("\n")], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "consolidado_comparativo.txt";
  a.click();
  URL.revokeObjectURL(url);
}

// ====== Tests (consola) ======
function runTests() {
  const results: Array<{ name: string; pass: boolean; info?: string }> = [];
  // 1) 12 filas exactamente
  results.push({
    name: "Tiene 12 dimensiones",
    pass: ROWS.length === 12,
    info: `rows=${ROWS.length}`,
  });
  // 2) Campos no vacíos
  const empties = ROWS.filter(
    (r) => !r.dimension || !r.dp || !r.dv || !r.ip || !r.iv
  ).length;
  results.push({
    name: "Celdas no vacías",
    pass: empties === 0,
    info: `vacias=${empties}`,
  });
  // 3) Las preguntas no fueron alteradas (chequeo de caracteres especiales presentes)
  const hasSpecials = ROWS.every(
    (r) =>
      r.dp.includes("¿") &&
      r.dv.includes("¿") &&
      r.ip.includes("¿") &&
      r.iv.includes("¿")
  );
  results.push({ name: "Preguntas preservadas (¿)", pass: hasSpecials });
  // 4) Encabezados consistentes
  const okHeaders =
    ROWS[0].dp.includes("modernización digital") &&
    ROWS[11].iv.includes("configuraciones dispersas");
  results.push({ name: "Spot-check contenido", pass: okHeaders });
  // Reporte
  // eslint-disable-next-line no-console
  console.table(results);
}

// ====== Componente principal ======
const App: FC = () => {
  useEffect(() => runTests(), []);

  return (
    <div
      className={cls(
        "min-h-screen w-full text-white",
        "bg-gradient-to-br from-slate-900 via-blue-950 to-black"
      )}
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <IconTable className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold tracking-tight">
                📊 Tabla comparativa – Mapa Descriptivo del Cliente
              </h1>
              <p className="text-xs/5 text-white/60">
                Consolidado de 12 dimensiones × 4 públicos
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={exportTXT}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-3 py-1.5 text-sm shadow hover:shadow-lg active:scale-[.99]"
            >
              Exportar TXT
            </button>
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[inset_0_1px_0_0_rgba(255,255,255,.1)]">
          <div className="relative">
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/0 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/0 blur-3xl" />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="bg-white/10 text-white">
                  <th className="px-4 py-3 border-b border-white/10 w-[220px]">
                    Dimensión
                  </th>
                  <th className="px-4 py-3 border-b border-white/10">
                    Decisores – Sector Público
                  </th>
                  <th className="px-4 py-3 border-b border-white/10">
                    Decisores – Sector Privado
                  </th>
                  <th className="px-4 py-3 border-b border-white/10">
                    Implementadores – Sector Público
                  </th>
                  <th className="px-4 py-3 border-b border-white/10">
                    Implementadores – Sector Privado
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr
                    key={r.dimension}
                    className="hover:bg-white/10 transition"
                  >
                    <td className="align-top px-4 py-4 border-t border-white/10 font-semibold text-white/90">
                      {r.dimension}
                    </td>
                    <td className="align-top px-4 py-4 border-t border-white/10 text-white/90">
                      {r.dp}
                    </td>
                    <td className="align-top px-4 py-4 border-t border-white/10 text-white/90">
                      {r.dv}
                    </td>
                    <td className="align-top px-4 py-4 border-t border-white/10 text-white/90">
                      {r.ip}
                    </td>
                    <td className="align-top px-4 py-4 border-t border-white/10 text-white/90">
                      {r.iv}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Nota final (exacta del requerimiento) */}
        <div className="mt-6 text-white/80 text-sm leading-relaxed">
          Este consolidado le da a Datum RedSoft una{" "}
          <strong>visión panorámica de sus stakeholders</strong>, mostrando en
          paralelo{" "}
          <strong>
            qué preocupa, qué motiva, qué esperan y qué quieren evitar
          </strong>{" "}
          tanto decisores como implementadores, en público y privado.
        </div>
      </div>

      {/* Footer */}
      <div className="pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-white/40">
            Datum RedSoft · Direccionamiento Estratégico · ©{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
