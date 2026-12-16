const email = "support@futurecraftapps.com";

export const siteConfig = {
  name: "FutureCraft Apps",
  shortName: "FutureCraft",
  description:
    "Creating amazing digital products engineered to fulfil all your personal and professional needs. Excelled, Upsheet and EasyTable.",
  email,
  playStoreUrl: "https://play.google.com/store/apps/dev?id=8681959526553483080",
  feedbackMailto: `mailto:${email}?subject=feedback`,
  year: 2026,
};

export const contactFormEmail = process.env.NEXT_PUBLIC_CONTACT_FORM_EMAIL?.trim() || siteConfig.email;
