import type { Metadata } from "next";
import { PrivacyPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Informations actuelles sur la confidentialité des données de CareLink Santé.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <PrivacyPage />;
}
