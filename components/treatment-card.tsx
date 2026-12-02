import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./icons";
import type { Treatment } from "@/lib/site-data";
import { useLocale } from "./locale-provider";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  const {t}=useLocale();
  const videoRef=useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    const video=videoRef.current;
    if(!video||window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){
        void video.play().catch((error:unknown)=>{
          if(error instanceof DOMException&&(error.name==="NotAllowedError"||error.name==="AbortError")) return;
          console.error("Could not play treatment preview video.",error);
        });
      }else{
        video.pause();
      }
    },{threshold:0.1});
    observer.observe(video);
    return ()=>{observer.disconnect();video.pause()};
  },[]);
  return <Link href={`/treatments/${treatment.slug}`} className="treatment-card">
    <div className="card-image">
      <Image src={treatment.video_poster_url || treatment.image_url} alt="" fill priority={Boolean(treatment.video_url && treatment.sort_order === 1)} sizes="(max-width: 700px) 100vw, 33vw"/>
      {treatment.video_url && <video ref={videoRef} className="treatment-card-video" muted loop playsInline preload="none" poster={treatment.video_poster_url || treatment.image_url} aria-hidden="true">
        <source src={treatment.video_url} type="video/mp4"/>
      </video>}
    </div>
    <div className="card-body"><span>{treatment.eyebrow}</span><h3>{treatment.title}</h3><p>{treatment.excerpt}</p><b>{t("Explore care")} <ArrowRight size={17}/></b></div>
  </Link>
}
