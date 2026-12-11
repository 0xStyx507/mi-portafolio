export const PROFILES = {
  "full-stack": {
    label: "Full Stack",
    path: "/",
    cv: "full-stack.pdf",
    title: "Ingeniero de Software Full Stack",
    summary: "Construyo funcionalidades de punta a punta: interfaz, lógica de negocio, APIs y datos. Trabajo con TypeScript, Java y Go, con foco en integración y seguridad aplicada.",
    projectContext: "Flujos completos y decisiones técnicas: tickets, comunidad, mensajería y banca simulada.",
    projects: null,
  },
  cloud: {
    label: "Cloud",
    path: "/cloud/",
    cv: "cloud.pdf",
    title: "Cloud Engineer Jr.",
    summary: "Experiencia práctica en automatización de despliegues, diagnóstico con logs y validación de estabilidad. Los proyectos muestran qué se comprobó en local o en CI, sin presentar esos entornos como producción.",
    projectContext: "Contenedores, pipelines y validaciones de entrega reproducibles.",
    projects: ["secure-service-desk", "real-time-operations-center", "digital-banking-platform"],
  },
  ciberseguridad: {
    label: "Ciberseguridad",
    path: "/ciberseguridad/",
    cv: "ciberseguridad.pdf",
    title: "Analista de Ciberseguridad y Monitoreo",
    summary: "Trabajo en monitoreo y seguridad aplicada. Uso mi base de desarrollo para entender el flujo de una aplicación, validar controles y analizar evidencias sin perder el contexto operativo.",
    projectContext: "Detección y triage con datos ficticios, además de controles verificables de acceso y auditoría.",
    projects: ["secure-service-desk", "real-time-operations-center", "digital-banking-platform", "detection-engineering-lab"],
  },
} as const;

export type ProfileId = keyof typeof PROFILES;

export const PROFILE_ONLY_PROJECTS: Readonly<Partial<Record<string, ProfileId>>> = {
  "detection-engineering-lab": "ciberseguridad",
};

export const PROFILE_PROJECT_SUMMARIES: Record<ProfileId, Readonly<Partial<Record<string, string>>>> = {
  "full-stack": {},
  cloud: {
    "secure-service-desk": "Pipeline de pruebas y análisis de dependencias en GitHub Actions. Los adaptadores S3 y SQS se probaron en local con Floci; el proyecto no se desplegó en AWS.",
    "real-time-operations-center": "Go, Next.js, PostgreSQL y Redis con pruebas de integración en CI. La configuración de Terraform se validó, sin desplegar infraestructura en AWS.",
    "digital-banking-platform": "Entorno reproducible con Docker Compose para API, web y datos. Los flujos con cuentas ficticias se verificaron en CI; no es un despliegue bancario real.",
  },
  ciberseguridad: {
    "real-time-operations-center": "Autenticación WebSocket, acceso por pertenencia a una sala y validación con dos clientes. Incluye métricas y trazas en laboratorio y análisis de dependencias en CI.",
    "secure-service-desk": "MFA, permisos por rol y recurso, y auditoría. En una prueba del sistema real, una nota interna era visible para el personal autorizado, pero no para quien abrió el ticket.",
    "digital-banking-platform": "MFA y confirmación explícita de operaciones sensibles. En una prueba con datos ficticios, reintentar una transferencia tras perder la respuesta produjo un solo débito y un solo crédito.",
  },
};
