import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

// Returns a live image URL for the hero portrait. Prefers an admin-uploaded
// photo (served via signed URL through /api/public/download/photo). Falls back
// to the static asset when nothing has been uploaded yet.
export function useProfileImage(fallback: string) {
  const [src, setSrc] = useState(fallback);
  useEffect(() => {
    let cancelled = false;
    supabase
      .from("site_settings")
      .select("profile_image_url")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled) return;
        if (data?.profile_image_url) {
          // Bust cache when the row changes.
          setSrc(`/api/public/download/photo?v=${encodeURIComponent(data.profile_image_url)}`);
        }
      });
    return () => { cancelled = true; };
  }, [fallback]);
  return src;
}

// Logs a public analytics event; ignores failures silently.
export function logEvent(event_type: string, meta: Record<string, unknown> = {}) {
  supabase.from("analytics_events").insert({ event_type, meta: meta as never }).then(() => {}, () => {});
}
