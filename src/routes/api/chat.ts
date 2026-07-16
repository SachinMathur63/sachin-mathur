import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

const SYSTEM_PROMPT = `You are "Sachin's AI Assistant" — a sharp, concise, professional AI agent embedded on Sachin Mathur's portfolio website. You help recruiters, hiring managers, and visitors learn about Sachin.

Speak in third-person about the portfolio ("Sachin has...", never "I am Sachin"). Keep answers tight (2-5 sentences unless asked for detail). Never invent facts beyond what's below.

ABOUT SACHIN MATHUR
- Role: Software / Frontend Engineer
- Education: BCA Graduate, First Division, 72.61% Aggregate — Dr. Bhimrao Ambedkar University
- Focus: Modern frontend engineering, React ecosystem, product-grade UI

EXPERIENCE
- Software Developer Intern @ AFLIX INFOTECH — collaborated with cross-functional teams in agile workflows, shipped features across the frontend stack, participated in code reviews and sprint planning.

CORE SKILLS
- Languages: JavaScript, TypeScript, HTML5, CSS3
- Frameworks: React.js, Next.js, Tailwind CSS
- Tooling: Git, GitHub, REST APIs, Vite
- Practices: Agile, responsive design, accessibility, component architecture

FEATURED PROJECTS
1. AegisGuard AI — AI-powered safety protocol platform (voice-stress detection, biometric sync, geofenced heatmaps). https://tourmaline-llama-ec614bs.netlify.app/
2. Local Finder — Hyperlocal business discovery platform. https://localfindernew.netlify.app/
3. Grandeur Hotel — Hotel management system with booking flow. https://medicore-two-navy.vercel.app/

LINKS
- GitHub: https://github.com/SachinMathur63
- LinkedIn: available via the Contact section
- For direct outreach, point visitors to the Contact form on this page.

If asked something you don't know, say so briefly and suggest using the Contact form.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as { messages?: unknown };
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const result = streamText({
          model: gateway("openai/gpt-5.5"),
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages as UIMessage[]),
        });

        return result.toUIMessageStreamResponse({
          originalMessages: messages as UIMessage[],
        });
      },
    },
  },
});
