export const routes = {
  home: "/",
  apps: "/apps",
  app: (slug) => `/apps/${slug}`,
  contact: "/contact",
  privacy: "/privacy-policy",
};

/**
 * Hidden legal pages. They exist only as direct URLs (needed for app-store listings).
 * Do NOT link them from the navbar, footer or anywhere else, and do not redirect to them.
 */
export const hiddenLegalPaths = [
  "/easytable/privacy_policy",
  "/easytable/termsofuse",
  "/markeasy/terms-of-use",
  "/markeasy/privacy-policy",
  "/shiftwise/privacy-policy",
  "/shiftwise/termsofuse",
];
