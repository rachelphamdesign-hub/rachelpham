import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WorkCaseStudyBody } from "@/components/work/cases/workCaseStudyBody";
import { WorkProjectBackButton } from "@/components/work/cases/workProjectBackButton";
import { getProject, projects } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} – Rachel Pham`,
    description: project.subtitle,
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const hideFooterTopBorder =
    slug === "ideas-to-impact" ||
    slug === "fhir-north" ||
    slug === "research-infosource-rankings" ||
    slug === "learning-2gether" ||
    slug === "vot-coffee" ||
    slug === "waterloo-biofilter" ||
    slug === "sweet-sunset" ||
    slug === "chh-annual-report" ||
    slug === "classic-anime-magazine" ||
    slug === "icon-film-magazine";

  return (
    <>
      <Header />
      <main className="relative overflow-x-clip pt-0" style={{ background: "var(--bg-page)" }}>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30">
          <div className="pointer-events-auto px-5 pt-[5.25rem] sm:px-8 lg:px-6 lg:pt-5">
            <WorkProjectBackButton />
          </div>
        </div>
        <WorkCaseStudyBody slug={slug} project={project} />
      </main>
      <Footer hideTopBorder={hideFooterTopBorder} />
    </>
  );
}
