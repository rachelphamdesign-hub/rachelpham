"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { ThemeToggle } from "./ThemeToggle";

type NavItem = { label: string; href: string };

const groups: { id: string; label: string; icon: "folder" | "calendar" | "spark"; items: NavItem[] }[] = [
  {
    id: "uiux",
    label: "UI/UX",
    icon: "folder",
    items: [
      { label: "Social Robots", href: "/work/social-robots" },
      { label: "CashPay", href: "/work/cashpay" },
      { label: "TrackGuard", href: "/work/trackguard" },
      { label: "AR 101", href: "/work/applied-research-101" },
    ],
  },
  {
    id: "events",
    label: "Events",
    icon: "calendar",
    items: [
      { label: "Research Infosource Rankings", href: "/work/research-infosource-rankings" },
      { label: "Ideas to Impact", href: "/work/ideas-to-impact" },
      { label: "FHIR North", href: "/work/fhir-north" },
    ],
  },
  {
    id: "brand",
    label: "Brand Identity",
    icon: "spark",
    items: [
      { label: "Waterloo Biofilter", href: "/work/waterloo-biofilter" },
      { label: "Vot Coffee", href: "/work/vot-coffee" },
      { label: "Sweet Sunset", href: "/work/sweet-sunset" },
    ],
  },
  {
    id: "editorial",
    label: "Editorial Design",
    icon: "folder",
    items: [
      { label: "CHH Annual Report", href: "/work/chh-annual-report" },
      { label: "ICON – Film Magazine", href: "/work/icon-film-magazine" },
      { label: "Classic Anime Magazine", href: "/work/classic-anime-magazine" },
    ],
  },
];

const contactLinks = [
  { label: "Email", href: "mailto:rachelphamdesign@gmail.com", icon: "/media/icons/mail.png" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nhiphamdesign/", icon: "/media/icons/linkedin.png" },
  { label: "Behance", href: "https://www.behance.net/rachelpham14", icon: "/media/icons/behance.png" },
  { label: "GitHub", href: "https://github.com/rachelphamdesign-hub", icon: "/media/icons/github.png" },
  { label: "Dribbble", href: "https://dribbble.com/rachelphamdesign", icon: "/media/icons/dribbble.png" },
];

function ArrowOut() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden className="shrink-0 text-[var(--text-secondary)]">
      <path d="M3 10L10 3M10 3H5.2M10 3V7.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GroupIcon({ name }: { name: "folder" | "calendar" | "spark" }) {
  const common = { width: 15, height: 15, viewBox: "0 0 16 16", fill: "none", "aria-hidden": true as const, className: "shrink-0 text-[var(--text-secondary)]" };
  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="2" y="3.2" width="12" height="10.3" rx="1.6" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2 6.4h12M5.2 2v2.4M10.8 2v2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <span
        aria-hidden
        className="inline-block size-[15px] shrink-0 bg-[var(--text-secondary)]"
        style={{
          WebkitMask: "url(/media/icons/pen.png) center / contain no-repeat",
          mask: "url(/media/icons/pen.png) center / contain no-repeat",
        }}
      />
    );
  }
  return (
    <svg {...common}>
      <path d="M2 4.2c0-.9.7-1.6 1.6-1.6h2.3l1.2 1.4H12.4c.9 0 1.6.7 1.6 1.6v6.2c0 .9-.7 1.6-1.6 1.6H3.6c-.9 0-1.6-.7-1.6-1.6V4.2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function LogoMark() {
  return (
    <Link href="/" aria-label="Rachel Pham — home" className="inline-flex">
      <Image
        src="/media/quote-logo.png"
        alt=""
        width={425}
        height={352}
        priority
        className="h-7 w-auto mix-blend-multiply dark:mix-blend-screen dark:invert"
      />
    </Link>
  );
}

function SidebarBody({
  pathname,
  onNavigate,
  showIdentity = true,
}: {
  pathname: string;
  onNavigate?: () => void;
  showIdentity?: boolean;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const row = "flex items-center justify-between rounded-md px-2 py-[clamp(4px,0.7vh,9px)] text-[14px] font-medium text-[var(--text-primary)] transition-opacity hover:opacity-60";

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      {showIdentity && (
        <>
          <div className="shrink-0 px-5 pb-[clamp(10px,1.4vh,18px)] pt-[clamp(14px,2vh,24px)]">
            <LogoMark />
            <p className="mt-3 text-[17px] font-bold leading-none tracking-[-0.03em] text-[var(--text-primary)]">Rachel Pham</p>
            <p className="mt-1.5 text-[12.5px] leading-none text-[var(--text-secondary)]">Web &amp; Graphic Designer</p>
          </div>
          <div className="h-px shrink-0" style={{ background: "var(--border-default)" }} />
        </>
      )}

      <nav className="shrink-0 px-3 pt-[clamp(6px,0.8vh,12px)]" aria-label="Main navigation">
        <Link href="/" onClick={onNavigate} className={row}>
          Works
          <ArrowOut />
        </Link>

        <div className="mt-0.5">
          {groups.map((group) => {
            const expanded = open[group.id];
            return (
              <div key={group.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen((current) => ({ ...current, [group.id]: !current[group.id] }))}
                  className="flex w-full items-center gap-1.5 rounded-md px-2 py-[clamp(3px,0.45vh,6px)] text-left text-[13px] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 10 10"
                    fill="none"
                    aria-hidden
                    className={clsx("shrink-0 transition-transform duration-200", expanded && "rotate-90")}
                  >
                    <path d="M3.2 1.6 6.8 5 3.2 8.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <GroupIcon name={group.icon} />
                  <span>{group.label}</span>
                </button>
                {expanded && (
                  <div className="ml-4 flex flex-col">
                    {group.items.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={onNavigate}
                          aria-current={active ? "page" : undefined}
                          className={clsx(
                            "whitespace-nowrap rounded-md px-2 py-[clamp(2px,0.4vh,6px)] text-[13px] leading-tight tracking-[-0.02em] text-[var(--text-primary)] transition-opacity hover:opacity-60",
                            active ? "font-semibold" : "font-medium",
                          )}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      <div className="mx-0 mt-[clamp(6px,1vh,12px)] h-px shrink-0" style={{ background: "var(--border-default)" }} />

      <div className="shrink-0 px-3">
        <Link href="/play" onClick={onNavigate} aria-current={pathname === "/play" ? "page" : undefined} className={row}>
          Playground
          <ArrowOut />
        </Link>
      </div>

      <div className="h-px shrink-0" style={{ background: "var(--border-default)" }} />

      <div className="shrink-0 px-3">
        <Link href="/about" onClick={onNavigate} aria-current={pathname === "/about" ? "page" : undefined} className={row}>
          About
          <ArrowOut />
        </Link>
      </div>

      {/* Flexible gap keeps Contact at the bottom without a scrollbar. */}
      <div className="min-h-2 flex-1" />

      <div className="h-px shrink-0" style={{ background: "var(--border-default)" }} />

      <div className="shrink-0 px-3 pb-[clamp(10px,1.6vh,18px)] pt-[clamp(8px,1.1vh,14px)]">
        <p className="px-2 text-[13px] text-[var(--text-secondary)]">Contact</p>
        <ul className="mt-0.5">
          {contactLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2.5 rounded-md px-2 py-[clamp(3px,0.5vh,7px)] text-[13.5px] font-medium text-[var(--text-primary)] transition-opacity hover:opacity-60"
              >
                <img
                  src={item.icon}
                  alt=""
                  width={18}
                  height={18}
                  className="size-[18px] shrink-0 object-contain dark:invert"
                />
                <span className="flex-1">{item.label}</span>
                <ArrowOut />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <aside
        className="fixed inset-y-0 left-0 z-50 hidden w-[276px] overflow-hidden border-r lg:block"
        style={{ background: "var(--bg-page)", borderColor: "var(--border-default)" }}
      >
        <SidebarBody pathname={pathname} />
      </aside>

      <div
        className="fixed right-5 top-5 z-50 hidden size-10 items-center justify-center rounded-full border shadow-[var(--shadow-sm)] backdrop-blur lg:flex"
        style={{ background: "var(--nav-bg)", borderColor: "var(--border-subtle)" }}
      >
        <ThemeToggle />
      </div>

      <header
        className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur lg:hidden"
        style={{ background: "var(--nav-bg)", borderColor: "var(--border-default)" }}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <LogoMark />
          <div className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center">
              <ThemeToggle />
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex size-10 flex-col items-center justify-center gap-[5px] rounded-full"
            >
              <span className={clsx("h-[1.5px] w-5 bg-[var(--text-primary)] transition-transform duration-300", menuOpen && "translate-y-[3.25px] rotate-45")} />
              <span className={clsx("h-[1.5px] w-5 bg-[var(--text-primary)] transition-transform duration-300", menuOpen && "-translate-y-[3.25px] -rotate-45")} />
            </button>
          </div>
        </div>
        <div
          id="mobile-nav"
          className={clsx("overflow-hidden transition-[max-height] duration-300", menuOpen ? "max-h-[80vh]" : "max-h-0")}
        >
          <div className="h-[70vh] overflow-y-auto border-t" style={{ borderColor: "var(--border-default)", background: "var(--bg-page)" }}>
            <SidebarBody pathname={pathname} showIdentity={false} onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      </header>
    </>
  );
}
