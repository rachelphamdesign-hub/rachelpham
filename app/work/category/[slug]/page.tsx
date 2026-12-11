import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WorkProjectGrid } from "@/components/home/WorkProjectGrid";
import { getWorkItemsBySlugs } from "@/components/home/workItems";
import { getWorkCategory, workCategories } from "@/lib/workCategories";

export function generateStaticParams() {
  return workCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getWorkCategory(slug);
  if (!category) return { title: "Work – Rachel Pham" };
  return {
    title: `${category.label} – Rachel Pham`,
    description: category.description,
  };
}

export default async function WorkCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getWorkCategory(slug);
  if (!category) notFound();

  const items = getWorkItemsBySlugs(category.projectSlugs);

  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <section className="px-5 pb-24 pt-28 sm:px-8 lg:px-14 lg:pt-20">
          <div className="mx-auto max-w-[1280px]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--text-secondary)] transition-opacity hover:opacity-70"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path
                  d="M8.5 3L4.5 7l4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back to folders
            </Link>

            <header className="mt-8 max-w-[720px]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                Project directory
              </p>
              <h1 className="mt-3 text-[clamp(2rem,1.2rem+2.8vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-[var(--text-primary)]">
                {category.label}
              </h1>
              <p className="mt-4 text-[15px] leading-[1.55] text-[var(--text-muted)] sm:text-[16px]">
                {category.description}
              </p>
            </header>

            <div className="mt-14 lg:mt-16">
              {items.length > 0 ? (
                <WorkProjectGrid items={items} featuredFirst={items.length > 2} />
              ) : (
                <div
                  className="rounded-3xl border px-8 py-16 text-center sm:px-12"
                  style={{
                    background: "var(--bg-surface)",
                    borderColor: "var(--border-default)",
                  }}
                >
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    Projects coming soon
                  </p>
                  <p className="mx-auto mt-3 max-w-md text-[14px] leading-[1.55] text-[var(--text-muted)]">
                    Editorial Design projects will appear here. In the meantime, explore the other folders.
                  </p>
                  <Link
                    href="/"
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-[13px] font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-80"
                  >
                    Back to homepage
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
