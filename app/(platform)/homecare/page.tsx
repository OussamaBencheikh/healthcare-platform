import type { Metadata } from "next";
import HomeCarePage from "@/components/pages/HomeCarePage";

export const metadata: Metadata = {
  title: "HomeCare",
  description: "Présentation du projet de mise en relation pour les soins à domicile.",
  alternates: { canonical: "/homecare" },
};

export default function Page() {
  return <HomeCarePage />;
}
