"use client";

import Image from "next/image";
import Link from "next/link";
import { useCopy, useLanguage } from "@/lib/language";
import { realServicePhotos } from "@/lib/realServicePhotos";

export default function RealCareGallery() {
  const t = useCopy();
  const { language } = useLanguage();

  return <section id="our-care" className="bg-primary-lighter py-16 sm:py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">{t("Our team at work", "सेवेत कार्यरत आमची टीम")}</span>
        <h2 className="mt-3 text-3xl font-extrabold text-heading sm:text-4xl">{t("Real Home Nursing Care in Pune & PCMC", "पुणे व पिंपरी-चिंचवडमधील आमची घरगुती नर्सिंग सेवा")}</h2>
        <p className="mt-4 text-gray-600">{t("Service photos shared by Anusaya Health Care Services. Patient faces are blurred or kept out of view to protect privacy.", "अनुसया हेल्थ केअर सर्व्हिसेसने दिलेली सेवेची छायाचित्रे. गोपनीयतेसाठी रुग्णांचे चेहरे अस्पष्ट केले आहेत किंवा फोटोमध्ये दाखवलेले नाहीत.")}</p>
      </div>
      <div className="mt-9 grid gap-6 sm:grid-cols-3">
        {realServicePhotos.map(photo => <figure key={photo.src} className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
          <div className="relative aspect-[4/3]"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" style={{ objectPosition: photo.position }} /></div>
          <figcaption className="p-5"><h3 className="text-lg font-bold text-heading">{language === "mr" ? photo.titleMr : photo.title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">{language === "mr" ? photo.captionMr : photo.caption}</p><Link href={photo.href} className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline">{t("Explore this service", "या सेवेबद्दल जाणून घ्या")} →</Link></figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}
