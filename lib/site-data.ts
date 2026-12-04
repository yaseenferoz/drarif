export type Treatment = {
  id?: string; slug: string; title: string; eyebrow: string; excerpt: string;
  image_url: string; video_url?: string; video_poster_url?: string;
  symptoms: string[]; evaluations: string[]; treatments: string[];
  preparation: string[]; recovery: string; urgent_signs: string[]; published?: boolean; sort_order?: number;
};

export type Article = {
  id?: string; slug: string; title: string; excerpt: string; category: string;
  image_url: string; reading_minutes: number; content: string; published?: boolean; published_at?: string;
};

export type SitePage = {
  id?: string;
  page_key: string;
  title: string;
  eyebrow: string;
  description: string;
  content: Record<string, string>;
  published?: boolean;
  updated_at?: string;
};

export type NavigationItem = {
  id?: string;
  label: string;
  href: string;
  location: "header" | "footer";
  sort_order: number;
  visible: boolean;
};

export type GalleryItem = {
  id?: string;
  title: string;
  caption: string;
  image_url: string;
  video_url?: string | null;
  category: string;
  sort_order: number;
  published: boolean;
};

export type SiteSettings = {
  logo_url: string;
  doctor_name: string;
  credentials: string;
  phone: string;
  email: string;
  hospital: string;
  location: string;
  hours: string;
};

export const site = {
  doctor: "Dr. Arif Raza Ahmed",
  credentials: "Consultant GI, HPB, GI Oncology & Advanced Laparoscopic Surgeon",
  phone: "+91 99015 73323",
  phoneHref: "+919901573323",
  whatsapp: "919901573323",
  email: "dr.raza@nkhospital.com",
  hospital: "NK Hospital",
  location: "NK Nagar, opposite Shor Gumbad, Jaferabad, Kalaburagi, Karnataka 585103",
  hours: "Mon – Sat: 8:00 AM – 8:00 PM · Emergency: 24/7"
};

export const defaultSettings: SiteSettings = {
  logo_url: "/assets/img/nk-hospital-logo.png",
  doctor_name: site.doctor,
  credentials: site.credentials,
  phone: site.phone,
  email: site.email,
  hospital: site.hospital,
  location: site.location,
  hours: site.hours
};

export const defaultNavigation: NavigationItem[] = [
  { label:"About", href:"/about", location:"header", sort_order:1, visible:true },
  { label:"Treatments", href:"/treatments", location:"header", sort_order:2, visible:true },
  { label:"Health library", href:"/articles", location:"header", sort_order:3, visible:true },
  { label:"Gallery", href:"/gallery", location:"header", sort_order:4, visible:true },
  { label:"Contact", href:"/contact", location:"header", sort_order:5, visible:true }
];

export const defaultPages: SitePage[] = [
  { page_key:"home", eyebrow:"APPOINTMENTS OPEN THIS WEEK", title:"Advanced digestive care. Humanly delivered.", description:"Specialist GI, cancer, liver–pancreas and keyhole surgery with clear guidance at every step.", content:{ expertise_title:"Care for the whole digestive system.", expertise_text:"From common conditions to complex cancer surgery, each treatment begins with an accurate diagnosis and a plan built around you.", about_title:"Expert decisions. Honest conversations.", about_text:"Advanced training, clear explanations and structured support through recovery.", articles_title:"Knowledge for better decisions." }, published:true },
  { page_key:"about", eyebrow:"ABOUT DR. ARIF RAZA AHMED", title:"Specialist expertise, close to home.", description:"Advanced gastrointestinal and laparoscopic surgical care grounded in careful diagnosis, honest advice and compassionate follow-up.", content:{ heading:"Focused GI, HPB and cancer surgery care in Kalaburagi.", body:"Dr. Arif Raza Ahmed is a Consultant Gastrointestinal, GI Oncology, HPB and Advanced Laparoscopic Surgeon with more than 13 years of surgical experience. He trained in Surgical Gastroenterology at the Asian Institute of Gastroenterology, Hyderabad, and returned to Kalaburagi to make advanced digestive surgery accessible closer to home.", secondary:"His approach is simple: explain the diagnosis plainly, discuss the available choices honestly and recommend surgery only when it is the right path for the patient." }, published:true },
  { page_key:"treatments", eyebrow:"OUR SPECIALITIES", title:"Specialist care for digestive conditions.", description:"Explore diagnostic, endoscopic and surgical options. The right plan is decided after detailed consultation and review of your reports.", content:{}, published:true },
  { page_key:"articles", eyebrow:"HEALTH LIBRARY", title:"Clear guidance for digestive health.", description:"Practical, doctor-reviewed reading to help you recognise symptoms, prepare for procedures and make informed care decisions.", content:{}, published:true },
  { page_key:"gallery", eyebrow:"PHOTO GALLERY", title:"Meet Dr. Arif. Explore NK Hospital.", description:"Real photos of Dr. Arif, the surgical team, patient rooms and hospital facilities.", content:{}, published:true },
  { page_key:"booking", eyebrow:"APPOINTMENTS", title:"Request a consultation.", description:"Share a few details and the clinic team will call to confirm your appointment.", content:{ aside_title:"Your care starts with a conversation.", aside_text:"New consultations, follow-ups, second opinions and report review requests are welcome." }, published:true },
  { page_key:"contact", eyebrow:"CONTACT", title:"We’re here to help.", description:"Contact the clinic for appointments, report review and specialist surgical consultation details.", content:{}, published:true },
  { page_key:"privacy", eyebrow:"LEGAL", title:"Privacy policy", description:"How submitted information is handled and protected.", content:{ body:"Information submitted through appointment and contact forms is used to respond to your request and support clinic administration. Access to appointment records is restricted through authenticated accounts and role-based database policies." }, published:true },
  { page_key:"terms", eyebrow:"LEGAL", title:"Terms & conditions", description:"Important information about appointments and educational content.", content:{ body:"Website information is educational and is not a diagnosis, prescription or emergency service. Appointment requests are not confirmed until the clinic team contacts you." }, published:true }
];

export const defaultGallery: GalleryItem[] = [
  { title:"Dr. Arif Raza Ahmed", caption:"Consultant GI, HPB and laparoscopic surgeon.", image_url:"/gallery/featured/dr-arif-about.webp", category:"Doctor", sort_order:1, published:true },
  { title:"NK Hospital team", caption:"The clinical team at NK Hospital.", image_url:"/gallery/IMG-20260613-WA0043.jpg", category:"Team", sort_order:2, published:true },
  { title:"In the operating room", caption:"Dr. Arif and the surgical team at work.", image_url:"/gallery/featured/surgery-team.webp", category:"Surgery", sort_order:3, published:true },
  { title:"Surgical care", caption:"A view from the operating room.", image_url:"/gallery/featured/surgery-overview.webp", category:"Surgery", sort_order:4, published:true },
  { title:"Focused surgical work", caption:"Dr. Arif during an operation.", image_url:"/gallery/featured/surgery-focus.webp", category:"Surgery", sort_order:5, published:true },
  { title:"Operating theatre", caption:"NK Hospital's equipped operating theatre.", image_url:"/gallery/featured/hospital-operating-room.webp", category:"Facilities", sort_order:6, published:true },
  { title:"Intensive care", caption:"The hospital's monitored intensive care area.", image_url:"/gallery/featured/hospital-intensive-care.webp", category:"Facilities", sort_order:7, published:true },
  { title:"Patient room", caption:"A private room for patient care and recovery.", image_url:"/gallery/featured/hospital-patient-room.webp", category:"Facilities", sort_order:8, published:true },
  { title:"Patient care ward", caption:"The hospital's patient care ward.", image_url:"/gallery/featured/hospital-ward.webp", category:"Facilities", sort_order:9, published:true },
  { title:"Procedure room", caption:"A clinical procedure room at NK Hospital.", image_url:"/gallery/featured/hospital-procedure-room.webp", category:"Facilities", sort_order:10, published:true },
  { title:"Diagnostic imaging", caption:"Imaging equipment at NK Hospital.", image_url:"/gallery/featured/hospital-imaging.webp", category:"Facilities", sort_order:11, published:true },
  { title:"Hospital reception", caption:"The reception desk at NK Hospital.", image_url:"/gallery/featured/hospital-reception.webp", category:"Facilities", sort_order:12, published:true },
  { title:"Dr. Arif in the operating theatre", caption:"A brief look at Dr. Arif and the surgical team at work in theatre.", image_url:"/gallery/gallery-videos/dr-arif-in-theatre-poster.jpg", video_url:"/gallery/gallery-videos/dr-arif-in-theatre.mp4", category:"Surgery video", sort_order:13, published:true },
  { title:"Laparoscopic instruments at work", caption:"A short, clinical view of laparoscopic instruments used during surgery.", image_url:"/gallery/gallery-videos/laparoscopic-instruments-poster.jpg", video_url:"/gallery/gallery-videos/laparoscopic-instruments.mp4", category:"Surgery video", sort_order:14, published:true },
  { title:"Surgical team in the operating room", caption:"The team working together during an operation at NK Hospital.", image_url:"/gallery/gallery-videos/operating-room-team-poster.jpg", video_url:"/gallery/gallery-videos/operating-room-team.mp4", category:"Surgery video", sort_order:15, published:true }
];

const common = {
  symptoms: ["Persistent or worsening abdominal pain", "Vomiting, bleeding or altered bowel habits", "Unexplained weight loss, anemia or jaundice"],
  evaluations: ["Detailed consultation and physical examination", "Blood tests and specialist imaging when indicated", "Endoscopic evaluation or biopsy where appropriate"],
  preparation: ["Share current medicines, allergies and previous reports", "Complete advised blood tests and imaging", "Follow fasting and medicine instructions carefully"],
  urgent_signs: ["Severe or rapidly worsening pain", "Blood in vomit or black stools", "High fever, repeated vomiting, fainting or jaundice"],
};

export const treatments: Treatment[] = [
  { slug:"gi-cancer-surgery", title:"GI Cancer Surgery", eyebrow:"ONCOLOGY CARE", excerpt:"Multidisciplinary surgical care for cancers of the stomach, colon, rectum, liver and pancreas.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_132753.jpg", video_url:"/gallery/treatment-videos/gi-cancer-surgery.mp4", video_poster_url:"/gallery/treatment-videos/gi-cancer-surgery-poster.jpg", ...common, treatments:["Cancer-focused surgery with clear margin and lymph node planning","Laparoscopic or open approach based on safety","Coordination with medical and radiation oncology"], recovery:"Recovery and follow-up are planned around the operation, pathology results and any additional oncology treatment.", sort_order:1 },
  { slug:"advanced-laparoscopic-surgery", title:"Advanced Laparoscopic Surgery", eyebrow:"MINIMALLY INVASIVE CARE", excerpt:"Keyhole surgery for suitable digestive conditions, designed for smaller incisions and supported recovery.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_131817.jpg", video_url:"/gallery/treatment-videos/advanced-laparoscopic-surgery.mp4", video_poster_url:"/gallery/treatment-videos/advanced-laparoscopic-surgery-poster.jpg", ...common, treatments:["Laparoscopic gallbladder and hernia procedures","Advanced GI and colorectal laparoscopy","Conversion to open surgery only when safety requires it"], recovery:"Early walking, pain control and a staged return to diet and activity support recovery.", sort_order:2 },
  { slug:"hernia-surgery", title:"Hernia Surgery", eyebrow:"ABDOMINAL WALL REPAIR", excerpt:"Open and laparoscopic repair for inguinal, umbilical, incisional and recurrent hernias.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_131914.jpg", video_url:"/gallery/treatment-videos/hernia-surgery.mp4", video_poster_url:"/gallery/treatment-videos/hernia-surgery-poster.jpg", ...common, treatments:["Open or laparoscopic mesh repair","Individual planning for recurrent or complex hernia","Risk-factor optimisation before surgery"], recovery:"Walking starts early; lifting and exercise resume according to the repair and your work.", sort_order:3 },
  { slug:"hpb-surgery", title:"HPB Surgery", eyebrow:"LIVER · PANCREAS · BILIARY", excerpt:"Specialist assessment and surgery for liver, pancreatic, gallbladder and bile duct disease.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_131726.jpg", video_url:"/gallery/treatment-videos/hpb-surgery.mp4", video_poster_url:"/gallery/treatment-videos/hpb-surgery-poster.jpg", ...common, treatments:["Gallbladder and bile duct surgery","Liver and pancreatic procedures","Coordination with ERCP and oncology teams"], recovery:"Major HPB procedures need structured nutrition, symptom and imaging follow-up.", sort_order:4 },
  { slug:"bariatric-surgery", title:"Bariatric Surgery", eyebrow:"METABOLIC HEALTH", excerpt:"Evidence-based weight-loss surgery for eligible patients with long-term nutrition and lifestyle support.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_131541.jpg", video_url:"/gallery/treatment-videos/bariatric-surgery.mp4", video_poster_url:"/gallery/treatment-videos/bariatric-surgery-poster.jpg", ...common, treatments:["Sleeve gastrectomy or bypass when appropriate","Metabolic risk assessment","Long-term diet and vitamin monitoring"], recovery:"Diet advances in stages, with ongoing nutrition, activity and metabolic follow-up.", sort_order:5 },
  { slug:"colorectal-surgery", title:"Colorectal Surgery", eyebrow:"COLON & RECTAL CARE", excerpt:"Surgery for colorectal cancer, diverticular disease, obstruction and other bowel conditions.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_132743.jpg", video_url:"/gallery/treatment-videos/colorectal-surgery.mp4", video_poster_url:"/gallery/treatment-videos/colorectal-surgery-poster.jpg", ...common, treatments:["Laparoscopic or open bowel resection","Cancer surgery with pathology planning","Stoma care when temporarily or permanently required"], recovery:"Diet, bowel function, wound care and pathology are reviewed closely after surgery.", sort_order:6 },
  { slug:"upper-gi-surgery", title:"Upper GI Surgery", eyebrow:"ESOPHAGUS & STOMACH", excerpt:"Surgical care for selected diseases of the esophagus, stomach and duodenum.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_131658.jpg", video_url:"/gallery/treatment-videos/upper-gi-surgery.mp4", video_poster_url:"/gallery/treatment-videos/upper-gi-surgery-poster.jpg", ...common, treatments:["Surgery for tumors and obstruction","Selected anti-reflux and ulcer procedures","Laparoscopic approach where suitable"], recovery:"Diet restarts gradually; major procedures may need smaller meals and nutrition support.", sort_order:7 },
  { slug:"upper-gi-endoscopy", title:"Upper GI Endoscopy", eyebrow:"DIAGNOSTIC ENDOSCOPY", excerpt:"Camera examination of the food pipe, stomach and duodenum for diagnosis, biopsy and selected treatment.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_133725.jpg", video_url:"/gallery/treatment-videos/upper-gi-endoscopy.mp4", video_poster_url:"/gallery/treatment-videos/upper-gi-endoscopy-poster.jpg", ...common, treatments:["Diagnostic gastroscopy and biopsy","Control of selected bleeding lesions","Dilatation or removal when clinically suitable"], recovery:"Most patients return home the same day; driving is avoided after sedation.", sort_order:8 },
  { slug:"colonoscopy", title:"Colonoscopy", eyebrow:"COLON EXAMINATION", excerpt:"Examination of the colon and rectum for bleeding, bowel change, polyps and cancer screening.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_131552.jpg", video_url:"/gallery/treatment-videos/colonoscopy.mp4", video_poster_url:"/gallery/treatment-videos/colonoscopy-poster.jpg", ...common, treatments:["Diagnostic examination and biopsy","Polyp removal where appropriate","Surveillance planning based on findings"], recovery:"Temporary gas or cramps may occur. Biopsy and surveillance results are reviewed afterward.", sort_order:9 },
  { slug:"ercp", title:"ERCP", eyebrow:"BILE & PANCREATIC DUCT CARE", excerpt:"Advanced endoscopic treatment for stones, strictures, leaks and obstructive jaundice.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_131954.jpg", video_url:"/gallery/treatment-videos/ercp.mp4", video_poster_url:"/gallery/treatment-videos/ercp-poster.jpg", ...common, treatments:["Bile duct stone extraction","Stent placement for selected obstruction or leaks","Planned surgery after duct clearance when needed"], recovery:"Monitoring checks for pain, fever, bleeding or pancreatitis after the procedure.", sort_order:10 },
  { slug:"laser-proctology", title:"Laser Proctology", eyebrow:"ANORECTAL CARE", excerpt:"Modern assessment and selected minimally invasive treatment for piles, fissure and fistula.", image_url:"/gallery/Dr%20arif%20OR%20pics/20260827_132030.jpg", video_url:"/gallery/treatment-videos/laser-proctology.mp4", video_poster_url:"/gallery/treatment-videos/laser-proctology-poster.jpg", ...common, treatments:["Individual treatment for piles, fissure or fistula","Laser or conventional surgery based on disease","Bowel habit and lifestyle correction"], recovery:"Pain control, stool-softening and wound care are important after treatment.", sort_order:11 },
  { slug:"emergency-gi-surgery", title:"Emergency GI Surgery", eyebrow:"URGENT SURGICAL CARE", excerpt:"Prompt assessment for perforation, obstruction, bleeding, infection and abdominal trauma.", image_url:"/gallery/featured/hospital-intensive-care.webp", video_url:"/gallery/treatment-videos/emergency-gi-surgery.mp4", video_poster_url:"/gallery/treatment-videos/emergency-gi-surgery-poster.jpg", ...common, treatments:["Rapid resuscitation and imaging","Emergency laparoscopy or open surgery","Critical care and multidisciplinary support"], recovery:"Recovery depends on the emergency, infection severity and procedure required.", sort_order:12 }
];

export const articles: Article[] = [
  { slug:"digestive-warning-signs", title:"7 digestive warning signs you should never ignore", excerpt:"Persistent pain, bleeding, weight loss and bowel changes deserve timely specialist assessment.", category:"Symptoms", image_url:"/gallery/featured/dr-arif-scrubs.webp", reading_minutes:5, content:"Digestive symptoms are common, but persistent abdominal pain, unexplained weight loss, blood in stool, black stools, repeated vomiting, jaundice or a new bowel pattern should not be ignored.\n\nRecord when symptoms began, any food triggers, fever, medication use and previous reports. Severe pain, vomiting blood, black stools, fainting or high fever require urgent medical care.", published:true },
  { slug:"gallstones-guide", title:"Gallstones: symptoms and when surgery is needed", excerpt:"Understand painful attacks, complications and how laparoscopic gallbladder surgery is planned.", category:"Gallbladder", image_url:"/gallery/featured/surgery-overview.webp", reading_minutes:6, content:"Gallstones can cause right upper abdominal pain, nausea, fever or jaundice. Ultrasound and blood tests help confirm stones and identify infection or bile duct blockage.\n\nPain medicines may ease an attack but do not remove the stones. Repeated attacks or complications often need laparoscopic gallbladder removal after specialist assessment.", published:true },
  { slug:"better-gut-health", title:"Simple habits for better gut health", excerpt:"Practical routines that support digestion without restrictive trends or miracle cures.", category:"Lifestyle", image_url:"/gallery/featured/dr-arif-advice.webp", reading_minutes:4, content:"Regular meals, adequate water, fibre from varied foods, daily movement and good sleep support digestive health. Increase fibre gradually if your diet is currently low in it.\n\nPersistent symptoms should be assessed rather than managed with repeated self-medication.", published:true },
  { slug:"colonoscopy-screening", title:"What patients should know about colonoscopy", excerpt:"Who may need a colonoscopy, how to prepare and what happens after the procedure.", category:"Prevention", image_url:"/gallery/featured/hospital-procedure-room.webp", reading_minutes:5, content:"Colonoscopy may be advised for bleeding, unexplained anemia, bowel habit change, family history, polyps or cancer screening.\n\nGood bowel preparation is essential. Share blood thinner and diabetes medicine details, and arrange an attendant when sedation is planned.", published:true }
];

const providedImages = new Map<string, string>(
  [...treatments, ...articles].map((item) => [item.slug, item.image_url]),
);

export function withProvidedImage<T extends { slug: string; image_url: string }>(item: T): T {
  const replacement = providedImages.get(item.slug);
  const isLegacyTreatmentImage =
    treatments.some((treatment) => treatment.slug === item.slug) &&
    item.image_url.startsWith("/gallery/featured/");
  return replacement &&
    (item.image_url.startsWith("/assets/img/") || isLegacyTreatmentImage)
    ? { ...item, image_url: replacement }
    : item;
}

export function withProvidedTreatmentVideo(item: Treatment): Treatment {
  const provided = treatments.find((treatment) => treatment.slug === item.slug);
  return {
    ...item,
    video_url: item.video_url || provided?.video_url,
    video_poster_url: item.video_poster_url || provided?.video_poster_url,
  };
}

export function isLegacyGalleryImage(imageUrl: string, title = ""): boolean {
  return title.trim().toLowerCase() === "test" || imageUrl.startsWith("/assets/img/") || /^\/gallery\/IMG-20260613-WA\d+\.jpg$/.test(imageUrl);
}

export function withCurrentGalleryPage(page: SitePage): SitePage {
  if (page.page_key !== "gallery") return page;
  const current = defaultPages.find((item) => item.page_key === "gallery")!;
  return {
    ...page,
    eyebrow: page.eyebrow === "CLINIC GALLERY" ? current.eyebrow : page.eyebrow,
    title: page.title === "Care, facilities and patient education." ? current.title : page.title,
    description: page.description === "A closer look at the clinic, specialist services and the health education resources shared with patients." ? current.description : page.description,
  };
}

export function withCurrentContact(settings: SiteSettings): SiteSettings {
  const doctorName = settings.doctor_name.trim();
  return {
    ...settings,
    doctor_name: /^dr\.?\s+arif\s+raza(?:\s+ahmed)?$/i.test(doctorName)
      ? site.doctor
      : doctorName,
    phone: settings.phone === "+91 91879 66771" ? site.phone : settings.phone,
    email: settings.email === "dr.raza@nkhospital.in" ? site.email : settings.email,
  };
}
