import Image from "next/image";
import { cashpayBlockGap, cashpayBlockGapL, cashpayCardPad } from "@/lib/cashpaySpacing";
import { cashpayIcon } from "@/lib/cashpayIcons";

/** 165:4404 — Information Architecture diagram */
const imgIaDiagram = "/media/image/cashpay%20image/Screenshot%202024-06-20%20173954%201.png";

function TableHeaderCell({ children, align = "left" }: { children: React.ReactNode; align?: "left" | "center" }) {
  return (
    <div
      className={`min-w-0 flex-1 border-b px-3 py-4 sm:px-4 sm:py-5 lg:px-6 lg:py-6 ${
        align === "center" ? "text-center" : "text-left"
      }`}
      style={{
        borderColor: "var(--border-default)",
        background: "var(--table-header-bg)",
      }}
    >
      <div className="text-[9px] font-normal uppercase leading-none tracking-[1px] text-[var(--text-secondary)] sm:text-[10px]">
        {children}
      </div>
    </div>
  );
}

function DimCell({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div
      className="min-w-0 flex-1 border-t px-3 py-4 sm:px-4 sm:py-5 lg:px-6 lg:py-6"
      style={{ borderColor: "var(--border-default)" }}
    >
      <p className="text-[12px] font-normal leading-normal text-[var(--text-primary)] sm:text-[13px]">{title}</p>
      <p className="mt-1 text-[10px] font-normal leading-normal text-[var(--text-secondary)] sm:text-[11px]">{subtitle}</p>
    </div>
  );
}

function TextCell({ lines }: { lines: [string, string] | string }) {
  const arr = typeof lines === "string" ? [lines] : lines;
  return (
    <div
      className="flex min-w-0 flex-1 flex-col items-center justify-center border-t px-3 py-4 text-center sm:px-4 sm:py-5 lg:px-6 lg:py-6"
      style={{ borderColor: "var(--border-default)" }}
    >
      {arr.map((line, i) => (
        <p key={i} className="text-[11px] leading-[15px] text-[var(--text-body-muted)] sm:text-[12px] sm:leading-[16.5px]">
          {line}
        </p>
      ))}
    </div>
  );
}

function IconCell({ src, w, h, label }: { src: string; w: number; h: number; label: string }) {
  return (
    <div
      className="flex min-w-0 flex-1 flex-col items-center justify-center gap-[3px] border-t px-3 py-4 sm:px-4 sm:py-5 lg:px-6 lg:py-6"
      style={{ borderColor: "var(--border-default)" }}
    >
      <div className="relative shrink-0" style={{ width: w, height: h }}>
        <Image src={src} alt="" fill sizes="32px" className="object-contain"/>
      </div>
      <p className="text-center text-[10px] leading-[16px] text-[var(--text-secondary)] sm:text-[11px] sm:leading-[17.6px]">{label}</p>
    </div>
  );
}

function ItalicCell({ text }: { text: string }) {
  return (
    <div
      className="flex min-w-0 flex-1 items-center justify-center border-t px-3 py-5 text-center sm:px-4 sm:py-6 lg:px-6 lg:py-8"
      style={{ borderColor: "var(--border-default)" }}
    >
      <p className="text-[11px] italic leading-normal text-[var(--text-body-muted)] sm:text-[12px]">{text}</p>
    </div>
  );
}

export function CashpayPostPersonasFigmaBlocks() {
  return (
    <div
      className={`mt-10 flex w-full flex-col border-t pt-10 lg:mt-12 lg:pt-12 ${cashpayBlockGapL}`}
      style={{ borderColor: "var(--border-subtle)" }}
    >
      {/* 165:3428 */}
      <div className={`flex flex-col ${cashpayBlockGapL}`}>
        <h2 className="text-[36px] font-semibold tracking-[-0.9px] leading-[40px] text-[var(--text-primary)]">
          Competitive Analysis
        </h2>
        <p className="max-w-[961px] text-[20px] font-normal leading-[32.5px] text-[var(--text-secondary)]">
          I explored various financial apps to analyze their approaches and learn from their pros and cons in how they
          present their products.
        </p>

        <div
          className="overflow-hidden rounded-[40px] border px-1 pt-4 sm:px-2 sm:pt-6 lg:px-4"
          style={{
            borderColor: "var(--border-default)",
            background: "var(--bg-surface)",
            boxShadow: "var(--shadow-card-soft)",
          }}
        >
          <div className="w-full">
            <div className="flex w-full">
              <TableHeaderCell>Dimension</TableHeaderCell>
              <TableHeaderCell align="center">YNAB</TableHeaderCell>
              <TableHeaderCell align="center">Goodbudget</TableHeaderCell>
              <TableHeaderCell align="center">PocketGuard</TableHeaderCell>
              <TableHeaderCell align="center">Money Manager</TableHeaderCell>
            </div>

            <div className="flex w-full">
              <DimCell title="Core Value Prop" subtitle="Strategic intent" />
              <TextCell lines={["Zero-based intentional", "budgeting."]} />
              <TextCell lines={["Envelope-based digital", "tracking."]} />
              <TextCell lines={["Automated “In My", "Pocket” calculation."]} />
              <TextCell lines={["Basic expense", "categorization."]} />
            </div>

            <div className="flex w-full">
              <DimCell title="Onboarding" subtitle="User friction" />
              <IconCell src={cashpayIcon.competitiveSteepCurve} w={17} h={15} label="Steep curve" />
              <IconCell src={cashpayIcon.competitiveModerate} w={16} h={16} label="Moderate" />
              <IconCell src={cashpayIcon.competitiveFluid} w={17} h={16} label="Fluid" />
              <IconCell src={cashpayIcon.competitiveInstant} w={16} h={16} label="Instant" />
            </div>

            <div className="flex w-full">
              <DimCell title="Automation" subtitle="Connectivity" />
              <IconCell src={cashpayIcon.competitiveFullSync} w={13} h={13} label="Full Sync" />
              <IconCell src={cashpayIcon.competitiveManualFocus} w={14} h={14} label="Manual Focus" />
              <IconCell src={cashpayIcon.competitiveAggressive} w={17} h={17} label="Aggressive" />
              <IconCell src={cashpayIcon.competitiveNone} w={11} h={11} label="None" />
            </div>

            <div className="flex w-full">
              <DimCell title="Positioning" subtitle="Audience segment" />
              <ItalicCell text="“Pro-active Planner”" />
              <ItalicCell text="“Traditionalist”" />
              <ItalicCell text="“Visual Executive”" />
              <ItalicCell text="“Utility User”" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          <article
            className={`relative flex flex-col gap-8 rounded-[40px] border ${cashpayCardPad}`}
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border-default)",
              boxShadow: "var(--shadow-card-soft)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[20px] font-bold leading-7 text-[var(--text-primary)]">The Technical Gap</h3>
              <span
                className="shrink-0 rounded-full px-2 py-1 text-[9px] font-normal uppercase leading-[13.5px] tracking-[0.9px]"
                style={{ background: "var(--tag-risk-bg)", color: "var(--tag-risk-text)" }}
              >
                Utilitarian
              </span>
            </div>
            <p className="text-[14px] leading-[22.75px] text-[var(--text-secondary)]">
              Most financial apps either feel too basic or overly complex. Users often have to jump between accounts,
              manually input transactions, and make sense of cluttered data on their own turning something that should
              feel simple into a frustrating experience.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="relative size-[10px] shrink-0">
                  <Image src={cashpayIcon.gapTechnical} alt="" width={10} height={10} className="object-contain"/>
                </div>
                <p className="text-[12px] leading-4 text-[var(--text-body-soft)]">Scattered account management</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative size-[10px] shrink-0">
                  <Image src={cashpayIcon.gapTechnical} alt="" width={10} height={10} className="object-contain"/>
                </div>
                <p className="text-[12px] leading-4 text-[var(--text-body-soft)]">Time-consuming manual tracking</p>
              </div>
            </div>
          </article>

          <article
            className="relative flex flex-col gap-8 rounded-[40px] px-11 pb-12 pt-11 sm:px-12 sm:pb-14 sm:pt-12"
            style={{
              background: "var(--cashpay-advantage-bg)",
              boxShadow: "var(--shadow-card-deep)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[20px] font-bold leading-7 text-[var(--cashpay-advantage-heading)]">
                The CashPay Advantage
              </h3>
              <span
                className="shrink-0 rounded-full px-2 py-1 text-[9px] font-normal uppercase leading-[13.5px] tracking-[0.9px]"
                style={{
                  background: "var(--cashpay-badge-solid)",
                  color: "var(--cashpay-on-accent-badge)",
                }}
              >
                Lifestyle
              </span>
            </div>
            <p className="text-[14px] leading-[22.75px] text-[var(--text-primary)]">
              CashPay is designed to feel effortless and intuitive, fitting naturally into everyday life. It brings
              everything into one clear view, automates the busy work, and helps users stay on top of their finances
              without feeling overwhelmed.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="relative size-[14px] shrink-0">
                  <Image src={cashpayIcon.gapAdvantage} alt="" width={14} height={14} className="object-contain"/>
                </div>
                <p className="text-[12px] leading-4 text-[var(--text-primary)]">All-in-one financial overview</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative size-[14px] shrink-0">
                  <Image src={cashpayIcon.gapAdvantage} alt="" width={14} height={14} className="object-contain"/>
                </div>
                <p className="text-[12px] leading-4 text-[var(--text-primary)]">Smart, automated tracking</p>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* 165:4402 + 165:4404 */}
      <div className={`flex flex-col ${cashpayBlockGap}`}>
        <h2 className="text-[36px] font-semibold tracking-[-0.9px] leading-[40px] text-[var(--text-primary)]">
          Information Architecture
        </h2>
        <div className="overflow-hidden rounded-[40px] sm:rounded-[56px] lg:rounded-[73px]">
          <Image
            src={imgIaDiagram}
            alt="CashPay information architecture diagram"
            width={1200}
            height={800}
            className="h-auto w-full object-contain object-center"
          />
        </div>
      </div>
    </div>
  );
}
