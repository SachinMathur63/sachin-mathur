import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import {
  Plus,
  Trash2,
  Save,
  LogOut,
  Upload,
  ArrowLeft,
  GripVertical,
  Star,
  BarChart3,
} from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/hooks/use-session";

export const Route = createFileRoute("/_authenticated/sm-console-9271")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Sachin Mathur" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type TabKey = "assets" | "projects" | "experience" | "education" | "certs" | "analytics";

function AdminPage() {
  const navigate = useNavigate();
  const { user, isAdmin, loading } = useSession();
  const [tab, setTab] = useState<TabKey>("assets");

  useEffect(() => {
    if (!loading && !isAdmin && user) {
      toast.error("You do not have admin access");
    }
  }, [loading, isAdmin, user]);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  };

  if (loading) return <div className="min-h-screen grid place-items-center text-muted-foreground">Loading…</div>;

  if (!isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center px-6">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-serif font-semibold">Access denied</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            You're signed in but do not have admin permissions. The first account created becomes the admin.
          </p>
          <div className="mt-6 flex gap-2 justify-center">
            <Link to="/" className="rounded-lg border border-border px-4 py-2 text-sm">Home</Link>
            <button onClick={signOut} className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: "assets", label: "Assets & Settings" },
    { key: "projects", label: "Projects" },
    { key: "experience", label: "Experience" },
    { key: "education", label: "Education" },
    { key: "certs", label: "Certifications" },
    { key: "analytics", label: "Analytics" },
  ];

  return (
    <div className="min-h-screen bg-[oklch(0.985_0.005_95)]">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="font-serif font-semibold">Admin Dashboard</div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground hidden sm:inline">{user?.email}</span>
            <button
              onClick={signOut}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`whitespace-nowrap px-3 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                tab === t.key
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {tab === "assets" && <AssetsPanel />}
        {tab === "projects" && <ProjectsPanel />}
        {tab === "experience" && <ExperiencePanel />}
        {tab === "education" && <EducationPanel />}
        {tab === "certs" && <CertsPanel />}
        {tab === "analytics" && <AnalyticsPanel />}
      </main>
    </div>
  );
}

/* --------- Panel wrapper --------- */
function Panel({ title, subtitle, children, action }: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-serif font-semibold">{title}</h2>
          {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </motion.div>
  );
}

const cardCls = "rounded-2xl border border-border bg-card p-5 shadow-sm";
const inputCls = "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/15";
const btnPrimary = "inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50 transition-opacity";
const btnGhost = "inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium hover:bg-muted/40 disabled:opacity-50";
const btnDanger = "inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100";

/* --------- Assets & Settings --------- */
function AssetsPanel() {
  const [resumeUrl, setResumeUrl] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [tagline, setTagline] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
    if (data) {
      setResumeUrl(data.resume_url ?? "");
      setPhotoUrl(data.profile_image_url ?? "");
      setTagline(data.hero_tagline ?? "");
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const upload = async (file: File, kind: "resume" | "photo") => {
    setBusy(true);
    try {
      const ext = file.name.split(".").pop() ?? "bin";
      const path = `${kind}-${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("portfolio-assets").upload(path, file, { upsert: true });
      if (error) throw error;
      const patch = kind === "resume" ? { resume_url: path } : { profile_image_url: path };
      const { error: e2 } = await supabase.from("site_settings").update(patch).eq("id", 1);
      if (e2) throw e2;
      toast.success(`${kind === "resume" ? "Resume" : "Profile photo"} updated`);
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };

  const saveTagline = async () => {
    setBusy(true);
    const { error } = await supabase.from("site_settings").update({ hero_tagline: tagline }).eq("id", 1);
    setBusy(false);
    if (error) toast.error(error.message); else toast.success("Saved");
  };

  return (
    <Panel title="Assets & Site Settings" subtitle="Upload your resume PDF and profile photo. They bind live to the site.">
      <div className="grid md:grid-cols-2 gap-5">
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Resume PDF</h3>
            {resumeUrl && <span className="text-[11px] text-muted-foreground truncate max-w-[180px]">{resumeUrl}</span>}
          </div>
          <label className={btnGhost + " cursor-pointer w-fit"}>
            <Upload className="h-3.5 w-3.5" /> Upload PDF
            <input
              hidden
              type="file"
              accept="application/pdf"
              onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "resume")}
              disabled={busy}
            />
          </label>
          <p className="mt-3 text-xs text-muted-foreground">Bound to Hero, FAB, and Footer download buttons.</p>
        </div>

        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Profile Photo</h3>
            {photoUrl && <span className="text-[11px] text-muted-foreground truncate max-w-[180px]">{photoUrl}</span>}
          </div>
          <label className={btnGhost + " cursor-pointer w-fit"}>
            <Upload className="h-3.5 w-3.5" /> Upload image
            <input
              hidden
              type="file"
              accept="image/*"
              onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], "photo")}
              disabled={busy}
            />
          </label>
          <p className="mt-3 text-xs text-muted-foreground">Replaces the Hero profile portrait.</p>
        </div>

        <div className={cardCls + " md:col-span-2"}>
          <h3 className="font-semibold mb-3">Hero tagline (optional override)</h3>
          <input
            className={inputCls}
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="e.g. Frontend Web Developer • BCA Graduate"
          />
          <div className="mt-3">
            <button onClick={saveTagline} disabled={busy} className={btnPrimary}>
              <Save className="h-3.5 w-3.5" /> Save
            </button>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* --------- Projects (with drag-drop) --------- */
type Project = {
  id: string;
  title: string;
  tagline: string | null;
  tech: string[];
  live_url: string | null;
  image_url: string | null;
  features: string[];
  challenge: string | null;
  solution: string | null;
  featured: boolean;
  sort_order: number;
};

function ProjectsPanel() {
  const [items, setItems] = useState<Project[]>([]);
  const [busy, setBusy] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("projects").select("*").order("sort_order");
    if (error) toast.error(error.message);
    else setItems((data as any) ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const addNew = async () => {
    setBusy(true);
    const { data, error } = await supabase
      .from("projects")
      .insert({ title: "New project", tech: [], features: [], sort_order: items.length })
      .select().single();
    setBusy(false);
    if (error) toast.error(error.message);
    else { setItems([...items, data as any]); toast.success("Added"); }
  };

  const patch = (id: string, key: keyof Project, value: any) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, [key]: value } : p)));
  };

  const save = async (p: Project) => {
    const { error } = await supabase.from("projects").update({
      title: p.title,
      tagline: p.tagline,
      tech: p.tech,
      live_url: p.live_url,
      image_url: p.image_url,
      features: p.features,
      challenge: p.challenge,
      solution: p.solution,
      featured: p.featured,
      sort_order: p.sort_order,
    }).eq("id", p.id);
    if (error) toast.error(error.message); else toast.success("Saved");
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) toast.error(error.message);
    else setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const onDragEnd = async (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIdx = items.findIndex((i) => i.id === active.id);
    const newIdx = items.findIndex((i) => i.id === over.id);
    const reordered = arrayMove(items, oldIdx, newIdx).map((p, i) => ({ ...p, sort_order: i }));
    setItems(reordered);
    // batch update sort_order
    await Promise.all(
      reordered.map((p) => supabase.from("projects").update({ sort_order: p.sort_order }).eq("id", p.id)),
    );
  };

  return (
    <Panel
      title="Projects"
      subtitle="Drag to reorder. Mark featured for hero-tier neon accent on the public site."
      action={<button onClick={addNew} disabled={busy} className={btnPrimary}><Plus className="h-3.5 w-3.5" /> Add project</button>}
    >
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {items.map((p) => (
              <SortableProject key={p.id} project={p} onPatch={patch} onSave={save} onDelete={remove} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </Panel>
  );
}

function SortableProject({
  project, onPatch, onSave, onDelete,
}: {
  project: Project;
  onPatch: (id: string, k: keyof Project, v: any) => void;
  onSave: (p: Project) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: project.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style} className={cardCls}>
      <div className="flex items-start gap-3">
        <button {...attributes} {...listeners} className="mt-1 text-muted-foreground hover:text-foreground cursor-grab">
          <GripVertical className="h-5 w-5" />
        </button>
        <div className="flex-1 space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Title</label>
              <input className={inputCls} value={project.title} onChange={(e) => onPatch(project.id, "title", e.target.value)} />
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Tagline</label>
              <input className={inputCls} value={project.tagline ?? ""} onChange={(e) => onPatch(project.id, "tagline", e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Tech stack (comma-separated)</label>
              <input className={inputCls} value={project.tech.join(", ")} onChange={(e) => onPatch(project.id, "tech", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} />
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Live URL</label>
              <input className={inputCls} value={project.live_url ?? ""} onChange={(e) => onPatch(project.id, "live_url", e.target.value)} placeholder="https://…" />
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Image (upload or URL)</label>
              <ProjectImageInput
                value={project.image_url ?? ""}
                projectId={project.id}
                onChange={(v) => onPatch(project.id, "image_url", v)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Features (one per line)</label>
              <textarea rows={3} className={inputCls} value={project.features.join("\n")} onChange={(e) => onPatch(project.id, "features", e.target.value.split("\n").filter(Boolean))} />
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Challenge</label>
              <textarea rows={2} className={inputCls} value={project.challenge ?? ""} onChange={(e) => onPatch(project.id, "challenge", e.target.value)} />
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Solution</label>
              <textarea rows={2} className={inputCls} value={project.solution ?? ""} onChange={(e) => onPatch(project.id, "solution", e.target.value)} />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input type="checkbox" checked={project.featured} onChange={(e) => onPatch(project.id, "featured", e.target.checked)} />
              <Star className="h-3.5 w-3.5 text-accent" /> Featured
            </label>
            <div className="flex gap-2">
              <button onClick={() => onDelete(project.id)} className={btnDanger}><Trash2 className="h-3.5 w-3.5" /> Delete</button>
              <button onClick={() => onSave(project)} className={btnPrimary}><Save className="h-3.5 w-3.5" /> Save</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------- Project image upload (cloud storage → long-lived signed URL) --------- */
function ProjectImageInput({
  value, projectId, onChange,
}: { value: string; projectId: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  const upload = async (file: File) => {
    setBusy(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      const path = `projects/${projectId}/${Date.now()}.${ext}`;
      const { error } = await supabase.storage
        .from("portfolio-assets")
        .upload(path, file, { upsert: true, cacheControl: "31536000", contentType: file.type });
      if (error) throw error;
      // 10-year signed URL — acts as a persistent CDN link for the private bucket.
      const { data, error: e2 } = await supabase.storage
        .from("portfolio-assets")
        .createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
      if (e2 || !data?.signedUrl) throw e2 ?? new Error("Signing failed");
      onChange(data.signedUrl);
      toast.success("Image uploaded — remember to Save.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <input
          className={inputCls + " flex-1 min-w-[180px]"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://… or upload"
        />
        <label className={btnGhost + " cursor-pointer whitespace-nowrap"}>
          <Upload className="h-3.5 w-3.5" /> {busy ? "Uploading…" : "Upload"}
          <input
            hidden
            type="file"
            accept="image/*"
            disabled={busy}
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
        </label>
      </div>
      {value && (
        <img
          src={value}
          alt="Project preview"
          className="h-20 w-32 object-cover rounded-md border border-border"
          onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
        />
      )}
    </div>
  );
}

/* --------- Generic tabular CRUD panels --------- */
type Exp = { id: string; title: string; company: string; duration: string; bullets: string[]; sort_order: number };
function ExperiencePanel() {
  const [items, setItems] = useState<Exp[]>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("experiences").select("*").order("sort_order");
    setItems((data as any) ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);
  const add = async () => {
    const { data, error } = await supabase.from("experiences").insert({ title: "New role", company: "", duration: "", bullets: [], sort_order: items.length }).select().single();
    if (error) toast.error(error.message); else setItems([...items, data as any]);
  };
  const patch = (id: string, k: keyof Exp, v: any) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, [k]: v } : i)));
  const save = async (e: Exp) => {
    const { error } = await supabase.from("experiences").update({ title: e.title, company: e.company, duration: e.duration, bullets: e.bullets }).eq("id", e.id);
    if (error) toast.error(error.message); else toast.success("Saved");
  };
  const del = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("experiences").delete().eq("id", id);
    if (error) toast.error(error.message); else setItems((p) => p.filter((i) => i.id !== id));
  };
  return (
    <Panel title="Work Experience" action={<button onClick={add} className={btnPrimary}><Plus className="h-3.5 w-3.5" /> Add</button>}>
      <div className="space-y-3">
        {items.map((e) => (
          <div key={e.id} className={cardCls}>
            <div className="grid md:grid-cols-3 gap-3">
              <input className={inputCls} value={e.title} onChange={(ev) => patch(e.id, "title", ev.target.value)} placeholder="Title" />
              <input className={inputCls} value={e.company} onChange={(ev) => patch(e.id, "company", ev.target.value)} placeholder="Company" />
              <input className={inputCls} value={e.duration} onChange={(ev) => patch(e.id, "duration", ev.target.value)} placeholder="Duration" />
              <textarea rows={3} className={inputCls + " md:col-span-3"} value={e.bullets.join("\n")} onChange={(ev) => patch(e.id, "bullets", ev.target.value.split("\n").filter(Boolean))} placeholder="One bullet per line" />
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button onClick={() => del(e.id)} className={btnDanger}><Trash2 className="h-3.5 w-3.5" /> Delete</button>
              <button onClick={() => save(e)} className={btnPrimary}><Save className="h-3.5 w-3.5" /> Save</button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

type Edu = { id: string; degree: string; institution: string; timeline: string; performance: string | null; sort_order: number };
function EducationPanel() {
  const [items, setItems] = useState<Edu[]>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("education").select("*").order("sort_order");
    setItems((data as any) ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);
  const add = async () => {
    const { data, error } = await supabase.from("education").insert({ degree: "New degree", institution: "", timeline: "", sort_order: items.length }).select().single();
    if (error) toast.error(error.message); else setItems([...items, data as any]);
  };
  const patch = (id: string, k: keyof Edu, v: any) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, [k]: v } : i)));
  const save = async (e: Edu) => {
    const { error } = await supabase.from("education").update({ degree: e.degree, institution: e.institution, timeline: e.timeline, performance: e.performance }).eq("id", e.id);
    if (error) toast.error(error.message); else toast.success("Saved");
  };
  const del = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("education").delete().eq("id", id);
    if (error) toast.error(error.message); else setItems((p) => p.filter((i) => i.id !== id));
  };
  return (
    <Panel title="Education" action={<button onClick={add} className={btnPrimary}><Plus className="h-3.5 w-3.5" /> Add</button>}>
      <div className="space-y-3">
        {items.map((e) => (
          <div key={e.id} className={cardCls}>
            <div className="grid md:grid-cols-2 gap-3">
              <input className={inputCls} value={e.degree} onChange={(ev) => patch(e.id, "degree", ev.target.value)} placeholder="Degree" />
              <input className={inputCls} value={e.institution} onChange={(ev) => patch(e.id, "institution", ev.target.value)} placeholder="Institution" />
              <input className={inputCls} value={e.timeline} onChange={(ev) => patch(e.id, "timeline", ev.target.value)} placeholder="Timeline (e.g. 2023–2026)" />
              <input className={inputCls} value={e.performance ?? ""} onChange={(ev) => patch(e.id, "performance", ev.target.value)} placeholder="Performance (e.g. First Division 72.61%)" />
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button onClick={() => del(e.id)} className={btnDanger}><Trash2 className="h-3.5 w-3.5" /> Delete</button>
              <button onClick={() => save(e)} className={btnPrimary}><Save className="h-3.5 w-3.5" /> Save</button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

type Cert = { id: string; name: string; issuer: string; issued_date: string; sort_order: number };
function CertsPanel() {
  const [items, setItems] = useState<Cert[]>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("certifications").select("*").order("sort_order");
    setItems((data as any) ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);
  const add = async () => {
    const { data, error } = await supabase.from("certifications").insert({ name: "New certification", issuer: "", issued_date: new Date().toISOString().slice(0, 10), sort_order: items.length }).select().single();
    if (error) toast.error(error.message); else setItems([...items, data as any]);
  };
  const patch = (id: string, k: keyof Cert, v: any) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, [k]: v } : i)));
  const save = async (c: Cert) => {
    const { error } = await supabase.from("certifications").update({ name: c.name, issuer: c.issuer, issued_date: c.issued_date }).eq("id", c.id);
    if (error) toast.error(error.message); else toast.success("Saved");
  };
  const del = async (id: string) => {
    if (!confirm("Delete?")) return;
    const { error } = await supabase.from("certifications").delete().eq("id", id);
    if (error) toast.error(error.message); else setItems((p) => p.filter((i) => i.id !== id));
  };
  return (
    <Panel title="Certifications" action={<button onClick={add} className={btnPrimary}><Plus className="h-3.5 w-3.5" /> Add</button>}>
      <div className="space-y-3">
        {items.map((c) => (
          <div key={c.id} className={cardCls}>
            <div className="grid md:grid-cols-3 gap-3">
              <input className={inputCls + " md:col-span-2"} value={c.name} onChange={(ev) => patch(c.id, "name", ev.target.value)} placeholder="Certificate name" />
              <input className={inputCls} value={c.issuer} onChange={(ev) => patch(c.id, "issuer", ev.target.value)} placeholder="Issuer" />
              <input type="date" className={inputCls} value={c.issued_date} onChange={(ev) => patch(c.id, "issued_date", ev.target.value)} />
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button onClick={() => del(c.id)} className={btnDanger}><Trash2 className="h-3.5 w-3.5" /> Delete</button>
              <button onClick={() => save(c)} className={btnPrimary}><Save className="h-3.5 w-3.5" /> Save</button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* --------- Analytics --------- */
function AnalyticsPanel() {
  const [rows, setRows] = useState<{ event_type: string; count: number }[]>([]);
  const [recent, setRecent] = useState<any[]>([]);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("analytics_events").select("event_type");
      const map = new Map<string, number>();
      (data ?? []).forEach((r: any) => map.set(r.event_type, (map.get(r.event_type) ?? 0) + 1));
      setRows(Array.from(map.entries()).map(([event_type, count]) => ({ event_type, count })));
      const { data: rec } = await supabase.from("analytics_events").select("*").order("created_at", { ascending: false }).limit(20);
      setRecent(rec ?? []);
    })();
  }, []);
  return (
    <Panel title="Analytics" subtitle="Visitor interactions with your portfolio.">
      <div className="grid md:grid-cols-3 gap-4">
        {rows.length === 0 && <div className="md:col-span-3 text-sm text-muted-foreground">No events yet.</div>}
        {rows.map((r) => (
          <div key={r.event_type} className={cardCls}>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.event_type.replace(/_/g, " ")}</div>
            <div className="mt-1 text-3xl font-serif font-semibold flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-accent" />
              {r.count}
            </div>
          </div>
        ))}
      </div>
      {recent.length > 0 && (
        <div className={cardCls}>
          <h3 className="font-semibold mb-3">Recent events</h3>
          <div className="text-xs space-y-1 max-h-64 overflow-auto">
            {recent.map((r) => (
              <div key={r.id} className="flex justify-between border-b border-border/60 py-1">
                <span className="font-mono text-primary">{r.event_type}</span>
                <span className="text-muted-foreground">{new Date(r.created_at).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Panel>
  );
}
