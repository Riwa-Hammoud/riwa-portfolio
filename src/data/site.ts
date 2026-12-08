import type { SiteConfig } from "@/types";

const EMAIL = "riwahammoud1@gmail.com";
const EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

/** Single source for the LinkedIn profile, reused by the blog section. */
export const LINKEDIN_URL = "https://www.linkedin.com/in/riwa-hammoud";
const GITHUB_URL = "https://github.com/Riwa-Hammoud";

export const siteConfig: SiteConfig = {
  name: "Riwa Hammoud",
  email: EMAIL,
  emailHref: EMAIL_COMPOSE_URL,
  phone: "+961 71 622 837",
  phoneHref: "tel:+96171622837",
  cvHref: "/cv/Riwa_Hammoud_Backend_Engineer_CV.pdf",
  githubUrl: GITHUB_URL,
  socialLinks: [
    { platform: "email", label: "Send me an email", href: EMAIL_COMPOSE_URL },
    { platform: "github", label: "Riwa on GitHub", href: GITHUB_URL },
    { platform: "linkedin", label: "Riwa on LinkedIn", href: LINKEDIN_URL },
  ],
};
