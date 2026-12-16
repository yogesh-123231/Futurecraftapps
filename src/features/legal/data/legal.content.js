/**
 * Hidden legal documents.
 * Accessible through direct URLs defined in lib/routes.js.
 */

const contactEmail = "futurecraftapps@gmail.com";

const appleEula =
  "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

/* =========================================================
   PRIVACY POLICY
========================================================= */

const createPrivacyPolicy = (appName, effectiveDate) => [
  {
    heading: "Overview",
    text: `At ${appName}, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and share your data.`,
  },

  {
    heading: "1. Information We Collect",
    text: `• Personal Information: Name, email (if provided for support).

• Usage Data: App interactions, crash logs, and analytics data.

• Payment Data: Managed through Apple; we do not store payment details.`,
  },

  {
    heading: "2. How We Use Your Information",
    text: `We use the collected data to:

• Provide and improve our services.

• Process subscriptions and purchases.

• Respond to customer support inquiries.

• Analyze usage to enhance user experience.`,
  },

  {
    heading: "3. Data Sharing & Security",
    text: `• We do not sell or rent your data.

• We may share data with third-party service providers (e.g., analytics, cloud storage).

• Your data is protected using industry-standard security measures.`,
  },

  {
    heading: "4. Your Rights & Choices",
    text: `• You can manage your personal data in the App settings.

• You can opt out of analytics tracking via your device settings.`,
  },

  {
    heading: "5. Third-Party Services",
    text: "The App may contain links to third-party services. We are not responsible for their privacy practices.",
  },

  {
    heading: "6. Changes to This Policy",
    text: "We may update this Privacy Policy from time to time. Please review it periodically.",
  },

  {
    heading: "7. Contact Us",
    text: `For any privacy-related concerns, email us at: ${contactEmail}`,
  },

  {
    heading: "Effective Date",
    text: effectiveDate,
  },
];

/* =========================================================
   TERMS OF USE
========================================================= */

const createTermsOfUse = (appName, effectiveDate) => [
  {
    heading: "Overview",
    text: `Welcome to ${appName}! These Terms of Use (“Terms”) govern your use of the ${appName} mobile application (the “App”). By using the App, you agree to be bound by these Terms. If you do not agree, please do not use the App.`,
  },

  {
    heading: "1. Subscription & Payment",
    text: `• ${appName} offers auto-renewable subscriptions for premium features.

• Subscription lengths and prices are displayed within the App before purchase.

• Payment will be charged to your Apple ID account at confirmation of purchase.

• Your subscription will automatically renew unless canceled at least 24 hours before the end of the current period.

• You can manage or cancel your subscription in your Apple ID settings.`,
  },

  {
    heading: "2. User Responsibilities",
    text: `• You agree to use the App lawfully and not engage in unauthorized modifications or redistribution.

• You are responsible for maintaining the confidentiality of your account details.`,
  },

  {
    heading: "3. Privacy",
    text: "Our Privacy Policy governs the collection and use of your data.",
  },

  {
    heading: "4. Termination",
    text: "We may suspend or terminate your access if you violate these Terms.",
  },

  {
    heading: "5. Changes to Terms",
    text: "We reserve the right to modify these Terms at any time. Continued use after changes means you accept them.",
  },

  {
    heading: "6. Contact Us",
    text: `For any questions, please contact us at: ${contactEmail}

For Apple’s standard EULA, you can also refer to:

${appleEula}`,
  },

  {
    heading: "Effective Date",
    text: effectiveDate,
  },
];

/* =========================================================
   LEGAL DOCUMENTS
========================================================= */

export const legalDocs = {
  /* ---------------- EASYTABLE ---------------- */

  "easytable-terms": {
    app: "EasyTable",
    title: "Terms of Use",
    sections: createTermsOfUse("EasyTable", "27 March 2025"),
  },

  "easytable-privacy": {
    app: "EasyTable",
    title: "Privacy Policy",
    sections: createPrivacyPolicy(
      "EasyTable",
      "27 March 2025"
    ),
  },

  /* ---------------- MARKEASY ---------------- */

  "markeasy-terms": {
    app: "MarkEasy",
    title: "Terms of Use",
    sections: createTermsOfUse(
      "MarkEasy",
      "04 December 2026"
    ),
  },

  "markeasy-privacy": {
    app: "MarkEasy",
    title: "Privacy Policy",
    sections: createPrivacyPolicy(
      "MarkEasy",
      "04 December 2026"
    ),
  },

  /* ---------------- SHIFTWISE ---------------- */

  "shiftwise-privacy": {
    app: "ShiftWise",
    title: "Privacy Policy",
    sections: createPrivacyPolicy(
      "Shiftwise",
      "27 March 2025"
    ),
  },

  "shiftwise-terms": {
    app: "ShiftWise",
    title: "Terms of Use",
    sections: createTermsOfUse(
      "Shiftwise",
      "27 March 2025"
    ),
  },
};

/* =========================================================
   DOCUMENT GETTER
========================================================= */

export const getLegalDoc = (id) => legalDocs[id];
