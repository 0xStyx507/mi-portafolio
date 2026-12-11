import PortfolioPage from "./PortfolioPage";
import { staticPortfolioData } from "../content/staticPortfolioData";
import type { ProfileId } from "../content/profiles";

export default function PortfolioRoute({ profileId = "full-stack" }: { profileId?: ProfileId }) {
  return <PortfolioPage profileId={profileId} data={staticPortfolioData} />;
}
