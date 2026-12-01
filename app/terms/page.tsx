"use client";

import { LegalPageCopy } from "@/components/dynamic-copy";
import { useLocale } from "@/components/locale-provider";
export default function Terms(){const {t}=useLocale();return <section className="section"><div className="shell prose" style={{maxWidth:800}}><LegalPageCopy pageKey="terms"/><p>{t("Content may be updated as clinical services and guidance change. Reuse of text, photography or branding requires written permission.")}</p></div></section>}
