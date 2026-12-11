import type { Metadata } from "next";
import PortfolioRoute from "../../features/portfolio/components/PortfolioRoute";

export const metadata: Metadata = { title: "Abdiel Bernal | Cloud Engineer Jr." };

export default function Page() {
  return <PortfolioRoute profileId="cloud" />;
}
