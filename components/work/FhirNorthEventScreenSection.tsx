/** FHIR North event theater screen mockup */
const EVENT_SCREEN_SRC = "/media/image/fhir/event-screen-theater.jpg";

/** Full-bleed across the main content column (not under the fixed sidebar). */
const fullBleed =
  "relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 lg:w-[calc(100vw-276px)] lg:max-w-[calc(100vw-276px)]";

export function FhirNorthEventScreenSection() {
  return (
    <section className={`${fullBleed} overflow-x-clip bg-black`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="FHIR North event theater screen mockup — robot and human hands reaching across a conference stage display"
        src={EVENT_SCREEN_SRC}
        width={2400}
        height={1600}
        decoding="async"
        className="pointer-events-none block h-auto w-full max-w-none select-none"
        draggable={false}
      />
    </section>
  );
}
