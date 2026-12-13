"use client";

import Image from "next/image";
import Link from "next/link";
import { useCopy, useLanguage } from "@/lib/language";
import { nursingServiceMarathi } from "@/lib/nursingServices";
import { servicePages, type ServicePage } from "@/lib/servicePages";
import { serviceContent } from "@/lib/serviceContent";

export default function ServiceDetail({ service }: { service: ServicePage }) {
  const t = useCopy();
  const { language } = useLanguage();
  const related = servicePages.filter((item) => item.slug !== service.slug).slice(0, 3);
  const content = serviceContent[service.slug];

  return <div className="bg-white pt-32 pb-24 sm:pt-40">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Link href="/#services" className="text-sm font-semibold text-primary hover:underline">← {t("All nursing services", "सर्व नर्सिंग सेवा")}</Link>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-flex rounded-full bg-primary-light px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">{t("Home nursing in Pune & PCMC", "पुणे व पिंपरी-चिंचवडमध्ये घरगुती नर्सिंग")}</span>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-5xl">{language === "mr" ? service.titleMr : service.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">{language === "mr" ? service.descriptionMr : service.description}</p>
          <p className="mt-5 text-sm leading-relaxed text-gray-600">{t("Tell us about the patient's condition, location and any medical advice. We will discuss suitable care and staff availability before service begins.", "रुग्णाची स्थिती, ठिकाण आणि डॉक्टरांचा सल्ला आम्हाला सांगा. सेवा सुरू होण्यापूर्वी योग्य काळजी आणि कर्मचारी उपलब्धतेबद्दल चर्चा करू.")}</p>
          <button type="button" onClick={() => window.dispatchEvent(new Event("open-booking-form"))} className="mt-7 rounded-full bg-primary px-8 py-3.5 font-bold text-white hover:bg-primary-dark">{t("Book Now", "आता बुक करा")}</button>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl"><Image src={service.image} alt={language === "mr" ? service.titleMr : service.title} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" /></div>
      </div>
      <section className="mt-20 rounded-3xl bg-primary-lighter p-7 sm:p-10">
        <h2 className="text-2xl font-extrabold text-heading sm:text-3xl">{t("Care and procedures you can ask about", "तुम्ही विचारू शकता अशा सेवा व प्रक्रिया")}</h2>
        <p className="mt-3 max-w-3xl text-gray-600">{t("The care plan depends on the patient's needs, the treating clinician's advice and trained staff availability.", "काळजीची योजना रुग्णाच्या गरजा, उपचार करणाऱ्या डॉक्टरांचा सल्ला आणि प्रशिक्षित कर्मचाऱ्यांच्या उपलब्धतेवर अवलंबून असते.")}</p>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2">{service.services.map((item) => <li key={item} className="flex gap-3 rounded-xl bg-white p-4 text-gray-700 shadow-sm"><span aria-hidden="true" className="font-bold text-primary">✓</span>{language === "mr" ? nursingServiceMarathi[item] : item}</li>)}</ul>
      </section>
      <section className="mx-auto mt-20 max-w-4xl">
        <h2 className="text-2xl font-extrabold text-heading sm:text-3xl">{language === "mr" ? content.headingMr : content.heading}</h2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-700">
          {(language === "mr" ? content.paragraphsMr : content.paragraphs).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
      <section className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-2xl font-extrabold text-heading sm:text-3xl">{t("Common questions about this service", "या सेवेबद्दल सामान्य प्रश्न")}</h2>
        <div className="mt-6 space-y-5">{content.faqs.map((faq) => <div key={faq.question} className="rounded-2xl border border-gray-100 p-6 shadow-sm"><h3 className="text-lg font-bold text-heading">{language === "mr" ? faq.questionMr : faq.question}</h3><p className="mt-2 leading-relaxed text-gray-700">{language === "mr" ? faq.answerMr : faq.answer}</p></div>)}</div>
      </section>
      <section className="mt-20">
        <h2 className="text-2xl font-extrabold text-heading sm:text-3xl">{t("Explore related nursing care", "संबंधित नर्सिंग सेवा पाहा")}</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">{related.map((item) => <a key={item.slug} href={`/services/${item.slug}`} className="rounded-2xl border border-gray-100 bg-white p-6 font-bold text-heading shadow-sm hover:border-primary/30 hover:text-primary hover:shadow-md">{language === "mr" ? item.titleMr : item.title} <span aria-hidden="true">→</span></a>)}</div>
      </section>
    </div>
  </div>;
}
