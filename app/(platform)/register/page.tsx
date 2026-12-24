import type { Metadata } from "next";
import RegisterPage from "@/components/pages/RegisterPage";

export const metadata: Metadata = {
  title: "Inscription",
  description: "Maquette des types de comptes envisagés pour CareLink Santé.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <RegisterPage />;
}
