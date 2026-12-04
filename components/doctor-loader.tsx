import { DoctorLogo } from "./doctor-logo";

export function DoctorLoader() {
  return (
    <div className="doctor-loader" role="status" aria-label="Loading Dr. Arif Raza Ahmed website">
      <div className="doctor-loader-aurora" />
      <section className="doctor-loader-card">
        <div className="loader-heading">
          <span className="loader-kicker">SPECIALIST DIGESTIVE CARE</span>
          <span>Gastrointestinal · HPB · Laparoscopic surgery</span>
        </div>
        <div className="loader-logo-stage" aria-hidden="true"><span/><DoctorLogo className="loader-brand-logo" logoUrl="/assets/img/nk-hospital-logo.png" doctorName="Dr. Arif Raza Ahmed" priority/></div>
        <div className="loader-copy"><strong>Preparing your care experience</strong><small>Secure appointments, specialist information and clinic updates</small></div>
        <div className="loader-progress"><span /></div>
      </section>
    </div>
  );
}
