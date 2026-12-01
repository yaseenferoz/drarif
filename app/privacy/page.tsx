"use client";

import { LegalPageCopy } from "@/components/dynamic-copy";
import { useLocale } from "@/components/locale-provider";
export default function Privacy(){const {t}=useLocale();return <section className="section"><div className="shell prose" style={{maxWidth:800}}><LegalPageCopy pageKey="privacy"/><p>{t("This website provides patient education and does not replace a medical consultation. For questions about stored information, contact the clinic using the details on the contact page.")}</p></div></section>}
