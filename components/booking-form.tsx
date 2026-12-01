"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalendarDays, Check, LockKeyhole } from "./icons";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { PreConsultationAssistant } from "@/components/pre-consultation-assistant";
import { useLocale } from "@/components/locale-provider";

function notifyWhatsApp(
  event: "booking_created",
  appointment: Record<string, unknown>,
) {
  void fetch("/api/whatsapp/notify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, to: appointment.mobile_number, appointment }),
    keepalive: true,
  }).catch(() => undefined);
}

export function BookingForm({
  compact = false,
  showPrecheck = false,
}: {
  compact?: boolean;
  showPrecheck?: boolean;
}) {
  const [userId, setUserId] = useState<string | null>(null);
  const {t}=useLocale();
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [preDiagnosisReport, setPreDiagnosisReport] = useState("");
  const [precheckEnabled, setPrecheckEnabled] = useState(false);
  const [precheckReady, setPrecheckReady] = useState(false);
  const [activeAppointment, setActiveAppointment] = useState<{
    appointment_date: string;
    status: string;
  } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const preDiagnosisRef = useRef("");
  useEffect(() => {
    getSupabase()
      ?.auth.getUser()
      .then(({ data }) => setUserId(data.user?.id ?? null));
  }, []);
  useEffect(() => {
    const client = getSupabase();
    if (!client) return;
    client.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: rows } = await client
        .from("appointments")
        .select("appointment_date,status")
        .eq("user_id", data.user.id)
        .in("status", ["new", "confirmed"])
        .order("created_at", { ascending: false })
        .limit(1);
      if (rows?.[0]) setActiveAppointment(rows[0]);
    });
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("saving");
    setErrorMessage("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const booking = {
      user_id: userId,
      full_name: fd.get("full_name"),
      mobile_number: fd.get("mobile_number"),
      email: fd.get("email") || null,
      consultation_type: fd.get("consultation_type"),
      appointment_date: fd.get("appointment_date"),
      preferred_time: fd.get("preferred_time"),
      // Status belongs to the clinic workflow. Keeping it out of the request
      // also supports the original appointments table during its CMS upgrade.
      symptoms: fd.get("symptoms"),
      pre_diagnosis_report:
        preDiagnosisReport || preDiagnosisRef.current || null,
    };
    const supabase = getSupabase();
    if (supabase) {
      const { error } = await supabase.from("appointments").insert(booking);
      if (error) {
        setErrorMessage(
          error.code === "23505" ||
            /active appointment|already exists|duplicate/i.test(error.message)
            ? t("An active appointment already exists for this name and mobile number. Please wait until it is completed or cancelled before booking again.")
              : t("We couldn’t save your request. Please try again or call the clinic directly."),
        );
        setStatus("error");
        return;
      }
    } else {
      const current = JSON.parse(localStorage.getItem("demo-bookings") || "[]");
      localStorage.setItem(
        "demo-bookings",
        JSON.stringify([
          {
            ...booking,
            id: crypto.randomUUID(),
            created_at: new Date().toISOString(),
          },
          ...current,
        ]),
      );
    }
    notifyWhatsApp("booking_created", booking);
    localStorage.removeItem("preconsultation-report");
    preDiagnosisRef.current = "";
    setPreDiagnosisReport("");
    form.reset();
    setPrecheckEnabled(false);
    setPrecheckReady(false);
    setStatus("done");
  }
  if (activeAppointment && (!compact || showPrecheck))
    return (
      <div className="booking-in-progress">
        <span className="eyebrow">{t("APPOINTMENT IN PROGRESS")}</span>
        <h2>{t("Your request is already with the clinic.")}</h2>
        <p>
          {t("You have an active appointment request for")}{" "}
          <strong>{activeAppointment.appointment_date}</strong>.{" "}
          {t("Please wait for the clinic team to confirm or complete it before creating another request.")}
        </p>
        <Link className="button" href="/portal">
          {t("View appointment status")}
        </Link>
      </div>
    );
  if (status === "done")
    return (
      <div className="success-panel">
        <span>
          <Check />
        </span>
        <h3>{t("Request received")}</h3>
        <p>{t("The clinic team will call you to confirm the date and time.")}</p>
        <button className="text-button" onClick={() => setStatus("idle")}>
          {t("Book another appointment")}
        </button>
      </div>
    );
  function handlePrecheckComplete(report: string) {
    preDiagnosisRef.current = report;
    setPreDiagnosisReport(report);
    if (compact) window.setTimeout(() => formRef.current?.requestSubmit(), 0);
  }
  return (
    <form
      ref={formRef}
      className={`booking-form ${compact ? "compact" : ""}`}
      onSubmit={submit}
      onInput={(event) => setPrecheckReady(event.currentTarget.checkValidity())}
    >
      {!compact && (
        <div className="form-intro">
          <span className="eyebrow">{t("APPOINTMENT REQUEST")}</span>
          <h2>{t("Tell us how we can help.")}</h2>
          <p>
            {t("Requests are reviewed during clinic hours. Your appointment is confirmed only after our team calls you.")}
          </p>
        </div>
      )}
      <div className="form-grid">
        <label>
          {t("Full name")}
          <input
            name="full_name"
            placeholder={t("Patient's full name")}
            required
            maxLength={100}
          />
        </label>
        <label>
          {t("Mobile number")}
          <input
            name="mobile_number"
            placeholder="10-digit mobile number"
            inputMode="numeric"
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            minLength={10}
            required
            onInput={(event) => {
              const value = event.currentTarget.value
                .replace(/\D/g, "")
                .slice(0, 10);
              event.currentTarget.value =
                value && !/^[6-9]/.test(value) ? "" : value;
            }}
          />
        </label>
        <label>
          {t("Email")} <small>{t("optional")}</small>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            maxLength={254}
          />
        </label>
        <label>
          {t("Consultation type")}
          <select name="consultation_type" required defaultValue="">
            <option value="" disabled>
              {t("Select visit type")}
            </option>
            <option value="New consultation">{t("New consultation")}</option>
            <option value="Follow-up">{t("Follow-up")}</option>
            <option value="Second opinion">{t("Second opinion")}</option>
            <option value="Report review">{t("Report review")}</option>
          </select>
        </label>
        <label>
          {t("Preferred date")}
          <input
            type="date"
            name="appointment_date"
            min={new Date().toISOString().slice(0, 10)}
            required
          />
        </label>
        <label>
          {t("Preferred time")}
          <select name="preferred_time" required defaultValue="">
            <option value="" disabled>
              {t("Select a time window")}
            </option>
            <option value="Morning">{t("Morning")}</option>
            <option value="Afternoon">{t("Afternoon")}</option>
            <option value="Evening">{t("Evening")}</option>
          </select>
        </label>
        <label className="full">
          {t("Symptoms or report details")}
          <textarea
            name="symptoms"
            rows={4}
            placeholder={t("Briefly describe the concern")}
            required
            maxLength={1000}
          />
        </label>
      </div>
      {showPrecheck && (
        <label className="full precheck-toggle">
          {t("Pre-check summary")} <small>{t("optional")}</small>
          <select
            disabled={!precheckReady}
            value={precheckEnabled ? "enabled" : "disabled"}
            onChange={(event) => {
              const enabled = event.target.value === "enabled";
              setPrecheckEnabled(enabled);
              if (!enabled) {
                setPreDiagnosisReport("");
                localStorage.removeItem("preconsultation-report");
              }
            }}
          >
            <option value="disabled">
              {precheckReady
                ? "Disabled"
                : t("Complete the required details above first")}
            </option>
            <option value="enabled">
              {t("Enabled — ask questions before sending")}
            </option>
          </select>
          {!precheckReady && (
            <small className="precheck-hint">
              {t("Enter a valid name, mobile number, consultation type, date, time and concern to start the assistant.")}
            </small>
          )}
        </label>
      )}
      {showPrecheck && precheckEnabled && (
        <PreConsultationAssistant onComplete={handlePrecheckComplete} />
      )}
      {status === "error" && <p className="form-error">{errorMessage}</p>}
      <button className="button form-submit" disabled={status === "saving"}>
        <CalendarDays size={19} />
        {status === "saving" ? t("Sending request…") : t("Request appointment")}
      </button>
      <p className="form-note">
        <LockKeyhole size={14} />
        {isSupabaseConfigured
          ? t("Your request is stored securely.")
          : t("Demo mode: saved in this browser until Supabase is connected.")}{" "}
        {!userId && <Link href="/login">{t("Sign in")}</Link>}
      </p>
    </form>
  );
}
