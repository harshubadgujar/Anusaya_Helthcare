import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { servicePages } from "@/lib/servicePages";
import { serviceContent } from "@/lib/serviceContent";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) return {};
  const title = serviceContent[service.slug].searchTitle;
  const url = `${siteUrl}/services/${service.slug}`;
  return {
    title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: { title, description: service.description, url, images: [service.image], type: "website" },
    twitter: { card: "summary_large_image", title, description: service.description, images: [service.image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) notFound();
  const url = `${siteUrl}/services/${service.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.description,
        url,
        image: `${siteUrl}${service.image}`,
        provider: { "@type": "LocalBusiness", "@id": `${siteUrl}/#business`, name: "Anusaya Health Care Services", url: siteUrl, telephone: "+91-88050-42117" },
        areaServed: [{ "@type": "City", name: "Pune" }, { "@type": "City", name: "Pimpri-Chinchwad" }],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: service.title, item: url },
        ],
      },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><ServiceDetail service={service} /></>;
}
