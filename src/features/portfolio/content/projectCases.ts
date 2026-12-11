interface ProjectCase {
  contribution: string;
  flow: readonly string[];
  verified: string;
  demoNote: string;
  evidence?: string;
}

export const PROJECT_CASES: Readonly<Partial<Record<string, ProjectCase>>> = {
  "secure-service-desk": {
    contribution: "Implementé el recorrido de tickets y separé las reglas de acceso de las transiciones de estado. La interfaz distingue comentarios públicos de notas internas.",
    flow: ["Una persona abre un ticket y añade un comentario público.", "Soporte revisa el ticket, registra una nota interna y cambia el estado.", "La persona solicitante ve el comentario y el nuevo estado, pero no la nota interna."],
    verified: "Chromium contra el stack efímero confirmó registro, login, permisos, cambios de estado y cierre. Los adaptadores S3/SQS se probaron en local con Floci, no en AWS.",
    demoNote: "Simulación pública del escritorio de tickets. Usa datos ficticios, no inicia sesión en el sistema real y se reinicia al recargar.",
    evidence: "https://github.com/0xStyx507/secure-service-desk/actions/runs/48451066759/job/148828350123",
  },
  "developer-community-platform": {
    contribution: "Conecté la interfaz Next.js con la API Spring Boot y PostgreSQL para publicar, responder y aplicar permisos distintos a autores, lectores e invitados.",
    flow: ["Una persona autenticada publica un hilo.", "Otra persona entra desde una sesión independiente y responde.", "Un invitado puede leer la respuesta persistida, pero no modificar el hilo."],
    verified: "El flujo se ejecutó con Chromium, sesiones separadas y una base PostgreSQL limpia. Se comprobó persistencia y acceso de invitado de solo lectura.",
    demoNote: "Simulación pública por roles; no usa cuentas reales ni persiste cambios en un servidor.",
    evidence: "https://github.com/0xStyx507/Developer-Community-Platform/actions/runs/48425597887/job/148738234405",
  },
  "real-time-operations-center": {
    contribution: "Construí Relay Chat como MVP en Go y Next.js. El chat conserva el borrador mientras se recupera la conexión y sincroniza el historial que faltaba.",
    flow: ["Dos clientes se autentican y entran a una sala.", "Durante una desconexión, uno de ellos recibe un mensaje pendiente en el historial.", "Al reconectar, el historial se recupera una vez, sin duplicados, y el borrador sigue disponible."],
    verified: "Se probó el flujo real con PostgreSQL y Redis desechables. El CI verificó la integración con dos clientes. El alcance es chat con reconexión, no una consola completa de incidentes.",
    demoNote: "Simula los mensajes y la reconexión en el navegador. No usa la API ni persistencia real.",
    evidence: "https://github.com/0xStyx507/real-time-operations-center/actions/runs/48457012622",
  },
  "digital-banking-platform": {
    contribution: "Construí una simulación de banca con API en Go, clientes web y móvil, MFA y una clave estable para reintentar transferencias sin duplicar movimientos.",
    flow: ["Una cuenta ficticia inicia una transferencia de USD 2.50.", "El cliente pierde la respuesta y vuelve a enviar la misma operación.", "El ledger registra un solo débito y un solo crédito."],
    verified: "La prueba web se ejecutó en Chromium sobre Compose. Una prueba separada en un emulador Android comprobó el reintento tras reiniciar el proceso; no fue un recorrido visual de la app.",
    demoNote: "Puedes ejecutar la versión pública en local: usa Go, JavaScript y datos ficticios en memoria para probar una transferencia y repetirla con la misma clave. No incluye MFA, TigerBeetle ni cliente móvil. No hay demo alojada.",
  },
  "detection-engineering-lab": {
    contribution: "Construí un laboratorio offline en Python que aplica seis reglas de detección y conserva los eventos que motivan cada alerta. El reporte incluye qué revisar primero.",
    flow: ["Elige un escenario de datos ficticios.", "Filtra las alertas por regla y abre una para ver los eventos que la activaron.", "Examina la evidencia y la guía de revisión antes de sacar conclusiones."],
    verified: "35 pruebas automatizadas en Python 3.11 y 3.12. El escenario principal reúne 16 eventos y 6 alertas; el escenario alternativo muestra 10 eventos y 3 alertas.",
    demoNote: "Puedes explorar resultados ya generados con datos ficticios, sin iniciar sesión. La demo no ejecuta reglas nuevas ni ingiere registros de un SIEM.",
  },
};

export function projectCaseHref(slug: string): string | null {
  return Object.hasOwn(PROJECT_CASES, slug) ? `/proyectos/${slug}/` : null;
}
