import Image from "next/image";

export function SocialRobotsTour() {
  return (
    <section aria-label="Tour Bot">
      <div className="bg-[#00030a] text-white">
        <div className="mx-auto grid w-full max-w-[1080px] items-center gap-8 px-8 py-16 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-x-16 lg:px-16 lg:py-24">
          <div>
            <p className="text-[16px] font-medium text-white sm:text-[18px]">Product</p>
            <h2 className="mt-3 w-fit bg-[linear-gradient(90deg,#f18e28_0%,#f59a34_38%,#bb771e_100%)] bg-clip-text text-[36px] font-bold leading-none tracking-[-0.02em] text-transparent sm:text-[44px]">
              Tour Bot
            </h2>
          </div>
          <p className="max-w-[640px] text-[15px] leading-[1.6] text-white/90 sm:text-[16px]">
            The robot uses a mapping system to navigate different locations in hospitals or event venues. Nurses, staff,
            or event organizers can use a tablet to select a destination and guide the robot, making it easier to assist
            patients, visitors, and event attendees with finding their way around.
          </p>
        </div>
      </div>

      <Image
        src="/media/social-robots/tour-checkin.jpg"
        alt="TEMI screen with Learn More and Check In beside a tablet floor map"
        width={2582}
        height={1632}
        sizes="100vw"
        className="h-auto w-full bg-white"
      />
      <Image
        src="/media/social-robots/tour-screens.png"
        alt="TEMI Tour Bot screens for rounds, locations, and confirming a route"
        width={1700}
        height={1100}
        sizes="100vw"
        className="h-auto w-full bg-[#00030a]"
      />
      <Image
        src="/media/social-robots/tour-photo.jpg"
        alt="TEMI leading a group through a building tour"
        width={1024}
        height={683}
        sizes="100vw"
        className="h-auto w-full"
      />
    </section>
  );
}
