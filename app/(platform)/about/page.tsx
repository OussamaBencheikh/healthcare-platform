import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "À propos",
  description: "Mission, objectifs et principes de sécurité de CareLink Santé.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <AboutPage />;
}
