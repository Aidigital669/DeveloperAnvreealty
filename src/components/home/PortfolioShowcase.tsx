"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS_PORTFOLIO, ProjectItem } from "@/lib/data";
import { MapPin, Maximize2, X, ArrowUpRight, Info } from "lucide-react";

const CATEGORIES = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
  "Plotting",
  "Redevelopment",
  "Healthcare",
] as const;

export function PortfolioShowcase({
  projects = PROJECTS_PORTFOLIO,
}: {
  projects?: ProjectItem[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-[#D8D2C6] pb-6">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors border ${
                isActive
                  ? "bg-[#1E4D42] text-[#F8F5EF] border-[#1E4D42]"
                  : "bg-transparent text-[#292D2B] border-[#D8D2C6] hover:border-[#1E4D42]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="border border-[#D8D2C6] bg-white/60 p-10 text-center">
          <p className="font-editorial text-2xl text-[#1E4D42] mb-2">
            Active Mandates in {activeCategory}
          </p>
          <p className="text-sm text-[#5C6460] max-w-xl mx-auto mb-6">
            Opportunities in the {activeCategory} vertical are currently
            evaluated on a mandate and built-to-suit basis. Connect with our
            development desk for current pipeline availability.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E4D42] text-[#F8F5EF] text-xs uppercase tracking-[0.14em]"
          >
            Enquire About {activeCategory}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group border border-[#D8D2C6] bg-white flex flex-col justify-between transition-colors hover:border-[#1E4D42]"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-[#1E4D42]">
                  <Image
                    src={project.imageUrl}
                    alt={`${project.name} - ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#1E4D42]/90 text-[#F8F5EF] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em]">
                    {project.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#F8F5EF]/95 text-[#1E4D42] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]">
                    {project.status}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-editorial text-2xl text-[#1E4D42] leading-snug">
                    {project.name}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#5C6460]">
                    <MapPin className="w-3.5 h-3.5 text-[#B9974F] shrink-0" />
                    <span>{project.location}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#D8D2C6]/70 flex items-center justify-between text-xs">
                    <span className="uppercase tracking-[0.12em] text-[#5C6460]">
                      Scale
                    </span>
                    <span className="font-semibold text-[#1E4D42] tabular-nums-clean">
                      {project.scale}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-[#5C6460] leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                  {project.requiresConfirmation && (
                    <p className="mt-3 inline-flex items-center gap-1 text-[11px] text-[#B9974F]">
                      <Info className="w-3.5 h-3.5 shrink-0" />
                      Status subject to confirmation
                    </p>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-2.5 border border-[#1E4D42]/30 text-xs uppercase tracking-[0.14em] text-[#1E4D42] hover:bg-[#1E4D42] hover:text-[#F8F5EF] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Project Dossier</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Expandable Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#1E4D42]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
        >
          <div className="bg-[#F8F5EF] border border-[#D8D2C6] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative h-64 sm:h-80 bg-[#1E4D42]">
              <Image
                src={selectedProject.imageUrl}
                alt={selectedProject.name}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-10 h-10 bg-[#1E4D42]/90 text-white flex items-center justify-center hover:bg-[#B9974F] hover:text-[#1E4D42] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8D2C6] pb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#B9974F]">
                    {selectedProject.category} â€¢ {selectedProject.location}
                  </p>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#1E4D42] mt-1">
                    {selectedProject.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-[#1E4D42] text-[#F8F5EF] text-xs uppercase tracking-[0.14em]">
                    {selectedProject.status}
                  </span>
                  <p className="text-xs text-[#5C6460] mt-1.5 tabular-nums-clean">
                    Scale: {selectedProject.scale}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#292D2B] leading-relaxed">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#5C6460] mb-3">
                  Key Parameters
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#292D2B] flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B9974F] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProject.requiresConfirmation && (
                <div className="p-4 border border-[#B9974F]/50 bg-white text-xs text-[#5C6460]">
                  Note: Current development status and final configuration for
                  this mandate are subject to formal confirmation.
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E4D42] text-[#F8F5EF] text-xs uppercase tracking-[0.14em] hover:bg-[#163B32]"
                >
                  Request Project Information
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 border border-[#D8D2C6] text-xs uppercase tracking-[0.14em] text-[#292D2B] hover:border-[#1E4D42]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
