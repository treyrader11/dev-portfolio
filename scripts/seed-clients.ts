// One-off, re-runnable: adds the Kakesco and Lemon Kelly projects if missing,
// then sets the client order (home "Clients" section + /clients) and the
// home Sliding Images order. Run with:
//   bun --env-file=.env.local scripts/seed-clients.ts
// Only creates and updates rows; never deletes.
import { PrismaClient, type Prisma } from "@prisma/client";

const prisma = new PrismaClient();

// The Next.js badge the other Next.js projects use.
const NEXT_TECH_IMAGE = "/_next/static/media/next.3257cedd.png";

const NEW_CLIENTS: Prisma.ProjectCreateInput[] = [
  {
    title: "Kakesco",
    description:
      "Kakesco Films is a New Orleans film studio. Its site pairs a cinematic public face (productions archive, cast pages, casting calls with online applications) with a private studio dashboard where the team runs the business: productions and cast, casting calls and applicants, bookings, a Cloudinary media library and an R2 media locker for production files, staff chat over Ably, newsletters, and a superadmin CMS that edits every page's copy and builds new pages from blocks with live preview. Public pages are statically generated and rebuilt on demand when content changes.",
    color: "#bfb8a5",
    isPriority: true,
    videoKey: "",
    stack: "Next.js 16",
    techImage: NEXT_TECH_IMAGE,
    tags: ["next", "typescript", "tailwind", "drizzle", "postgresql", "react", "framer-motion", "cms"],
    category: "Next.js",
    technologyFeature: [
      "Next.js (Pages Router, ISR)",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "Drizzle ORM",
      "PostgreSQL (Neon)",
      "NextAuth",
      "Cloudinary",
      "Cloudflare R2",
      "Ably",
      "Resend",
    ],
    youtubeLink: "",
    githubLink: "",
    projectImage: "/shots/kakesco-films.png",
    projectVideo: "",
    image: { src: "/shots/kakesco-films.png", shots: [] },
    websiteUrl: "https://kakesco.com",
  },
  {
    title: "Lemon Kelly",
    description:
      "Lemon Kelly is a New Orleans indie film production company. Its site is two things in one codebase: a cinematic public marketing site (productions catalog, cast and crew pages, shows, music, and contact and booking flows, with a film-grain, animation-heavy look) and a bespoke content-management dashboard where the team manages productions and their cast and crew, uploads cover art and hour-long streaming videos, reviews booking enquiries, and manages users, roles and site settings. No third-party CMS: everything is custom and typed end to end.",
    color: "#0c0a09",
    isPriority: false,
    videoKey: "",
    stack: "Next.js 16",
    techImage: NEXT_TECH_IMAGE,
    tags: ["next", "typescript", "tailwind", "drizzle", "postgresql", "react", "cms", "video"],
    category: "Next.js",
    technologyFeature: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS v4",
      "Drizzle ORM",
      "PostgreSQL",
      "Video streaming",
    ],
    youtubeLink: "",
    githubLink: "",
    projectImage: "/shots/lemon-kelly.png",
    projectVideo: "",
    image: { src: "/shots/lemon-kelly.png", shots: [] },
    websiteUrl: "https://www.lemonkelly.com",
  },
];

// Client order, which is also the Sliding Images order.
const ORDER = [
  "Kakesco",
  "Evolve Media AI",
  "Lemon Kelly",
  "Roux UI",
  "Mardimix",
  "Vouzot",
  "HydroTerra Technologies",
];

async function main() {
  for (const data of NEW_CLIENTS) {
    const existing = await prisma.project.findFirst({ where: { title: data.title } });
    if (existing) {
      console.log(`exists: ${data.title}`);
    } else {
      await prisma.project.create({ data });
      console.log(`created: ${data.title}`);
    }
  }

  for (const [i, title] of ORDER.entries()) {
    const { count } = await prisma.project.updateMany({
      where: { title },
      data: { isRecent: true, sortOrder: i, isSlider: true, sliderOrder: i },
    });
    console.log(`${count ? "ordered" : "MISSING"}: ${i} ${title}`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
