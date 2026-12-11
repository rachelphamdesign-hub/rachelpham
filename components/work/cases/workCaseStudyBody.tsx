import dynamic from "next/dynamic";
import type { ProjectMeta } from "@/lib/projects";

const DefaultDataCaseStudy = dynamic(() => import("@/components/work/cases/defaultDataCaseStudy"));
const SocialRobotsCaseStudy = dynamic(() => import("@/components/work/cases/socialRobotsCaseStudy"));
const CashpayCaseStudy = dynamic(() => import("@/components/work/cases/cashpayCaseStudy"));
const AppliedResearch101CaseStudy = dynamic(
  () => import("@/components/work/cases/appliedResearch101CaseStudy"),
);
const TrackguardCaseStudy = dynamic(() => import("@/components/work/cases/trackguardCaseStudy"));
const SweetSunsetCaseStudy = dynamic(() => import("@/components/work/cases/sweetSunsetCaseStudy"));
const IdeasToImpactCaseStudy = dynamic(() => import("@/components/work/cases/ideasToImpactCaseStudy"));
const FhirNorthCaseStudy = dynamic(() => import("@/components/work/cases/fhirNorthCaseStudy"));
const ResearchInfosourceCaseStudy = dynamic(
  () => import("@/components/work/cases/researchInfosourceCaseStudy"),
);
const Learning2GetherCaseStudy = dynamic(() => import("@/components/work/cases/learning2GetherCaseStudy"));
const VotCoffeeCaseStudy = dynamic(() => import("@/components/work/cases/votCoffeeCaseStudy"));
const WaterlooBiofilterCaseStudy = dynamic(
  () => import("@/components/work/cases/waterlooBiofilterCaseStudy"),
);
const ChhAnnualReportCaseStudy = dynamic(
  () => import("@/components/work/cases/chhAnnualReportCaseStudy"),
);
const ClassicAnimeMagazineCaseStudy = dynamic(
  () => import("@/components/work/cases/classicAnimeMagazineCaseStudy"),
);
const IconFilmMagazineCaseStudy = dynamic(
  () => import("@/components/work/cases/iconFilmMagazineCaseStudy"),
);

export function WorkCaseStudyBody({ slug, project }: { slug: string; project: ProjectMeta }) {
  switch (slug) {
    case "social-robots":
      return <SocialRobotsCaseStudy project={project} />;
    case "cashpay":
      return <CashpayCaseStudy project={project} />;
    case "applied-research-101":
      return <AppliedResearch101CaseStudy project={project} />;
    case "trackguard":
      return <TrackguardCaseStudy project={project} />;
    case "sweet-sunset":
      return <SweetSunsetCaseStudy project={project} />;
    case "ideas-to-impact":
      return <IdeasToImpactCaseStudy project={project} />;
    case "fhir-north":
      return <FhirNorthCaseStudy project={project} />;
    case "research-infosource-rankings":
      return <ResearchInfosourceCaseStudy project={project} />;
    case "learning-2gether":
      return <Learning2GetherCaseStudy project={project} />;
    case "vot-coffee":
      return <VotCoffeeCaseStudy project={project} />;
    case "waterloo-biofilter":
      return <WaterlooBiofilterCaseStudy project={project} />;
    case "chh-annual-report":
      return <ChhAnnualReportCaseStudy project={project} />;
    case "classic-anime-magazine":
      return <ClassicAnimeMagazineCaseStudy project={project} />;
    case "icon-film-magazine":
      return <IconFilmMagazineCaseStudy project={project} />;
    default:
      return <DefaultDataCaseStudy project={project} />;
  }
}
