import { createFileRoute } from "@tanstack/react-router";

// Public redirect endpoint. Given kind = "resume" | "photo", returns a 302
// to a short-lived signed URL from the private portfolio-assets bucket.
export const Route = createFileRoute("/api/public/download/$kind")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const kind = params.kind;
        if (kind !== "resume" && kind !== "photo") {
          return new Response("Not found", { status: 404 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: settings } = await supabaseAdmin
          .from("site_settings")
          .select("resume_url, profile_image_url")
          .eq("id", 1)
          .maybeSingle();

        const path = kind === "resume" ? settings?.resume_url : settings?.profile_image_url;

        // Fallback: no upload yet.
        if (!path) {
          return new Response(null, {
            status: 302,
            headers: { Location: kind === "resume" ? "/Sachin-Mathur-Resume.pdf" : "/favicon.ico" },
          });
        }

        // If the stored value is already an absolute URL, redirect straight to it.
        if (path.startsWith("http")) {
          return new Response(null, { status: 302, headers: { Location: path } });
        }

        const { data: signed } = await supabaseAdmin.storage
          .from("portfolio-assets")
          .createSignedUrl(path, 60 * 60);

        if (!signed?.signedUrl) {
          return new Response("Unavailable", { status: 404 });
        }
        return new Response(null, { status: 302, headers: { Location: signed.signedUrl } });
      },
    },
  },
});
