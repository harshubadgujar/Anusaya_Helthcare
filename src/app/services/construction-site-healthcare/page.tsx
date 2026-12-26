import type { Metadata } from "next";
import ConstructionHealthcare from "@/components/ConstructionHealthcare";
import { constructionPath, constructionTitle, constructionDescription, constructionPhotos, constructionServices } from "@/lib/constructionServices";
import { siteUrl } from "@/lib/site";

const url = `${siteUrl}${constructionPath}`;
export const metadata: Metadata = {
  title: constructionTitle,
  description: constructionDescription,
  alternates: { canonical: url },
  openGraph: { title: constructionTitle, description: constructionDescription, url, type: "website", images: [{ url: constructionPhotos[0].src, alt: constructionPhotos[0].alt }] },
  twitter: { card: "summary_large_image", title: constructionTitle, description: constructionDescription, images: [constructionPhotos[0].src] },
};

export default function ConstructionSitePage() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": `${url}#service`, name: "Construction Site First Aid & Occupational Health Services", description: constructionDescription, url, image: constructionPhotos.map(photo => `${siteUrl}${photo.src}`), provider: { "@type": "LocalBusiness", "@id": `${siteUrl}/#business`, name: "Anusaya Health Care Services", url: siteUrl, telephone: "+91-88050-42117" }, areaServed: [{ "@type": "City", name: "Pune" }, { "@type": "City", name: "Pimpri-Chinchwad" }], hasOfferCatalog: { "@type": "OfferCatalog", name: "Construction Site Healthcare Services", itemListElement: constructionServices.map(service => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.title, description: service.description } })) } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: "Construction Site Healthcare", item: url }] },
    ],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} /><ConstructionHealthcare /></>;
}
