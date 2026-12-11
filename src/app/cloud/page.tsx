import type { Metadata } from "next";
import PortfolioPage from "../../features/portfolio/components/PortfolioPage";

export const metadata: Metadata = { title: "Abdiel Bernal | Cloud Engineer Jr." };

export default function Page() {
  return <PortfolioPage profileId="cloud" />;
}
