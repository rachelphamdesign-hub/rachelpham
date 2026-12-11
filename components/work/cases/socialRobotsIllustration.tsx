import Image from "next/image";

export function SocialRobotsIllustration() {
  return (
    <section aria-label="TEMI illustration" className="bg-white">
      <Image
        src="/media/social-robots/illustration.png"
        alt="TEMI illustration: three small robots in front, and side, front, and back views below"
        width={1700}
        height={1800}
        sizes="100vw"
        className="h-auto w-full"
      />
    </section>
  );
}
