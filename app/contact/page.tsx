import type { Metadata } from "next";
import { ContactPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Contact",
  description: "Informations de contact de CareLink Santé.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
