/**
 * FILE: siteInfo.js
 * PATH: ProJenius-3D-Website-Frontend/src/utils/siteInfo.js
 * PROJECT: ProJenius 3D Printing
 * PURPOSE: One place for the studio's contact details and social links.
 */
export const PHONE_DISPLAY = "+91 89254 50473";
export const PHONE_E164 = "+918925450473";
export const EMAIL = "teamprojenius@gmail.com";

export const whatsappLink = (message = "Hi ProJenius 3D! I'd like to ask about a 3D print.") =>
  `https://wa.me/${PHONE_E164.replace("+", "")}?text=${encodeURIComponent(message)}`;

export const SOCIAL_LINKS = [
  { label: "Instagram", shortLabel: "IG", href: "https://www.instagram.com/projenius_/" },
  { label: "LinkedIn", shortLabel: "in", href: "https://www.linkedin.com/company/projenius/" },
  { label: "WhatsApp", shortLabel: "WA", href: whatsappLink() },
];
