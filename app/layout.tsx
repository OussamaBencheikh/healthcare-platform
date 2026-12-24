import type { Metadata } from "next";
import { Geist, Noto_Sans_Arabic } from "next/font/google";
import CareLinkLayout from "@/components/CareLinkLayout";
import { getSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const arabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: "variable",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "CareLink Santé — La santé, en lien",
    template: "%s | CareLink Santé",
  },
  description:
    "Découvrez CareLink Santé, une plateforme dédiée à la formation en santé et aux services de soins à domicile.",
  applicationName: "CareLink Santé",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["ar_MA"],
    title: "CareLink Santé — La santé, en lien",
    description:
      "Formation en santé et présentation du projet de soins à domicile.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      dir="ltr"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CareLinkLayout>{children}</CareLinkLayout>
      </body>
    </html>
  );
}
