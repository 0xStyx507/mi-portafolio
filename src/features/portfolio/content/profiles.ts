export const PROFILES = {
  "full-stack": {
    label: "Full Stack",
    path: "/",
    title: "Ingeniero de Software Full Stack",
    summary: "Construyo funcionalidades de punta a punta: interfaz, lógica de negocio, APIs y datos. Trabajo con TypeScript, Java y Go, con foco en integración y seguridad aplicada.",
    projectContext: "Flujos completos y decisiones técnicas: tickets, comunidad, mensajería y banca simulada.",
    projects: null,
  },
  cloud: {
    label: "Cloud",
    path: "/cloud/",
    title: "Cloud Engineer Jr.",
    summary: "Experiencia práctica en automatización de despliegues, diagnóstico con logs y validación de estabilidad. Los proyectos muestran qué se comprobó en local o en CI, sin presentar esos entornos como producción.",
    projectContext: "Contenedores, pipelines y validaciones de entrega reproducibles.",
    projects: ["secure-service-desk", "real-time-operations-center", "digital-banking-platform"],
  },
  ciberseguridad: {
    label: "Ciberseguridad",
    path: "/ciberseguridad/",
    title: "Analista de Ciberseguridad y Monitoreo",
    summary: "Trabajo en monitoreo y seguridad aplicada. Uso mi base de desarrollo para entender el flujo de una aplicación, validar controles y analizar evidencias sin perder el contexto operativo.",
    projectContext: "Controles verificables: MFA, permisos, auditoría y validación de dependencias.",
    projects: ["secure-service-desk", "digital-banking-platform"],
  },
} as const;

export type ProfileId = keyof typeof PROFILES;
