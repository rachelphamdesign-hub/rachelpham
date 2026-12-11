import type { ProjectMeta } from "@/lib/projects";
import DefaultDataCaseStudy from "@/components/work/cases/defaultDataCaseStudy";
import SocialRobotsCaseStudy from "@/components/work/cases/socialRobotsCaseStudy";
import CashpayCaseStudy from "@/components/work/cases/cashpayCaseStudy";
import AppliedResearch101CaseStudy from "@/components/work/cases/appliedResearch101CaseStudy";
import TrackguardCaseStudy from "@/components/work/cases/trackguardCaseStudy";
import SweetSunsetCaseStudy from "@/components/work/cases/sweetSunsetCaseStudy";
import IdeasToImpactCaseStudy from "@/components/work/cases/ideasToImpactCaseStudy";
import FhirNorthCaseStudy from "@/components/work/cases/fhirNorthCaseStudy";
import ResearchInfosourceCaseStudy from "@/components/work/cases/researchInfosourceCaseStudy";
import Learning2GetherCaseStudy from "@/components/work/cases/learning2GetherCaseStudy";
import VotCoffeeCaseStudy from "@/components/work/cases/votCoffeeCaseStudy";
import WaterlooBiofilterCaseStudy from "@/components/work/cases/waterlooBiofilterCaseStudy";
import ChhAnnualReportCaseStudy from "@/components/work/cases/chhAnnualReportCaseStudy";
import ClassicAnimeMagazineCaseStudy from "@/components/work/cases/classicAnimeMagazineCaseStudy";
import IconFilmMagazineCaseStudy from "@/components/work/cases/iconFilmMagazineCaseStudy";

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
