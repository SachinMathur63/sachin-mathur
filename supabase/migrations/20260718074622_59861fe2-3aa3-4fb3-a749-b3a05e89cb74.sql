
-- ============ ROLES ============
CREATE TYPE public.app_role AS ENUM ('admin', 'editor', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

CREATE POLICY "users read own roles" ON public.user_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "admins manage roles" ON public.user_roles FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============ SITE SETTINGS (single row) ============
CREATE TABLE public.site_settings (
  id INT PRIMARY KEY DEFAULT 1,
  resume_url TEXT,
  profile_image_url TEXT,
  hero_tagline TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT singleton CHECK (id = 1)
);
GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT ALL ON public.site_settings TO service_role;
GRANT INSERT, UPDATE ON public.site_settings TO authenticated;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins write settings" ON public.site_settings FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
INSERT INTO public.site_settings (id) VALUES (1);

-- ============ EXPERIENCES ============
CREATE TABLE public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  duration TEXT NOT NULL,
  bullets JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.experiences TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.experiences TO authenticated;
GRANT ALL ON public.experiences TO service_role;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read exp" ON public.experiences FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins write exp" ON public.experiences FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.experiences (title, company, duration, bullets, sort_order) VALUES
('Software Developer Intern', 'AFLIX INFOTECH', 'Internship',
 '["Collaborated with cross-functional teams in agile workflows","Shipped features across the frontend stack","Participated in code reviews and sprint planning"]'::jsonb, 0);

-- ============ EDUCATION ============
CREATE TABLE public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  timeline TEXT NOT NULL,
  performance TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.education TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.education TO authenticated;
GRANT ALL ON public.education TO service_role;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read edu" ON public.education FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins write edu" ON public.education FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.education (degree, institution, timeline, performance, sort_order) VALUES
('Bachelor of Computer Application (BCA)', 'Dr. Bhimrao Ambedkar University', '2023 – 2026', 'First Division | 72.61% Aggregate', 0);

-- ============ PROJECTS ============
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  tagline TEXT,
  tech TEXT[] NOT NULL DEFAULT '{}',
  live_url TEXT,
  image_url TEXT,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  challenge TEXT,
  solution TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read projects" ON public.projects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins write projects" ON public.projects FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.projects (title, tagline, tech, live_url, features, challenge, solution, featured, sort_order) VALUES
('Health Hub Pro', 'Smart Hospital Management System',
 ARRAY['React.js','TypeScript','Tailwind CSS','Supabase','PostgreSQL'],
 'https://medicore-two-navy.vercel.app/',
 '["Patients, doctors & appointment digital management","Automated billing & pharmacy inventory","Role-Based Access Control (RBAC) with Row-Level Security"]'::jsonb,
 'Isolate sensitive health records across doctor, staff and admin roles without leaking data.',
 'Engineered a 3-tier SPA with PostgreSQL RLS and RBAC policies via Supabase for strict record isolation.',
 true, 0),
('AegisGuard AI', 'AI-Powered Personal Safety Ecosystem',
 ARRAY['React.js','Firebase','Tailwind CSS'],
 'https://tourmaline-llama-ec614bs.netlify.app/',
 '["Real-time location tracking & instant SOS alerts","Voice-stress detection & biometric sync","Guardian Circle real-time connectivity"]'::jsonb,
 'Reduce emergency response latency for at-risk users in unpredictable environments.',
 'Fused biometrics + voice-stress signals to auto-trigger multi-channel SOS with live geo-tracking.',
 true, 1),
('Local Finder', 'Hyperlocal Marketplace',
 ARRAY['React.js','JavaScript','Google Maps API'],
 'https://localfindernew.netlify.app/',
 '["Hyperlocal store, pharmacy & emergency discovery","Google Maps API live visualization","Glassmorphism + neon admin dashboard"]'::jsonb,
 'Surface nearby verified services with real-time map context on any device.',
 'Embedded Google Maps API + responsive admin panel behind a glassmorphism/neon UI system.',
 true, 2),
('Grandeur Hotel', 'Luxury Hospitality Automation',
 ARRAY['PHP','MySQL','HTML','CSS','JavaScript'],
 'https://grandeurhotel01.netlify.app/',
 '["Online reservations & dynamic room inventory","Automated billing pipeline","Secure MySQL data model"]'::jsonb,
 'Automate reservations and billing for a luxury hotel with reliable data integrity.',
 'Designed a normalized MySQL schema with transactional billing and inventory sync.',
 true, 3),
('Login & Signup Page', 'Real-time form validation', ARRAY['HTML','CSS','JavaScript'], null, '[]'::jsonb, null, null, false, 4),
('Basic Calculator', 'Arithmetic operations engine', ARRAY['JavaScript'], null, '[]'::jsonb, null, null, false, 5),
('Attendance System', 'Terminal-based Python attendance', ARRAY['Python'], null, '[]'::jsonb, null, null, false, 6),
('Personal Web Page', 'Static profile layout', ARRAY['HTML','CSS'], null, '[]'::jsonb, null, null, false, 7);

-- ============ CERTIFICATIONS ============
CREATE TABLE public.certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issued_date DATE NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.certifications TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.certifications TO authenticated;
GRANT ALL ON public.certifications TO service_role;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read certs" ON public.certifications FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins write certs" ON public.certifications FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.certifications (name, issuer, issued_date, sort_order) VALUES
('Oracle Cloud Infrastructure 2025 Certified Generative AI Professional','Oracle University','2025-08-25', 0),
('HTML5 - The Language','Wingspan','2025-07-14', 1),
('Entrepreneurship & Innovation: Web Development Simulation','Forage','2025-07-09', 2),
('GenAI Powered Data Analytics Simulation','Forage','2025-07-08', 3),
('Technology Job Simulation','Deloitte / Forage','2025-07-07', 4),
('Cyber Security Job Simulation','Deloitte / Forage','2025-07-07', 5),
('Data Analytics & Forensic Technology Simulation','Forage','2025-07-05', 6);

-- ============ ANALYTICS EVENTS ============
CREATE TABLE public.analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL,
  meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.analytics_events TO anon, authenticated;
GRANT SELECT, DELETE ON public.analytics_events TO authenticated;
GRANT ALL ON public.analytics_events TO service_role;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can log events" ON public.analytics_events FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "admins read events" ON public.analytics_events FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- ============ FIRST-SIGNUP ADMIN BOOTSTRAP ============
-- Grant admin role automatically to the first user that signs up.
CREATE OR REPLACE FUNCTION public.grant_first_admin()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER on_auth_user_created_bootstrap_admin
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.grant_first_admin();
