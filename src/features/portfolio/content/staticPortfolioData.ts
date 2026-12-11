import rawPortfolioData from "../../../../public/data.json";
import { validatePortfolioData } from "../model/portfolioDataSchema";

// Validate the same snapshot used for search metadata and every prerendered profile.
// An invalid catalog fails the build instead of replacing the live site with an error.
export const staticPortfolioData = validatePortfolioData(rawPortfolioData);
