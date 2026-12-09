import type { NextPage, GetStaticPaths, GetStaticProps } from "next";
import { cn, resolveImageSrc } from "@/lib/utils";
import SocialMeta from "@/components/SocialMeta";
import ProjectDetails from "@/components/Project/components/ProjectDetails";
import {
  getAllProjects,
  getClientBySlug,
  getClientSlugs,
} from "@/features/portfolio/lib/projects";
import { clientPath } from "@/features/portfolio/lib/client-path";
import Inner from "@/components/layout/Inner";
import PageTitle from "@/components/PageTitle";
import type { ProjectData } from "@/types/data";

interface ClientPageProps {
  client: ProjectData;
  // All projects, used by the "Similar projects" rail.
  projects: ProjectData[];
}

// A client's own page (/clients/<slug>). Same details layout as the project
// page; the project page (/portfolio/<slug>) keeps working alongside it.
const ClientPage: NextPage<ClientPageProps> = ({ client, projects }) => {
  const poster = resolveImageSrc(client.project_image || "", "/images");

  return (
    <Inner backgroundColor="#934E00" className="">
      <SocialMeta
        title={client.title}
        description={`${client.title}, a client of Trey Rader.`}
        image={poster || undefined}
        imageAlt={`${client.title} poster`}
        card="summary_large_image"
        type="article"
        path={clientPath(client.title)}
      />
      <PageTitle
        once
        title={client.title}
        backgroundColor="transparent"
        className={cn(
          "absolute",
          "mt-12",
          "z-50",
          "inset-x-0",
          "sm:mt-10",
          "md:mt-5",
          "px-3",
          "pt-20",
        )}
        containerClass={cn("h-48 z-50")}
      />
      <ProjectDetails data={[client]} allProjects={projects} />
    </Inner>
  );
};

export default ClientPage;

interface ClientPageParams {
  client: string;
  [key: string]: string;
}

export const getStaticPaths: GetStaticPaths<ClientPageParams> = async () => {
  const slugs = await getClientSlugs();
  return {
    paths: slugs.map((client) => ({ params: { client } })),
    // Clients flagged later in the admin render on first request, then cache.
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<
  ClientPageProps,
  ClientPageParams
> = async ({ params }) => {
  const slug = params?.client;
  const [client, projects] = await Promise.all([
    slug ? getClientBySlug(slug) : Promise.resolve(null),
    getAllProjects(),
  ]);

  if (!client) return { notFound: true, revalidate: 60 };

  return { props: { client, projects }, revalidate: 60 };
};
