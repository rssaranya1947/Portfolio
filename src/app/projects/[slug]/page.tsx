import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FEATURED_PROJECTS, SARANYA_PROFILE } from "@/data/portfolio";
import { CaseStudyView } from "@/components/sections/CaseStudyView";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | ${SARANYA_PROFILE.fullName}`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = FEATURED_PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = FEATURED_PROJECTS[idx];
  const nextProject = FEATURED_PROJECTS[(idx + 1) % FEATURED_PROJECTS.length];
  const prevProject =
    FEATURED_PROJECTS[(idx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length];

  return (
    <CaseStudyView
      project={project}
      nextProject={nextProject}
      prevProject={prevProject}
    />
  );
}
