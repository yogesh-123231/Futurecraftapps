import { siteConfig } from "@/config/site";

export const defaultMetadata = {
  title: { default: `${siteConfig.name} | Turning ideas into apps`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
};
