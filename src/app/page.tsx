import Hero from "@/components/Hero";
import Services from "@/components/Services";
import BookingForm from "@/components/BookingForm";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import CareProcess from "@/components/CareProcess";
import { googleBusinessProfileUrl, siteUrl } from "@/lib/site";

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Anusaya Health Care Services",
  url: siteUrl,
  logo: `${siteUrl}/anusaya-logo.jpeg`,
  sameAs: [googleBusinessProfileUrl],
  telephone: "+91-88050-42117",
  email: "anusayahealthcareservices@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Condominium complex, 6, Gujar Nagar, Sai Colony, Thergaon",
    addressLocality: "Pimpri-Chinchwad",
    addressRegion: "Maharashtra",
    postalCode: "411001",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Pune" },
    { "@type": "City", name: "Pimpri-Chinchwad" },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Services />
      <BookingForm />
      <WhyChooseUs />
      <CareProcess />
      <Testimonials />
      <Contact />
    </>
  );
}
