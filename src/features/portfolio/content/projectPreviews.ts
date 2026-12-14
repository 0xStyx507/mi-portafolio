export interface ProjectPreview {
  alt: string;
  tryThis: string;
  source: "Captura de la demo pública" | "Captura del laboratorio local";
}

const publicDemo = "Captura de la demo pública";

const PREVIEWS: Readonly<Partial<Record<string, ProjectPreview>>> = {
  "secure-service-desk": {
    alt: "Tablero de soporte con una cola de tickets, estados y notificaciones.",
    tryThis: "Entra como soporte, crea un ticket ficticio y cambia su estado.",
    source: publicDemo,
  },
  "developer-community-platform": {
    alt: "Hilo de Flyway marcado como resuelto, con la solución aceptada resaltada.",
    tryThis: "Entra en «Resueltos» y abre el hilo de Flyway para ver la solución aceptada.",
    source: publicDemo,
  },
  "real-time-operations-center": {
    alt: "Dos paneles de chat para comparar la conversación de Ana y Bruno.",
    tryThis: "Simula un corte de Ana y recupera el mensaje enviado por Bruno al reconectar.",
    source: publicDemo,
  },
  "detection-engineering-lab": {
    alt: "Laboratorio con un selector de escenarios y una lista de alertas sintéticas.",
    tryThis: "Abre una alerta para revisar la evidencia que activó la regla.",
    source: publicDemo,
  },
  "digital-banking-platform": {
    alt: "Interfaz local con cuentas ficticias y un formulario de transferencia.",
    tryThis: "En local, repite una transferencia ficticia y comprueba que no se duplica.",
    source: "Captura del laboratorio local",
  },
};

export function projectPreview(slug: string): ProjectPreview | undefined {
  return PREVIEWS[slug];
}
