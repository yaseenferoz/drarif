"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  CircleUserRound,
  Languages,
  Menu,
  Phone,
  X,
} from "./icons";
import { site } from "@/lib/site-data";
import { useContent } from "./content-provider";
import { useUserRole } from "@/lib/use-user-role";
import { DoctorLogo } from "./doctor-logo";
import { useLocale } from "./locale-provider";

const languageOptions = [
  { code: "en", short: "EN", label: "English" },
  { code: "kn", short: "ಕ", label: "ಕನ್ನಡ" },
  { code: "ur", short: "اردو", label: "اردو" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [languagePanelOffset, setLanguagePanelOffset] = useState(8);
  const topbarInnerRef = useRef<HTMLDivElement>(null);
  const languageSwitcherRef = useRef<HTMLDivElement>(null);
  const languageTriggerRef = useRef<HTMLButtonElement>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>(
    {},
  );
  const path = usePathname();
  const { navigation, settings, treatments, articles, pages } = useContent();
  const { locale, setLocale, t } = useLocale();
  const activeLanguage = languageOptions.find((option) => option.code === locale) ?? languageOptions[0];
  useEffect(() => {
    if (!languageOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!languageSwitcherRef.current?.contains(event.target as Node)) {
        setLanguageOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLanguageOpen(false);
        languageTriggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [languageOpen]);
  const { role } = useUserRole();
  const links = navigation
    .filter((item) => item.location === "header" && item.visible)
    .sort((a, b) => a.sort_order - b.sort_order);
  const accountHref = role === "admin" ? "/admin" : "/portal";
  const menuItems = {
    "/treatments": treatments
      .slice(0, 5)
      .map((item) => ({ label: item.title, href: `/treatments/${item.slug}` })),
    "/articles": articles
      .slice(0, 5)
      .map((item) => ({ label: item.title, href: `/articles/${item.slug}` })),
  } as Record<string, { label: string; href: string }[]>;
  return (
    <>
      <div className="topbar">
        <div className="shell topbar-inner" ref={topbarInnerRef}>
          <span>{t("Advanced digestive surgery · Kalaburagi")}</span>
          <div>
            <div className="language-switcher" ref={languageSwitcherRef}>
              <button
                className="language-switcher-trigger"
                type="button"
                ref={languageTriggerRef}
                aria-label={`${t("Select language")}: ${activeLanguage.label}`}
                aria-expanded={languageOpen}
                aria-controls="language-switcher-options"
                onClick={() => {
                  if (!languageOpen && topbarInnerRef.current && languageSwitcherRef.current) {
                    setLanguagePanelOffset(
                      Math.max(
                        8,
                        topbarInnerRef.current.getBoundingClientRect().bottom -
                          languageSwitcherRef.current.getBoundingClientRect().bottom +
                          8,
                      ),
                    );
                  }
                  setLanguageOpen((current) => !current);
                }}
              >
                <Languages size={15} aria-hidden="true" />
                <span>{activeLanguage.short}</span>
                <ChevronDown size={13} aria-hidden="true" />
              </button>
              {languageOpen && (
                <div
                  className="language-switcher-panel"
                  id="language-switcher-options"
                  style={{ top: `calc(100% + ${languagePanelOffset}px)` }}
                >
                  <span className="language-switcher-title">{t("Select language")}</span>
                  <div className="language-switcher-options" role="group" aria-label={t("Select language")}>
                    {languageOptions.map((option) => (
                      <button
                        className={option.code === locale ? "is-selected" : ""}
                        type="button"
                        key={option.code}
                        lang={option.code === "kn" ? "kn" : option.code === "ur" ? "ur" : "en"}
                        aria-pressed={option.code === locale}
                        onClick={() => {
                          setLocale(option.code);
                          setLanguageOpen(false);
                          languageTriggerRef.current?.focus();
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <span className="topbar-hours">
              {t("Mon–Sat · 8 AM–8 PM · Emergency 24/7")}
            </span>
            <a href={`tel:${site.phoneHref}`}>
              <Phone size={14} /> {site.phone}
            </a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="shell header-inner">
          <Link href="/" className="brand" aria-label={`${t("Home")} · Dr. Arif Raza Ahmed`}>
            <DoctorLogo
              className="brand-logo"
              logoUrl={settings.logo_url}
              doctorName={settings.doctor_name}
              priority
            />
          </Link>
          <nav className="nav" aria-label={t("Main navigation")}>
            {links.map((item) => {
              const inferredPage = pages.find(
                (page) =>
                  page.page_key ===
                  item.label.toLowerCase().trim().replace(/\s+/g, "-"),
              );
              const href =
                item.href === "/" &&
                inferredPage &&
                inferredPage.page_key !== "home"
                  ? `/${inferredPage.page_key}`
                  : item.href;
              const children = menuItems[href];
              const active =
                href === "/" ? path === "/" : path.startsWith(href);
              return children ? (
                <div className="nav-menu" key={`${item.label}-${item.href}`}>
                  <Link className={active ? "active" : ""} href={href}>
                    {t(item.label)}
                    <ChevronDown size={14} />
                  </Link>
                  <div className="nav-dropdown">
                    {children.map((child) => (
                      <Link
                        className={path.startsWith(child.href) ? "active" : ""}
                        href={child.href}
                        key={child.href}
                      >
                        {t(child.label)}
                      </Link>
                    ))}
                    <Link className="nav-dropdown-all" href={href}>
                      {t(`View all ${item.label.toLowerCase()}`)}
                    </Link>
                  </div>
                </div>
              ) : (
                <Link
                  className={active ? "active" : ""}
                  href={href}
                  key={`${item.label}-${item.href}`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </nav>
          <div className="header-actions">
            <Link
              className="icon-link"
              href={accountHref}
              aria-label={
                role === "admin" ? t("Admin dashboard") : t("Patient portal")
              }
              title={role === "admin" ? t("Admin dashboard") : t("Patient portal")}
            >
              <CircleUserRound size={21} />
            </Link>
            <Link className="button button-small" href="/booking">
              <CalendarDays size={17} /> {t("Book visit")}
            </Link>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => {
                setOpen((current) => !current);
                if (open) setMobileExpanded({});
              }}
              aria-label={t("Toggle menu")}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav" id="mobile-navigation">
            {links.map((item) => {
              const inferred = pages.find(
                (page) =>
                  page.page_key ===
                  item.label.toLowerCase().trim().replace(/\s+/g, "-"),
              );
              const href =
                item.href === "/" && inferred && inferred.page_key !== "home"
                  ? `/${inferred.page_key}`
                  : item.href;
              const children = menuItems[href];
              const expanded = Boolean(mobileExpanded[href]);
              const itemActive =
                href === "/" ? path === "/" : path.startsWith(href);
              return (
                <div key={`${item.label}-${item.href}`}>
                  {children ? (
                    <>
                      <div className="mobile-nav-parent">
                        <Link
                          className={itemActive ? "mobile-active" : ""}
                          onClick={() => setOpen(false)}
                          href={href}
                        >
                          {t(item.label)}
                        </Link>
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={expanded}
                          onClick={() =>
                            setMobileExpanded((current) => ({
                              ...current,
                              [href]: !current[href],
                            }))
                          }
                        >
                          <ChevronDown size={17} />
                        </button>
                      </div>
                      {expanded &&
                        children.map((child) => (
                          <Link
                            className={`mobile-subnav-link ${path.startsWith(child.href) ? "mobile-active" : ""}`}
                            onClick={() => setOpen(false)}
                            href={child.href}
                            key={child.href}
                          >
                            {t(child.label)}
                          </Link>
                        ))}
                    </>
                  ) : (
                    <Link
                      className={itemActive ? "mobile-active" : ""}
                      onClick={() => setOpen(false)}
                      href={href}
                    >
                      {t(item.label)}
                    </Link>
                  )}
                </div>
              );
            })}
            <Link
              className={path.startsWith(accountHref) ? "mobile-active" : ""}
              onClick={() => setOpen(false)}
              href={accountHref}
            >
              {role === "admin" ? t("Admin dashboard") : t("Patient portal")}
            </Link>
            <Link
              className={path.startsWith("/booking") ? "mobile-active" : ""}
              onClick={() => setOpen(false)}
              href="/booking"
            >
              {t("Book appointment")}
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
