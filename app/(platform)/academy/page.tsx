import type { Metadata } from "next";
import AcademyPage from "@/components/pages/AcademyPage";

export const metadata: Metadata = {
  title: "Academy",
  description: "Présentation des modules de formation en santé envisagés pour CareLink Santé.",
  alternates: { canonical: "/academy" },
};

export default function Page() {
  return <AcademyPage />;
}
