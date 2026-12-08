import type { CredentialEntry, EducationEntry, LanguageEntry } from "@/types";

export const education: EducationEntry[] = [
  {
    institution: "Beirut Arab University",
    degree: "Bachelor of Science in Computer Science",
    period: "Sep 2021 - May 2024",
    location: "Tripoli, Lebanon",
  },
];

/** Only credentials that support a backend engineering profile. */
export const credentials: CredentialEntry[] = [
  {
    name: "Backend Engineering Mentorship",
    issuer: "Vreij Lal",
    period: "Feb 2026 - Jul 2026",
  },
  {
    name: "Machine Learning Training",
    issuer: "Zaka",
    period: "Sep 2024 - Feb 2025",
  },
  {
    name: "Tashgheel 2 Program, Django Cohort",
    issuer: "Lebanese Association for Scientific Research (LASeR)",
    period: "April 2023 - June 2023",
  },
];

export const languageProficiency: LanguageEntry[] = [
  { name: "Arabic", proficiency: "Native" },
  { name: "English", proficiency: "Professional" },
  { name: "French", proficiency: "Professional" },
];
