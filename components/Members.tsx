import Image from "next/image";
import Reveal from "./Reveal";

const memberships = [
  {
    src: "/members/naa.png",
    alt: "National Apartment Association",
    width: 168,
    height: 72,
  },
  {
    src: "/members/narpm.png",
    alt: "National Association of Residential Property Managers",
    width: 155,
    height: 72,
  },
];

export default function Members() {
  return (
    <section className="border-t border-white/5 bg-navy-deep py-16">
      <div className="container-x">
        <Reveal>
          <p className="text-center text-[11px] font-semibold uppercase tracking-caps text-mist/70">
            Proud members
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
            {memberships.map((m) => (
              <Image
                key={m.alt}
                src={m.src}
                alt={m.alt}
                width={m.width}
                height={m.height}
                className="h-14 w-auto opacity-75 transition duration-300 hover:opacity-100 md:h-16"
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
