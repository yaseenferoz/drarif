"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "./icons";
import { useContent } from "./content-provider";
import { DoctorLogo } from "./doctor-logo";
import { useLocale } from "./locale-provider";

export function Footer() {
  const { t } = useLocale();
  const { settings, navigation } = useContent();
  const footerLinks = navigation
    .filter((item) => item.location === "footer" && item.visible)
    .sort((a, b) => a.sort_order - b.sort_order);
  const links = footerLinks.length
    ? footerLinks
    : navigation
        .filter((item) => item.location === "header" && item.visible)
        .slice(0, 5);
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <div className="footer-identity">
            <span className="footer-logo-wrap">
              <DoctorLogo
                className="footer-logo"
                logoUrl={settings.logo_url}
                doctorName={settings.doctor_name}
              />
            </span>
            <small>{t("Specialist digestive care")}</small>
          </div>
          <p>
            {settings.credentials}, offering considered, evidence-based care in{" "}
            {settings.location}.
          </p>
        </div>
        <div>
          <h3>{t("Explore")}</h3>
          {links.map((item) => (
            <Link href={item.href} key={`${item.label}-${item.href}`}>
              {t(item.label)}
            </Link>
          ))}
          <Link href="/booking">{t("Book appointment")}</Link>
        </div>
        <div>
          <h3>{t("Visit")}</h3>
          <p>
            <MapPin size={16} />
            {settings.hospital}, {settings.location}
          </p>
          <a href={`tel:${settings.phone.replace(/\s/g, "")}`}>
            <Phone size={16} />
            {settings.phone}
          </a>
          <a href={`mailto:${settings.email}`}>
            <Mail size={16} />
            {settings.email}
          </a>
          <div
            className="footer-socials"
            aria-label="Dr. Arif Raza Ahmed social links"
          >
            <span>{t("Connect")}</span>
            <div>
              <a
                href="https://www.instagram.com/dr.raza.gastro/?hl=en"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/dr-raza-ahmed-cancer-gi-surgeon-kalaburagi/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                LinkedIn
              </a>
              <a
                href="https://www.youtube.com/watch?v=PaOw-1U30NM"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube video"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
        <div className="footer-callout">
          <span>{t("Need an appointment?")}</span>
          <strong>{t("Speak with our care team.")}</strong>
          <a
            className="button button-light"
            href={`tel:${settings.phone.replace(/\s/g, "")}`}
          >
            {t("Call clinic")}
          </a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>
          © 2026 Dr. Arif Raza Ahmed · {t("Patient education only; not a substitute for consultation.")}
        </span>
        <div>
          <Link href="/privacy">{t("Privacy")}</Link>
          <Link href="/terms">{t("Terms")}</Link>
          <Link href="/admin">{t("Admin")}</Link>
        </div>
      </div>
    </footer>
  );
}
