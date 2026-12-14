import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ServiceDetail } from "@/components/ServiceViews";
import { getPillar } from "@/lib/site";

const pillar = getPillar("finance");

export function generateStaticParams() {
  return pillar.children.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/financial-advisory/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = pillar.children.find((c) => c.slug === slug);
  return s ? { title: s.title, description: s.short } : {};
}

async function Detail({ params }: { params: PageProps<"/financial-advisory/[slug]">["params"] }) {
  const { slug } = await params;
  const service = pillar.children.find((c) => c.slug === slug);
  if (!service) notFound();
  return <ServiceDetail pillar={pillar} service={service} />;
}

export default function Page({ params }: PageProps<"/financial-advisory/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <Detail params={params} />
    </Suspense>
  );
}
