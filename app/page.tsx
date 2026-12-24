import CareLinkHome from "@/components/CareLinkHome";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <CareLinkHome />;
}
