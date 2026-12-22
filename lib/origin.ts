import { profile } from "@/data/profile";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const netlifyUrl = process.env.NETLIFY === "true" ? process.env.URL : undefined;
export const origin =
  profile.site || netlifyUrl || (productionHost ? "https://" + productionHost : "");
