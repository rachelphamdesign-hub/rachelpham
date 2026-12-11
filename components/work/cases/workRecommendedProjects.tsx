import Link from "next/link";
import Image from "next/image";
import { getRecommendedWorkItems } from "@/components/home/workItems";

export function WorkRecommendedProjects({
  currentSlug,
  variant = "default",
}: {
  currentSlug: string;
  variant?: "default" | "surface";
}) {
  const items = getRecommendedWorkItems(currentSlug, 3);
  if (items.length === 0) return null;

  return (
    <section
      className="px-5 pb-6 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24"
      style={variant === "surface" ? { background: "var(--bg-surface)" } : undefined}
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
              Keep exploring
            </p>
            <h2 className="mt-2 text-[24px] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[28px]">
              More projects
            </h2>
          </div>
          <Link
            href="/"
            className="hidden text-[13px] font-medium text-[var(--text-secondary)] transition-opacity hover:opacity-70 sm:inline"
          >
            View all work
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const imageSrc =
              item.cover ?? (item.mediaType === "image" ? item.media : item.peek);
            const contain = item.fit === "contain" && !item.cover;
            return (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group block focus-visible:outline-none"
              >
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl border transition-[box-shadow,transform] duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-card-deep)] group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent-action)]"
                  style={{
                    background:
                      item.coverBackground ?? (contain ? "#fdfffc" : "var(--bg-surface)"),
                    borderColor: "var(--border-default)",
                  }}
                >
                  {imageSrc ? (
                    contain ? (
                      <div className="absolute inset-x-0 top-[10%] h-[80%]">
                        <Image
                          src={imageSrc}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <Image
                        src={imageSrc}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    )
                  ) : null}
                </div>
                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 text-[18px] font-semibold tracking-[-0.03em] text-[var(--text-primary)] transition-opacity group-hover:opacity-70">
                    {item.title}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
