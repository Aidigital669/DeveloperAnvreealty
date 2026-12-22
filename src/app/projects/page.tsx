import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PortfolioShowcase } from "@/components/home/PortfolioShowcase";
import { PROJECTS_PORTFOLIO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Project Portfolio",
  description:
    "Explore ANV REEALTY's residential, commercial, industrial, plotting, and redevelopment portfolio across Pune.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected Portfolio"
        title="Developments & Active Mandates Across Pune"
        subtitle="Filter our residential, commercial, industrial, plotting, and redevelopment portfolio. Select any project to view its dossier."
        imageUrl="/images/project-residential.jpg"
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <PortfolioShowcase projects={PROJECTS_PORTFOLIO} />
        </div>
      </section>
    </>
  );
}
