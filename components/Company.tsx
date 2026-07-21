import Image from "next/image";
import Reveal from "./Reveal";

const team = [
  {
    name: "Jerry Wojenski",
    role: "Co-Founder · President",
    photo: "/team/jerry.jpg",
    photoPosition: "object-top",
    bio: "Jerry has spent his career in residential real estate, managing everything from single-family rentals to multi-unit portfolios. As President, he leads operations and owner relationships — and he's the reason Hyperion feels different: when something needs attention, he's the one making sure it gets handled today, not next week. Owners work with him directly, and that accountability runs through everything we do.",
  },
  {
    name: "James Guidi",
    role: "Co-Founder · Director of Technology",
    photo: "/team/james.jpg",
    photoPosition: "object-center",
    bio: "James is the architect of Hyperion's technology edge. He designs and builds the systems that run beneath every property we manage — maintenance workflows that catch problems early, resident communication that never leaves a message hanging, and reporting that gives owners a real-time window into performance. His work is what lets a small, dedicated team operate with the reach and precision of a firm many times its size.",
  },
];

export default function Company() {
  return (
    <section id="company" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div className="absolute right-0 top-1/4 h-[360px] w-[520px] rounded-full bg-gold/[0.06] blur-[130px]" />
      <div className="container-x relative">
        {/* Section intro */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <p className="eyebrow">Why Hyperion</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] md:text-5xl">
                A partner,{" "}
                <span className="text-gold-grad">not an account number.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-5 text-mist lg:pt-2">
              <p>
                After years managing a wide range of residential properties,
                our founders built Hyperion around three things the big firms
                can&apos;t deliver: efficiency, transparency, and genuinely
                personalized service.
              </p>
              <p>
                As a small, dedicated team, we offer direct communication and
                faster responses — and we multiply that attention with
                technology, so every property gets hands-on oversight and every
                owner gets an optimized return.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Team */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 md:gap-8">
          {team.map((t, i) => (
            <Reveal key={t.name} delay={i * 150}>
              <div className="glass glass-hover flex h-full flex-col p-8">
                <div className="flex items-center gap-6">
                  <div className="relative h-28 w-28 flex-none overflow-hidden rounded-2xl ring-1 ring-gold/40">
                    <Image
                      src={t.photo}
                      alt={t.name}
                      fill
                      sizes="112px"
                      className={`object-cover ${t.photoPosition}`}
                    />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-white">
                      {t.name}
                    </p>
                    <p className="mt-1.5 text-sm text-gold-light/80">
                      {t.role}
                    </p>
                  </div>
                </div>
                <p className="mt-6 border-t border-white/10 pt-6 text-sm leading-relaxed text-mist">
                  {t.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
