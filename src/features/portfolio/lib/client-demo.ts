import { slugify } from "@/lib/utils";

export interface ClientDemo {
  video: string;
  poster: string;
}

// Clients with a screen-recorded demo in public/videos/project-demos, stored as
// <slug>.mp4 (muted, web-compressed) plus <slug>.jpg (its first frame).
const CLIENT_DEMO_SLUGS = new Set([
  "kakesco",
  "roux-ui",
  "mardimix",
  "vouzot",
  "hydroterra-technologies",
]);

/** The client's demo video, or null when it has none. */
export function getClientDemo(title: string): ClientDemo | null {
  const slug = slugify(title);
  if (!CLIENT_DEMO_SLUGS.has(slug)) return null;
  const base = `/videos/project-demos/${slug}`;
  return { video: `${base}.mp4`, poster: `${base}.jpg` };
}
