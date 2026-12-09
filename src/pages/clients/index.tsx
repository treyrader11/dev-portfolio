import type { NextPage, GetStaticProps } from "next";
import Inner from "@/components/layout/Inner";
import PageTitle from "@/components/PageTitle";
import SocialMeta from "@/components/SocialMeta";
import PortfolioItem from "@/components/Portfolio/components/PortfolioItem";
import { getClientProjects } from "@/features/portfolio/lib/projects";
import { clientPath } from "@/features/portfolio/lib/client-path";
import { cn } from "@/lib/utils";
import type { ProjectData } from "@/types/data";

interface ClientsPageProps {
  clients: ProjectData[];
}

// Every client (projects flagged as clients in the admin), in their admin
// order, each linking to its /clients/<slug> page.
const ClientsPage: NextPage<ClientsPageProps> = ({ clients }) => {
  return (
    <Inner backgroundColor="#934E00">
      <SocialMeta
        title="Clients"
        description="Studios and companies Trey Rader has designed and built for."
        path="/clients"
      />
      <PageTitle
        once
        title="Clients."
        className={cn("absolute", "mt-12", "sm:mt-10", "md:mt-5")}
        containerClass={cn("py-[90px]", "sm:py-[100px]", "z-50")}
      />
      <section className={cn("relative", "bg-white", "pb-32", "pt-10")}>
        {clients.length === 0 ? (
          <p className="py-24 text-center text-gray-400">No clients yet.</p>
        ) : (
          <ul className={cn("flex", "flex-col", "w-full")}>
            {clients.map((client, i) => (
              <PortfolioItem
                key={client.title}
                index={i}
                title={client.title}
                category={client.category}
                image={client.image}
                tags={client.tags}
                href={clientPath(client.title)}
              />
            ))}
          </ul>
        )}
      </section>
    </Inner>
  );
};

export default ClientsPage;

export const getStaticProps: GetStaticProps<ClientsPageProps> = async () => {
  const clients = await getClientProjects();
  return { props: { clients }, revalidate: 60 };
};
