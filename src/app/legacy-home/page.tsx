import type { Metadata } from "next";
import { LegacyHome } from "@/components/legacy-home";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false }, alternates: { canonical: "/" } };

/** The previous homepage, unchanged, always reachable at /legacy-home. */
export default function Page() {
  return <LegacyHome />;
}
