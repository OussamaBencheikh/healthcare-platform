import type { Metadata } from "next";
import { TermsPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  description: "Conditions d'utilisation de la démonstration CareLink Santé.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <TermsPage />;
}
