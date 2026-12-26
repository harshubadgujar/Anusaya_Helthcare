"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCopy, useLanguage } from "@/lib/language";
import { constructionPhotos, constructionServices, constructionFaqs } from "@/lib/constructionServices";

export default function ConstructionHealthcare() {
  const t = useCopy();
  const { language } = useLanguage();
  const [form, setForm] = useState({ company: "", name: "", phone: "", location: "", workers: "", requirements: "" });
  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const message = language === "mr"
      ? `नमस्कार, बांधकामस्थळावरील आरोग्यसेवेसाठी प्रस्ताव हवा आहे.\n\nकंपनी / प्रकल्प: ${form.company}\nसंपर्क व्यक्ती: ${form.name}\nफोन: ${form.phone}\nसाइटचे ठिकाण: ${form.location}\nअंदाजे कामगार संख्या: ${form.workers || "-"}\nआवश्यक सेवा / शिफ्ट / कालावधी: ${form.requirements}\n\nकृपया उपलब्धता व दरपत्रकाबद्दल चर्चा करा.`
      : `Hello, I would like a proposal for construction site healthcare.\n\nCompany / project: ${form.company}\nContact person: ${form.name}\nPhone: ${form.phone}\nSite location: ${form.location}\nApproximate workforce: ${form.workers || "-"}\nServices / shifts / duration required: ${form.requirements}\n\nPlease discuss availability and a quotation.`;
    window.open(`https://wa.me/918805042117?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };
  const inputClass = "mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  return <div className="bg-white pb-24 pt-28 sm:pt-36">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-primary"><Link href="/" className="hover:underline">{t("Home", "मुख्यपृष्ठ")}</Link><span aria-hidden="true" className="mx-2">/</span>{t("Construction Site Healthcare", "बांधकामस्थळावरील आरोग्यसेवा")}</nav>
      <section className="mt-7 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <span className="inline-flex rounded-full bg-primary-light px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">{t("For construction companies, builders & contractors", "बांधकाम कंपन्या, बिल्डर्स व कंत्राटदारांसाठी")}</span>
          <p className="mt-5 text-sm font-bold uppercase tracking-widest text-primary">Anusaya Health Care Services</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-heading sm:text-4xl lg:text-5xl">{t("Construction Site First Aid & Occupational Health Services", "बांधकामस्थळावरील प्रथमोपचार व व्यावसायिक आरोग्य सेवा")}</h1>
          <p className="mt-5 text-lg font-semibold text-primary">{t("Professional on-site healthcare for projects in Pune & PCMC.", "पुणे व पिंपरी-चिंचवडमधील प्रकल्पांसाठी व्यावसायिक आरोग्यसेवा.")}</p>
          <p className="mt-4 leading-relaxed text-gray-600">{t("Plan first aid facilities, nursing coverage, worker health checkups and emergency coordination with one care team. We discuss your site's requirements, working hours and available resources before confirming the scope of service.", "प्रथमोपचार सुविधा, नर्सिंग कर्मचारी, कामगारांच्या आरोग्य तपासण्या व आपत्कालीन समन्वयाची योजना एकाच टीमसोबत करा. सेवा निश्चित करण्यापूर्वी साइटच्या गरजा, कामाची वेळ व उपलब्ध साधनांबद्दल चर्चा करतो.")}</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#site-enquiry" className="rounded-full bg-primary px-7 py-3.5 font-bold text-white hover:bg-primary-dark">{t("Request a Site Proposal", "साइट प्रस्ताव मागवा")}</a><a href="tel:+918805042117" className="rounded-full border border-primary/25 px-7 py-3.5 font-bold text-primary hover:bg-primary-light">{t("Call", "कॉल करा")}: 88050 42117</a></div>
        </div>
        <figure className="overflow-hidden rounded-3xl border border-primary/10 bg-primary-lighter shadow-lg"><div className="relative aspect-[4/3]"><Image src={constructionPhotos[0].src} alt={constructionPhotos[0].alt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div><figcaption className="p-4 text-sm font-semibold text-heading">{t(constructionPhotos[0].caption, constructionPhotos[0].captionMr)}</figcaption></figure>
      </section>

      <section className="mt-16 sm:mt-20" aria-labelledby="site-services-heading">
        <h2 id="site-services-heading" className="text-3xl font-extrabold text-heading">{t("Our Construction Site Healthcare Services", "बांधकामस्थळावरील आमच्या आरोग्य सेवा")}</h2>
        <p className="mt-3 max-w-3xl text-gray-600">{t("Choose individual services or discuss a combined occupational health centre (OHC) plan for your project.", "स्वतंत्र सेवा निवडा किंवा तुमच्या प्रकल्पासाठी एकत्रित व्यावसायिक आरोग्य केंद्राच्या (OHC) योजनेबद्दल चर्चा करा.")}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">{constructionServices.map((service, index) => <article key={service.title} className={`rounded-2xl border border-primary/10 bg-primary-lighter p-6 sm:p-8 ${index === 6 ? "md:col-span-2" : ""}`}>
          <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-bold text-white">{index + 1}</span>
          <h3 className="mt-4 text-xl font-bold text-heading">{t(service.title, service.titleMr)}</h3><p className="mt-3 leading-relaxed text-gray-600">{t(service.description, service.descriptionMr)}</p>
          <ul className={`mt-5 space-y-3 text-sm text-gray-700 sm:text-base ${index === 6 ? "sm:columns-2" : ""}`}>{(language === "mr" ? service.itemsMr : service.items).map(item => <li key={item} className="flex break-inside-avoid gap-3"><span aria-hidden="true" className="font-bold text-primary">✓</span>{item}</li>)}</ul>
        </article>)}</div>
      </section>

      <section className="mt-16 sm:mt-20" aria-labelledby="site-photos-heading">
        <h2 id="site-photos-heading" className="text-3xl font-extrabold text-heading">{t("Our Team on Site", "बांधकामस्थळी आमची टीम")}</h2>
        <p className="mt-3 text-gray-600">{t("Photos shared by Anusaya Health Care Services from site awareness and first aid sessions.", "अनुसया हेल्थ केअर सर्व्हिसेसने दिलेली साइट जनजागृती व प्रथमोपचार सत्रांची छायाचित्रे.")}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">{constructionPhotos.map(photo => <figure key={photo.src} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"><div className="relative aspect-video bg-primary-lighter"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-contain" /></div><figcaption className="p-4 font-semibold text-heading">{t(photo.caption, photo.captionMr)}</figcaption></figure>)}</div>
      </section>

      <section id="site-enquiry" className="mt-16 scroll-mt-24 rounded-3xl bg-primary-lighter p-5 sm:mt-20 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div><span className="text-xs font-bold uppercase tracking-wider text-primary">{t("Let's plan your site healthcare", "साइटवरील आरोग्यसेवेचे नियोजन करूया")}</span><h2 className="mt-3 text-3xl font-extrabold text-heading">{t("Looking for Construction Site Healthcare Services?", "बांधकामस्थळावरील आरोग्यसेवा हवी आहे?")}</h2><p className="mt-4 leading-relaxed text-gray-600">{t("Share your project details to discuss staffing, shift timings, equipment and a quotation. Service arrangements are confirmed according to your requirements and availability.", "कर्मचारी, शिफ्ट, उपकरणे व दरपत्रकाबद्दल चर्चा करण्यासाठी प्रकल्पाची माहिती द्या. गरजा व उपलब्धतेनुसार सेवेची व्यवस्था निश्चित केली जाते.")}</p><a className="mt-6 block text-xl font-bold text-primary" href="tel:+918805042117">+91 88050 42117</a><a className="mt-3 block break-all text-primary hover:underline" href="mailto:anusayahealthcareservices@gmail.com">anusayahealthcareservices@gmail.com</a></div>
          <form onSubmit={submit} className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-gray-700 sm:col-span-2">{t("Company / Project Name *", "कंपनी / प्रकल्पाचे नाव *")}<input name="company" value={form.company} onChange={update} required maxLength={150} autoComplete="organization" className={inputClass} /></label>
              <label className="text-sm font-semibold text-gray-700">{t("Contact Person *", "संपर्क व्यक्ती *")}<input name="name" value={form.name} onChange={update} required maxLength={100} autoComplete="name" className={inputClass} /></label>
              <label className="text-sm font-semibold text-gray-700">{t("Phone Number *", "फोन नंबर *")}<input name="phone" type="tel" value={form.phone} onChange={update} required maxLength={25} autoComplete="tel" className={inputClass} /></label>
              <label className="text-sm font-semibold text-gray-700">{t("Site Location *", "साइटचे ठिकाण *")}<input name="location" value={form.location} onChange={update} required maxLength={200} className={inputClass} /></label>
              <label className="text-sm font-semibold text-gray-700">{t("Approximate Workforce", "अंदाजे कामगार संख्या")}<input name="workers" type="number" min="1" value={form.workers} onChange={update} className={inputClass} /></label>
              <label className="text-sm font-semibold text-gray-700 sm:col-span-2">{t("Required Services, Shifts & Duration *", "आवश्यक सेवा, शिफ्ट व कालावधी *")}<textarea name="requirements" value={form.requirements} onChange={update} required maxLength={2000} rows={4} className={`${inputClass} resize-y`} /></label>
            </div>
            <button type="submit" className="mt-5 w-full rounded-xl bg-accent px-4 py-3.5 font-bold text-white hover:bg-accent-dark">{t("Enquire via WhatsApp", "व्हॉट्सॲपवर चौकशी करा")}</button><p className="mt-3 text-center text-xs text-gray-500">{t("Review your details in WhatsApp before sending.", "पाठवण्यापूर्वी तुमची माहिती व्हॉट्सॲपवर तपासा.")}</p>
          </form>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-4xl"><h2 className="text-3xl font-extrabold text-heading">{t("Common Questions", "सामान्य प्रश्न")}</h2><div className="mt-6 space-y-4">{constructionFaqs.map(faq => <details key={faq.question} className="rounded-2xl border border-gray-200 p-5"><summary className="cursor-pointer font-bold text-heading">{t(faq.question, faq.questionMr)}</summary><p className="mt-3 leading-relaxed text-gray-600">{t(faq.answer, faq.answerMr)}</p></details>)}</div></section>
    </div>
  </div>;
}
