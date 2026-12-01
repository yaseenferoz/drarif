"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DoctorLoader } from "@/components/doctor-loader";
import { ContentProvider } from "@/components/content-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollToTop } from "@/components/scroll-to-top";
import { LocaleProvider } from "@/components/locale-provider";
import { getSupabase } from "@/lib/supabase";

const INACTIVITY_LIMIT = 60 * 60 * 1000;

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [booting, setBooting] = useState(true);
  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    const timer = window.setTimeout(() => setBooting(false), 850);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const client = getSupabase();
    if (!client) return;

    let timeout: number | undefined;
    let signedIn = false;
    let activityScheduled = false;

    const signOutForInactivity = async () => {
      if (!signedIn) return;
      signedIn = false;
      await client.auth.signOut();
      window.location.assign("/login");
    };

    const armTimeout = () => {
      if (!signedIn) return;
      if (timeout) window.clearTimeout(timeout);
      timeout = window.setTimeout(signOutForInactivity, INACTIVITY_LIMIT);
    };

    const onActivity = () => {
      if (activityScheduled) return;
      activityScheduled = true;
      window.setTimeout(() => {
        activityScheduled = false;
        armTimeout();
      }, 500);
    };

    const activityEvents = [
      "pointerdown",
      "keydown",
      "touchstart",
      "scroll",
      "mousemove",
    ];
    activityEvents.forEach((event) =>
      window.addEventListener(event, onActivity, { passive: true }),
    );

    const authSubscription = client.auth.onAuthStateChange(
      (_event, session) => {
        signedIn = Boolean(session);
        armTimeout();
      },
    );

    client.auth.getSession().then(({ data }) => {
      signedIn = Boolean(data.session);
      armTimeout();
    });

    return () => {
      if (timeout) window.clearTimeout(timeout);
      activityEvents.forEach((event) =>
        window.removeEventListener(event, onActivity),
      );
      authSubscription.data.subscription.unsubscribe();
    };
  }, []);

  if (isAdmin)
    return (
      <>
        {booting && <DoctorLoader />}
        <main className="admin-page-root">{children}</main>
      </>
    );

  return (
    <LocaleProvider>
      <ContentProvider>
        {booting && <DoctorLoader />}
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          className="whatsapp-float"
          href="https://api.whatsapp.com/send/?phone=919901573323&text&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Start a conversation on WhatsApp"
          title="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path
              d="M16 3.2a12.7 12.7 0 0 0-10.9 19L3.5 28l6.1-1.6A12.7 12.7 0 1 0 16 3.2Z"
              fill="currentColor"
            />
            <path
              d="M11.2 9.4c-.3-.7-.7-.7-1-.7h-.9c-.3 0-.8.1-1.2.6-.4.4-1.5 1.5-1.5 3.6s1.5 4.2 1.7 4.5c.2.3 2.9 4.6 7.1 6.3 3.5 1.4 4.2 1.1 5 .9.8-.1 2.4-1 2.8-2 .3-1 .3-1.8.2-2-.1-.2-.4-.3-.8-.5-.5-.2-2.4-1.2-2.8-1.3-.4-.2-.7-.2-.9.2-.3.4-1 1.3-1.3 1.5-.2.3-.5.3-.9.1-.5-.2-1.8-.7-3.3-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.7.2-.9l.7-.8c.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.9-2.2-1.3-3.1Z"
              fill="#25d366"
            />
          </svg>
        </a>
        <ScrollToTop />
      </ContentProvider>
    </LocaleProvider>
  );
}
