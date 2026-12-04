"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PageHero } from "@/components/page-hero";
import { useContent } from "@/components/content-provider";
import { Play, X } from "@/components/icons";
import { useLocale } from "@/components/locale-provider";

export default function Gallery(){
  const {t}=useLocale();
  const {gallery}=useContent();
  const [selected,setSelected]=useState<typeof gallery[number]|null>(null);
  useEffect(()=>{if(!selected)return; const onKey=(event:KeyboardEvent)=>event.key==="Escape"&&setSelected(null); document.addEventListener("keydown",onKey); document.body.style.overflow="hidden"; return ()=>{document.removeEventListener("keydown",onKey);document.body.style.overflow=""}},[selected]);
  return <><PageHero pageKey="gallery" breadcrumb="Gallery"/><section className="section"><div className="shell public-gallery">{gallery.map((item,index)=><article key={item.id||item.image_url||`${item.title}-${index}`}><button className="gallery-image-button" type="button" onClick={()=>setSelected(item)} aria-label={`${t(item.video_url?"Play video":"View")} ${item.title}`}><Image src={item.image_url} fill alt="" sizes="(max-width: 700px) 100vw, 33vw" style={{objectPosition:item.category==="Doctor"?"center top":"center"}}/>{item.video_url&&<span className="gallery-play-indicator" aria-hidden="true"><Play size={23} fill="currentColor"/></span>}</button><span>{item.category}</span><h2>{item.title}</h2><p>{item.caption}</p></article>)}</div></section>{selected&&<div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={()=>setSelected(null)}><div className="gallery-lightbox-card" onClick={event=>event.stopPropagation()}><button className="gallery-lightbox-close" type="button" onClick={()=>setSelected(null)} aria-label={t("Close preview")}><X size={20}/></button><div className="gallery-lightbox-image">{selected.video_url?<video key={selected.video_url} className="gallery-lightbox-video" controls autoPlay playsInline preload="metadata" poster={selected.image_url} aria-label={selected.title}><source src={selected.video_url} type={selected.video_url.toLowerCase().includes(".webm")?"video/webm":"video/mp4"}/>{t("Your browser does not support embedded videos.")}</video>:<Image src={selected.image_url} fill alt={selected.title} sizes="(max-width: 900px) 92vw, 1100px" priority/>}</div><div className="gallery-lightbox-copy"><span>{selected.category}</span><h2>{selected.title}</h2><p>{selected.caption}</p></div></div></div>}</>;
}
