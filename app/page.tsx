"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Clock3, MapPin, Phone, ShieldCheck, Sparkles, Stethoscope } from "@/components/icons";
import { TreatmentGrid, ArticleGrid } from "@/components/data-grids";
import { BookingForm } from "@/components/booking-form";
import { site } from "@/lib/site-data";
import { HomeHeroCopy, HomeSectionCopy } from "@/components/dynamic-copy";
import { useLocale } from "@/components/locale-provider";

export default function Home() {
  const {t}=useLocale();
  return <>
    <section className="hero">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="shell hero-grid">
        <div className="hero-copy">
          <HomeHeroCopy/>
          <div className="hero-actions"><Link className="button" href="/booking"><CalendarDays size={19}/> {t("Book a consultation")}</Link><Link className="button button-ghost" href="/treatments">{t("Explore treatments")} <ArrowRight size={18}/></Link></div>
          <div className="trust-row"><div><strong>13+</strong><span>{t("Years of experience")}</span></div><div><strong>5,000+</strong><span>{t("Successful surgeries")}</span></div><div><strong>700+</strong><span>{t("Complex GI oncology cases")}</span></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image"><Image src="/gallery/featured/dr-arif-hero.webp" alt="Dr. Arif Raza Ahmed" fill priority sizes="(max-width: 800px) 100vw, 45vw"/></div>
          <div className="float-card float-top"><span><ShieldCheck/></span><div><b>{t("Specialist-led care")}</b><small>{t("From diagnosis to recovery")}</small></div></div>
          <div className="float-card float-bottom"><span><Clock3/></span><div><b>{t("Mon – Sat")}</b><small>{t("8:00 AM – 8:00 PM · Emergency 24/7")}</small></div></div>
        </div>
      </div>
      <div className="shell location-strip"><div><MapPin/><span><small>Consulting at</small><b>NK Hospital, Kalaburagi</b></span></div><div><Phone/><span><small>Appointment desk</small><b>{site.phone}</b></span></div><Link href="/contact">Get directions <ArrowRight/></Link></div>
    </section>
    <section className="section">
      <div className="shell">
        <div className="section-heading split"><div><span className="eyebrow">SPECIALIST EXPERTISE</span><h2><HomeSectionCopy field="expertise_title" fallback="Care for the whole digestive system."/></h2></div><div><p><HomeSectionCopy field="expertise_text" fallback="From common conditions to complex cancer surgery, each treatment begins with an accurate diagnosis and a plan built around you."/></p><Link className="text-link" href="/treatments">View all treatments <ArrowRight/></Link></div></div>
        <TreatmentGrid limit={6}/>
      </div>
    </section>
    <section className="section story-section">
      <div className="shell story-grid">
        <div className="story-images"><div className="story-main"><Image src="/gallery/featured/dr-arif-story.webp" alt="Dr. Arif Raza Ahmed" fill sizes="50vw"/></div><div className="experience-badge"><b>13+</b><span>{t("years in")}<br/>{t("specialist surgery")}</span></div></div>
        <div className="story-copy"><span className="eyebrow">{t("MEET YOUR SURGEON")}</span><h2><HomeSectionCopy field="about_title" fallback="Expert decisions. Honest conversations."/></h2><p><HomeSectionCopy field="about_text" fallback="Dr. Arif Raza Ahmed trained in Surgical Gastroenterology at the Asian Institute of Gastroenterology, Hyderabad, and returned to Kalaburagi to make advanced digestive surgery accessible closer to home."/></p>
          <ul className="check-list"><li><Check/>{t("Clear explanation of diagnosis and options")}</li><li><Check/>{t("Surgery recommended only when appropriate")}</li><li><Check/>{t("Structured support through recovery")}</li></ul>
          <Link className="button button-dark" href="/about">{t("Meet Dr. Arif")} <ArrowRight/></Link>
        </div>
      </div>
    </section>
    <section className="section why-section"><div className="shell"><div className="section-heading centered"><span className="eyebrow">{t("WHY PATIENTS CHOOSE US")}</span><h2>{t("Thoughtful care is in the details.")}</h2></div><div className="why-grid">
      <article><span><Stethoscope/></span><h3>{t("Specialist expertise")}</h3><p>{t("Focused training in complex gastrointestinal, HPB and cancer surgery.")}</p></article>
      <article><span><Sparkles/></span><h3>{t("Modern techniques")}</h3><p>{t("Minimally invasive and endoscopic options whenever clinically appropriate.")}</p></article>
      <article><span><ShieldCheck/></span><h3>{t("Safety-led decisions")}</h3><p>{t("Every plan balances treatment benefit, risk, recovery and long-term health.")}</p></article>
    </div></div></section>
    <section className="section article-section"><div className="shell"><div className="section-heading split"><div><span className="eyebrow">{t("HEALTH LIBRARY")}</span><h2><HomeSectionCopy field="articles_title" fallback="Knowledge for better decisions."/></h2></div><Link className="text-link" href="/articles">{t("Browse all articles")} <ArrowRight/></Link></div><ArticleGrid limit={3}/></div></section>
    <section className="section booking-section"><div className="shell booking-shell"><div className="booking-aside"><span className="eyebrow">{t("YOUR NEXT STEP")}</span><h2>{t("Let’s talk about what you’re experiencing.")}</h2><p>{t("Book an initial consultation or send your reports for a specialist review.")}</p><div className="mini-contact"><Phone/><div><small>{t("Prefer to call?")}</small><a href={`tel:${site.phoneHref}`}>{site.phone}</a></div></div></div><BookingForm compact/></div></section>
  </>;
}
