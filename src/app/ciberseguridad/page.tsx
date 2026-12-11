import type { Metadata } from "next";
import PortfolioRoute from "../../features/portfolio/components/PortfolioRoute";

export const metadata: Metadata = { title: "Abdiel Bernal | Analista de Ciberseguridad y Monitoreo" };

export default function Page() {
  return <PortfolioRoute profileId="ciberseguridad" />;
}
