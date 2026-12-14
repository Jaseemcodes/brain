import type { Metadata } from "next";
import { PillarOverview } from "@/components/ServiceViews";
import { getPillar } from "@/lib/site";

export const metadata: Metadata = { title: "Financial Advisory", description: getPillar("finance").summary };

export default function Page() {
  return <PillarOverview pillar={getPillar("finance")} />;
}
