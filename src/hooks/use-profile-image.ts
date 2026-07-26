import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

// Returns a live image URL for the hero portrait. Prefers an admin-uploaded
// photo (served via signed URL through /api/public/download/photo). Falls back
// to the static asset when nothing has been uploaded yet. Subscribes to
// site_settings changes so an admin swap is reflected instantly.
export function useProfileImage(fallback: string) {
  const [src, setSrc] = useState(fallback);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("profile_image_url")
        .eq("id", 1)
        .maybeSingle();
      if (cancelled) return;
      if (data?.profile_image_url) {
        setSrc(`/api/public/download/photo?v=${encodeURIComponent(data.profile_image_url)}`);
      } else {
        setSrc(fallback);
      }
    };
    void load();

    const channel = supabase
      .channel("live-site_settings")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "site_settings" },
        () => void load(),
      )
      .subscribe();

    return () => {
      cancelled = true;
      void supabase.removeChannel(channel);
    };
  }, [fallback]);

  return src;
}

// Logs a public analytics event; ignores failures silently.
export function logEvent(event_type: string, meta: Record<string, unknown> = {}) {
  supabase.from("analytics_events").insert({ event_type, meta: meta as never }).then(() => {}, () => {});
}
