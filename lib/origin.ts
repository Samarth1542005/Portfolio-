import { profile } from "@/data/profile";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const origin =
  profile.site || (productionHost ? "https://" + productionHost : "");
