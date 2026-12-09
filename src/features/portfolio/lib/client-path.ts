import { slugify } from "@/lib/utils";

// Browser-safe (no Prisma): the public page for a client, e.g.
// "Lemon Kelly" -> "/clients/lemon-kelly".
export const clientPath = (title: string) => `/clients/${slugify(title)}`;
