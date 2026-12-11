/** FHIR North virtual session / join conference UI mockup */
const SESSION_SRC = "/media/image/fhir/virtual-session-join.png";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

export function FhirNorthVirtualSessionSection() {
  return (
    <section className={`${fullBleed} overflow-x-clip bg-[#0a0f1a]`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="FHIR North 2025 virtual conference session mockup with join interface and speaker panels"
        src={SESSION_SRC}
        width={1920}
        height={1100}
        decoding="async"
        className="pointer-events-none block h-auto w-full max-w-none select-none"
        draggable={false}
      />
    </section>
  );
}
