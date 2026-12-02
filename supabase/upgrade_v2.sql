-- CMS and admin upgrade. Safe to run more than once.
-- Run this in Supabase SQL Editor, then sign out and sign in again.

-- Optional clinician-review intake summary (never an autonomous diagnosis).
alter table public.appointments add column if not exists pre_diagnosis_report text;

insert into public.profiles (id, full_name)
select id, coalesce(raw_user_meta_data->>'full_name', email, '')
from auth.users
on conflict (id) do nothing;

-- Upgrade the existing appointments table without changing or deleting its
-- records. Older versions of this site did not have the CMS workflow fields.
alter table public.appointments add column if not exists status text;
alter table public.appointments add column if not exists admin_notes text;
alter table public.appointments add column if not exists updated_at timestamptz;
update public.appointments set status = 'new' where status is null;
update public.appointments set updated_at = coalesce(updated_at, created_at, now()) where updated_at is null;
alter table public.appointments alter column status set default 'new';
alter table public.appointments alter column status set not null;
alter table public.appointments alter column updated_at set default now();
alter table public.appointments alter column updated_at set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'appointments_status_check'
      and conrelid = 'public.appointments'::regclass
  ) then
    alter table public.appointments
      add constraint appointments_status_check
      check (status in ('new','confirmed','completed','cancelled'));
  end if;
end $$;

-- Make the new columns available to the REST API straight away.
notify pgrst, 'reload schema';

create table if not exists public.site_pages (
  id uuid primary key default gen_random_uuid(),
  page_key text unique not null,
  eyebrow text not null default '',
  title text not null,
  description text not null default '',
  content jsonb not null default '{}',
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.navigation_items (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  href text not null,
  location text not null default 'header' check(location in ('header','footer')),
  sort_order integer not null default 0,
  visible boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null default '',
  image_url text not null,
  video_url text,
  category text not null default 'Clinic',
  sort_order integer not null default 0,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.gallery_items add column if not exists video_url text;
notify pgrst, 'reload schema';

alter table public.site_pages enable row level security;
alter table public.navigation_items enable row level security;
alter table public.gallery_items enable row level security;

drop policy if exists "public published pages" on public.site_pages;
drop policy if exists "admins manage pages" on public.site_pages;
drop policy if exists "public visible navigation" on public.navigation_items;
drop policy if exists "admins manage navigation" on public.navigation_items;
drop policy if exists "public published gallery" on public.gallery_items;
drop policy if exists "admins manage gallery" on public.gallery_items;

create policy "public published pages" on public.site_pages for select using (published or public.is_admin());
create policy "admins manage pages" on public.site_pages for all using (public.is_admin()) with check (public.is_admin());
create policy "public visible navigation" on public.navigation_items for select using (visible or public.is_admin());
create policy "admins manage navigation" on public.navigation_items for all using (public.is_admin()) with check (public.is_admin());
create policy "public published gallery" on public.gallery_items for select using (published or public.is_admin());
create policy "admins manage gallery" on public.gallery_items for all using (public.is_admin()) with check (public.is_admin());

grant usage on schema public to anon, authenticated;
grant select on public.site_pages, public.navigation_items, public.gallery_items, public.site_settings to anon;
grant select on public.profiles, public.treatments, public.articles, public.site_settings, public.site_pages, public.navigation_items, public.gallery_items to authenticated;
grant insert on public.appointments to anon, authenticated;
grant select, update on public.appointments to authenticated;
grant all on public.treatments, public.articles, public.site_settings, public.site_pages, public.navigation_items, public.gallery_items to authenticated;
grant select, insert, update on public.profiles to authenticated;

insert into public.site_pages(page_key,eyebrow,title,description,content) values
('home','APPOINTMENTS OPEN THIS WEEK','Advanced digestive care. Humanly delivered.','Specialist GI, cancer, liver–pancreas and keyhole surgery with clear guidance at every step.','{"expertise_title":"Care for the whole digestive system.","expertise_text":"From common conditions to complex cancer surgery, each treatment begins with an accurate diagnosis and a plan built around you.","about_title":"Expert decisions. Honest conversations.","about_text":"Advanced training, clear explanations and structured support through recovery.","articles_title":"Knowledge for better decisions."}'),
('about','ABOUT DR. ARIF RAZA','Specialist expertise, close to home.','Advanced gastrointestinal and laparoscopic surgical care grounded in careful diagnosis, honest advice and compassionate follow-up.','{"heading":"Focused GI, HPB and cancer surgery care in Kalaburagi.","body":"Dr. Arif Raza is a Consultant Gastrointestinal, GI Oncology, HPB and Advanced Laparoscopic Surgeon with more than 13 years of surgical experience.","secondary":"His approach is to explain the diagnosis plainly, discuss choices honestly and recommend surgery only when it is appropriate."}'),
('treatments','OUR SPECIALITIES','Specialist care for digestive conditions.','Explore diagnostic, endoscopic and surgical options after detailed consultation and report review.','{}'),
('articles','HEALTH LIBRARY','Clear guidance for digestive health.','Practical, doctor-reviewed reading for better care decisions.','{}'),
('gallery','CLINIC GALLERY','Care, facilities and patient education.','A closer look at specialist services and patient education.','{}'),
('booking','APPOINTMENTS','Request a consultation.','Share a few details and the clinic team will call to confirm your appointment.','{"aside_title":"Your care starts with a conversation.","aside_text":"New consultations, follow-ups, second opinions and report review requests are welcome."}'),
('contact','CONTACT','We’re here to help.','Contact the clinic for appointments, report review and specialist consultation details.','{}'),
('privacy','LEGAL','Privacy policy','How submitted information is handled and protected.','{"body":"Information submitted through appointment and contact forms is used to respond to your request and support clinic administration."}'),
('terms','LEGAL','Terms & conditions','Important information about appointments and educational content.','{"body":"Website information is educational and is not a diagnosis, prescription or emergency service."}')
on conflict(page_key) do nothing;

insert into public.navigation_items(label,href,location,sort_order,visible)
select * from (values
('About','/about','header',1,true),('Treatments','/treatments','header',2,true),
('Health library','/articles','header',3,true),('Gallery','/gallery','header',4,true),
('Contact','/contact','header',5,true)
) as seed(label,href,location,sort_order,visible)
where not exists(select 1 from public.navigation_items);

insert into public.gallery_items(title,caption,image_url,category,sort_order,published)
select * from (values
('Dr. Arif Raza','Consultant GI, HPB and laparoscopic surgeon.','/gallery/featured/dr-arif-about.webp','Doctor',1,true),
('In the operating room','Dr. Arif and the surgical team at work.','/gallery/featured/surgery-team.webp','Surgery',2,true),
('Operating theatre','NK Hospital operating theatre.','/gallery/featured/hospital-operating-room.webp','Facilities',3,true),
('Hospital reception','Reception at NK Hospital.','/gallery/featured/hospital-reception.webp','Facilities',4,true)
) as seed(title,caption,image_url,category,sort_order,published)
where not exists(select 1 from public.gallery_items);

insert into public.site_settings(key,value) values
('general','{"logo_url":"/assets/img/nk-hospital-logo.png","doctor_name":"Dr. Arif Raza","credentials":"Consultant GI, HPB, GI Oncology & Advanced Laparoscopic Surgeon","phone":"+91 99015 73323","email":"dr.raza@nkhospital.com","hospital":"NK Hospital","location":"NK Nagar, opposite Shor Gumbad, Jaferabad, Kalaburagi, Karnataka 585103","hours":"Mon – Sat: 8:00 AM – 8:00 PM · Emergency: 24/7"}')
on conflict(key) do nothing;

-- Promote the exact authentication account. This deliberately fails instead
-- of silently updating zero rows when the email does not exist.
do $$
declare
  admin_user_id uuid;
begin
  select id into admin_user_id
  from auth.users
  where lower(btrim(email)) = lower('yaseenfiroz@gmail.com')
  limit 1;

  if admin_user_id is null then
    raise exception 'No Supabase Auth user exists for yaseenfiroz@gmail.com';
  end if;

  insert into public.profiles (id, full_name, role)
  select
    id,
    coalesce(raw_user_meta_data->>'full_name', email, ''),
    'admin'
  from auth.users
  where id = admin_user_id
  on conflict (id) do update set role = 'admin';
end $$;

-- The SQL Editor result must show role = admin before testing the portal.
select u.email, p.id, p.role
from auth.users u
join public.profiles p on p.id = u.id
where lower(btrim(u.email)) = lower('yaseenfiroz@gmail.com');

-- Appointment administration privileges (required for status updates and
-- deleting selected records in the admin portal).
grant select, update, delete on public.appointments to authenticated;
drop policy if exists "admins delete appointments" on public.appointments;
create policy "admins delete appointments" on public.appointments
for delete using (public.is_admin());
