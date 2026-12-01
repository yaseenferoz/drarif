import Image from "next/image";
import { practiceLogo } from "@/lib/brand";

type DoctorLogoProps = {
  logoUrl: string;
  doctorName: string;
  className?: string;
  priority?: boolean;
};

export function DoctorLogo({
  logoUrl,
  doctorName,
  className = "",
  priority = false,
}: DoctorLogoProps) {
  const src = practiceLogo(logoUrl);

  if (src !== "/assets/img/nk-hospital-logo.png") {
    return (
      <Image
        className={className}
        src={src}
        width={220}
        height={120}
        alt={doctorName}
        priority={priority}
      />
    );
  }

  return (
    <div className={`doctor-logo ${className}`} role="img" aria-label={`${doctorName} logo`}>
      <i className="doctor-logo-shield" aria-hidden="true" />
      <b className="doctor-logo-wordmark" aria-hidden="true">{doctorName}</b>
    </div>
  );
}
