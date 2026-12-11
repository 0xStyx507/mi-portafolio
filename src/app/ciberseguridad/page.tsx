import type { Metadata } from "next";
import PortfolioPage from "../../features/portfolio/components/PortfolioPage";

export const metadata: Metadata = { title: "Abdiel Bernal | Analista de Ciberseguridad y Monitoreo" };

export default function Page() {
  return <PortfolioPage profileId="ciberseguridad" />;
}
